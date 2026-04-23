import { useEffect } from "react";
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
  useEffect(() => {
    const script = document.createElement("script");
    script.innerHTML = `
      !function(f,b,e,v,n,t,s)
      {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
      n.callMethod.apply(n,arguments):n.queue.push(arguments)};
      if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
      n.queue=[];t=b.createElement(e);t.async=!0;
      t.src=v;s=b.getElementsByTagName(e)[0];
      s.parentNode.insertBefore(t,s)}(window, document,'script',
      'https://connect.facebook.net/en_US/fbevents.js');
      fbq('init', '1292781372960093');
      fbq('track', 'PageView');
    `;
    document.head.appendChild(script);

    const noscript = document.createElement("noscript");
    const img = document.createElement("img");
    img.height = 1;
    img.width = 1;
    img.style.display = "none";
    img.src = "https://www.facebook.com/tr?id=1292781372960093&ev=PageView&noscript=1";
    noscript.appendChild(img);
    document.head.appendChild(noscript);

    return () => {
      document.head.removeChild(script);
      document.head.removeChild(noscript);
    };
  }, []);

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
