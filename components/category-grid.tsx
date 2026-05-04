import Link from "next/link";
import { categories } from "@/lib/data";

const categoryColors: Record<string, string> = {
  household: "from-sky-500 to-blue-600",
  classroom: "from-emerald-500 to-green-600",
  weird: "from-violet-500 to-purple-600",
  kitchen: "from-amber-500 to-orange-600",
  office: "from-slate-500 to-gray-600",
  outdoor: "from-lime-500 to-emerald-600",
  sports: "from-rose-500 to-pink-600",
  tech: "from-cyan-500 to-sky-600"
};

export function CategoryGrid() {
  return (
    <section className="container-width py-16" id="categories">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <span className="badge">Topical clusters</span>
          <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-900">
            Browse by category
          </h2>
          <p className="mt-3 max-w-2xl text-slate-600">
            Each category has its own dedicated page with 20+ curated objects, optimized for specific use cases.
          </p>
        </div>
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((category) => (
          <Link
            key={category.slug}
            href={`/category/${category.slug}`}
            className="card group relative overflow-hidden p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
          >
            <div className={`absolute -right-4 -top-4 h-20 w-20 rounded-full bg-gradient-to-br opacity-10 transition-all duration-300 group-hover:scale-150 group-hover:opacity-20 ${categoryColors[category.slug] ?? "from-slate-500 to-gray-600"}`} />

            <div className="relative">
              <span className="text-4xl">{category.icon}</span>
              <h3 className="mt-4 text-xl font-bold text-slate-900">{category.name}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{category.description}</p>

              <div className="mt-4 flex items-center gap-2 text-sm font-semibold text-sky-700 transition-colors group-hover:text-sky-600">
                {category.objects.length} objects
                <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
