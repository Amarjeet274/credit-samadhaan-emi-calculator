import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

import { formatCurrency } from "../utils/formatCurrency";

const COLORS = ["#1e40af", "#10b981"];

export default function LoanChart({ result }) {
  const data = [
    {
      name: "Principal Amount",
      value: result.principal,
    },
    {
      name: "Total Interest",
      value: result.totalInterest,
    },
  ];

  return (
    <div>
      <div
        className="relative h-64 w-full"
        role="img"
        aria-label={`Loan repayment breakdown:
          principal ${formatCurrency(result.principal)},
          interest ${formatCurrency(result.totalInterest)}`}
      >
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius={85}
              outerRadius={110}
              startAngle={90}
              endAngle={-270}
              paddingAngle={result.totalInterest > 0 ? 3 : 0}
              stroke="none"
              isAnimationActive={false}
            >
              {data.map((entry, index) => (
                <Cell
                  key={entry.name}
                  fill={COLORS[index]}
                />
              ))}
            </Pie>

            <Tooltip
              formatter={(value) => formatCurrency(value, 2)}
            />
          </PieChart>
        </ResponsiveContainer>

        <div className="pointer-events-none absolute inset-0
                        flex flex-col items-center justify-center">
          <p className="text-xs font-medium text-slate-500">
            MONTHLY EMI
          </p>

          <p className="mt-1 text-2xl font-bold text-blue-950">
            {formatCurrency(result.monthlyEMI)}
          </p>

          <p className="text-xs text-slate-400">
            per month
          </p>
        </div>
      </div>

      <div className="flex flex-wrap justify-center gap-5 text-xs">

        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-blue-800" />
          Principal
        </div>

        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-emerald-500" />
          Interest
        </div>

      </div>
    </div>
  );
}
