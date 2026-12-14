import LoopedPatternBg from "@/components/custom/looped-pattern-bg";
import Container from "@/components/ui/container";
import { Typography } from "@/components/ui/typography";
import Image from "next/image";
import React from "react";

const HeroSection = () => {
  return (
    <LoopedPatternBg className=" mt-10">
      <Container>
        <section className="max-w-4xl mx-auto">
          <Typography
            variant="p"
            className="font-medium text-primary text-center"
          >
            Your Privacy, Your Control
          </Typography>

          <Typography variant="h2" className="text-center mt-5">
            Your Safety Matters. Your Privacy Comes First.
          </Typography>
          <Typography variant="p" className="text-center mt-2">
            {`  We're committed to protecting your information, respecting your privacy, and creating a safer digital space where everyone can interact freely.`}
          </Typography>
        </section>

        <Image
          src={"/assets/privacy-safety/hero.png"}
          alt="social connect"
          width={600}
          height={300}
          className="w-full h-fit mt-5  md:mt-20"
        />
      </Container>
    </LoopedPatternBg>
  );
};

export default HeroSection;
