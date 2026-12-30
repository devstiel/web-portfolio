"use client";

import { useState } from "react";
import styles from "./CheckoutLab.module.css";

const scenarios = [
  {
    label: "Below",
    amount: 99999,
    expected: 99999,
    reason:
      "One rupiah short. Applying a discount here would make the offer too generous.",
  },
  {
    label: "At limit",
    amount: 100000,
    expected: 90000,
    reason:
      "The checkout uses > instead of ≥. A shopper at the exact minimum loses Rp10,000. Include equality and retest both sides of the boundary.",
  },
  {
    label: "Above",
    amount: 100001,
    expected: 90001,
    reason:
      "The order qualifies. With the discount rounded to whole rupiah, the customer saves Rp10,000.",
  },
];

function rupiah(value: number) {
  return "Rp" + value.toLocaleString("en-US");
}

// Deliberate boundary defect in this fictional system under test.
function checkout(amount: number) {
  return amount > 100000 ? amount - Math.round(amount * 0.1) : amount;
}

export default function CheckoutLab() {
  const [index, setIndex] = useState(1);
  const [actual, setActual] = useState<number | null>(null);
  const scenario = scenarios[index];
  const pass = actual === scenario.expected;
  return (
    <div className={styles.lab}>
      <p className={styles.label}>QA playground · Fictional checkout</p>
      <p className={styles.rule}>10% off orders of Rp100,000 or more</p>
      <div className={styles.options} role="group" aria-label="Order value">
        {scenarios.map(({ label, amount }, i) => (
          <button
            key={amount}
            type="button"
            aria-pressed={index === i}
            onClick={() => {
              setIndex(i);
              setActual(null);
            }}
          >
            {label}
            <strong>{rupiah(amount)}</strong>
          </button>
        ))}
      </div>
      <button
        className={styles.run}
        type="button"
        onClick={() => setActual(checkout(scenario.amount))}
      >
        Run test <span aria-hidden="true">→</span>
      </button>
      <div role="status" aria-atomic="true">
        {actual === null ? (
          <p>One case hides a bug. Can you find it?</p>
        ) : (
          <>
            <strong>
              {pass ? "Passed" : "Failed"} · Expected{" "}
              {rupiah(scenario.expected)} · Got {rupiah(actual)}
            </strong>
            <p>{scenario.reason}</p>
          </>
        )}
      </div>
    </div>
  );
}
