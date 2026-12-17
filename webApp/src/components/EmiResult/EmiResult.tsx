import styles from './EmiResult.module.css'

type EmiResultProps = {
  emi: number | null
  errors: string[]
}

const currencyFormatter = new Intl.NumberFormat('nl-NL', {
  style: 'currency',
  currency: 'EUR',
})

export function EmiResult({ emi, errors }: EmiResultProps) {
  if (errors.length > 0) {
    return (
      <div className={styles.error} role="alert">
        {errors.map((error) => (
          <p key={error} className={styles.errorLine}>
            {error}
          </p>
        ))}
      </div>
    )
  }

  if (emi === null) {
    return null
  }

  return (
    <div className={styles.result} role="status">
      <span className={styles.label}>Your monthly installment</span>
      <span className={styles.amount}>{currencyFormatter.format(emi)}</span>
    </div>
  )
}
