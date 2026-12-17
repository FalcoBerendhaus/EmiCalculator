import styles from './FormField.module.css'

type FormFieldProps = {
  id: string
  label: string
  value: string
  error?: string
  suffix?: string
  onChange: (value: string) => void
}

export function FormField({ id, label, value, error, suffix, onChange }: FormFieldProps) {
  const errorId = `${id}-error`

  return (
    <div className={styles.field}>
      <label htmlFor={id} className={styles.label}>
        {label}
      </label>
      <div className={styles.inputWrapper}>
        <input
          id={id}
          className={error ? `${styles.input} ${styles.inputInvalid}` : styles.input}
          type="text"
          inputMode="decimal"
          value={value}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          onChange={(event) => onChange(event.target.value)}
        />
        {suffix && <span className={styles.suffix}>{suffix}</span>}
      </div>
      {error && (
        <p id={errorId} className={styles.error}>
          {error}
        </p>
      )}
    </div>
  )
}
