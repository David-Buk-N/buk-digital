import Image from "next/image";
import { cn } from "@/lib/utils";

/** The Buk Digital badge used beside the wordmark. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <Image
      src="/buk-digital-logo.png"
      alt=""
      width={768}
      height={768}
      className={cn("size-7 shrink-0", className)}
      aria-hidden="true"
    />
  );
}
