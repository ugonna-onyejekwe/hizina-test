import { ContactForm } from "./contact-form";
import { SupportInfo } from "./support-info";

export function ContactSection() {
  return (
    <section id="contact" className="scroll-mt-24 pt-16 md:pt-24">
      <h3 className="font-bold  text-xl  md:text-2xl lg:text-3xl  text_gradient ">
        Contact us
      </h3>
      <p className=" max-w-lg txt">
        {`Ask for help or report a problem. We'll reply by email.`}
      </p>

      <div className="mt-8 grid gap-10 md:grid-cols-[1.7fr_1fr] md:gap-16">
        <ContactForm />
        <SupportInfo />
      </div>
    </section>
  );
}
