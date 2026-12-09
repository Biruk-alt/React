import { useEffect, useState } from "react";

export default function App() {
  const [inputValue, setInputValue] = useState(0);
  const [outputValue, setOutputValue] = useState(0);
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("EUR");

  useEffect(
    function () {
      async function getData() {
        try {
          const res = await fetch(
            `https://api.frankfurter.dev/v1/latest?amount=${inputValue}&from=${fromCurrency}&to=${toCurrency}`,
          );
          const data = await res.json();
          console.log(data);
          setOutputValue(data.rates[toCurrency]);
        } catch (err) {
          alert(err.message);
        }
      }

      getData();
    },
    [inputValue, toCurrency, fromCurrency],
  );

  return (
    <div>
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(Number(e.target.value))}
      />
      <select
        value={fromCurrency}
        onChange={(e) => setFromCurrency(e.target.value)}
      >
        <option value="USD">USD</option>
        <option value="EUR">EUR</option>
        <option value="CAD">CAD</option>
        <option value="INR">INR</option>
      </select>
      <select
        value={toCurrency}
        onChange={(e) => setToCurrency(e.target.value)}
      >
        <option value="USD">USD</option>
        <option value="EUR">EUR</option>
        <option value="CAD">CAD</option>
        <option value="INR">INR</option>
      </select>
      <p>{outputValue}</p>
    </div>
  );
}
