import { categories } from "@/data/categories";
import ProductCard from "./ProductCard";
import RevealSection from "./RevealSection";

export default function WhatIMake() {
  return (
    <section id="what-i-make" className="bg-sage-light/30">
      <div className="mx-auto max-w-5xl px-6 py-20">
        <RevealSection className="text-center max-w-xl mx-auto mb-14">
          <h2 className="font-heading text-3xl sm:text-4xl text-foreground mb-4">
            What I Make
          </h2>
          <p className="text-foreground/70 font-light">
            A little bit of everything, made with the same care each time.
          </p>
        </RevealSection>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category, i) => (
            <RevealSection key={category.slug} delay={(i % 3) * 100}>
              <ProductCard {...category} />
            </RevealSection>
          ))}
        </div>
      </div>
    </section>
  );
}
