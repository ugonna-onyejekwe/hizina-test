import DigitalCommunity from "./_components/digital-community";
import DigitalWellBeing from "./_components/digital-well-being";
import HeroSection from "./_components/hero-section";
import SafeConversationsSection from "./_components/safe-conversation-section";
import ShopAndTransactSecurelySection from "./_components/shop-and-transact-securely";
import YourAccountYourRulesSection from "./_components/your-account-your-rules-section";

export default function PrivacySafetyPage() {
  return (
    <div>
      <HeroSection />

      <YourAccountYourRulesSection />

      <SafeConversationsSection />

      <ShopAndTransactSecurelySection />

      <DigitalCommunity />

      <DigitalWellBeing />
    </div>
  );
}
