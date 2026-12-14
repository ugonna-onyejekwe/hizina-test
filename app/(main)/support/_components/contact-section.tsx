import Container from "@/components/ui/container";
import { ContactForm } from "./contact-form";
import { SupportInfo } from "./support-info";
import { Typography } from "@/components/ui/typography";

export function ContactSection() {
  return (
    <Container>
      <section id="contact" className="scroll-mt-24  ">
        <Typography variant="h3">Contact Us</Typography>
        <Typography
          variant="p"
          className="mt-2"
        >{`Ask for help or report a problem. We'll reply by email.`}</Typography>

        <div className="mt-8 flex gap-10 max-md:flex-col-reverse gap-5">
          <div className="flex-2">
            <ContactForm />
          </div>

          <div className="flex-1">
            <SupportInfo />
          </div>
        </div>
      </section>
    </Container>
  );
}
