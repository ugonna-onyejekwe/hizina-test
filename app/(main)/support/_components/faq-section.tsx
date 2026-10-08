import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { FAQ_GROUPS } from "../_libs/faqs";

export function FaqSection() {
  return (
    <section className="pt-16 md:pt-20">
      <h3 className="font-bold  text-xl  md:text-2xl lg:text-3xl  text_gradient ">
        Frequently asked questions
      </h3>

      <div className="mt-5 md:mt-8 space-y-5 md:space-y-8">
        {FAQ_GROUPS.map((group) => (
          <div key={group.title}>
            <h3 className="mb-2 font-[family-name:var(--font-nimbus-sans)] text-sm font-bold text-zinc-500">
              {group.title}
            </h3>
            <Accordion className="border-t border-white/10">
              {group.items.map((item) => (
                <AccordionItem
                  key={item.question}
                  value={item.question}
                  className="border-b border-white/10"
                >
                  <AccordionTrigger className="py-4 text-left text-sm font-normal text-white hover:no-underline md:text-base">
                    {item.question}
                  </AccordionTrigger>
                  <AccordionContent className="max-w-2xl text-sm leading-relaxed txt">
                    {item.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        ))}
      </div>
    </section>
  );
}
