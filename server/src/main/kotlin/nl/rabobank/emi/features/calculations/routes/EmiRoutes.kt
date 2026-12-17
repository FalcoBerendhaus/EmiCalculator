package nl.rabobank.emi.features.calculations.routes

import io.ktor.server.request.receive
import io.ktor.server.response.respond
import io.ktor.server.routing.Route
import io.ktor.server.routing.post
import nl.rabobank.emi.features.calculations.service.EmiService
import nl.rabobank.emi.features.calculations.contracts.EmiRequest
import nl.rabobank.emi.features.calculations.contracts.EmiRequestValidator
import nl.rabobank.emi.features.calculations.contracts.EmiResponse
import org.koin.ktor.ext.inject

fun Route.emiRoutes() {
    val emiService by inject<EmiService>()

    post("/api/emi/calculate") {
        val request = call.receive<EmiRequest>()
        EmiRequestValidator.validate(request)
        val emi = emiService.calculateEmi(request)
        call.respond(EmiResponse(emi))
    }
}
