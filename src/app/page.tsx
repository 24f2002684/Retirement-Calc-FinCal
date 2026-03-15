"use client";

import { useState } from "react";
import styles from "./page.module.css";
import { calculateRetirementExpense, calculateRetirementCorpus } from "@/utils/calculations";

export default function Home() {
  const [currentAge, setCurrentAge] = useState<number>(30);
  const [retirementAge, setRetirementAge] = useState<number>(60);
  const [lifeExpectancy, setLifeExpectancy] = useState<number>(85);
  const [currentExpense, setCurrentExpense] = useState<number>(1200000);
  const [inflationRate, setInflationRate] = useState<number>(6);
  const [postRetirementReturn, setPostRetirementReturn] = useState<number>(8);
  const [preRetirementReturn, setPreRetirementReturn] = useState<number>(12);

  // Calculations
  const yearsToRetirement = Math.max(0, retirementAge - currentAge);
  const retirementDuration = Math.max(0, lifeExpectancy - retirementAge);
  
  const expectedAnnualExpense = calculateRetirementExpense(
    currentExpense,
    inflationRate / 100,
    yearsToRetirement
  );
  
  const requiredCorpus = calculateRetirementCorpus(
    expectedAnnualExpense,
    postRetirementReturn / 100,
    retirementDuration
  );

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(value);
  };

  return (
    <main className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Retirement Planning Calculator</h1>
        <p className={styles.subtitle}>Plan your future with illustrative projections</p>
      </header>

      <div className={styles.mainGrid}>
        {/* Input Section */}
        <section className={styles.card} aria-label="Calculator Inputs">
          <h2 className={styles.sectionTitle}>Your Details</h2>
          
          <div className={styles.formGroup}>
            <label htmlFor="currentAge" className={styles.label}>Current Age</label>
            <div className={styles.inputWrapper}>
              <input
                id="currentAge"
                type="number"
                min="18"
                max="100"
                value={currentAge}
                onChange={(e) => setCurrentAge(Number(e.target.value))}
                className={styles.input}
                aria-describedby="currentAgeDesc"
              />
              <span className={styles.suffix}>yrs</span>
            </div>
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="retirementAge" className={styles.label}>Retirement Age</label>
            <div className={styles.inputWrapper}>
              <input
                id="retirementAge"
                type="number"
                min={currentAge + 1}
                max="100"
                value={retirementAge}
                onChange={(e) => setRetirementAge(Number(e.target.value))}
                className={styles.input}
              />
              <span className={styles.suffix}>yrs</span>
            </div>
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="lifeExpectancy" className={styles.label}>Life Expectancy</label>
            <div className={styles.inputWrapper}>
              <input
                id="lifeExpectancy"
                type="number"
                min={retirementAge + 1}
                max="120"
                value={lifeExpectancy}
                onChange={(e) => setLifeExpectancy(Number(e.target.value))}
                className={styles.input}
              />
              <span className={styles.suffix}>yrs</span>
            </div>
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="currentExpense" className={styles.label}>Current Annual Expenses</label>
            <div className={styles.inputWrapper}>
              <span className={styles.prefix}>₹</span>
              <input
                id="currentExpense"
                type="number"
                min="0"
                step="10000"
                value={currentExpense}
                onChange={(e) => setCurrentExpense(Number(e.target.value))}
                className={`${styles.input} ${styles.inputWithPrefix}`}
              />
            </div>
          </div>

          <h2 className={`${styles.sectionTitle} mt-8`} style={{ marginTop: '2rem' }}>Assumptions</h2>

          <div className={styles.formGroup}>
            <label htmlFor="inflationRate" className={styles.label}>Expected Inflation Rate</label>
            <div className={styles.inputWrapper}>
              <input
                id="inflationRate"
                type="number"
                min="0"
                max="30"
                step="0.1"
                value={inflationRate}
                onChange={(e) => setInflationRate(Number(e.target.value))}
                className={styles.input}
              />
              <span className={styles.suffix}>%</span>
            </div>
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="preRetirementReturn" className={styles.label}>Pre-retirement Return Rate</label>
            <div className={styles.inputWrapper}>
              <input
                id="preRetirementReturn"
                type="number"
                min="0"
                max="30"
                step="0.1"
                value={preRetirementReturn}
                onChange={(e) => setPreRetirementReturn(Number(e.target.value))}
                className={styles.input}
              />
              <span className={styles.suffix}>%</span>
            </div>
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="postRetirementReturn" className={styles.label}>Post-retirement Return Rate</label>
            <div className={styles.inputWrapper}>
              <input
                id="postRetirementReturn"
                type="number"
                min="0"
                max="30"
                step="0.1"
                value={postRetirementReturn}
                onChange={(e) => setPostRetirementReturn(Number(e.target.value))}
                className={styles.input}
              />
              <span className={styles.suffix}>%</span>
            </div>
          </div>
        </section>

        {/* Results Section */}
        <section className={styles.card} aria-label="Calculation Results" aria-live="polite">
          <h2 className={styles.sectionTitle}>Illustrative Results</h2>
          
          <div className={styles.resultBox}>
            <p className={styles.resultLabel}>Expected Annual Expense at Retirement</p>
            <p className={styles.resultValue}>{formatCurrency(expectedAnnualExpense)}</p>
          </div>

          <div className={styles.resultBox}>
            <p className={styles.resultLabel}>Required Retirement Corpus</p>
            <p className={styles.resultValue}>{formatCurrency(requiredCorpus)}</p>
          </div>

          <div className={styles.assumptionsNote}>
            <p><strong>Note on Assumptions:</strong></p>
            <p>The results purely illustrate mathematical projections.</p>
            <ul style={{ paddingLeft: '1.5rem', marginTop: '0.5rem' }}>
              <li>Inflation assumption: {inflationRate}% per year.</li>
              <li>Post-retirement return assumption: {postRetirementReturn}% per year.</li>
              <li>Pre-retirement return rate ({preRetirementReturn}%) is collected for complete planning context but is not directly used in corpus sizing.</li>
              <li>Expected retirement duration: {retirementDuration} years.</li>
            </ul>
          </div>
        </section>
      </div>

      <footer className={styles.footer} role="contentinfo">
        <p>
          This tool has been designed for information purposes only. Actual results may vary depending on various factors involved in capital market. Investor should not consider above as a recommendation for any schemes of HDFC Mutual Fund. Past performance may or may not be sustained in future and is not a guarantee of any future returns.
        </p>
      </footer>
    </main>
  );
}
