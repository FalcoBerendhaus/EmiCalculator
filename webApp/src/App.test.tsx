import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'
import App from './App.tsx'
import { ApiError } from './api/apiError.ts'
import { calculateEmi } from './api/emiApi.ts'

vi.mock('./api/emiApi.ts', () => ({
  calculateEmi: vi.fn(),
}))

async function fillForm(loanAmount: string, interestRate: string, loanTerm: string) {
  const user = userEvent.setup()
  await user.type(screen.getByLabelText('Loan amount'), loanAmount)
  await user.type(screen.getByLabelText('Yearly interest rate'), interestRate)
  await user.type(screen.getByLabelText('Loan term'), loanTerm)
  await user.click(screen.getByRole('button', { name: 'Calculate EMI' }))
}

describe('App', () => {
  afterEach(() => {
    vi.clearAllMocks()
  })

  it('shows the emi returned by the server', async () => {
    vi.mocked(calculateEmi).mockResolvedValue(1266.71)
    render(<App />)

    await fillForm('250000', '4.5', '30')

    expect(calculateEmi).toHaveBeenCalledWith({ loanAmount: 250000, yearlyInterestRate: 4.5, loanTermYears: 30 })
    expect(await screen.findByRole('status')).toHaveTextContent('1.266,71')
  })

  it('sends an amount with a thousands separator as a whole number', async () => {
    vi.mocked(calculateEmi).mockResolvedValue(1027.3)
    render(<App />)

    await fillForm('12.000', '5', '1')

    expect(calculateEmi).toHaveBeenCalledWith({ loanAmount: 12000, yearlyInterestRate: 5, loanTermYears: 1 })
  })

  it('disables the button until all fields are valid', async () => {
    const user = userEvent.setup()
    render(<App />)
    const button = screen.getByRole('button', { name: 'Calculate EMI' })

    expect(button).toBeDisabled()

    await user.type(screen.getByLabelText('Loan amount'), '1000')
    await user.type(screen.getByLabelText('Yearly interest rate'), '5')
    expect(button).toBeDisabled()

    await user.type(screen.getByLabelText('Loan term'), '10')
    expect(button).toBeEnabled()
  })

  it('shows no errors before the user has typed', () => {
    render(<App />)

    expect(screen.queryByText('Loan amount must be a positive number')).not.toBeInTheDocument()
  })

  it('shows an error after typing an invalid value, only for that field', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.type(screen.getByLabelText('Loan amount'), '-1')

    expect(screen.getByText('Loan amount must be a positive number')).toBeInTheDocument()
    expect(screen.queryByText(/Interest rate must be/)).not.toBeInTheDocument()
  })

  it('shows the errors returned by the server', async () => {
    vi.mocked(calculateEmi).mockRejectedValue(new ApiError(['Loan amount must be a positive number']))
    render(<App />)

    await fillForm('1000', '5', '10')

    expect(await screen.findByRole('alert')).toHaveTextContent('Loan amount must be a positive number')
  })
})
