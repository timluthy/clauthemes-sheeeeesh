# clauthemes-sheeeeesh

Themes for my beloved Claude desktop.

A Claude Code mod with four looks for the Claude desktop and mobile apps, switched with one slash command:

| Theme | Look |
| --- | --- |
| `ocean` | cool blue-green, light and dark |
| `paper` | warm notebook paper, lamp-lit at night |
| `forest` | moss and pine, light and dark |
| `dusk` | a softly blurred mountain lake at dusk with pine silhouettes, frosted panels, purple surfaces and orange highlights, and a slow sun glow (dark only, still when reduced motion is on) |

## Install

```
/plugin install clauthemes --marketplace timluthy/clauthemes-sheeeeesh
```

## Use

- `/clautheme` lists the themes and marks the current one.
- `/clautheme ocean` (or `paper`, `forest`, `dusk`) switches theme. The choice is remembered across sessions.
- `/clautheme off` goes back to the app's own theme.

The default theme is `dusk`. Themes draw in the desktop and mobile apps; the terminal keeps its own colors.

## Files

- `hooks/register.tsx`: sets the saved theme at session start, the `/clautheme` command, and draws the dusk scene.
- `hooks/themes.ts`: the four color sets and the dusk SVG scene.
- `hooks/make-colors.js`: Claude Code's helper that turns a few colors into a full theme.
