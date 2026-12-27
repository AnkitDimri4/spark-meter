# 4. The clock and battery

**In Figma now:** the clock and battery stay in place, and the page scrolls behind them. At the end of the page, "A thoughtful text" runs into the time and "Plan Something" runs into the battery.

**In the app:** the page's own background stays behind the clock and battery, and the page fades out just below them. The time stays easy to read, and the first screen looks the same as in the design. It's `StatusBarBackdrop` in [`Backdrop.tsx`](../../src/components/Backdrop.tsx).

<p align="center">
  <img src="../note-clock.webp" width="360" alt="In Figma's preview, the buttons run into the clock and battery at the end of the page. In the app, the page fades out before it reaches them">
</p>

---

<p align="center">
  <a href="3-ring.md" title="Previous: The ring"><img src="../icons/previous.svg" width="132" height="44" alt="Previous: The ring"></a>
  <a href="../../README.md" title="Back to the project"><img src="../icons/home.svg" width="44" height="44" alt="Back to the project"></a>
</p>
