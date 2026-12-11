import { useState } from "react";
import {
  Calculator,
  RotateCcw,
  Info,
  AlertCircle,
} from "lucide-react";

import LoanInput from "./LoanInput";
import ResultCard from "./ResultCard";

import { calculateEMI } from "../utils/calculateEMI";
import { validateLoan } from "../utils/validation";

const DEFAULT_VALUES = {
  amount: "500000",
  rate: "10",
  tenure: "5",
  tenureUnit: "years",
};

export default function EMICalculator() {
  const [amount, setAmount] = useState(DEFAULT_VALUES.amount);
  const [rate, setRate] = useState(DEFAULT_VALUES.rate);
  const [tenure, setTenure] = useState(DEFAULT_VALUES.tenure);
  const [tenureUnit, setTenureUnit] = useState(
    DEFAULT_VALUES.tenureUnit
  );

  const errors = validateLoan(
    amount,
    rate,
    tenure,
    tenureUnit
  );

  const isValid = Object.keys(errors).length === 0;

  const tenureMonths =
    tenureUnit === "years"
      ? Number(tenure) * 12
      : Number(tenure);

  const result = isValid
    ? calculateEMI(amount, rate, tenureMonths)
    : null;

  function handleReset() {
    setAmount(DEFAULT_VALUES.amount);
    setRate(DEFAULT_VALUES.rate);
    setTenure(DEFAULT_VALUES.tenure);
    setTenureUnit(DEFAULT_VALUES.tenureUnit);
  }

  function handleUnitChange(unit) {
    if (unit === tenureUnit) return;

    if (
      String(tenure).trim() !== "" &&
      Number.isFinite(Number(tenure))
    ) {
      const converted =
        unit === "months"
          ? Number(tenure) * 12
          : Number(tenure) / 12;

      setTenure(String(converted));
    }

    setTenureUnit(unit);
  }

  return (
    <div className="grid items-start gap-6 lg:grid-cols-2">

      {/* Loan Details */}
      <section className="rounded-2xl border border-slate-200
                          bg-white p-5 shadow-sm sm:p-7">

        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-blue-50 p-3
                            text-blue-800">
              <Calculator size={23} />
            </div>

            <div>
              <h2 className="text-xl font-bold text-blue-950">
                Loan Details
              </h2>
              <p className="text-sm text-slate-500">
                Enter your loan information
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleReset}
            className="flex items-center gap-2 rounded-lg
                       border border-slate-200 px-3 py-2
                       text-sm text-slate-600 transition
                       hover:bg-slate-100"
          >
            <RotateCcw size={15} />
            Reset
          </button>
        </div>

        <div className="mt-9 space-y-9">

          <LoanInput
            id="loan-amount"
            label="Loan Amount"
            value={amount}
            onChange={setAmount}
            min={1000}
            max={100000000}
            step={1000}
            prefix="₹"
            minLabel="₹1,000"
            maxLabel="₹10 Cr"
            error={errors.amount}
          />

          <LoanInput
            id="interest-rate"
            label="Annual Interest Rate"
            value={rate}
            onChange={setRate}
            min={0}
            max={50}
            step={0.1}
            suffix="%"
            minLabel="0%"
            maxLabel="50%"
            error={errors.rate}
          />

          <div className="space-y-4">

            <div className="flex justify-end">
              <div
                className="flex rounded-lg bg-slate-100 p-1"
                role="group"
                aria-label="Tenure unit"
              >
                {["years", "months"].map((unit) => (
                  <button
                    key={unit}
                    type="button"
                    aria-pressed={tenureUnit === unit}
                    onClick={() => handleUnitChange(unit)}
                    className={`rounded-md px-4 py-2 text-xs
                      font-semibold capitalize transition ${
                        tenureUnit === unit
                          ? "bg-blue-900 text-white shadow-sm"
                          : "text-slate-500 hover:text-blue-900"
                      }`}
                  >
                    {unit}
                  </button>
                ))}
              </div>
            </div>

            <LoanInput
              id="loan-tenure"
              label="Loan Tenure"
              value={tenure}
              onChange={setTenure}
              min={tenureUnit === "years" ? 1 / 12 : 1}
              max={tenureUnit === "years" ? 40 : 480}
              step={tenureUnit === "years" ? "any" : 1}
              suffix={tenureUnit === "years" ? "Yr" : "Mo"}
              minLabel="1 Month"
              maxLabel="40 Years"
              error={errors.tenure}
            />

          </div>
        </div>

        <div className="mt-8 flex items-start gap-3
                        rounded-xl border border-blue-100
                        bg-blue-50 p-4">
          <Info
            size={19}
            className="mt-0.5 shrink-0 text-blue-700"
          />

          <p className="text-sm leading-relaxed text-blue-800">
            Your estimated EMI updates automatically as you
            change the loan amount, interest rate or tenure.
            No personal information is required.
          </p>
        </div>

      </section>

      {/* Results */}
      {isValid ? (
        <ResultCard result={result} />
      ) : (
        <section
          role="status"
          className="flex min-h-96 flex-col items-center
                     justify-center rounded-2xl border
                     border-slate-200 bg-white p-8 text-center"
        >
          <AlertCircle size={48} className="text-amber-500" />

          <h2 className="mt-4 text-xl font-bold text-slate-800">
            Check your loan details
          </h2>

          <p className="mt-2 max-w-sm text-sm text-slate-500">
            Please correct the highlighted fields to calculate
            your monthly EMI and repayment summary.
          </p>
        </section>
      )}

    </div>
  );
}
