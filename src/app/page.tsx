'use client';

import {useEffect, useState} from "react";

const styles = {
  page: {
    alignItems: "center",
    justifyItems: "center",
    gap: "64px",
  },
  main: {
    display: "flex",
    flexDirection: "column",
    gap: "32px",
  }
} as const;

type Data = {
  // TODO: Add your interface here!
}

export default function WeatherScreen() {
  const [parsedData, setParsedData] = useState<Data>()
  const [shouldRefresh, setShouldRefresh] = useState(false)

  async function fetchCurrency() {
    console.log("Refreshing...")
    const data = await fetch('https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/usd.json')
    const json = await data.json()
    setParsedData(json as Data)
  }

  // Run once on mount & whenever shouldRefresh changes
  useEffect(() => {
    fetchCurrency();
  }, [shouldRefresh]);

  return (
    <div style={styles.page}>
      <main style={styles.main}>
        {/* TODO: Add your UI code here! You will want to use parsedData. */}

        <button onClick={event => {
          setShouldRefresh(!shouldRefresh);
        }}>Refresh
        </button>
      </main>
    </div>
  );
}
