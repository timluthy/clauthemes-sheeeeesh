# clauthemes-sheeeeesh

Themes for my beloved Claude desktop.

A Claude Code mod with six looks for the Claude desktop and mobile apps, switched with one slash command:

| Theme | Look |
| --- | --- |
| `ocean` | cool blue-green, light and dark |
| `paper` | warm notebook paper, lamp-lit at night |
| `forest` | moss and pine, light and dark |
| `dusk` | a softly blurred mountain lake at dusk with pine silhouettes, frosted panels, purple surfaces and orange highlights, and a slow sun glow (dark only, still when reduced motion is on) |
| `matrix` | black and green, with columns of 1s and 0s falling slowly behind the chat, sharp with no blur (dark only, still when reduced motion is on) |
| `foto` | a photo rebuilt pixel by pixel, small and framed on the right, sharp, in its own colors, with warm dark panels and no blur (dark only). The traced photo isn't in this repo: `hooks/foto-scene.ts` says where to put one |

## Install

```
/plugin install clauthemes --marketplace timluthy/clauthemes-sheeeeesh
```

## Use

- `/clautheme` lists the themes and marks the current one.
- `/clautheme ocean` (or `paper`, `forest`, `dusk`, `matrix`, `foto`) switches theme. The choice is remembered across sessions.
- `/clautheme bg rain`, `bg photo` or `bg off` picks what the matrix theme shows behind the chat: the falling 1s and 0s, a traced photo pinned right with the 1s and 0s behind it, or plain black. Remembered across sessions. The traced photo isn't in this repo; `hooks/photo-scene.ts` says where to put one.
- `/clautheme off` goes back to the app's own theme.

The default theme is `matrix`. Themes draw in the desktop and mobile apps; the terminal keeps its own colors.

## Files

- `hooks/register.tsx`: sets the saved theme at session start, the `/clautheme` command, and draws the dusk and matrix scenes.
- `hooks/themes.ts`: the six color sets and the dusk SVG scene.
- `hooks/matrix-scene.ts`: the falling 1s and 0s SVG scene.
- `hooks/foto-scene.ts`: the foto theme's background, with a slot for a traced photo.
- `hooks/photo-scene.ts`: the photo background, with a slot for a traced portrait.
- `hooks/make-colors.js`: Claude Code's helper that turns a few colors into a full theme.
