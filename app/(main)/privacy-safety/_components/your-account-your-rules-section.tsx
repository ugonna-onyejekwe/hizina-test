import PatternedBg from "@/components/custom/patterned-bg";
import Container from "@/components/ui/container";
import { Typography } from "@/components/ui/typography";
import { yourAccountYourRules } from "../_libs/constants";

const YourAccountYourRulesSection = () => {
  return (
    <PatternedBg>
      <Container className="py-15 md:py-20">
        <section className="max-w-4xl mx-auto">
          <Typography
            variant="p"
            className="font-medium text-primary text-center"
          >
            Your Account. Your Rules.
          </Typography>

          <Typography variant="h2" className="text-center mt-5">
            Take Control of Your Digital Space.
          </Typography>
          <Typography variant="p" className="text-center mt-2">
            Your social experience should reflect your preferences. Manage your
            account, choose how people interact with you, and decide what you
            share with the world.
          </Typography>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-10">
          {yourAccountYourRules.map((data) => (
            <div
              key={data.title}
              style={{
                background: data.bgColor,
              }}
              className="p-4 rounded-xl flex items-center  gap-5 h-[120px]"
            >
              <data.icon size={24} />

              <section className="flex-1">
                <Typography variant="h4" className="text-base lg:text-base">
                  {data.title}
                </Typography>
                <Typography variant="p">{data.description}</Typography>
              </section>
            </div>
          ))}
        </section>

        <Typography variant="p" className="font-medium mt-10 text-center">
          Manage Account Settings
        </Typography>
      </Container>
    </PatternedBg>
  );
};

export default YourAccountYourRulesSection;
