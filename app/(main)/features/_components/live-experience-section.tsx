import PatternedBg from "@/components/custom/patterned-bg";
import Container from "@/components/ui/container";
import { Typography } from "@/components/ui/typography";
import Image from "next/image";

const LiveExperienceSection = () => {
  return (
    <PatternedBg>
      <Container className="py-15 md:py-20">
        <section className="max-w-4xl mx-auto">
          <Typography
            variant="p"
            className="font-medium text-primary text-center"
          >
            Live Experience
          </Typography>

          <Typography variant="h2" className="text-center mt-5">
            Go Live. Join Live. Get Gifts.
          </Typography>
          <Typography variant="p" className="text-center mt-2">
            Bring your moments to life through real-time streaming. Share
            experiences, showcase your talents, connect with your audience, and
            turn everyday moments into shared experiences.
          </Typography>
        </section>

        <Image
          src={"/assets/features/live-experience.png"}
          alt="social connect"
          width={600}
          height={300}
          className="w-full h-fit mt-5 mb-5 md:my-20"
        />
      </Container>
    </PatternedBg>
  );
};

export default LiveExperienceSection;
