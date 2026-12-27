# Spark Meter

The Spark Meter screen from Keefie's Figma file, built in React Native for iOS, in its empty and active states.

| Empty | Active | Scrolled |
| -- | -- | -- |
| <img src="docs/empty.jpg" width="260" alt="The empty state"> | <img src="docs/active.jpg" width="260" alt="The active state"> | <img src="docs/scrolled.jpg" width="260" alt="The rest of the page"> |

## Run it

You need Node 22.13 or newer, and Xcode with an iOS simulator.

```bash
npm install
npm run ios
```

It opens in Expo Go, so there's no native build. The design's size is an iPhone 15 or 16.

**Tap the mascot to switch between the empty and the active state.** The app starts on the empty one.

**Scroll for the rest of the page.** As in Figma's preview, the status bar and the tab bar stay in place.

## How it's built

- **One screen, two sets of data.** The states share every component. What changes is in [`sparkMeterStates.ts`](src/screens/sparkMeterStates.ts): the title, the days with a spark and the mood.
- **Sizes are Figma's own numbers.** `s(24)` means 24 in Figma, scaled to the width of the phone. You can check any value against the file.
- **Skia draws what React Native can't:** angular gradients, strokes inside a shape, shadows that show through a see-through fill, smoothed corners and the glass edge. It's all in [`components/skia`](src/components/skia).
- **`expo-blur` is only for the tab bar**, whose glass has to blur the page moving under it.

```
src/
  screens/      the screen, its two states and its people
  components/   the parts of the screen
    skia/       small drawing helpers
  theme/        colours, type and scale
```

## Choices worth knowing

- **Retro Vintage** ("3 days", "Start Showing up", "Great !", "Dry", "Sparkeefy") isn't included in the design, so those words are the letter shapes Figma exports. With the font file, [`Lettering.tsx`](src/components/Lettering.tsx) becomes plain text.
- **The glow behind the screen** is an image, because React Native has no match for Figma's noise.
- **The ring** is filled the same in both states, as in the design. It takes a `progress` from 0 to 1.
- **The status bar** is the phone's own, not a drawing of one.
- **The scroll view is flipped twice.** iOS blurs what passes under the status bar, which wiped the grain there. React Native only turns that off for an upside-down scroll view, so its parent flips it back.
- **One known difference:** Figma's glass bends the photo behind Emma's name a little. Here it's only blurred.
- **Other iPhones:** everything scales with the width, and the tab bar stays at the bottom.
- **The buttons, people and tabs** don't lead anywhere, as the design has no screens for them.

## Checks

```bash
npm run typecheck
npm run lint
```
