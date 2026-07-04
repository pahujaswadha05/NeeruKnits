import Image from "next/image";
import RevealSection from "./RevealSection";

export default function Hero() {
  return (
    <section id="top" className="bg-gradient-to-b from-ivory to-peach-light/40">
      <div className="mx-auto max-w-5xl px-6 py-20 sm:py-28 grid sm:grid-cols-2 gap-12 items-center">
        <RevealSection>
          <p className="text-sage-dark tracking-wide uppercase text-xs mb-4">
            A little home-grown crochet corner
          </p>
          <h1 className="font-heading text-4xl sm:text-5xl leading-tight text-foreground mb-6">
            Made slowly.
            <br /> Made with love.
          </h1>
          <p className="text-foreground/80 font-light mb-8 max-w-sm">
            From my home, to yours — flowers, gajra, little creatures and
            bouquets, each one crocheted by hand, just for you.
          </p>
          <a
            href="#what-i-make"
            className="inline-block rounded-full border border-rose-dark/40 px-6 py-3 text-sm text-rose-dark hover:bg-rose-light/40 transition-colors"
          >
            See what I&apos;ve made
          </a>
        </RevealSection>
        <RevealSection delay={150}>
          <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-sm">
            <Image
              src="/images/hero.svg"
              alt="A basket of yarn balls and a crochet hook, waiting to become something new"
              fill
              className="object-cover"
              priority
            />
          </div>
        </RevealSection>
      </div>
    </section>
  );
}
