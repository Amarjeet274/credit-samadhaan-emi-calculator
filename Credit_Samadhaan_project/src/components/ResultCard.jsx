import { Wallet, TrendingUp, IndianRupee } from "lucide-react";
import LoanChart from "./LoanChart";
import { formatCurrency } from "../utils/formatCurrency";

export default function ResultCard({ result }) {
  const rows = [
    {
      label: "Principal Amount",
      value: result.principal,
      icon: Wallet,
      color: "text-blue-800",
      background: "bg-blue-50",
    },
    {
      label: "Total Interest",
      value: result.totalInterest,
      icon: TrendingUp,
      color: "text-emerald-700",
      background: "bg-emerald-50",
    },
    {
      label: "Total Repayment",
      value: result.totalPayment,
      icon: IndianRupee,
      color: "text-indigo-700",
      background: "bg-indigo-50",
    },
  ];

  return (
    <section className="rounded-2xl border border-slate-200
                        bg-white p-5 shadow-sm sm:p-7">

      <h2 className="text-xl font-bold text-blue-950">
        Repayment Summary
      </h2>

      <p className="mt-1 text-sm text-slate-500">
        Understand your estimated loan repayment.
      </p>

      <LoanChart result={result} />

      <div className="mt-7 space-y-3" aria-live="polite">
        {rows.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.label}
              className="flex items-center justify-between
                         gap-3 rounded-xl bg-slate-50 p-3"
            >
              <div className="flex items-center gap-3">

                <div
                  className={`rounded-lg p-2
                    ${item.background} ${item.color}`}
                >
                  <Icon size={18} />
                </div>

                <span className="text-sm text-slate-600">
                  {item.label}
                </span>

              </div>

              <span className="text-right text-sm
                               font-bold text-slate-900">
                {formatCurrency(item.value, 2)}
              </span>
            </div>
          );
        })}

        <div className="rounded-xl bg-blue-950 p-5 text-white">
          <p className="text-sm text-blue-200">
            Estimated Monthly EMI
          </p>

          <p className="mt-1 text-3xl font-bold">
            {formatCurrency(result.monthlyEMI, 2)}
          </p>
        </div>
      </div>

    </section>
  );
}
