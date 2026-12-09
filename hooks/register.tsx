import type { EngineInterface, Register } from 'claude-code'

import { MATRIX_SCENE, MATRIX_SCENE_ID } from './matrix-scene.js'
import { DESCRIPTIONS, DUSK_SCENE, DUSK_SCENE_ID, LOOKS, MATRIX_PLAIN, PROBLEMS, THEME_NAMES } from './themes.js'
import type { ThemeName } from './themes.js'

const STORE_KEY = 'theme'
const RAIN_KEY = 'rain'
const DEFAULT_THEME: ThemeName = 'matrix'

/** Whether the matrix theme shows its falling 1s and 0s: on unless turned off. */
async function rainOn($: EngineInterface): Promise<boolean> {
  return (await $.store.get(RAIN_KEY)) !== 'off'
}

function isThemeName(value: unknown): value is ThemeName {
  return typeof value === 'string' && (THEME_NAMES as readonly string[]).includes(value)
}

async function apply($: EngineInterface, name: ThemeName): Promise<string | undefined> {
  const unpainted = PROBLEMS[name].find(line => line.startsWith("Desktop won't paint"))

  if (unpainted !== undefined) {
    $.ui.log(`clauthemes ${name}: ${unpainted}`)
  }
  const look = name === 'matrix' && !(await rainOn($)) ? MATRIX_PLAIN : LOOKS[name]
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
      description: `Switch theme: ${THEME_NAMES.join(', ')}, or off; rain on/off for the 1s and 0s`,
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
      const rain = (await rainOn($)) ? 'on' : 'off'

      return {
        text: `Themes (/clautheme <name> or /clautheme off):\n${listing(current)}\n\nBackground 1s and 0s (matrix theme): ${rain}. /clautheme rain on|off`,
      }
    }
    const rainArgs = wanted.split(/\s+/)

    if (rainArgs[0] === 'rain' || rainArgs[0] === 'bg') {
      const turn = rainArgs[1] ?? ((await rainOn($)) ? 'off' : 'on')

      if (turn !== 'on' && turn !== 'off') {
        return { text: 'Use /clautheme rain on or /clautheme rain off.' }
      }
      await $.store.set(RAIN_KEY, turn)
      if (current === 'matrix') {
        await apply($, 'matrix')
      }

      return {
        text:
          `Background 1s and 0s: ${turn}.` +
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

    if (e.props.scene === MATRIX_SCENE_ID) {
      return <Svg source={MATRIX_SCENE} alt="Columns of 1s and 0s falling slowly over black" isInteractive />
    }
    if (e.props.scene !== DUSK_SCENE_ID) {
      return next(e)
    }

    return <Svg source={DUSK_SCENE} alt="A mountain lake at dusk with pine silhouettes" isInteractive />
  })
}
