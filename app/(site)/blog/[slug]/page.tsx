import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { blogPosts } from "@/lib/data";
import { buildMetadata } from "@/lib/seo";

export async function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);
  if (!post) return buildMetadata({ title: "Article not found", description: "Article not found." });

  return buildMetadata({
    title: `${post.title} | Object Generator Pro`,
    description: post.excerpt,
    path: `/blog/${post.slug}`
  });
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);
  if (!post) notFound();

  const relatedPosts = blogPosts.filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <>
      {/* Article Header */}
      <section className="relative overflow-hidden py-16 sm:py-20">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-50 to-white" />
        <div className="absolute -right-20 top-10 h-40 w-40 rounded-full bg-sky-200/40 blur-3xl" />

        <div className="container-width relative">
          <div className="mx-auto max-w-3xl">
            <Link
              href="/#blog"
              className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-slate-700"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
              All articles
            </Link>

            <span className="mt-4 inline-block rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-700 ring-1 ring-sky-200/60">
              {post.publishedAt}
            </span>
            <h1 className="mt-4 text-4xl font-black tracking-tight text-slate-900 sm:text-5xl">
              {post.title}
            </h1>
            <p className="mt-5 text-xl leading-8 text-slate-600">{post.excerpt}</p>
          </div>
        </div>
      </section>

      {/* Article Body */}
      <section className="container-width pb-16">
        <div className="mx-auto max-w-3xl">
          <div className="space-y-6">
            {post.content.map((paragraph, index) => (
              <p key={index} className="text-lg leading-8 text-slate-700">{paragraph}</p>
            ))}
          </div>

          {/* CTA Banner */}
          <div className="mt-12 overflow-hidden rounded-3xl border border-sky-200/60 bg-gradient-to-br from-sky-50 to-blue-100 p-8 sm:p-10">
            <h2 className="text-2xl font-black text-slate-900">Try It Yourself</h2>
            <p className="mt-3 max-w-xl leading-7 text-slate-700">
              Ready to generate your own random objects? Use our free tool to get instant creative prompts for drawing, writing, and classroom activities.
            </p>
            <Link href="/#tool" className="button-primary mt-6 inline-flex">
              Open the generator
            </Link>
          </div>

          {/* Related Articles */}
          {relatedPosts.length > 0 && (
            <div className="mt-16">
              <h2 className="text-2xl font-black text-slate-900">Related articles</h2>
              <div className="mt-6 grid gap-6 sm:grid-cols-3">
                {relatedPosts.map((related) => (
                  <Link
                    key={related.slug}
                    href={`/blog/${related.slug}`}
                    className="card group p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                  >
                    <p className="text-xs font-semibold text-slate-500">{related.publishedAt}</p>
                    <h3 className="mt-2 font-bold text-slate-900 transition-colors group-hover:text-sky-700">
                      {related.title}
                    </h3>
                    <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-sky-700">
                      Read
                      <svg className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                      </svg>
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
