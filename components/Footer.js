export default function Footer() {
  return (
    <footer className="bg-ivory-dark">
      <div className="mx-auto max-w-5xl px-6 py-12 text-center">
        <p className="font-heading italic text-2xl text-rose-dark mb-2">
          Thank you for stopping by 🧶
        </p>
        <p className="text-sm text-foreground/60 font-light mb-6">
          Made slowly, one stitch at a time, from a little home in Delhi.
        </p>
        <div className="flex justify-center gap-6 text-sm text-foreground/60 font-light">
          <a href="#top" className="hover:text-rose-dark transition-colors">
            Back to top
          </a>
          <a
            href="#neerus-note"
            className="hover:text-rose-dark transition-colors"
          >
            Neeru&apos;s Note
          </a>
          <a
            href="#how-to-get-one"
            className="hover:text-rose-dark transition-colors"
          >
            Say Hello
          </a>
        </div>
      </div>
    </footer>
  );
}
