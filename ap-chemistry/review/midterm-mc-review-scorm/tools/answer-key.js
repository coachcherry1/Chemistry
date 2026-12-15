/* answer-key.js: the teacher's key, grouped by topic (the teacher copy's numbers). node tools/answer-key.js > ANSWER_KEY.md
 * The key is written by build/build.py --key from build/items.py, so its math stays LaTeX ($...$), which GitHub typesets. */
"use strict";
const path = require("path");
const cp = require("child_process");
process.stdout.write(cp.execFileSync("python3", [path.join(__dirname, "..", "build", "build.py"), "--key"]).toString());
