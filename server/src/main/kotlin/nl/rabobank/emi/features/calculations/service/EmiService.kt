package nl.rabobank.emi.features.calculations.service

import nl.rabobank.emi.features.calculations.contracts.EmiRequest
import java.math.BigDecimal
import java.math.RoundingMode
import kotlin.math.pow



class EmiService {

    /**
     * EMI = P x R x (1+R)^N / [(1+R)^N - 1]
     * P = loan amount, R = monthly interest rate, N = loan term in months.
     */
    fun calculateEmi(request: EmiRequest): Double {
        val p = request.loanAmount
        val r = request.yearlyInterestRate / 12 / 100
        val n = request.loanTermYears * 12

        if (r == 0.0) { return roundToCents(p / n) }

        val growth = (1 + r).pow(n)
        val emi = p * r * growth / (growth - 1)

        return roundToCents(emi)
    }

    private fun roundToCents(value: Double): Double =
        BigDecimal(value).setScale(2, RoundingMode.HALF_UP).toDouble()
}
