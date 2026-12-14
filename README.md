# 八大山人艺术全览图志 · Bada Shanren Art Atlas

**English** · [简体中文](README.zh-CN.md)

[![Live demo](https://img.shields.io/badge/Demo-tools.xiaosang.cc-9E2A22)](https://tools.xiaosang.cc/bada-shanren-art/)

![Screenshot of the Bada Shanren atlas](assets/screenshot.png)

An interactive, chart-first monograph on Bada Shanren (Zhu Da, 1626–1705), the Ming-loyalist painter-monk who rewrote ink painting with white-eyed birds, one-stroke fish and vast empty paper. Every painting shown is a real museum scan; every number is measured from those scans.

**Live demo:** https://tools.xiaosang.cc/bada-shanren-art/  
**Repository:** https://github.com/holynova/bada-shanren-art

<img src="assets/qr.png" alt="QR code for the live demo" width="120">

## What is inside

- **Eight chapters** of SVG charts: an 80-year timeline, the evolution of his names, white-eye anatomy, negative-space and centre-of-mass measurements, five compositional devices, a six-axis style radar, a lineage graph and a collection map.
- **Measured, not guessed:** average white space across 15 paintings is 80.5%; ink-density of the *Fish and Ducks* handscroll was sampled into a 90-point waveform.
- **Handscroll theatre:** drag the 9,712 px *Fish and Ducks* scroll right to left, synced with its waveform.
- **Composition lab:** toggle centre-of-mass, tension lines, seal counterweight and rule-of-thirds layers over the original works.
- **Museum lightbox** with keyboard navigation, zoom, and a gallery of 17 works.

## Run locally

```bash
python3 -m http.server 8765
# open http://127.0.0.1:8765/
```

No build step, no dependencies: plain HTML, CSS and JavaScript.

## Sources and limits

Images come from public-domain museum scans via Wikimedia Commons. Measurements use simple brightness thresholds on downsampled images, so treat percentages as illustrative, not scholarly. Museum holdings counts are approximate.

Version 1.0.0 · MIT
