/*
 * calc.js: pure calculation logic for the Loan & Break-even Calculator.
 *
 * No DOM access here, so the same file runs in the browser (as `Calc`)
 * and in Node (`require`) for the automated tests in /tests.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.Calc = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  /** Throw a RangeError unless `value` is a finite number inside the limits. */
  function check(name, value, { min = -Infinity, max = Infinity, minExclusive = false } = {}) {
    if (typeof value !== 'number' || !Number.isFinite(value)) {
      throw new RangeError(name + ' must be a valid number');
    }
    if (minExclusive ? value <= min : value < min) {
      throw new RangeError(name + (minExclusive ? ' must be greater than ' : ' must be at least ') + min);
    }
    if (value > max) {
      throw new RangeError(name + ' must be at most ' + max);
    }
  }

  /**
   * Fixed monthly payment of an annuity loan.
   * @param {number} principal        amount borrowed
   * @param {number} annualRatePercent yearly interest rate in percent (e.g. 5 for 5 %)
   * @param {number} years            loan term in years
   */
  function monthlyPayment(principal, annualRatePercent, years) {
    check('Loan amount', principal, { min: 0, minExclusive: true });
    check('Interest rate', annualRatePercent, { min: 0, max: 100 });
    check('Term', years, { min: 0, minExclusive: true, max: 100 });

    const n = Math.round(years * 12);
    if (n < 1) throw new RangeError('Term must be at least one month');
    const r = annualRatePercent / 100 / 12;

    if (r === 0) return principal / n;
    return (principal * r) / (1 - Math.pow(1 + r, -n));
  }

  /**
   * Month-by-month repayment plan.
   * Each row: { month, payment, interest, principal, balance }.
   */
  function amortizationSchedule(principal, annualRatePercent, years) {
    const payment = monthlyPayment(principal, annualRatePercent, years);
    const n = Math.round(years * 12);
    const r = annualRatePercent / 100 / 12;

    const rows = [];
    let balance = principal;
    for (let month = 1; month <= n; month++) {
      const interest = balance * r;
      let principalPart = payment - interest;
      balance -= principalPart;
      // Remove floating point dust so the plan ends exactly at zero.
      if (month === n || Math.abs(balance) < 1e-9) {
        principalPart += balance;
        balance = 0;
      }
      rows.push({ month, payment: interest + principalPart, interest, principal: principalPart, balance });
    }
    return rows;
  }

  /** Totals for a loan: monthly payment, everything paid back, and the interest part. */
  function loanSummary(principal, annualRatePercent, years) {
    const rows = amortizationSchedule(principal, annualRatePercent, years);
    const totalPaid = rows.reduce((sum, row) => sum + row.payment, 0);
    return {
      monthlyPayment: monthlyPayment(principal, annualRatePercent, years),
      months: rows.length,
      totalPaid,
      totalInterest: totalPaid - principal,
    };
  }

  /** Collapse the monthly plan into one row per year: { year, interest, principal, endBalance }. */
  function yearlySummary(rows) {
    const years = [];
    rows.forEach((row) => {
      const index = Math.ceil(row.month / 12) - 1;
      if (!years[index]) years[index] = { year: index + 1, interest: 0, principal: 0, endBalance: 0 };
      years[index].interest += row.interest;
      years[index].principal += row.principal;
      years[index].endBalance = row.balance;
    });
    return years;
  }

  /**
   * Break-even analysis.
   * @param {number} fixedCosts       costs that do not change with volume
   * @param {number} pricePerUnit     selling price of one unit
   * @param {number} variableCostPerUnit cost of producing one more unit
   */
  function breakEven(fixedCosts, pricePerUnit, variableCostPerUnit) {
    check('Fixed costs', fixedCosts, { min: 0 });
    check('Price per unit', pricePerUnit, { min: 0, minExclusive: true });
    check('Variable cost per unit', variableCostPerUnit, { min: 0 });

    const contributionMargin = pricePerUnit - variableCostPerUnit;
    if (contributionMargin <= 0) {
      throw new RangeError('Price per unit must be higher than the variable cost per unit');
    }

    const exactUnits = fixedCosts / contributionMargin;
    // Math.max avoids returning -0 when there are no fixed costs.
    const units = Math.max(0, Math.ceil(exactUnits - 1e-9));
    return {
      contributionMargin,
      marginRatio: contributionMargin / pricePerUnit,
      exactUnits,
      units,
      revenue: units * pricePerUnit,
    };
  }

  /** Profit (negative = loss) when selling `units` units. */
  function profitAt(units, fixedCosts, pricePerUnit, variableCostPerUnit) {
    check('Units', units, { min: 0 });
    check('Fixed costs', fixedCosts, { min: 0 });
    check('Price per unit', pricePerUnit, { min: 0 });
    check('Variable cost per unit', variableCostPerUnit, { min: 0 });
    return units * (pricePerUnit - variableCostPerUnit) - fixedCosts;
  }

  return { monthlyPayment, amortizationSchedule, loanSummary, yearlySummary, breakEven, profitAt };
});
