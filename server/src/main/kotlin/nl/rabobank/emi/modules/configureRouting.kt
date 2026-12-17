package nl.rabobank.emi.modules

import io.ktor.server.application.Application
import io.ktor.server.routing.routing
import nl.rabobank.emi.features.calculations.routes.emiRoutes

fun Application.configureRouting() {
    routing {
        emiRoutes()
    }
}