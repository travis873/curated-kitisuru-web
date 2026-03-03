"use client";

import { useMemo, useState } from 'react';
import styles from './page.module.css';

const DURATION_OPTIONS = [5, 10, 15, 20, 25, 30];

function formatCurrency(value) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 2,
  }).format(Number.isFinite(value) ? value : 0);
}

function monthlyRateFromAnnual(annualRate) {
  return annualRate / 100 / 12;
}

function calculateMonthlyPayment(principal, annualRate, months) {
  if (!principal || !months) return 0;

  const r = monthlyRateFromAnnual(annualRate);
  if (r === 0) return principal / months;

  const factor = (1 + r) ** months;
  return principal * ((r * factor) / (factor - 1));
}

function buildSchedule({ principal, annualRate, months, extraMonthly = 0 }) {
  const basePayment = calculateMonthlyPayment(principal, annualRate, months);
  const r = monthlyRateFromAnnual(annualRate);

  let balance = principal;
  let totalInterest = 0;
  let totalPaid = 0;
  let monthIndex = 0;

  const schedule = [];

  while (balance > 0.01 && monthIndex < 1200) {
    monthIndex += 1;

    const interest = r === 0 ? 0 : balance * r;
    const principalPart = Math.max(0, basePayment + extraMonthly - interest);
    const payment = Math.min(basePayment + extraMonthly, balance + interest);
    const actualPrincipal = Math.min(principalPart, balance);

    balance = Math.max(0, balance - actualPrincipal);
    totalInterest += interest;
    totalPaid += payment;

    const paymentDate = new Date();
    paymentDate.setMonth(paymentDate.getMonth() + (monthIndex - 1));

    schedule.push({
      month: monthIndex,
      date: paymentDate,
      payment,
      principal: actualPrincipal,
      interest,
      balance,
    });
  }

  return {
    monthlyPayment: basePayment,
    totalInterest,
    totalPaid,
    months: monthIndex,
    schedule,
  };
}

function scheduleToCsv(rows) {
  const header = ['Month', 'Date', 'Payment', 'Principal', 'Interest', 'Balance'];
  const lines = rows.map((row) => [
    row.month,
    row.date.toISOString().slice(0, 10),
    row.payment.toFixed(2),
    row.principal.toFixed(2),
    row.interest.toFixed(2),
    row.balance.toFixed(2),
  ]);

  return [header, ...lines].map((line) => line.join(',')).join('\n');
}

export default function HomePage() {
  const [principal, setPrincipal] = useState(250000);
  const [annualRate, setAnnualRate] = useState(6.5);
  const [years, setYears] = useState(20);

  const months = years * 12;

  const base = useMemo(
    () => buildSchedule({ principal, annualRate, months }),
    [principal, annualRate, months],
  );

  const shorterTermMonths = Math.max(12, months - 12);
  const shorterTerm = useMemo(
    () => buildSchedule({ principal, annualRate, months: shorterTermMonths }),
    [principal, annualRate, shorterTermMonths],
  );

  const extraMonthly = Math.max(50, base.monthlyPayment * 0.1);
  const withExtra = useMemo(
    () => buildSchedule({ principal, annualRate, months, extraMonthly }),
    [principal, annualRate, months, extraMonthly],
  );

  const annualLumpEquivalent = base.monthlyPayment / 12;
  const biweeklyStyle = useMemo(
    () => buildSchedule({ principal, annualRate, months, extraMonthly: annualLumpEquivalent }),
    [principal, annualRate, months, annualLumpEquivalent],
  );

  function downloadCsv() {
    const csv = scheduleToCsv(base.schedule);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `loan-schedule-${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  return (
    <main className={`shell ${styles.loanPage}`}>
      <section className={styles.hero}>
        <p className={styles.eyebrow}>Simple Loan Planner</p>
        <h1>Studio Ghibli Loan Calculator</h1>
        <p>
          Select your interest rate and duration to view a full repayment schedule, total cost of credit,
          and practical ways to reduce interest.
        </p>
      </section>

      <section className={styles.panel}>
        <div className={styles.controls}>
          <label>
            Loan Amount
            <input
              type="number"
              min="1000"
              step="500"
              value={principal}
              onChange={(event) => setPrincipal(Number(event.target.value) || 0)}
            />
          </label>

          <label>
            Interest Rate: <strong>{annualRate.toFixed(2)}%</strong>
            <input
              type="range"
              min="0"
              max="25"
              step="0.05"
              value={annualRate}
              onChange={(event) => setAnnualRate(Number(event.target.value))}
            />
          </label>

          <label>
            Loan Duration
            <select value={years} onChange={(event) => setYears(Number(event.target.value))}>
              {DURATION_OPTIONS.map((duration) => (
                <option key={duration} value={duration}>
                  {duration} years
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className={styles.metrics}>
          <article>
            <p>Monthly Payment</p>
            <h2>{formatCurrency(base.monthlyPayment)}</h2>
          </article>
          <article>
            <p>Total Paid</p>
            <h2>{formatCurrency(base.totalPaid)}</h2>
          </article>
          <article>
            <p>Total Cost of Credit</p>
            <h2>{formatCurrency(base.totalPaid - principal)}</h2>
          </article>
        </div>
      </section>

      <section className={styles.panel}>
        <div className={styles.sectionHeading}>
          <h3>Optimization Suggestions</h3>
          <p>Quick ways to reduce interest and finish repayment faster.</p>
        </div>

        <div className={styles.tips}>
          <article>
            <h4>Shorten by 1 year</h4>
            <p>
              New payment: {formatCurrency(shorterTerm.monthlyPayment)}. You save{' '}
              {formatCurrency(base.totalInterest - shorterTerm.totalInterest)} in interest.
            </p>
          </article>
          <article>
            <h4>Add {formatCurrency(extraMonthly)}/month</h4>
            <p>
              You finish in {withExtra.months} months instead of {base.months}, saving{' '}
              {formatCurrency(base.totalInterest - withExtra.totalInterest)} in interest.
            </p>
          </article>
          <article>
            <h4>Biweekly-style boost</h4>
            <p>
              Paying an extra {formatCurrency(annualLumpEquivalent)}/month equivalent cuts interest by{' '}
              {formatCurrency(base.totalInterest - biweeklyStyle.totalInterest)}.
            </p>
          </article>
        </div>
      </section>

      <section className={styles.panel}>
        <div className={styles.sectionHeading}>
          <h3>Repayment Schedule</h3>
          <button onClick={downloadCsv}>Download CSV</button>
        </div>

        <div className={styles.tableWrap}>
          <table>
            <thead>
              <tr>
                <th>Month</th>
                <th>Date</th>
                <th>Payment</th>
                <th>Principal</th>
                <th>Interest</th>
                <th>Balance</th>
              </tr>
            </thead>
            <tbody>
              {base.schedule.map((row) => (
                <tr key={row.month}>
                  <td>{row.month}</td>
                  <td>{row.date.toLocaleDateString()}</td>
                  <td>{formatCurrency(row.payment)}</td>
                  <td>{formatCurrency(row.principal)}</td>
                  <td>{formatCurrency(row.interest)}</td>
                  <td>{formatCurrency(row.balance)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
