import { useMemo, useState } from 'react';

const currency = new Intl.NumberFormat('en-IN', {
  style: 'currency', currency: 'INR', maximumFractionDigits: 0
});

function calculateEmi(principal, annualRate, months) {
  const monthlyRate = annualRate / 12 / 100;
  if (monthlyRate === 0) return principal / months;
  const factor = Math.pow(1 + monthlyRate, months);
  const denominator = factor - 1;
  if (denominator === 0) return principal / months;
  return (principal * monthlyRate * factor) / denominator;
}

export default function App() {
  const [amount, setAmount] = useState('500000');
  const [rate, setRate] = useState('9');
  const [years, setYears] = useState('5');

  const result = useMemo(() => {
    const p = Number(amount);
    const r = Number(rate);
    const y = Number(years);
    const nextErrors = {};

    if (!amount.trim() || !Number.isFinite(p) || p <= 0) {
      nextErrors.amount = 'Enter a loan amount greater than ₹0.';
    } else if (p > 100000000) {
      nextErrors.amount = 'Loan amount cannot exceed ₹10 crore.';
    }
    if (rate.trim() === '' || !Number.isFinite(r) || r < 0) {
      nextErrors.rate = 'Enter a valid interest rate (0% or more).';
    } else if (r > 100) {
      nextErrors.rate = 'Interest rate cannot exceed 100%.';
    }
    if (years.trim() === '' || !Number.isFinite(y) || y <= 0) {
      nextErrors.years = 'Enter a tenure greater than 0 years.';
    } else if (y > 30) {
      nextErrors.years = 'Tenure cannot exceed 30 years.';
    } else if (Math.round(y * 12) < 1) {
      nextErrors.years = 'Tenure must be at least 1 month.';
    }

    if (Object.keys(nextErrors).length) return { errors: nextErrors, emi: null };
    const months = Math.round(y * 12);
    const emi = calculateEmi(p, r, months);
    const totalPayment = emi * months;
    return {
      errors: {},
      emi,
      totalPayment,
      totalInterest: Math.max(0, totalPayment - p),
      months
    };
  }, [amount, rate, years]);

  const shownErrors = result.errors;
  const valid = result.emi !== null && Object.keys(shownErrors).length === 0;

  return (
    <main className="page-shell">
      <header className="topbar">
        <div className="brand-mark">₹</div>
        <span>FinTools</span>
        <span className="topbar-label">LOAN PLANNER</span>
      </header>

      <section className="intro">
        <p className="eyebrow">PLAN WITH CONFIDENCE</p>
        <h1>Loan EMI Calculator</h1>
        <p className="subtitle">Estimate your monthly payment and understand the total cost of your loan.</p>
      </section>

      <section className="calculator" aria-label="Loan EMI calculator">
        <div className="form-panel">
          <div className="section-heading">
            <div>
              <h2>Loan details</h2>
              <p>Adjust the values to calculate your EMI.</p>
            </div>
            <span className="step-pill">01 / INPUT</span>
          </div>

          <div className="field">
            <label htmlFor="amount">Loan amount</label>
            <div className={`input-wrap ${shownErrors.amount ? 'has-error' : ''}`}>
              <span className="prefix">₹</span>
              <input id="amount" type="number" min="1" max="100000000" step="1000"
                value={amount} onChange={e => setAmount(e.target.value)}
                aria-invalid={Boolean(shownErrors.amount)}
                aria-describedby={shownErrors.amount ? 'amount-error' : undefined} />
            </div>
            {shownErrors.amount && <small className="error" id="amount-error">{shownErrors.amount}</small>}
            <div className="range-hint"><span>₹1</span><span>Max ₹10 Cr</span></div>
          </div>

          <div className="field">
            <label htmlFor="rate">Annual interest rate</label>
            <div className={`input-wrap ${shownErrors.rate ? 'has-error' : ''}`}>
              <input id="rate" type="number" min="0" max="100" step="0.1"
                value={rate} onChange={e => setRate(e.target.value)}
                aria-invalid={Boolean(shownErrors.rate)}
                aria-describedby={shownErrors.rate ? 'rate-error' : undefined} />
              <span className="suffix">%</span>
            </div>
            {shownErrors.rate && <small className="error" id="rate-error">{shownErrors.rate}</small>}
            <div className="range-hint"><span>0%</span><span>Max 100%</span></div>
          </div>

          <div className="field">
            <label htmlFor="years">Loan tenure</label>
            <div className={`input-wrap ${shownErrors.years ? 'has-error' : ''}`}>
              <input id="years" type="number" min="0.08" max="30" step="0.5"
                value={years} onChange={e => setYears(e.target.value)}
                aria-invalid={Boolean(shownErrors.years)}
                aria-describedby={shownErrors.years ? 'years-error' : undefined} />
              <span className="suffix">Years</span>
            </div>
            {shownErrors.years && <small className="error" id="years-error">{shownErrors.years}</small>}
            <div className="range-hint"><span>1 month minimum</span><span>Max 30 years</span></div>
          </div>

          <button className="reset-button" type="button" onClick={() => {
            setAmount('500000'); setRate('9'); setYears('5');
          }}>↺ <span>Reset to example values</span></button>
        </div>

        <div className="result-panel" aria-live="polite">
          <div className="result-top">
            <span className="result-label">YOUR MONTHLY EMI</span>
            <span className="result-icon">↗</span>
          </div>
          {valid ? (
            <>
              <div className="emi-value">{currency.format(result.emi)}</div>
              <p className="result-caption">Your estimated fixed monthly payment</p>
              <div className="result-divider" />
              <div className="breakdown-title">Payment breakdown</div>
              <div className="breakdown-row">
                <span><i className="dot principal-dot" /> Loan amount</span>
                <strong>{currency.format(Number(amount))}</strong>
              </div>
              <div className="breakdown-row">
                <span><i className="dot interest-dot" /> Total interest</span>
                <strong>{currency.format(result.totalInterest)}</strong>
              </div>
              <div className="breakdown-row total-row">
                <span>Total payment</span>
                <strong>{currency.format(result.totalPayment)}</strong>
              </div>
              <div className="tenure-note">{result.months} monthly payments over {years} year(s)</div>
            </>
          ) : (
            <div className="empty-result">
              <div className="empty-icon">!</div>
              <h3>Check your loan details</h3>
              <p>Enter valid values in all fields to see your EMI estimate.</p>
            </div>
          )}
          <p className="disclaimer">This is an estimate for planning purposes. Actual loan terms, fees and payment schedules may vary by lender.</p>
        </div>
      </section>
      <footer>Built as a sample React task <span>•</span> EMI calculated using the standard reducing-balance formula</footer>
    </main>
  );
}