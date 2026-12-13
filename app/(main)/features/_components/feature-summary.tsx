import PatternedBg from "@/components/custom/patterned-bg";
import Container from "@/components/ui/container";
import { Typography } from "@/components/ui/typography";
import React from "react";
import { featureSummary } from "../_libs/constants";

const FeatureSummary = () => {
  return (
    <PatternedBg>
      <Container className="pt-15 pb-5 md:py-20">
        <section className="max-w-4xl mx-auto">
          <Typography
            variant="p"
            className="font-medium text-primary text-center"
          >
            Features Summary
          </Typography>

          <Typography variant="h2" className="text-center mt-5">
            Everything Comes Together Here.
          </Typography>
          <Typography variant="p" className="text-center mt-2">
            Connect, communicate, discover, shop, and explore. Experience all
            the ways technology brings people, ideas, and opportunities
            together.
          </Typography>
        </section>

        <section className="flex flex-wrap justify-center gap-5 mt-15 max-md:mt-10 ">
          {featureSummary.map((group) => (
            <div key={group.title} className="flex-1 min-w-[150px]">
              <Typography variant="h4" className="font-semibold text-center">
                {group.title}
              </Typography>

              <ul className="mt-4 space-y-2">
                {group.values.map((value) => (
                  <Typography variant="li" key={value} className="text-center">
                    {value}
                  </Typography>
                ))}
              </ul>
            </div>
          ))}
        </section>
      </Container>
    </PatternedBg>
  );
};

export default FeatureSummary;
