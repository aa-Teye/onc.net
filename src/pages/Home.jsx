import Layout from '../components/Layout'
import HeroSection from '../components/HeroSection'
import StatsSection from '../components/StatsSection'
import CountdownSection from '../components/CountdownSection'
import MandateSection from '../components/MandateSection'
import LeadershipSection from '../components/LeadershipSection'
import GallerySection from '../components/GallerySection'
import TestimoniesSlider from '../components/TestimoniesSlider'
import MediaSection from '../components/MediaSection'
import NewsletterSection from '../components/NewsletterSection'
import CTASection from '../components/CTASection'
import VerseOfDay from '../components/VerseOfDay'

export default function Home() {
  return (
    <Layout>
      <HeroSection />

      {/* Countdown — first thing seen on scroll */}
      <CountdownSection />

      {/* Verse of the day */}
      <VerseOfDay />

      {/* Impact stats */}
      <StatsSection />

      {/* Core sections */}
      <MandateSection />
      <LeadershipSection />

      {/* Gallery */}
      <GallerySection />

      {/* Testimonies */}
      <TestimoniesSlider />

      {/* Media / Sermons */}
      <MediaSection />

      {/* Newsletter */}
      <NewsletterSection />

      {/* CTA */}
      <CTASection />
    </Layout>
  )
}
