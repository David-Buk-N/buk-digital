import Image from "next/image";

export default function Loading() {
  return (
    <div
      role="status"
      aria-label="Loading Buk Digital"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-background"
    >
      <Image
        src="/buk-digital-logo.png"
        alt=""
        width={768}
        height={768}
        className="size-24 animate-pulse motion-reduce:animate-none"
        aria-hidden="true"
      />
      <span className="sr-only">Loading Buk Digital...</span>
    </div>
  );
}
