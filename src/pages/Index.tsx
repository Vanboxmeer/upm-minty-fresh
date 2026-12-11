import { useEffect } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import AppsShowcase from "@/components/AppsShowcase";
import RequestTool from "@/components/RequestTool";
import ModulesShowcase from "@/components/ModulesShowcase";
import HowItWorks from "@/components/HowItWorks";
import Services from "@/components/Services";
import AlchemistReachSpotlight from "@/components/AlchemistReachSpotlight";
import CreatorCoverage from "@/components/CreatorCoverage";
import InfluencerPlatforms from "@/components/InfluencerPlatforms";
import FullmediaAlchemistSpotlight from "@/components/FullmediaAlchemistSpotlight";
import FeaturedInMedia from "@/components/FeaturedInMedia";
import BlogSection from "@/components/BlogSection";
import PackageSelector from "@/components/PackageSelector";
import Footer from "@/components/Footer";
import PageLoader from "@/components/PageLoader";

import TelegramChat from "@/components/TelegramChat";
import MobileBottomNav from "@/components/MobileBottomNav";

import { updateMetaTags, generateStructuredData } from "@/utils/seoUtils";

const Index = () => {
  
  
  useEffect(() => {
    // SEO optimization for homepage
    updateMetaTags({
      title: "UPM | App & Game Development and Digital Marketing",
      description: "Growth platform built for digital marketing with press release distribution, KOL collaborations, and tier-1 media placements \u2014 powered by Fullmedia Alchemist Content and Reach.",
      keywords: "digital marketing, press release distribution, KOL collaborations, creator campaigns, media placements, content promotion, growth platform",
      canonical: "https://unitedpress.media/",
      ogTitle: "UPM | App & Game Development and Digital Marketing",
      ogDescription: "Growth platform built for digital marketing with press release distribution, KOL collaborations, and tier-1 media placements.",
      ogType: "website",
      ogUrl: "https://unitedpress.media/",
      ogImage: "https://unitedpress.media/og-image.png",
      twitterCard: "summary_large_image",
      structuredData: [
        generateStructuredData('organization', {}),
        generateStructuredData('website', {})
      ]
    });
  }, []);

  return (
    <>
      <PageLoader />
      <Header />
      <div className="min-h-screen bg-background pt-16 pb-16 md:pb-0">
        <Hero />
        <AppsShowcase />
        <RequestTool />
        <ModulesShowcase />
        <Services />
        <HowItWorks />
        <CreatorCoverage />
        <AlchemistReachSpotlight />
        <InfluencerPlatforms />
        <FullmediaAlchemistSpotlight />
        <FeaturedInMedia />
        <BlogSection />
        <PackageSelector />
        <Footer />
      </div>
      <TelegramChat />
      <MobileBottomNav />
      
    </>
  );
};

export default Index;
