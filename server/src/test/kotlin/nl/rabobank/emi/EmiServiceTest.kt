package nl.rabobank.emi

import nl.rabobank.emi.features.calculations.service.EmiService
import nl.rabobank.emi.features.calculations.contracts.EmiRequest
import kotlin.test.Test
import kotlin.test.assertEquals

class EmiServiceTest {

    private val emiService = EmiService()

    @Test
    fun `calculates emi for a valid loan`() {
        val emi = emiService.calculateEmi(
            EmiRequest(
                loanAmount = 100_000.0,
                yearlyInterestRate = 5.0,
                loanTermYears = 20
            )
        )

        assertEquals(659.96, emi)
    }

    @Test
    fun `calculates emi for a one year loan`() {
        val emi = emiService.calculateEmi(
            EmiRequest(
                loanAmount = 12_000.0,
                yearlyInterestRate = 12.0,
                loanTermYears = 1
            )
        )

        assertEquals(1066.19, emi)
    }
}
