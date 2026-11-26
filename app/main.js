// Nusantara Stats — router and controls. Hash routes only, no network:
// #/overview, #/population, #/economy, #/prices, #/work, #/regions,
// #/society, #/trade, #/sources. Every control on a page is wired here
// and updates the page in place.

(function () {
  var D = window.NS_DATA;
  var V = window.NS_VIEWS;
  var viewEl = document.getElementById("view");

  var ROUTES = ["overview", "population", "economy", "prices", "work", "regions", "society", "trade", "sources"];
  var LABELS = {
    overview: "Overview", population: "Population", economy: "Economy", prices: "Prices & money",
    work: "Work & jobs", regions: "Regions", society: "Society", trade: "Trade & tourism", sources: "Sources"
  };

  function route() {
    var hash = (location.hash || "#/").replace(/^#\/?/, "").split("/")[0];
    return ROUTES.indexOf(hash) === -1 ? "overview" : hash;
  }

  function render() {
    var r = route();
    viewEl.innerHTML = V.render(r);
    document.querySelectorAll("#main-nav a").forEach(function (a) {
      var on = a.getAttribute("data-route") === r;
      if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    document.title = "Nusantara Stats — " + LABELS[r] + " | Indonesia in numbers";
    wire(r);
    window.scrollTo(0, 0);
  }

  function wire(r) {
    // Year picker (overview, population, economy, prices, work, trade).
    var ys = document.getElementById("year-select");
    if (ys) ys.addEventListener("change", function () {
      V.state.year = Number(ys.value);
      render();
    });
    // Population chart mode toggle.
    document.querySelectorAll("[data-popmode]").forEach(function (b) {
      b.addEventListener("click", function () {
        V.state.popMode = b.getAttribute("data-popmode");
        render();
      });
    });
    // Region island filter.
    document.querySelectorAll("[data-island]").forEach(function (b) {
      b.addEventListener("click", function () {
        V.state.regionFilter = b.getAttribute("data-island");
        render();
      });
    });
    // Region search box.
    var search = document.getElementById("region-search");
    if (search) {
      search.addEventListener("input", function () {
        V.state.regionQuery = search.value;
        render();
        var again = document.getElementById("region-search");
        if (again) { again.focus(); again.setSelectionRange(again.value.length, again.value.length); }
      });
    }
    // Sortable province columns.
    document.querySelectorAll("[data-sort]").forEach(function (b) {
      b.addEventListener("click", function () {
        var key = b.getAttribute("data-sort");
        if (V.state.regionSort.key === key) V.state.regionSort.dir *= -1;
        else V.state.regionSort = { key: key, dir: key === "name" ? 1 : -1 };
        render();
      });
    });
    // Purchasing-power calculator.
    var form = document.getElementById("calc-form");
    if (form) {
      form.addEventListener("submit", function (ev) { ev.preventDefault(); updateCalc(); });
      ["calc-amount", "calc-from", "calc-to"].forEach(function (id) {
        var el = document.getElementById(id);
        if (el) el.addEventListener("change", updateCalc);
      });
      updateCalc();
    }
  }

  function updateCalc() {
    var amount = Number(document.getElementById("calc-amount").value) || 0;
    var from = Number(document.getElementById("calc-from").value);
    var to = Number(document.getElementById("calc-to").value);
    var out = document.getElementById("calc-result");
    if (!out) return;
    if (amount <= 0) { out.textContent = "Enter an amount above zero."; return; }
    if (from === to) {
      out.textContent = "Rp" + fmt(amount) + " in " + from + " is worth Rp" + fmt(amount) + " in the same year.";
      return;
    }
    var lo = Math.min(from, to), hi = Math.max(from, to);
    var factor = 1;
    for (var y = lo + 1; y <= hi; y++) factor *= 1 + D.inflation[y] / 100;
    var result = from < to ? amount * factor : amount / factor;
    var verb = from < to ? "buys what Rp" + fmt(result) + " buys" : "had the buying power of Rp" + fmt(result);
    out.textContent = "Rp" + fmt(amount) + " in " + from + " " + verb + " in " + to +
      " (cumulative inflation " + ((factor - 1) * 100).toFixed(1) + "%).";
  }

  function fmt(n) {
    return Math.round(n).toLocaleString("en-US");
  }

  window.addEventListener("hashchange", render);
  render();
})();
