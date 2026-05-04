import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy | Object Generator Pro",
  description: "Learn how Object Generator Pro collects, uses, and protects your personal information.",
  path: "/privacy"
});

export default function PrivacyPage() {
  return (
    <>
      <section className="relative overflow-hidden py-16 sm:py-20">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-50 to-white" />
        <div className="container-width relative">
          <div className="mx-auto max-w-3xl">
            <span className="badge">Legal</span>
            <h1 className="mt-5 text-4xl font-black tracking-tight text-slate-900 sm:text-5xl">
              Privacy Policy
            </h1>
            <p className="mt-4 text-lg text-slate-600">Last updated: April 19, 2026</p>
          </div>
        </div>
      </section>

      <section className="container-width pb-20">
        <div className="mx-auto max-w-3xl">
          <div className="card p-8 sm:p-10">
            <div className="space-y-10">
              <div>
                <h2 className="text-2xl font-bold text-slate-900">1. Introduction</h2>
                <p className="mt-4 leading-8 text-slate-600">
                  Welcome to Object Generator Pro (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;). We are committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website objectgenerator.pro, including any other media form, media channel, mobile website, or mobile application related or connected thereto.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-slate-900">2. Information We Collect</h2>
                <h3 className="mt-4 text-lg font-semibold text-slate-800">Information You Provide</h3>
                <p className="mt-2 leading-8 text-slate-600">
                  We may collect information you voluntarily provide when you contact us through our contact form, including your name, email address, and message content.
                </p>
                <h3 className="mt-6 text-lg font-semibold text-slate-800">Automatically Collected Information</h3>
                <p className="mt-2 leading-8 text-slate-600">
                  When you visit our website, we may automatically collect certain information about your device, including your web browser type, IP address, time zone, and some of the cookies that are installed on your device. We refer to this information as &quot;Device Information.&quot;
                </p>
                <p className="mt-3 leading-8 text-slate-600">
                  We collect Device Information using cookies, log files, and web beacons. This information helps us improve our website experience and understand how users interact with our tools.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-slate-900">3. How We Use Your Information</h2>
                <ul className="mt-4 list-disc space-y-3 pl-6 leading-8 text-slate-600">
                  <li>To operate and maintain our website and random object generator tool</li>
                  <li>To respond to your inquiries and provide customer support</li>
                  <li>To improve our website, products, and services</li>
                  <li>To analyze usage patterns and trends to enhance user experience</li>
                  <li>To protect against fraudulent or unauthorized activity</li>
                  <li>To comply with applicable laws and regulations</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-slate-900">4. Cookies and Tracking</h2>
                <p className="mt-4 leading-8 text-slate-600">
                  We use cookies and similar tracking technologies to track activity on our website and hold certain information. Cookies are small data files placed on your device. You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent.
                </p>
                <p className="mt-3 leading-8 text-slate-600">
                  We may use third-party analytics services such as Google Analytics to help us understand how our users engage with the website. These services may use cookies and similar technologies to collect information about your use of our website.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-slate-900">5. Third-Party Services</h2>
                <p className="mt-4 leading-8 text-slate-600">
                  We may display advertisements from third-party advertising networks. These companies may use cookies, web beacons, and similar technologies to collect information about your visits to this and other websites in order to provide relevant advertisements.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-slate-900">6. Data Security</h2>
                <p className="mt-4 leading-8 text-slate-600">
                  We implement appropriate technical and organizational security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the Internet or electronic storage is 100% secure.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-slate-900">7. Your Rights</h2>
                <p className="mt-4 leading-8 text-slate-600">
                  Depending on your location, you may have certain rights regarding your personal data, including the right to access, correct, delete, or port your data. If you are a European resident, you have the right to access personal information we hold about you and to ask that your personal information be corrected, updated, or deleted.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-slate-900">8. Children&apos;s Privacy</h2>
                <p className="mt-4 leading-8 text-slate-600">
                  Our website is intended for general audiences and does not knowingly collect personal information from children under 13. Our random object generator tool can be used by children under adult supervision, but we do not require any personal information to use the tool.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-slate-900">9. Changes to This Policy</h2>
                <p className="mt-4 leading-8 text-slate-600">
                  We may update this privacy policy from time to time to reflect changes in our practices or for other operational, legal, or regulatory reasons. We encourage you to periodically review this page for the latest information on our privacy practices.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-slate-900">10. Contact Us</h2>
                <p className="mt-4 leading-8 text-slate-600">
                  If you have questions or concerns about this Privacy Policy, please contact us at{" "}
                  <a href="mailto:hello@objectgenerator.pro" className="font-semibold text-sky-700 underline underline-offset-4 hover:text-sky-600">
                    hello@objectgenerator.pro
                  </a>{" "}
                  or through our{" "}
                  <a href="/contact" className="font-semibold text-sky-700 underline underline-offset-4 hover:text-sky-600">
                    contact page
                  </a>.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
