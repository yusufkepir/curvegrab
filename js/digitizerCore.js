// curvegrab — Exact Linear & Logarithmic 4-Point Axis Calibration + Color-Track Curve Extractor
// Zero external dependencies; shared by both the browser app and Node.js automated tests.

export function pixelToData(px, py, cal) {
  const { x1Px, x2Px, y1Px, y2Px, x1Val, x2Val, y1Val, y2Val, logX = false, logY = false } = cal;
  if (x2Px === x1Px || y2Px === y1Px) {
    throw new Error('Calibration points must have distinct pixel coordinates.');
  }
  const tx = (px - x1Px) / (x2Px - x1Px);
  const ty = (py - y1Px) / (y2Px - y1Px);

  let xVal, yVal;
  if (logX) {
    if (x1Val <= 0 || x2Val <= 0) throw new Error('Log-X values must be positive.');
    const lx = Math.log10(x1Val) + tx * (Math.log10(x2Val) - Math.log10(x1Val));
    xVal = Math.pow(10, lx);
  } else {
    xVal = x1Val + tx * (x2Val - x1Val);
  }

  if (logY) {
    if (y1Val <= 0 || y2Val <= 0) throw new Error('Log-Y values must be positive.');
    const ly = Math.log10(y1Val) + ty * (Math.log10(y2Val) - Math.log10(y1Val));
    yVal = Math.pow(10, ly);
  } else {
    yVal = y1Val + ty * (y2Val - y1Val);
  }

  return { x: xVal, y: yVal };
}

/**
 * Automatically trace a colored curve inside the calibrated plot box by scanning vertical columns
 * and computing the median Y pixel matching the target RGB color within Euclidean tolerance.
 */
export function autoTraceCurve(rgbaData, width, height, cal, targetRgb, tolerance = 55, numSamples = 80) {
  const xMin = Math.max(0, Math.round(Math.min(cal.x1Px, cal.x2Px)));
  const xMax = Math.min(width - 1, Math.round(Math.max(cal.x1Px, cal.x2Px)));
  const yMin = Math.max(0, Math.round(Math.min(cal.y1Px, cal.y2Px)));
  const yMax = Math.min(height - 1, Math.round(Math.max(cal.y1Px, cal.y2Px)));

  const tolSq = tolerance * tolerance;
  const [tr, tg, tb] = targetRgb;
  const points = [];
  const step = Math.max(1, Math.floor((xMax - xMin) / Math.max(2, numSamples)));

  for (let x = xMin; x <= xMax; x += step) {
    const ys = [];
    for (let y = yMin; y <= yMax; y++) {
      const idx = (y * width + x) * 4;
      const dr = rgbaData[idx] - tr;
      const dg = rgbaData[idx + 1] - tg;
      const db = rgbaData[idx + 2] - tb;
      if (dr * dr + dg * dg + db * db <= tolSq) {
        ys.push(y);
      }
    }
    if (ys.length > 0) {
      // Median Y is robust against gridlines & isolated legend pixels
      const medY = ys[Math.floor(ys.length / 2)];
      const dataPt = pixelToData(x, medY, cal);
      points.push({ px: x, py: medY, x: dataPt.x, y: dataPt.y });
    }
  }
  return points;
}

export function formatCSV(points) {
  const sorted = [...points].sort((a, b) => a.x - b.x);
  const lines = ['x,y'];
  for (const p of sorted) {
    lines.push(`${p.x.toPrecision(6)},${p.y.toPrecision(6)}`);
  }
  return lines.join('\n') + '\n';
}

export function formatPythonSnippet(points, title = 'Digitized Curve') {
  const sorted = [...points].sort((a, b) => a.x - b.x);
  const xs = sorted.map((p) => Number(p.x.toPrecision(5))).join(', ');
  const ys = sorted.map((p) => Number(p.y.toPrecision(5))).join(', ');
  return `import numpy as np
import matplotlib.pyplot as plt

x = np.array([${xs}])
y = np.array([${ys}])

plt.figure(figsize=(7, 4.5), dpi=150)
plt.plot(x, y, '-o', markersize=3, linewidth=1.8, color='#0072B2')
plt.title('${title}')
plt.xlabel('X')
plt.ylabel('Y')
plt.grid(True, alpha=0.3)
plt.tight_layout()
plt.show()
`;
}
