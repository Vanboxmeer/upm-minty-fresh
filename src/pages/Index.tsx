import { useEffect } from "react";
import HomeRebrand from "@/components/HomeRebrand";
import PageLoader from "@/components/PageLoader";
import TelegramChat from "@/components/TelegramChat";

import { updateMetaTags, generateStructuredData } from "@/utils/seoUtils";

const Index = () => {
  
  
  useEffect(() => {
    // SEO optimization for homepage
    updateMetaTags({
      title: "UPM | App & Game Development and Digital Marketing",
      description: "UPM builds apps and games, then promotes them through creators, press and communities. Request an app or tool, or use Fullmedia Alchemist Content and Reach.",
      keywords: "digital marketing, press release distribution, KOL collaborations, creator campaigns, media placements, content promotion, growth platform",
      canonical: "https://unitedpress.media/",
      ogTitle: "UPM | App & Game Development and Digital Marketing",
      ogDescription: "UPM builds apps and games, then promotes them through creators, press and communities.",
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
      <HomeRebrand />
      <TelegramChat />
      
    </>
  );
};

export default Index;
