import { useState } from "react";
import "./App.css";

function App() {

  const currencies = [
    "USD",
    "INR",
    "EUR",
    "GBP",
    "JPY",
    "AUD",
    "CAD"
  ];

  const [amount, setAmount] = useState("");

  const [fromCurrency, setFromCurrency] = useState("USD");

  const [toCurrency, setToCurrency] = useState("INR");

  const [result, setResult] = useState(null);


  const convertCurrency = async () => {

    if (!amount || amount <= 0) {
      return;
    }

    const response = await fetch(
      `https://api.frankfurter.app/latest?from=${fromCurrency}&to=${toCurrency}`
    );

    const data = await response.json();

    const rate = data.rates[toCurrency];

    const convertedAmount = amount * rate;

    setResult(convertedAmount);
  };


  return (
    <div className="converter-container">

      <h1>Currency Converter</h1>


      <div className="amount-section">

        <label>Amount</label>

        <input
          type="number"
          placeholder="Enter amount"
          value={amount}
          onChange={(event) => setAmount(event.target.value)}
        />

      </div>


      <div className="currency-section">


        <div className="currency-box">

          <label>From</label>

          <select
            value={fromCurrency}
            onChange={(event) =>
              setFromCurrency(event.target.value)
            }
          >

            {currencies.map((currency) => (

              <option
                key={currency}
                value={currency}
              >
                {currency}
              </option>

            ))}

          </select>

        </div>


        <span className="arrow">→</span>


        <div className="currency-box">

          <label>To</label>

          <select
            value={toCurrency}
            onChange={(event) =>
              setToCurrency(event.target.value)
            }
          >

            {currencies.map((currency) => (

              <option
                key={currency}
                value={currency}
              >
                {currency}
              </option>

            ))}

          </select>

        </div>


      </div>


      <button
        className="convert-button"
        onClick={convertCurrency}
      >
        Convert
      </button>


      {result !== null && (

        <h2 className="result">

          {amount} {fromCurrency} ={" "}

          {result.toFixed(2)} {toCurrency}

        </h2>

      )}

    </div>
  );
}

export default App;