export function AppDownload() {
  return (
    <section className="relative py-24" id="download">
      <div className="absolute inset-x-0 top-0 -z-10 h-2/3 bg-gradient-to-b from-slate-900 via-slate-900 to-transparent"></div>
      <div className="mx-auto flex max-w-6xl flex-col gap-12 rounded-[2.2rem] border border-white/10 bg-slate-900 px-10 py-16 text-white shadow-2xl shadow-emerald-500/10 md:flex-row md:items-center md:justify-between">
        <div className="space-y-6">
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-300">
            Disponible partout
          </span>
          <h2 className="text-3xl font-semibold sm:text-4xl">
            Embarquez Dinim3ak dans votre poche
          </h2>
          <p className="max-w-xl text-sm text-slate-200">
            Accédez à nos services sur Android et iOS avec une interface
            bilingue français / darija. Notifications anti-retard, chat intégré,
            estimation kilométrique et reçus fiscaux en un clic.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row">
            <a
              className="flex items-center justify-center gap-3 rounded-2xl bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-200"
              href="#"
            >
              Télécharger sur Android
            </a>
            <a
              className="flex items-center justify-center gap-3 rounded-2xl border border-white/30 px-6 py-3 text-sm font-semibold text-white transition hover:border-white hover:bg-white/10"
              href="#"
            >
              Apple iOS
            </a>
          </div>
        </div>
        <div className="space-y-4 text-sm text-emerald-100">
          <p>- Mode hors ligne pour accepter des courses en zone de faible réseau</p>
          <p>- Numéro d&apos;urgence accessible en un geste</p>
          <p>- Interface conçue avec des experts de la mobilité urbaine algérienne</p>
        </div>
      </div>
    </section>
  );
}
