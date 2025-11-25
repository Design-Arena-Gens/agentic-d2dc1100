const safeguards = [
  {
    title: "Profils vérifiés",
    description:
      "Contrôle d'antécédents, vérification des documents administratifs et inspection des véhicules tous les 6 mois.",
  },
  {
    title: "Trajets partagés",
    description:
      "Suivez votre trajet en temps réel, partagez-le avec vos proches et déclenchez une alerte en un clic si nécessaire.",
  },
  {
    title: "Assurance incluse",
    description:
      "Couverture assurance accident et responsabilité civile partenaire AXA Algérie pour chaque course acceptée via Dinim3ak.",
  },
  {
    title: "Support 24/7",
    description:
      "Équipe de médiation basée à Alger, disponible sur messagerie, appel ou directement depuis l'application.",
  },
];

export function SafetySection() {
  return (
    <section className="bg-slate-50 py-24" id="securite">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-semibold text-slate-900 sm:text-4xl">
              La sécurité avant tout, pour les passagers et les chauffeurs
            </h2>
            <p className="mt-4 text-base text-slate-600">
              Nous travaillons avec des associations locales pour renforcer la
              sécurité et l’inclusion. Chaque trajet est couvert et surveillé
              pour vous garantir un trajet serein, de l’appel à l’arrivée.
            </p>
          </div>
          <div className="rounded-3xl border border-emerald-200 bg-emerald-50 px-6 py-5 text-sm font-semibold text-emerald-700 shadow-inner shadow-emerald-200/30">
            <p>
              +45&nbsp;000 trajets sécurisés chaque semaine · 98% de retours
              positifs après intervention de notre équipe
            </p>
          </div>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {safeguards.map((item) => (
            <article
              key={item.title}
              className="rounded-3xl border border-white bg-white p-6 shadow-lg shadow-slate-900/5 transition hover:-translate-y-1 hover:border-emerald-500/50"
            >
              <h3 className="text-lg font-semibold text-slate-900">
                {item.title}
              </h3>
              <p className="mt-3 text-sm text-slate-600">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
