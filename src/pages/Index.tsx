import HeroSection from "@/components/HeroSection";
import ProblemSection from "@/components/ProblemSection";
import MethodSection from "@/components/MethodSection";
import AboutSection from "@/components/AboutSection";
import TargetSection from "@/components/TargetSection";
import VideoTestimonialsSection from "@/components/VideoTestimonialsSection";
import QuotesSection from "@/components/QuotesSection";
import PreCTASection from "@/components/PreCTASection";
import CTASection from "@/components/CTASection";
import FooterSection from "@/components/FooterSection";

const Index = () => {
  return (
    <main className="min-h-screen bg-background">
      <HeroSection />
      <ProblemSection />
      <MethodSection />
      <AboutSection />
      <TargetSection />
      <VideoTestimonialsSection />
      <QuotesSection />
      <PreCTASection />
      <CTASection />
      <FooterSection />
    </main>
  );
};

export default Index;
