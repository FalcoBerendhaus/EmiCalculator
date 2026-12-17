package nl.rabobank.emi.features.calculations.contracts

import kotlinx.serialization.Serializable

@Serializable
data class EmiResponse(
    val emi: Double,
)