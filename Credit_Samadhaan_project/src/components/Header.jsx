import { Calculator, ShieldCheck } from "lucide-react";

export default function Header() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center
                      justify-between px-5 py-5 sm:px-8">

        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-blue-900 p-3 text-white">
            <Calculator size={25} />
          </div>

          <div>
            <h1 className="text-xl font-bold text-blue-950">
              EMI Calculator
            </h1>
            <p className="text-xs text-slate-500">
              Smart Financial Planning
            </p>
          </div>
        </div>

        <div className="hidden items-center gap-2 rounded-full
                        bg-emerald-50 px-4 py-2 text-sm
                        font-medium text-emerald-700 sm:flex">
          <ShieldCheck size={17} />
          Private & Secure
        </div>

      </div>
    </header>
  );
}
