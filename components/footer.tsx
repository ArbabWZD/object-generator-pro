"use client";

import Link from "next/link";
import { categories } from "@/lib/data";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-900">
      <div className="container-width py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 text-lg font-black text-white">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-violet-600 text-sm text-white shadow-md">
                ✦
              </span>
              Object Generator <span className="text-sky-400">Pro</span>
            </Link>
            <p className="mt-4 text-sm leading-6 text-slate-400">
              Free random object generator for artists, teachers, writers, and creatives. 160+ curated objects across 8 categories.
            </p>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-300">Categories</h3>
            <ul className="mt-4 space-y-3">
              {categories.slice(0, 6).map((cat) => (
                <li key={cat.slug}>
                  <Link href={`/category/${cat.slug}`} className="text-sm text-slate-400 transition hover:text-white">
                    {cat.icon} {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-300">Resources</h3>
            <ul className="mt-4 space-y-3">
              <li><Link href="/#tool" className="text-sm text-slate-400 transition hover:text-white">Generator Tool</Link></li>
              <li><Link href="/blog/how-to-use-random-objects-for-drawing-practice" className="text-sm text-slate-400 transition hover:text-white">Drawing Guide</Link></li>
              <li><Link href="/blog/random-object-games-for-classroom" className="text-sm text-slate-400 transition hover:text-white">Classroom Games</Link></li>
              <li><Link href="/blog/creative-writing-prompts-with-random-objects" className="text-sm text-slate-400 transition hover:text-white">Writing Prompts</Link></li>
              <li><Link href="/#faq" className="text-sm text-slate-400 transition hover:text-white">FAQ</Link></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-300">Company</h3>
            <ul className="mt-4 space-y-3">
              <li><Link href="/contact" className="text-sm text-slate-400 transition hover:text-white">Contact Us</Link></li>
              <li><Link href="/privacy" className="text-sm text-slate-400 transition hover:text-white">Privacy Policy</Link></li>
              <li><Link href="/terms" className="text-sm text-slate-400 transition hover:text-white">Terms &amp; Conditions</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-8 sm:flex-row">
          <p className="text-sm text-slate-500">© {new Date().getFullYear()} Object Generator Pro. All rights reserved.</p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="text-sm font-semibold text-slate-400 transition hover:text-white"
          >
            ↑ Back to top
          </button>
        </div>
      </div>
    </footer>
  );
}
