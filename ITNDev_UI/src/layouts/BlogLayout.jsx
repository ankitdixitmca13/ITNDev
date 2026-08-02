import { Outlet } from 'react-router-dom'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import WhatsAppFloat from '@/components/shared/WhatsAppFloat'
import CallNowFloat from '@/components/shared/CallNowFloat'
import Container from '@/components/ui/Container'

/** Reading-focused layout for blog routes. */
export default function BlogLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content" className="flex-1 py-section">
        <Container size="narrow">
          <Outlet />
        </Container>
      </main>
      <Footer />
      <WhatsAppFloat />
      <CallNowFloat />
    </div>
  )
}
