package nl.rabobank.emi.modules

import io.ktor.http.HttpHeaders
import io.ktor.http.HttpMethod
import io.ktor.server.application.Application
import io.ktor.server.application.install
import io.ktor.server.plugins.cors.routing.CORS

fun Application.configureCors() {
    install(CORS) {
        allowHost("localhost:5173")
        allowMethod(HttpMethod.Post)
        allowHeader(HttpHeaders.ContentType)
    }
}