# 3. The ring

**In Figma now:** the ring has the same fill in both states (46.6%), and the app does the same.

**My suggestion:** let it grow with each day that has a spark. 3 of 7 days is 42.9%, close to the active design, and an empty week has an empty ring. [`SparkRing`](../../src/components/SparkRing.tsx) already takes a `progress` from 0 to 1, so it's a small change.

<p align="center">
  <img src="../note-ring.webp" width="360" alt="In the app the ring has the same fill in both states, as in Figma. In a demo of the suggestion it grows from an empty week to 7 of 7 days">
</p>

The growing ring in the clip is a demo, not in the app.

---

<p align="center">
  <a href="2-font.md" title="Previous: The Retro Vintage font"><img src="../icons/previous.svg" width="132" height="44" alt="Previous: The Retro Vintage font"></a>
  <a href="../../README.md" title="Back to the project"><img src="../icons/home.svg" width="44" height="44" alt="Back to the project"></a>
  <a href="4-clock.md" title="Next: The clock and battery"><img src="../icons/next.svg" width="132" height="44" alt="Next: The clock and battery"></a>
</p>
