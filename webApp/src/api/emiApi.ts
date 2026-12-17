import type { EmiRequest, EmiResponse } from '../types.ts'
import { apiClient } from './apiClient.ts'
import { toApiError } from './apiError.ts'

export async function calculateEmi(request: EmiRequest): Promise<number> {
  try {
    const response = await apiClient.post<EmiResponse>('/emi/calculate', request)
    return response.data.emi
  } catch (error) {
    throw toApiError(error)
  }
}
