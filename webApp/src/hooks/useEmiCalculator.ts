import { useState } from 'react'
import { ApiError } from '../api/apiError.ts'
import { calculateEmi } from '../api/emiApi.ts'
import type { EmiRequest } from '../types.ts'

export function useEmiCalculator() {
  const [emi, setEmi] = useState<number | null>(null)
  const [errors, setErrors] = useState<string[]>([])
  const [isLoading, setIsLoading] = useState(false)

  async function calculate(request: EmiRequest) {
    setIsLoading(true)
    setErrors([])
    setEmi(null)

    try {
      setEmi(await calculateEmi(request))
    } catch (error) {
      setErrors(error instanceof ApiError ? error.errors : ['Something went wrong'])
    } finally {
      setIsLoading(false)
    }
  }

  return { emi, errors, isLoading, calculate }
}
