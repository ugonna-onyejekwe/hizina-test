"use client";

import Container from "@/components/ui/container";
import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { footerNav } from "./_libs/constants";
import { Typography } from "@/components/ui/typography";
import FooterBg from "./_components/footer-bg";

const Footer = () => {
  const pathname = usePathname();

  return (
    <FooterBg className="md:pt-15 md:pb-20 pt-15 pb-10">
      <Container className="flex  max-md:flex-col md:justify-between gap-4">
        <section className="flex items-center gap-2">
          <Link href="/">
            <Image src="/t-logo.png" alt="Hizina logo" height={48} width={48} />
          </Link>

          <Typography variant="p" className="text-nowrap">
            © Hizina 2025
          </Typography>
        </section>

        <section className="flex flex-wrap items-center gap-x-4 gap-y-2">
          {footerNav.map((nav) => (
            <Link
              href={nav.path}
              key={nav.name}
              className={cn(
                "cursor-pointer text-sm text-muted-foreground transition-all hover:text-primary",
                pathname === nav.path && "text-primary",
              )}
            >
              {nav.name}
            </Link>
          ))}
        </section>
      </Container>
    </FooterBg>
  );
};

export default Footer;
