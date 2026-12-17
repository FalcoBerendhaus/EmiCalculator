import { useState, type FormEvent } from 'react'
import type { EmiRequest, LoanFormValues } from '../../types.ts'
import { toAmount, toNumber, validateLoanForm } from '../../validation/validateLoanForm.ts'
import { FormField } from '../FormField/FormField.tsx'
import styles from './EmiForm.module.css'

type EmiFormProps = {
  isLoading: boolean
  onSubmit: (request: EmiRequest) => void
}

type TouchedFields = Record<keyof LoanFormValues, boolean>

const emptyValues: LoanFormValues = {
  loanAmount: '',
  yearlyInterestRate: '',
  loanTermYears: '',
}

const untouchedFields: TouchedFields = {
  loanAmount: false,
  yearlyInterestRate: false,
  loanTermYears: false,
}

export function EmiForm({ isLoading, onSubmit }: EmiFormProps) {
  const [values, setValues] = useState<LoanFormValues>(emptyValues)
  const [touched, setTouched] = useState<TouchedFields>(untouchedFields)

  // Validate on every render, so errors and the button always match the current input.
  const errors = validateLoanForm(values)
  const isValid = Object.keys(errors).length === 0

  function updateField(field: keyof LoanFormValues, value: string) {
    setValues({ ...values, [field]: value })
    setTouched({ ...touched, [field]: true })
  }

  // Only show an error once the user has typed in that field.
  function errorFor(field: keyof LoanFormValues): string | undefined {
    return touched[field] ? errors[field] : undefined
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!isValid) {
      return
    }

    onSubmit({
      loanAmount: toAmount(values.loanAmount)!,
      yearlyInterestRate: toNumber(values.yearlyInterestRate)!,
      loanTermYears: toNumber(values.loanTermYears)!,
    })
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <FormField
        id="loanAmount"
        label="Loan amount"
        suffix="EUR"
        value={values.loanAmount}
        error={errorFor('loanAmount')}
        onChange={(value) => updateField('loanAmount', value)}
      />
      <FormField
        id="yearlyInterestRate"
        label="Yearly interest rate"
        suffix="%"
        value={values.yearlyInterestRate}
        error={errorFor('yearlyInterestRate')}
        onChange={(value) => updateField('yearlyInterestRate', value)}
      />
      <FormField
        id="loanTermYears"
        label="Loan term"
        suffix="years"
        value={values.loanTermYears}
        error={errorFor('loanTermYears')}
        onChange={(value) => updateField('loanTermYears', value)}
      />
      <button className={styles.button} type="submit" disabled={!isValid || isLoading}>
        {isLoading ? 'Calculating…' : 'Calculate EMI'}
      </button>
    </form>
  )
}
