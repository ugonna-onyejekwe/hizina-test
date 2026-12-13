import PatternedBg from "@/components/custom/patterned-bg";
import Container from "@/components/ui/container";
import { Typography } from "@/components/ui/typography";
import Image from "next/image";
import React from "react";

const IntelligentAssitance = () => {
  return (
    <PatternedBg>
      <Container className="py-15 md:py-20 flex items-center max-md:flex-col-reverse">
        <section className="flex-1">
          <Typography variant="p" className="font-medium text-primary">
            Intelligent Assistance
          </Typography>

          <Typography variant="h2" className=" mt-5">
            Answers at your fingertips
          </Typography>
          <Typography variant="p" className=" mt-2">
            Curious about something? Need information, ideas, or a little
            inspiration? Get answers, explore new topics, and make everyday
            discoveries with HAI.
          </Typography>
        </section>

        <section className="flex-1 flex md:justify-center">
          <Image
            src={"/assets/features/hai.png"}
            alt="hai"
            width={300}
            height={300}
          />
        </section>
      </Container>
    </PatternedBg>
  );
};

export default IntelligentAssitance;
