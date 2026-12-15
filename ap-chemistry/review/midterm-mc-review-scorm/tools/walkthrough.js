/* tools/walkthrough.js: plays the review as students would, in a real browser, against a fake LMS.
 *
 *   node tools/walkthrough.js            # headless run, prints a report
 *   SHOTS=dir node tools/walkthrough.js  # also saves a few screenshots
 *   DARK=1 ...                           # the same in dark mode
 *   SEED=n ...                           # replay one run (each run picks a seed for Math.random and prints it)
 *
 * Every run, the first included, draws its own random order. Run 1 checks the order keeps the rules, answers 8 or 9
 * questions wrong first (one of them twice, the last question of the run always among them), reloads in the middle of
 * the run and once right after a wrong submit, and checks the lock, the returns, the score, the status and every
 * interaction. Run 2 misses every presentation once (every question and two returns of each) and checks the save stays
 * under 4096 characters and the best score is kept. Then the LMS starts a new attempt with suspend_data wiped: run 3
 * scores lower again and score.raw must not move. Also: 300 generated orders (the rules, any topic and many questions
 * first, every topic spread through the run, the last-resort order), two more new students who must get orders of
 * their own, the keyboard, the teacher link and the page with no LMS.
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
const STORE = "ap-midterm-mc-review-state";
const SHOTS = process.env.SHOTS;
const problems = [];
const expect = (cond, msg) => { if (!cond) problems.push(msg); };
const SEED = process.env.SEED ? Number(process.env.SEED) : Math.floor(Math.random() * 1e9);

/* Math.random seeded per page and per load, so a failing run can be replayed with SEED. The load counter is kept in
   window.name, which survives a reload: touching sessionStorage this early races the fake LMS's last writes from the
   page being unloaded, and the new page then reads an old save. */
const seedRandom = ({ seed, tag }) => {
  const m = /^seed-loads-(\d+)$/.exec(window.name || "");
  const n = (m ? Number(m[1]) : 0) + 1;
  window.name = "seed-loads-" + n;
  let a = (seed + n * 7919 + tag.charCodeAt(0) * 104729) >>> 0;
  Math.random = () => {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), a | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

/* The fake LMS keeps its data in sessionStorage and reads and writes it on every call, never from a copy in the page. */
const fakeLMS = () => {
  const read = () => JSON.parse(sessionStorage.getItem("lms") || "{}");
  window.API = {
    LMSInitialize: () => "true",
    LMSFinish: () => { const d = read(); d._finishes = (d._finishes || 0) + 1; sessionStorage.setItem("lms", JSON.stringify(d)); return "true"; },
    LMSGetValue: (k) => {
      const data = read();
      if (k === "cmi.interactions._count") {
        return String(Object.keys(data).filter((x) => /^cmi\.interactions\.\d+\.id$/.test(x)).length);
      }
      return data[k] || "";
    },
    LMSSetValue: (k, v) => {
      const data = read();
      data[k] = String(v);
      if (k === "cmi.suspend_data") data._maxSuspend = Math.max(data._maxSuspend || 0, String(v).length);
      if (k === "cmi.core.lesson_status" && v === "completed") data._completions = (data._completions || 0) + 1;
      sessionStorage.setItem("lms", JSON.stringify(data));
      return "true";
    },
    LMSCommit: () => "true",
    LMSGetLastError: () => "0",
  };
};

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1366, height: 650 }, colorScheme: process.env.DARK ? "dark" : "light" });
  const page = await ctx.newPage();
  page.on("pageerror", (e) => problems.push("page error: " + e.message));
  page.on("console", (m) => { if (m.type() === "error") problems.push("console: " + m.text()); });
  await page.clock.install();
  await page.addInitScript(seedRandom, { seed: SEED, tag: "a" });
  await page.addInitScript(fakeLMS);
  await page.goto(URL);
  await page.evaluate(() => { localStorage.clear(); sessionStorage.clear(); });
  await page.reload();

  const lms = () => page.evaluate(() => JSON.parse(sessionStorage.getItem("lms") || "{}"));
  const state = () => page.evaluate(() => JSON.parse(JSON.stringify(window.MCQ.state())));
  const DATA = await page.evaluate(() => window.DATA);
  const BY = {};
  DATA.items.forEach((it) => { BY[it.id] = it; });
  const N = DATA.items.length;
  expect(!("order" in DATA), "data.js still holds a fixed order");
  /* what is wrong with an order, if anything */
  const orderBad = (o) => {
    if (!o || o.length !== N || new Set(o).size !== N || !o.every((id) => BY[id])) return "not the " + N + " ids";
    for (let i = 1; i < N; i++) if (BY[o[i]].s === BY[o[i - 1]].s) return o[i - 1] + " and " + o[i] + " share a topic";
    for (const g of DATA.apart) if (Math.abs(o.indexOf(g[0]) - o.indexOf(g[1])) < DATA.minGap) return g.join("/") + " too close";
    return "";
  };
  let shot = 0;
  async function snap(name) {
    if (!SHOTS) return;
    fs.mkdirSync(SHOTS, { recursive: true });
    await page.screenshot({ path: path.join(SHOTS, String(++shot).padStart(2, "0") + "-" + name + ".png") });
  }

  const currentId = () => page.getAttribute(".stem", "data-id");
  /* the on-screen button for the right choice, or for the first wrong choice not yet struck out */
  async function button(right) {
    const id = await currentId();
    const ci = BY[id].choices.map((c, k) => ({ c, k })).filter((x) => x.c.ok === right).map((x) => x.k);
    for (const k of ci) {
      const b = page.locator(`.choice[data-ci="${k}"]`);
      if (!(await b.isDisabled())) return b;
    }
    throw new Error("no " + (right ? "right" : "open wrong") + " choice on " + id);
  }
  async function submitWrong(checkLock) {
    const b = await button(false);
    await b.click();
    if (checkLock) {
      expect(await b.getAttribute("aria-pressed") === "true", "a clicked choice is not marked selected");
      expect(!(await page.isDisabled(".submit-answer")), "Submit answer stays disabled after a choice is selected");
    }
    await page.click(".submit-answer");
    expect(await b.evaluate((e) => e.classList.contains("wrong")), "a wrong submit is not struck out");
    expect((await page.textContent(".fb")).includes("Not quite."), "no feedback after a wrong submit");
    if (checkLock) {
      const locked = await page.$$eval(".choice", (bs) => bs.filter((x) => !x.classList.contains("wrong")).every((x) => x.disabled));
      expect(locked, "the other choices are not locked after a wrong submit");
      expect(await page.isDisabled(".submit-answer"), "Submit answer is not disabled during the lock");
      await page.clock.runFor(3000);
      expect(await page.$$eval(".choice", (bs) => bs.filter((x) => !x.classList.contains("wrong")).every((x) => x.disabled)),
        "the choices unlocked before 6 s");
    }
    await page.clock.runFor(6100);
    expect(await page.$$eval(".choice", (bs) => bs.filter((x) => !x.classList.contains("wrong")).every((x) => !x.disabled)),
      "the choices did not unlock after 6 s");
  }
  async function submitRight() {
    const b = await button(true);
    await b.click();
    await page.click(".submit-answer");
    expect(await b.evaluate((e) => e.classList.contains("right")), "a right submit is not marked right");
    expect(await page.locator(".submit-answer").count() === 0, "Submit answer stays after the right answer");
    expect(await page.isVisible(".next") && await page.isVisible(".next-top"), "Next is not shown above and below");
    expect(await page.locator(".choice:visible").count() === 1, "the other choices did not fold away after the right answer");
    expect(await page.isVisible(".fb.good .head"), "the worked solution is not shown");
  }
  let nexts = 0;
  const next = () => page.click(++nexts % 2 ? ".next" : ".next-top");

  /* Play one run. plan(id, firstPresentation, p) gives the number of wrong submits before the right one. */
  async function playRun(plan, hooks) {
    hooks = hooks || {};
    const seen = [];
    for (let guard = 0; guard < 200; guard++) {
      if (await page.locator(".summary").count()) break;
      const id = await currentId();
      const st = await state();
      const first = !seen.includes(id);
      const isReturn = await page.locator(".tag.return").count() > 0;
      expect(isReturn === !first, `${id}: the Review tag is ${isReturn ? "on a new question" : "missing on a returned question"}`);
      seen.push(id);
      const wrong = plan(id, first, st.p, st);
      for (let k = 0; k < wrong; k++) {
        await submitWrong(k === 0 && guard % 7 === 0);
        if (hooks.afterWrong) await hooks.afterWrong(id, k, first);
      }
      await submitRight();
      const moved = hooks.afterRight ? await hooks.afterRight(id, first, wrong) : false;
      if (!moved) await next();
    }
    return seen;
  }

  // ---------------------------------------------------------------- 300 generated orders
  const gen = await page.evaluate(() => {
    const out = [], attempts = [], last = [];
    for (let t = 0; t < 300; t++) { out.push(window.MCQ.makeOrder()); attempts.push(window.MCQ.attempts()); }
    for (let t = 0; t < 100; t++) last.push(window.MCQ.makeOrder(Math.random, true));
    return { out, attempts, last };
  });
  const genBad = gen.out.map(orderBad).filter(Boolean);
  expect(!genBad.length, "generated orders break the rules: " + genBad.slice(0, 3).join("; "));
  const distinct = new Set(gen.out.map((o) => o.join())).size;
  expect(distinct > 290, "generated orders repeat: " + distinct + " distinct of 300");
  expect(gen.attempts.every((a) => a >= 1 && a <= 50), "an order needed the last resort or many attempts: " + Math.max(...gen.attempts));
  /* the last resort (APART dropped) still never puts two of a topic side by side */
  const lastBad = gen.last.map((o) => { const b = orderBad(o); return /too close/.test(b) ? "" : b; }).filter(Boolean);
  expect(!lastBad.length, "the last-resort order breaks the rules: " + lastBad.slice(0, 3).join("; "));
  /* random means random: any topic and many different questions come first, and no topic piles up anywhere */
  const firstTopics = new Set(gen.out.map((o) => BY[o[0]].s)), firstIds = new Set(gen.out.map((o) => o[0]));
  expect(firstTopics.size === Object.keys(DATA.strands).length, "only " + [...firstTopics].join(", ") + " ever come first");
  expect(firstIds.size >= 30, "only " + firstIds.size + " different questions came first in 300 orders");
  let pile = { share: 0 };
  for (let i = 0; i < N; i++) {
    const per = {};
    gen.out.forEach((o) => { per[BY[o[i]].s] = (per[BY[o[i]].s] || 0) + 1; });
    for (const k in per) if (per[k] / 300 > pile.share) pile = { share: per[k] / 300, k, i };
  }
  expect(pile.share < 0.52, `${pile.k} is at position ${pile.i + 1} in ${Math.round(100 * pile.share)}% of orders`);
  const orderReport = { distinct, firstIds: firstIds.size, pile };

  // ---------------------------------------------------------------- run 1
  expect(await page.textContent(".intro button, .center button") === "Begin", "the intro does not offer Begin");
  await snap("intro");
  await page.click(".center button");
  const q1 = (await state()).q.slice();
  expect(!orderBad(q1), "run 1's order: " + orderBad(q1));
  expect(await currentId() === q1[0], "run 1 does not start with the first question of its order");
  expect(await page.locator(".tag").count() === 0, "a new question shows a topic label");
  expect(await page.isDisabled(".submit-answer"), "Submit answer is enabled before a choice is selected");
  /* a click only selects, and the selection can be changed */
  const firstTwo = page.locator(".choice");
  await firstTwo.nth(0).click();
  await firstTwo.nth(1).click();
  expect(await firstTwo.nth(0).getAttribute("aria-pressed") === "false" && await firstTwo.nth(1).getAttribute("aria-pressed") === "true",
    "changing the selected choice does not move the selection");
  expect(await page.locator(".choice.wrong, .choice.right").count() === 0, "a click graded the choice without Submit answer");
  await snap("selected");

  const lastId = q1[N - 1];
  const WRONG1 = new Set(["e01", "a03", "k02", "g03", "t02", "s02", "e09", "k05", lastId]);
  const TWICE = "t02";
  let reloadedMid = false, reloadedAfterWrong = false, returnsAt = {};
  const seen1 = await playRun((id, first) => (first && WRONG1.has(id) ? (id === TWICE ? 2 : 1) : 0), {
    afterWrong: async (id, k, first) => {
      if (id === "s02" && first && !reloadedAfterWrong) {
        /* reload right after a wrong first submit: the first try stays wrong and nothing is recorded twice */
        reloadedAfterWrong = true;
        const before = await lms();
        await page.reload();
        await page.click(".center button");
        const st = await state();
        expect(st.f.s02 === 0, "after a reload the wrong first try of s02 is lost");
        expect(st.w === 1, "after a reload the wrong submit count is lost");
        expect(await currentId() === "s02", "the reload did not come back to the same question");
        const after = await lms();
        expect(Object.keys(after).filter((x) => /\.id$/.test(x)).length === Object.keys(before).filter((x) => /\.id$/.test(x)).length,
          "the reload wrote an interaction");
      }
      if (k === 0) await snap("wrong-" + id);
    },
    afterRight: async (id, first, wrong) => {
      const st = await state();
      if (wrong && first) {
        const at = st.q.indexOf(id, st.p);
        returnsAt[id] = at;
        expect(at === Math.min(st.p - 1 + 1 + 4, st.q.length - 1) || at === st.q.length - 1, `${id}: did not come back 4 questions later`);
      }
      if (!reloadedMid && st.p === 20) {
        reloadedMid = true;
        const before = await state();
        await page.reload();
        expect(await page.textContent(".center button") === "Continue", "a reload mid-run does not offer Continue");
        const after = await state();
        expect(JSON.stringify(before) === JSON.stringify(after), "the state changed across a reload");
        await page.click(".center button");
        expect(await currentId() === after.q[after.p], "Continue did not open the next question");
        return true;
      }
      return false;
    },
  });
  expect(reloadedMid && reloadedAfterWrong, "a reload was not tested");
  const returned1 = seen1.length - N;
  expect(returned1 === WRONG1.size, `run 1: ${returned1} returns, expected ${WRONG1.size}`);
  let L = await lms();
  const right1 = N - WRONG1.size;
  const want1 = Math.round(100 * right1 / N);
  expect(L["cmi.core.score.raw"] === String(want1), `run 1: score.raw ${L["cmi.core.score.raw"]}, expected ${want1}`);
  expect(L["cmi.core.lesson_status"] === "completed", "run 1: status is not completed");
  expect(L["cmi.core.exit"] === "suspend", "run 1: exit is not suspend");
  expect(L._completions === 1, "run 1 was reported " + L._completions + " times");
  const ints = Object.keys(L).filter((x) => /^cmi\.interactions\.\d+\.id$/.test(x)).length;
  expect(ints === N, "run 1 wrote " + ints + " interactions");
  for (let n = 0; n < N; n++) {
    const id = L[`cmi.interactions.${n}.id`];
    const res = L[`cmi.interactions.${n}.result`];
    expect(res === (WRONG1.has(id) ? "wrong" : "correct"), `interaction ${n} (${id}) result ${res}`);
    const it = BY[id];
    const key = "abcd"[it.choices.findIndex((c) => c.ok)];
    expect(L[`cmi.interactions.${n}.correct_responses.0.pattern`] === key, `interaction ${n}: wrong pattern`);
    expect((L[`cmi.interactions.${n}.student_response`] === key) === !WRONG1.has(id), `interaction ${n}: student_response`);
  }
  const sumText = await page.textContent(".summary");
  expect(sumText.includes(`${right1} of ${N}`), "the summary does not show the first-try count");
  expect(Object.values(DATA.strands).every((s) => sumText.includes(s)), "the summary is missing a topic");
  await snap("summary-1");
  await page.reload();
  expect(await page.locator(".summary").count() === 1, "a reload after the run does not return to the summary");

  // ---------------------------------------------------------------- run 2: every presentation missed once
  await page.click(".center button");
  const st2 = await state();
  expect(st2.q.join() !== q1.join(), "a retake uses the same order");
  expect(!orderBad(st2.q), "the retake's order: " + orderBad(st2.q));
  expect(st2.n === 1 && st2.b === want1, "a retake lost the best score or the run count");
  const seen2 = await playRun(() => 1);
  expect(seen2.length === 3 * N, `run 2: ${seen2.length} presentations, expected ${3 * N}`);
  L = await lms();
  expect(L["cmi.core.score.raw"] === String(want1), `run 2 (0%) changed score.raw to ${L["cmi.core.score.raw"]}`);
  expect(L._maxSuspend < 4096, "suspend_data reached " + L._maxSuspend + " characters");
  expect(/-run2$/.test(L[`cmi.interactions.${N}.id`] || ""),
    "run 2's interactions do not continue the numbering");
  expect(Object.keys(L).filter((x) => /^cmi\.interactions\.\d+\.id$/.test(x)).length === 2 * N, "run 2 did not add " + N + " interactions");
  expect((await page.textContent(".summary")).includes(`best so far: ${want1}%`), "the summary of a retake does not show the best score");

  // ---------------------------------------------------------------- a new LMS attempt: suspend_data wiped
  await page.evaluate(() => {
    const d = JSON.parse(sessionStorage.getItem("lms"));
    delete d["cmi.suspend_data"];
    d["cmi.core.lesson_status"] = "incomplete";
    sessionStorage.setItem("lms", JSON.stringify(d));
  });
  await page.reload();
  const st3 = await state();
  expect(st3.b === want1, "with suspend_data wiped the best score was not taken from score.raw");
  expect(st3.q.join() !== st2.q.join() && st3.q.join() !== q1.join(), "a new attempt reuses an earlier order");
  expect(!orderBad(st3.q), "the new attempt's order: " + orderBad(st3.q));
  await page.click(".center button");
  const WRONG3 = new Set(st3.q.slice(0, 12));
  await playRun((id, first) => (first && WRONG3.has(id) ? 1 : 0));
  L = await lms();
  expect(L["cmi.core.score.raw"] === String(want1), `a worse run after a new attempt changed score.raw to ${L["cmi.core.score.raw"]}`);
  expect(L["cmi.core.lesson_status"] === "completed", "the new attempt was not marked completed");

  // ---------------------------------------------------------------- keyboard
  await page.click(".summary ~ .center button");
  const id4 = await currentId();
  const rightPos = await page.$$eval(".choice", (bs, ci) => bs.findIndex((b) => b.getAttribute("data-ci") === String(ci)),
    BY[id4].choices.findIndex((c) => c.ok));
  await page.keyboard.press("ABCD"[rightPos]);
  expect(await page.locator(".choice.selected").count() === 1, "a letter key does not select a choice");
  await page.keyboard.press("Enter");
  expect(await page.locator(".choice.right").count() === 1, "Enter does not submit");
  await page.keyboard.press("Enter");
  expect(await currentId() !== id4, "Enter does not go to the next question");

  // ---------------------------------------------------------------- another new student, in an LMS
  const ctx2 = await browser.newContext({ viewport: { width: 1366, height: 650 } });
  const other = await ctx2.newPage();
  other.on("pageerror", (e) => problems.push("second student page error: " + e.message));
  await other.addInitScript(seedRandom, { seed: SEED, tag: "b" });
  await other.addInitScript(fakeLMS);
  await other.goto(URL);
  await other.click(".center button");
  const qB = await other.evaluate(() => window.MCQ.state().q.slice());
  expect(!orderBad(qB) && qB.join() !== q1.join(), "a second new student does not get an order of their own");
  expect(await other.getAttribute(".stem", "data-id") === qB[0], "the second student does not start at their own first question");
  await ctx2.close();

  // ---------------------------------------------------------------- the teacher link and the page with no LMS
  const plain = await browser.newPage({ viewport: { width: 1366, height: 650 } });
  await plain.addInitScript(seedRandom, { seed: SEED, tag: "c" });
  plain.on("pageerror", (e) => problems.push("no-LMS page error: " + e.message));
  await plain.goto(URL + "?item=k05");
  expect(await plain.getAttribute(".stem", "data-id") === "k05", "?item=k05 does not open k05");
  expect(await plain.locator(".choices.grid img").count() === 4, "k05 does not show four picture choices");
  /* t05: the steps above the choices; after the right answer the other choices fold away and come back on request */
  await plain.goto(URL + "?item=t05");
  expect(await plain.locator(".qright .steps li").count() === BY.t05.steps.length, "t05 does not show its steps");
  await plain.click(`.choice[data-ci="${BY.t05.choices.findIndex((c) => c.ok)}"]`);
  await plain.click(".submit-answer");
  expect(await plain.locator(".choice:visible").count() === 1, "t05: the other choices did not fold away");
  await plain.click(".show-choices");
  expect(await plain.locator(".choice:visible").count() === 4 && await plain.getAttribute(".show-choices", "aria-expanded") === "true",
    "Show all choices does not bring them back");
  await plain.click(".show-choices");
  expect(await plain.locator(".choice:visible").count() === 1, "Hide the other choices does not fold them again");
  await plain.goto(URL + "?item=e06");
  await plain.click(`.choice[data-ci="${BY.e06.choices.findIndex((c) => c.ok)}"]`);
  await plain.click(".submit-answer");
  expect(await plain.locator(".fb table.work.ice tr").count() === 5, "e06: the ICE table (with its numeric row) is not shown");
  expect(await plain.locator(".fb .eq math").count() >= 2, "e06: the total pressure and K_P lines are not typeset");
  await plain.goto(URL + "?item=s06");
  await plain.click(`.choice[data-ci="${BY.s06.choices.findIndex((c) => c.ok)}"]`);
  await plain.click(".submit-answer");
  expect(await plain.locator(".fb math .cx").count() >= 6, "s06: the units that cancel are not struck through");
  await plain.goto(URL + "?item=3");
  expect(await plain.getAttribute(".stem", "data-id") === DATA.items[2].id, "?item=3 does not open the teacher copy's question 3");
  expect(await plain.evaluate((k) => localStorage.getItem(k), STORE) === null, "the teacher link saved progress");
  await plain.goto(URL);
  expect((await plain.textContent(".preview")).includes("Not connected"), "no note that the page is not in an LMS");
  await plain.click(".center button");
  const qC = await plain.evaluate(() => window.MCQ.state().q.slice());
  expect(!orderBad(qC) && qC.join() !== q1.join() && qC.join() !== qB.join(), "a new student with no LMS does not get an order of their own");
  const p0 = await plain.getAttribute(".stem", "data-id");
  const ok0 = BY[p0].choices.findIndex((c) => c.ok);
  await plain.click(`.choice[data-ci="${ok0}"]`);
  await plain.click(".submit-answer");
  await plain.click(".next");
  await plain.reload();
  expect(await plain.textContent(".center button") === "Continue", "with no LMS a reload does not offer Continue");
  expect(JSON.parse(await plain.evaluate((k) => localStorage.getItem(k), STORE)).p === 1, "with no LMS progress is not kept");

  await browser.close();
  console.log(`seed ${SEED} (SEED=${SEED} replays this run)`);
  console.log(`orders: 300 generated, ${orderReport.distinct} distinct, ${orderReport.firstIds} different first questions, `
    + `most bunched: ${orderReport.pile.k} at position ${orderReport.pile.i + 1} in ${Math.round(100 * orderReport.pile.share)}%`);
  console.log(`run 1: ${seen1.length} presentations, ${returned1} returns, score ${want1}`);
  console.log(`run 2: ${seen2.length} presentations, largest suspend_data ${L._maxSuspend} characters`);
  if (problems.length) {
    console.log("\nPROBLEMS:\n" + problems.join("\n"));
    process.exit(1);
  }
  console.log("walkthrough passed");
})().catch((e) => { console.error(e); process.exit(1); });
