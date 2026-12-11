import { ExternalLink, Info } from "lucide-react";

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="mt-12 border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-5 py-7 sm:px-8">

        <div className="flex items-start gap-3">
          <Info size={18} className="mt-1 shrink-0 text-slate-500" />

          <p className="text-xs leading-relaxed text-slate-500">
            Disclaimer: This calculator provides estimates for
            informational purposes only. Actual EMI may vary
            depending on lender policies, processing fees,
            applicable taxes and loan terms. It does not
            guarantee loan approval or credit score improvement.
          </p>
        </div>

        <div className="mt-6 flex flex-wrap items-center
                        justify-between gap-4 border-t
                        border-slate-100 pt-5">

          <p className="text-sm text-slate-500">
            © {CURRENT_YEAR} EMI Calculator.
            Developed by Amarjeet Maurya.
          </p>

          <a
            href="https://github.com/Amarjeet274"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm
                       text-slate-600 hover:text-blue-800"
          >
            <ExternalLink size={18} />
            GitHub
          </a>

        </div>
      </div>
    </footer>
  );
}
