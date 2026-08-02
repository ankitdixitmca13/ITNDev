import { motion, useReducedMotion } from 'framer-motion'
import { cn } from '@/lib/cn'
import { ENTERPRISE as C } from '@/components/diagrams/tokens'

/**
 * Home hero — hub-and-spoke: one Enterprise Platform, five solution nodes.
 */
const NODES = [
  { id: 'net', label: 'IT Networking', icon: 'network', x: 400, y: 64 },
  { id: 'dev', label: 'Development', icon: 'code', x: 110, y: 220 },
  { id: 'cloud', label: 'Cloud', icon: 'cloud', x: 690, y: 220 },
  { id: 'ai', label: 'AI', icon: 'ai', x: 175, y: 420 },
  { id: 'seo', label: 'SEO', icon: 'growth', x: 625, y: 420 },
]

const HUB = { x: 400, y: 268 }

export default function HeroPlatformDiagram({ className }) {
  const reduceMotion = useReducedMotion()

  return (
    <div
      className={cn('w-full', className)}
      role="img"
      aria-label="Enterprise Platform connected to IT Networking, Development, Cloud, AI, and SEO"
    >
      <svg viewBox="0 0 800 520" className="h-auto w-full" aria-hidden="true">
        <defs>
          <radialGradient id="hpd-halo" cx="50%" cy="50%" r="45%">
            <stop stopColor={C.blue} stopOpacity="0.12" />
            <stop offset="1" stopColor={C.navyDeep} stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width="800" height="520" fill="transparent" />
        <ellipse cx="400" cy="268" rx="260" ry="180" fill="url(#hpd-halo)" />

        {NODES.map((node, i) => (
          <g key={`c-${node.id}`}>
            <line
              x1={HUB.x}
              y1={HUB.y}
              x2={node.x}
              y2={node.y}
              stroke={C.sky}
              strokeOpacity="0.28"
              strokeWidth="1.25"
            />
            {!reduceMotion ? (
              <motion.circle
                r="2"
                fill={C.ice}
                opacity={0.65}
                initial={{ cx: HUB.x, cy: HUB.y, opacity: 0 }}
                animate={{ cx: [HUB.x, node.x], cy: [HUB.y, node.y], opacity: [0, 0.7, 0] }}
                transition={{
                  duration: 3.4,
                  repeat: Infinity,
                  ease: 'linear',
                  delay: i * 0.4,
                  repeatDelay: 0.9,
                }}
              />
            ) : null}
          </g>
        ))}

        {/* Hub */}
        <circle cx={HUB.x} cy={HUB.y} r="52" fill={C.navyDeep} stroke={C.sky} strokeOpacity="0.4" strokeWidth="1.25" />
        <circle cx={HUB.x} cy={HUB.y} r="40" fill={C.navy} />
        <g transform={`translate(${HUB.x - 14},${HUB.y - 20})`} fill="none" stroke={C.ice} strokeWidth="1.5" strokeLinecap="round">
          <rect x="2" y="0" width="24" height="8" rx="1.5" />
          <rect x="2" y="10" width="24" height="8" rx="1.5" />
          <rect x="2" y="20" width="24" height="8" rx="1.5" />
          <circle cx="7" cy="4" r="1.2" fill={C.ice} stroke="none" />
          <circle cx="7" cy="14" r="1.2" fill={C.ice} stroke="none" />
          <circle cx="7" cy="24" r="1.2" fill={C.ice} stroke="none" />
        </g>
        <text x={HUB.x} y={HUB.y + 28} textAnchor="middle" fill="#E8F1FB" fontFamily="ui-sans-serif,system-ui,sans-serif" fontSize="10" fontWeight="700" letterSpacing="0.12em">ITN</text>
        <text x={HUB.x} y={HUB.y + 74} textAnchor="middle" fill="#E2E8F0" fontFamily="ui-sans-serif,system-ui,sans-serif" fontSize="13" fontWeight="600">Enterprise Platform</text>

        {NODES.map((node) => (
          <g key={node.id}>
            <circle cx={node.x} cy={node.y} r="26" fill={C.navyDeep} stroke={C.sky} strokeOpacity="0.35" strokeWidth="1.15" />
            <NodeIcon type={node.icon} cx={node.x} cy={node.y} />
            <text x={node.x} y={node.y + 46} textAnchor="middle" fill="#CBD5E1" fontFamily="ui-sans-serif,system-ui,sans-serif" fontSize="12" fontWeight="500">{node.label}</text>
          </g>
        ))}
      </svg>
    </div>
  )
}

function NodeIcon({ type, cx, cy }) {
  const s = { fill: 'none', stroke: C.ice, strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round' }
  if (type === 'network') {
    return (
      <g transform={`translate(${cx},${cy})`} {...s}>
        <circle cx="0" cy="-7" r="2.5" fill={C.ice} stroke="none" />
        <circle cx="-8" cy="5" r="2.5" fill={C.ice} stroke="none" />
        <circle cx="8" cy="5" r="2.5" fill={C.ice} stroke="none" />
        <path d="M-2 -5 L-6 3 M2 -5 L6 3 M-5.5 5 H5.5" />
      </g>
    )
  }
  if (type === 'code') {
    return (
      <g transform={`translate(${cx},${cy})`} {...s}>
        <path d="M-6 -6 L-11 0 L-6 6 M6 -6 L11 0 L6 6 M1 -8 L-1 8" />
      </g>
    )
  }
  if (type === 'cloud') {
    return (
      <g transform={`translate(${cx},${cy})`} {...s}>
        <path d="M-10 4 H8 C11 4 12 0 10 -1 C11 -5 7 -8 3 -6 C1 -9 -5 -8 -6 -5 C-10 -5 -12 0 -10 4 Z" />
      </g>
    )
  }
  if (type === 'ai') {
    return (
      <g transform={`translate(${cx},${cy})`} {...s}>
        <rect x="-9" y="-9" width="18" height="18" rx="3" />
        <circle cx="0" cy="0" r="3.5" fill={C.ice} stroke="none" />
      </g>
    )
  }
  return (
    <g transform={`translate(${cx},${cy})`} {...s}>
      <path d="M-9 7 V-3 M-9 7 H9 M-5 3 L0 -4 L4 0 L9 -6" />
    </g>
  )
}
