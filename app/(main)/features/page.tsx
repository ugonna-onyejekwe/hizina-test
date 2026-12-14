import FeatureSummary from "./_components/feature-summary";
import HeroSection from "./_components/hero-section";
import IntelligentAssitance from "./_components/intelligent-assitance";
import LiveExperienceSection from "./_components/live-experience-section";
import RealTimeConnectSection from "./_components/real-time-connect-section";
import SocialCommerce from "./_components/social-commerce";
import SocialConnectSection from "./_components/social-connect-section";
import TrendyTalkSection from "./_components/trendy-talk-section";

export default function FeaturesPage() {
  return (
    <div>
      <HeroSection />

      <SocialConnectSection />

      <TrendyTalkSection />

      <RealTimeConnectSection />

      <SocialCommerce />

      <LiveExperienceSection />

      <IntelligentAssitance />

      <FeatureSummary />
    </div>
  );
}
