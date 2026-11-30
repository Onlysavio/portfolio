# Portfolio + Loan & Break-even Calculator

A personal portfolio website with a printable CV (English and German), plus a small
working app that I built as a featured project. Plain HTML, CSS and JavaScript, no
framework and no build step.

**Live site:** `https://Onlysavio.github.io/portfolio/` (after you deploy, see below)

## What is inside

| Path | What it is |
| --- | --- |
| `index.html` | Portfolio page: about, skills, projects, education, contact |
| `cv.html` | Printable CV in a German *Lebenslauf* style (use "Print / save as PDF") |
| `js/profile.js` | **All your personal content.** Edit only this file to update both pages |
| `js/shared.js` | Language (EN/DE), dark mode and small DOM helpers |
| `app/` | The Loan & Break-even Calculator |
| `app/calc.js` | Calculation logic, no DOM code, so it can be unit tested |
| `tests/calc.test.js` | 14 automated tests using Node's built-in test runner |
| `.github/workflows/deploy.yml` | Runs the tests, then deploys to GitHub Pages |

## Make it yours (do this first)

1. Open `js/profile.js` and replace everything in `[square brackets]`: your name, email,
   GitHub link, school dates, German level and so on.
2. Delete any skill you cannot explain in an interview, and add the ones you really have.
3. Check the GitHub links in `js/profile.js` point to your account.
4. Optional: put a photo in `assets/photo.jpg` and set `photo: "assets/photo.jpg"`.
   A photo is common on a German CV but not required.
5. Replace the third project card with your own blog or website, with a real link.

## Run it on your computer

Just double-click `index.html`. To run the tests you need [Node.js](https://nodejs.org) 18 or newer:

```bash
npm test
```

## Put it on GitHub and publish it

1. Create a new **public** repository on GitHub named `portfolio` (no README, no .gitignore).
2. In this folder run:

   ```bash
   git init -b main
   git add .
   git commit -m "Add portfolio and calculator"
   git remote add origin https://github.com/Onlysavio/portfolio.git
   git push -u origin main
   ```

3. On GitHub go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
4. Open the **Actions** tab. When the workflow is green, your site is live at
   `https://Onlysavio.github.io/portfolio/`.

Put that link, and the repository link, on your CV and in your application emails.

## About the calculator

- **Loan:** fixed monthly payment (annuity), total interest, a yearly repayment plan and a balance chart.
- **Break-even:** units and revenue needed to cover fixed costs, contribution margin and a revenue/cost chart.
- Invalid input (negative numbers, price below variable cost, ...) shows a clear message instead of a wrong result.
- The maths is separate from the interface (`calc.js` vs `app.js`), which is what makes it testable.

## Ideas to extend it (good talking points in an interview)

- Add a German translation to the calculator.
- Add a "what-if" slider for the interest rate.
- Save calculations in the browser with `localStorage`.

## Licence

MIT. See `LICENSE`.
