import { UmbLitElement as f } from "@umbraco-cms/backoffice/lit-element";
import { html as u, repeat as m, css as z, state as d, customElement as x } from "@umbraco-cms/backoffice/external/lit";
import { UMB_DOCUMENT_WORKSPACE_CONTEXT as w } from "@umbraco-cms/backoffice/document";
import { S as k } from "./index-6MjwFhhc.js";
var $ = Object.defineProperty, D = Object.getOwnPropertyDescriptor, y = (t) => {
  throw TypeError(t);
}, c = (t, i, e, s) => {
  for (var a = s > 1 ? void 0 : s ? D(i, e) : i, p = t.length - 1, h; p >= 0; p--)
    (h = t[p]) && (a = (s ? h(i, e, a) : h(a)) || a);
  return s && a && $(i, e, a), a;
}, g = (t, i, e) => i.has(t) || y("Cannot " + e), n = (t, i, e) => (g(t, i, "read from private field"), e ? e.call(t) : i.get(t)), b = (t, i, e) => i.has(t) ? y("Cannot add the same private member more than once") : i instanceof WeakSet ? i.add(t) : i.set(t, e), S = (t, i, e, s) => (g(t, i, "write to private field"), i.set(t, e), e), C = (t, i, e) => (g(t, i, "access private method"), e), l, r, _, v;
let o = class extends f {
  constructor() {
    super(), b(this, r), b(this, l), this._documentUnique = "", this.waiting = !1, this.pageData = void 0, this.consumeContext(w, (t) => {
      this.observe(t == null ? void 0 : t.unique, (i) => {
        this._documentUnique = i == null ? void 0 : i.toString();
      });
    }), this.consumeContext(k, (t) => {
      S(this, l, t);
    });
  }
  async connectedCallback() {
    super.connectedCallback(), n(this, l) != null && this._documentUnique && (this.pageData = await n(this, l).getPageData(this._documentUnique));
  }
  async checkPage() {
    var t;
    if (this._documentUnique) {
      this.waiting = !0;
      try {
        const i = await ((t = n(this, l)) == null ? void 0 : t.checkPage(this._documentUnique, !1));
        i && (this.pageData = i);
      } finally {
        this.waiting = !1;
      }
    }
  }
  render() {
    var t, i, e, s;
    return n(this, r, _) ? u`
            <div class="container">
              ${m(
      ((t = this.pageData) == null ? void 0 : t.resourceGroups) ?? [],
      (a) => a.name ?? a.type,
      (a) => C(this, r, v).call(this, a)
    )}
            </div>
            <div class="container">
              <uui-box headline=${this.localize.term("sustainability_carbonRating")}>
                <sustainability-carbon-rating slot="header-actions" .carbonRating=${(i = this.pageData) == null ? void 0 : i.carbonRating}></sustainability-carbon-rating>
                <p class="last-tested"><strong><umb-localize key="sustainability_lastTested">Last tested:</umb-localize></strong> ${new Intl.DateTimeFormat("en-GB", { dateStyle: "long", timeStyle: "short" }).format(new Date((e = this.pageData) == null ? void 0 : e.lastRunDate))}</p>
                <uui-button label=${this.localize.term("sustainability_runAgain")} look="primary" @click=${this.checkPage} .state=${this.waiting ? "waiting" : void 0}>
                  <umb-localize key="sustainability_runAgain">Run again</umb-localize>
                </uui-button>
              </uui-box>

              <div class="flex">
                <uui-box headline=${this.localize.term("sustainability_pageSize")}>
                  ${(this.pageData.totalSize / 1024).toFixed(2)}KB
                </uui-box>
                <uui-box headline=${this.localize.term("sustainability_co2PerPageView")}>
                  ${(s = this.pageData) == null ? void 0 : s.totalEmissions.toFixed(4)}g
                </uui-box>
              </div>

              <uui-box headline=${this.localize.term("sustainability_estimations")}>
                <p>
                  <umb-localize key="sustainability_estimationsDescription">This data is based on resources loaded and uses</umb-localize> <a href="https://developers.thegreenwebfoundation.org/co2js/overview/">CO2.js</a> to
                  convert page weight to carbon emissions.
                </p>
                <p><umb-localize key="sustainability_estimationsGuideline">Please use as a guideline to diagnose and highlight potential areas of improvement.</umb-localize></p>
              </uui-box>
            </div>
          ` : u`
          <uui-box headline=${this.localize.term("sustainability_loadingReport")}>
              <p><umb-localize key="sustainability_noReportYet">It looks like you haven't run a report on this page yet. Click the button below to get started.</umb-localize></p>
              <uui-button label=${this.localize.term("sustainability_runReport")} look="primary" @click=${this.checkPage} .state=${this.waiting ? "waiting" : void 0}>
                <umb-localize key="sustainability_runReport">Run sustainability report</umb-localize>
              </uui-button>
          </uui-box>
      `;
  }
};
l = /* @__PURE__ */ new WeakMap();
r = /* @__PURE__ */ new WeakSet();
_ = function() {
  var t;
  return !!this.pageData && (!!this.pageData.carbonRating || !!((t = this.pageData.resourceGroups) != null && t.length));
};
v = function(t) {
  return u`
        <uui-box headline=${t.name}>
        <p slot="header-actions" class="resource-group-header"><umb-localize key="sustainability_totalSize">Total size:</umb-localize> ${(t.totalSize / 1024).toFixed(2)}KB</p>
          <ul class="resource-list">
          ${m(
    t.resources ?? [],
    (i) => i.url,
    (i) => u`<li>${i.url} (${((i == null ? void 0 : i.size) / 1024).toFixed(2)}KB)</li>`
  )}
          </ul>
        </uui-box>
      `;
};
o.styles = z`
        :host {
            display: grid;
            gap: var(--uui-size-layout-1);
            padding: var(--uui-size-layout-1);
            grid-template-columns: 1fr 400px;
        }

        div.container {
            display: flex;
            flex-direction: column;
            gap: var(--uui-size-layout-1);
        }

        .flex {
          display: flex;
          flex-direction: row;
          gap: var(--uui-size-layout-1);

          uui-box {
            flex: 1;
          }
        }

        .resource-group-header {
          margin: 0;
        }

        .resource-list {
          margin: 0;
          padding-left: var(--uui-size-layout-1);
        }

        .last-tested {
          margin-top: 0;
        }
    `;
c([
  d()
], o.prototype, "_documentUnique", 2);
c([
  d()
], o.prototype, "waiting", 2);
c([
  d()
], o.prototype, "pageData", 2);
o = c([
  x("sustainability-workspace-view")
], o);
const U = o;
export {
  o as SustainabilityWorkspaceElement,
  U as default
};
//# sourceMappingURL=sustainability-workspace-view-BM27M5IB.js.map
