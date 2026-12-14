import { page_routes } from "@/app/routes";
import PatternedBg from "@/components/custom/patterned-bg";
import { Button } from "@/components/ui/button";
import Container from "@/components/ui/container";
import { Typography } from "@/components/ui/typography";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const RealTimeConnectSection = () => {
  return (
    <PatternedBg>
      <Container className="py-15 md:py-20">
        <section className="max-w-4xl mx-auto">
          <Typography
            variant="p"
            className="font-medium text-primary text-center"
          >
            Real Time Connection
          </Typography>

          <Typography variant="h2" className="text-center mt-5">
            Hear Them. See Them. Stay Connected.
          </Typography>
          <Typography variant="p" className="text-center mt-2">
            Some conversations deserve more than a message. Connect with
            friends, family, and communities through seamless voice and video
            calls, wherever life takes you.
          </Typography>
        </section>

        <section className="py-10 flex items-center max-lg:flex-col gap-10 ">
          <section className="flex-1">
            <Image
              src={"/assets/features/voice-call.png"}
              alt="voice call"
              width={600}
              height={300}
              className="w-full h-fit  mb-5"
            />
            <Typography variant="h4" className="text-center text-gray-500">
              Just a call away
            </Typography>

            <Typography variant="p" className="text-center text-gray-500">
              Turn simple conversations into meaningful connections with
              convenient voice calling. Enjoy real-time conversations without
              the limitations of text.
            </Typography>
          </section>

          <section className="flex-1">
            <Image
              src={"/assets/features/video-call.png"}
              alt="video call"
              width={600}
              height={300}
              className="w-full h-fit  mb-5"
            />

            <Typography variant="h4" className="text-center text-gray-500">
              Every Moment Feels Closer
            </Typography>

            <Typography variant="p" className="text-center text-gray-500">
              See the faces behind the conversations. Connect through video
              calls and share experiences in a more personal way.
            </Typography>
          </section>
        </section>

        <Button
          className={"flex w-fit justify-self-center"}
          render={<Link href={page_routes.getApp} />}
          nativeButton={false}
        >
          Start Connecting
        </Button>
      </Container>
    </PatternedBg>
  );
};

export default RealTimeConnectSection;
