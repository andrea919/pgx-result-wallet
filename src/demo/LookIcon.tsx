// The six looks a result can have: the five result types and the fail-safe card.
export type Look = 'relevant' | 'caution' | 'typical' | 'noData' | 'notInDemo' | 'failSafe'

// One icon per look (from the design canvas). The written label next to it says the same thing.
function LookIcon({ look, size = 22 }: { look: Look; size?: number }) {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
  }
  switch (look) {
    case 'relevant': // a triangle with an exclamation mark
      return (
        <svg {...common}>
          <path d="M12 3 2 20h20L12 3z" />
          <line x1="12" y1="9.5" x2="12" y2="14" />
          <circle cx="12" cy="17" r="0.6" fill="currentColor" />
        </svg>
      )
    case 'caution': // a circle with an exclamation mark
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <line x1="12" y1="7" x2="12" y2="13" />
          <circle cx="12" cy="16.5" r="0.6" fill="currentColor" />
        </svg>
      )
    case 'typical': // a circle with a level line, never a check mark
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <line x1="7.5" y1="12" x2="16.5" y2="12" />
        </svg>
      )
    case 'noData': // a dashed circle with a question mark
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" strokeDasharray="3 3" />
          <path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5v.5" />
          <circle cx="12" cy="17" r="0.6" fill="currentColor" />
        </svg>
      )
    case 'notInDemo': // a magnifier
      return (
        <svg {...common}>
          <circle cx="11" cy="11" r="7" />
          <line x1="16" y1="16" x2="21" y2="21" />
        </svg>
      )
    case 'failSafe': // a circle with a slash
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <line x1="5.6" y1="5.6" x2="18.4" y2="18.4" />
        </svg>
      )
  }
}

export default LookIcon
