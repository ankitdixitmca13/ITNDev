import { motion, useReducedMotion } from 'framer-motion'
import { cn } from '@/lib/cn'
import { ENTERPRISE as C } from '@/components/diagrams/tokens'

const CX = 300

/**
 * Networking hero — clean office network topology.
 */
export default function NetworkOfficeDiagram({ className }) {
  const reduceMotion = useReducedMotion()

  return (
    <div
      className={cn('relative w-full', className)}
      role="img"
      aria-label="Enterprise office network: Internet, firewall, core switch, servers, office PCs, WiFi, CCTV, and remote VPN users"
    >
      <svg viewBox="0 0 600 640" className="mx-auto h-auto w-full max-w-lg" aria-hidden="true">
        <defs>
          <radialGradient id="nod-halo" cx="50%" cy="26%" r="48%">
            <stop stopColor={C.blue} stopOpacity="0.12" />
            <stop offset="1" stopColor={C.navyDeep} stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width="600" height="640" fill="transparent" />
        <ellipse cx={CX} cy="170" rx="200" ry="130" fill="url(#nod-halo)" />

        {/* Main spine */}
        <line x1={CX} y1={52} x2={CX} y2={220} stroke={C.sky} strokeOpacity="0.35" strokeWidth="1.25" />
        {!reduceMotion ? (
          <motion.line
            x1={CX}
            y1={52}
            x2={CX}
            y2={220}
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

        <Node cx={CX} cy={42} label="Internet" icon="globe" />
        <Node cx={CX} cy={118} label="Firewall" icon="shield" />
        <Node cx={CX} cy={198} label="Core Switch" icon="switch" />

        {/* Four-way branch */}
        <path
          d={`M${CX} 224 V252 H90 M${CX} 252 H210 M${CX} 252 H390 M${CX} 252 H510`}
          fill="none"
          stroke={C.sky}
          strokeOpacity="0.28"
          strokeWidth="1.15"
        />
        <line x1={90} y1={252} x2={90} y2={280} stroke={C.sky} strokeOpacity="0.28" strokeWidth="1.15" />
        <line x1={210} y1={252} x2={210} y2={280} stroke={C.sky} strokeOpacity="0.28" strokeWidth="1.15" />
        <line x1={390} y1={252} x2={390} y2={280} stroke={C.sky} strokeOpacity="0.28" strokeWidth="1.15" />
        <line x1={510} y1={252} x2={510} y2={280} stroke={C.sky} strokeOpacity="0.28" strokeWidth="1.15" />

        <Node cx={90} cy={302} label="WiFi" icon="wifi" />
        <Node cx={210} cy={302} label="Servers" icon="server" />
        <Node cx={390} cy={302} label="CCTV" icon="cam" />
        <Node cx={510} cy={302} label="VPN Users" icon="vpn" />

        {/* WiFi → Office PCs */}
        <line x1={90} y1={324} x2={90} y2={400} stroke={C.sky} strokeOpacity="0.28" strokeWidth="1.15" />
        <line x1={210} y1={324} x2={210} y2={400} stroke={C.sky} strokeOpacity="0.28" strokeWidth="1.15" />
        <path d="M90 400 H210" stroke={C.sky} strokeOpacity="0.22" strokeWidth="1.1" />
        <Node cx={150} cy={430} label="Office PCs" icon="pc" />
      </svg>
    </div>
  )
}

function Node({ cx, cy, label, icon }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={17} fill={C.navyDeep} stroke={C.sky} strokeOpacity="0.35" strokeWidth="1.1" />
      <Icon type={icon} cx={cx} cy={cy} />
      <text
        x={cx}
        y={cy + 32}
        textAnchor="middle"
        fill="#E2E8F0"
        fontFamily="ui-sans-serif,system-ui,sans-serif"
        fontSize="11.5"
        fontWeight="500"
      >
        {label}
      </text>
    </g>
  )
}

function Icon({ type, cx, cy }) {
  const s = { fill: 'none', stroke: C.ice, strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' }
  const t = `translate(${cx},${cy})`
  switch (type) {
    case 'globe':
      return (
        <g transform={t} {...s}>
          <circle r="7" />
          <path d="M-7 0 H7 M0 -7 V7" />
        </g>
      )
    case 'shield':
      return (
        <g transform={t} {...s}>
          <path d="M0 -8 L7 -4 V1 C7 5 4 8 0 9 C-4 8 -7 5 -7 1 V-4 Z" />
        </g>
      )
    case 'switch':
      return (
        <g transform={t} {...s}>
          <rect x="-10" y="-5" width="20" height="10" rx="2" />
          <circle cx="-4" cy="0" r="1.4" fill={C.ice} stroke="none" />
          <circle cx="2" cy="0" r="1.4" fill={C.ice} stroke="none" />
          <circle cx="7" cy="0" r="1.4" fill={C.sky} stroke="none" />
        </g>
      )
    case 'server':
      return (
        <g transform={t} {...s}>
          <rect x="-8" y="-8" width="16" height="16" rx="2" />
          <path d="M-5 -3 H5 M-5 1 H5 M-5 5 H2" />
        </g>
      )
    case 'wifi':
      return (
        <g transform={t} {...s}>
          <path d="M-7 1 C-7 -4 -3 -7 0 -7 C3 -7 7 -4 7 1" />
          <path d="M-4 2 C-4 -1 -2 -3 0 -3 C2 -3 4 -1 4 2" />
          <circle cy="5" r="1.4" fill={C.ice} stroke="none" />
        </g>
      )
    case 'cam':
      return (
        <g transform={t} {...s}>
          <rect x="-8" y="-5" width="12" height="10" rx="2" />
          <path d="M4 -2 L9 -5 V5 L4 2 Z" />
        </g>
      )
    case 'vpn':
      return (
        <g transform={t} {...s}>
          <circle cy="-3" r="3.5" />
          <path d="M-7 8 C-7 3 -4 1 0 1 C4 1 7 3 7 8" />
        </g>
      )
    default:
      return (
        <g transform={t} {...s}>
          <rect x="-7" y="-6" width="14" height="10" rx="1.5" />
          <path d="M-3 6 H3" />
        </g>
      )
  }
}
