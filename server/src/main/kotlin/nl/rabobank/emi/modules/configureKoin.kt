package nl.rabobank.emi.modules

import io.ktor.server.application.Application
import io.ktor.server.application.install
import nl.rabobank.emi.features.calculations.calculationModule
import org.koin.ktor.plugin.Koin
import org.koin.logger.slf4jLogger

fun Application.configureKoin() {
    install(Koin) {
        slf4jLogger()
        modules(
            calculationModule
        )
    }
}
