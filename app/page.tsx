export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9] font-sans">

      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block bg-[#58a6ff]/10 text-[#58a6ff] text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-6">
          Education Tech
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight mb-5">
          Stop Panicking.<br />
          <span className="text-[#58a6ff]">Start Managing.</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          Student Deadline Panic Meter tracks your assignments, measures your real-time stress, and schedules smart breaks — so you hit every deadline without burning out.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold text-base px-8 py-3 rounded-lg transition-colors"
        >
          Get Started — $8/mo
        </a>
        <p className="mt-4 text-sm text-[#8b949e]">Cancel anytime. No hidden fees.</p>

        {/* Stress meter visual */}
        <div className="mt-14 bg-[#161b22] border border-[#30363d] rounded-xl p-6 text-left">
          <p className="text-xs text-[#8b949e] uppercase tracking-widest mb-3">Live Panic Level</p>
          <div className="flex items-center gap-4 mb-2">
            <span className="text-2xl font-bold text-[#58a6ff]">62%</span>
            <span className="text-sm text-[#8b949e]">Moderate — take a 10-min break now</span>
          </div>
          <div className="w-full bg-[#30363d] rounded-full h-3">
            <div className="bg-[#58a6ff] h-3 rounded-full" style={{width: "62%"}}></div>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-3 text-center">
            <div className="bg-[#0d1117] rounded-lg p-3">
              <p className="text-lg font-bold text-white">4</p>
              <p className="text-xs text-[#8b949e]">Deadlines this week</p>
            </div>
            <div className="bg-[#0d1117] rounded-lg p-3">
              <p className="text-lg font-bold text-white">2</p>
              <p className="text-xs text-[#8b949e]">Breaks scheduled</p>
            </div>
            <div className="bg-[#0d1117] rounded-lg p-3">
              <p className="text-lg font-bold text-white">A-</p>
              <p className="text-xs text-[#8b949e]">Avg completion rate</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 text-center shadow-lg shadow-[#58a6ff]/10">
          <p className="text-xs text-[#58a6ff] uppercase tracking-widest font-semibold mb-2">Pro Plan</p>
          <p className="text-5xl font-extrabold text-white mb-1">$8</p>
          <p className="text-sm text-[#8b949e] mb-6">per month</p>
          <ul className="text-sm text-[#c9d1d9] space-y-3 text-left mb-8">
            {[
              "Unlimited deadline tracking",
              "Real-time stress meter",
              "AI-powered break scheduler",
              "Burnout risk alerts",
              "Calendar sync (Google & iCal)",
              "Parent progress dashboard"
            ].map((f) => (
              <li key={f} className="flex items-center gap-2">
                <span className="text-[#58a6ff] font-bold">✓</span> {f}
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors"
          >
            Start Free Trial
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {[
            {
              q: "How does the stress meter work?",
              a: "You log quick daily check-ins (takes under 30 seconds). Our algorithm combines your deadline proximity, workload density, and self-reported energy to calculate a real-time panic score."
            },
            {
              q: "Can parents see my progress?",
              a: "Yes. Parents get a read-only dashboard showing completion rates and burnout risk — no private notes or stress details, just the big picture."
            },
            {
              q: "What if I want to cancel?",
              a: "Cancel anytime from your account settings. You keep access until the end of your billing period with no questions asked."
            }
          ].map(({ q, a }) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <p className="font-semibold text-white mb-2">{q}</p>
              <p className="text-sm text-[#8b949e]">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-xs text-[#8b949e] pb-8">
        &copy; {new Date().getFullYear()} Student Deadline Panic Meter. All rights reserved.
      </footer>
    </main>
  );
}
