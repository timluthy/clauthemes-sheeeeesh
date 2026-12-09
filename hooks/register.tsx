import type { EngineInterface, Register } from 'claude-code'

import { MATRIX_SCENE, MATRIX_SCENE_ID } from './matrix-scene.js'
import { FOTO_SCENE, FOTO_SCENE_ID } from './foto-scene.js'
import { PHOTO_SCENE, PHOTO_SCENE_ID } from './photo-scene.js'
import {
  DESCRIPTIONS,
  DUSK_SCENE,
  DUSK_SCENE_ID,
  LOOKS,
  MATRIX_BACKGROUNDS,
  MATRIX_LOOKS,
  PROBLEMS,
  THEME_NAMES,
} from './themes.js'
import type { MatrixBackground, ThemeName } from './themes.js'

const STORE_KEY = 'theme'
const BG_KEY = 'bg'
// Before the photo there was only rain on or off, under this key.
const OLD_RAIN_KEY = 'rain'
const DEFAULT_THEME: ThemeName = 'matrix'
const DEFAULT_BACKGROUND: MatrixBackground = 'photo'

function isBackground(value: unknown): value is MatrixBackground {
  return typeof value === 'string' && (MATRIX_BACKGROUNDS as readonly string[]).includes(value)
}

/** What the matrix theme shows behind the chat: the photo unless chosen otherwise. */
async function background($: EngineInterface): Promise<MatrixBackground> {
  const stored = await $.store.get(BG_KEY)

  if (isBackground(stored)) {
    return stored
  }

  return (await $.store.get(OLD_RAIN_KEY)) === 'off' ? 'off' : DEFAULT_BACKGROUND
}

function isThemeName(value: unknown): value is ThemeName {
  return typeof value === 'string' && (THEME_NAMES as readonly string[]).includes(value)
}

async function apply($: EngineInterface, name: ThemeName): Promise<string | undefined> {
  const unpainted = PROBLEMS[name].find(line => line.startsWith("Desktop won't paint"))

  if (unpainted !== undefined) {
    $.ui.log(`clauthemes ${name}: ${unpainted}`)
  }
  const look = name === 'matrix' ? MATRIX_LOOKS[await background($)] : LOOKS[name]
  const set = await $.theme.set(look)

  return set.isDrawn ? undefined : set.reason
}

function listing(current: ThemeName | undefined): string {
  return THEME_NAMES.map(name => `${name === current ? '>' : ' '} ${name}: ${DESCRIPTIONS[name]}`).join('\n')
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.command.register({
      name: 'clautheme',
      description: `Switch theme: ${THEME_NAMES.join(', ')}, or off; bg rain|photo|off for the background`,
    })
    const stored = await $.store.get(STORE_KEY)

    if (stored !== 'off') {
      await apply($, isThemeName(stored) ? stored : DEFAULT_THEME)
    }

    return next(e)
  })

  on('command.run', { command: 'clautheme' }, async ($, e) => {
    const wanted = e.args.trim().toLowerCase()
    const stored = await $.store.get(STORE_KEY)
    const current = stored === 'off' ? undefined : isThemeName(stored) ? stored : DEFAULT_THEME

    if (wanted === '' || wanted === 'list') {
      return {
        text: `Themes (/clautheme <name> or /clautheme off):\n${listing(current)}\n\nMatrix background: ${await background($)}. /clautheme bg rain|photo|off`,
      }
    }
    const [word, choice] = wanted.split(/\s+/)

    if (word === 'bg' || word === 'rain' || word === 'photo') {
      // `rain on|off` still works as before; `photo` alone picks the photo.
      const picked =
        word === 'photo' ? 'photo' : word === 'rain' ? (choice === 'off' ? 'off' : 'rain') : choice

      if (!isBackground(picked)) {
        return { text: 'Use /clautheme bg rain, /clautheme bg photo or /clautheme bg off.' }
      }
      await $.store.set(BG_KEY, picked)
      if (current === 'matrix') {
        await apply($, 'matrix')
      }

      return {
        text:
          `Matrix background: ${picked}.` +
          (current === 'matrix' ? '' : ' It shows with the matrix theme: /clautheme matrix'),
      }
    }
    if (wanted === 'off') {
      await $.store.set(STORE_KEY, 'off')
      await $.theme.clear()

      return { text: 'clauthemes off: back to the app theme.' }
    }
    if (!isThemeName(wanted)) {
      return { text: `Unknown theme "${wanted}". Pick one of:\n${listing(current)}` }
    }
    await $.store.set(STORE_KEY, wanted)
    const notDrawn = await apply($, wanted)

    return {
      text:
        notDrawn === undefined
          ? `Theme set: ${wanted}.`
          : `Theme saved as ${wanted}, but nothing draws here: ${notDrawn}`,
    }
  })

  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    if (e.surface !== 'desktop' && e.surface !== 'mobile') {
      return next(e)
    }
    const { Svg } = $.ui.resolve(e)

    if (e.props.scene === FOTO_SCENE_ID) {
      return <Svg source={FOTO_SCENE} alt="A portrait photo redrawn in flat color tones" isInteractive />
    }
    if (e.props.scene === PHOTO_SCENE_ID) {
      return <Svg source={PHOTO_SCENE} alt="A green traced portrait with 1s and 0s falling behind it" isInteractive />
    }
    if (e.props.scene === MATRIX_SCENE_ID) {
      return <Svg source={MATRIX_SCENE} alt="Columns of 1s and 0s falling slowly over black" isInteractive />
    }
    if (e.props.scene !== DUSK_SCENE_ID) {
      return next(e)
    }

    return <Svg source={DUSK_SCENE} alt="A mountain lake at dusk with pine silhouettes" isInteractive />
  })
}
