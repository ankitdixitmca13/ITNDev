import { Outlet } from 'react-router-dom'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import WhatsAppFloat from '@/components/shared/WhatsAppFloat'
import CallNowFloat from '@/components/shared/CallNowFloat'

/**
 * Primary application chrome used by most routes.
 */
export default function PageShell() {
  return (
    <div className="flex min-h-screen flex-col">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content" className="flex-1 pb-24 md:pb-8">
        <Outlet />
      </main>
      <Footer />
      <WhatsAppFloat />
      <CallNowFloat />
    </div>
  )
}
