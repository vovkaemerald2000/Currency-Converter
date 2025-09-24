import styles from './App.module.css'
import { ConverterForm } from './components/ConverterForm'

function App() {
    return (
      <>

        <h1 className={styles.header}>Currency Converter</h1>

        <ConverterForm />
        
      </>
    )
}

export default App
