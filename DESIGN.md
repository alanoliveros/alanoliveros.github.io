---
name: Native Habitat
description: A playful editorial playground for native HTML controls.
colors:
  primary: "#0000ee"
  crab: "#2673ed"
  ink: "#101010"
  footer: "#111111"
  black: "#000000"
  white: "#ffffff"
typography:
  display:
    fontFamily: "Instrument Sans, Arial, sans-serif"
    fontSize: "12.3cqw"
    fontWeight: 600
    lineHeight: 0.84
    letterSpacing: "-0.075em"
  headline:
    fontFamily: "Instrument Sans, Arial, sans-serif"
    fontSize: "clamp(2.6rem, 6.2vw, 10rem)"
    fontWeight: 500
    lineHeight: 0.94
    letterSpacing: "-0.065em"
  title:
    fontFamily: "Instrument Sans, Arial, sans-serif"
    fontSize: "clamp(1.25rem, 3vw, 5rem)"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "-0.045em"
  body:
    fontFamily: "Instrument Sans, Arial, sans-serif"
    fontSize: "clamp(1rem, 1.24vw, 1.5rem)"
    fontWeight: 500
    lineHeight: 1.4
  label:
    fontFamily: "IBM Plex Mono, monospace"
    fontSize: "clamp(0.75rem, 0.84vw, 1rem)"
    fontWeight: 500
    lineHeight: 1.4
spacing:
  gutter: "clamp(16px, 2.25vw, 52px)"
  compact: "8px"
  controls: "12px"
  row: "16px"
  footer: "40px"
components:
  navigation:
    typography: "{typography.label}"
    textColor: "{colors.ink}"
  about-button:
    typography: "{typography.label}"
    textColor: "{colors.ink}"
    padding: "0"
  disclosure:
    textColor: "{colors.primary}"
  index-row:
    typography: "{typography.title}"
    textColor: "{colors.ink}"
  index-row-hover:
    backgroundColor: "{colors.black}"
    textColor: "{colors.white}"
  permalink-hover:
    textColor: "{colors.primary}"
  footer:
    typography: "{typography.label}"
    backgroundColor: "{colors.footer}"
    textColor: "{colors.white}"
---

# Design System: Native Habitat

## Overview

**Creative North Star: "A browser playground"**

Native Habitat is a browser playground. Keep it informal, surprising and experimental. Invite people to play first and inspect the trick afterward. The visitor sees a crab, clicks a pixel and discovers a familiar checkbox. Use the same sequence for new exhibits. Give the visitor a specific action, then let them open a short explanation.

The page borrows its scale from a magazine and its labels from the HTML itself. Large headings share a ruled grid with small HTML tags. Keep the writing curious and direct. “Give him longer legs” teaches more here than a list of input features.

**Key Characteristics**

- Flat editorial layout with familiar browser controls.
- Oversized type alongside compact technical labels.
- Real HTML controls as the illustrations.
- Clickable hashes and arrows with consistent meanings.

## Colors

### Primary

- **Link Blue** (`#0000ee`) marks underlined disclosures and the hover or keyboard focus state of chapter permalinks.
- **Crab Blue** (`#2673ed`) belongs to the logo and favicon. The checkbox grid starts with the browser’s accent color.

### Neutral

- **Ink** (`#101010`) sets text and inherited rule colors on the browser’s white canvas.
- **Footer Ink** (`#111111`) forms the closing band. **Paper** (`#ffffff`) carries reversed text and the crab’s facial features.
- **Black** (`#000000`) fills an experiment row on hover and visible keyboard focus.

**The Browser Color Rule.** Let the browser paint native control states until the visitor chooses a shell color.

## Typography

Instrument Sans carries the masthead, headings and prose. IBM Plex Mono labels the controls and HTML elements. Both load from Google Fonts. The system uses fluid sizes tied to the available space.

| Role | Application |
| --- | --- |
| Display | One uppercase line in an inline-size container. Leave room for the linked hash. |
| Headline | The crab introduction uses the base heading. Chapter headings switch to uppercase at 8vw. |
| Chapter number | Instrument Sans, 400, 14vw, line height 0.78, tracking −0.085em. Alternate sides with the heading. |
| Title | Experiment index names. Reset tracking on adjacent code labels. |
| Body | Limit paragraphs to 52ch and the crab introduction to 34ch. |
| Label | Uppercase navigation and specimen labels. Keep HTML syntax legible in monospace. |

Standalone experiment headings use `clamp(2.8rem, 6vw, 6rem)` with line height 1 and tracking −0.055em. Treasure Hunt uses Georgia at 1.3rem with line height 1.5 to suggest a printed story.

## Layout

The shell in `src/layouts/Layout.module.scss` spans the viewport. Named grid areas place the header, main content and footer in rows sized `auto 1fr auto`. The minimum height is 100dvh with a 100vh fallback. The footer follows long content and sits at the bottom on short pages.

Use the shared gutter (`--p`) inside full-width rules. The crab and visitor log split into two equal columns. The specimen toolbar wraps with 12px gaps. Index rows use four columns (`10% 1fr 30% auto`) for number, title, tag and arrow.

At **760px and below**, stack the two-column sections, move navigation to a second line and hide the index tag. Keep the number, name and arrow. The crab stays 17 columns wide and grows to `min(92vw, 420px)`.

## Elevation & Depth

**The Flat Surface Rule.** Separate content with space, rules and contrast. Reserve overlays for native interactions.

The site adds no shadows. Index links invert in place. About opens a modal dialog, and the visitor log opens a native popover. Preserve the browser’s focus and dismissal behavior.

## Shapes

Square editorial regions meet along 1px solid rules. Native controls keep their platform-specific corners. The 16-unit pixel crab in `public/crab.svg` doubles as the favicon and the 40px home link. The masthead hash has four heavy strokes and occupies 11vw.

## Components

### Navigation and arrows

The header and footer use the mono label style. Links inherit the surrounding color and underline on hover. About is a borderless text button. The footer has 40px vertical padding.

| Arrow | Direction prop | Meaning |
| --- | --- | --- |
| → | `right` | Open an internal page, advance or submit an inquiry. |
| ↗ | `up-right` | Open an external site, profile or repository. |
| ↘ | `down-right` | Jump down from a prominent action or mobile navigation. |
| ↓ | `down` | Follow a standard section link. |
| ↑ | `up` | Return to the top or an earlier section. |
| ← | `left` | Go home, return to the index or visit the previous item. |

### Hashes and index rows

The masthead hash opens a random standalone experiment. It rotates −10° over 0.4s on hover or visible focus only when motion is welcome. Chapter numbers (#01, #02) link to sections. Three-digit experiment numbers (#001, #002, …) identify rows in catalog order. Keep the entire row clickable.

### Controls and explanations

- **Checkbox crab.** Arrange 187 native checkboxes in 17 columns and 11 rows. Use a single tab stop, arrow keys to move and Space to toggle. Keep the count, color picker, Grow back and Clear all within reach.
- **Visitor log.** Keep the form isolated in its own HTML document. It receives neither the site styles nor modern-normalize. The page sizes the frame to its contents.
- **Disable CSS.** The header checkbox temporarily disables the document stylesheets, including modern-normalize and web fonts. Keep labels and reading order meaningful when the grid disappears.
- **Treasure Hunt.** Indent nested disclosures with a dotted left rule. Let the native triangles reveal the path.
- **Wave Machine.** Turn 31 range controls upright with CSS. JavaScript moves their values after Play. Dragging a slider pauses the wave.

## Do's and Don'ts

- **Do** keep the first interaction visible and put the explanation in a disclosure.
- **Do** preserve visible keyboard focus and give each interactive graphic an accessible name.
- **Do** check both sides of the mobile breakpoint and try the page with CSS disabled.

- **Don’t** replace the crab or wave with a screenshot or a canvas.
- **Don’t** put a centered maximum width around the whole site. Limit prose locally.
- **Don’t** describe a JavaScript-driven effect as pure HTML. Explain which part the browser supplies.
