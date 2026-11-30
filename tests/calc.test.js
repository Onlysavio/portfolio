'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const Calc = require('../app/calc.js');

const near = (actual, expected, tolerance = 0.01) =>
  assert.ok(Math.abs(actual - expected) <= tolerance, `expected ${actual} to be within ${tolerance} of ${expected}`);

test('monthlyPayment: standard annuity loan', () => {
  // 100,000 at 5 % over 20 years -> about 659.96 per month
  near(Calc.monthlyPayment(100000, 5, 20), 659.96);
});

test('monthlyPayment: zero interest divides evenly', () => {
  near(Calc.monthlyPayment(12000, 0, 1), 1000);
});

test('monthlyPayment: rejects invalid input', () => {
  assert.throws(() => Calc.monthlyPayment(0, 5, 10), RangeError);
  assert.throws(() => Calc.monthlyPayment(-100, 5, 10), RangeError);
  assert.throws(() => Calc.monthlyPayment(1000, -1, 10), RangeError);
  assert.throws(() => Calc.monthlyPayment(1000, 5, 0), RangeError);
  assert.throws(() => Calc.monthlyPayment(NaN, 5, 10), RangeError);
  assert.throws(() => Calc.monthlyPayment('1000', 5, 10), RangeError);
});

test('amortizationSchedule: has one row per month and ends at zero', () => {
  const rows = Calc.amortizationSchedule(50000, 4.5, 10);
  assert.equal(rows.length, 120);
  assert.equal(rows[rows.length - 1].balance, 0);
  assert.equal(rows[0].month, 1);
});

test('amortizationSchedule: principal parts add up to the loan amount', () => {
  const rows = Calc.amortizationSchedule(50000, 4.5, 10);
  const repaid = rows.reduce((sum, row) => sum + row.principal, 0);
  near(repaid, 50000, 1e-6);
});

test('amortizationSchedule: interest shrinks, principal grows', () => {
  const rows = Calc.amortizationSchedule(80000, 6, 15);
  assert.ok(rows[0].interest > rows[rows.length - 1].interest);
  assert.ok(rows[0].principal < rows[rows.length - 1].principal);
});

test('loanSummary: total interest equals total paid minus principal', () => {
  const s = Calc.loanSummary(100000, 5, 20);
  near(s.totalPaid, 659.96 * 240, 5);
  near(s.totalInterest, s.totalPaid - 100000, 1e-6);
  assert.equal(s.months, 240);
});

test('loanSummary: zero interest means zero total interest', () => {
  near(Calc.loanSummary(12000, 0, 2).totalInterest, 0, 1e-6);
});

test('yearlySummary: groups months into years', () => {
  const rows = Calc.amortizationSchedule(20000, 5, 3);
  const years = Calc.yearlySummary(rows);
  assert.equal(years.length, 3);
  assert.equal(years[2].endBalance, 0);
  near(years.reduce((sum, y) => sum + y.principal, 0), 20000, 1e-6);
});

test('breakEven: basic case', () => {
  // contribution margin 20 -> 10,000 / 20 = 500 units
  const result = Calc.breakEven(10000, 50, 30);
  assert.equal(result.units, 500);
  assert.equal(result.revenue, 25000);
  assert.equal(result.contributionMargin, 20);
  near(result.marginRatio, 0.4, 1e-9);
});

test('breakEven: rounds up to whole units', () => {
  const result = Calc.breakEven(1000, 7, 2); // 200 exactly
  assert.equal(result.units, 200);
  const result2 = Calc.breakEven(1001, 7, 2); // 200.2 -> 201
  assert.equal(result2.units, 201);
});

test('breakEven: zero fixed costs needs zero units', () => {
  assert.equal(Calc.breakEven(0, 10, 4).units, 0);
});

test('breakEven: price must beat variable cost', () => {
  assert.throws(() => Calc.breakEven(1000, 5, 5), RangeError);
  assert.throws(() => Calc.breakEven(1000, 5, 9), RangeError);
});

test('profitAt: loss before and profit after break-even', () => {
  assert.equal(Calc.profitAt(0, 10000, 50, 30), -10000);
  assert.equal(Calc.profitAt(500, 10000, 50, 30), 0);
  assert.equal(Calc.profitAt(600, 10000, 50, 30), 2000);
});
