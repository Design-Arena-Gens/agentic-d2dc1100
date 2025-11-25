import { AppDownload } from "@/components/app-download";
import { CitiesShowcase } from "@/components/cities-showcase";
import { DriverSection } from "@/components/driver-section";
import { FAQ } from "@/components/faq";
import { FeatureHighlights } from "@/components/feature-highlights";
import { Footer } from "@/components/footer";
import { HeroSection } from "@/components/hero-section";
import { HowItWorks } from "@/components/how-it-works";
import { Navbar } from "@/components/navbar";
import { RideEstimator } from "@/components/ride-estimator";
import { SafetySection } from "@/components/safety-section";
import { Testimonials } from "@/components/testimonials";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-white">
      <Navbar />
      <HeroSection />
      <FeatureHighlights />
      <RideEstimator />
      <HowItWorks />
      <CitiesShowcase />
      <DriverSection />
      <SafetySection />
      <AppDownload />
      <Testimonials />
      <FAQ />
      <Footer />
    </main>
  );
}
