package nl.rabobank.emi.features.calculations.contracts

import nl.rabobank.emi.exceptions.InvalidLoanException

object EmiRequestValidator {
    const val MAX_INTEREST_RATE = 100.0
    const val MAX_LOAN_TERM_YEARS = 30

    fun validate(request: EmiRequest) {
        val errors = mutableListOf<String>()

        if (request.loanAmount <= 0) {
            errors.add("Loan amount must be a positive number")
        }
        if (request.yearlyInterestRate <= 0 || request.yearlyInterestRate > MAX_INTEREST_RATE) {
            errors.add("Yearly interest rate must be greater than 0 and at most 100")
        }
        if (request.loanTermYears !in 1..MAX_LOAN_TERM_YEARS) {
            errors.add("Loan term must be between 1 and $MAX_LOAN_TERM_YEARS years")
        }

        if (errors.isNotEmpty()) {
            throw InvalidLoanException(errors)
        }
    }
}