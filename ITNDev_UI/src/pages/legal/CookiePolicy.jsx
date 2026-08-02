import LegalDocument, { LegalSection } from '@/components/shared/LegalDocument'
import { company } from '@/data/company'

export default function CookiePolicy() {
  return (
    <LegalDocument
      title="Cookie Policy"
      description={`How ${company.name} uses cookies and similar technologies on itndevtech.com.`}
      path="/cookie-policy"
    >
      <LegalSection title="1. What are cookies?">
        <p>
          Cookies are small text files stored on your device when you visit a website. Similar
          technologies include local storage and pixels used for functionality, security, and
          analytics.
        </p>
      </LegalSection>

      <LegalSection title="2. How ITN DevTech uses cookies">
        <p>We may use cookies to:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>Enable essential site features and secure browsing sessions.</li>
          <li>Remember preferences that improve usability.</li>
          <li>Understand aggregate traffic and page performance.</li>
          <li>Support marketing measurement where enabled, such as campaign attribution.</li>
        </ul>
      </LegalSection>

      <LegalSection title="3. Types of cookies">
        <p>
          <strong className="text-ink">Essential cookies</strong> — required for basic operation and
          security. The site may not function correctly without them.
        </p>
        <p>
          <strong className="text-ink">Analytics cookies</strong> — help us understand how visitors
          use pages so we can improve structure, speed, and content clarity.
        </p>
        <p>
          <strong className="text-ink">Preference cookies</strong> — remember choices such as dismissed
          notices where applicable.
        </p>
        <p>
          <strong className="text-ink">Marketing cookies</strong> — if used, help measure the
          effectiveness of campaigns that drive business enquiries.
        </p>
      </LegalSection>

      <LegalSection title="4. Managing cookies">
        <p>
          Most browsers let you block or delete cookies. Restricting cookies may affect site
          features. Refer to your browser’s help documentation for instructions.
        </p>
      </LegalSection>

      <LegalSection title="5. Third-party cookies">
        <p>
          Some cookies may be set by third-party providers (for example analytics or embedded tools).
          Those providers process data under their own policies. We select tools with business use in
          mind and limit collection where practical.
        </p>
      </LegalSection>

      <LegalSection title="6. Updates">
        <p>
          We may update this Cookie Policy when our practices or tools change. The “Last updated”
          date shows the latest revision.
        </p>
      </LegalSection>

      <LegalSection title="7. Contact">
        <p>
          Questions about cookies or privacy: {company.email}. See also our Privacy Policy for how
          personal information is handled.
        </p>
      </LegalSection>
    </LegalDocument>
  )
}
