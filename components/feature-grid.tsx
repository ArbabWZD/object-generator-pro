const features = [
  {
    icon: "🎯",
    title: "Unique mode",
    description: "Remove duplicates for cleaner prompts and better classroom activities.",
    gradient: "from-sky-50 to-blue-50"
  },
  {
    icon: "🏷️",
    title: "8 category filters",
    description: "Target household, kitchen, classroom, office, outdoor, sports, tech, and weird objects.",
    gradient: "from-violet-50 to-purple-50"
  },
  {
    icon: "⚡",
    title: "Instant generation",
    description: "Generate up to 12 random objects in one click — no loading, no sign-up required.",
    gradient: "from-amber-50 to-orange-50"
  },
  {
    icon: "📋",
    title: "One-click copy",
    description: "Copy individual objects or the entire list to your clipboard with instant toast feedback.",
    gradient: "from-emerald-50 to-green-50"
  },
  {
    icon: "📱",
    title: "Works everywhere",
    description: "Fully responsive design — works perfectly on phones, tablets, and desktops.",
    gradient: "from-rose-50 to-pink-50"
  },
  {
    icon: "🔍",
    title: "SEO-ready pages",
    description: "Each category has its own optimized URL for long-tail traffic and topical authority.",
    gradient: "from-cyan-50 to-sky-50"
  },
  {
    icon: "🎨",
    title: "Visual emoji cards",
    description: "Beautiful gradient cards with emoji visuals make the experience fun and engaging.",
    gradient: "from-indigo-50 to-violet-50"
  },
  {
    icon: "🆓",
    title: "100% free forever",
    description: "No accounts, no limits, no ads blocking content. Just a clean, premium tool for everyone.",
    gradient: "from-lime-50 to-emerald-50"
  }
];

export function FeatureGrid() {
  return (
    <section className="container-width py-16" id="features">
      <div className="text-center">
        <span className="badge">Why use this tool</span>
        <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-900">
          Everything you need in a random object generator
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-slate-600">
          Built for speed, usability, and creative workflows — whether you&apos;re teaching, drawing, writing, or brainstorming.
        </p>
      </div>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {features.map((feature, index) => (
          <article
            key={feature.title}
            className={`animate-fade-up card group overflow-hidden p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl`}
            style={{ animationDelay: `${index * 60}ms` }}
          >
            <div className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br text-2xl ${feature.gradient}`}>
              {feature.icon}
            </div>
            <h3 className="mt-4 text-xl font-bold text-slate-900">{feature.title}</h3>
            <p className="mt-3 leading-7 text-slate-600">{feature.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
