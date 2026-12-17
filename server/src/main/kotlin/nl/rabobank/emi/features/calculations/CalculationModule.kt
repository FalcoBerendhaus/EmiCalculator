package nl.rabobank.emi.features.calculations

import nl.rabobank.emi.features.calculations.service.EmiService
import org.koin.core.module.dsl.singleOf
import org.koin.dsl.module

val calculationModule = module {
    singleOf(::EmiService)
}