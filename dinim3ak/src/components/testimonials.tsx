const testimonials = [
  {
    name: "Salima, entrepreneure à Alger",
    quote:
      "Je peux planifier mes rendez-vous clients et négocier rapidement le tarif avec des chauffeurs fiables. Dinim3ak est devenu mon allié du quotidien.",
    rating: 5,
  },
  {
    name: "Amine, chauffeur partenaire à Oran",
    quote:
      "Les commissions sont claires et l’équipe répond tout de suite quand j’ai une question. Je gère mon activité comme je veux.",
    rating: 5,
  },
  {
    name: "Yasmine, étudiante à Constantine",
    quote:
      "J’apprécie la fonction de suivi en direct pour rassurer mes parents. Les prix sont ajustés et les chauffeurs très professionnels.",
    rating: 4,
  },
];

export function Testimonials() {
  return (
    <section className="bg-white py-24" id="temoignages">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-semibold text-slate-900 sm:text-4xl">
            Ils roulent déjà avec Dinim3ak
          </h2>
          <p className="mt-4 text-base text-slate-600">
            Une communauté de milliers de passagers et de chauffeurs qui
            s’entraident pour créer des trajets sereins et responsables.
          </p>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {testimonials.map((item) => (
            <figure
              key={item.name}
              className="flex h-full flex-col justify-between rounded-3xl border border-slate-200 bg-slate-50/60 p-6 shadow-sm shadow-slate-900/5"
            >
              <blockquote className="text-sm text-slate-700">
                “{item.quote}”
              </blockquote>
              <figcaption className="mt-6">
                <div className="text-sm font-semibold text-slate-900">
                  {item.name}
                </div>
                <div className="mt-1 text-xs text-emerald-600">
                  {"★".repeat(item.rating)}
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
