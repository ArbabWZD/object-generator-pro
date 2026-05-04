import { faqs } from "@/lib/data";

export function FAQSection() {
  return (
    <section className="container-width py-16" id="faq">
      <div className="mx-auto max-w-3xl text-center">
        <span className="badge">FAQ</span>
        <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-900">
          Frequently asked questions
        </h2>
        <p className="mt-3 text-slate-600">
          Everything you need to know about the random object generator tool.
        </p>
      </div>

      <div className="mx-auto mt-10 grid max-w-3xl gap-4">
        {faqs.map((faq, index) => (
          <details
            key={faq.question}
            className="animate-fade-up card group overflow-hidden"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <summary className="flex cursor-pointer list-none items-center gap-4 px-6 py-5 text-lg font-semibold text-slate-900 transition-colors hover:text-sky-700">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sky-50 text-sm font-bold text-sky-700">
                {index + 1}
              </span>
              <span className="flex-1">{faq.question}</span>
            </summary>
            <div className="border-t border-slate-100 px-6 py-5">
              <p className="pl-12 leading-7 text-slate-600">{faq.answer}</p>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
