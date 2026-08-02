import LegalDocument, { LegalSection } from '@/components/shared/LegalDocument'
import { company } from '@/data/company'

export default function Disclaimer() {
  return (
    <LegalDocument
      title="Disclaimer"
      description={`Important limitations regarding information on the ${company.name} website and expectations for technology consulting outcomes.`}
      path="/disclaimer"
    >
      <LegalSection title="1. General information">
        <p>
          Content on itndevtech.com is provided for general business information about ITN DevTech
          services, including IT Networking, Development, Cloud, AI, SEO & Digital Marketing, and
          Managed IT. It is not legal, financial, tax, or regulated professional advice.
        </p>
      </LegalSection>

      <LegalSection title="2. No guaranteed outcomes">
        <p>
          Technology and digital marketing results depend on many factors: client environment,
          third-party platforms, market competition, content quality, user behaviour, and timely
          decisions. Rankings, lead volumes, uptime percentages, and AI performance are not
          guaranteed unless expressly committed in a signed agreement.
        </p>
      </LegalSection>

      <LegalSection title="3. Third-party platforms and tools">
        <p>
          References to AWS, Azure, Google, OpenAI, WhatsApp, analytics tools, hosting providers, or
          other platforms do not imply partnership endorsement beyond ordinary commercial use. Those
          platforms have their own terms; ITN DevTech is not responsible for third-party outages,
          policy changes, or pricing.
        </p>
      </LegalSection>

      <LegalSection title="4. Website accuracy">
        <p>
          We endeavour to keep website information current, but features, service descriptions, and
          examples may change. If details on the website differ from a written proposal, the proposal
          or signed contract controls for that engagement.
        </p>
      </LegalSection>

      <LegalSection title="5. External links">
        <p>
          Our website may link to external sites for convenience. We do not control and are not
          responsible for third-party content, privacy practices, or availability.
        </p>
      </LegalSection>

      <LegalSection title="6. Professional engagement">
        <p>
          A consulting or implementation relationship begins only when both parties agree a defined
          scope in writing and commercial terms are accepted. Submitting a form or booking a
          consultation does not by itself create a paid service obligation.
        </p>
      </LegalSection>

      <LegalSection title="7. Limitation">
        <p>
          To the fullest extent permitted by Indian law, ITN DevTech disclaims liability for actions
          taken solely in reliance on website content without a formal engagement. See our Terms &
          Conditions for additional liability terms applicable to website use and services.
        </p>
      </LegalSection>

      <LegalSection title="8. Contact">
        <p>
          For clarification, contact {company.email}. Serving clients across India and remote teams
          worldwide.
        </p>
      </LegalSection>
    </LegalDocument>
  )
}
