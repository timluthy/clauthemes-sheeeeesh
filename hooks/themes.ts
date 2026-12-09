import type { ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'
import { MATRIX_SCENE_ID } from './matrix-scene.js'
import { FOTO_SCENE_ID } from './foto-scene.js'
import { PHOTO_SCENE_ID } from './photo-scene.js'

export type ThemeName = 'ocean' | 'paper' | 'forest' | 'dusk' | 'matrix' | 'foto'

export const THEME_NAMES: readonly ThemeName[] = ['ocean', 'paper', 'forest', 'dusk', 'matrix', 'foto']

export const DESCRIPTIONS: Record<ThemeName, string> = {
  ocean: 'cool blue-green, light and dark',
  paper: 'warm notebook paper, lamp-lit at night',
  forest: 'moss and pine, light and dark',
  dusk: 'a blurred mountain lake at dusk, purple and orange (dark only)',
  matrix: 'black and green terminal, with falling 1s and 0s or your photo behind it (dark only, /clautheme bg rain|photo|off)',
  foto: 'your photo, small and framed on the right, in its own colors, with warm dark panels and no blur (dark only)',
}

const ocean = makeColors({
  label: 'Ocean',
  roles: { accent: '#1f7a99', danger: '#c0453a', success: '#2f8a5e', warning: '#b07a1a', pro: '#5b5fb0' },
  light: {
    gray: {
      anchors: {
        'surface-0': '#e3eef1',
        'surface-1': '#ebf3f5',
        'surface-2': '#f4f9fa',
        'text-primary': '#10272e',
        'text-secondary': '#2f4a52',
        'text-muted': '#4a6670',
      },
    },
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#0d1a20',
        'surface-1': '#122229',
        'surface-2': '#172a32',
        'surface-3': '#1c313a',
        'text-primary': '#e4f1f4',
        'text-secondary': '#bcd3d9',
        'text-muted': '#97b2b9',
      },
    },
  },
})

const paper = makeColors({
  label: 'Paper',
  roles: { accent: '#2f5d8c', danger: '#b3392f', success: '#4e7d3a', warning: '#a86f14', pro: '#6d4f94' },
  light: {
    gray: {
      anchors: {
        'surface-0': '#efe6d3',
        'surface-1': '#f4ecdc',
        'surface-2': '#faf5e9',
        'text-primary': '#2a241d',
        'text-secondary': '#544a3d',
        'text-muted': '#6a5f50',
      },
    },
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#1f1a15',
        'surface-1': '#28221b',
        'surface-2': '#312a22',
        'surface-3': '#3a3229',
        'text-primary': '#f0e7d7',
        'text-secondary': '#cfc4b2',
        'text-muted': '#aca08d',
      },
    },
  },
})

const forest = makeColors({
  label: 'Forest',
  roles: { accent: '#3f7d4f', danger: '#b5443a', success: '#4f8a2f', warning: '#a87516', pro: '#76589a' },
  light: {
    gray: {
      anchors: {
        'surface-0': '#e4eadf',
        'surface-1': '#ecf1e7',
        'surface-2': '#f5f8f1',
        'text-primary': '#1a2618',
        'text-secondary': '#3b4a37',
        'text-muted': '#56664f',
      },
    },
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#121a13',
        'surface-1': '#182219',
        'surface-2': '#1e2a1f',
        'surface-3': '#233124',
        'text-primary': '#e6eee2',
        'text-secondary': '#c1cfbb',
        'text-muted': '#9db095',
      },
    },
  },
})

const dusk = makeColors({
  label: 'Dusk',
  only: 'dark',
  roles: { accent: '#f08a3c', danger: '#e0574f', success: '#6fbf73', warning: '#f2b544', pro: '#b38cf0' },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#1a1426',
        'surface-1': '#21192f',
        'surface-2': '#271e37',
        'surface-3': '#2c223e',
        'text-primary': '#f3ecfa',
        'text-secondary': '#d3c6e2',
        'text-muted': '#b1a2c4',
      },
    },
  },
})

const matrix = makeColors({
  label: 'Matrix',
  only: 'dark',
  roles: { accent: '#00e05a', danger: '#ff4d5e', success: '#a6ff4d', warning: '#ffc23d', pro: '#4de8d0' },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#030805',
        'surface-1': '#07100a',
        'surface-2': '#0a150d',
        'surface-3': '#0d1a10',
        'text-primary': '#d6ffe0',
        'text-secondary': '#9fe6b2',
        'text-muted': '#6fc487',
      },
    },
  },
})

const foto = makeColors({
  label: 'Foto',
  only: 'dark',
  roles: { accent: '#e0a080', danger: '#e0574f', success: '#7fbf6a', warning: '#e8b04a', pro: '#a98fd6' },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#15130f',
        'surface-1': '#1c1914',
        'surface-2': '#221e18',
        'surface-3': '#27221b',
        'text-primary': '#f3ece4',
        'text-secondary': '#d4c9bd',
        'text-muted': '#b2a596',
      },
    },
  },
})

export const PROBLEMS: Record<ThemeName, readonly string[]> = {
  ocean: ocean.problems,
  paper: paper.problems,
  forest: forest.problems,
  dusk: dusk.problems,
  matrix: matrix.problems,
  foto: foto.problems,
}

export const DUSK_SCENE_ID = 'dusk-lake'

export const LOOKS: Record<ThemeName, ThemeSetArgs> = {
  ocean: { colors: ocean.theme },
  paper: { colors: paper.theme },
  forest: { colors: forest.theme },
  dusk: {
    colors: dusk.theme,
    backdrop: { scene: DUSK_SCENE_ID, glass: { blur: 14, tint: '#1a1426', opacity: 0.62 } },
  },
  matrix: {
    colors: matrix.theme,
    // Blur 0: the digits stay sharp behind the panels, only darkened.
    backdrop: { scene: MATRIX_SCENE_ID, glass: { blur: 0, tint: '#030805', opacity: 0.7 } },
  },
  foto: {
    colors: foto.theme,
    // Blur 0: the photo stays sharp behind the panels, only darkened.
    backdrop: { scene: FOTO_SCENE_ID, glass: { blur: 0, tint: '#15130f', opacity: 0.35 } },
  },
}

/** What the matrix theme shows behind the chat. */
export type MatrixBackground = 'rain' | 'photo' | 'off'

export const MATRIX_BACKGROUNDS: readonly MatrixBackground[] = ['rain', 'photo', 'off']

/** The matrix look for each background, all sharp with no blur. */
export const MATRIX_LOOKS: Record<MatrixBackground, ThemeSetArgs> = {
  rain: LOOKS.matrix,
  photo: {
    colors: matrix.theme,
    backdrop: { scene: PHOTO_SCENE_ID, glass: { blur: 0, tint: '#030805', opacity: 0.6 } },
  },
  off: { colors: matrix.theme, backdrop: { color: '#030805' } },
}

// A dusk sky over mountains, a still lake and pine silhouettes, softened by a
// 2px blur. The sun glow breathes slowly; with reduced motion it rests lit.
export const DUSK_SCENE = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice">
<defs>
<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="#2a1b4a"/>
<stop offset="0.45" stop-color="#6b3a78"/>
<stop offset="0.75" stop-color="#d0646a"/>
<stop offset="1" stop-color="#f3a25a"/>
</linearGradient>
<linearGradient id="lake" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="#e08a5c"/>
<stop offset="0.35" stop-color="#7a3f72"/>
<stop offset="1" stop-color="#1e1430"/>
</linearGradient>
<radialGradient id="glow" cx="0.5" cy="0.5" r="0.5">
<stop offset="0" stop-color="#ffd59a" stop-opacity="0.95"/>
<stop offset="0.4" stop-color="#ff9e5a" stop-opacity="0.45"/>
<stop offset="1" stop-color="#ff7a4a" stop-opacity="0"/>
</radialGradient>
<filter id="soft" x="-5%" y="-5%" width="110%" height="110%">
<feGaussianBlur stdDeviation="2"/>
</filter>
</defs>
<style>
.glow { opacity: 0.85; transform-origin: 1120px 610px; animation: breathe 14s ease-in-out infinite; }
@keyframes breathe { 0% { opacity: 0.75; transform: scale(1); } 50% { opacity: 1; transform: scale(1.06); } 100% { opacity: 0.75; transform: scale(1); } }
@media (prefers-reduced-motion: reduce) { .glow { animation: none; opacity: 0.85; } }
</style>
<g filter="url(#soft)">
<!-- sky -->
<rect width="1600" height="640" fill="url(#sky)"/>
<!-- sun and glow -->
<circle class="glow" cx="1120" cy="610" r="260" fill="url(#glow)"/>
<circle cx="1120" cy="612" r="46" fill="#ffd9a0"/>
<!-- far mountains -->
<path d="M0 520 L150 430 L260 480 L420 360 L560 450 L700 390 L860 470 L1000 400 L1160 480 L1300 410 L1460 470 L1600 420 L1600 640 L0 640 Z" fill="#7d4a86" opacity="0.75"/>
<!-- near mountains -->
<path d="M0 600 L120 520 L240 570 L380 480 L520 560 L640 510 L780 580 L920 520 L1060 590 L1200 540 L1340 600 L1480 550 L1600 590 L1600 640 L0 640 Z" fill="#4b2a5e"/>
<!-- lake -->
<rect y="640" width="1600" height="360" fill="url(#lake)"/>
<!-- sun path on the water -->
<rect x="1070" y="650" width="100" height="5" rx="2" fill="#ffd9a0" opacity="0.7"/>
<rect x="1050" y="675" width="140" height="4" rx="2" fill="#ffc98a" opacity="0.5"/>
<rect x="1085" y="700" width="70" height="4" rx="2" fill="#ffc98a" opacity="0.4"/>
<rect x="1040" y="730" width="160" height="3" rx="2" fill="#ffb87a" opacity="0.3"/>
<!-- mountain reflection -->
<path d="M0 680 L120 760 L240 710 L380 800 L520 720 L640 770 L780 700 L920 760 L1060 690 L1200 740 L1340 680 L1480 730 L1600 690 L1600 640 L0 640 Z" fill="#4b2a5e" opacity="0.35"/>
<!-- left pines -->
<g fill="#140d1f">
<path d="M0 1000 L0 560 L30 600 L20 600 L55 650 L40 650 L80 710 L62 710 L105 780 L85 780 L130 860 L105 860 L150 1000 Z"/>
<path d="M120 1000 L175 640 L200 700 L190 700 L225 760 L210 760 L250 830 L232 830 L275 910 L255 910 L290 1000 Z"/>
<path d="M240 1000 L290 720 L312 770 L302 770 L335 820 L322 820 L355 880 L340 880 L375 950 L360 950 L385 1000 Z"/>
</g>
<!-- right pines -->
<g fill="#140d1f">
<path d="M1600 1000 L1600 600 L1572 640 L1582 640 L1548 690 L1562 690 L1522 750 L1540 750 L1498 820 L1518 820 L1470 900 L1495 900 L1455 1000 Z"/>
<path d="M1480 1000 L1430 700 L1408 750 L1418 750 L1385 805 L1398 805 L1362 865 L1378 865 L1340 940 L1356 940 L1330 1000 Z"/>
</g>
<!-- shore -->
<path d="M0 960 Q400 930 800 950 T1600 945 L1600 1000 L0 1000 Z" fill="#120b1b"/>
</g>
</svg>`
