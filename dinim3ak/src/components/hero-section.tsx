import Image from "next/image";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden pb-24 pt-20" id="home">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[520px] bg-gradient-to-b from-emerald-200/50 via-white to-white"></div>
      <div className="mx-auto grid max-w-6xl items-center gap-16 px-6 lg:grid-cols-[1.1fr,0.9fr]">
        <div className="space-y-10">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-emerald-600 shadow ring-1 ring-emerald-500/20">
            Nouveau en Algérie
          </div>
          <h1 className="text-balance text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            Dinim3ak, votre VTC collaboratif pensé pour les villes algériennes.
          </h1>
          <p className="max-w-xl text-lg leading-relaxed text-slate-600">
            Négociez vos trajets en toute transparence, choisissez vos chauffeurs
            préférés et profitez d’une expérience sécurisée adaptée à Alger,
            Oran, Constantine et partout où vous en avez besoin.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row">
            <a
              href="#trajets"
              className="inline-flex items-center justify-center rounded-full bg-emerald-500 px-8 py-3 text-sm font-semibold tracking-wide text-white shadow-lg shadow-emerald-500/30 transition-transform duration-150 hover:-translate-y-0.5 hover:bg-emerald-600"
            >
              Planifier un trajet
            </a>
            <a
              href="#chauffeurs"
              className="inline-flex items-center justify-center rounded-full border border-slate-300 px-8 py-3 text-sm font-semibold tracking-wide text-slate-700 transition-colors hover:border-slate-400 hover:text-slate-900"
            >
              Devenir chauffeur
            </a>
          </div>
          <dl className="grid grid-cols-2 gap-8 pt-6 sm:grid-cols-4">
            <div>
              <dt className="text-xs uppercase tracking-wider text-slate-500">
                Conducteurs vérifiés
              </dt>
              <dd className="mt-2 text-2xl font-semibold text-slate-900">
                8&nbsp;500+
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wider text-slate-500">
                Trajets par jour
              </dt>
              <dd className="mt-2 text-2xl font-semibold text-slate-900">
                32&nbsp;000
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wider text-slate-500">
                Taux de satisfaction
              </dt>
              <dd className="mt-2 text-2xl font-semibold text-slate-900">
                97%
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wider text-slate-500">
                Service client 24/7
              </dt>
              <dd className="mt-2 text-2xl font-semibold text-slate-900">
                <span aria-hidden>✔︎</span>
              </dd>
            </div>
          </dl>
        </div>
        <div className="relative">
          <div className="absolute -inset-x-10 -top-10 -z-10 h-72 rounded-full bg-emerald-400/20 blur-3xl"></div>
          <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-emerald-500/20">
            <Image
              src="/images/hero-map.svg"
              alt="Carte d'Alger illustrant une course Dinim3ak"
              width={720}
              height={680}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent p-8 text-white">
              <p className="text-sm uppercase tracking-[0.3em] text-emerald-200">
                Trajet négocié
              </p>
              <p className="mt-2 text-lg font-semibold">
                Alger Centre &rarr; Bab Ezzouar
              </p>
              <p className="text-sm text-white/70">
                Prix convenu 1 200 DZD · Chauffeur Samir · 13 min
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
