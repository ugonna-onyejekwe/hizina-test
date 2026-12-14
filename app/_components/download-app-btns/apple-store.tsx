import { APP_STORE_URLS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import Image from "next/image";

const AppleStore = ({ className }: { className?: string }) => {
  return (
    <a href={APP_STORE_URLS.apple} target="_blank">
      <Image
        src="/assets/hero/apple-store-btn.png"
        alt="Apple store download"
        className={cn("w-[150px] h-10", className)}
        width={150}
        height={150}
      />
    </a>
  );
};

export default AppleStore;
