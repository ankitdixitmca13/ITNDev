import { motion, useReducedMotion } from 'framer-motion'
import { cn } from '@/lib/cn'
import { ENTERPRISE as C } from '@/components/diagrams/tokens'

const CX = 260
const FLOW = [
  { label: 'Website', y: 48, icon: 'web' },
  { label: 'Google', y: 112, icon: 'search' },
  { label: 'SEO', y: 176, icon: 'seo' },
  { label: 'Rankings', y: 240, icon: 'rank' },
  { label: 'Visitors', y: 304, icon: 'users' },
  { label: 'Leads', y: 368, icon: 'lead' },
  { label: 'CRM', y: 432, icon: 'crm' },
]

/** SEO / Digital Growth hero — marketing funnel. */
export default function SeoFunnelDiagram({ className, tone = 'dark' }) {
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
      aria-label="SEO funnel: Website, Google, SEO, Rankings, Visitors, Leads, and CRM"
    >
      <svg viewBox="0 0 520 500" className="mx-auto h-auto w-full max-w-lg" aria-hidden="true">
        <defs>
          <radialGradient id={`seo-halo-${tone}`} cx="50%" cy="35%" r="50%">
            <stop stopColor={C.blue} stopOpacity={light ? 0.08 : 0.12} />
            <stop offset="1" stopColor={light ? C.surface : C.navyDeep} stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="520" height="500" fill="transparent" />
        <ellipse cx={CX} cy="220" rx="170" ry="140" fill={`url(#seo-halo-${tone})`} />

        <line x1={CX} y1={60} x2={CX} y2={432} stroke={lineStroke} strokeOpacity="0.3" strokeWidth="1.25" />
        {!reduceMotion ? (
          <motion.line
            x1={CX}
            y1={60}
            x2={CX}
            y2={432}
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
            <circle
              cx={CX}
              cy={node.y}
              r={16}
              fill={nodeFill}
              stroke={nodeStroke}
              strokeOpacity={light ? 0.45 : 0.35}
              strokeWidth="1.1"
            />
            <Icon type={node.icon} cx={CX} cy={node.y} stroke={iconStroke} />
            <text
              x={CX + 28}
              y={node.y + 4}
              fill={labelFill}
              fontFamily="ui-sans-serif,system-ui,sans-serif"
              fontSize="12.5"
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
    case 'web':
      return (
        <g transform={t} {...s}>
          <rect x="-8" y="-6" width="16" height="12" rx="2" />
          <path d="M-8 -2 H8 M-4 2 H4" />
        </g>
      )
    case 'search':
      return (
        <g transform={t} {...s}>
          <circle cx="-2" cy="-2" r="5" />
          <path d="M2 2 L7 7" />
        </g>
      )
    case 'seo':
      return (
        <g transform={t} {...s}>
          <path d="M-7 5 V-2 M-3 5 V-5 M1 5 V0 M5 5 V-7" />
        </g>
      )
    case 'rank':
      return (
        <g transform={t} {...s}>
          <path d="M-7 5 L-2 0 L2 3 L8 -5" />
          <path d="M4 -5 H8 V-1" />
        </g>
      )
    case 'users':
      return (
        <g transform={t} {...s}>
          <circle cx="-3" cy="-2" r="3" />
          <circle cx="5" cy="-1" r="2.5" />
          <path d="M-8 8 C-8 4 -6 2 -3 2 C0 2 2 4 2 6" />
        </g>
      )
    case 'lead':
      return (
        <g transform={t} {...s}>
          <path d="M0 -7 L6 2 H-6 Z" />
          <path d="M0 3 V8" />
        </g>
      )
    default:
      return (
        <g transform={t} {...s}>
          <rect x="-8" y="-6" width="16" height="12" rx="2" />
          <circle cx="-3" cy="-1" r="2" />
          <path d="M1 -2 H6 M1 2 H5" />
        </g>
      )
  }
}
