import { Button } from "@/components/ui/button";
import Container from "@/components/ui/container";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { page_routes } from "../../routes";
import { APP_STORE_URLS } from "@/lib/constants";
import PatternedBg from "@/components/custom/patterned-bg";
import { Typography } from "@/components/ui/typography";

export default function HomePage() {
  return (
    <PatternedBg>
      <Container className="flex items-center justify-between gap-12 max-md:flex-col-reverse max-md:gap-0 h-fit min-h-[90dvh]">
        <div className="flex-1">
          <section className="flex items-center mt-6 gap-3">
            <a href={APP_STORE_URLS.apple} target="_blank">
              <Image
                src="/assets/hero/apple-store-btn.png"
                alt="Apple store download"
                className="w-[150px] h-10"
                width={150}
                height={150}
              />
            </a>

            <a href={APP_STORE_URLS.android} target="_blank">
              <Image
                src="/assets/hero/google-play-btn.png"
                alt="Play store download"
                className="w-[150px] h-10"
                width={150}
                height={150}
              />
            </a>
          </section>

          <Typography variant="h1" className="mt-6">
            Connect. Shop. Gift.
          </Typography>

          <Typography variant="p" className="mt-4">
            Bring your social world to life on one platform. Build meaningful
            connections, discover unlimited products you love, and surprise
            friends, loved ones and creators with digital gifts.
          </Typography>

          <Link href={page_routes.features}>
            <Button className="mt-5  transition-all">
              Explore Features{" "}
              <ArrowRight className="group-hover:ml-2 transition-all" />
            </Button>
          </Link>
        </div>

        <div className="flex-1 h-full  md:flex md:justify-end md:items-center ">
          <div className="h-fit md:h-[80vh] flex items-center justify-center ">
            <Image
              alt="Landing page image"
              src="/assets/hero/hero-right.png"
              width={500}
              height={500}
              className="w-fit h-fit max-h-[70vh] md:max-h-[80vh] "
            />
          </div>
        </div>
      </Container>
    </PatternedBg>
  );
}
