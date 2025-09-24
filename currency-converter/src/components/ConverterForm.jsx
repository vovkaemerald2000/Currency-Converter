import { CurrencyOptions } from "./CurrencyOptions"
import styles from '../App.module.css'
import { useEffect, useState } from "react"

export const ConverterForm = () => {
    const [amount, setAmount] = useState(100)
    const [fromCurrency, setFromCurrency] = useState({ value: 'USD', label: 'USD - US Dollar' })
    const [toCurrency, setToCurrency] = useState({ value: 'EUR', label: 'EUR - Euro' })
    const [result, setResult] = useState(null)

    const handleSwapCurrencies = () => {
        setFromCurrency(prevFrom => {
            setToCurrency(prevFrom);
            return toCurrency;
        });
    }

    const getExchangeRate = async () => {
        const API_KEY = 'a17e1e35a13fbdbcbd0754fe';
        const API_LINK = `https://v6.exchangerate-api.com/v6/${API_KEY}/latest/${fromCurrency.value}`;
        try {
            const response = await fetch(API_LINK);
            const data = await response.json();
            const rate = data.conversion_rates[toCurrency.value];
            if (rate !== undefined) {
                const convertedAmount = Number((amount * rate).toFixed(2));
                setResult(`${amount} ${fromCurrency.value} = ${convertedAmount} ${toCurrency.value}`);
            } else {
                setResult('Conversion failed.');
            }
            console.log(data);
        } catch (error) {
            console.error('Error fetching exchange rate:', error);
            setResult('Error fetching exchange rate.');
        }
    }

    const handleFormSubmit = (event) => {
        event.preventDefault();
        getExchangeRate();
    }
    return (
        <form 
            className={styles.form}
            onSubmit={handleFormSubmit}
        >
            <div className={styles.inputGroup}>
                <label className={styles.label}>Enter currency amount</label>
                <input 
                    className={styles.input} 
                    type='number' 
                    placeholder='Amount'
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                />
            </div>

            <div className={styles.inputGroup}>
                <label className={styles.label}>Select currency</label>
                <CurrencyOptions 
                    className={styles.select} 
                    value={fromCurrency}
                    onChange={setFromCurrency}
                />
            </div>

            <button 
                className={styles.swapIcon}
                onClick={handleSwapCurrencies}
                type="button"
            >
                🔄️
            </button>

            <div className={styles.inputGroup}>
                <label className={styles.label}>Convert to</label>
                <CurrencyOptions 
                    className={styles.select}
                    value={toCurrency}
                    onChange={setToCurrency}
                />
            </div>

            <button 
                type='submit' 
                className={styles.button}
            >
                Convert
            </button>

            <div className={styles.result}>
                {result}
            </div>

        </form>
    )
}