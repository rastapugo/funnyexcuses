"use client";

import { useMemo, useState } from "react";
import {
  excuseCategories,
  excuseHumors,
  excuseIntensities,
  type ExcuseCategory,
  type ExcuseHumor,
  type ExcuseIntensity,
} from "@/data/excuses";
import { generateExcuse, type GeneratedExcuse } from "@/lib/generateExcuse";

export default function Home() {
  const [category, setCategory] = useState<ExcuseCategory>("Work");
  const [intensity, setIntensity] = useState<ExcuseIntensity>("Funny");
  const [humor, setHumor] = useState<ExcuseHumor>("Moderate");
  const [excuse, setExcuse] = useState<GeneratedExcuse | null>(null);
  const [copyLabel, setCopyLabel] = useState("Copy");

  const scoreColor = useMemo(() => {
    if (!excuse) {
      return "bg-slate-300";
    }

    if (excuse.believabilityScore >= 82) {
      return "bg-lime-400";
    }

    if (excuse.believabilityScore >= 68) {
      return "bg-cyan-400";
    }

    return "bg-[#ff5c7a]";
  }, [excuse]);

  function handleGenerate() {
    setExcuse(generateExcuse(category, intensity, humor));
    setCopyLabel("Copy");
  }

  async function handleCopy() {
    if (!excuse) {
      return;
    }

    await navigator.clipboard.writeText(excuse.text);
    setCopyLabel("Copied");
    window.setTimeout(() => setCopyLabel("Copy"), 1400);
  }

  return (
    <main className="min-h-screen bg-[#e8fbff] px-5 py-8 text-slate-950 sm:px-8">
      <section className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-6xl items-center gap-10 lg:grid-cols-[0.92fr_1.08fr]">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-950 bg-lime-300 px-4 py-2 text-sm font-black text-slate-950 shadow-[4px_4px_0_#0f172a]">
            <span className="h-2 w-2 rounded-full bg-cyan-500" />
            Excuse Generator
          </div>

          <div className="space-y-4">
            <h1 className="max-w-2xl text-4xl font-black leading-tight text-slate-950 sm:text-6xl">
              Funny excuses, just believable enough.
            </h1>
            <p className="max-w-xl text-lg leading-8 text-slate-700">
              Pick the situation, choose the chaos level, and generate a tiny
              social escape hatch with a deeply unserious believability score.
            </p>
          </div>

          <div className="grid gap-4 rounded-[8px] border-2 border-slate-950 bg-white p-4 shadow-[8px_8px_0_#0f172a] sm:grid-cols-3">
            <label className="grid gap-2 text-sm font-black text-slate-800">
              Category
              <select
                className="h-12 rounded-[8px] border-2 border-slate-950 bg-[#f8fd7f] px-4 text-base font-bold text-slate-950 outline-none transition focus:ring-4 focus:ring-cyan-200"
                value={category}
                onChange={(event) =>
                  setCategory(event.target.value as ExcuseCategory)
                }
              >
                {excuseCategories.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>

            <label className="grid gap-2 text-sm font-black text-slate-800">
              Intensity
              <select
                className="h-12 rounded-[8px] border-2 border-slate-950 bg-[#ffd166] px-4 text-base font-bold text-slate-950 outline-none transition focus:ring-4 focus:ring-cyan-200"
                value={intensity}
                onChange={(event) =>
                  setIntensity(event.target.value as ExcuseIntensity)
                }
              >
                {excuseIntensities.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>

            <label className="grid gap-2 text-sm font-black text-slate-800">
              Humor
              <select
                className="h-12 rounded-[8px] border-2 border-slate-950 bg-[#a7f3d0] px-4 text-base font-bold text-slate-950 outline-none transition focus:ring-4 focus:ring-cyan-200"
                value={humor}
                onChange={(event) =>
                  setHumor(event.target.value as ExcuseHumor)
                }
              >
                {excuseHumors.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>

            <button
              className="rounded-[8px] border-2 border-slate-950 bg-[#ff5c7a] px-6 py-3 text-base font-black text-white shadow-[4px_4px_0_#0f172a] transition hover:-translate-y-0.5 hover:bg-[#06b6d4] focus:outline-none focus:ring-4 focus:ring-lime-200 sm:col-span-3"
              onClick={handleGenerate}
              type="button"
            >
              Generate Excuse
            </button>
          </div>
        </div>

        <div className="relative">
          <div className="relative overflow-hidden rounded-[8px] border-2 border-slate-950 bg-white shadow-[10px_10px_0_#0f172a]">
            <div className="flex items-center justify-between border-b-2 border-slate-950 bg-cyan-300 px-5 py-4">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.16em] text-slate-700">
                  Current Excuse
                </p>
                <p className="font-bold text-slate-900">
                  {excuse
                    ? `${excuse.category} / ${excuse.intensity} / ${excuse.humor}`
                    : "Awaiting chaos settings"}
                </p>
              </div>
              <div className="rounded-full border-2 border-slate-950 bg-[#f8fd7f] px-3 py-1 text-sm font-black text-slate-950">
                {excuse ? `${excuse.believabilityScore}%` : "--%"}
              </div>
            </div>

            <div className="space-y-6 p-5 sm:p-7">
              <div className="min-h-40 rounded-[8px] border-2 border-slate-950 bg-[#fff7fb] p-5">
                <p className="text-xl font-black leading-8 text-slate-950 sm:text-2xl">
                  {excuse?.text ??
                    "Your future excuse will appear here, wearing clean shoes and pretending the chaos was intentional."}
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between gap-4 text-sm font-black text-slate-700">
                  <span>Believability</span>
                  <span>{excuse ? `${excuse.believabilityScore}/100` : "0/100"}</span>
                </div>
                <div className="h-3 overflow-hidden rounded-full border border-slate-950 bg-slate-200">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${scoreColor}`}
                    style={{
                      width: `${excuse?.believabilityScore ?? 0}%`,
                    }}
                  />
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <button
                  className="rounded-[8px] border-2 border-slate-950 bg-white px-5 py-3 font-black text-slate-950 shadow-[3px_3px_0_#0f172a] transition hover:-translate-y-0.5 hover:bg-lime-200 disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:translate-y-0"
                  disabled={!excuse}
                  onClick={handleCopy}
                  type="button"
                >
                  {copyLabel}
                </button>
                <button
                  className="rounded-[8px] border-2 border-slate-950 bg-[#06b6d4] px-5 py-3 font-black text-white shadow-[3px_3px_0_#0f172a] transition hover:-translate-y-0.5 hover:bg-[#ff5c7a] disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:translate-y-0"
                  disabled={!excuse}
                  onClick={handleGenerate}
                  type="button"
                >
                  Regenerate
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
