import PatternedBg from "@/components/custom/patterned-bg";
import Container from "@/components/ui/container";
import { Typography } from "@/components/ui/typography";
import Image from "next/image";

const SocialConnectSection = () => {
  return (
    <PatternedBg>
      <Container className="py-15 md:py-20">
        <section className="max-w-4xl mx-auto">
          <Typography
            variant="p"
            className="font-medium text-primary text-center"
          >
            Social Connection
          </Typography>

          <Typography variant="h2" className="text-center mt-5">
            More Than Just Following. Start Connecting.
          </Typography>
          <Typography variant="p" className="text-center mt-2">
            Build meaningful connections, share your thoughts, discover
            interesting people, and stay connected to the conversations that
            matter. Your community is just a tap away.
          </Typography>
        </section>

        <Image
          src={"/assets/features/social-connect.png"}
          alt="social connect"
          width={600}
          height={300}
          className="w-full h-fit mt-5 mb-5 md:my-20"
        />

        <Typography variant="p" className="text-gray-500 mt-5 text-center">
          Discover your community
        </Typography>
      </Container>
    </PatternedBg>
  );
};

export default SocialConnectSection;
