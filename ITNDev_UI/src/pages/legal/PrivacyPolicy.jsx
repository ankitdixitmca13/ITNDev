import LegalDocument, { LegalSection } from '@/components/shared/LegalDocument'
import { company } from '@/data/company'

export default function PrivacyPolicy() {
  return (
    <LegalDocument
      title="Privacy Policy"
      description={`How ${company.name} collects, uses, stores, and protects business and personal information when you use our website or engage our technology services.`}
      path="/privacy-policy"
    >
      <LegalSection title="1. Introduction">
        <p>
          ITN DevTech (“we”, “us”, or “our”) provides IT Networking, Development, Cloud, Artificial
          Intelligence, SEO & Digital Marketing, and Managed IT services to businesses in India and
          to remote teams worldwide. This Privacy Policy explains how we handle information in
          connection with itndevtech.com and our consulting engagements.
        </p>
        <p>
          By using our website or submitting enquiry forms, you acknowledge this policy. If you do
          not agree, please do not submit personal information through our channels.
        </p>
      </LegalSection>

      <LegalSection title="2. Information we collect">
        <p>We may collect:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>Identity and contact details such as name, company name, email address, and phone number.</li>
          <li>Business information shared during consultations, proposals, or project discovery.</li>
          <li>Technical data such as IP address, browser type, device information, and pages visited.</li>
          <li>Communication records from email, WhatsApp, phone, or contact forms.</li>
          <li>Billing and contractual details required to deliver and invoice services.</li>
        </ul>
      </LegalSection>

      <LegalSection title="3. How we use information">
        <p>We use information to:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>Respond to enquiries and schedule consultations.</li>
          <li>Prepare proposals, statements of work, and service delivery plans.</li>
          <li>Provide Networking, Development, Cloud, AI, SEO, and Managed IT services.</li>
          <li>Improve website performance, security, and user experience.</li>
          <li>Send service-related updates, invoices, and important notices.</li>
          <li>Comply with applicable Indian law and legitimate business requirements.</li>
        </ul>
        <p>We do not sell personal information to third parties.</p>
      </LegalSection>

      <LegalSection title="4. Legal bases and consent">
        <p>
          Where required under applicable law, we process information based on your consent, our
          contractual necessity to deliver services, or our legitimate interests in operating a secure
          B2B technology practice — balanced against your rights and expectations.
        </p>
      </LegalSection>

      <LegalSection title="5. Sharing of information">
        <p>
          We may share information with trusted processors who support hosting, email, analytics,
          payment facilitation, or infrastructure — only as needed to operate our business and under
          confidentiality expectations. We may also disclose information when required by law,
          regulation, legal process, or to protect the rights, safety, and integrity of ITN DevTech,
          our clients, or the public.
        </p>
      </LegalSection>

      <LegalSection title="6. Cookies and similar technologies">
        <p>
          Our website may use cookies and similar technologies for essential functionality,
          analytics, and performance. Details are described in our Cookie Policy. You can control
          cookies through your browser settings.
        </p>
      </LegalSection>

      <LegalSection title="7. Data retention">
        <p>
          We retain information only as long as needed for the purposes described in this policy,
          including project delivery, support history, accounting, dispute resolution, and legal
          compliance. Retention periods vary by record type.
        </p>
      </LegalSection>

      <LegalSection title="8. Security measures">
        <p>
          We apply reasonable administrative, technical, and organizational safeguards appropriate
          to a technology services firm. No method of transmission or storage is completely secure;
          we work to reduce risk and respond appropriately to incidents affecting systems under our
          control.
        </p>
      </LegalSection>

      <LegalSection title="9. Your choices and rights">
        <p>
          Subject to applicable law, you may request access, correction, or deletion of personal
          information we hold about you, or withdraw consent where processing is consent-based.
          Contact us at {company.email}. We may need to verify your identity before acting on a
          request.
        </p>
      </LegalSection>

      <LegalSection title="10. Children’s privacy">
        <p>
          Our website and services are directed to businesses and professionals. We do not knowingly
          collect personal information from children.
        </p>
      </LegalSection>

      <LegalSection title="11. Cross-border considerations">
        <p>
          ITN DevTech primarily serves clients in India. Where tools or infrastructure involve
          processing outside India, we take steps consistent with applicable requirements and
          contractual needs.
        </p>
      </LegalSection>

      <LegalSection title="12. Changes to this policy">
        <p>
          We may update this Privacy Policy from time to time. The “Last updated” date at the top of
          this page reflects the latest revision. Continued use of our website after changes
          constitutes acceptance of the updated policy where permitted by law.
        </p>
      </LegalSection>

      <LegalSection title="13. Contact">
        <p>
          For privacy questions, write to {company.email} or reach us through the Contact page on
          itndevtech.com. Business hours: {company.hours.weekdays}.
        </p>
      </LegalSection>
    </LegalDocument>
  )
}
