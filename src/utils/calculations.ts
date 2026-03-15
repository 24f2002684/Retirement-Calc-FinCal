/**
 * Calculates the expected annual expense at the time of retirement, adjusted for inflation.
 * @param currentExpense Current annual expenses
 * @param inflationRate Expected inflation rate (e.g., 0.05 for 5%)
 * @param yearsToRetirement Number of years until retirement
 * @returns Expected annual expense at retirement
 */
export function calculateRetirementExpense(
  currentExpense: number,
  inflationRate: number,
  yearsToRetirement: number
): number {
  return currentExpense * Math.pow(1 + inflationRate, yearsToRetirement);
}

/**
 * Calculates the total corpus required at the start of retirement to sustain expenses.
 * Uses the Present Value of an Annuity formula.
 * @param annualExpense Expected annual expense at the start of retirement
 * @param postRetirementReturn Expected annual return during retirement (e.g., 0.06 for 6%)
 * @param retirementDuration Expected number of years in retirement
 * @returns Required retirement corpus
 */
export function calculateRetirementCorpus(
  annualExpense: number,
  postRetirementReturn: number,
  retirementDuration: number
): number {
  if (postRetirementReturn === 0) {
    return annualExpense * retirementDuration;
  }
  
  const r = postRetirementReturn;
  const t = retirementDuration;

  // Retirement Corpus = Annual Expense * [(1-(1+r)^-t) / r]
  const annuityFactor = (1 - Math.pow(1 + r, -t)) / r;
  return annualExpense * annuityFactor;
}
