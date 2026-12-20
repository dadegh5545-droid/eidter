#!/usr/bin/env node
/* render_v.js — نفس render.js حق المحرّك (ماجد motion) بدون أي تعديل على ملف البلقن،
   بس قبل كل فريم ينتظر MOTION.prefetch(t) عشان يحمّل فريمات الفيديو (film/footage) قبل الرسم المتزامن.
   الاستخدام نفسه: CHROME=... node tools/render_v.js <proj> preview|all|range ... */
const fs = require('fs'), path = require('path'), Module = require('module');
const P = 'C:/Users/DELL/.claude/plugins/cache/majed-plugins/majed-video/6.3.0/video-ad-editor/motion/render.js';
let src = fs.readFileSync(P, 'utf8');
const patch = (a, b) => { if (!src.includes(a)) { console.error('❌ patch target not found: ' + a); process.exit(3); } src = src.replace(a, b); };
const PF = 'if (window.MOTION && MOTION.prefetch) await MOTION.prefetch(';
patch('page.evaluate(t => MOTION.framePNG(t), t)', `page.evaluate(async t => { ${PF}t); return MOTION.framePNG(t); }, t)`);
patch('page.evaluate((ts) => MOTION.contactSheet(', `page.evaluate(async (ts) => { if (MOTION.prefetch) for (const x of ts) await MOTION.prefetch(x, true); return MOTION.contactSheet(`);
patch('Math.min(ts.length, 5)), times)', 'Math.min(ts.length, 5)); }, times)');
patch('pg.evaluate((t, q) => { const a = performance.now();', `pg.evaluate(async (t, q) => { ${PF}t); const a = performance.now();`);
const m = new Module(P, null); m.filename = P; m.paths = Module._nodeModulePaths(path.dirname(P));
m._compile(src, P);
