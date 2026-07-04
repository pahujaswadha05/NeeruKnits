import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import NeerusNote from "@/components/NeerusNote";
import WhatIMake from "@/components/WhatIMake";
import Gallery from "@/components/Gallery";
import HowToGetOne from "@/components/HowToGetOne";
import Footer from "@/components/Footer";

export default function Page() {
  return (
    <>
      <Nav />
      <main className="flex-1">
        <Hero />
        <NeerusNote />
        <WhatIMake />
        <Gallery />
        <HowToGetOne />
      </main>
      <Footer />
    </>
  );
}
