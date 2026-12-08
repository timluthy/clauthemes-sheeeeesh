import type { EngineInterface, Register } from 'claude-code'

import { DESCRIPTIONS, DUSK_SCENE, DUSK_SCENE_ID, LOOKS, PROBLEMS, THEME_NAMES } from './themes.js'
import type { ThemeName } from './themes.js'

const STORE_KEY = 'theme'
const DEFAULT_THEME: ThemeName = 'dusk'

function isThemeName(value: unknown): value is ThemeName {
  return typeof value === 'string' && (THEME_NAMES as readonly string[]).includes(value)
}

async function apply($: EngineInterface, name: ThemeName): Promise<string | undefined> {
  const unpainted = PROBLEMS[name].find(line => line.startsWith("Desktop won't paint"))

  if (unpainted !== undefined) {
    $.ui.log(`clauthemes ${name}: ${unpainted}`)
  }
  const set = await $.theme.set(LOOKS[name])

  return set.isDrawn ? undefined : set.reason
}

function listing(current: ThemeName | undefined): string {
  return THEME_NAMES.map(name => `${name === current ? '>' : ' '} ${name}: ${DESCRIPTIONS[name]}`).join('\n')
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.command.register({
      name: 'clautheme',
      description: `Switch theme: ${THEME_NAMES.join(', ')}, or off`,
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
      return { text: `Themes (/clautheme <name> or /clautheme off):\n${listing(current)}` }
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
    if ((e.surface !== 'desktop' && e.surface !== 'mobile') || e.props.scene !== DUSK_SCENE_ID) {
      return next(e)
    }
    const { Svg } = $.ui.resolve(e)

    return <Svg source={DUSK_SCENE} alt="A mountain lake at dusk with pine silhouettes" isInteractive />
  })
}
