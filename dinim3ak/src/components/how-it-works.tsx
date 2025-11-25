const steps = [
  {
    title: "Demandez",
    description:
      "Indiquez votre point de départ, votre destination et vos contraintes (budget, bagages, sièges enfant, etc.).",
    step: "01",
  },
  {
    title: "Négociez",
    description:
      "Recevez plusieurs propositions et discutez du tarif avec le chauffeur choisi via le chat sécurisé Dinim3ak.",
    step: "02",
  },
  {
    title: "Voyagez",
    description:
      "Profitez d’un trajet serein et suivez votre chauffeur en temps réel. Payez comme vous préférez à l’arrivée.",
    step: "03",
  },
];

export function HowItWorks() {
  return (
    <section className="bg-slate-50 py-24" id="fonctionnement">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            Trois étapes pour un trajet sur-mesure
          </h2>
          <p className="mt-4 text-base text-slate-600">
            Dinim3ak vous offre un accompagnement fluide et humain avant,
            pendant et après vos déplacements.
          </p>
        </div>
        <div className="mt-16 grid gap-8 sm:grid-cols-3">
          {steps.map((step) => (
            <article
              key={step.step}
              className="relative rounded-3xl border border-slate-200 bg-white p-8 shadow-sm shadow-slate-900/5"
            >
              <span className="absolute -top-6 left-6 rounded-full bg-emerald-500 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-white shadow-lg shadow-emerald-500/30">
                {step.step}
              </span>
              <h3 className="text-lg font-semibold text-slate-900">
                {step.title}
              </h3>
              <p className="mt-3 text-sm text-slate-600">{step.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
