import type { Metadata } from "next";
import { SupportHero } from "./_components/support-hero";
import { FaqSection } from "./_components/faq-section";
import { ContactSection } from "./_components/contact-section";
import Container from "@/components/ui/container";

export const metadata: Metadata = {
  title: "Support | Hizina",
  description:
    "Get help with your Hizina account, find answers to common questions, or report content and users.",
};

export default function SupportPage() {
  return (
    <Container>
      <SupportHero />
      <FaqSection />
      <ContactSection />
    </Container>
  );
}
