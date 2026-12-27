# 3. The ring

**In Figma now:** the ring has the same fill in both states (46.6%), and the app does the same.

**My suggestion:** let it grow with each day that has a spark. 3 of 7 days is 42.9%, close to the active design, and an empty week has an empty ring. [`SparkRing`](../../src/components/SparkRing.tsx) already takes a `progress` from 0 to 1, so it's a small change.

<p align="center">
  <img src="../note-ring.webp" width="360" alt="In the app the ring has the same fill in both states, as in Figma. In a demo of the suggestion it grows from an empty week to 7 of 7 days">
</p>

The growing ring in the clip is a demo, not in the app.

---

[1. Figma's preview](1-figma-preview.md) · [2. The font](2-font.md) · **3. The ring** · [Back to the project](../../README.md)
