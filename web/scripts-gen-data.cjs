// Regenerates src/data/lectures.js from ../courses.js (the playlist catalog).
const fs = require("fs"), vm = require("vm"), path = require("path");
const ctx = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(__dirname, "..", "courses.js"), "utf8"), ctx);
const out = "// Generated from the End-Sem Prep playlists. Edit ../courses.js and run `node scripts-gen-data.cjs`.\n" +
  "const COURSES = " + JSON.stringify(ctx.window.COURSES, null, 1) + ";\nexport default COURSES;\n";
fs.writeFileSync(path.join(__dirname, "src", "data", "lectures.js"), out);
console.log("courses:", ctx.window.COURSES.length, "lectures:", ctx.window.COURSES.reduce((n, c) => n + c.modules.reduce((k, m) => k + m.lectures.length, 0), 0));
