import { motion, useReducedMotion } from 'framer-motion'
import { cn } from '@/lib/cn'
import { ENTERPRISE as C } from '@/components/diagrams/tokens'

const CX = 260
const FLOW = [
  { id: 'net', label: 'Internet', y: 40, icon: 'globe' },
  { id: 'cloud', label: 'Cloud', y: 100, icon: 'cloud' },
  { id: 'lb', label: 'Load Balancer', y: 160, icon: 'lb' },
  { id: 'compute', label: 'Containers / VMs', y: 220, icon: 'box' },
  { id: 'api', label: 'API', y: 280, icon: 'api' },
  { id: 'db', label: 'Database', y: 340, icon: 'db' },
  { id: 'store', label: 'Storage', y: 400, icon: 'store' },
  { id: 'backup', label: 'Backup', y: 460, icon: 'backup' },
  { id: 'mon', label: 'Monitoring', y: 520, icon: 'mon' },
]

/**
 * Cloud hero — enterprise cloud architecture overview.
 */
export default function CloudArchitectureDiagram({ className }) {
  const reduceMotion = useReducedMotion()

  return (
    <div
      className={cn('relative w-full', className)}
      role="img"
      aria-label="Cloud architecture: Internet, Cloud, Load Balancer, Containers, API, Database, Storage, Backup, and Monitoring"
    >
      <svg viewBox="0 0 520 580" className="mx-auto h-auto w-full max-w-lg" aria-hidden="true">
        <defs>
          <radialGradient id="cad-halo" cx="50%" cy="30%" r="50%">
            <stop stopColor={C.blue} stopOpacity="0.12" />
            <stop offset="1" stopColor={C.navyDeep} stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width="520" height="580" fill="transparent" />
        <ellipse cx={CX} cy="200" rx="180" ry="140" fill="url(#cad-halo)" />

        <line x1={CX} y1={52} x2={CX} y2={520} stroke={C.sky} strokeOpacity="0.3" strokeWidth="1.25" />
        {!reduceMotion ? (
          <motion.line
            x1={CX}
            y1={52}
            x2={CX}
            y2={520}
            stroke={C.ice}
            strokeWidth="1.3"
            strokeDasharray="4 12"
            strokeLinecap="round"
            opacity={0.5}
            initial={{ strokeDashoffset: 0 }}
            animate={{ strokeDashoffset: -64 }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'linear' }}
          />
        ) : null}

        {FLOW.map((node) => (
          <g key={node.id}>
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
  const s = { fill: 'none', stroke: C.ice, strokeWidth: 1.45, strokeLinecap: 'round', strokeLinejoin: 'round' }
  const t = `translate(${cx},${cy})`
  switch (type) {
    case 'globe':
      return (
        <g transform={t} {...s}>
          <circle r="6.5" />
          <path d="M-6.5 0 H6.5 M0 -6.5 V6.5" />
        </g>
      )
    case 'cloud':
      return (
        <g transform={t} {...s}>
          <path d="M-8 3 H6 C8.5 3 9.5 0 7.5 -1 C8.5 -4.5 5 -7 2 -5 C0 -7.5 -4 -7 -5 -4.5 C-8.5 -4.5 -10 0 -8 3 Z" />
        </g>
      )
    case 'lb':
      return (
        <g transform={t} {...s}>
          <path d="M0 -7 V7 M-6 -2 L0 -7 L6 -2 M-6 2 L0 7 L6 2" />
        </g>
      )
    case 'box':
      return (
        <g transform={t} {...s}>
          <rect x="-7" y="-6" width="14" height="12" rx="2" />
          <path d="M-7 0 H7" />
        </g>
      )
    case 'api':
      return (
        <g transform={t} {...s}>
          <path d="M-4 -5 L-8 0 L-4 5 M4 -5 L8 0 L4 5" />
        </g>
      )
    case 'db':
      return (
        <g transform={t} {...s}>
          <ellipse cy="-4" rx="7" ry="3" />
          <path d="M-7 -4 V4 C-7 6 -3 7 0 7 C3 7 7 6 7 4 V-4" />
        </g>
      )
    case 'store':
      return (
        <g transform={t} {...s}>
          <rect x="-8" y="-6" width="16" height="12" rx="2" />
          <path d="M-4 -2 H4 M-4 2 H4" />
        </g>
      )
    case 'backup':
      return (
        <g transform={t} {...s}>
          <path d="M-5 -4 A7 7 0 1 1 -5 5" />
          <path d="M-5 -4 H-1 V0" />
        </g>
      )
    default:
      return (
        <g transform={t} {...s}>
          <circle r="3" />
          <circle r="7" strokeDasharray="2 2" />
        </g>
      )
  }
}
