# Meridian — Banking Dashboard

A browser-based dashboard for Meridian, a fictional bank, built with **HTML, CSS, and JavaScript**.

## Open the dashboard

Serve this folder with your local web server and open `index.html`. The sign-in page opens `dashboard.html` in the same browser tab.

- Username `meridian`
- Password `Meridian246!`
- Action passcode `2468`

## Project Overview

Balances, transactions, notifications, and profile edits are stored in the browser's `localStorage`. The sign-in state uses `sessionStorage` and is cleared by Logout. A confirmed password change request leaves the example sign-in details in effect.

The visual language leans into a "digital ledger": deep ink-navy surfaces, tabular monospace numerals for every amount and account number, and mint/amber signal colors for gains and alerts — designed to feel precise and trustworthy rather than templated.

## Features

- **Dashboard** — animated summary cards (Total Balance, Savings, Current), a live balance-growth chart, a spending-by-category donut chart, quick actions, and a recent transactions preview.
- **My Accounts** — per-account balances plus an editable profile (name, email, phone, address) saved to local storage.
- **Transactions** — 27+ generated transactions with search, date filter, credit/debit filter, sorting, CSV export, and print-friendly statement view.
- **Cards** — debit and credit card visuals with masked numbers, available credit limit, and working Freeze/Unfreeze toggles.
- **Payments** — five bill categories (Electricity, Water, Internet, Gas, Credit Card) that open a payment modal after passcode verification.
- **Transfer Money** — verifies the recipient details and amount before asking for the passcode and recording the transfer.
- **Deposit / Withdraw** — forms that require the passcode, then update balances and the transaction ledger.
- **Analytics & Reports** — income/expense bar charts, spending donut, balance-growth line chart (Chart.js), and a downloadable/printable report summary.
- **Notifications** — completed deposits, withdrawals, transfers, and bill payments appear in the notification center with unread badges.
- **Settings** — dark/light mode, English and USD labels, and passcode confirmation for password requests.
- **Global search** — live suggestions across sections and transactions from the top bar.
- **UI polish** — glassmorphism top bar, gradient accents, sticky sidebar/header, collapsible + mobile sidebar, animated counters, skeleton-ready styles, toast notifications, and a back-to-top button.

## Technologies Used

- **HTML5** — semantic structure, forms, `<details>` for FAQs
- **CSS3** — custom properties (design tokens), Grid + Flexbox, animations, light/dark theming via `data-theme`
- **Vanilla JavaScript (ES6)** — modules-free IIFE architecture, `localStorage`, DOM rendering, form validation, CSV export
- **Chart.js (via CDN)** — the only external dependency, used for the four analytics charts

## Future Improvements

- Connect to a real backend/API for authentication and live account data
- Add multi-currency conversion using a live exchange-rate feed
- Add data export to PDF statements with bank letterhead
- Add a budgeting/goals module with progress tracking

