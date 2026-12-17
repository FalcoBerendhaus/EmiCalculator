package nl.rabobank.emi.error

import kotlinx.serialization.Serializable

@Serializable
data class ErrorResponse(
    val errors: List<String>,
)