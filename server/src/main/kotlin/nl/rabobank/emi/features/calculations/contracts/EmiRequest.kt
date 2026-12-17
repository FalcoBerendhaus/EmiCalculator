package nl.rabobank.emi.features.calculations.contracts

import kotlinx.serialization.Serializable

@Serializable
data class EmiRequest(
    val loanAmount: Double,
    val yearlyInterestRate: Double,
    val loanTermYears: Int,
)