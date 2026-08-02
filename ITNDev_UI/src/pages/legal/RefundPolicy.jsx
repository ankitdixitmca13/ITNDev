import LegalDocument, { LegalSection } from '@/components/shared/LegalDocument'
import { company } from '@/data/company'

export default function RefundPolicy() {
  return (
    <LegalDocument
      title="Refund & Cancellation Policy"
      description={`How cancellations, pauses, and refunds are handled for ${company.name} technology consulting and service engagements.`}
      path="/refund-policy"
    >
      <LegalSection title="1. Scope">
        <p>
          This Refund & Cancellation Policy applies to commercial services provided by ITN DevTech,
          including IT Networking, Development, Cloud, AI, SEO & Digital Marketing, and Managed IT /
          AMC — as defined in the applicable proposal, invoice, or agreement.
        </p>
      </LegalSection>

      <LegalSection title="2. Custom technology engagements">
        <p>
          Most ITN DevTech work is scoped after discovery. Fees typically cover consultation analysis,
          design, implementation effort, licenses (where resold), and project management. Because
          effort begins early, refunds are limited and governed by the signed commercial terms.
        </p>
      </LegalSection>

      <LegalSection title="3. Cancellation by the client">
        <p>
          If you cancel after work has started, charges for completed milestones, time already spent,
          third-party costs incurred, and non-recoverable expenses remain payable. Unused prepaid
          amounts for work not yet started may be reviewed case by case and credited or refunded as
          stated in your agreement.
        </p>
      </LegalSection>

      <LegalSection title="4. Cancellation by ITN DevTech">
        <p>
          We may pause or end an engagement for non-payment, lack of required access or decisions,
          unlawful instructions, or material breach. In such cases, fees for work performed remain
          due. Prepaid amounts for undelivered future work may be adjusted fairly after costs are
          accounted for.
        </p>
      </LegalSection>

      <LegalSection title="5. AMC and recurring support">
        <p>
          Annual Maintenance Contracts and retainers are typically billed for a defined period.
          Mid-term cancellation does not automatically entitle a pro-rata refund unless your AMC
          agreement expressly allows it. Notice periods, if any, are stated in the AMC documents.
        </p>
      </LegalSection>

      <LegalSection title="6. Digital marketing and SEO packages">
        <p>
          SEO and advertising services often involve media spend paid to platforms (for example
          Google Ads). Media spend is generally non-refundable once consumed. Management fees follow
          the package or retainer terms. Outcomes such as rankings or lead volume are not refund
          triggers unless a signed guarantee exists.
        </p>
      </LegalSection>

      <LegalSection title="7. Free consultations">
        <p>
          Introductory consultations offered at no charge do not involve payment and therefore have
          no refund component.
        </p>
      </LegalSection>

      <LegalSection title="8. How to request cancellation or review">
        <p>
          Email {company.email} with your company name, invoice or proposal reference, and reason for
          the request. We will respond within a reasonable business timeframe during{' '}
          {company.hours.weekdays}.
        </p>
      </LegalSection>

      <LegalSection title="9. Payment disputes">
        <p>
          If you believe an invoice is incorrect, notify us promptly with details. We will review
          records and correct genuine errors. Chargebacks without prior discussion may delay
          resolution and may pause active services.
        </p>
      </LegalSection>

      <LegalSection title="10. Governing terms">
        <p>
          Where this policy and a signed contract differ, the signed contract prevails. These
          practices are intended to be fair for custom B2B technology work under Indian commercial
          norms.
        </p>
      </LegalSection>
    </LegalDocument>
  )
}
