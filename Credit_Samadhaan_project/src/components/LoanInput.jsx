export default function LoanInput({
  id,
  label,
  value,
  onChange,
  min,
  max,
  step = 1,
  prefix,
  suffix,
  minLabel,
  maxLabel,
  error,
}) {
  const numericValue = Number(value);

  const sliderValue = Number.isFinite(numericValue)
    ? Math.min(max, Math.max(min, numericValue))
    : min;

  const progress = ((sliderValue - min) / (max - min)) * 100;

  return (
    <div className="space-y-3">

      <div className="flex flex-wrap items-center
                      justify-between gap-3">

        <label
          htmlFor={id}
          className="text-sm font-semibold text-slate-700"
        >
          {label}
        </label>

        <div
          className={`flex w-40 items-center rounded-lg border
            bg-slate-50 px-3 py-2 focus-within:ring-2
            focus-within:ring-blue-200 ${
              error ? "border-red-500" : "border-slate-200"
            }`}
        >
          {prefix && (
            <span className="mr-1 text-slate-500">
              {prefix}
            </span>
          )}

          <input
            id={id}
            type="number"
            value={value}
            min={min}
            max={max}
            step={step}
            onChange={(e) => onChange(e.target.value)}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? `${id}-error` : undefined}
            className="w-full bg-transparent text-right
                       font-semibold text-blue-950 outline-none"
          />

          {suffix && (
            <span className="ml-1 text-sm text-slate-500">
              {suffix}
            </span>
          )}
        </div>
      </div>

      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={sliderValue}
        aria-label={`${label} slider`}
        onChange={(e) => onChange(e.target.value)}
        style={{
          background: `linear-gradient(
            to right,
            #1e40af 0%,
            #1e40af ${progress}%,
            #e2e8f0 ${progress}%,
            #e2e8f0 100%
          )`,
        }}
        className="loan-slider w-full"
      />

      <div className="flex justify-between text-xs text-slate-500">
        <span>{minLabel ?? min}</span>
        <span>{maxLabel ?? max}</span>
      </div>

      {error && (
        <p
          id={`${id}-error`}
          role="alert"
          className="text-sm text-red-600"
        >
          {error}
        </p>
      )}

    </div>
  );
}
