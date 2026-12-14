# Can I Afford It? (v0.1.4)

A US-dollar, local-first purchase planning prototype. Static HTML/CSS/JavaScript; no dependencies, backend, account, analytics, or saved financial data. Includes a PWA manifest, offline shell, responsive layout and theme toggle. Rates are sample assumptions, not current rates.

## Run

Extract the ZIP, then open `index.html` in a browser. For local PWA testing, run `python -m http.server 8000` in this folder and visit `http://localhost:8000/`. Use browser install controls if available. On a phone, use the hosted HTTPS version instead.

## Publish on GitHub Pages

1. Create a new repository (suggested: `Can-I-Afford-It`). Choose public visibility if everyone should be able to download the source. Decide whether/how to license the source before public distribution; no license is included yet.
2. Upload the contents of this folder to the repository root, not the enclosing folder. Commit to `main`.
3. In Settings > Pages, choose Deploy from a branch, `main`, `/ (root)` and save.
4. Open the Pages URL once it is available. Browser install options vary: Chromium usually offers Install app; iPhone Safari offers Share > Add to Home Screen. Offline assets are cached after successful service worker installation. Test on actual target devices before public release.
5. Users can also download the repository ZIP using Code > Download ZIP and open index.html locally. This does not install the PWA directly.

## Modeling choices

- Take-home pay defaults to an illustrative 75% of gross annual income divided by 12; editing take-home pay switches to manual mode. This is not a tax estimate. Optional costs and savings fields accept zero; blank optional fields are treated as zero. Loan duration must be positive.

- Home: 28% gross monthly housing and 36% total debt ceilings, 20% target down payment, 3% illustrative closing fees. Lower down payments may qualify; actual requirements depend on loan program and lender. Include taxes, insurance, PMI, HOA and maintenance as monthly costs. See [FDIC](https://www.fdic.gov/system/files/2024-08/borrowing-money-how-much-mortgage-can-i-afford.pdf), [CFPB down payment](https://www.consumerfinance.gov/owning-a-home/prepare/determine-your-down-payment/).
- Car: conservative 20/4/10 guideline, using gross monthly income for all vehicle expenses. [Chase](https://www.chase.com/personal/auto/education/buying/what-is-the-20-4-10-rule-for-car-buying), [Acorns](https://www.acorns.com/learn/borrowing/how-much-car-can-i-afford/).
- College: enter the total cost across school years, grants and scholarships, projected starting salary and future budget. Student borrowing capped at starting annual salary for planning; 10% gross monthly income is an app-selected payment target, not a mandatory rule. No required universal down payment. Fixed-rate example only; no in-school interest or federal eligibility/repayment calculation. [CFPB](https://www.consumerfinance.gov/ask-cfpb/how-much-should-i-borrow-in-student-loans-en-579/).
- Other categories use editable illustrative assumptions, not lender requirements. Cash mode requires full cash price plus fees.
- Payment is standard fixed-rate amortization. The maximum purchase price uses selected down payment percentage, and is not limited by existing cash. Upfront fees are assumed paid in cash. All ownership costs are held constant in maximum-price estimates. The alternative down payment is the larger of the planned down payment and the amount needed to meet the monthly cap, not lender-required cash.
- Savings timeline = round up ((cash target minus available goal savings) / monthly contribution), floored at zero. Monthly contribution capped at budget surplus. No savings interest or inflation. Use separate emergency funds. Current living expenses include all existing costs. Separately enter living expenses that end after purchase; the app adds them back to post-purchase cash flow, not current savings capacity. Existing debt is assumed to continue. College uses future budget for repayment and current budget for savings. [CFPB savings](https://www.consumerfinance.gov/an-essential-guide-to-building-an-emergency-fund/).

## Tests

`node test.js` checks calculation logic. Browser/device installation and visual behavior still need manual testing.

## Printable report and installation

Use Print Report above the calculated results. A local, red-and-black branded report contains the current inputs, results, savings plan, methodology and disclaimer; the browser print dialog offers paper or PDF output where supported. Invalid inputs cannot produce a valid report. The install button and install tip are hidden in installed display modes. Browser/device print support varies; verify on physical phones.

## App appearance

The screen uses Sarcastic Swede red, black and neutral shades in both light and dark mode. Report layout and financial calculation logic are unchanged. Verdict text distinguishes affordability, cash-goal warnings and over-budget outcomes.
