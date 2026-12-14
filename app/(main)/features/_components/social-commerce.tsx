import { page_routes } from "@/app/routes";
import PatternedBg from "@/components/custom/patterned-bg";
import { Button } from "@/components/ui/button";
import Container from "@/components/ui/container";
import { Typography } from "@/components/ui/typography";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const SocialCommerce = () => {
  return (
    <PatternedBg>
      <Container className="max-md:pb-15 flex items-center gap-10 max-md:flex-col-reverse max-md:gap-0 max-md:items-start">
        <section className="flex-1 max-md:-mt-10">
          <Typography variant="p" className="font-medium text-primary ">
            Social Commerce
          </Typography>

          <Typography variant="h2" className=" mt-5">
            Turn Your Passion Into Business.
          </Typography>

          <Typography variant="p" className=" mt-2">
            Showcase your products, connect with potential customers, and grow
            your business through a community built around discovery and
            engagement.
          </Typography>

          <Button
            className={"mt-5"}
            nativeButton={false}
            render={<Link href={page_routes.getApp} />}
          >
            Explore Marketplace
          </Button>
        </section>

        <section className="flex-1 flex items-center justify-center h-full max-md:w-full">
          <Image
            src={"/assets/features/social-commerce.png"}
            alt="social connect"
            width={600}
            height={300}
            className="w-full h-fit mt-5 mb-5 md:my-20 max-md:w-fit  max-md:max-h-[75vh]"
          />
        </section>
      </Container>
    </PatternedBg>
  );
};

export default SocialCommerce;
