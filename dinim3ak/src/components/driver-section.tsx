const perks = [
  {
    title: "Commissions réduites",
    description:
      "Seulement 12% de commission fixe, sans surprise ni frais cachés. Bonus hebdomadaires pour les chauffeurs les mieux notés.",
  },
  {
    title: "Paiement instantané",
    description:
      "Recevez vos gains sur votre compte CIB/Edahabia ou en cash-out via BaridiMob le jour même.",
  },
  {
    title: "Assistance locale",
    description:
      "Formations, support technique et assistance juridique fournis par notre équipe basée à Alger.",
  },
];

export function DriverSection() {
  return (
    <section className="relative overflow-hidden bg-slate-900 py-24" id="chauffeurs">
      <div className="absolute right-0 top-0 h-full w-1/2 bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.25),rgba(15,23,42,0))]"></div>
      <div className="mx-auto grid max-w-6xl gap-14 px-6 lg:grid-cols-[0.9fr,1.1fr]">
        <div className="relative z-10 space-y-6 text-white">
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-300">
            Pour les chauffeurs
          </span>
          <h2 className="text-3xl font-semibold sm:text-4xl">
            Rejoignez Dinim3ak et développez votre activité en toute liberté
          </h2>
          <p className="text-base text-slate-200">
            Nous sélectionnons des chauffeurs professionnels, assurés et
            respectueux. Dinim3ak vous met en relation directe avec vos clients
            pour construire votre réputation sur le long terme.
          </p>
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 text-sm text-slate-200">
            <p>
              › Contrat simplifié, accessible en 48h <br />
              › Application partenaire disponible sur Android et iOS <br />›
              Gestion de vos disponibilités et de votre flotte
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-200"
            >
              Devenir chauffeur partenaire
            </a>
            <a
              href="#faq"
              className="inline-flex items-center justify-center rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white transition hover:border-white hover:bg-white/10"
            >
              Guide des partenaires
            </a>
          </div>
        </div>
        <div className="relative z-10 grid gap-6 md:grid-cols-2">
          {perks.map((perk) => (
            <article
              key={perk.title}
              className="flex flex-col justify-between rounded-3xl border border-white/10 bg-white/10 p-6 text-white shadow-lg shadow-emerald-500/10 backdrop-blur"
            >
              <div>
                <h3 className="text-lg font-semibold">{perk.title}</h3>
                <p className="mt-3 text-sm text-slate-200">
                  {perk.description}
                </p>
              </div>
              <button className="mt-5 inline-flex w-fit items-center gap-2 text-sm font-semibold text-emerald-200 transition hover:text-white">
                En savoir plus
              </button>
            </article>
          ))}
          <div className="rounded-3xl border border-white/10 bg-emerald-500/20 p-6 text-white shadow-inner shadow-emerald-500/20 md:col-span-2">
            <h3 className="text-lg font-semibold">Programme Ambassadeur</h3>
            <p className="mt-3 text-sm text-emerald-50">
              Parrainez vos collègues chauffeurs et recevez 18 000 DZD pour
              chaque inscription validée après 30 trajets.
            </p>
            <div className="mt-4 flex gap-3 text-xs uppercase tracking-widest text-emerald-100">
              <span>Formation continue</span>
              <span>Évaluations transparentes</span>
              <span>Prime excellence</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
