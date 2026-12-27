<div align="center">

# Spark Meter

The Spark Meter screen from Keefie's Figma file, built in **React Native for iOS**, in its empty and active states.

[![Checks](https://github.com/AnkitDimri4/spark-meter/actions/workflows/checks.yml/badge.svg)](https://github.com/AnkitDimri4/spark-meter/actions/workflows/checks.yml)
[![React Native](https://img.shields.io/badge/React_Native-0.88-149ECA?logo=react&logoColor=white)](https://reactnative.dev)
[![Expo](https://img.shields.io/badge/Expo_SDK-58-000020?logo=expo&logoColor=white)](https://expo.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Skia](https://img.shields.io/badge/React_Native_Skia-2.14-6D28D9)](https://shopify.github.io/react-native-skia/)

<img src="docs/banner.jpg" alt="The Spark Meter screen on two phones: the empty state and the active state" width="880">

</div>

---

## Highlights

- **Both states from the design.** Tap the mascot to switch between empty and active. The app opens on the empty one.
- **The whole page, not only the first screen.** Scroll to reach "Explore more of Sparkeefy". The status bar and the tab bar stay in place, and the page fades out before it reaches the clock.
- **Checked against Figma, part by part.** Text and icons sit within about 0.2 pt of the design ([the numbers](#compared-with-figma)).
- **Drawn in code.** The ring, gradients, shadows, dashed outline and glass edges are drawn with Skia, not exported as pictures.
- **Clean switching.** Both states' words and flames stay loaded, so a tap never shows a stretched word or an empty circle.
- **Labelled for VoiceOver.** The title, each day, the mood line and every button have a spoken name.

## See it running

<div align="center">

<img src="docs/recording.webp" width="340" alt="The app on the iPhone 16 simulator: opened from Expo Go in the empty state, switched to active, scrolled to the end and back">

The iPhone 16 simulator: Home Screen, Expo Go, empty state, active state, the end of the page and back.

</div>

## Screenshots

The empty state, the active state, and the end of the page.

<p align="center">
  <img src="docs/empty.jpg" width="240" alt="The empty state">
  <img src="docs/active.jpg" width="240" alt="The active state">
  <img src="docs/scrolled.jpg" width="240" alt="The page scrolled to its end">
</p>

## Run it

You need Node 22.13 or newer, and Xcode with an iOS simulator.

```bash
git clone https://github.com/AnkitDimri4/spark-meter.git
cd spark-meter
npm install
npm run ios
```

It opens in Expo Go, so there's no native build to wait for. To compare it with the design, use an iPhone 15 or 16: that's the size of the Figma frame. The blue gear that may show in the corner is Expo Go's own button, not part of the app.

## Compared with Figma

I laid the simulator's screenshots over Figma's own export, on an iPhone 16 at full size. This is the average difference in colour per pixel, where 0 is identical and 255 is black against white.

| Part | Empty | Active |
|---|:---:|:---:|
| **Whole screen** | **2.2** | **2.3** |
| Title | 1.2 | 1.2 |
| Week strip | 1.8 | 2.2 |
| Mood line | 3.9 | 3.5 |
| Ring and mascot | 1.9 | 1.9 |
| Buttons | 2.2 | 2.3 |
| Emma | 4.7 | 4.7 |
| Jensen, Jake and the add button | 1.4 to 1.9 | 1.4 to 1.9 |
| Tab bar | 2.1 | 2.1 |

**One known difference:** Figma's glass bends the photo behind Emma's name a little. Here it's only blurred.

**One difference on purpose:** in Figma's preview the page runs into the clock and battery when you scroll. Here it fades out just below them ([before and after](docs/suggestions/4-clock.md)). The two screens in the design look the same with it.

It was also checked by eye on the iPhone SE (3rd generation), 17 and 18 Pro Max simulators. It hasn't been run on a physical iPhone.

## Tech stack

| What | Why |
|---|---|
| React Native 0.88, React 19, Expo SDK 58 | The app, running in Expo Go |
| TypeScript, strict | Types for the states, the days and the words |
| `@shopify/react-native-skia` | What React Native can't draw: angular gradients, strokes inside a shape, shadows behind a see-through fill, smoothed corners and the glass edge |
| `expo-blur` | Only the tab bar, whose glass has to blur the page moving under it |
| `expo-image` | The photos, the mascot, the icons and the lettering |
| `react-native-safe-area-context` | How tall the status bar is on each iPhone |
| `@react-native-masked-view/masked-view` | The fade under the clock, so the glow and its grain still show behind it |
| Poppins, from `@expo-google-fonts` | The design's text font |

## Project structure

```
App.tsx              loads the fonts, then shows the screen
src/
├── screens/
│   ├── SparkMeterScreen.tsx    the screen and its scrolling page
│   ├── sparkMeterStates.ts     what changes between empty and active
│   ├── people.ts               the people in the row
│   └── exploreMore.ts          the words at the end of the page
├── components/                 the parts of the screen, one file each
│   └── skia/                   small drawing helpers
├── theme/                      colours, type and scale
└── types/                      types for the masked view, whose own don't fit React Native 0.88
assets/              images, icons and lettering from the Figma file
docs/                the pictures, the clips and a page for each suggestion
```

- **One screen, two sets of data.** The states share every component. Only the title, the days with a spark and the mood change, in [`sparkMeterStates.ts`](src/screens/sparkMeterStates.ts).
- **Sizes are Figma's own numbers.** `s(24)` means 24 in Figma, scaled to the width of the phone, so any value can be checked against the file.

## My suggestions

The app is built the same as the two designs in Figma. The first three are only ideas. The fourth is in the app.

<table>
  <tr>
    <th width="25%">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;1.&nbsp;Figma's&nbsp;preview&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</th>
    <th width="25%">&nbsp;&nbsp;2.&nbsp;Retro&nbsp;Vintage&nbsp;font&nbsp;&nbsp;</th>
    <th width="25%">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;3.&nbsp;The&nbsp;ring&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</th>
    <th width="25%">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;4.&nbsp;The&nbsp;clock&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</th>
  </tr>
  <tr>
    <td align="center"><a href="docs/suggestions/1-figma-preview.md"><img src="docs/note-space.webp" width="176" alt="The Figma file, then its preview opening on a label and scrolling up into empty space, then the app, the same as the design"></a></td>
    <td align="center"><a href="docs/suggestions/2-font.md"><img src="docs/note-font.webp" width="176" alt="The words in the app look the same as Figma. In a demo without the font file, 4 days falls back to a plain font"></a></td>
    <td align="center"><a href="docs/suggestions/3-ring.md"><img src="docs/note-ring.webp" width="176" alt="In the app the ring has the same fill in both states, as in Figma. In a demo of the suggestion it grows from an empty week to 7 of 7 days"></a></td>
    <td align="center"><a href="docs/suggestions/4-clock.md"><img src="docs/note-clock.webp" width="176" alt="In Figma's preview, the buttons run into the clock and battery at the end of the page. In the app, the page fades out before it reaches them"></a></td>
  </tr>
  <tr>
    <td valign="top"><b>In Figma now</b><br>The preview opens on the "Spark Meter" label and scrolls up into empty space.</td>
    <td valign="top"><b>In Figma now</b><br>The font isn't in the file, so the app uses its exact letter shapes for the words in the design.</td>
    <td valign="top"><b>In Figma now</b><br>The ring has the same fill in both states, and so does the app.</td>
    <td valign="top"><b>In Figma now</b><br>The page scrolls behind the clock and battery, so the buttons run into them.</td>
  </tr>
  <tr>
    <td valign="top"><b>My suggestion</b><br>Start it on the empty state, and take the leftover layers out of the frames.</td>
    <td valign="top"><b>My suggestion</b><br>Share the font file, so the title can show any number of days.</td>
    <td valign="top"><b>My suggestion</b><br>Let it grow with each day that has a spark.</td>
    <td valign="top"><b>In the app</b><br>The page fades out just under the clock, so the time and battery stay clear.</td>
  </tr>
  <tr>
    <td align="center"><a href="docs/suggestions/1-figma-preview.md"><img src="docs/icons/details.svg" width="132" height="44" alt="Details: Figma's preview"></a></td>
    <td align="center"><a href="docs/suggestions/2-font.md"><img src="docs/icons/details.svg" width="132" height="44" alt="Details: Retro Vintage font"></a></td>
    <td align="center"><a href="docs/suggestions/3-ring.md"><img src="docs/icons/details.svg" width="132" height="44" alt="Details: The ring"></a></td>
    <td align="center"><a href="docs/suggestions/4-clock.md"><img src="docs/icons/details.svg" width="132" height="44" alt="Details: The clock and battery"></a></td>
  </tr>
</table>

The "Spark Meter" label and the empty space aren't part of the two designs, so they aren't in the app. The growing ring and "4 days" are demos.

## Choices worth knowing

- **The space at the end of the page is kept.** The page is as long as in Figma's preview, which also keeps the last text clear of the tab bar.
- **The glow behind the screen** is an image, because React Native has no match for Figma's noise.
- **The status bar** is the phone's own, not a drawing of one. The same background sits behind it, moving with the page, so the page can fade out there without a visible edge.
- **The scroll view is flipped twice.** iOS blurs what passes under the status bar, which wiped the grain there. React Native only turns that off for an upside-down scroll view, so its parent flips it back.
- **Other iPhones:** everything scales with the width, and the tab bar stays at the bottom.
- **The buttons, people and tabs** don't lead anywhere, as the design has no screens for them.

## Checks

```bash
npm run typecheck
npm run lint
```

GitHub runs both on every push, and builds the iOS bundle too ([`checks.yml`](.github/workflows/checks.yml)).

## Author

**Ankit Dimri** · Full-Stack Software Engineer · Dehradun, India

[![GitHub](https://img.shields.io/badge/GitHub-AnkitDimri4-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/AnkitDimri4)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-ankit--dimri-0A66C2?style=for-the-badge&logo=data:image/svg%2bxml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI%2BPHBhdGggZmlsbD0iI2ZmZiIgZD0iTTIwLjQ0NyAyMC40NTJoLTMuNTU0di01LjU2OWMwLTEuMzI4LS4wMjctMy4wMzctMS44NTItMy4wMzctMS44NTMgMC0yLjEzNiAxLjQ0NS0yLjEzNiAyLjkzOXY1LjY2N0g5LjM1MVY5aDMuNDE0djEuNTYxaC4wNDZjLjQ3Ny0uOSAxLjYzNy0xLjg1IDMuMzctMS44NSAzLjYwMSAwIDQuMjY3IDIuMzcgNC4yNjcgNS40NTV2Ni4yODZ6TTUuMzM3IDcuNDMzYy0xLjE0NCAwLTIuMDYzLS45MjYtMi4wNjMtMi4wNjUgMC0xLjEzOC45Mi0yLjA2MyAyLjA2My0yLjA2MyAxLjE0IDAgMi4wNjQuOTI1IDIuMDY0IDIuMDYzIDAgMS4xMzktLjkyNSAyLjA2NS0yLjA2NCAyLjA2NXptMS43ODIgMTMuMDE5SDMuNTU1VjloMy41NjR2MTEuNDUyek0yMi4yMjUgMEgxLjc3MUMuNzkyIDAgMCAuNzc0IDAgMS43Mjl2MjAuNTQyQzAgMjMuMjI3Ljc5MiAyNCAxLjc3MSAyNGgyMC40NTFDMjMuMiAyNCAyNCAyMy4yMjcgMjQgMjIuMjcxVjEuNzI5QzI0IC43NzQgMjMuMiAwIDIyLjIyMiAwaC4wMDN6Ii8%2BPC9zdmc%2B)](https://www.linkedin.com/in/ankit-dimri-a6ab98263)
[![Portfolio](https://img.shields.io/badge/Portfolio-Open-6D28D9?style=for-the-badge)](https://portfolio-nine-orcin-33.vercel.app/)

---

<div align="center">
  The design, photos and lettering come from Keefie's Figma file and aren't free to reuse.
</div>
