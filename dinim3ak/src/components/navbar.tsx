const navLinks = [
  { label: "Trajets", href: "#trajets" },
  { label: "Chauffeurs", href: "#chauffeurs" },
  { label: "Sécurité", href: "#securite" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a
          href="#"
          className="rounded-full bg-gradient-to-r from-emerald-500 via-teal-500 to-sky-500 px-4 py-2 text-sm font-semibold uppercase text-white shadow-lg shadow-emerald-500/30"
        >
          Dinim3ak
        </a>
        <div className="hidden gap-8 text-sm font-medium text-slate-700 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-emerald-600"
            >
              {link.label}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <a
            href="#download"
            className="hidden rounded-full border border-emerald-500 px-4 py-2 text-sm font-semibold text-emerald-600 transition-colors hover:bg-emerald-50 md:inline-flex"
          >
            Télécharger
          </a>
          <a
            href="#trajets"
            className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-slate-900/20 transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-xl"
          >
            Réserver
          </a>
        </div>
      </nav>
    </header>
  );
}
