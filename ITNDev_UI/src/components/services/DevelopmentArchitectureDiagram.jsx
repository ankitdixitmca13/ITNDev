import { motion, useReducedMotion } from 'framer-motion'
import { cn } from '@/lib/cn'
import { ENTERPRISE as C } from '@/components/diagrams/tokens'

const CX = 260
const FLOW = [
  { label: 'UI', y: 48, icon: 'ui' },
  { label: 'API', y: 118, icon: 'api' },
  { label: 'Business Logic', y: 188, icon: 'logic' },
  { label: 'Database', y: 258, icon: 'db' },
  { label: 'Deployment', y: 328, icon: 'deploy' },
  { label: 'Users', y: 398, icon: 'users' },
]

/** Development hero — software application workflow. */
export default function DevelopmentArchitectureDiagram({ className, tone = 'dark' }) {
  const reduceMotion = useReducedMotion()
  const light = tone === 'light'
  const nodeFill = light ? C.white : C.navyDeep
  const nodeStroke = light ? C.blue : C.sky
  const labelFill = light ? C.navy : '#E2E8F0'
  const iconStroke = light ? C.blue : C.ice
  const lineStroke = light ? C.blue : C.sky
  const flowStroke = light ? C.blue : C.ice

  return (
    <div
      className={cn('relative w-full', className)}
      role="img"
      aria-label="Software workflow: UI, API, Business Logic, Database, Deployment, and Users"
    >
      <svg viewBox="0 0 520 460" className="mx-auto h-auto w-full max-w-lg" aria-hidden="true">
        <defs>
          <radialGradient id={`dev-halo-${tone}`} cx="50%" cy="35%" r="50%">
            <stop stopColor={C.blue} stopOpacity={light ? 0.08 : 0.12} />
            <stop offset="1" stopColor={light ? C.surface : C.navyDeep} stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="520" height="460" fill="transparent" />
        <ellipse cx={CX} cy="200" rx="170" ry="130" fill={`url(#dev-halo-${tone})`} />

        <line x1={CX} y1={60} x2={CX} y2={398} stroke={lineStroke} strokeOpacity="0.3" strokeWidth="1.25" />
        {!reduceMotion ? (
          <motion.line
            x1={CX}
            y1={60}
            x2={CX}
            y2={398}
            stroke={flowStroke}
            strokeWidth="1.3"
            strokeDasharray="4 11"
            strokeLinecap="round"
            opacity={0.5}
            initial={{ strokeDashoffset: 0 }}
            animate={{ strokeDashoffset: -56 }}
            transition={{ duration: 2.6, repeat: Infinity, ease: 'linear' }}
          />
        ) : null}

        {FLOW.map((node) => (
          <g key={node.label}>
            <rect
              x={CX - 18}
              y={node.y - 18}
              width="36"
              height="36"
              rx="10"
              fill={nodeFill}
              stroke={nodeStroke}
              strokeOpacity={light ? 0.45 : 0.35}
              strokeWidth="1.1"
            />
            <Icon type={node.icon} cx={CX} cy={node.y} stroke={iconStroke} />
            <text
              x={CX + 30}
              y={node.y + 4}
              fill={labelFill}
              fontFamily="ui-sans-serif,system-ui,sans-serif"
              fontSize="13"
              fontWeight="500"
            >
              {node.label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  )
}

function Icon({ type, cx, cy, stroke = C.ice }) {
  const s = { fill: 'none', stroke, strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' }
  const t = `translate(${cx},${cy})`
  switch (type) {
    case 'ui':
      return (
        <g transform={t} {...s}>
          <rect x="-8" y="-6" width="16" height="12" rx="2" />
          <path d="M-8 -2 H8" />
        </g>
      )
    case 'api':
      return (
        <g transform={t} {...s}>
          <path d="M-4 -5 L-8 0 L-4 5 M4 -5 L8 0 L4 5" />
        </g>
      )
    case 'logic':
      return (
        <g transform={t} {...s}>
          <circle r="3" />
          <path d="M0 -8 V-3 M0 3 V8 M-8 0 H-3 M3 0 H8" />
        </g>
      )
    case 'db':
      return (
        <g transform={t} {...s}>
          <ellipse cy="-4" rx="7" ry="3" />
          <path d="M-7 -4 V4 C-7 6 -3 7 0 7 C3 7 7 6 7 4 V-4" />
        </g>
      )
    case 'deploy':
      return (
        <g transform={t} {...s}>
          <path d="M0 -7 V5 M-5 1 L0 6 L5 1" />
        </g>
      )
    default:
      return (
        <g transform={t} {...s}>
          <circle cx="-4" cy="-2" r="3" />
          <circle cx="5" cy="-2" r="3" />
          <path d="M-8 8 C-8 4 -6 2 -4 2 C-2 2 0 4 0 6 M1 6 C1 4 3 2 5 2 C7 2 9 4 9 8" />
        </g>
      )
  }
}
