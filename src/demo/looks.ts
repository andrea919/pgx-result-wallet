import type { Look } from './LookIcon.tsx'

// Badge colors per result look, on screen (DESIGN.md, "Result types"): the type's color on a faint tint of itself.
// Red is only for "relevant". The written label always goes with the color.
export const BADGE: Record<Look, string> = {
  relevant: 'text-relevant-red bg-relevant-red/10',
  caution: 'text-caution-ochre bg-caution-ochre/10',
  typical: 'text-typical-slate bg-typical-slate/10',
  noData: 'text-no-data-gray bg-no-data-gray/10',
  notInDemo: 'text-no-data-gray bg-no-data-gray/10',
  failSafe: 'text-ink bg-ink/10',
}

// The thick left edge of a card, in the look's color. "No data" is dashed and fail-safe double, so color is never the only cue.
export const EDGE: Record<Look, string> = {
  relevant: 'border-l-relevant-red',
  caution: 'border-l-caution-ochre',
  typical: 'border-l-typical-slate',
  noData: 'border-l-no-data-gray [border-left-style:dashed]',
  notInDemo: 'border-l-no-data-gray',
  failSafe: 'border-l-ink [border-left-style:double]',
}
