package nl.rabobank.emi.modules

import io.ktor.http.HttpStatusCode
import io.ktor.server.application.Application
import io.ktor.server.application.install
import io.ktor.server.plugins.BadRequestException
import io.ktor.server.plugins.statuspages.StatusPages
import io.ktor.server.response.respond
import nl.rabobank.emi.error.ErrorResponse
import nl.rabobank.emi.exceptions.InvalidLoanException

fun Application.configureStatusPages() {
    install(StatusPages) {
        exception<InvalidLoanException> { call, cause ->
            call.respond(HttpStatusCode.BadRequest, ErrorResponse(cause.errors))
        }
        exception<BadRequestException> { call, _ ->
            call.respond(HttpStatusCode.BadRequest,
                ErrorResponse(listOf("Request body is missing or not valid JSON"))
            )
        }
        exception<Throwable> { call, cause ->
            call.application.environment.log.error("Unexpected error", cause)
            call.respond(HttpStatusCode.InternalServerError,
                ErrorResponse(listOf("Something went wrong, please try again later"))
            )
        }
    }
}