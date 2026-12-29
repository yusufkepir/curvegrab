# curvegrab — Open-Source Scientific Plot Digitizer

[![CI](https://github.com/yusufkepir/curvegrab/actions/workflows/ci.yml/badge.svg)](https://github.com/yusufkepir/curvegrab/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Live App](https://img.shields.io/badge/Launch%20Live-GitHub%20Pages-0ea5e9.svg)](https://yusufkepir.github.io/curvegrab/)

**curvegrab** is a free, MIT-licensed, **100% browser-only** scientific plot digitizer (open-source WebPlotDigitizer alternative) for extracting numerical `(X, Y)` CSV datasets and ready-to-run **Python / Matplotlib** code directly from figures in research papers, PDFs, and textbooks.

▶ **[Launch Live Digitizer (Zero Install · Zero Server Upload)](https://yusufkepir.github.io/curvegrab/)** *(includes a pre-calibrated sample scientific plot to test Auto-Trace in 1 click!)*


![curvegrab interface screenshot](assets/screenshot.png)

---

## Key Features

- **Clipboard Paste (`Ctrl+V`) & Drag-and-Drop:** Screenshot any figure from a PDF paper and press `Ctrl+V` directly in the browser.
- **4-Point Linear & Logarithmic (`Log₁₀`) Axis Calibration:** Supports independent linear or log scales on X and Y with live cursor coordinate readout.
- **1-Click Auto Color-Trace (`✨ Auto-Trace Color`):** Click any pixel on a colored curve to automatically extract 70+ median-filtered data points across the entire plot box (robust against gridlines!).
- **Manual Precision Mode + Undo:** Click individual data points on scatter plots or dashed curves.
- **1-Click Exports:** Download clean sorted **CSV (`x,y`)** or copy a ready-to-run **Python / Matplotlib** script to your clipboard.

---

## Easy Setup Guide

### Option A: Traditional Setup (Zero `npm install` Required!)
```bash
git clone https://github.com/yusufkepir/curvegrab.git
cd curvegrab
python -m http.server 8775
```
Open `http://localhost:8775` (or use the live GitHub Pages link above).

### Option B: One-Sentence Setup with AI Coding Agents
- **Google Antigravity:** *"Clone https://github.com/yusufkepir/curvegrab, run `node tests/test_digitizer.mjs`, and serve it locally on port 8775 so I can digitize a paper plot."*
- **OpenAI Codex (`codex`):** *"Clone https://github.com/yusufkepir/curvegrab, verify `node tests/test_digitizer.mjs`, and open the digitizer locally."*
- **Claude Code (`claude`):** *"Clone https://github.com/yusufkepir/curvegrab, run the automated calibration tests, and explain how `autoTraceCurve` extracts median Y values."*

---

## License & Citation
Released under the [MIT License](LICENSE). Cite using [`CITATION.cff`](CITATION.cff).

---

## Free & Open-Source Scientific Suite

Explore all zero-install browser tools and Python packages (MIT licensed, no login, no data uploads):

| Category | Tools |
| :--- | :--- |
| **Publishing & Statistics** | [figprep](https://yusufkepir.github.io/figprep/) · [labstats](https://yusufkepir.github.io/labstats/) · [sciplot-free](https://yusufkepir.github.io/sciplot-free/) · [curvegrab](https://yusufkepir.github.io/curvegrab/) · [bibdoctor](https://github.com/yusufkepir/bibdoctor) · [scicheck](https://yusufkepir.github.io/scicheck/) |
| **Thermal & Spectroscopy** | [dma-insight](https://yusufkepir.github.io/dma-insight/) · [dsc-insight](https://yusufkepir.github.io/dsc-insight/) · [ftir-insight](https://yusufkepir.github.io/ftir-insight/) · [tga-insight](https://yusufkepir.github.io/tga-insight/) |
| **Mechanics, SEM & Composites** | [tensile-insight](https://yusufkepir.github.io/tensile-insight/) · [tensilelab (PyPI)](https://github.com/yusufkepir/tensilelab) · [impactgraph (PyPI)](https://github.com/yusufkepir/impactgraph) · [sem-measure](https://yusufkepir.github.io/sem-measure/) · [composite-mix](https://yusufkepir.github.io/composite-mix/) · [polyphase-lab](https://yusufkepir.github.io/polyphase-lab/) |

> **Feedback & Use:** These tools are actively being improved — feel free to use them with or without acknowledgement (no DOI required). Found a bug or have a feature request? Please open an issue on GitHub!
