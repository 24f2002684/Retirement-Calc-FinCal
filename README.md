# FinCal Innovation Hackathon: Retirement Planning Calculator

**Team Name:** PowerHouse  
**Team Members:** Suhail Akthar S M, Sathappan T, Megha Ilamurughu  
[cite_start]**Event:** TECHNEX 26 (13 MAR - 15 MAR 2026) [cite: 1, 2]  
[cite_start]**Co-Sponsored by:** HDFC Mutual Fund [cite: 4]  

## 📌 Project Overview
[cite_start]The current calculators across the industry are boring and inaccessible[cite: 9]. [cite_start]Team PowerHouse has built an intuitive, investor-friendly, and highly interactive Retirement Planning Calculator[cite: 8, 129]. [cite_start]Positioned purely for Investor Education and Awareness, this tool simplifies complex decumulation and accumulation concepts without promoting any specific scheme or making performance commitments[cite: 10]. 

[cite_start]All calculation logic relies on mathematically correct, industry-standard financial formulas, with fully transparent and user-editable assumptions [cite: 26-28].

## 🛠️ Mandatory Technology Stack
This project strictly adheres to the hackathon's required technical environment:
* [cite_start]**Frontend Framework:** Next.js 15.5.9 [cite: 161, 167]
* [cite_start]**Runtime:** Node.js 22.11.0 [cite: 162, 168]
* [cite_start]**Package Manager:** NPM 10.9.0 [cite: 163]

## 🎯 Compliance & Evaluation Checklist
[cite_start]We have engineered this application to perfectly align with the judging criteria[cite: 205]:

### [cite_start]1. Financial Logic Accuracy (25%) [cite: 206]
* [cite_start]Accurately inflates current annual expenses to the retirement age[cite: 139, 140].
* [cite_start]Computes the exact Retirement Corpus required using the Present Value of Annuity formula[cite: 142, 143].
* [cite_start]Calculates the required SIP until retirement to accumulate the necessary corpus[cite: 150, 151].
* [cite_start]Explicitly separates inflation assumptions from return assumptions [cite: 125-127].

### [cite_start]2. Accessibility - WCAG 2.1 AA (15%) [cite: 170, 208]
* [cite_start]Built using highly Semantic HTML[cite: 172].
* [cite_start]Full Screen reader compatibility and logical tab order[cite: 173, 179].
* [cite_start]Implemented proper ARIA roles and accessible form labels[cite: 174, 177].
* [cite_start]Strict colour contrast compliance and error state accessibility[cite: 176, 178].
* [cite_start]Fully functional keyboard navigation[cite: 175].

### [cite_start]3. Brand Guidelines Adherence [cite: 195]
* [cite_start]**Colors:** Exclusively utilizing the approved palette: Blue (#224c87), Red (#da3832), and Grey (#919090) [cite: 196-199].
* [cite_start]**Typography:** Montserrat (Primary) with Arial/Verdana fallbacks [cite: 200-203].
* [cite_start]**Visuals:** Zero growth arrows, currency imagery, or exaggerated visual metaphors[cite: 204].

### [cite_start]4. Responsiveness (10%) [cite: 211]
* [cite_start]Functions seamlessly across Desktop, Tablet, and Mobile devices [cite: 182-185].
* [cite_start]Features a fully responsive layout with a touch-friendly UI[cite: 186].

### [cite_start]5. Regulatory Compliance (20%) [cite: 207]
[cite_start]The following mandatory disclaimer is permanently visible within the application UI[cite: 191]:
> [cite_start]"This tool has been designed for information purposes only. Actual results may vary depending on various factors involved in capital market. Investor should not consider above as a recommendation for any schemes of HDFC Mutual Fund. Past performance may or may not be sustained in future and is not a guarantee of any future returns." [cite: 191-194]

---

## 🚀 Getting Started

First, install the exact required dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to interact with the calculator.