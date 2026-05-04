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
  household: "from-sky-50 to-blue-100 border-sky-200/60",
  classroom: "from-emerald-50 to-green-100 border-emerald-200/60",
  weird: "from-violet-50 to-purple-100 border-violet-200/60",
  kitchen: "from-amber-50 to-orange-100 border-amber-200/60",
  office: "from-slate-50 to-gray-100 border-slate-200/60",
  outdoor: "from-lime-50 to-emerald-100 border-lime-200/60",
  sports: "from-rose-50 to-pink-100 border-rose-200/60",
  tech: "from-cyan-50 to-sky-100 border-cyan-200/60"
};

export function GeneratorTool() {
  const [count, setCount] = useState(3);
  const [uniqueOnly, setUniqueOnly] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [results, setResults] = useState<ObjectItem[]>([
    { name: "Chair", category: "household", emoji: "🪑" },
    { name: "Bottle", category: "household", emoji: "🧴" },
    { name: "Hourglass", category: "weird", emoji: "⏳" }
  ]);
  const [animationKey, setAnimationKey] = useState(0);

  const pool = useMemo(() => {
    if (selectedCategory === "all") return allObjects;
    return categories.find((category) => category.slug === selectedCategory)?.objects ?? allObjects;
  }, [selectedCategory]);

  const generate = () => {
    const maxAllowed = uniqueOnly ? pool.length : 100;
    const safeCount = Math.max(1, Math.min(maxAllowed, count));
    const next = uniqueOnly
      ? sampleWithoutReplacement(pool, safeCount)
      : sampleWithReplacement(pool, safeCount);

    setResults(next);
    setAnimationKey((prev) => prev + 1);
  };

  const copyAll = async () => {
    await navigator.clipboard.writeText(results.map((item) => item.name).join(", "));
    showToast("All objects copied!");
  };

  const copySingle = async (name: string) => {
    await navigator.clipboard.writeText(name);
    showToast(`"${name}" copied!`);
  };

  return (
    <section className="container-width py-12" id="tool">
      <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        {/* Controls Panel */}
        <div className="card p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-3">
            <span className="badge">Free tool</span>
            <span className="rounded-full bg-gradient-to-r from-violet-50 to-purple-50 px-3 py-1 text-xs font-semibold text-violet-700 ring-1 ring-violet-200/60">
              ⚡ Fast + user-friendly
            </span>
          </div>

          <h2 className="mt-5 text-3xl font-black tracking-tight text-slate-900">
            Generate random objects in one click
          </h2>

          <p className="mt-3 max-w-2xl leading-7 text-slate-600">
            Pick a category, choose how many results you want, and instantly get visual object cards for prompts, games, drawing, and writing ideas.
          </p>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            <label className="space-y-2">
              <span className="text-sm font-semibold text-slate-700">Number of objects</span>
              <input
                type="number"
                min={1}
                max={uniqueOnly ? pool.length : 100}
                value={count}
                onChange={(event) => setCount(Number(event.target.value))}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50/50 px-4 py-3 outline-none ring-0 transition-all focus:border-sky-400 focus:bg-white focus:ring-2 focus:ring-sky-100"
              />
            </label>

            <label className="space-y-2">
              <span className="text-sm font-semibold text-slate-700">Category</span>
              <select
                value={selectedCategory}
                onChange={(event) => setSelectedCategory(event.target.value)}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50/50 px-4 py-3 outline-none transition-all focus:border-sky-400 focus:bg-white focus:ring-2 focus:ring-sky-100"
              >
                <option value="all">All objects ({allObjects.length})</option>
                {categories.map((category) => (
                  <option key={category.slug} value={category.slug}>
                    {category.icon} {category.name} ({category.objects.length})
                  </option>
                ))}
              </select>
            </label>

            <label className="flex items-end gap-3 rounded-2xl border border-slate-200 bg-slate-50/50 px-4 py-3 transition-all hover:bg-slate-50">
              <input
                type="checkbox"
                checked={uniqueOnly}
                onChange={(event) => setUniqueOnly(event.target.checked)}
                className="mt-1 h-5 w-5 rounded border-slate-300 accent-sky-600"
              />
              <span>
                <span className="block text-sm font-semibold text-slate-700">Unique only</span>
                <span className="block text-xs text-slate-500">Avoid duplicate prompts</span>
              </span>
            </label>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <button onClick={generate} className="button-primary">
              <svg className="mr-2 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              Generate objects
            </button>
            <button onClick={copyAll} className="button-secondary">
              <svg className="mr-2 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
              Copy all
            </button>
          </div>
        </div>

        {/* Results Panel */}
        <div className="card p-6 sm:p-8">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-slate-500">Output</p>
            <p className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
              {results.length} {results.length === 1 ? "object" : "objects"}
            </p>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2" key={animationKey}>
            {results.map((item, index) => (
              <div
                key={`${item.name}-${index}`}
                className={`animate-scale-in group rounded-3xl border bg-gradient-to-br p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${categoryCardStyles[item.category] ?? "from-slate-50 to-slate-100 border-slate-200"}`}
                style={{ animationDelay: `${index * 60}ms` }}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="text-5xl leading-none transition-transform duration-300 group-hover:scale-110">
                    {item.emoji}
                  </div>
                  <button
                    onClick={() => copySingle(item.name)}
                    className="rounded-xl border border-white/70 bg-white/80 px-3 py-2 text-xs font-semibold text-slate-700 opacity-0 transition-all duration-200 group-hover:opacity-100 hover:bg-white hover:shadow-sm"
                  >
                    Copy
                  </button>
                </div>

                <div className="mt-5">
                  <p className="text-xl font-black text-slate-900">{item.name}</p>
                  <p className="mt-1 text-sm capitalize text-slate-600">{item.category}</p>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-6 rounded-2xl bg-slate-50 px-4 py-3 text-sm leading-6 text-slate-500">
            💡 Tip: use these object cards for drawing challenges, creative writing prompts, classroom games, and brainstorming sessions.
          </p>
        </div>
      </div>
    </section>
  );
}