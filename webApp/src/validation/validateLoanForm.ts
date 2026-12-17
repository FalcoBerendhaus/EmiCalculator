import type { LoanFormErrors, LoanFormValues } from '../types.ts'

export const MAX_INTEREST_RATE = 100
export const MAX_LOAN_TERM_YEARS = 30
export const MAX_LOAN_AMOUNT_DECIMALS = 2

export function validateLoanForm(values: LoanFormValues): LoanFormErrors {
  const errors: LoanFormErrors = {}

  const loanAmount = toAmount(values.loanAmount)
  const yearlyInterestRate = toNumber(values.yearlyInterestRate)
  const loanTermYears = toNumber(values.loanTermYears)

  if (values.loanAmount.trim() === '') {
    errors.loanAmount = 'Loan amount is required'
  } else if (loanAmount === null) {
    errors.loanAmount = 'Loan amount has an invalid format, use for example 12.000 or 12.000,50'
  } else if (loanAmount <= 0) {
    errors.loanAmount = 'Loan amount must be a positive number'
  } else if (countDecimals(values.loanAmount) > MAX_LOAN_AMOUNT_DECIMALS) {
    errors.loanAmount = `Loan amount can have at most ${MAX_LOAN_AMOUNT_DECIMALS} decimals`
  }

  if (yearlyInterestRate === null || yearlyInterestRate <= 0 || yearlyInterestRate > MAX_INTEREST_RATE) {
    errors.yearlyInterestRate = `Interest rate must be greater than 0 and at most ${MAX_INTEREST_RATE}`
  }

  if (
    loanTermYears === null ||
    !Number.isInteger(loanTermYears) ||
    loanTermYears < 1 ||
    loanTermYears > MAX_LOAN_TERM_YEARS
  ) {
    errors.loanTermYears = `Loan term must be a whole number between 1 and ${MAX_LOAN_TERM_YEARS} years`
  }

  return errors
}

// Reads an amount in Dutch notation: a dot groups thousands, a comma starts the decimals.
// "12.000" is 12000, "12,000" is 12, "12.000,50" is 12000.5 and "-5" is -5.
// Returns null when the input is empty or not written that way.
export function toAmount(value: string): number | null {
  const trimmed = value.trim()
  const dutchAmount = /^-?(\d{1,3}(\.\d{3})+|\d+)(,\d+)?$/
  if (!dutchAmount.test(trimmed)) {
    return null
  }
  return Number(trimmed.replaceAll('.', '').replace(',', '.'))
}

// Counts the digits after the decimal comma of an amount in Dutch notation.
function countDecimals(amount: string): number {
  const decimals = amount.trim().split(',')[1]
  return decimals ? decimals.length : 0
}

// Returns null for empty or non-numeric input. Accepts a comma as decimal separator.
export function toNumber(value: string): number | null {
  const trimmed = value.trim().replace(',', '.')
  if (trimmed === '') {
    return null
  }
  const number = Number(trimmed)
  return Number.isFinite(number) ? number : null
}
