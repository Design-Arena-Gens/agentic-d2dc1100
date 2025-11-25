const questions = [
  {
    question: "Comment sont sélectionnés les chauffeurs Dinim3ak ?",
    answer:
      "Nous vérifions chaque dossier : casier judiciaire, permis de conduire, carte grise et assurance. Un entretien individuel permet de valider la connaissance de la ville et la qualité de service.",
  },
  {
    question: "Puis-je réserver un trajet à l'avance ?",
    answer:
      "Oui, jusqu'à 30 jours à l'avance. Les chauffeurs reçoivent une notification pour accepter votre demande. Vous pouvez ajuster le tarif proposé selon vos critères.",
  },
  {
    question: "Quels moyens de paiement sont acceptés ?",
    answer:
      "Vous pouvez payer en espèces, par carte CIB/Edahabia, par porte-monnaie numérique Dinim3ak ou via virement bancaire pour les comptes professionnels.",
  },
  {
    question: "Existe-t-il un support pour les entreprises ?",
    answer:
      "Nous proposons des comptes corporate avec reporting détaillé, facturation mensuelle et gestion multi-collaborateurs. Contactez-nous pour une démonstration sur mesure.",
  },
];

export function FAQ() {
  return (
    <section className="bg-slate-50 py-24" id="faq">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-[1.2fr,0.8fr]">
        <div>
          <h2 className="text-3xl font-semibold text-slate-900 sm:text-4xl">
            Questions fréquentes
          </h2>
          <p className="mt-4 text-base text-slate-600">
            Vos retours nous aident à améliorer Dinim3ak chaque jour. Voici les
            réponses aux questions les plus courantes sur notre service VTC.
          </p>
          <dl className="mt-10 space-y-6">
            {questions.map((item) => (
              <div
                key={item.question}
                className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-900/5"
              >
                <dt className="text-lg font-semibold text-slate-900">
                  {item.question}
                </dt>
                <dd className="mt-3 text-sm text-slate-600">{item.answer}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div
          id="contact"
          className="rounded-3xl border border-slate-200 bg-white p-8 shadow-lg shadow-slate-900/5"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-500">
            Nous contacter
          </span>
          <h3 className="mt-4 text-2xl font-semibold text-slate-900">
            Besoin d&apos;accompagnement ?
          </h3>
          <p className="mt-2 text-sm text-slate-600">
            Notre équipe commerciale et support vous répond sous 24h ouvrées.
            Remplissez ce formulaire et nous revenons vers vous rapidement.
          </p>
          <form className="mt-8 space-y-5">
            <label className="flex flex-col text-sm font-medium text-slate-700">
              Nom complet
              <input
                type="text"
                required
                className="mt-2 rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-900 shadow-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200"
                placeholder="Farah Benkacem"
              />
            </label>
            <label className="flex flex-col text-sm font-medium text-slate-700">
              Adresse e-mail
              <input
                type="email"
                required
                className="mt-2 rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-900 shadow-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200"
                placeholder="vous@example.com"
              />
            </label>
            <label className="flex flex-col text-sm font-medium text-slate-700">
              Je suis
              <select
                className="mt-2 rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-900 shadow-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200"
              >
                <option>Client particulier</option>
                <option>Entreprise</option>
                <option>Chauffeur</option>
                <option>Institution</option>
              </select>
            </label>
            <label className="flex flex-col text-sm font-medium text-slate-700">
              Message
              <textarea
                rows={4}
                className="mt-2 rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-900 shadow-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200"
                placeholder="Expliquez-nous votre besoin..."
              ></textarea>
            </label>
            <button className="w-full rounded-full bg-emerald-500 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-500/25 transition hover:bg-emerald-600">
              Envoyer ma demande
            </button>
            <p className="text-xs text-slate-500">
              En soumettant ce formulaire, vous acceptez notre politique de
              confidentialité et les conditions de Dinim3ak.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
