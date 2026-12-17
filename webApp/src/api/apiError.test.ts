import { AxiosError, AxiosHeaders } from 'axios'
import { describe, expect, it } from 'vitest'
import { toApiError } from './apiError.ts'

function axiosErrorWithResponse(status: number, data: unknown): AxiosError {
  const config = { headers: new AxiosHeaders() }
  return new AxiosError('Request failed', undefined, config, undefined, {
    status,
    statusText: '',
    headers: {},
    config,
    data,
  })
}

describe('toApiError', () => {
  it('uses the errors sent by the server', () => {
    const error = toApiError(axiosErrorWithResponse(400, { errors: ['Loan amount must be a positive number'] }))

    expect(error.errors).toEqual(['Loan amount must be a positive number'])
  })

  it('mentions the status when the server sends no errors', () => {
    const error = toApiError(axiosErrorWithResponse(500, 'Internal error'))

    expect(error.errors).toEqual(['Something went wrong (status 500)'])
  })

  it('says the server cannot be reached when there is no response', () => {
    const error = toApiError(new AxiosError('Network Error'))

    expect(error.errors).toEqual(['Could not reach the server. Is it running?'])
  })

  it('gives a general message for other errors', () => {
    expect(toApiError(new Error('boom')).errors).toEqual(['Something went wrong'])
  })
})
