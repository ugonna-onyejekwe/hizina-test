import PatternedBg from "@/components/custom/patterned-bg";
import Container from "@/components/ui/container";
import { Typography } from "@/components/ui/typography";
import { shopAndTransact } from "../_libs/constants";

const ShopAndTransactSecurelySection = () => {
  return (
    <PatternedBg>
      <Container className="py-15 md:py-20">
        <section className="max-w-4xl mx-auto">
          <Typography
            variant="p"
            className="font-medium text-primary text-center"
          >
            Shop And Transact Securely
          </Typography>

          <Typography variant="h2" className="text-center mt-5">
            Your Transactions Deserve Extra Care.
          </Typography>
          <Typography variant="p" className="text-center mt-2">
            From discovering new products to managing your digital wallet, we
            prioritize safeguards designed to make your shopping and transaction
            experience more secure.
          </Typography>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-10">
          {shopAndTransact.map((data) => (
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
      </Container>
    </PatternedBg>
  );
};

export default ShopAndTransactSecurelySection;
