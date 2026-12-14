import { cn } from "@/lib/utils";
import Image from "next/image";
import React, { ReactNode } from "react";

const LoopedPatternBg = ({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) => {
  return (
    <section className={cn("relative isolate overflow-hidden", className)}>
      {/* Decorative background pattern */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-full overflow-hidden">
        <Image
          src="/assets/shared/looped-pattern-wide.svg"
          alt=""
          aria-hidden="true"
          width={2048}
          height={426}
          priority
          className="
            absolute bottom-0 md:-bottom-[5%]   left-0 right-0
            h-auto w-full max-w-none
            object-bottom
            select-none
          "
        />
      </div>

      {/* Footer content */}
      <div className="relative z-10">{children}</div>
    </section>
  );
};

export default LoopedPatternBg;
