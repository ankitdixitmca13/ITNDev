import { Link } from 'react-router-dom'
import { Ban, Box, Cloud, Shield, Users } from 'lucide-react'
import Button from '@/components/ui/Button'
import Reveal from '@/components/home/Reveal'
import { cn } from '@/lib/cn'
import { ROUTES } from '@/lib/constants'
import {
  homePricingServiceIds,
  pricingServices,
  pricingTrustSignals,
} from '@/data/pricing'

const btnPrimary =
  '!h-[42px] !min-h-[42px] !rounded-md !border-0 !bg-brand-600 !px-4 !text-[14px] !font-semibold !leading-none !text-white !shadow-none hover:!bg-brand-700'
const btnSecondary =
  '!h-[42px] !min-h-[42px] !rounded-md !border !border-brand-600 !bg-white !px-4 !text-[14px] !font-semibold !leading-none !text-brand-700 !shadow-none hover:!bg-brand-50 hover:!text-brand-700'

const trustIcons = {
  ban: Ban,
  cloud: Cloud,
  shield: Shield,
  users: Users,
}

/**
 * @param {string} price
 */
function splitPrice(price) {
  const match = String(price).match(/^(.*?)\s*(\/\s*Month)\s*$/i)
  if (!match) return { amount: price, period: null }
  return { amount: match[1].trim(), period: '/ Month' }
}

function SectionRibbon({ icon: Icon, label }) {
  return (
    <div className="flex items-center gap-2 rounded-md bg-brand-50 px-3 py-1.5">
      <Icon className="h-3.5 w-3.5 shrink-0 text-brand-600" aria-hidden="true" strokeWidth={2.25} />
      <span className="text-[13px] font-semibold tracking-tight text-brand-700">{label}</span>
    </div>
  )
}

function FeatureList({ items }) {
  return (
    <ul className="mt-2 space-y-1">
      {items.map((line) => (
        <li key={line} className="flex gap-2 text-[14px] leading-[1.5] text-ink-muted">
          <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-brand-600" aria-hidden="true" />
          <span>{line}</span>
        </li>
      ))}
    </ul>
  )
}

/**
 * Enterprise pricing cards — compact Microsoft/Cisco-style investment guide.
 * @param {{ className?: string, featured?: boolean, showTrust?: boolean }} props
 */
export default function PricingCards({ className, featured = false, showTrust = false }) {
  const services = featured
    ? homePricingServiceIds
        .map((id) => pricingServices.find((item) => item.id === id))
        .filter(Boolean)
    : pricingServices

  return (
    <div className={cn('mx-auto w-full', className)}>
      <ul className="mx-auto grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 xl:grid-cols-3">
        {services.map((item, index) => {
          const { amount, period } = splitPrice(item.price)
          const idealText =
            item.idealForText ||
            (item.bestFor?.length
              ? item.bestFor.slice(0, -1).join(', ') +
                (item.bestFor.length > 1
                  ? ` & ${item.bestFor[item.bestFor.length - 1]}`
                  : item.bestFor[0])
              : null)

          return (
            <Reveal
              key={item.id}
              delay={0.03 * index}
              as="li"
              className="flex h-full min-w-0 flex-col rounded-lg border border-gray-200 bg-white p-6"
            >
              <div className="text-center">
                <h3 className="line-clamp-2 text-[18px] font-bold leading-[1.3] tracking-[-0.01em] text-ink">
                  {item.name}
                </h3>
                <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.08em] text-ink-subtle">
                  {item.priceLabel}
                </p>
                <p className="mt-2 whitespace-nowrap text-brand-600">
                  <span className="text-[32px] font-bold leading-none tracking-[-0.02em]">
                    {amount}
                  </span>
                  {period ? (
                    <span className="ml-1.5 text-[18px] font-semibold leading-none">{period}</span>
                  ) : null}
                </p>
                {item.summary ? (
                  <p className="mt-3 text-[15px] leading-[1.6] text-ink-muted">{item.summary}</p>
                ) : null}
              </div>

              <div className="mt-5">
                <SectionRibbon icon={Box} label="What's Included" />
                {item.includeGroups?.length ? (
                  <div className="mt-3 space-y-3">
                    {item.includeGroups.map((group) => (
                      <div key={group.title}>
                        <p className="text-[13px] font-semibold text-brand-700">{group.title}</p>
                        <FeatureList items={group.items} />
                      </div>
                    ))}
                  </div>
                ) : item.includes?.length ? (
                  <FeatureList items={item.includes} />
                ) : null}
              </div>

              {idealText ? (
                <div className="mt-4">
                  <SectionRibbon icon={Users} label="Ideal For" />
                  <p className="mt-2 text-[14px] leading-[1.5] text-ink-muted">{idealText}</p>
                </div>
              ) : null}

              <div className="mt-auto flex flex-col gap-2.5 pt-5">
                <Button
                  as={Link}
                  to={`${ROUTES.consultation}?intent=proposal&service=${item.intent}`}
                  variant="primary"
                  size="sm"
                  fullWidth
                  className={btnPrimary}
                >
                  Request Proposal
                </Button>
                <Button
                  as={Link}
                  to={ROUTES.consultation}
                  variant="outline"
                  size="sm"
                  fullWidth
                  className={btnSecondary}
                >
                  Book Free Consultation
                </Button>
              </div>
            </Reveal>
          )
        })}
      </ul>

      {showTrust ? (
        <ul className="mt-10 grid grid-cols-1 gap-4 border-t border-gray-200 pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {pricingTrustSignals.map((signal) => {
            const Icon = trustIcons[signal.icon] || Shield
            return (
              <li
                key={signal.id}
                className="flex items-center justify-center gap-2.5 text-center sm:justify-start lg:justify-center"
              >
                <Icon
                  className="h-4 w-4 shrink-0 text-brand-600"
                  aria-hidden="true"
                  strokeWidth={2}
                />
                <span className="text-[13px] font-medium text-ink-muted">{signal.label}</span>
              </li>
            )
          })}
        </ul>
      ) : null}
    </div>
  )
}
