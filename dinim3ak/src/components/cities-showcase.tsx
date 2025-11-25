const cities = [
  {
    name: "Alger",
    description: "Couverture complète de la capitale et des communes limitrophes.",
    badge: "Disponible 24/7",
  },
  {
    name: "Oran",
    description: "Courses fiables du centre-ville à la corniche et aux quartiers d'affaires.",
    badge: "Premium Plus",
  },
  {
    name: "Constantine",
    description: "Trajets adaptés aux reliefs et passerelles suspendues de la ville.",
    badge: "Nouveau",
  },
  {
    name: "Annaba",
    description: "Accès rapide au port, à l'université Badji Mokhtar et à la corniche.",
    badge: "Ouvert",
  },
  {
    name: "Sétif",
    description: "Dessertes inter-wilayas et navettes vers l'aéroport 8 Mai 1945.",
    badge: "Bêta",
  },
  {
    name: "Tizi Ouzou",
    description: "Chauffeurs locaux connaissant chaque village de la Kabylie.",
    badge: "Communauté",
  },
];

export function CitiesShowcase() {
  return (
    <section className="bg-white py-24" id="villes">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="text-3xl font-semibold text-slate-900 sm:text-4xl">
              Une présence forte dans les grandes wilayas
            </h2>
            <p className="mt-4 max-w-2xl text-base text-slate-600">
              Dinim3ak adapte ses services aux réalités de chaque ville,
              collaborant avec des chauffeurs locaux pour répondre aux besoins
              des habitants et des visiteurs.
            </p>
          </div>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-5 py-2 text-sm font-semibold text-slate-700 transition-colors hover:border-emerald-500 hover:text-emerald-600"
          >
            Ouvrir ma ville
            <span aria-hidden>→</span>
          </a>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {cities.map((city) => (
            <article
              key={city.name}
              className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-slate-50/60 p-6 shadow-sm shadow-slate-900/5 transition hover:-translate-y-1 hover:border-emerald-500/60 hover:bg-emerald-50/60"
            >
              <div className="space-y-3">
                <span className="inline-flex items-center rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-600">
                  {city.badge}
                </span>
                <h3 className="text-xl font-semibold text-slate-900">
                  {city.name}
                </h3>
                <p className="text-sm text-slate-600">{city.description}</p>
              </div>
              <button className="mt-6 inline-flex w-fit items-center gap-2 text-sm font-semibold text-emerald-600 transition hover:text-emerald-700">
                Voir les chauffeurs disponibles
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
