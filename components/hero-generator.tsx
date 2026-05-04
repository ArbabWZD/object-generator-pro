"use client";

import { useMemo, useState } from "react";
import { allObjects, categories, type ObjectItem } from "@/lib/data";
import { showToast } from "@/components/toast";

function sampleWithoutReplacement(items: ObjectItem[], count: number) {
  const cloned = [...items];
  const result: ObjectItem[] = [];
  while (cloned.length && result.length < count) {
    const randomIndex = Math.floor(Math.random() * cloned.length);
    result.push(cloned.splice(randomIndex, 1)[0]);
  }
  return result;
}

function sampleWithReplacement(items: ObjectItem[], count: number) {
  return Array.from({ length: count }, () => items[Math.floor(Math.random() * items.length)]);
}

const categoryCardStyles: Record<string, string> = {
  household: "from-sky-50 to-blue-100/80 border-sky-200/60 hover:shadow-sky-200/30",
  classroom: "from-emerald-50 to-green-100/80 border-emerald-200/60 hover:shadow-emerald-200/30",
  weird: "from-violet-50 to-purple-100/80 border-violet-200/60 hover:shadow-violet-200/30",
  kitchen: "from-amber-50 to-orange-100/80 border-amber-200/60 hover:shadow-amber-200/30",
  office: "from-slate-50 to-gray-100/80 border-slate-200/60 hover:shadow-slate-200/30",
  outdoor: "from-lime-50 to-emerald-100/80 border-lime-200/60 hover:shadow-lime-200/30",
  sports: "from-rose-50 to-pink-100/80 border-rose-200/60 hover:shadow-rose-200/30",
  tech: "from-cyan-50 to-sky-100/80 border-cyan-200/60 hover:shadow-cyan-200/30"
};

export function HeroGenerator() {
  const [count, setCount] = useState(4);
  const [uniqueOnly, setUniqueOnly] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [results, setResults] = useState<ObjectItem[]>(() =>
    sampleWithoutReplacement(allObjects, 4)
  );
  const [animationKey, setAnimationKey] = useState(0);
  const [hasGenerated, setHasGenerated] = useState(false);

  const pool = useMemo(() => {
    if (selectedCategory === "all") return allObjects;
    return categories.find((c) => c.slug === selectedCategory)?.objects ?? allObjects;
  }, [selectedCategory]);

  const generate = () => {
    const maxAllowed = uniqueOnly ? pool.length : 100;
    const safeCount = Math.max(1, Math.min(maxAllowed, count));
    const next = uniqueOnly
      ? sampleWithoutReplacement(pool, safeCount)
      : sampleWithReplacement(pool, safeCount);
    setResults(next);
    setAnimationKey((k) => k + 1);
    setHasGenerated(true);
  };

  const copyAll = async () => {
    await navigator.clipboard.writeText(results.map((i) => i.name).join(", "));
    showToast("All objects copied!");
  };

  const copySingle = async (name: string) => {
    await navigator.clipboard.writeText(name);
    showToast(`"${name}" copied!`);
  };

  return (
    <section className="hero-section relative overflow-hidden" id="tool">
      {/* Background layers */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(56,189,248,0.15),transparent_50%),radial-gradient(ellipse_at_top_right,rgba(139,92,246,0.12),transparent_50%),radial-gradient(ellipse_at_bottom_center,rgba(99,102,241,0.08),transparent_50%)]" />
      <div className="absolute inset-0 bg-gradient-to-b from-white/60 via-transparent to-slate-50/80" />

      {/* Floating orbs */}
      <div className="absolute left-[5%] top-[15%] h-64 w-64 rounded-full bg-sky-200/25 blur-3xl animate-float" />
      <div className="absolute right-[8%] top-[20%] h-48 w-48 rounded-full bg-violet-200/20 blur-3xl animate-float" style={{ animationDelay: "1.5s" }} />
      <div className="absolute bottom-[10%] left-[40%] h-40 w-40 rounded-full bg-indigo-200/15 blur-3xl animate-float" style={{ animationDelay: "3s" }} />

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 opacity-[0.015]" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")" }} />

      <div className="container-width relative py-10 sm:py-14 lg:py-16">
        {/* Top: Title row */}
        <div className="text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-200/80 bg-white/70 px-4 py-2 shadow-sm backdrop-blur-sm animate-fade-up">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span className="text-sm font-semibold text-slate-700">Free &bull; No sign-up &bull; {allObjects.length}+ objects</span>
          </div>

          <h1 className="mx-auto mt-5 max-w-4xl text-3xl font-black tracking-tight text-slate-900 animate-fade-up sm:text-4xl lg:text-5xl" style={{ animationDelay: "100ms" }}>
            Random Object Generator{" "}
            <span className="bg-gradient-to-r from-sky-600 via-violet-600 to-indigo-600 bg-clip-text text-transparent">
              for Creative Minds
            </span>
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-600 animate-fade-up sm:text-lg" style={{ animationDelay: "200ms" }}>
            Generate random objects instantly for drawing prompts, classroom games, creative writing, and brainstorming sessions.
          </p>
        </div>

        {/* Controls bar */}
        <div className="mx-auto mt-8 max-w-4xl animate-fade-up" style={{ animationDelay: "300ms" }}>
          <div className="rounded-[28px] border border-white/60 bg-white/80 p-3 shadow-xl shadow-slate-900/[0.04] backdrop-blur-xl sm:p-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
              {/* Count */}
              <div className="flex-1">
                <label className="mb-1.5 block text-xs font-semibold text-slate-500">Count</label>
                <input
                  type="number"
                  min={1}
                  max={uniqueOnly ? pool.length : 100}
                  value={count}
                  onChange={(e) => setCount(Number(e.target.value))}
                  className="w-full rounded-2xl border border-slate-200/80 bg-slate-50/80 px-4 py-2.5 text-sm font-medium outline-none transition-all focus:border-sky-400 focus:bg-white focus:ring-2 focus:ring-sky-100"
                />
              </div>

              {/* Category */}
              <div className="flex-[2]">
                <label className="mb-1.5 block text-xs font-semibold text-slate-500">Category</label>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full rounded-2xl border border-slate-200/80 bg-slate-50/80 px-4 py-2.5 text-sm font-medium outline-none transition-all focus:border-sky-400 focus:bg-white focus:ring-2 focus:ring-sky-100"
                >
                  <option value="all">All categories ({allObjects.length})</option>
                  {categories.map((cat) => (
                    <option key={cat.slug} value={cat.slug}>
                      {cat.icon} {cat.name} ({cat.objects.length})
                    </option>
                  ))}
                </select>
              </div>

              {/* Unique toggle */}
              <label className="flex cursor-pointer items-center gap-2 rounded-2xl border border-slate-200/80 bg-slate-50/80 px-4 py-2.5 transition-all hover:bg-slate-100/80">
                <input
                  type="checkbox"
                  checked={uniqueOnly}
                  onChange={(e) => setUniqueOnly(e.target.checked)}
                  className="h-4 w-4 rounded accent-sky-600"
                />
                <span className="whitespace-nowrap text-sm font-medium text-slate-700">Unique</span>
              </label>

              {/* Generate button */}
              <button
                onClick={generate}
                className="generate-btn group relative overflow-hidden rounded-2xl bg-gradient-to-r from-sky-600 via-violet-600 to-indigo-600 px-6 py-2.5 text-sm font-bold text-white shadow-lg shadow-violet-500/25 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-violet-500/30 active:translate-y-0"
              >
                <span className="relative z-10 flex items-center gap-2">
                  <svg className="h-4 w-4 transition-transform duration-300 group-hover:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                  Generate
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Results grid */}
        <div className="mx-auto mt-6 max-w-5xl animate-fade-up" style={{ animationDelay: "400ms" }}>
          <div className="flex items-center justify-between px-1 mb-4">
            <div className="flex items-center gap-3">
              <p className="text-sm font-semibold text-slate-500">
                {hasGenerated ? "Generated" : "Preview"} — {results.length} {results.length === 1 ? "object" : "objects"}
              </p>
            </div>
            <button
              onClick={copyAll}
              className="flex items-center gap-1.5 rounded-xl border border-slate-200/80 bg-white/80 px-3 py-1.5 text-xs font-semibold text-slate-600 shadow-sm backdrop-blur transition-all hover:-translate-y-0.5 hover:bg-white hover:shadow-md"
            >
              <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
              Copy all
            </button>
          </div>

          <div
            className="grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
            key={animationKey}
          >
            {results.map((item, index) => (
              <div
                key={`${item.name}-${index}`}
                className={`animate-bounce-in group relative cursor-default overflow-hidden rounded-[22px] border bg-gradient-to-br p-4 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl ${categoryCardStyles[item.category] ?? "from-slate-50 to-slate-100 border-slate-200"}`}
                style={{ animationDelay: `${index * 50}ms` }}
              >
                {/* Shine effect on hover */}
                <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full" />

                <div className="relative flex items-start justify-between gap-2">
                  <div className="text-4xl leading-none transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                    {item.emoji}
                  </div>
                  <button
                    onClick={() => copySingle(item.name)}
                    className="rounded-lg border border-white/70 bg-white/80 p-1.5 text-slate-500 opacity-0 transition-all duration-200 group-hover:opacity-100 hover:bg-white hover:text-slate-700 hover:shadow-sm"
                    title={`Copy "${item.name}"`}
                  >
                    <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                  </button>
                </div>

                <div className="relative mt-3">
                  <p className="text-base font-black text-slate-900">{item.name}</p>
                  <p className="mt-0.5 text-xs font-medium capitalize text-slate-500">{item.category}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom tip */}
          <p className="mt-5 text-center text-sm text-slate-400">
            💡 Click <strong className="text-slate-500">Generate</strong> for new objects &bull; Hover cards to copy individually
          </p>
        </div>

        {/* Trust badges */}
        <div className="mx-auto mt-8 flex max-w-lg flex-wrap items-center justify-center gap-4 animate-fade-up" style={{ animationDelay: "500ms" }}>
          {[
            { icon: "⚡", text: "Instant results" },
            { icon: "🎨", text: "8 categories" },
            { icon: "📋", text: "One-click copy" },
            { icon: "📱", text: "Works everywhere" }
          ].map((badge) => (
            <div key={badge.text} className="flex items-center gap-1.5 rounded-full border border-white/60 bg-white/50 px-3 py-1.5 text-xs font-semibold text-slate-600 shadow-sm backdrop-blur-sm">
              <span>{badge.icon}</span>
              {badge.text}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
