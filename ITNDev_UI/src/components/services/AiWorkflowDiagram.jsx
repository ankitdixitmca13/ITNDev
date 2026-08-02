import { motion, useReducedMotion } from 'framer-motion'
import { cn } from '@/lib/cn'
import { ENTERPRISE as C } from '@/components/diagrams/tokens'

const CX = 260
const FLOW = [
  { label: 'User', y: 48, icon: 'user' },
  { label: 'Chatbot', y: 112, icon: 'chat' },
  { label: 'LLM', y: 176, icon: 'llm' },
  { label: 'Knowledge Base', y: 240, icon: 'kb' },
  { label: 'CRM', y: 304, icon: 'crm' },
  { label: 'WhatsApp', y: 368, icon: 'wa' },
  { label: 'Human Agent', y: 432, icon: 'agent' },
]

/** AI hero — enterprise AI workflow. */
export default function AiWorkflowDiagram({ className }) {
  const reduceMotion = useReducedMotion()

  return (
    <div
      className={cn('relative w-full', className)}
      role="img"
      aria-label="AI workflow: User, Chatbot, LLM, Knowledge Base, CRM, WhatsApp, and Human Agent"
    >
      <svg viewBox="0 0 520 500" className="mx-auto h-auto w-full max-w-lg" aria-hidden="true">
        <defs>
          <radialGradient id="ai-halo" cx="50%" cy="35%" r="50%">
            <stop stopColor={C.blue} stopOpacity="0.12" />
            <stop offset="1" stopColor={C.navyDeep} stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="520" height="500" fill="transparent" />
        <ellipse cx={CX} cy="220" rx="170" ry="140" fill="url(#ai-halo)" />

        <line x1={CX} y1={60} x2={CX} y2={432} stroke={C.sky} strokeOpacity="0.3" strokeWidth="1.25" />
        {!reduceMotion ? (
          <motion.line
            x1={CX}
            y1={60}
            x2={CX}
            y2={432}
            stroke={C.ice}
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
            <circle cx={CX} cy={node.y} r={16} fill={C.navyDeep} stroke={C.sky} strokeOpacity="0.35" strokeWidth="1.1" />
            <Icon type={node.icon} cx={CX} cy={node.y} />
            <text
              x={CX + 28}
              y={node.y + 4}
              fill="#E2E8F0"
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

function Icon({ type, cx, cy }) {
  const s = { fill: 'none', stroke: C.ice, strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' }
  const t = `translate(${cx},${cy})`
  switch (type) {
    case 'user':
      return (
        <g transform={t} {...s}>
          <circle cy="-3" r="3.5" />
          <path d="M-7 8 C-7 3 -4 1 0 1 C4 1 7 3 7 8" />
        </g>
      )
    case 'chat':
      return (
        <g transform={t} {...s}>
          <rect x="-8" y="-6" width="16" height="11" rx="3" />
          <path d="M-3 5 L0 9 L3 5" />
        </g>
      )
    case 'llm':
      return (
        <g transform={t} {...s}>
          <rect x="-8" y="-8" width="16" height="16" rx="3" />
          <circle r="3" fill={C.ice} stroke="none" />
        </g>
      )
    case 'kb':
      return (
        <g transform={t} {...s}>
          <path d="M-7 -7 H3 C6 -7 8 -5 8 -2 V7 H-3 C-6 7 -8 5 -8 2 V-4" />
          <path d="M-4 -3 H4 M-4 1 H4" />
        </g>
      )
    case 'crm':
      return (
        <g transform={t} {...s}>
          <rect x="-8" y="-6" width="16" height="12" rx="2" />
          <circle cx="-3" cy="-1" r="2" />
          <path d="M1 -2 H6 M1 2 H5" />
        </g>
      )
    case 'wa':
      return (
        <g transform={t} {...s}>
          <circle r="8" />
          <path d="M-3 -1 H3 M-3 3 H1" />
        </g>
      )
    default:
      return (
        <g transform={t} {...s}>
          <circle cx="-3" cy="-2" r="3" />
          <circle cx="5" cy="1" r="2.5" />
          <path d="M0 0 L3 1" />
        </g>
      )
  }
}
