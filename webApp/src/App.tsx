import { EmiForm } from './components/EmiForm/EmiForm.tsx'
import { EmiResult } from './components/EmiResult/EmiResult.tsx'
import { useEmiCalculator } from './hooks/useEmiCalculator.ts'
import styles from './App.module.css'

function App() {
  const { emi, errors, isLoading, calculate } = useEmiCalculator()

  return (
    <main className={styles.page}>
      <section className={styles.card}>
        <h1 className={styles.title}>EMI Calculator</h1>
        <p className={styles.subtitle}>Calculate the monthly installment for a home, car or personal loan.</p>
        <EmiForm isLoading={isLoading} onSubmit={calculate} />
        <EmiResult emi={emi} errors={errors} />
      </section>
    </main>
  )
}

export default App
