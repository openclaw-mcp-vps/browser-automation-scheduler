export default function Home() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-20">
      {/* Hero */}
      <section className="text-center mb-20">
        <div className="inline-block bg-[#58a6ff]/10 text-[#58a6ff] text-sm font-medium px-3 py-1 rounded-full mb-6">
          For QA Engineers &amp; Web Scrapers
        </div>
        <h1 className="text-4xl font-bold text-white mb-4 leading-tight">
          Schedule &amp; Monitor<br />Browser Automation Tasks
        </h1>
        <p className="text-[#8b949e] text-lg mb-8 max-w-xl mx-auto">
          Run Puppeteer and Playwright scripts on a schedule. Monitor execution in real time and get instant alerts with screenshot debugging when something breaks.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors"
        >
          Get Started — $25/mo
        </a>
        <div className="mt-8 grid grid-cols-3 gap-6 text-center">
          <div>
            <div className="text-2xl font-bold text-white">Cron</div>
            <div className="text-[#8b949e] text-sm">Flexible scheduling</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-white">Screenshots</div>
            <div className="text-[#8b949e] text-sm">On failure capture</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-white">Alerts</div>
            <div className="text-[#8b949e] text-sm">Instant notifications</div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="border border-[#58a6ff] rounded-xl p-8 max-w-sm mx-auto bg-[#161b22]">
          <div className="text-[#58a6ff] font-semibold text-sm mb-2">Pro Plan</div>
          <div className="text-4xl font-bold text-white mb-1">$25<span className="text-lg font-normal text-[#8b949e]">/mo</span></div>
          <p className="text-[#8b949e] text-sm mb-6">Everything you need to automate and monitor browser tasks at scale.</p>
          <ul className="space-y-3 mb-8">
            {[
              "Unlimited scheduled jobs",
              "Puppeteer &amp; Playwright support",
              "Screenshot capture on failure",
              "Email &amp; webhook alerts",
              "Job history &amp; logs",
              "Redis-backed job queue"
            ].map((feature, i) => (
              <li key={i} className="flex items-center gap-3 text-sm">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span dangerouslySetInnerHTML={{ __html: feature }} />
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block text-center bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-6 py-3 rounded-lg transition-colors"
          >
            Start Automating
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-6">
          <div className="border border-[#30363d] rounded-lg p-6 bg-[#161b22]">
            <h3 className="font-semibold text-white mb-2">Which automation frameworks are supported?</h3>
            <p className="text-[#8b949e] text-sm">Both Puppeteer and Playwright are fully supported. Upload your existing scripts and schedule them without any changes.</p>
          </div>
          <div className="border border-[#30363d] rounded-lg p-6 bg-[#161b22]">
            <h3 className="font-semibold text-white mb-2">How does failure alerting work?</h3>
            <p className="text-[#8b949e] text-sm">When a job fails, the system captures a screenshot at the point of failure and sends an alert via email or webhook with the screenshot attached for instant debugging.</p>
          </div>
          <div className="border border-[#30363d] rounded-lg p-6 bg-[#161b22]">
            <h3 className="font-semibold text-white mb-2">Can I use cron expressions for scheduling?</h3>
            <p className="text-[#8b949e] text-sm">Yes. Full cron expression support lets you schedule jobs at any interval — from every minute to once a month — with a visual cron builder included.</p>
          </div>
        </div>
      </section>

      <footer className="text-center text-[#8b949e] text-sm">
        &copy; {new Date().getFullYear()} Browser Automation Scheduler. All rights reserved.
      </footer>
    </main>
  );
}
