import axios from 'axios'

type ErrorResponse = {
  errors: string[]
}

export class ApiError extends Error {
  readonly errors: string[]

  constructor(errors: string[]) {
    super(errors.join(', '))
    this.errors = errors
  }
}

// Turns any error from an axios call into an ApiError with messages the user can read.
export function toApiError(error: unknown): ApiError {
  if (!axios.isAxiosError<ErrorResponse>(error)) {
    return new ApiError(['Something went wrong'])
  }
  if (error.response?.data?.errors) {
    return new ApiError(error.response.data.errors)
  }
  if (!error.response) {
    return new ApiError(['Could not reach the server. Is it running?'])
  }
  return new ApiError([`Something went wrong (status ${error.response.status})`])
}
