import { page_routes } from "@/app/routes";
import PatternedBg from "@/components/custom/patterned-bg";
import { Button } from "@/components/ui/button";
import Container from "@/components/ui/container";
import { Typography } from "@/components/ui/typography";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const TrendyTalkSection = () => {
  return (
    <PatternedBg>
      <Container className="py-15 md:py-20 flex items-center gap-10 max-md:flex-col-reverse max-md:gap-0 max-md:items-start">
        <section className="flex-1">
          <Typography variant="p" className="font-medium text-primary ">
            Trendy Talks
          </Typography>

          <Typography variant="h2" className=" mt-5">
            {`Be Part Of What’s Happening.`}
          </Typography>

          <Typography variant="p" className=" mt-2">
            {`Stay in tune with what's happening around you. Explore trending topics, discover popular discussions, share your opinions, and connect with people who care about the same things.`}
          </Typography>

          <Button
            className={"mt-5"}
            render={<Link href={page_routes.getApp} />}
            nativeButton={false}
          >{`Explore What’s Trending`}</Button>
        </section>

        <section className="flex-[1.5]">
          <Image
            src={"/assets/features/trendy-talk.png"}
            alt="social connect"
            width={600}
            height={300}
            className="w-full h-fit mt-5 mb-5 md:my-20"
          />
        </section>
      </Container>
    </PatternedBg>
  );
};

export default TrendyTalkSection;
