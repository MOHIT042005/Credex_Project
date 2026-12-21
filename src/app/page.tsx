
import Link from "next/link";
export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50">

      {/* NAVIGATION BAR */}
      <nav className="flex items-center justify-between px-6 py-5 md:px-16 bg-white border-b border-slate-200">

        <h1 className="text-2xl font-bold text-indigo-600">
          Credex.
        </h1>

        <div className="hidden md:flex items-center gap-8 text-sm text-slate-600">
          <a href="#features" className="hover:text-indigo-600">
            Features
          </a>

          <a href="#how-it-works" className="hover:text-indigo-600">
            How it works
          </a>

          <a href="#about" className="hover:text-indigo-600">
            About
          </a>
        </div>

        <a
          href="#analyze"
          className="bg-indigo-600 text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-indigo-700 transition"
        >
          Get Started
        </a>

      </nav>

      {/* HERO SECTION */}
      <section className="px-6 py-24 md:py-32 text-center">

        <span className="inline-block bg-indigo-100 text-indigo-700 px-4 py-2 rounded-full text-xs font-bold tracking-wider mb-6">
          INTELLIGENT LLM COST OPTIMIZATION
        </span>

        <h2 className="text-4xl md:text-6xl font-extrabold text-slate-900 max-w-4xl mx-auto leading-tight">
          Stop Overpaying for{" "}
          <span className="text-indigo-600">
            AI APIs.
          </span>
        </h2>

        <p className="mt-7 text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
          Analyze your AI workloads, discover cheaper
          models, and find out how much you could save
          on your monthly LLM spending.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">

          <a
            href="#analyze"
            className="bg-indigo-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-indigo-700 transition shadow-lg shadow-indigo-200"
          >
            Analyze My AI Costs →
          </a>

          <a
            href="#how-it-works"
            className="border border-slate-300 text-slate-700 px-8 py-4 rounded-xl font-semibold hover:bg-slate-100 transition"
          >
            How It Works
          </a>

        </div>

        <p className="mt-5 text-sm text-slate-400">
          Free to use · No login required
        </p>

      </section>

      {/* FEATURES SECTION */}
      <section
        id="features"
        className="px-6 py-20 md:px-16 bg-white"
      >

        <div className="text-center max-w-2xl mx-auto">

          <h2 className="text-3xl font-bold text-slate-900">
            Make Every AI Token Count.
          </h2>

          <p className="mt-4 text-slate-600">
            Identify unnecessary spending and optimize
            your LLM infrastructure with clear recommendations.
          </p>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-14">

          <div className="p-7 border border-slate-200 rounded-2xl hover:shadow-lg transition">
            <div className="text-3xl mb-5">💰</div>

            <h3 className="text-xl font-bold text-slate-900">
              Reduce API Costs
            </h3>

            <p className="mt-3 text-slate-600 leading-relaxed">
              Discover cheaper model alternatives that
              meet your workload&apos;s quality requirements.
            </p>
          </div>

          <div className="p-7 border border-slate-200 rounded-2xl hover:shadow-lg transition">
            <div className="text-3xl mb-5">🧠</div>

            <h3 className="text-xl font-bold text-slate-900">
              Intelligent Optimization
            </h3>

            <p className="mt-3 text-slate-600 leading-relaxed">
              Explore prompt caching, batch processing,
              and smart model routing opportunities.
            </p>
          </div>

          <div className="p-7 border border-slate-200 rounded-2xl hover:shadow-lg transition">
            <div className="text-3xl mb-5">📊</div>

            <h3 className="text-xl font-bold text-slate-900">
              Detailed Cost Reports
            </h3>

            <p className="mt-3 text-slate-600 leading-relaxed">
              Understand your current spending,
              optimization opportunities, and potential savings.
            </p>
          </div>

        </div>

      </section>

      {/* HOW IT WORKS */}
      <section
        id="how-it-works"
        className="px-6 py-20 md:px-16 bg-slate-50"
      >

        <div className="text-center">

          <h2 className="text-3xl font-bold text-slate-900">
            How Credex Works
          </h2>

          <p className="mt-4 text-slate-600">
            Three simple steps to understand your AI expenditure.
          </p>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-14">

          {[
            {
              number: "01",
              title: "Describe Your Workload",
              description:
                "Enter your current models, request volumes, and token usage."
            },
            {
              number: "02",
              title: "Analyze Opportunities",
              description:
                "Our optimizer evaluates model alternatives and pricing strategies."
            },
            {
              number: "03",
              title: "Discover Your Savings",
              description:
                "Get a detailed report showing your current costs and potential savings."
            }
          ].map((step) => (

            <div
              key={step.number}
              className="bg-white p-8 rounded-2xl border border-slate-200"
            >

              <span className="text-indigo-600 text-3xl font-extrabold">
                {step.number}
              </span>

              <h3 className="text-xl font-bold mt-5 text-slate-900">
                {step.title}
              </h3>

              <p className="mt-3 text-slate-600 leading-relaxed">
                {step.description}
              </p>

            </div>

          ))}

        </div>

      </section>

      {/* CALL TO ACTION */}
      <section
        id="analyze"
        className="px-6 py-24 bg-indigo-700 text-center"
      >

        <h2 className="text-3xl md:text-4xl font-bold text-white">
          Ready to Optimize Your AI Spending?
        </h2>

        <p className="mt-5 text-indigo-100 max-w-xl mx-auto">
          Start understanding your LLM costs and
          discover opportunities to spend smarter.
        </p>

        <Link
          href="/analyzer"
          className="inline-flex items-center justify-center rounded-lg bg-indigo-600 px-6 py-3 font-semibold text-white transition hover:bg-indigo-700"
        >
          Start Optimizing Your Costs →
        </Link>

      </section>

      {/* FOOTER */}
      <footer className="px-6 py-8 bg-slate-950 text-center">

        <h2 className="text-xl font-bold text-white">
          Credex.
        </h2>

        <p className="mt-3 text-sm text-slate-400">
          Smarter AI spending starts here.
        </p>

        <p className="mt-5 text-xs text-slate-500">
          © 2026 Credex. All rights reserved.
        </p>

      </footer>

    </main>
  );
}
