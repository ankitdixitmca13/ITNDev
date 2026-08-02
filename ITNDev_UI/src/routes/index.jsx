import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import MainLayout from '@/layouts/MainLayout'
import BlogLayout from '@/layouts/BlogLayout'
import { fadeIn } from '@/lib/motion'

const Home = lazy(() => import('@/pages/Home'))
const About = lazy(() => import('@/pages/About'))
const ServicesIndex = lazy(() => import('@/pages/Services/index'))
const Solutions = lazy(() => import('@/pages/Solutions'))
const WebSolutions = lazy(() => import('@/pages/Services/WebSolutions'))
const DigitalMarketing = lazy(() => import('@/pages/Services/DigitalMarketing'))
const Software = lazy(() => import('@/pages/Services/Software'))
const AI = lazy(() => import('@/pages/Services/AI'))
const Networking = lazy(() => import('@/pages/Services/Networking'))
const ManagedITSupport = lazy(() => import('@/pages/Services/ManagedITSupport'))
const Cloud = lazy(() => import('@/pages/Services/Cloud'))
const Portfolio = lazy(() => import('@/pages/Portfolio'))
const CaseStudyDetail = lazy(() => import('@/pages/CaseStudyDetail'))
const BlogIndex = lazy(() => import('@/pages/Blog/index'))
const BlogPost = lazy(() => import('@/pages/Blog/Post'))
const Contact = lazy(() => import('@/pages/Contact'))
const Consultation = lazy(() => import('@/pages/Consultation'))
const Pricing = lazy(() => import('@/pages/Pricing'))
const FaqPage = lazy(() => import('@/pages/FaqPage'))
const Careers = lazy(() => import('@/pages/Careers'))
const Resources = lazy(() => import('@/pages/Resources'))
const HtmlSitemap = lazy(() => import('@/pages/HtmlSitemap'))
const PrivacyPolicy = lazy(() => import('@/pages/legal/PrivacyPolicy'))
const TermsConditions = lazy(() => import('@/pages/legal/TermsConditions'))
const Disclaimer = lazy(() => import('@/pages/legal/Disclaimer'))
const CookiePolicy = lazy(() => import('@/pages/legal/CookiePolicy'))
const RefundPolicy = lazy(() => import('@/pages/legal/RefundPolicy'))
const NotFound = lazy(() => import('@/pages/NotFound'))

function RouteFallback() {
  return (
    <div className="flex min-h-[40vh] items-center justify-center" role="status" aria-live="polite">
      <span className="text-caption font-semibold text-ink-subtle">Loading…</span>
    </div>
  )
}

function AnimatedRoutes() {
  const location = useLocation()

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial="hidden"
        animate="visible"
        exit="hidden"
        variants={fadeIn}
      >
        <Suspense fallback={<RouteFallback />}>
          <Routes location={location}>
            <Route element={<MainLayout />}>
              <Route index element={<Home />} />
              <Route path="about" element={<About />} />
              <Route path="services" element={<ServicesIndex />} />
              <Route path="solutions" element={<Solutions />} />
              <Route path="services/web" element={<WebSolutions />} />
              <Route path="services/digital-marketing" element={<DigitalMarketing />} />
              <Route path="services/software" element={<Software />} />
              <Route path="services/ai" element={<AI />} />
              <Route path="services/networking" element={<Networking />} />
              <Route path="services/managed-it-support" element={<ManagedITSupport />} />
              <Route
                path="services/machine-repair"
                element={<Navigate to="/services/managed-it-support" replace />}
              />
              <Route path="services/cloud" element={<Cloud />} />
              <Route path="portfolio" element={<Portfolio />} />
              <Route path="case-studies" element={<Navigate to="/portfolio" replace />} />
              <Route path="case-studies/:slug" element={<CaseStudyDetail />} />
              <Route path="pricing" element={<Pricing />} />
              <Route path="contact" element={<Contact />} />
              <Route path="consultation" element={<Consultation />} />
              <Route path="faq" element={<FaqPage />} />
              <Route path="careers" element={<Careers />} />
              <Route path="resources" element={<Resources />} />
              <Route path="sitemap" element={<HtmlSitemap />} />
              <Route path="privacy-policy" element={<PrivacyPolicy />} />
              <Route path="terms" element={<TermsConditions />} />
              <Route path="disclaimer" element={<Disclaimer />} />
              <Route path="cookie-policy" element={<CookiePolicy />} />
              <Route path="refund-policy" element={<RefundPolicy />} />
              <Route path="*" element={<NotFound />} />
            </Route>

            <Route path="blog" element={<BlogLayout />}>
              <Route index element={<BlogIndex />} />
              <Route path=":slug" element={<BlogPost />} />
            </Route>
          </Routes>
        </Suspense>
      </motion.div>
    </AnimatePresence>
  )
}

export default function AppRouter() {
  return <AnimatedRoutes />
}
