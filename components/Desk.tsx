import Link from "next/link";
import styles from "./Desk.module.css";

export default function Desk() {
  return (
    <Link
      href="/terminal"
      className={styles.art}
      aria-label="Open Devy’s interactive terminal"
    >
      <svg
        viewBox="0 0 490 380"
        fill="var(--paper)"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinejoin="round"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <defs>
          <pattern id="dots" width="6" height="6" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.1" fill="currentColor" stroke="none" />
          </pattern>
          <path
            id="glint"
            d="M0 -22 Q1 -2 16 0 Q1 2 0 22 Q-1 2 -16 0 Q-1 -2 0 -22Z"
          />
        </defs>
        <ellipse
          cx="251"
          cy="327"
          rx="195"
          ry="20"
          fill="url(#dots)"
          stroke="none"
        />
        <path
          fill="none"
          d="M325 266 C461 244 333 333 441 298 S450 378 373 326"
        />
        <g transform="rotate(-5 241 184)">
          <path
            fill="currentColor"
            d="M141 245 L342 245 V286 Q342 299 329 299 H154 Q141 299 141 286Z"
          />
          <rect x="138" y="260" width="165" height="36" rx="7" />
          <path
            fill="#e1a5ab"
            d="M138 45 H315 Q329 45 343 56 L371 81 Q381 91 381 105 V248 Q381 277 353 277 H138Z"
          />
          <path
            d="M335 55 Q321 57 321 81 V276 H356 Q381 276 381 248 V103 Q381 90 368 79Z"
            fill="url(#dots)"
            stroke="none"
          />
          <rect x="104" y="45" width="222" height="232" rx="22" />
          <rect
            x="120"
            y="61"
            width="190"
            height="157"
            rx="20"
            fill="currentColor"
          />
          <path
            d="M144 79 Q215 71 286 79 Q298 82 298 99 L298 180 Q298 199 282 201 Q215 209 148 201 Q132 199 132 180 V99 Q132 82 144 79Z"
            fill="#f3bdbe"
          />
          <g fill="currentColor" className={styles.eyes}>
            <ellipse cx="180" cy="128" rx="6" ry="15" />
            <ellipse cx="237" cy="128" rx="6" ry="15" />
          </g>
          <path
            d="M182 163 Q206 189 235 161 M176 166 l9 -7 M231 157 l10 7"
            fill="none"
            strokeWidth="5"
          />
          <path
            d="M150 148 l-5 9 M160 148 l-5 9 M259 148 l-5 9 M269 148 l-5 9"
            strokeWidth="3"
          />
          <circle cx="136" cy="245" r="7" fill="#edacb2" />
          <path d="M226 245 h68" strokeWidth="9" />
          <path d="M344 232 v21 m9 -21 v21 m9 -21 v21" />
          <path d="M106 309 H299 L319 339 V348 H65 V338Z" fill="#e1a5ab" />
          <path d="M106 302 H299 L319 338 H65Z" />
          <path
            d="M111 312 h179 M97 322 h45 m12 0 h80 m12 0 h50"
            strokeDasharray="8 7"
            strokeWidth="6"
          />
          <path d="M156 326 H232" strokeWidth="5" />
        </g>
        <path d="M353 316 Q362 300 384 307 Q411 315 403 331 Q398 346 363 337 Q343 332 353 316Z" />
        <path d="M353 316 q27 2 28 24 M381 307 l-14 11" />
        <g className={styles.pointer}>
          <path
            d="M278 180 l77 37 -32 8 20 35 -17 9 -19 -36 -19 23Z"
            fill="currentColor"
          />
          <path d="M273 174 l77 37 -32 8 20 35 -17 9 -19 -36 -19 23Z" />
        </g>
        <use href="#glint" x="52" y="151" fill="currentColor" />
        <use href="#glint" x="418" y="183" />
        <use
          href="#glint"
          x="79"
          y="228"
          transform="translate(18 53) scale(.7)"
        />
        <path
          d="M43 62 l23 15 M74 37 l11 25 M30 97 l27 1"
          fill="none"
          strokeWidth="6"
        />
        <path
          transform="translate(399 63) rotate(15)"
          d="M0 -33 V33 M-33 0 H33 M-23 -23 L23 23 M23 -23 L-23 23"
          strokeWidth="12"
          strokeLinecap="butt"
        />
      </svg>
    </Link>
  );
}
