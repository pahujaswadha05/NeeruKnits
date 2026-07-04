import { whatsappLink } from "@/lib/site";
import RevealSection from "./RevealSection";

const steps = [
  {
    title: "See something you like",
    description:
      "Browse through the flowers, gajra, little creatures or bouquets above.",
  },
  {
    title: "Send Neeru a message",
    description:
      "Just say hello on WhatsApp and let her know what caught your eye.",
  },
  {
    title: "It'll be made just for you",
    description: "Neeru will pick up her hook and get started, just for you.",
  },
];

export default function HowToGetOne() {
  return (
    <section id="how-to-get-one" className="bg-peach-light/30">
      <div className="mx-auto max-w-4xl px-6 py-20 text-center">
        <RevealSection>
          <h2 className="font-heading text-3xl sm:text-4xl text-foreground mb-4">
            How to Get One
          </h2>
          <p className="text-foreground/70 font-light mb-14 max-w-md mx-auto">
            There&apos;s no order form here — just a friendly little
            back-and-forth.
          </p>
        </RevealSection>

        <div className="grid sm:grid-cols-3 gap-10 mb-14 text-left sm:text-center">
          {steps.map((step, i) => (
            <RevealSection key={step.title} delay={i * 120}>
              <div className="w-10 h-10 rounded-full bg-rose-light text-rose-dark font-heading flex items-center justify-center mx-auto mb-4">
                {i + 1}
              </div>
              <h3 className="font-heading text-lg text-foreground mb-2">
                {step.title}
              </h3>
              <p className="text-sm text-foreground/70 font-light">
                {step.description}
              </p>
            </RevealSection>
          ))}
        </div>

        <RevealSection>
          <a
            href={whatsappLink("Hi Neeru! I'd love to say hello.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block rounded-full bg-sage px-8 py-3 text-ivory hover:bg-sage-dark transition-colors"
          >
            Say hello on WhatsApp 🌸
          </a>
          <p className="mt-4 text-sm text-foreground/60 italic">
            No pressure, no hurry. Just a friendly chat.
          </p>
        </RevealSection>
      </div>
    </section>
  );
}
