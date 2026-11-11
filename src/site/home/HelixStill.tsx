import { RUNGS, geneOfRung } from './storyData.ts'

// A still drawing of the helix: shown while the 3D code loads, and instead of it
// when the browser cannot draw 3D (.claude/rules/motion.md). Decoration only.
const WIDTH = 260
const HEIGHT = 560
const RADIUS = 80
const TURNS = 2.3

// x of one strand at height t (0 to 1), and how near it is (1 = front, -1 = back).
const strand = (t: number, phase: number) => {
  const angle = t * TURNS * Math.PI * 2 + phase
  return { x: WIDTH / 2 + Math.cos(angle) * RADIUS, y: 10 + t * (HEIGHT - 20), depth: Math.sin(angle) }
}

function HelixStill({ lit }: { lit: number[] }) {
  const steps = Array.from({ length: 120 }, (_, i) => i)
  return (
    <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} aria-hidden="true" className="h-full w-full">
      {Array.from({ length: RUNGS }, (_, k) => {
        const t = (k + 0.5) / RUNGS
        const a = strand(t, 0)
        const b = strand(t, Math.PI)
        const on = lit.includes(geneOfRung(k))
        return (
          <line
            key={k}
            x1={a.x}
            y1={a.y}
            x2={b.x}
            y2={b.y}
            stroke={on ? 'var(--color-pine-deep)' : 'var(--color-scale-line)'}
            strokeWidth={on ? 6 : 3}
            strokeLinecap="round"
          />
        )
      })}
      {[0, Math.PI].map((phase) =>
        steps.map((i) => {
          const p = strand(i / 120, phase)
          const q = strand((i + 1) / 120, phase)
          const depth = (p.depth + q.depth) / 2
          return (
            <line
              key={`${phase}-${i}`}
              x1={p.x}
              y1={p.y}
              x2={q.x}
              y2={q.y}
              stroke="var(--color-pine)"
              strokeWidth={7 + 3 * depth}
              strokeLinecap="round"
              opacity={0.35 + 0.65 * ((depth + 1) / 2)}
            />
          )
        }),
      )}
    </svg>
  )
}

export default HelixStill
