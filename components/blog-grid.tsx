import Link from "next/link";
import { blogPosts } from "@/lib/data";

const gradients = [
  "from-sky-500 to-blue-600",
  "from-violet-500 to-purple-600",
  "from-emerald-500 to-green-600",
  "from-amber-500 to-orange-600",
  "from-rose-500 to-pink-600"
];

export function BlogGrid() {
  return (
    <section className="container-width py-16" id="blog">
      <div className="text-center">
        <span className="badge">Blog &amp; Guides</span>
        <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-900">
          Learn how to use random objects creatively
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-slate-600">
          Tutorials, lists, and use-case guides to help you get the most out of random object prompts.
        </p>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {blogPosts.map((post, index) => (
          <article
            key={post.slug}
            className="card group animate-fade-up overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            style={{ animationDelay: `${index * 80}ms` }}
          >
            {/* Gradient header bar */}
            <div className={`h-2 bg-gradient-to-r ${gradients[index % gradients.length]}`} />

            <div className="p-6">
              <div className="flex items-center gap-3">
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                  {post.publishedAt}
                </span>
              </div>

              <h3 className="mt-4 text-xl font-bold text-slate-900 transition-colors group-hover:text-sky-700">
                {post.title}
              </h3>
              <p className="mt-3 line-clamp-2 text-sm leading-6 text-slate-600">
                {post.excerpt}
              </p>

              <Link
                href={`/blog/${post.slug}`}
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-sky-700 transition hover:text-sky-600"
              >
                Read article
                <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
