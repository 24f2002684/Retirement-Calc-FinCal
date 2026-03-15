# FinCal Innovation Hackathon: Retirement Planning Calculator

**Team Name:** PowerHouse\
**Team Members:** Suhail Akthar S M, Sathappan T, Megha Ilamurughu\
**Event:** TECHNEX 26 (13 MAR - 15 MAR 2026)\
**Co-Sponsored by:** HDFC Mutual Fund

## 📌 Project Overview

The current calculators across the industry are boring and inaccessible.
Team PowerHouse has built an intuitive, investor-friendly, and highly
interactive Retirement Planning Calculator.

Positioned purely for Investor Education and Awareness, this tool
simplifies complex decumulation and accumulation concepts without
promoting any specific scheme or making performance commitments.

All calculation logic relies on mathematically correct,
industry-standard financial formulas, with fully transparent and
user-editable assumptions.

------------------------------------------------------------------------

## 🛠️ Mandatory Technology Stack

This project strictly adheres to the hackathon's required technical
environment:

-   **Frontend Framework:** Next.js 15.5.9\
-   **Runtime:** Node.js 22.11.0\
-   **Package Manager:** NPM 10.9.0

------------------------------------------------------------------------

## 🎯 Compliance & Evaluation Checklist

We have engineered this application to align with the judging criteria.

### 1. Financial Logic Accuracy (25%)

-   Accurately inflates current annual expenses to the retirement age.
-   Computes the exact Retirement Corpus required using the Present
    Value of Annuity formula.
-   Calculates the required SIP until retirement to accumulate the
    necessary corpus.
-   Explicitly separates inflation assumptions from return assumptions.

### 2. Accessibility -- WCAG 2.1 AA (15%)

-   Built using highly semantic HTML.
-   Full screen reader compatibility and logical tab order.
-   Implemented proper ARIA roles and accessible form labels.
-   Strict colour contrast compliance and error state accessibility.
-   Fully functional keyboard navigation.

### 3. Brand Guidelines Adherence

-   **Colors:** Blue (#224c87), Red (#da3832), Grey (#919090)
-   **Typography:** Montserrat (Primary) with Arial/Verdana fallbacks
-   **Visuals:** No growth arrows, currency imagery, or exaggerated
    visual metaphors

### 4. Responsiveness (10%)

-   Works seamlessly across Desktop, Tablet, and Mobile devices.
-   Fully responsive layout with a touch‑friendly UI.

### 5. Regulatory Compliance (20%)

The following disclaimer is permanently visible in the application UI:

> "This tool has been designed for information purposes only. Actual
> results may vary depending on various factors involved in capital
> market. Investor should not consider above as a recommendation for any
> schemes of HDFC Mutual Fund. Past performance may or may not be
> sustained in future and is not a guarantee of any future returns."

------------------------------------------------------------------------

## 🚀 Getting Started

First, install the required dependencies:

``` bash
npm install
```

Run the development server:

``` bash
npm run dev
```

Open http://localhost:3000 in your browser to interact with the
calculator.
