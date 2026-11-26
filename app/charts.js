// Nusantara Stats — hand-rolled SVG charts. No libraries, no network:
// every chart is drawn from the data in data.js as inline SVG.

(function () {
  var BLUE = "#0b5f6e";
  var TEAL = "#14919b";
  var AMBER = "#e8a33d";
  var RED = "#c25b4e";
  var GREEN = "#3e8e5a";
  var GREY = "#8a94a6";
  var PALETTE = ["#0b5f6e", "#14919b", "#e8a33d", "#c25b4e", "#3e8e5a", "#7a6fb0", "#4e7ac2", "#b0784a", "#5a8a3c", "#96608a"];

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
  }

  function niceMax(v) {
    var p = Math.pow(10, Math.floor(Math.log10(v)));
    var n = v / p;
    var m = n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10;
    return m * p;
  }

  // Line chart from a {year: value} map. Returns an SVG string.
  function lineChart(series, opts) {
    opts = opts || {};
    var years = Object.keys(series).map(Number).sort(function (a, b) { return a - b; });
    var vals = years.map(function (y) { return series[y]; });
    var w = opts.width || 640, h = opts.height || 280;
    var padL = 52, padR = 14, padT = 16, padB = 34;
    var min = opts.min !== undefined ? opts.min : Math.min.apply(null, vals.concat([0]));
    var max = opts.max !== undefined ? opts.max : niceMax(Math.max.apply(null, vals));
    if (opts.min === undefined && min > 0 && Math.min.apply(null, vals) > 0 && opts.zero !== false) min = 0;
    var x = function (i) { return padL + (i * (w - padL - padR)) / Math.max(1, years.length - 1); };
    var y = function (v) { return padT + (1 - (v - min) / (max - min)) * (h - padT - padB); };
    var out = [];
    out.push('<svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + esc(opts.label || "Line chart") + '">');
    for (var g = 0; g <= 4; g++) {
      var gv = min + ((max - min) * g) / 4;
      var gy = y(gv);
      out.push('<line x1="' + padL + '" y1="' + gy.toFixed(1) + '" x2="' + (w - padR) + '" y2="' + gy.toFixed(1) + '" stroke="#e3e7ec" stroke-width="1"/>');
      out.push('<text x="' + (padL - 8) + '" y="' + (gy + 4).toFixed(1) + '" text-anchor="end" font-size="11" fill="#5b6675">' + fmtAxis(gv, opts.decimals) + '</text>');
    }
    var pts = years.map(function (yr, i) { return x(i).toFixed(1) + "," + y(series[yr]).toFixed(1); }).join(" ");
    out.push('<polyline points="' + pts + '" fill="none" stroke="' + (opts.color || BLUE) + '" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>');
    years.forEach(function (yr, i) {
      out.push('<circle cx="' + x(i).toFixed(1) + '" cy="' + y(series[yr]).toFixed(1) + '" r="4" fill="' + (opts.color || BLUE) + '" stroke="#fff" stroke-width="1.5"/>');
      out.push('<text x="' + x(i).toFixed(1) + '" y="' + (y(series[yr]) - 10).toFixed(1) + '" text-anchor="middle" font-size="11" font-weight="600" fill="#24313f">' + fmtVal(series[yr], opts.decimals) + '</text>');
      out.push('<text x="' + x(i).toFixed(1) + '" y="' + (h - 10) + '" text-anchor="middle" font-size="11" fill="#5b6675">' + yr + '</text>');
    });
    out.push("</svg>");
    return out.join("");
  }

  // Vertical bar chart from a {year: value} map or [{label,value}] list.
  function barChart(data, opts) {
    opts = opts || {};
    var items = Array.isArray(data)
      ? data
      : Object.keys(data).map(Number).sort(function (a, b) { return a - b; }).map(function (y) { return { label: String(y), value: data[y] }; });
    var w = opts.width || 640, h = opts.height || 280;
    var padL = 52, padR = 14, padT = 26, padB = 34;
    var vals = items.map(function (d) { return d.value; });
    var min = Math.min.apply(null, vals.concat([0]));
    var max = niceMax(Math.max.apply(null, vals));
    if (min >= 0) min = 0;
    var bw = (w - padL - padR) / items.length;
    var y = function (v) { return padT + (1 - (v - min) / (max - min)) * (h - padT - padB); };
    var out = [];
    out.push('<svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + esc(opts.label || "Bar chart") + '">');
    for (var g = 0; g <= 4; g++) {
      var gv = min + ((max - min) * g) / 4;
      var gy = y(gv);
      out.push('<line x1="' + padL + '" y1="' + gy.toFixed(1) + '" x2="' + (w - padR) + '" y2="' + gy.toFixed(1) + '" stroke="#e3e7ec" stroke-width="1"/>');
      out.push('<text x="' + (padL - 8) + '" y="' + (gy + 4).toFixed(1) + '" text-anchor="end" font-size="11" fill="#5b6675">' + fmtAxis(gv, opts.decimals) + '</text>');
    }
    items.forEach(function (d, i) {
      var bx = padL + i * bw + bw * 0.16;
      var bwid = bw * 0.68;
      var col = d.value < 0 ? RED : (opts.color || TEAL);
      var top = y(Math.max(0, d.value));
      var bot = y(Math.min(0, d.value));
      out.push('<rect x="' + bx.toFixed(1) + '" y="' + top.toFixed(1) + '" width="' + bwid.toFixed(1) + '" height="' + Math.max(1, bot - top).toFixed(1) + '" rx="3" fill="' + col + '"/>');
      var ly = top - 6;
      out.push('<text x="' + (bx + bwid / 2).toFixed(1) + '" y="' + ly.toFixed(1) + '" text-anchor="middle" font-size="11" font-weight="600" fill="#24313f">' + fmtVal(d.value, opts.decimals) + '</text>');
      out.push('<text x="' + (bx + bwid / 2).toFixed(1) + '" y="' + (h - 10) + '" text-anchor="middle" font-size="11" fill="#5b6675">' + esc(d.label) + '</text>');
    });
    out.push("</svg>");
    return out.join("");
  }

  // Horizontal bar list, good for ranked categories.
  function hbarChart(items, opts) {
    opts = opts || {};
    var max = Math.max.apply(null, items.map(function (d) { return d.value; }));
    var rows = items.map(function (d, i) {
      var pct = (d.value / max * 100).toFixed(1);
      var col = PALETTE[i % PALETTE.length];
      return '<div class="hbar-row"><span class="hbar-label">' + esc(d.label) + '</span>' +
        '<span class="hbar-track"><span class="hbar-fill" style="width:' + pct + '%;background:' + col + '"></span></span>' +
        '<span class="hbar-value">' + fmtVal(d.value, opts.decimals) + (opts.suffix || "") + '</span></div>';
    });
    return '<div class="hbar">' + rows.join("") + "</div>";
  }

  // Donut chart from [{label, value}]; centre text optional.
  function donutChart(items, opts) {
    opts = opts || {};
    var total = items.reduce(function (s, d) { return s + d.value; }, 0);
    var cx = 110, cy = 110, r = 82, ir = 52, size = 220;
    var a0 = -Math.PI / 2;
    var parts = [];
    items.forEach(function (d, i) {
      var frac = d.value / total;
      var a1 = a0 + frac * Math.PI * 2;
      var large = frac > 0.5 ? 1 : 0;
      var x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
      var x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
      var xi1 = cx + ir * Math.cos(a1), yi1 = cy + ir * Math.sin(a1);
      var xi0 = cx + ir * Math.cos(a0), yi0 = cy + ir * Math.sin(a0);
      parts.push('<path d="M ' + x0.toFixed(1) + ' ' + y0.toFixed(1) + ' A ' + r + ' ' + r + ' 0 ' + large + ' 1 ' + x1.toFixed(1) + ' ' + y1.toFixed(1) +
        ' L ' + xi1.toFixed(1) + ' ' + yi1.toFixed(1) + ' A ' + ir + ' ' + ir + ' 0 ' + large + ' 0 ' + xi0.toFixed(1) + ' ' + yi0.toFixed(1) + ' Z" fill="' + PALETTE[i % PALETTE.length] + '"/>');
      a0 = a1;
    });
    var legend = items.map(function (d, i) {
      return '<li><span class="dot" style="background:' + PALETTE[i % PALETTE.length] + '"></span>' + esc(d.label) +
        ' <strong>' + fmtVal(d.value, opts.decimals) + (opts.suffix || "%") + '</strong></li>';
    }).join("");
    return '<div class="donut-wrap"><svg viewBox="0 0 220 220" role="img" aria-label="' + esc(opts.label || "Donut chart") + '">' + parts.join("") +
      '<text x="110" y="104" text-anchor="middle" font-size="15" font-weight="700" fill="#24313f">' + esc(opts.centre || "") + '</text>' +
      '<text x="110" y="124" text-anchor="middle" font-size="11" fill="#5b6675">' + esc(opts.centreSub || "") + '</text></svg>' +
      '<ul class="legend">' + legend + '</ul></div>';
  }

  function fmtVal(v, decimals) {
    var d = decimals === undefined ? 1 : decimals;
    return Number(v).toFixed(d).replace(/\.0$/, "");
  }

  function fmtAxis(v, decimals) {
    if (Math.abs(v) >= 1000) return (v / 1000).toFixed(1).replace(/\.0$/, "") + "k";
    return fmtVal(v, decimals === undefined ? 0 : decimals);
  }

  window.NS_CHARTS = { lineChart: lineChart, barChart: barChart, hbarChart: hbarChart, donutChart: donutChart, PALETTE: PALETTE };
})();
