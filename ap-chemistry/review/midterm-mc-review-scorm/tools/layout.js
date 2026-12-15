/* tools/layout.js: every question fits a Chromebook. node tools/layout.js (SHOTS=dir saves the 1366x520 screens)
 *
 * For each question and window size, five moments: the question as it opens, right after each of its three wrong
 * submits in turn (that choice's feedback and the struck choices), and after the right answer. While the student is choosing (the first two), the
 * question, its table and picture, the steps, every choice, Submit answer and the feedback must all be inside the
 * window together. After the right answer the other choices fold away and the worked solution (LaTeX, ICE and PVnT
 * tables) may run below the window and scroll: the question, its pictures, the key, Show all choices and the top of
 * the explanation must be in view. Always: nothing wider than the window, and no equation or table cut off at the side.
 * Below 980 px the page is one column and may scroll; there only the widths are checked. Pictures shrunk below 70% of
 * their size at 1366x520 are listed, to be looked at, and so are the explanations that scroll furthest.
 */
"use strict";
const path = require("path");
const fs = require("fs");
let chromium;
try { ({ chromium } = require("playwright")); }
catch (e) {
  try { ({ chromium } = require("/opt/node22/lib/node_modules/playwright")); }
  catch (e2) { console.error("Playwright is not installed; skipping."); process.exit(0); }
}
const URL = "file://" + path.join(__dirname, "..", "src", "index.html");
const SIZES = [[1366, 650], [1366, 520], [1280, 560], [1100, 600], [1536, 750], [1920, 950], [900, 600]];
const SHOTS = process.env.SHOTS;

(async () => {
  const browser = await chromium.launch();
  const problems = [], small = [], scrolls = [];
  let N_ITEMS = 0;
  for (const [W, H] of SIZES) {
    const page = await browser.newPage({ viewport: { width: W, height: H } });
    page.on("pageerror", (e) => problems.push(`${W}x${H} page error: ${e.message}`));
    await page.clock.install();
    await page.goto(URL + "?item=e01");
    const DATA = await page.evaluate(() => window.DATA);
    N_ITEMS = DATA.items.length;
    const oneColumn = W <= 980;
    /* the Equations panel: open, inside the window, no equation or table cut off at the side */
    await page.click("#refbtn");
    const refOut = await page.evaluate(() => {
      const out = [], p = document.getElementById("ref"), b = p.getBoundingClientRect();
      if (p.hidden || !b.width) return ["the Equations panel does not open"];
      if (b.right > document.documentElement.clientWidth + 0.5 || b.left < -0.5) out.push("the Equations panel is outside the window");
      if (p.scrollWidth > p.clientWidth + 1) out.push(`the Equations panel scrolls sideways (${p.scrollWidth} in ${p.clientWidth})`);
      p.querySelectorAll(".eq, table, math").forEach((e) => {
        const r = e.getBoundingClientRect();
        if (r.right > b.right + 0.5) out.push(`Equations panel: "${e.textContent.slice(0, 40)}" runs past the edge`);
        if (e.classList.contains("eq") && e.scrollWidth > e.clientWidth + 1) out.push(`Equations panel: "${e.textContent.slice(0, 40)}" is cut off`);
      });
      return out;
    });
    for (const m of new Set(refOut)) problems.push(`${W}x${H}: ${m}`);
    if (SHOTS && W === 1366 && H === 520) {
      fs.mkdirSync(SHOTS, { recursive: true });
      await page.screenshot({ path: path.join(SHOTS, "equations-panel.png") });
    }
    await page.click("#ref .close");
    for (const it of DATA.items) {
      await page.goto(URL + "?item=" + it.id);
      const right = it.choices.findIndex((c) => c.ok);
      const wrongs = it.choices.map((c, k) => k).filter((k) => !it.choices[k].ok);
      /* every wrong choice in turn (each has its own feedback, and the struck choices add up), then the right one */
      for (const moment of ["open"].concat(wrongs.map((k) => "wrong" + k), ["right"])) {
        if (moment.startsWith("wrong")) {
          if (moment !== "wrong" + wrongs[0]) await page.clock.runFor(6100);
          await page.click(`.choice[data-ci="${moment.slice(5)}"]`);
          await page.click(".submit-answer");
        }
        if (moment === "right") {
          await page.clock.runFor(6100);
          await page.click(`.choice[data-ci="${right}"]`);
          await page.click(".submit-answer");
        }
        const r = await page.evaluate(([oneCol, moment]) => {
          const out = [];
          const vw = document.documentElement.clientWidth, vh = window.innerHeight;
          if (document.documentElement.scrollWidth > vw + 1) out.push("wider than the window");
          document.querySelectorAll(".eq, table.work, .steps").forEach((e) => {
            if (e.scrollWidth > e.clientWidth + 1) out.push(`${e.className || e.tagName} cut off at the side (${e.scrollWidth} in ${e.clientWidth})`);
            const col = e.closest(".qleft, .qright"), b = e.getBoundingClientRect();
            if (col && b.right > col.getBoundingClientRect().right + 1) out.push(`${e.className} wider than its column`);
          });
          if (moment === "right" && document.querySelectorAll(".choice:not(.folded)").length !== 1) out.push("the other choices did not fold away");
          if (oneCol) return { out };
          const must = moment === "right"
            ? [".stem", "table.data", "figure.stemfig img", ".xfig img", ".choice.right", ".show-choices", ".fb .head"]
            : [".stem", "table.data", "figure.stemfig img", ".steps", ".choice", ".submit-answer", ".fb"];
          for (const sel of must) {
            document.querySelectorAll(sel).forEach((e) => {
              if (e.offsetParent === null && getComputedStyle(e).display === "none") return;
              const b = e.getBoundingClientRect();
              if (!b.width || !b.height) return;
              if (b.bottom > vh + 0.5 || b.top < -0.5 || b.right > vw + 0.5) out.push(`${sel} outside the window (bottom ${Math.round(b.bottom)} of ${vh})`);
            });
          }
          const scales = [...document.querySelectorAll(".qwrap img")].filter((im) => im.getBoundingClientRect().width > 0).map((im) => im.getBoundingClientRect().width / im.getAttribute("width"));
          return { out, scale: scales.length ? Math.min(...scales) : 1, below: document.documentElement.scrollHeight - vh };
        }, [oneColumn, moment]);
        for (const m of new Set(r.out)) problems.push(`${W}x${H} ${it.id} (${moment}): ${m}`);
        if (W === 1366 && H === 520 && r.scale < 0.7) small.push(`${it.id} (${moment}) ${Math.round(r.scale * 100)}%`);
        if (W === 1366 && H === 520 && moment === "right") scrolls.push([r.below, it.id]);
        if (SHOTS && W === 1366 && H === 520) {
          fs.mkdirSync(SHOTS, { recursive: true });
          await page.evaluate(() => Promise.all([...document.images].map((im) => im.decode().catch(() => null))));
          await page.screenshot({ path: path.join(SHOTS, `${it.id}-${moment}.png`) });
        }
      }
    }
    await page.close();
  }
  await browser.close();
  if (small.length) console.log("pictures under 70% at 1366x520: " + small.join(", "));
  scrolls.sort((a, b) => b[0] - a[0]);
  console.log("explanations that scroll furthest at 1366x520 (px below the window): " +
    scrolls.slice(0, 8).map(([px, id]) => id + " " + px).join(", ") + "; " + scrolls.filter(([px]) => px > 0).length + " of " + N_ITEMS + " scroll");
  if (problems.length) {
    console.log(problems.join("\n") + `\n${problems.length} problem(s)`);
    process.exit(1);
  }
  console.log(`layout passed: ${N_ITEMS} questions x 5 moments at ${SIZES.map((s) => s.join("x")).join(", ")}`);
})().catch((e) => { console.error(e); process.exit(1); });
