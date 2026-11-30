/* app.js: user interface for the calculator. The maths lives in calc.js. */
(function () {
  'use strict';

  var $ = function (id) { return document.getElementById(id); };
  var NS = 'http://www.w3.org/2000/svg';

  // ----- helpers -----
  function formatMoney(value) {
    return new Intl.NumberFormat(undefined, {
      style: 'currency',
      currency: $('currency').value,
      maximumFractionDigits: 2,
    }).format(value);
  }

  function formatMoneyShort(value) {
    return new Intl.NumberFormat(undefined, {
      style: 'currency',
      currency: $('currency').value,
      notation: 'compact',
      maximumFractionDigits: 1,
    }).format(value);
  }

  function readNumber(id) {
    var raw = $(id).value.trim();
    return raw === '' ? NaN : Number(raw);
  }

  function clear(node) {
    while (node.firstChild) node.removeChild(node.firstChild);
  }

  function stat(label, value, primary) {
    var box = document.createElement('div');
    box.className = 'stat' + (primary ? ' primary' : '');
    var l = document.createElement('div');
    l.className = 'label';
    l.textContent = label;
    var v = document.createElement('div');
    v.className = 'value';
    v.textContent = value;
    box.appendChild(l);
    box.appendChild(v);
    return box;
  }

  function svgEl(tag, attrs) {
    var node = document.createElementNS(NS, tag);
    Object.keys(attrs || {}).forEach(function (key) { node.setAttribute(key, attrs[key]); });
    return node;
  }

  /**
   * Draw one or two lines in a simple SVG chart.
   * lines: [{ points: [[x, y], ...], cls }]  marker: optional [x, y]
   */
  function drawChart(container, opts) {
    var W = 640, H = 300, pad = { l: 64, r: 16, t: 16, b: 36 };
    var xs = [], ys = [];
    opts.lines.forEach(function (line) {
      line.points.forEach(function (p) { xs.push(p[0]); ys.push(p[1]); });
    });
    var xMax = Math.max.apply(null, xs) || 1;
    var yMin = Math.min(0, Math.min.apply(null, ys));
    var yMax = Math.max.apply(null, ys) || 1;
    var sx = function (x) { return pad.l + (x / xMax) * (W - pad.l - pad.r); };
    var sy = function (y) { return H - pad.b - ((y - yMin) / (yMax - yMin || 1)) * (H - pad.t - pad.b); };

    var svg = svgEl('svg', { viewBox: '0 0 ' + W + ' ' + H, role: 'img', 'aria-label': opts.label });

    [0, 0.5, 1].forEach(function (t) {
      var yVal = yMin + (yMax - yMin) * t;
      svg.appendChild(svgEl('line', { x1: pad.l, x2: W - pad.r, y1: sy(yVal), y2: sy(yVal), class: 'axis' }));
      var label = svgEl('text', { x: pad.l - 8, y: sy(yVal) + 4, 'text-anchor': 'end' });
      label.textContent = formatMoneyShort(yVal);
      svg.appendChild(label);
    });

    [0, 0.5, 1].forEach(function (t) {
      var label = svgEl('text', { x: sx(xMax * t), y: H - 12, 'text-anchor': t === 0 ? 'start' : t === 1 ? 'end' : 'middle' });
      label.textContent = opts.xLabel(xMax * t);
      svg.appendChild(label);
    });

    opts.lines.forEach(function (line) {
      var pts = line.points.map(function (p) { return sx(p[0]).toFixed(1) + ',' + sy(p[1]).toFixed(1); }).join(' ');
      svg.appendChild(svgEl('polyline', { points: pts, class: line.cls }));
    });

    if (opts.marker) {
      svg.appendChild(svgEl('circle', { cx: sx(opts.marker[0]), cy: sy(opts.marker[1]), r: 5, class: 'dot' }));
    }

    clear(container);
    container.appendChild(svg);

    if (opts.legend) {
      var legend = document.createElement('div');
      legend.className = 'legend';
      opts.legend.forEach(function (item) {
        var span = document.createElement('span');
        var swatch = document.createElement('i');
        if (item.cls) swatch.className = item.cls;
        span.appendChild(swatch);
        span.appendChild(document.createTextNode(item.text));
        legend.appendChild(span);
      });
      container.appendChild(legend);
    }
  }

  // ----- loan -----
  function renderLoan() {
    var error = $('loan-error');
    var results = $('loan-results');
    try {
      var amount = readNumber('loan-amount');
      var rate = readNumber('loan-rate');
      var years = readNumber('loan-years');

      var summary = Calc.loanSummary(amount, rate, years);
      var rows = Calc.amortizationSchedule(amount, rate, years);
      error.textContent = '';

      clear(results);
      results.appendChild(stat('Monthly payment', formatMoney(summary.monthlyPayment), true));
      results.appendChild(stat('Total interest', formatMoney(summary.totalInterest)));
      results.appendChild(stat('Total paid back', formatMoney(summary.totalPaid)));

      var points = [[0, amount]].concat(rows.map(function (r) { return [r.month, r.balance]; }));
      drawChart($('loan-chart'), {
        lines: [{ points: points, cls: 'line-a' }],
        label: 'Remaining balance falls from ' + formatMoney(amount) + ' to zero over ' + rows.length + ' months',
        xLabel: function (m) { return (m / 12).toFixed(m % 12 === 0 ? 0 : 1) + ' yrs'; },
        legend: [{ text: 'Remaining balance' }],
      });

      var table = $('loan-table');
      clear(table);
      var head = table.createTHead().insertRow();
      ['Year', 'Interest', 'Principal', 'Balance'].forEach(function (text) {
        var th = document.createElement('th');
        th.scope = 'col';
        th.textContent = text;
        head.appendChild(th);
      });
      var body = table.createTBody();
      Calc.yearlySummary(rows).forEach(function (y) {
        var tr = body.insertRow();
        [String(y.year), formatMoney(y.interest), formatMoney(y.principal), formatMoney(y.endBalance)].forEach(function (text) {
          tr.insertCell().textContent = text;
        });
      });
    } catch (err) {
      error.textContent = err.message;
      clear(results);
      clear($('loan-chart'));
      clear($('loan-table'));
    }
  }

  // ----- break-even -----
  function renderBreakEven() {
    var error = $('be-error');
    var results = $('be-results');
    try {
      var fixed = readNumber('be-fixed');
      var price = readNumber('be-price');
      var variable = readNumber('be-variable');

      var be = Calc.breakEven(fixed, price, variable);
      error.textContent = '';

      clear(results);
      results.appendChild(stat('Break-even point', be.units.toLocaleString() + ' units', true));
      results.appendChild(stat('Revenue needed', formatMoney(be.revenue)));
      results.appendChild(stat('Contribution margin', formatMoney(be.contributionMargin) + ' / unit'));
      results.appendChild(stat('Margin ratio', (be.marginRatio * 100).toFixed(1) + ' %'));

      var maxUnits = Math.max(be.units * 2, 10);
      var revenue = [[0, 0], [maxUnits, maxUnits * price]];
      var cost = [[0, fixed], [maxUnits, fixed + maxUnits * variable]];
      drawChart($('be-chart'), {
        lines: [{ points: revenue, cls: 'line-a' }, { points: cost, cls: 'line-b' }],
        marker: [be.exactUnits, be.exactUnits * price],
        label: 'Revenue and total cost lines cross at ' + be.units + ' units',
        xLabel: function (u) { return Math.round(u).toLocaleString() + ' units'; },
        legend: [{ text: 'Revenue' }, { text: 'Total cost', cls: 'b' }],
      });
    } catch (err) {
      error.textContent = err.message;
      clear(results);
      clear($('be-chart'));
    }
  }

  function renderAll() {
    renderLoan();
    renderBreakEven();
  }

  // ----- tabs -----
  var tabs = [$('tab-loan'), $('tab-be')];
  var panels = [$('panel-loan'), $('panel-be')];

  function selectTab(index) {
    tabs.forEach(function (tab, i) {
      var active = i === index;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      panels[i].hidden = !active;
    });
    tabs[index].focus();
  }

  tabs.forEach(function (tab, i) {
    tab.addEventListener('click', function () { selectTab(i); });
    tab.addEventListener('keydown', function (event) {
      if (event.key === 'ArrowRight') selectTab((i + 1) % tabs.length);
      if (event.key === 'ArrowLeft') selectTab((i + tabs.length - 1) % tabs.length);
    });
  });

  // ----- wiring -----
  ['loan-form', 'be-form'].forEach(function (id) {
    $(id).addEventListener('input', renderAll);
    $(id).addEventListener('submit', function (event) { event.preventDefault(); });
  });
  $('currency').addEventListener('change', renderAll);

  $('theme-toggle').addEventListener('click', function () {
    var root = document.documentElement;
    var isDark = root.dataset.theme
      ? root.dataset.theme === 'dark'
      : window.matchMedia('(prefers-color-scheme: dark)').matches;
    root.dataset.theme = isDark ? 'light' : 'dark';
    try { localStorage.setItem('theme', root.dataset.theme); } catch (e) { /* storage may be blocked */ }
  });

  renderAll();
})();
