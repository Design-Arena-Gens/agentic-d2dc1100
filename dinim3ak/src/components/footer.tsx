export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="text-lg font-semibold text-slate-900">Dinim3ak</div>
          <p className="mt-1 text-xs text-slate-500">
            © {new Date().getFullYear()} Dinim3ak Technologies. Tous droits réservés.
          </p>
        </div>
        <div className="flex flex-wrap gap-5 text-sm text-slate-600">
          <a href="#fonctionnement" className="hover:text-emerald-600">
            Fonctionnement
          </a>
          <a href="#chauffeurs" className="hover:text-emerald-600">
            Espace chauffeur
          </a>
          <a href="#securite" className="hover:text-emerald-600">
            Sécurité
          </a>
          <a href="#faq" className="hover:text-emerald-600">
            Support
          </a>
        </div>
      </div>
    </footer>
  );
}
