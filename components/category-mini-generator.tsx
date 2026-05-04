"use client";

import { useState } from "react";
import { categories, type ObjectItem } from "@/lib/data";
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

export function CategoryMiniGenerator({ categorySlug }: { categorySlug: string }) {
  const category = categories.find((c) => c.slug === categorySlug);
  const objects = category?.objects ?? [];
  const [results, setResults] = useState<ObjectItem[]>(() => sampleWithoutReplacement(objects, 3));
  const [animKey, setAnimKey] = useState(0);

  const generate = () => {
    setResults(sampleWithoutReplacement(objects, 3));
    setAnimKey((k) => k + 1);
  };

  const copyAll = async () => {
    await navigator.clipboard.writeText(results.map((i) => i.name).join(", "));
    showToast("All objects copied!");
  };

  const cardStyle = categoryCardStyles[categorySlug] ?? "from-slate-50 to-slate-100 border-slate-200";

  return (
    <div className="card p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black tracking-tight text-slate-900">Quick Generator</h2>
          <p className="mt-1 text-sm text-slate-600">
            Generate 3 random {category?.name.toLowerCase()} instantly
          </p>
        </div>
        <div className="flex gap-3">
          <button onClick={generate} className="button-primary">
            <svg className="mr-2 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            Generate
          </button>
          <button onClick={copyAll} className="button-secondary">
            Copy all
          </button>
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-3" key={animKey}>
        {results.map((item, index) => (
          <div
            key={`${item.name}-${index}`}
            className={`animate-bounce-in group rounded-3xl border bg-gradient-to-br p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${cardStyle}`}
            style={{ animationDelay: `${index * 80}ms` }}
          >
            <div className="text-5xl leading-none transition-transform duration-300 group-hover:scale-110">
              {item.emoji}
            </div>
            <p className="mt-4 text-xl font-black text-slate-900">{item.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
