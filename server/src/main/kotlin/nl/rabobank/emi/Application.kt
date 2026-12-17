package nl.rabobank.emi


import io.ktor.server.application.Application

import io.ktor.server.engine.embeddedServer
import io.ktor.server.netty.Netty
import nl.rabobank.emi.modules.configureCors
import nl.rabobank.emi.modules.configureKoin
import nl.rabobank.emi.modules.configureRouting
import nl.rabobank.emi.modules.configureSerialization
import nl.rabobank.emi.modules.configureStatusPages


fun main() {
    embeddedServer(Netty, port = 8080, module = Application::module).start(wait = true)
}

fun Application.module() {
    configureKoin()
    configureSerialization()
    configureCors()
    configureStatusPages()
    configureRouting()
}
