import LoopedPatternBg from "@/components/custom/looped-pattern-bg";
import Container from "@/components/ui/container";
import { Typography } from "@/components/ui/typography";

export function SupportHero() {
  return (
    <LoopedPatternBg className="pt-10">
      <Container className="py-20">
        <section className="max-w-4xl mx-auto">
          <Typography variant="h2" className="text-center mt-5">
            Hizina Support.
          </Typography>
          <Typography variant="p" className="text-center mt-2">
            Check the answers below first. If you still need help, or want to
            report something, use the form at the bottom.
          </Typography>
        </section>
      </Container>
    </LoopedPatternBg>
  );
}
