package nl.rabobank.emi.exceptions

class InvalidLoanException(val errors: List<String>) : RuntimeException(errors.joinToString())
