import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { categories } from "@/lib/data";
import { buildMetadata } from "@/lib/seo";
import { CategoryMiniGenerator } from "@/components/category-mini-generator";

export async function generateStaticParams() {
  return categories.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const category = categories.find((item) => item.slug === slug);
  if (!category) return buildMetadata({ title: "Category not found", description: "Category not found." });

  return buildMetadata({
    title: `${category.seoTitle} | Object Generator Pro`,
    description: category.seoDescription,
    path: `/category/${category.slug}`
  });
}

const categoryGradients: Record<string, string> = {
  household: "from-sky-500 to-blue-600",
  classroom: "from-emerald-500 to-green-600",
  weird: "from-violet-500 to-purple-600",
  kitchen: "from-amber-500 to-orange-600",
  office: "from-slate-500 to-gray-600",
  outdoor: "from-lime-500 to-emerald-600",
  sports: "from-rose-500 to-pink-600",
  tech: "from-cyan-500 to-sky-600"
};

const categoryCardColors: Record<string, string> = {
  household: "from-sky-50 to-blue-100 border-sky-200/60",
  classroom: "from-emerald-50 to-green-100 border-emerald-200/60",
  weird: "from-violet-50 to-purple-100 border-violet-200/60",
  kitchen: "from-amber-50 to-orange-100 border-amber-200/60",
  office: "from-slate-50 to-gray-100 border-slate-200/60",
  outdoor: "from-lime-50 to-emerald-100 border-lime-200/60",
  sports: "from-rose-50 to-pink-100 border-rose-200/60",
  tech: "from-cyan-50 to-sky-100 border-cyan-200/60"
};

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = categories.find((item) => item.slug === slug);
  if (!category) notFound();

  const otherCategories = categories.filter((c) => c.slug !== slug);
  const gradient = categoryGradients[category.slug] ?? "from-slate-500 to-gray-600";
  const cardColor = categoryCardColors[category.slug] ?? "from-slate-50 to-slate-100 border-slate-200";

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden py-16 sm:py-20">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-50 to-white" />
        <div className={`absolute -right-20 -top-20 h-60 w-60 rounded-full bg-gradient-to-br ${gradient} opacity-10 blur-3xl`} />
        <div className={`absolute -left-10 bottom-0 h-40 w-40 rounded-full bg-gradient-to-br ${gradient} opacity-8 blur-3xl`} />

        <div className="container-width relative">
          <div className="mx-auto max-w-4xl">
            <Link
              href="/#categories"
              className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-slate-700"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
              All categories
            </Link>

            <div className="mt-4 flex items-center gap-4">
              <span className="text-5xl">{category.icon}</span>
              <div>
                <h1 className="text-4xl font-black tracking-tight text-slate-900 sm:text-5xl">
                  {category.name}
                </h1>
                <p className="mt-2 text-lg leading-8 text-slate-600">{category.seoDescription}</p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <span className="badge">{category.objects.length} objects</span>
              <span className="rounded-full bg-gradient-to-r from-violet-50 to-purple-50 px-3 py-1 text-xs font-semibold text-violet-700 ring-1 ring-violet-200/60">
                Free to use
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Mini Generator */}
      <section className="container-width pb-12">
        <div className="mx-auto max-w-4xl">
          <CategoryMiniGenerator categorySlug={category.slug} />
        </div>
      </section>

      {/* All Objects Grid */}
      <section className="container-width pb-16">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-2xl font-black tracking-tight text-slate-900">
            All {category.name}
          </h2>
          <p className="mt-2 text-slate-600">
            Browse the complete list of {category.objects.length} curated objects in this category.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {category.objects.map((object, index) => (
              <div
                key={object.name}
                className={`animate-fade-up rounded-3xl border bg-gradient-to-br p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${cardColor}`}
                style={{ animationDelay: `${index * 40}ms` }}
              >
                <div className="text-4xl leading-none">{object.emoji}</div>
                <p className="mt-3 text-lg font-bold text-slate-900">{object.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="container-width pb-16">
        <div className="mx-auto max-w-4xl">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="card p-6">
              <h3 className="text-xl font-bold text-slate-900">🎨 For Artists</h3>
              <p className="mt-3 leading-7 text-slate-600">
                Use these {category.name.toLowerCase()} as drawing prompts for timed sketch sessions, 
                perspective studies, or creative illustration challenges. Generate random combinations 
                for unique artwork ideas.
              </p>
            </div>
            <div className="card p-6">
              <h3 className="text-xl font-bold text-slate-900">📝 For Writers</h3>
              <p className="mt-3 leading-7 text-slate-600">
                Turn {category.name.toLowerCase()} into story starters, character props, or 
                world-building details. Random objects make compelling plot devices and can spark 
                unexpected narrative directions.
              </p>
            </div>
            <div className="card p-6">
              <h3 className="text-xl font-bold text-slate-900">🎓 For Teachers</h3>
              <p className="mt-3 leading-7 text-slate-600">
                Perfect for vocabulary games, spelling challenges, ESL activities, and creative 
                classroom exercises. Use the mini generator above to create randomized prompts 
                for student activities.
              </p>
            </div>
            <div className="card p-6">
              <h3 className="text-xl font-bold text-slate-900">🎮 For Games</h3>
              <p className="mt-3 leading-7 text-slate-600">
                Great for charades, Pictionary, scavenger hunts, and trivia nights. Generate 
                random {category.name.toLowerCase()} to keep game rounds fresh and unpredictable.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Explore Other Categories */}
      <section className="container-width pb-16">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-2xl font-black tracking-tight text-slate-900">
            Explore other categories
          </h2>
          <p className="mt-2 text-slate-600">
            Discover more objects across {otherCategories.length} other curated categories.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {otherCategories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/category/${cat.slug}`}
                className="card group p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <span className="text-3xl">{cat.icon}</span>
                <p className="mt-2 font-bold text-slate-900">{cat.name}</p>
                <p className="mt-1 text-sm text-slate-500">{cat.objects.length} objects</p>
              </Link>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link href="/#tool" className="button-primary">
              Try the full generator
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
