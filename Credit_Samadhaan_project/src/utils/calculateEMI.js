export function calculateEMI(amount, annualRate, tenureMonths) {
  const principal = Number(amount);
  const monthlyRate = Number(annualRate) / 1200;
  const months = Number(tenureMonths);

  let monthlyEMI;

  // Handle zero-interest loans separately
  if (monthlyRate === 0) {
    monthlyEMI = principal / months;
  } else {
    // Numerically stable EMI formula
    monthlyEMI =
      (principal * monthlyRate) /
      -Math.expm1(-months * Math.log1p(monthlyRate));
  }

  const totalPayment = monthlyEMI * months;
  const totalInterest = Math.max(0, totalPayment - principal);

  return {
    principal,
    monthlyEMI,
    totalInterest,
    totalPayment,
  };
}
