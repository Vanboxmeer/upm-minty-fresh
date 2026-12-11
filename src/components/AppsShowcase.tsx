import spinquestIcon from "@/assets/apps/spinquest-logo.png";
import readingRaceIcon from "@/assets/apps/reading-race.png";
import everythingNightlifeIcon from "@/assets/apps/everything-nightlife-mark.svg";
import fullmediaAlchemistIcon from "@/assets/apps/fullmedia-alchemist.svg";
import coachDrillsIcon from "@/assets/apps/coachdrills.svg";

const featured = [
  {
    name: "Reading Race",
    tag: "Innovative",
    line: "The competitive AI EPUB reader. Race through books with friends and enjoy immersive scene changes.",
    url: "https://readingrace.com/",
    icon: readingRaceIcon,
    glow: "from-rose-500/30 to-red-500/10",
  },
  {
    name: "SpinQuest",
    tag: "Innovative",
    line: "Activity and adventure randomizers with quests for brand communities, plus multiplayer mini games.",
    url: "https://spinquest.app/",
    icon: spinquestIcon,
    glow: "from-purple-500/30 to-pink-500/10",
  },
];

const more = [
  { name: "Everything Nightlife", line: "Global event and ticket hub, linked straight to official sellers.", url: "https://everythingnightlife.com", icon: everythingNightlifeIcon },
  { name: "CoachDrills", line: "Youth sport practice planner for coaches, players and parents.", url: "https://coachdrills.app", icon: coachDrillsIcon },
  { name: "Fullmedia Alchemist", line: "Social content app with an agentic brand assistant.", url: "https://www.fullmediaalchemist.com/", icon: fullmediaAlchemistIcon },
  { name: "Alchemist Reach", line: "Outreach, deals and coverage tool inside Alchemist.", url: "/alchemist-reach", icon: fullmediaAlchemistIcon },
];

const AppsShowcase = () => (
  <section id="built-by-upm" className="relative py-20 bg-slate-950 overflow-hidden">
    <style>{`
@keyframes appsFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
.apps-float{animation:appsFloat 5s ease-in-out infinite}
@media (prefers-reduced-motion:reduce){.apps-float{animation:none}}
`}</style>
    <div className="absolute -top-24 left-1/4 w-96 h-96 rounded-full bg-primary/20 blur-3xl pointer-events-none" />
    <div className="relative container mx-auto px-4">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <p className="text-sm tracking-widest uppercase text-amber-300 mb-3">Built by UPM</p>
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Apps and games we have built and shipped</h2>
        <p className="text-gray-300">We build apps and games, then get them noticed. Here is what is live today.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        {featured.map((a, i) => (
          <a key={a.name} href={a.url} target="_blank" rel="noopener noreferrer"
             className={`group relative rounded-2xl p-8 border border-white/10 bg-gradient-to-br ${a.glow} hover:border-white/30 hover:-translate-y-1 transition-all duration-300`}>
            <span className="absolute top-4 right-4 text-xs px-3 py-1 rounded-full bg-amber-400/20 text-amber-200 border border-amber-300/30">{a.tag}</span>
            <img src={a.icon} alt={`${a.name} logo`} className="apps-float h-20 w-20 rounded-2xl object-contain bg-white/10 p-2 mb-5" style={{ animationDelay: `${i * 0.6}s` }} />
            <h3 className="text-2xl font-bold text-white mb-2">{a.name}</h3>
            <p className="text-gray-300">{a.line}</p>
            <span className="inline-block mt-4 text-primary group-hover:translate-x-1 transition-transform">Visit {a.name} →</span>
          </a>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {more.map((a) => (
          <a key={a.name} href={a.url} {...(a.url.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
             className="group rounded-xl p-5 border border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/30 hover:-translate-y-1 transition-all duration-300">
            <img src={a.icon} alt={`${a.name} logo`} className="h-12 w-12 rounded-xl object-contain bg-white/10 p-1.5 mb-3" />
            <h3 className="font-semibold text-white mb-1">{a.name}</h3>
            <p className="text-sm text-gray-400">{a.line}</p>
          </a>
        ))}
      </div>

      <div className="text-center mt-10">
        <a href="/our-products" className="text-primary hover:underline">See all apps →</a>
      </div>
    </div>
  </section>
);

export default AppsShowcase;
