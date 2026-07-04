"use client";

import { useState } from "react";
import Image from "next/image";
import { gallery } from "@/data/gallery";
import RevealSection from "./RevealSection";

export default function Gallery() {
  const [active, setActive] = useState(null);

  return (
    <section id="gallery" className="bg-ivory">
      <div className="mx-auto max-w-5xl px-6 py-20">
        <RevealSection className="text-center max-w-xl mx-auto mb-14">
          <h2 className="font-heading text-3xl sm:text-4xl text-foreground mb-4">
            A Few From the Table
          </h2>
          <p className="text-foreground/70 font-light">
            Little glimpses of what&apos;s left my hands recently.
          </p>
        </RevealSection>

        <div className="columns-2 sm:columns-3 gap-6 [&>*]:mb-6">
          {gallery.map((item, i) => (
            <RevealSection
              key={item.image}
              delay={(i % 3) * 100}
              className="break-inside-avoid"
            >
              <button
                type="button"
                onClick={() => setActive(item)}
                className="block w-full text-left group cursor-pointer"
              >
                <div className="overflow-hidden rounded-2xl">
                  <Image
                    src={item.image}
                    alt={item.caption}
                    width={item.width}
                    height={item.height}
                    className="w-full h-auto transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <p className="mt-2 text-sm text-foreground/60 italic">
                  {item.caption}
                </p>
              </button>
            </RevealSection>
          ))}
        </div>
      </div>

      {active && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/70 px-6 py-10"
          onClick={() => setActive(null)}
        >
          <div className="max-w-lg w-full" onClick={(e) => e.stopPropagation()}>
            <div className="overflow-hidden rounded-2xl bg-ivory">
              <Image
                src={active.image}
                alt={active.caption}
                width={active.width}
                height={active.height}
                className="w-full h-auto"
              />
            </div>
            <p className="mt-3 text-center text-ivory italic">
              {active.caption}
            </p>
            <button
              type="button"
              onClick={() => setActive(null)}
              className="mt-4 mx-auto block text-sm text-ivory/80 hover:text-ivory cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
