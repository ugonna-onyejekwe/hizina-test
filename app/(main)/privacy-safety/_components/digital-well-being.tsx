import PatternedBg from "@/components/custom/patterned-bg";
import Container from "@/components/ui/container";
import { Typography } from "@/components/ui/typography";
import Image from "next/image";
import React from "react";

const DigitalWellBeing = () => {
  return (
    <PatternedBg>
      <Container className="pt-15 md:pt-20">
        <section className="max-w-4xl mx-auto">
          <Typography
            variant="p"
            className="font-medium text-primary text-center"
          >
            Your Digital Wellbeing
          </Typography>

          <Typography variant="h2" className="text-center mt-5">
            Stay Connected. Stay Balanced.
          </Typography>
          <Typography variant="p" className="text-center mt-2">
            Enjoy everything the platform offers while maintaining a healthy
            relationship with your digital world. Take control of your time,
            manage notifications, and make room for what matters most.
          </Typography>
        </section>

        <section className="flex items-center gap-10 mt-5 md:mt-10">
          <div className="flex-1 max-md:hidden">
            <Typography
              variant="h3"
              className="text-primary flex justify-self-end"
            >
              Screen Time Awareness
            </Typography>
          </div>

          <div className="flex-1 h-full  md:flex md:justify-start md:items-center ">
            <div className=" h-fit md:h-[80vh] flex items-center justify-center ">
              <Image
                alt="Landing page image"
                src="/assets/privacy-safety/wellbeing.png"
                width={500}
                height={500}
                className="w-auto h-auto max-w-full max-h-[70vh] md:max-h-[80vh] object-contain"
              />
            </div>
          </div>
        </section>
      </Container>
    </PatternedBg>
  );
};

export default DigitalWellBeing;
