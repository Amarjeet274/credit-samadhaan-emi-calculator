import { ShieldCheck, Zap, Calculator } from "lucide-react";

import Header from "./components/Header";
import EMICalculator from "./components/EMICalculator";
import Footer from "./components/Footer";

export default function App() {
  const features = [
    {
      icon: Calculator,
      title: "Accurate Calculations",
      description: "Standard reducing-balance EMI formula.",
    },
    {
      icon: Zap,
      title: "Instant Results",
      description: "Real-time updates as you adjust loan details.",
    },
    {
      icon: ShieldCheck,
      title: "Privacy First",
      description: "Calculations happen entirely in your browser.",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />

      <section className="bg-gradient-to-br from-blue-950
                          via-blue-900 to-blue-800 text-white">

        <div className="mx-auto max-w-7xl px-5 py-14
                        text-center sm:px-8 sm:py-16">

          <span className="inline-flex items-center gap-2
                           rounded-full border border-white/20
                           bg-white/10 px-4 py-2 text-xs">
            <Calculator size={15} />
            Financial Planning Tool
          </span>

          <h1 className="mt-5 text-3xl font-bold tracking-tight
                         sm:text-5xl">
            Loan EMI Calculator
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-sm
                        leading-relaxed text-blue-100 sm:text-lg">
            Plan your finances with confidence. Calculate your
            monthly instalments, total interest and overall
            loan repayment instantly.
          </p>

        </div>
      </section>

      <main className="mx-auto max-w-7xl px-5 py-8 sm:px-8">

        <EMICalculator />

        <section className="mt-8 grid gap-4 md:grid-cols-3">

          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <article
                key={feature.title}
                className="rounded-xl border border-slate-200
                           bg-white p-5 shadow-sm"
              >
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-blue-50 p-3
                                  text-blue-800">
                    <Icon size={21} />
                  </div>

                  <h2 className="font-semibold text-blue-950">
                    {feature.title}
                  </h2>
                </div>

                <p className="mt-3 text-sm text-slate-500">
                  {feature.description}
                </p>
              </article>
            );
          })}

        </section>

      </main>

      <Footer />
    </div>
  );
}
