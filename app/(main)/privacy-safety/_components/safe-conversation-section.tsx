import PatternedBg from "@/components/custom/patterned-bg";
import Container from "@/components/ui/container";
import { Typography } from "@/components/ui/typography";
import Image from "next/image";
import { safeConversations } from "../_libs/constants";

const SafeConversationsSection = () => {
  return (
    <PatternedBg>
      <Container className="py-15 md:py-20">
        <section className=" flex items-center max-md:flex-col-reverse max-md:gap-5">
          <section className="flex-1">
            <Typography variant="p" className="font-medium text-primary">
              Safe Conversations
            </Typography>

            <Typography variant="h2" className=" mt-5">
              Good Conversations Start With Respect.
            </Typography>
            <Typography variant="p" className=" mt-2">
              {`Whether you're chatting privately, joining trending discussions, or connecting through calls, we want every interaction to be respectful, comfortable, and safe.`}
            </Typography>
          </section>

          <section className="flex-1 flex md:justify-end">
            <Image
              src={"/assets/privacy-safety/safe-conversation.png"}
              alt="safe conversation"
              width={500}
              height={400}
              className="max-md:w-full max-md:h-fit"
            />
          </section>
        </section>

        <section className="flex items-center justify-between gap-4 overflow-x-scroll hide-scrollbar mt-5 md:mt-10">
          {safeConversations.map((data) => (
            <div
              key={data.title}
              className="flex items-center gap-2 text-nowrap"
            >
              <span>{<data.icon size={16} />}</span>
              <Typography variant="p" className="flex-1">
                {data.title}
              </Typography>{" "}
            </div>
          ))}
        </section>
      </Container>
    </PatternedBg>
  );
};

export default SafeConversationsSection;
