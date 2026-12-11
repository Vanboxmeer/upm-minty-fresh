const modules = [
  { name: "Content", line: "Social content for your brand's own accounts: on-brand posts, fully designed, on your schedule.", url: "/media-for-brands" },
  { name: "Reach", line: "Outreach for creators and outlets: shortlists, first drafts, and replies and deals tracked to a close.", url: "/alchemist-reach" },
];

const brands = [
  ["Reading Race", "Posts and outreach to book communities and reading creators."],
  ["SpinQuest", "Quest and destination content, with outreach to community builders."],
  ["Everything Nightlife", "Event content for each city, with outreach to promoters and venues."],
  ["UPM", "Content and Reach sit behind our own managed campaigns."],
];

const ModulesShowcase = () => (
  <section id="content-and-reach" className="relative py-20 bg-slate-900 overflow-hidden">
    <div className="relative container mx-auto px-4">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <p className="text-sm tracking-widest uppercase text-amber-300 mb-3">Fullmedia Alchemist</p>
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Content and Reach support every brand above</h2>
        <p className="text-gray-300">Two modules inside Fullmedia Alchemist, available to anyone at affordable rates.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-10">
        {modules.map((m) => (
          <a key={m.name} href={m.url} className="group rounded-2xl p-8 border border-white/10 bg-gradient-to-br from-emerald-500/20 to-amber-500/10 hover:border-white/30 hover:-translate-y-1 transition-all duration-300">
            <h3 className="text-2xl font-bold text-white mb-2">{m.name}</h3>
            <p className="text-gray-300">{m.line}</p>
            <span className="inline-block mt-4 text-primary group-hover:translate-x-1 transition-transform">Learn about {m.name} →</span>
          </a>
        ))}
      </div>

      <h3 className="text-center text-xl font-semibold text-white mb-6">How they help each brand</h3>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {brands.map(([b, d]) => (
          <div key={b} className="rounded-xl p-5 border border-white/10 bg-white/5">
            <h4 className="font-semibold text-white mb-1">{b}</h4>
            <p className="text-sm text-gray-400">{d}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default ModulesShowcase;
