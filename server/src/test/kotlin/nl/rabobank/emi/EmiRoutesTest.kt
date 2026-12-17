package nl.rabobank.emi

import io.ktor.client.call.body
import io.ktor.client.plugins.contentnegotiation.ContentNegotiation
import io.ktor.client.request.post
import io.ktor.client.request.setBody
import io.ktor.http.ContentType
import io.ktor.http.HttpStatusCode
import io.ktor.http.contentType
import io.ktor.serialization.kotlinx.json.json
import io.ktor.server.testing.ApplicationTestBuilder
import io.ktor.server.testing.testApplication
import nl.rabobank.emi.error.ErrorResponse
import nl.rabobank.emi.features.calculations.contracts.EmiRequest
import nl.rabobank.emi.features.calculations.contracts.EmiResponse
import kotlin.test.Test
import kotlin.test.assertEquals

class EmiRoutesTest {

    private fun ApplicationTestBuilder.jsonClient() = createClient {
        install(ContentNegotiation) { json() }
    }

    @Test
    fun `returns the emi for a valid request`() = testApplication {
        application { module() }

        val response = jsonClient().post("/api/emi/calculate") {
            contentType(ContentType.Application.Json)
            setBody(
                EmiRequest(
                    loanAmount = 100_000.0,
                    yearlyInterestRate = 5.0,
                    loanTermYears = 20
                )
            )
        }

        assertEquals(HttpStatusCode.OK, response.status)
        assertEquals(EmiResponse(659.96), response.body<EmiResponse>())
    }

    @Test
    fun `returns 400 with errors for invalid input`() = testApplication {
        application { module() }

        val response = jsonClient().post("/api/emi/calculate") {
            contentType(ContentType.Application.Json)
            setBody(EmiRequest(loanAmount = -5.0, yearlyInterestRate = 5.0, loanTermYears = 20))
        }

        assertEquals(HttpStatusCode.BadRequest, response.status)
        assertEquals(ErrorResponse(listOf("Loan amount must be a positive number")), response.body<ErrorResponse>())
    }

    @Test
    fun `returns 400 for a body that is not valid json`() = testApplication {
        application { module() }

        val response = jsonClient().post("/api/emi/calculate") {
            contentType(ContentType.Application.Json)
            setBody("""{"loanAmount": "abc"}""")
        }

        assertEquals(HttpStatusCode.BadRequest, response.status)
    }

    @Test
    fun `returns 400 for a loan term that is not a whole number`() = testApplication {
        application { module() }

        val response = jsonClient().post("/api/emi/calculate") {
            contentType(ContentType.Application.Json)
            setBody("""{"loanAmount": 1000, "yearlyInterestRate": 5, "loanTermYears": 2.5}""")
        }

        assertEquals(HttpStatusCode.BadRequest, response.status)
    }
}
