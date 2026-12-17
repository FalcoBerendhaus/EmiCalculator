package nl.rabobank.emi

import nl.rabobank.emi.exceptions.InvalidLoanException
import nl.rabobank.emi.features.calculations.contracts.EmiRequest
import nl.rabobank.emi.features.calculations.contracts.EmiRequestValidator
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith

class EmiRequestValidatorTest {

    @Test
    fun `accepts a valid request`() {
        EmiRequestValidator.validate(
            EmiRequest(
                loanAmount = 1000.0,
                yearlyInterestRate = 5.0,
                loanTermYears = 30
            )
        )
    }

    @Test
    fun `rejects a loan amount of zero`() {
        val exception = assertFailsWith<InvalidLoanException> {
            EmiRequestValidator.validate(
                EmiRequest(
                    loanAmount = 0.0,
                    yearlyInterestRate = 5.0,
                    loanTermYears = 20
                )
            )
        }

        assertEquals(listOf("Loan amount must be a positive number"), exception.errors)
    }

    @Test
    fun `rejects an interest rate of zero`() {
        assertFailsWith<InvalidLoanException> {
            EmiRequestValidator.validate(
                EmiRequest(
                    loanAmount = 1000.0,
                    yearlyInterestRate = 0.0,
                    loanTermYears = 20
                )
            )
        }
    }

    @Test
    fun `rejects an interest rate above 100`() {
        assertFailsWith<InvalidLoanException> {
            EmiRequestValidator.validate(
                EmiRequest(
                    loanAmount = 1000.0,
                    yearlyInterestRate = 100.5,
                    loanTermYears = 20
                )
            )
        }
    }

    @Test
    fun `rejects a loan term above 30 years`() {
        assertFailsWith<InvalidLoanException> {
            EmiRequestValidator.validate(
                EmiRequest(
                    loanAmount = 1000.0,
                    yearlyInterestRate = 5.0,
                    loanTermYears = 31
                )
            )
        }
    }

    @Test
    fun `returns all validation errors at once`() {
        val exception = assertFailsWith<InvalidLoanException> {
            EmiRequestValidator.validate(
                EmiRequest(
                    loanAmount = -1.0,
                    yearlyInterestRate = -1.0,
                    loanTermYears = 0
                )
            )
        }

        assertEquals(3, exception.errors.size)
    }
}
