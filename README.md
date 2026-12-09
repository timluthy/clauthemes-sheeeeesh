# clauthemes-sheeeeesh

Themes for my beloved Claude desktop.

A Claude Code mod with five looks for the Claude desktop and mobile apps, switched with one slash command:

| Theme | Look |
| --- | --- |
| `ocean` | cool blue-green, light and dark |
| `paper` | warm notebook paper, lamp-lit at night |
| `forest` | moss and pine, light and dark |
| `dusk` | a softly blurred mountain lake at dusk with pine silhouettes, frosted panels, purple surfaces and orange highlights, and a slow sun glow (dark only, still when reduced motion is on) |
| `matrix` | black and green, with columns of 1s and 0s falling slowly behind the chat, sharp with no blur (dark only, still when reduced motion is on) |

## Install

```
/plugin install clauthemes --marketplace timluthy/clauthemes-sheeeeesh
```

## Use

- `/clautheme` lists the themes and marks the current one.
- `/clautheme ocean` (or `paper`, `forest`, `dusk`, `matrix`) switches theme. The choice is remembered across sessions.
- `/clautheme rain off` turns the falling 1s and 0s off (plain black), `/clautheme rain on` brings them back. Remembered across sessions.
- `/clautheme off` goes back to the app's own theme.

The default theme is `matrix`. Themes draw in the desktop and mobile apps; the terminal keeps its own colors.

## Files

- `hooks/register.tsx`: sets the saved theme at session start, the `/clautheme` command, and draws the dusk and matrix scenes.
- `hooks/themes.ts`: the five color sets and the dusk SVG scene.
- `hooks/matrix-scene.ts`: the falling 1s and 0s SVG scene.
- `hooks/make-colors.js`: Claude Code's helper that turns a few colors into a full theme.
