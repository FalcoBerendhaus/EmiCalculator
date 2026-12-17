export type LoanFormValues = {
  loanAmount: string
  yearlyInterestRate: string
  loanTermYears: string
}

export type LoanFormErrors = Partial<Record<keyof LoanFormValues, string>>

export type EmiRequest = {
  loanAmount: number
  yearlyInterestRate: number
  loanTermYears: number
}

export type EmiResponse = {
  emi: number
}
