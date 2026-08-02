import SEO from '@/components/shared/SEO'
import Hero from '@/components/home/Hero'
import HomeWorkplaceIntro from '@/components/home/HomeWorkplaceIntro'
import FourPillars from '@/components/home/FourPillars'
import HomeWorkplaceGallery from '@/components/home/HomeWorkplaceGallery'
import WhyChooseUs from '@/components/shared/WhyChooseUs'
import DeliveryProcess from '@/components/shared/DeliveryProcess'
import TechStack from '@/components/home/TechStack'
import Industries from '@/components/home/Industries'
import SupportCommitment from '@/components/shared/SupportCommitment'
import SecurityFirst from '@/components/shared/SecurityFirst'
import HomeDeliveryBand from '@/components/home/HomeDeliveryBand'
import Portfolio from '@/components/home/Portfolio'
import HowWeWork from '@/components/home/HowWeWork'
import TransparentPricing from '@/components/home/TransparentPricing'
import FAQ from '@/components/home/FAQ'
import HomePartnerBanner from '@/components/home/HomePartnerBanner'
import FreeConsultCTA from '@/components/home/FreeConsultCTA'
import { company } from '@/data/company'
import { faqs } from '@/data/faq'
import { faqSchema } from '@/lib/seo'

export default function Home() {
  return (
    <>
      <SEO
        title="Complete IT & Digital Solutions Under One Roof"
        description={company.shortDescription}
        path="/"
        jsonLd={faqSchema(faqs)}
      />

      <Hero />
      <HomeWorkplaceIntro />
      <FourPillars />
      <HomeWorkplaceGallery />
      <WhyChooseUs tone="light" />
      <DeliveryProcess tone="muted" />
      <TechStack />
      <Industries />
      <SupportCommitment tone="light" />
      <SecurityFirst tone="muted" />
      <HomeDeliveryBand />
      <Portfolio />
      <HowWeWork />
      <TransparentPricing />
      <FAQ />
      <HomePartnerBanner />
      <FreeConsultCTA />
    </>
  )
}
