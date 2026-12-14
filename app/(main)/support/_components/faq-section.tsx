import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { FAQ_GROUPS } from "../_libs/faqs";
import { Typography } from "@/components/ui/typography";
import Container from "@/components/ui/container";

export function FaqSection() {
  return (
    <Container className="py-15 md:py-20">
      <Typography variant="h2">Frequently Asked Questions</Typography>

      <div className="mt-8 space-y-10">
        {FAQ_GROUPS.map((group) => (
          <div key={group.title}>
            <Typography
              variant="h4"
              className="text-primary text-base lg:text-base"
            >
              {group.title}
            </Typography>
            <Accordion className="border-none rounded-none ">
              {group.items.map((item) => (
                <AccordionItem
                  key={item.question}
                  value={item.question}
                  className="border-b border-b-gray-600"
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
    </Container>
  );
}
