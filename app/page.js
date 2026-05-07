import { Navbar } from '@/components/landing/navbar';
import { Hero } from '@/components/landing/hero';
import { Marquee } from '@/components/landing/marquee';
import { Features } from '@/components/landing/features';
import { SocialProof } from '@/components/landing/social-proof';
import { CTA } from '@/components/landing/cta';
import { Footer } from '@/components/landing/footer';
import { CookieBanner } from '@/components/ui/cookie-banner';

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Features />
        <SocialProof />
        <CTA />
      </main>
      <Footer />
      <CookieBanner />
    </>
  );
}
