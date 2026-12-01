// Motion verification for episode 6.
//  1) charsOnly pass: renders ONE frame per second of every scene with
//     inputProps {charsOnly: true} (background/props hidden, only the rigged
//     characters visible) and measures the % of pixels that changed between
//     consecutive seconds.
//  2) mp4 pass (if out/scenes/<Scene>.mp4 exists): same measurement on frames
//     decoded from the final renders at t = 1,2,3,... s inside each scene.
// Writes ../work/motion-report.json. Usage (from remotion/):
//   node scripts/motion-check.mjs [Scene ...]
// PATCHED (driver, 1 Dec 2026): `remotion ffmpeg` rejects `pipe:1` as output
// ("Error initializing the muxer for pipe:1"), so gray() writes to a temp
// file and reads it back instead. No other change.
import {bundle} from '@remotion/bundler';
import {renderFrames, selectComposition} from '@remotion/renderer';
import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const OUT = path.resolve(ROOT, '../out');
const W = 640, H = 360, THRESH = 10; // gray-level delta that counts as "changed"
const ALL = ['Intro', 'Hook', 'Scene1', 'Scene2', 'Scene3', 'Scene3b', 'Scene4', 'Scene4b', 'Scene5', 'Penutup', 'Outro'];
const scenes = process.argv.slice(2).length ? process.argv.slice(2) : ALL;
const BROWSER = '/usr/bin/chromium';

// decode any image/video frame to raw 640x360 gray with Remotion's bundled ffmpeg
let grayCtr = 0;
const gray = (args) => {
  const tmp = path.join(os.tmpdir(), `ep06-gray-${process.pid}-${grayCtr++}.raw`);
  execFileSync('npx', ['remotion', 'ffmpeg', '-loglevel', 'error', ...args, '-vf', `scale=${W}:${H}`, '-f', 'rawvideo', '-pix_fmt', 'gray', tmp], {cwd: ROOT, maxBuffer: 64 << 20});
  const buf = fs.readFileSync(tmp);
  fs.unlinkSync(tmp);
  return buf;
};
const changedPct = (a, b) => {
  let n = 0;
  for (let i = 0; i < a.length; i++) if (Math.abs(a[i] - b[i]) > THRESH) n++;
  return (100 * n) / a.length;
};
const summarize = (pairs) => {
  const v = pairs.map((p) => p.changed_pct);
  return {pairs: pairs.length, min_changed_pct: +Math.min(...v).toFixed(3), mean_changed_pct: +(v.reduce((a, b) => a + b, 0) / v.length).toFixed(3), static_pairs: pairs.filter((p) => p.changed_pct < 0.5).map((p) => p.t), detail: pairs};
};

const report = {episode: 6, method: `1 frame per second, ${W}x${H} gray, pixel counted as changed if |delta| > ${THRESH}`, fail_below_pct: 0.5, generated: new Date().toISOString(), charsOnly: {}, mp4: {}};

const serveUrl = await bundle({entryPoint: path.join(ROOT, 'src/index.ts')});
for (const id of scenes) {
  const dir = path.join(OUT, 'charsonly', id);
  fs.rmSync(dir, {recursive: true, force: true});
  fs.mkdirSync(dir, {recursive: true});
  const inputProps = {charsOnly: true};
  const comp = await selectComposition({serveUrl, id, inputProps, browserExecutable: BROWSER});
  await renderFrames({
    composition: comp, serveUrl, inputProps, outputDir: dir, imageFormat: 'png', everyNthFrame: 30,
    concurrency: 4, browserExecutable: BROWSER, onStart: () => {}, onFrameUpdate: () => {},
  });
  const files = fs.readdirSync(dir).filter((f) => f.endsWith('.png')).sort();
  const pairs = [];
  let prev = null;
  files.forEach((f, i) => {
    const cur = gray(['-i', path.join(dir, f)]);
    if (prev) pairs.push({t: `${i - 1}s->${i}s`, changed_pct: +changedPct(prev, cur).toFixed(3)});
    prev = cur;
  });
  report.charsOnly[id] = summarize(pairs);
  console.log(id, 'charsOnly min %', report.charsOnly[id].min_changed_pct);

  const mp4 = path.join(OUT, 'scenes', `${id}.mp4`);
  if (fs.existsSync(mp4)) {
    const secs = Math.floor(comp.durationInFrames / 30);
    const mp = [];
    let pv = null;
    for (let s = 0; s < secs; s++) {
      const cur = gray(['-ss', String(s + 0.5), '-i', mp4, '-frames:v', '1']);
      if (pv) mp.push({t: `${s - 0.5}s->${s + 0.5}s`, changed_pct: +changedPct(pv, cur).toFixed(3)});
      pv = cur;
    }
    report.mp4[id] = summarize(mp);
    console.log(id, 'mp4 min %', report.mp4[id].min_changed_pct);
  }
  fs.writeFileSync(path.resolve(ROOT, '../work/motion-report.json'), JSON.stringify(report, null, 2));
}
console.log('wrote work/motion-report.json');
