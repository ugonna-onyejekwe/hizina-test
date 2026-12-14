import * as React from "react";
import { cn } from "@/lib/utils";

type TypographyVariant = "h1" | "h2" | "h3" | "h4" | "p" | "li";

interface TypographyProps extends React.HTMLAttributes<HTMLElement> {
  variant: TypographyVariant;
  children: React.ReactNode;
}

const styles: Record<TypographyVariant, string> = {
  h1: "text-4xl lg:text-5xl font-bold leading-tight tracking-tight font-helvetica",
  h2: "text-2xl lg:text-4xl font-bold leading-tight tracking-tight font-helvetica",
  h3: "text-xl lg:text-2xl font-semibold leading-snug tracking-tight font-helvetica",
  h4: "text-base lg:text-lg font-semibold leading-snug font-helvetica",
  p: "text-sm lg:text-base  leading-relaxed text-muted-foreground text-gray-300",
  li: "text-sm lg:text-base  leading-relaxed text-muted-foreground text-gray-300",
};

export function Typography({
  variant = "p",
  className,
  children,
  ...props
}: TypographyProps) {
  const Component = variant;

  return (
    <Component className={cn(styles[variant], className)} {...props}>
      {children}
    </Component>
  );
}
