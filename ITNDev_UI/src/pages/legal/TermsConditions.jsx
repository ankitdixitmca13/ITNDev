import LegalDocument, { LegalSection } from '@/components/shared/LegalDocument'
import { company } from '@/data/company'

export default function TermsConditions() {
  return (
    <LegalDocument
      title="Terms & Conditions"
      description={`The terms that govern use of the ${company.name} website and engagement of our IT Networking, Development, Cloud, AI, SEO, and Managed IT services.`}
      path="/terms"
    >
      <LegalSection title="1. Agreement to terms">
        <p>
          These Terms & Conditions (“Terms”) apply to your access to itndevtech.com and to business
          engagements with ITN DevTech. By using the website or purchasing services, you agree to
          these Terms and any proposal, statement of work, or AMC agreement issued for your project.
        </p>
        <p>
          If a signed commercial agreement conflicts with these website Terms, the signed agreement
          prevails for that engagement.
        </p>
      </LegalSection>

      <LegalSection title="2. About ITN DevTech">
        <p>
          ITN DevTech is an Indian B2B technology consulting and services company offering IT
          Networking, Development & Maintenance, Cloud Infrastructure, AI Integration & Automation,
          SEO & Digital Marketing, and Managed IT Support / AMC.
        </p>
      </LegalSection>

      <LegalSection title="3. Website use">
        <p>
          You may use this website for lawful business purposes only. You agree not to misuse forms,
          attempt unauthorized access, disrupt services, scrape content at abusive scale, or use the
          site to transmit malware or unlawful material.
        </p>
        <p>
          Content on the website is for general information. It does not create a professional
          engagement until we accept a paid scope in writing.
        </p>
      </LegalSection>

      <LegalSection title="4. Consultations and proposals">
        <p>
          Free consultations are offered to understand requirements and recommend options. Proposals,
          timelines, and fees are estimates based on information available at the time. Final scope
          may change after discovery. Networking, Cloud, AI, AMC, and enterprise software are custom
          quoted after requirement analysis.
        </p>
      </LegalSection>

      <LegalSection title="5. Services and client responsibilities">
        <p>
          We deliver professional technology services with reasonable skill and care. Clients agree
          to provide timely access, decisions, content, credentials (where required), and accurate
          information needed for delivery. Delays in client inputs may affect timelines.
        </p>
      </LegalSection>

      <LegalSection title="6. Fees and payment">
        <p>
          Fees, milestones, and payment schedules are stated in proposals or invoices. Unless
          otherwise agreed in writing, invoices are payable as specified. Late payment may pause
          work or support until accounts are current.
        </p>
      </LegalSection>

      <LegalSection title="7. Intellectual property">
        <p>
          Website content, branding, and materials owned by ITN DevTech remain our property.
          Project deliverables transfer or license as described in the applicable proposal or
          contract. Pre-existing tools, libraries, frameworks, and know-how remain with their
          respective owners.
        </p>
      </LegalSection>

      <LegalSection title="8. Confidentiality">
        <p>
          Each party should protect confidential business information received from the other and
          use it only for the engagement, except where disclosure is required by law or already
          public through no fault of the receiving party.
        </p>
      </LegalSection>

      <LegalSection title="9. Warranties and disclaimers">
        <p>
          Except as expressly stated in a signed agreement, services and website content are provided
          on an “as available” basis. We do not warrant uninterrupted website availability or that
          digital marketing outcomes are guaranteed. Technology projects involve dependencies outside
          our sole control, including third-party platforms and client environments.
        </p>
      </LegalSection>

      <LegalSection title="10. Limitation of liability">
        <p>
          To the maximum extent permitted under Indian law, ITN DevTech is not liable for indirect,
          incidental, special, consequential, or punitive damages, or for loss of profits, data, or
          business opportunity arising from website use or services, except where liability cannot
          be excluded by law. Our aggregate liability for a paid engagement is limited to fees paid
          for that engagement in the three months preceding the claim, unless a signed contract
          states otherwise.
        </p>
      </LegalSection>

      <LegalSection title="11. Indemnity">
        <p>
          You agree to indemnify ITN DevTech against claims arising from your misuse of the website,
          unlawful content you supply, or your breach of these Terms or applicable law.
        </p>
      </LegalSection>

      <LegalSection title="12. Termination">
        <p>
          We may suspend website access or end an engagement for material breach, non-payment, or
          unlawful use. Commercial termination rights are governed by the applicable service
          agreement or AMC.
        </p>
      </LegalSection>

      <LegalSection title="13. Governing law">
        <p>
          These Terms are governed by the laws of India. Courts in India shall have subject-matter
          jurisdiction, without prejudice to mandatory consumer or other protections that may apply.
        </p>
      </LegalSection>

      <LegalSection title="14. Changes">
        <p>
          We may revise these Terms periodically. The updated version applies from the “Last updated”
          date displayed on this page.
        </p>
      </LegalSection>

      <LegalSection title="15. Contact">
        <p>
          For questions about these Terms, contact {company.email} or use the Contact page on
          itndevtech.com.
        </p>
      </LegalSection>
    </LegalDocument>
  )
}
