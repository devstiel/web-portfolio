"use client";

import { useState } from "react";
import styles from "./ChargingChart.module.css";

// Monthly transaction series from public/work/pln-report-december.webp.
const counts = [
  1143, 1192, 1550, 2073, 2565, 2804, 3136, 3531, 4074, 4684, 5410, 7187,
];
const months = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];
const total = counts.reduce((sum, count) => sum + count, 0);
const max = Math.max(...counts);

export default function ChargingChart() {
  const [month, setMonth] = useState(11);
  return (
    <section className={styles.report} aria-labelledby="chart-title">
      <div>
        <p className="eyebrow">Bekasi / 2025</p>
        <h2 id="chart-title">EV charging transactions</h2>
        <p>
          December was the busiest month. It accounted for 18.3% of the year’s{" "}
          {total.toLocaleString("en-US")} transactions across 27 charging units.
        </p>
        <a href="#reports" className="text-link">
          View original reports ↓
        </a>
      </div>
      <div>
        <p aria-live="polite" aria-atomic="true">
          <strong>
            {months[month]} · {counts[month].toLocaleString("en-US")}
          </strong>{" "}
          transactions
        </p>
        <div
          className={styles.bars}
          role="group"
          aria-label="Select a month to inspect"
        >
          {counts.map((value, i) => (
            <button
              type="button"
              key={months[i]}
              aria-label={`${months[i]} 2025, ${value} transactions`}
              aria-pressed={month === i}
              onClick={() => setMonth(i)}
            >
              <span style={{ height: `${(value / max) * 80}%` }} />
              {months[i]}
            </button>
          ))}
        </div>
        <small>
          Select a bar for the monthly count. Source: PLN December 2025 report.
        </small>
      </div>
    </section>
  );
}
