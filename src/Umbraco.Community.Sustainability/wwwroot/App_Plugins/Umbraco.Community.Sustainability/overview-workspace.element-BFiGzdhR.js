import { S as C } from "./index-D0CZi_f1.js";
import { UmbLitElement as P } from "@umbraco-cms/backoffice/lit-element";
import { DirectionModel as A } from "@umbraco-cms/backoffice/external/backend-api";
import { html as l, repeat as I, css as F, state as m, customElement as U } from "@umbraco-cms/backoffice/external/lit";
function x(e = "") {
  return { "User-Agent": "co2js/".concat("0.19.0", " ").concat(e) };
}
var j = Object.getOwnPropertyNames, q = (e, t) => function() {
  try {
    return t || (0, e[j(e)[0]])((t = { exports: {} }).exports, t), t.exports;
  } catch (a) {
    throw t = 0, a;
  }
}, G = q({
  "src/hosting-json.js"(e, t) {
    async function i(r, s) {
      return typeof r == "string" ? a(r, s) : o(r, s);
    }
    function a(r, s) {
      return s.indexOf(r) > -1;
    }
    function n(r) {
      return Object.entries(r).filter(([h, _]) => _.green).map(([h, _]) => _.url);
    }
    function o(r, s) {
      let g = [];
      for (let h of r)
        s.indexOf(h) > -1 && g.push(h);
      return g;
    }
    function d(r, s) {
      return typeof r == "string" ? D(r, s) : E(r, s);
    }
    function D(r, s) {
      return s.indexOf(r) > -1 ? r : {
        url: r,
        green: !1
      };
    }
    function E(r, s) {
      const g = {};
      for (let h of r)
        g[h] = D(h, s);
      return g;
    }
    t.exports = {
      check: i,
      greenDomainsFromResults: n,
      find: d
    };
  }
});
const J = G();
function W(e, t) {
  const i = typeof t == "string" ? { userAgentIdentifier: t } : t;
  if (i != null && i.db && i.verbose)
    throw new Error("verbose mode cannot be used with a local lookup database");
  return typeof e == "string" ? M(e, i) : L(e, i);
}
async function M(e, t = {}) {
  const i = await fetch(
    "https://api.thegreenwebfoundation.org/greencheck/".concat(e),
    {
      headers: x(t.userAgentIdentifier)
    }
  );
  if (t != null && t.db)
    return J.check(e, t.db);
  const a = await i.json();
  return t.verbose ? a : a.green;
}
async function L(e, t = {}) {
  try {
    const i = "https://api.thegreenwebfoundation.org/v2/greencheckmulti", a = JSON.stringify(e), o = await (await fetch("".concat(i, "/").concat(a), {
      headers: x(t.userAgentIdentifier)
    })).json();
    return t.verbose ? o : T(o);
  } catch {
    return t.verbose ? {} : [];
  }
}
function T(e) {
  return Object.entries(e).filter(([a, n]) => n.green).map(([a, n]) => n.url);
}
var B = {
  check: W
};
function Y(e, t) {
  return B.check(e, t);
}
var K = Y, V = Object.defineProperty, X = Object.getOwnPropertyDescriptor, z = (e) => {
  throw TypeError(e);
}, p = (e, t, i, a) => {
  for (var n = a > 1 ? void 0 : a ? X(t, i) : t, o = e.length - 1, d; o >= 0; o--)
    (d = e[o]) && (n = (a ? d(t, i, n) : d(n)) || n);
  return a && n && V(t, i, n), n;
}, w = (e, t, i) => t.has(e) || z("Cannot " + i), v = (e, t, i) => (w(e, t, "read from private field"), i ? i.call(e) : t.get(e)), y = (e, t, i) => t.has(e) ? z("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, i), Q = (e, t, i, a) => (w(e, t, "write to private field"), t.set(e, i), i), f = (e, t, i) => (w(e, t, "access private method"), i), b, k, u, O, $, S, H, N, R;
const Z = "overview-workspace", ee = K;
let c = class extends P {
  constructor() {
    super(), y(this, u), y(this, b), y(this, k, {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hour12: !0
    }), this._greenHostFailed = !1, this.consumeContext(C, (e) => {
      e && (Q(this, b, e), this.observe(v(this, b).overviewData, (t) => {
        t && (this._overviewData = t);
      }), this.observe(v(this, b).averageData, (t) => {
        t && (this._averageData = t);
      }), v(this, b).getOverviewData(A.DESCENDING, "RequestDate", 1, 10), v(this, b).getAverageData());
    });
  }
  // firstUpdated runs once per element, so reconnecting never starts a second check.
  firstUpdated(e) {
    super.firstUpdated(e), f(this, u, O).call(this);
  }
  _calculateGrade(e) {
    return e < 0.095 ? "A+" : e < 0.186 ? "A" : e < 0.341 ? "B" : e < 0.493 ? "C" : e < 0.656 ? "D" : e < 0.846 ? "E" : "F";
  }
  render() {
    return l`
      <umb-body-layout headline=${this.localize.term("sustainability_overview")}>
        <div id="main">
          ${f(this, u, $).call(this)}
          ${f(this, u, S).call(this)}
          ${f(this, u, R).call(this)}
        </div>
      </umb-body-layout>
    `;
  }
};
b = /* @__PURE__ */ new WeakMap();
k = /* @__PURE__ */ new WeakMap();
u = /* @__PURE__ */ new WeakSet();
O = async function() {
  try {
    const e = await ee(window.location.hostname, "Umbraco.Community.Sustainability");
    if (typeof e != "boolean") throw new Error("Unexpected green hosting response");
    this._greenHost = e;
  } catch {
    this._greenHostFailed = !0;
  }
};
$ = function() {
  var e, t;
  if (((t = (e = this._overviewData) == null ? void 0 : e.items) == null ? void 0 : t.length) === 0)
    return l`
        <uui-box>
          <umb-localize key="sustainability_noData">No data to show yet. Once you've run some tests, you'll see an overview of all your data here.</umb-localize>
        </uui-box>
      `;
};
S = function() {
  var e, t, i;
  if (((t = (e = this._overviewData) == null ? void 0 : e.items) == null ? void 0 : t.length) !== 0)
    return l`
      <div id="left-column">
        <uui-box>
          <uui-table class="overview-table">
            <uui-table-head>
              <uui-table-head-cell></uui-table-head-cell>
              <uui-table-head-cell><umb-localize key="sustainability_lastRunDate">Last Run Date</umb-localize></uui-table-head-cell>
              <uui-table-head-cell><umb-localize key="sustainability_carbonRating">Carbon Rating</umb-localize></uui-table-head-cell>
            </uui-table-head>

            ${I(
      ((i = this._overviewData) == null ? void 0 : i.items) ?? [],
      (a) => a,
      (a) => l`
                <uui-table-row>
                  <uui-table-cell>
                    <a href='/umbraco/section/content/workspace/document/edit/${a.nodeKey}'>
                      ${a.nodeName}
                    </a>
                  </uui-table-cell>
                  <uui-table-cell>
                    <umb-localize-date date=${a.requestDate} .options=${v(this, k)}>
                    </umb-localize-date>
                  </uui-table-cell>
                  <uui-table-cell>
                    <sustainability-carbon-rating
                      .carbonRating=${a.carbonRating}>
                    </sustainability-carbon-rating>
                  </uui-table-cell>
                </uui-table-row>
                `
    )}
          </uui-table>

          <uui-button label=${this.localize.term("sustainability_seeMoreData")} look="primary" href="/umbraco/section/sustainability/workspace/stats-root">
            <umb-localize key="sustainability_seeMoreData">See more data</umb-localize>
          </uui-button>
        </uui-box>
        </div>
      `;
};
H = function() {
  return this._greenHostFailed ? l`
        <p class="green-hosting-value"><umb-localize key="sustainability_greenHostingUnavailable">Unavailable</umb-localize></p>
      ` : this._greenHost === void 0 ? l`
        <p class="green-hosting-value"><umb-localize key="sustainability_greenHostingLoading">Loading...</umb-localize></p>
      ` : this._greenHost === !1 ? l`
        <p class="green-hosting-value"><umb-localize key="sustainability_greenHostingNo">No</umb-localize></p>
      ` : l`
      <p class="green-hosting-value"><umb-localize key="sustainability_greenHostingYes">Yes</umb-localize></p>
    `;
};
N = function() {
  return l`
    <uui-box headline=${this.localize.term("sustainability_greenHosting")} class="sidebar-box">
      <div slot="header"><umb-localize key="sustainability_greenHostingPoweredBy">Powered by</umb-localize> <a href="https://www.thegreenwebfoundation.org/co2-js/" target="_blank">CO2.js</a></div>
      ${f(this, u, H).call(this)}
    </uui-box>
    `;
};
R = function() {
  var e, t, i, a, n, o;
  if (((t = (e = this._overviewData) == null ? void 0 : e.items) == null ? void 0 : t.length) !== 0)
    return l`
        <div id="right-column">
          ${f(this, u, N).call(this)}

          <uui-box headline=${this.localize.term("sustainability_averageCarbonRating")} class="sidebar-box">
            <sustainability-carbon-rating .carbonRating=${this._calculateGrade((i = this._averageData) == null ? void 0 : i.emissions)}>
            </sustainability-carbon-rating>
          </uui-box>

          <uui-box headline=${this.localize.term("sustainability_averagePageSize")} class="sidebar-box">
            ${(((a = this._averageData) == null ? void 0 : a.pageSize) / 1024).toFixed(2)}KB
          </uui-box>

          <uui-box headline=${this.localize.term("sustainability_averageCo2PerPageView")}>
            ${(o = (n = this._averageData) == null ? void 0 : n.emissions) == null ? void 0 : o.toFixed(4)}g
          </uui-box>

        </div>
      `;
};
c.styles = [
  F`
      #main {
        display: grid;
        gap: var(--uui-size-layout-1);
        grid-template-columns: 1fr 350px;
      }

      .overview-table {
        margin-bottom: 24px;
      }

      .sidebar-box {
        margin-bottom: var(--uui-size-space-4);
      }

      .green-hosting-value {
        margin: 0;
      }
    `
];
p([
  m()
], c.prototype, "_overviewData", 2);
p([
  m()
], c.prototype, "_averageData", 2);
p([
  m()
], c.prototype, "_greenHost", 2);
p([
  m()
], c.prototype, "_greenHostFailed", 2);
c = p([
  U(Z)
], c);
const ne = c;
export {
  c as OverviewRootWorkspaceElement,
  ne as default
};
//# sourceMappingURL=overview-workspace.element-BFiGzdhR.js.map
