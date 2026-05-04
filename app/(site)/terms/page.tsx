import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Terms & Conditions | Object Generator Pro",
  description: "Read the terms and conditions for Object Generator Pro.",
  path: "/terms"
});

export default function TermsPage() {
  return (
    <>
      <section className="relative overflow-hidden py-16 sm:py-20">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-50 to-white" />
        <div className="container-width relative">
          <div className="mx-auto max-w-3xl">
            <span className="badge">Legal</span>
            <h1 className="mt-5 text-4xl font-black tracking-tight text-slate-900 sm:text-5xl">Terms &amp; Conditions</h1>
            <p className="mt-4 text-lg text-slate-600">Last updated: April 19, 2026</p>
          </div>
        </div>
      </section>
      <section className="container-width pb-20">
        <div className="mx-auto max-w-3xl">
          <div className="card p-8 sm:p-10">
            <div className="space-y-10">
              <div>
                <h2 className="text-2xl font-bold text-slate-900">1. Acceptance of Terms</h2>
                <p className="mt-4 leading-8 text-slate-600">By accessing Object Generator Pro, you agree to these Terms. If you disagree, please do not use the Website.</p>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-slate-900">2. Description of Service</h2>
                <p className="mt-4 leading-8 text-slate-600">Object Generator Pro provides a free random object generator for drawing prompts, classroom activities, creative writing, brainstorming, and games. No registration required.</p>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-slate-900">3. Free Use License</h2>
                <p className="mt-4 leading-8 text-slate-600">You may use generated results in your creative projects, teaching materials, and activities without attribution, though attribution is appreciated.</p>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-slate-900">4. Acceptable Use</h2>
                <ul className="mt-4 list-disc space-y-2 pl-6 leading-8 text-slate-600">
                  <li>Do not violate any applicable laws</li>
                  <li>Do not attempt unauthorized access to the Website</li>
                  <li>Do not use bots or scraping tools at scale</li>
                  <li>Do not reproduce the Website design for commercial redistribution</li>
                  <li>Do not interfere with the Website performance</li>
                </ul>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-slate-900">5. Intellectual Property</h2>
                <p className="mt-4 leading-8 text-slate-600">The Website content, features, and functionality are owned by Object Generator Pro and protected by intellectual property laws.</p>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-slate-900">6. Content Disclaimer</h2>
                <p className="mt-4 leading-8 text-slate-600">Objects are selected randomly from a curated, family-friendly database. We make no guarantees about suitability for specific purposes. Educators should review content before use.</p>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-slate-900">7. Limitation of Liability</h2>
                <p className="mt-4 leading-8 text-slate-600">The Website is provided &quot;as is&quot; without warranties. We shall not be liable for any damages arising from your use of the Website.</p>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-slate-900">8. Advertising</h2>
                <p className="mt-4 leading-8 text-slate-600">The Website may display third-party advertisements. We are not responsible for third-party ad content.</p>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-slate-900">9. Modifications</h2>
                <p className="mt-4 leading-8 text-slate-600">We may modify these Terms at any time. Continued use after changes constitutes acceptance.</p>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-slate-900">10. Contact</h2>
                <p className="mt-4 leading-8 text-slate-600">
                  Questions? Email us at <a href="mailto:hello@objectgenerator.pro" className="font-semibold text-sky-700 underline underline-offset-4 hover:text-sky-600">hello@objectgenerator.pro</a> or visit our <a href="/contact" className="font-semibold text-sky-700 underline underline-offset-4 hover:text-sky-600">contact page</a>.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
