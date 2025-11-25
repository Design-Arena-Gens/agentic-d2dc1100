const features = [
  {
    title: "Prix négociés en direct",
    description:
      "Proposez votre tarif ou acceptez celui du chauffeur avant de monter à bord. Transparence totale, sans mauvaise surprise à l’arrivée.",
    icon: "💬",
  },
  {
    title: "Paiement flexible",
    description:
      "Réglez en espèces, par carte CIB/Edahabia ou via porte-monnaie numérique. Dinim3ak s’adapte à votre quotidien.",
    icon: "💳",
  },
  {
    title: "Service communautaire",
    description:
      "Favorisez les chauffeurs les mieux notés, créez une communauté de confiance et soutenez l’économie locale.",
    icon: "🤝",
  },
  {
    title: "Support en temps réel",
    description:
      "Assistance client 24/7 basée en Algérie pour vous répondre rapidement, quelle que soit la situation.",
    icon: "🛟",
  },
];

export function FeatureHighlights() {
  return (
    <section className="bg-slate-900 py-20" id="trajets">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-3xl font-semibold text-white sm:text-4xl">
              Une plateforme moderne conçue pour vos déplacements
            </h2>
            <p className="mt-4 max-w-2xl text-base text-slate-300">
              Née à Alger, Dinim3ak combine la simplicité d’une application
              mobile et la flexibilité d’un service humain. Notre technologie
              vous accompagne dans toutes les wilayas majeures.
            </p>
          </div>
          <a
            href="#estimateur"
            className="inline-flex items-center gap-2 rounded-full bg-white/10 px-5 py-2 text-sm font-semibold text-slate-100 ring-1 ring-white/20 transition hover:bg-white/20"
          >
            Calculer un trajet
            <span aria-hidden>→</span>
          </a>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <article
              key={feature.title}
              className="group flex h-full flex-col justify-between rounded-3xl border border-white/10 bg-white/5 p-6 text-left transition-transform duration-200 hover:-translate-y-1 hover:border-emerald-400/50 hover:bg-emerald-400/10"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-xl">
                <span aria-hidden>{feature.icon}</span>
              </div>
              <div className="mt-6 space-y-3">
                <h3 className="text-lg font-semibold text-white">
                  {feature.title}
                </h3>
                <p className="text-sm text-slate-300">{feature.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
