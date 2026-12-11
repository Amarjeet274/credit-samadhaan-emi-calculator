export function validateLoan(amount, rate, tenure, tenureUnit) {
  const errors = {};

  const principal = Number(amount);
  const interestRate = Number(rate);
  const duration = Number(tenure);

  const months =
    tenureUnit === "years" ? duration * 12 : duration;

  if (
    String(amount).trim() === "" ||
    !Number.isFinite(principal)
  ) {
    errors.amount = "Please enter a valid loan amount.";
  } else if (principal < 1000 || principal > 100000000) {
    errors.amount =
      "Loan amount must be between ₹1,000 and ₹10 crore.";
  }

  if (
    String(rate).trim() === "" ||
    !Number.isFinite(interestRate)
  ) {
    errors.rate = "Please enter a valid interest rate.";
  } else if (interestRate < 0 || interestRate > 50) {
    errors.rate = "Interest rate must be between 0% and 50%.";
  }

  if (
    String(tenure).trim() === "" ||
    !Number.isFinite(duration)
  ) {
    errors.tenure = "Please enter a valid loan tenure.";
  } else if (
    months < 1 ||
    months > 480 ||
    !Number.isInteger(months)
  ) {
    errors.tenure =
      "Tenure must be between 1 and 480 whole months.";
  }

  return errors;
}
