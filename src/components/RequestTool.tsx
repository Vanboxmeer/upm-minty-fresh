const steps = [
  ["Request", "Tell us the app or tool you need."],
  ["Buy hours", "Pay an hourly rate in packages of hours."],
  ["Build in sandbox", "A UPM developer builds it in a private UPM sandbox."],
  ["Review and guide", "View progress and message your developer to steer beta and new versions."],
  ["Hand off", "Choose how it carries on."],
];

const handoffs = [
  ["Take it", "It is yours. Take it and run it."],
  ["Take it, keep us on", "Take it and give UPM access so we keep helping develop it."],
  ["Leave it with us", "We keep it running, and UPM also offers hosting."],
];

const RequestTool = () => (
  <section id="request-a-tool" className="relative py-20 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 overflow-hidden">
    <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full bg-purple-500/20 blur-3xl pointer-events-none" />
    <div className="relative container mx-auto px-4">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <p className="text-sm tracking-widest uppercase text-amber-300 mb-3">Request an app or tool</p>
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Need an app or tool built?</h2>
        <p className="text-gray-300">Buy packages of hours and a UPM developer builds it. Run as many projects at once as you like.</p>
      </div>

      <div className="grid md:grid-cols-5 gap-4 mb-12">
        {steps.map(([t, d], i) => (
          <div key={t} className="rounded-xl p-5 border border-white/10 bg-white/5 hover:border-primary/60 hover:-translate-y-1 transition-all duration-300">
            <div className="text-primary font-bold mb-2">{i + 1}</div>
            <h3 className="font-semibold text-white mb-1">{t}</h3>
            <p className="text-sm text-gray-400">{d}</p>
          </div>
        ))}
      </div>

      <h3 className="text-center text-xl font-semibold text-white mb-6">After the sandbox, you choose</h3>
      <div className="grid md:grid-cols-3 gap-4 mb-10">
        {handoffs.map(([t, d]) => (
          <div key={t} className="rounded-xl p-6 border border-white/10 bg-gradient-to-br from-white/10 to-white/0">
            <h4 className="font-semibold text-white mb-2">{t}</h4>
            <p className="text-sm text-gray-300">{d}</p>
          </div>
        ))}
      </div>

      <div className="text-center">
        <a href="/contact" className="inline-block px-8 py-4 rounded-full bg-primary text-primary-foreground font-semibold hover:opacity-90 hover:scale-105 transition-all">Request an app or tool</a>
        <p className="text-xs text-gray-400 mt-3">Hourly rates and package sizes are shared when you enquire.</p>
      </div>
    </div>
  </section>
);

export default RequestTool;
