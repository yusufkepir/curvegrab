import assert from 'node:assert/strict';
import { pixelToData, autoTraceCurve, formatCSV, formatPythonSnippet } from '../js/digitizerCore.js';

// 1. Exact Linear Calibration Test
const linCal = { x1Px: 100, x2Px: 600, y1Px: 400, y2Px: 100, x1Val: 0, x2Val: 10, y1Val: 0, y2Val: 300, logX: false, logY: false };
const mid = pixelToData(350, 250, linCal);
assert.ok(Math.abs(mid.x - 5.0) < 1e-9, `Expected x=5, got ${mid.x}`);
assert.ok(Math.abs(mid.y - 150.0) < 1e-9, `Expected y=150, got ${mid.y}`);

// 2. Exact Log10 Calibration Test (10^0 = 1 to 10^4 = 10000)
const logCal = { x1Px: 0, x2Px: 400, y1Px: 300, y2Px: 0, x1Val: 1, x2Val: 10000, y1Val: 1, y2Val: 1000, logX: true, logY: true };
const logMid = pixelToData(200, 100, logCal);
assert.ok(Math.abs(logMid.x - 100.0) < 1e-6, `Expected log x=100, got ${logMid.x}`);
assert.ok(Math.abs(logMid.y - 100.0) < 1e-6, `Expected log y=100, got ${logMid.y}`);

// 3. Synthetic RGBA Auto-Trace Curve Verification (horizontal line at y=250 -> data y=150)
const W = 700, H = 500;
const rgba = new Uint8ClampedArray(W * H * 4).fill(255);
for (let x = 120; x <= 580; x++) {
  for (let dy = -1; dy <= 1; dy++) {
    const idx = ((250 + dy) * W + x) * 4;
    rgba[idx] = 2; rgba[idx + 1] = 132; rgba[idx + 2] = 199; rgba[idx + 3] = 255;
  }
}
const traced = autoTraceCurve(rgba, W, H, linCal, [2, 132, 199], 30, 40);
assert.ok(traced.length >= 30, `Expected >=30 traced points, got ${traced.length}`);
for (const pt of traced) {
  assert.ok(Math.abs(pt.y - 150.0) < 2.0, `Traced y drift: ${pt.y}`);
}

// 4. CSV & Python Export Formatting
const csv = formatCSV(traced);
assert.ok(csv.startsWith('x,y\n'));
const py = formatPythonSnippet(traced);
assert.ok(py.includes('import matplotlib.pyplot as plt'));

console.log('ALL CURVEGRAB TESTS PASSED');
