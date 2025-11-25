"use client";

import { useMemo, useState } from "react";

type RideCategory = "eco" | "plus" | "familial";
type TrafficLevel = "normal" | "rush" | "nuit";

const cityMultipliers: Record<string, number> = {
  Alger: 1,
  Oran: 0.92,
  Constantine: 0.85,
  Sétif: 0.8,
  Annaba: 0.83,
  Tizi_Ouzou: 0.88,
  Blida: 0.87,
};

const baseCategories: Record<RideCategory, { label: string; base: number }> = {
  eco: { label: "Eco", base: 80 },
  plus: { label: "Confort", base: 110 },
  familial: { label: "XL Familial", base: 150 },
};

const trafficMultipliers: Record<TrafficLevel, number> = {
  normal: 1,
  rush: 1.35,
  nuit: 1.18,
};

const driverHighlights: Record<RideCategory, string> = {
  eco: "Chauffeurs certifiés, véhicules citadins économiques, parfaits pour vos trajets quotidiens.",
  plus: "Berlines récentes avec eau, wifi et climatisation premium pour vos rendez-vous importants.",
  familial:
    "Vans spacieux pour vos sorties en famille ou entre amis, sièges enfants disponibles sur demande.",
};

export function RideEstimator() {
  const [category, setCategory] = useState<RideCategory>("eco");
  const [city, setCity] = useState<string>("Alger");
  const [distance, setDistance] = useState<number>(8);
  const [traffic, setTraffic] = useState<TrafficLevel>("normal");
  const [shared, setShared] = useState<boolean>(false);

  const estimatedPrice = useMemo(() => {
    const cityMultiplier = cityMultipliers[city] ?? 1;
    const categoryBase = baseCategories[category].base;
    const trafficMultiplier = trafficMultipliers[traffic];
    const sharedDiscount = shared ? 0.82 : 1;

    const variable = distance * 65;
    const total =
      (categoryBase + variable) *
      cityMultiplier *
      trafficMultiplier *
      sharedDiscount;

    return Math.max(250, Math.round(total / 10) * 10);
  }, [category, city, distance, shared, traffic]);

  return (
    <section
      className="relative isolate bg-white py-24 sm:py-28"
      id="estimateur"
    >
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(16,185,129,0.08),rgba(15,23,42,0))]"></div>
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-6 lg:flex-row">
        <div className="w-full rounded-3xl border border-slate-200 bg-white p-8 shadow-xl shadow-emerald-500/10 lg:w-[420px]">
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-500">
            Simulateur de tarif
          </span>
          <h2 className="mt-5 text-2xl font-semibold text-slate-900">
            Calculez votre prochaine course Dinim3ak
          </h2>
          <p className="mt-3 text-sm text-slate-600">
            Ajustez les paramètres de votre trajet et obtenez un prix indicatif
            basé sur les tendances locales.
          </p>
          <form className="mt-8 space-y-6">
            <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
              Ville de départ
              <select
                className="rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-900 shadow-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200"
                value={city}
                onChange={(event) => setCity(event.target.value)}
              >
                {Object.keys(cityMultipliers).map((cityName) => (
                  <option key={cityName} value={cityName}>
                    {cityName.replace("_", " ")}
                  </option>
                ))}
                <option value="Autre">Autre ville</option>
              </select>
            </label>
            <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
              Distance estimée (km)
              <input
                type="range"
                min={2}
                max={60}
                step={1}
                value={distance}
                onChange={(event) => setDistance(Number(event.target.value))}
                className="accent-emerald-500"
              />
              <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                {distance} km
              </span>
            </label>
            <fieldset className="space-y-3">
              <legend className="text-sm font-semibold text-slate-700">
                Catégorie de véhicule
              </legend>
              <div className="grid grid-cols-3 gap-3 text-sm font-semibold text-slate-600">
                {(Object.entries(baseCategories) as [RideCategory, { label: string; base: number }][])
                  .map(([key, value]) => (
                    <button
                      key={key}
                      type="button"
                      className={`rounded-xl border px-3 py-2 ${
                        category === key
                          ? "border-emerald-500 bg-emerald-50 text-emerald-700"
                          : "border-slate-200 bg-white hover:border-slate-300"
                      }`}
                      onClick={() => setCategory(key)}
                    >
                      {value.label}
                    </button>
                  ))}
              </div>
            </fieldset>
            <fieldset className="space-y-3">
              <legend className="text-sm font-semibold text-slate-700">
                Niveau de trafic
              </legend>
              <div className="grid grid-cols-3 gap-3 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => setTraffic("normal")}
                  className={`rounded-xl border px-3 py-2 ${
                    traffic === "normal"
                      ? "border-emerald-500 bg-emerald-50 text-emerald-700"
                      : "border-slate-200 bg-white hover:border-slate-300 text-slate-600"
                  }`}
                >
                  Standard
                </button>
                <button
                  type="button"
                  onClick={() => setTraffic("rush")}
                  className={`rounded-xl border px-3 py-2 ${
                    traffic === "rush"
                      ? "border-emerald-500 bg-emerald-50 text-emerald-700"
                      : "border-slate-200 bg-white hover:border-slate-300 text-slate-600"
                  }`}
                >
                  Heures de pointe
                </button>
                <button
                  type="button"
                  onClick={() => setTraffic("nuit")}
                  className={`rounded-xl border px-3 py-2 ${
                    traffic === "nuit"
                      ? "border-emerald-500 bg-emerald-50 text-emerald-700"
                      : "border-slate-200 bg-white hover:border-slate-300 text-slate-600"
                  }`}
                >
                  Nuit & week-end
                </button>
              </div>
            </fieldset>
            <label className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700 shadow-sm">
              <span>Covoiturage intelligent</span>
              <input
                type="checkbox"
                checked={shared}
                onChange={(event) => setShared(event.target.checked)}
                className="h-4 w-4 accent-emerald-500"
              />
            </label>
          </form>
        </div>
        <div className="flex-1 space-y-10">
          <div className="rounded-3xl bg-gradient-to-br from-emerald-500 via-teal-500 to-sky-500 p-[1px]">
            <div className="space-y-6 rounded-[calc(theme(borderRadius.3xl)-1px)] bg-white/95 p-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-500">
                    Estimation
                  </p>
                  <h3 className="mt-3 text-3xl font-semibold text-slate-900">
                    {estimatedPrice.toLocaleString("fr-DZ")} DZD
                  </h3>
                  <p className="mt-2 text-sm text-slate-600">
                    Tarif indicatif selon la demande actuelle Dinim3ak.
                  </p>
                </div>
                <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
                  {shared ? "Partagé" : "Privé"}
                </span>
              </div>
              <dl className="grid gap-4 text-sm text-slate-600 sm:grid-cols-2">
                <div className="rounded-2xl border border-slate-100 bg-slate-50 px-4 py-3">
                  <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Véhicule
                  </dt>
                  <dd className="mt-1 font-semibold text-slate-800">
                    {baseCategories[category].label}
                  </dd>
                </div>
                <div className="rounded-2xl border border-slate-100 bg-slate-50 px-4 py-3">
                  <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Distance
                  </dt>
                  <dd className="mt-1 font-semibold text-slate-800">
                    {distance} km
                  </dd>
                </div>
                <div className="rounded-2xl border border-slate-100 bg-slate-50 px-4 py-3">
                  <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Ville
                  </dt>
                  <dd className="mt-1 font-semibold text-slate-800">
                    {city.replace("_", " ")}
                  </dd>
                </div>
                <div className="rounded-2xl border border-slate-100 bg-slate-50 px-4 py-3">
                  <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Trafic
                  </dt>
                  <dd className="mt-1 font-semibold text-slate-800">
                    {traffic === "normal"
                      ? "Standard"
                      : traffic === "rush"
                      ? "Heures de pointe"
                      : "Nuit / week-end"}
                  </dd>
                </div>
              </dl>
              <div className="rounded-2xl bg-emerald-50/80 p-6">
                <p className="text-sm font-semibold text-emerald-700">
                  Avantage Dinim3ak
                </p>
                <p className="mt-2 text-sm text-emerald-900">
                  {driverHighlights[category]}
                </p>
                <button className="mt-6 inline-flex items-center gap-2 rounded-full bg-emerald-500 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white shadow-lg shadow-emerald-500/25 transition hover:bg-emerald-600">
                  Valider cette estimation
                  <span aria-hidden>→</span>
                </button>
              </div>
            </div>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-lg shadow-slate-900/5">
              <h4 className="text-base font-semibold text-slate-900">
                Transparence totale
              </h4>
              <p className="mt-2 text-sm text-slate-600">
                Consultez l’historique de vos négociations et verrouillez le prix
                convenu avant le départ. Vous recevez une confirmation par SMS
                et notification dans l’application.
              </p>
            </article>
            <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-lg shadow-slate-900/5">
              <h4 className="text-base font-semibold text-slate-900">
                Chauffeurs recommandés
              </h4>
              <p className="mt-2 text-sm text-slate-600">
                Filtrez par notes, type de véhicule ou centres d’intérêt pour
                voyager avec des professionnels qui vous correspondent.
              </p>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
