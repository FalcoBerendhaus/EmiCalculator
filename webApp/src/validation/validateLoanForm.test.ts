import { describe, expect, it } from 'vitest'
import { toAmount, toNumber, validateLoanForm } from './validateLoanForm.ts'

describe('validateLoanForm', () => {
  it('accepts valid input', () => {
    const errors = validateLoanForm({ loanAmount: '250000', yearlyInterestRate: '4,5', loanTermYears: '30' })

    expect(errors).toEqual({})
  })

  it('rejects empty input', () => {
    const errors = validateLoanForm({ loanAmount: '', yearlyInterestRate: '', loanTermYears: '' })

    expect(Object.keys(errors)).toEqual(['loanAmount', 'yearlyInterestRate', 'loanTermYears'])
  })

  it('asks for a loan amount when it is empty', () => {
    const errors = validateLoanForm({ loanAmount: ' ', yearlyInterestRate: '5', loanTermYears: '10' })

    expect(errors.loanAmount).toBe('Loan amount is required')
  })

  it('gives a format error for a badly written loan amount', () => {
    const errors = validateLoanForm({ loanAmount: '12.00', yearlyInterestRate: '5', loanTermYears: '10' })

    expect(errors.loanAmount).toMatch(/invalid format/)
  })

  it('rejects a loan amount of zero or less', () => {
    expect(validateLoanForm({ loanAmount: '0', yearlyInterestRate: '5', loanTermYears: '10' }).loanAmount).toBe(
      'Loan amount must be a positive number',
    )
    expect(validateLoanForm({ loanAmount: '-5', yearlyInterestRate: '5', loanTermYears: '10' }).loanAmount).toBe(
      'Loan amount must be a positive number',
    )
  })

  it('accepts a loan amount with 2 decimals', () => {
    const errors = validateLoanForm({ loanAmount: '12.000,50', yearlyInterestRate: '5', loanTermYears: '10' })

    expect(errors.loanAmount).toBeUndefined()
  })

  it('rejects a loan amount with more than 2 decimals', () => {
    const errors = validateLoanForm({ loanAmount: '12,000', yearlyInterestRate: '5', loanTermYears: '10' })

    expect(errors.loanAmount).toBe('Loan amount can have at most 2 decimals')
  })

  it('rejects an interest rate of zero or above 100', () => {
    expect(validateLoanForm({ loanAmount: '1000', yearlyInterestRate: '0', loanTermYears: '10' }).yearlyInterestRate).toBeDefined()
    expect(validateLoanForm({ loanAmount: '1000', yearlyInterestRate: '100.5', loanTermYears: '10' }).yearlyInterestRate).toBeDefined()
  })

  it('rejects a loan term that is not a whole number between 1 and 30', () => {
    expect(validateLoanForm({ loanAmount: '1000', yearlyInterestRate: '5', loanTermYears: '2.5' }).loanTermYears).toBeDefined()
    expect(validateLoanForm({ loanAmount: '1000', yearlyInterestRate: '5', loanTermYears: '31' }).loanTermYears).toBeDefined()
  })
})

describe('toNumber', () => {
  it('reads a comma as decimal separator', () => {
    expect(toNumber('4,5')).toBe(4.5)
  })

  it('returns null for text', () => {
    expect(toNumber('abc')).toBeNull()
  })
})

describe('toAmount', () => {
  it('reads a dot as thousands separator', () => {
    expect(toAmount('12.000')).toBe(12000)
    expect(toAmount('1.250.000')).toBe(1250000)
  })

  it('reads a comma as decimal separator', () => {
    expect(toAmount('12,000')).toBe(12)
    expect(toAmount('12.000,50')).toBe(12000.5)
  })

  it('reads a plain number', () => {
    expect(toAmount('250000')).toBe(250000)
  })

  it('reads a negative amount', () => {
    expect(toAmount('-5')).toBe(-5)
  })

  it('returns null for badly grouped or non-numeric input', () => {
    expect(toAmount('12.00')).toBeNull()
    expect(toAmount('1.2.3')).toBeNull()
    expect(toAmount('abc')).toBeNull()
    expect(toAmount('')).toBeNull()
  })
})
