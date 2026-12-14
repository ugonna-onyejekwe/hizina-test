// import AppleStore from "@/app/_components/download-app-btns/apple-store";
// import GooglePlay from "@/app/_components/download-app-btns/google-play";
import LoopedPatternBg from "@/components/custom/looped-pattern-bg";
import Container from "@/components/ui/container";
import { Typography } from "@/components/ui/typography";
// import { Star } from "lucide-react";
import Image from "next/image";

const HeroSection = () => {
  return (
    <LoopedPatternBg className="pb-10 md:pb-15 mt-10">
      <Container>
        <section className="flex max-lg:flex-col-reverse max-lg:gap-5 ">
          <section className="mx-auto max-w-4xl">
            <Typography variant="h2" className="text-center">
              Everything Social, Everything Connected. One Platform
            </Typography>
            <Typography variant="p" className="text-center mt-2">
              Discover a new way to connect, share conversations, explore
              trends, shop, and engage with your community. Everything you need
              to interact, discover, and experience more comes together in one
              seamless platform.
            </Typography>
          </section>

          {/* <section className="flex-1 flex lg:justify-end">
            <section className=" flex   flex-col gap-4">
              <section className="flex items-center gap-4 ">
                <Image
                  src={"/assets/features/app-avater.svg"}
                  alt="app avater"
                  height={50}
                  width={150}
                  className="h-10 w-fit "
                />

                <section>
                  <div className="flex items-center">
                    {[...new Array(5)].map((_, index) => (
                      <Star
                        key={index}
                        fill="#FFD400"
                        stroke="#FFD400"
                        className="text-[#FFD400] "
                        size={15}
                      />
                    ))}
                  </div>

                  <Typography variant="h4" className="text-sm lg:text-sm">
                    Over 50k downloads
                  </Typography>
                </section>
              </section>

              <section className="flex items-center gap-2  ">
                <AppleStore className="w-[110px] h-8" />

                <GooglePlay className="w-[110px] h-8" />
              </section>
            </section>
          </section> */}
        </section>

        <section className="mt-10 md:mt-20">
          <Image
            src={"/assets/features/hero.png"}
            alt="feature-hero"
            height={300}
            width={600}
            className="h-fit w-full"
          />

          <Typography
            variant="p"
            className="md:font-medium text-center mt-5 md:mt-10 text-gray-500"
          >
            Trusted by <span className="text-gray-100">millions</span> to
            connect, shop and grow together.
          </Typography>
        </section>
      </Container>
    </LoopedPatternBg>
  );
};

export default HeroSection;
