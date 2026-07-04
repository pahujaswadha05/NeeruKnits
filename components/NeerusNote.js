import Image from "next/image";
import RevealSection from "./RevealSection";

export default function NeerusNote() {
  return (
    <section id="neerus-note" className="bg-ivory">
      <div className="mx-auto max-w-4xl px-6 py-20 grid sm:grid-cols-[auto_1fr] gap-10 items-start">
        <RevealSection className="mx-auto sm:mx-0">
          <div className="relative w-40 h-40 sm:w-48 sm:h-48 rounded-full overflow-hidden ring-4 ring-lavender-light shadow-sm">
            <Image
              src="/images/neeru-portrait.svg"
              alt="A little illustration of Neeru with her crochet hook"
              fill
              className="object-cover"
            />
          </div>
        </RevealSection>
        <RevealSection delay={150}>
          <h2 className="font-heading text-3xl text-rose-dark mb-6">
            A little note from me
          </h2>
          <div className="space-y-4 text-foreground/80 font-light leading-relaxed">
            <p>
              I spent 30 years teaching children and loving every moment of
              it. When I retired, I needed something to do with my hands —
              something that felt like making. A friend showed me how to
              crochet one rainy afternoon and I was completely hooked (pun
              intended!).
            </p>
            <p>
              What started as little flowers for my own hair turned into
              bouquets, bookmarks, gajra, little animals — and now my living
              room table is never without yarn. I make everything myself,
              slowly, with care. Every piece goes out with a little bit of my
              heart in it.
            </p>
          </div>
          <p className="font-heading italic text-xl text-rose-dark mt-6">
            — Neeru Maasi
          </p>
        </RevealSection>
      </div>
    </section>
  );
}
