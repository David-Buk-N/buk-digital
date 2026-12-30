import Link from "next/link";
import { ArrowRight, CalendarCheck, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";

export function CtaBand() {
  return (
    <section className="scroll-reveal wrap py-20 sm:py-28">
      <div className="grid lg:grid-cols-[minmax(0,1.35fr)_minmax(20rem,0.9fr)]">
        <div className="dark flex flex-col justify-center py-14 sm:py-16 lg:py-20">
          <div className="wrap">
            <p className="eyebrow text-highlight">Start a conversation</p>
            <h2 className="mt-4 max-w-[24ch] font-serif text-3xl font-semibold leading-tight tracking-tight text-balance sm:text-4xl lg:text-5xl">
              Ready to build something that grows your business?
            </h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">
              Book a free consultation and we&apos;ll help you find the right
              solution — no jargon, no pressure, no obligation.
            </p>
          </div>
        </div>

        <div className="marigold flex flex-col justify-center py-12 sm:py-14 lg:py-16">
          <div className="wrap">
            <p className="eyebrow">
              Free {siteConfig.consultation.minutes}-minute discovery call
            </p>
            <p className="mt-3 text-lg leading-relaxed">
              Get a clear recommendation and transparent scope.
            </p>
            <div className="mt-6 grid gap-3">
              <Button size="lg" className="w-full" asChild>
                <Link href="/book">
                  <CalendarCheck className="size-4" aria-hidden="true" />
                  Book a Free Consultation
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="w-full border-foreground/35 bg-white text-foreground hover:bg-white/90"
                asChild
              >
                <Link href="/contact">
                  <Phone className="size-4" aria-hidden="true" />
                  Call or WhatsApp {siteConfig.phone}
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** The services page's closing band. */
export function ServicesCta() {
  return (
    <section className="scroll-reveal marigold py-20 sm:py-28">
      <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:items-end lg:gap-24">
        <h2 className="display-xl">
          Let&apos;s build something that{" "}
          <span className="underline decoration-[0.08em] underline-offset-[0.12em]">
            works
          </span>
          .
        </h2>
        <div>
          <p className="text-lg leading-relaxed text-muted-foreground">
            Not sure which service you need? Tell us what you&apos;re trying to
            achieve and we&apos;ll help you find the right solution.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Button size="lg" asChild>
              <Link href="/book">
                Book a Free Consultation
                <CalendarCheck className="size-4" aria-hidden="true" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="bg-transparent hover:bg-foreground/10" asChild>
              <Link href="/contact">
                Talk to Our Team <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
