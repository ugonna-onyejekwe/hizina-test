import { cn } from "@/lib/utils";
import Image from "next/image";
import React, { ReactNode } from "react";

const PatternedBg = ({ children }: { children: ReactNode }) => {
  return (
    <section className="relative isolate">
      {/* Decorative background patterns */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        {/* Top Right Pattern */}
        <Image
          src="/assets/shared/bg-pattern-top-right.svg"
          alt=""
          aria-hidden="true"
          width={600}
          height={600}
          priority
          className="
            absolute
            -right-[5%]
            -top-[5%]
            h-auto
            w-[clamp(180px,28.8vw,468px)]
            max-w-none
            object-contain
          "
        />

        {/* Bottom Left Pattern */}
        <Image
          src="/assets/shared/bg-pattern-bottom-left.svg"
          alt=""
          aria-hidden="true"
          width={600}
          height={600}
          className="
            absolute
            -bottom-[5%]
            -left-[5%]
            h-auto
            w-[clamp(180px,28.8vw,468px)]
            max-w-none
            object-contain
          "
        />
      </div>

      {/* Foreground Content */}
      <div className={cn("relative z-10")}>{children}</div>
    </section>
  );
};

export default PatternedBg;

//  <section className="relative isolate overflow-hidden ">
//       {/* Background pattern layer */}
//       <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
//         <Image
//           src="/assets/shared/bg-pattern.svg"
//           alt=""
//           aria-hidden="true"
//           className="absolute left-1/2 top-0 h-auto w-full max-w-none -translate-x-1/2"
//           height={300}
//           width={300}
//         />
//       </div>

//       {/* Foreground content */}
//       <div className="relative z-10">{children}</div>
//     </section>
