const links = [
  { href: "#neerus-note", label: "Neeru's Note" },
  { href: "#what-i-make", label: "What I Make" },
  { href: "#gallery", label: "Gallery" },
  { href: "#how-to-get-one", label: "Say Hello" },
];

export default function Nav() {
  return (
    <header className="sticky top-0 z-40 bg-ivory/90 backdrop-blur-sm border-b border-rose-light">
      <nav className="mx-auto max-w-5xl px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
        <a href="#top" className="font-heading italic text-2xl text-rose-dark">
          Neeru Knits
        </a>
        <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-1 text-sm text-foreground/80 font-light">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="hover:text-rose-dark transition-colors"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
