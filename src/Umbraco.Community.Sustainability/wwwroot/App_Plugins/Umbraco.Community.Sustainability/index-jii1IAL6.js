var K = Object.defineProperty;
var E = (a) => {
  throw TypeError(a);
};
var Z = (a, e, t) => e in a ? K(a, e, { enumerable: !0, configurable: !0, writable: !0, value: t }) : a[e] = t;
var R = (a, e, t) => Z(a, typeof e != "symbol" ? e + "" : e, t), q = (a, e, t) => e.has(a) || E("Cannot " + t);
var c = (a, e, t) => (q(a, e, "read from private field"), t ? t.call(a) : e.get(a)), g = (a, e, t) => e.has(a) ? E("Cannot add the same private member more than once") : e instanceof WeakSet ? e.add(a) : e.set(a, t), v = (a, e, t, i) => (q(a, e, "write to private field"), i ? i.call(a, t) : e.set(a, t), t);
import { UMB_AUTH_CONTEXT as ee } from "@umbraco-cms/backoffice/auth";
import { UmbControllerBase as M } from "@umbraco-cms/backoffice/class-api";
import { tryExecute as T } from "@umbraco-cms/backoffice/resources";
import { UmbContextToken as te } from "@umbraco-cms/backoffice/context-api";
import { UmbObjectState as W } from "@umbraco-cms/backoffice/observable-api";
import { UMB_NOTIFICATION_CONTEXT as ae } from "@umbraco-cms/backoffice/notification";
import { UmbLitElement as re } from "@umbraco-cms/backoffice/lit-element";
import { property as ie, customElement as ne, html as se } from "@umbraco-cms/backoffice/external/lit";
const oe = {
  type: "workspaceView",
  alias: "Umbraco.Community.Sustainability.Workspace",
  name: "Sustainability Workspace",
  js: () => import("./sustainability-workspace-view-Kx5pZWZi.js"),
  weight: 10,
  meta: {
    icon: "icon-eco",
    pathname: "sustainability",
    label: "Sustainability"
  },
  conditions: [
    {
      alias: "Umb.Condition.WorkspaceAlias",
      match: "Umb.Workspace.Document"
    }
  ]
}, le = [oe], V = "overview-root", ce = {
  type: "menuItem",
  alias: "Sustainability.MenuItem.Overview",
  name: "Overview Menu Item",
  weight: 2e3,
  meta: {
    label: "Overview",
    icon: "icon-eco",
    entityType: V,
    menus: ["Umbraco.Community.Sustainability.Menu"]
  }
}, ue = [ce], me = "Sustainability.Workspace.Overview", ye = "Sustainability.Workspace.Context", de = {
  type: "workspace",
  alias: me,
  name: "Overview Root Workspace",
  js: () => import("./overview-workspace.element-D-b2F6g6.js"),
  meta: {
    entityType: V
  }
}, he = {
  type: "workspaceContext",
  alias: ye,
  name: "Overview Workspace Context",
  js: () => Promise.resolve().then(() => Fe)
}, pe = [
  he,
  de
], be = [
  ...pe,
  ...ue
], B = "stats-root", fe = {
  type: "menuItem",
  alias: "Sustainability.MenuItem.Stats",
  name: "Stats Menu Item",
  weight: 1e3,
  meta: {
    label: "Stats",
    icon: "icon-chart",
    entityType: B,
    menus: ["Umbraco.Community.Sustainability.Menu"]
  }
}, ge = [fe], ve = "Sustainability.Workspace.Stats", we = {
  type: "workspace",
  alias: ve,
  name: "Stats Root Workspace",
  js: () => import("./stats-workspace.element-Bvhaxon-.js"),
  meta: {
    entityType: B
  }
}, Se = [
  we
], Oe = [
  ...Se,
  ...ge
], j = "Umbraco.Community.Sustainability.Section", L = "Umbraco.Community.Sustainability.Menu", Ce = {
  type: "section",
  alias: j,
  name: "Sustainability Section",
  weight: 0,
  meta: {
    label: "Sustainability",
    pathname: "sustainability"
  },
  conditions: [
    {
      alias: "Umb.Condition.SectionUserPermission",
      match: j
    }
  ]
}, De = {
  type: "sectionView",
  alias: "Umbraco.Community.Sustainability.SectionView",
  name: "Sustainability Section View",
  element: () => import("./sustainability-section-view.element-BJV2vtve.js"),
  meta: {
    label: "Sustainability",
    icon: "icon-eco",
    pathname: "view"
  },
  conditions: [
    {
      alias: "Umb.Condition.SectionAlias",
      match: j
    }
  ]
}, Te = {
  type: "menu",
  alias: L,
  name: "Sustainability Menu",
  meta: {
    label: "Sustainability"
  }
}, Ae = {
  type: "sectionSidebarApp",
  kind: "menu",
  alias: "Umbraco.Community.Sustainability.SectionSidebar",
  name: "Sustainability Section Sidebar Menu",
  weight: 200,
  meta: {
    label: "Sustainability",
    menu: L
  },
  conditions: [
    {
      alias: "Umb.Condition.SectionAlias",
      match: j
    }
  ]
}, _e = [
  Ce,
  De,
  Te,
  Ae,
  ...be,
  ...Oe
], ke = [
  {
    type: "localization",
    alias: "Umbraco.Community.Sustainability.Localization.En",
    name: "Sustainability English Localization",
    meta: { culture: "en" },
    js: () => import("./en-C82DKNX3.js")
  }
];
var xe = async (a, e) => {
  let t = typeof e == "function" ? await e(a) : e;
  if (t) return a.scheme === "bearer" ? `Bearer ${t}` : a.scheme === "basic" ? `Basic ${btoa(t)}` : t;
}, je = { bodySerializer: (a) => JSON.stringify(a, (e, t) => typeof t == "bigint" ? t.toString() : t) }, Ie = (a) => {
  switch (a) {
    case "label":
      return ".";
    case "matrix":
      return ";";
    case "simple":
      return ",";
    default:
      return "&";
  }
}, Ue = (a) => {
  switch (a) {
    case "form":
      return ",";
    case "pipeDelimited":
      return "|";
    case "spaceDelimited":
      return "%20";
    default:
      return ",";
  }
}, Pe = (a) => {
  switch (a) {
    case "label":
      return ".";
    case "matrix":
      return ";";
    case "simple":
      return ",";
    default:
      return "&";
  }
}, F = ({ allowReserved: a, explode: e, name: t, style: i, value: n }) => {
  if (!e) {
    let s = (a ? n : n.map((l) => encodeURIComponent(l))).join(Ue(i));
    switch (i) {
      case "label":
        return `.${s}`;
      case "matrix":
        return `;${t}=${s}`;
      case "simple":
        return s;
      default:
        return `${t}=${s}`;
    }
  }
  let o = Ie(i), r = n.map((s) => i === "label" || i === "simple" ? a ? s : encodeURIComponent(s) : I({ allowReserved: a, name: t, value: s })).join(o);
  return i === "label" || i === "matrix" ? o + r : r;
}, I = ({ allowReserved: a, name: e, value: t }) => {
  if (t == null) return "";
  if (typeof t == "object") throw new Error("Deeply-nested arrays/objects aren’t supported. Provide your own `querySerializer()` to handle these.");
  return `${e}=${a ? t : encodeURIComponent(t)}`;
}, Y = ({ allowReserved: a, explode: e, name: t, style: i, value: n, valueOnly: o }) => {
  if (n instanceof Date) return o ? n.toISOString() : `${t}=${n.toISOString()}`;
  if (i !== "deepObject" && !e) {
    let l = [];
    Object.entries(n).forEach(([f, _]) => {
      l = [...l, f, a ? _ : encodeURIComponent(_)];
    });
    let y = l.join(",");
    switch (i) {
      case "form":
        return `${t}=${y}`;
      case "label":
        return `.${y}`;
      case "matrix":
        return `;${t}=${y}`;
      default:
        return y;
    }
  }
  let r = Pe(i), s = Object.entries(n).map(([l, y]) => I({ allowReserved: a, name: i === "deepObject" ? `${t}[${l}]` : l, value: y })).join(r);
  return i === "label" || i === "matrix" ? r + s : s;
}, $e = /\{[^{}]+\}/g, Ee = ({ path: a, url: e }) => {
  let t = e, i = e.match($e);
  if (i) for (let n of i) {
    let o = !1, r = n.substring(1, n.length - 1), s = "simple";
    r.endsWith("*") && (o = !0, r = r.substring(0, r.length - 1)), r.startsWith(".") ? (r = r.substring(1), s = "label") : r.startsWith(";") && (r = r.substring(1), s = "matrix");
    let l = a[r];
    if (l == null) continue;
    if (Array.isArray(l)) {
      t = t.replace(n, F({ explode: o, name: r, style: s, value: l }));
      continue;
    }
    if (typeof l == "object") {
      t = t.replace(n, Y({ explode: o, name: r, style: s, value: l, valueOnly: !0 }));
      continue;
    }
    if (s === "matrix") {
      t = t.replace(n, `;${I({ name: r, value: l })}`);
      continue;
    }
    let y = encodeURIComponent(s === "label" ? `.${l}` : l);
    t = t.replace(n, y);
  }
  return t;
}, H = ({ allowReserved: a, array: e, object: t } = {}) => (i) => {
  let n = [];
  if (i && typeof i == "object") for (let o in i) {
    let r = i[o];
    if (r != null) if (Array.isArray(r)) {
      let s = F({ allowReserved: a, explode: !0, name: o, style: "form", value: r, ...e });
      s && n.push(s);
    } else if (typeof r == "object") {
      let s = Y({ allowReserved: a, explode: !0, name: o, style: "deepObject", value: r, ...t });
      s && n.push(s);
    } else {
      let s = I({ allowReserved: a, name: o, value: r });
      s && n.push(s);
    }
  }
  return n.join("&");
}, Re = (a) => {
  var t;
  if (!a) return "stream";
  let e = (t = a.split(";")[0]) == null ? void 0 : t.trim();
  if (e) {
    if (e.startsWith("application/json") || e.endsWith("+json")) return "json";
    if (e === "multipart/form-data") return "formData";
    if (["application/", "audio/", "image/", "video/"].some((i) => e.startsWith(i))) return "blob";
    if (e.startsWith("text/")) return "text";
  }
}, qe = async ({ security: a, ...e }) => {
  for (let t of a) {
    let i = await xe(t, e.auth);
    if (!i) continue;
    let n = t.name ?? "Authorization";
    switch (t.in) {
      case "query":
        e.query || (e.query = {}), e.query[n] = i;
        break;
      case "cookie":
        e.headers.append("Cookie", `${n}=${i}`);
        break;
      case "header":
      default:
        e.headers.set(n, i);
        break;
    }
    return;
  }
}, N = (a) => We({ baseUrl: a.baseUrl, path: a.path, query: a.query, querySerializer: typeof a.querySerializer == "function" ? a.querySerializer : H(a.querySerializer), url: a.url }), We = ({ baseUrl: a, path: e, query: t, querySerializer: i, url: n }) => {
  let o = n.startsWith("/") ? n : `/${n}`, r = (a ?? "") + o;
  e && (r = Ee({ path: e, url: r }));
  let s = t ? i(t) : "";
  return s.startsWith("?") && (s = s.substring(1)), s && (r += `?${s}`), r;
}, z = (a, e) => {
  var i;
  let t = { ...a, ...e };
  return (i = t.baseUrl) != null && i.endsWith("/") && (t.baseUrl = t.baseUrl.substring(0, t.baseUrl.length - 1)), t.headers = J(a.headers, e.headers), t;
}, J = (...a) => {
  let e = new Headers();
  for (let t of a) {
    if (!t || typeof t != "object") continue;
    let i = t instanceof Headers ? t.entries() : Object.entries(t);
    for (let [n, o] of i) if (o === null) e.delete(n);
    else if (Array.isArray(o)) for (let r of o) e.append(n, r);
    else o !== void 0 && e.set(n, typeof o == "object" ? JSON.stringify(o) : o);
  }
  return e;
}, U = class {
  constructor() {
    R(this, "_fns");
    this._fns = [];
  }
  clear() {
    this._fns = [];
  }
  getInterceptorIndex(a) {
    return typeof a == "number" ? this._fns[a] ? a : -1 : this._fns.indexOf(a);
  }
  exists(a) {
    let e = this.getInterceptorIndex(a);
    return !!this._fns[e];
  }
  eject(a) {
    let e = this.getInterceptorIndex(a);
    this._fns[e] && (this._fns[e] = null);
  }
  update(a, e) {
    let t = this.getInterceptorIndex(a);
    return this._fns[t] ? (this._fns[t] = e, a) : !1;
  }
  use(a) {
    return this._fns = [...this._fns, a], this._fns.length - 1;
  }
}, Ne = () => ({ error: new U(), request: new U(), response: new U() }), ze = H({ allowReserved: !1, array: { explode: !0, style: "form" }, object: { explode: !0, style: "deepObject" } }), Me = { "Content-Type": "application/json" }, X = (a = {}) => ({ ...je, headers: Me, parseAs: "auto", querySerializer: ze, ...a }), Ve = (a = {}) => {
  let e = z(X(), a), t = () => ({ ...e }), i = (r) => (e = z(e, r), t()), n = Ne(), o = async (r) => {
    let s = { ...e, ...r, fetch: r.fetch ?? e.fetch ?? globalThis.fetch, headers: J(e.headers, r.headers) };
    s.security && await qe({ ...s, security: s.security }), s.body && s.bodySerializer && (s.body = s.bodySerializer(s.body)), (s.body === void 0 || s.body === "") && s.headers.delete("Content-Type");
    let l = N(s), y = { redirect: "follow", ...s }, f = new Request(l, y);
    for (let m of n.request._fns) m && (f = await m(f, s));
    let _ = s.fetch, u = await _(f);
    for (let m of n.response._fns) m && (u = await m(u, f, s));
    let k = { request: f, response: u };
    if (u.ok) {
      if (u.status === 204 || u.headers.get("Content-Length") === "0") return s.responseStyle === "data" ? {} : { data: {}, ...k };
      let m = (s.parseAs === "auto" ? Re(u.headers.get("Content-Type")) : s.parseAs) ?? "json";
      if (m === "stream") return s.responseStyle === "data" ? u.body : { data: u.body, ...k };
      let D = await u[m]();
      return m === "json" && (s.responseValidator && await s.responseValidator(D), s.responseTransformer && (D = await s.responseTransformer(D))), s.responseStyle === "data" ? D : { data: D, ...k };
    }
    let x = await u.text();
    try {
      x = JSON.parse(x);
    } catch {
    }
    let C = x;
    for (let m of n.error._fns) m && (C = await m(x, u, f, s));
    if (C = C || {}, s.throwOnError) throw C;
    return s.responseStyle === "data" ? void 0 : { error: C, ...k };
  };
  return { buildUrl: N, connect: (r) => o({ ...r, method: "CONNECT" }), delete: (r) => o({ ...r, method: "DELETE" }), get: (r) => o({ ...r, method: "GET" }), getConfig: t, head: (r) => o({ ...r, method: "HEAD" }), interceptors: n, options: (r) => o({ ...r, method: "OPTIONS" }), patch: (r) => o({ ...r, method: "PATCH" }), post: (r) => o({ ...r, method: "POST" }), put: (r) => o({ ...r, method: "PUT" }), request: o, setConfig: i, trace: (r) => o({ ...r, method: "TRACE" }) };
};
const w = Ve(X({
  baseUrl: "http://localhost:50172",
  throwOnError: !0
}));
class A {
  static checkPage(e) {
    return ((e == null ? void 0 : e.client) ?? w).get({
      url: "/umbraco/sustainability/api/v1/checkPage",
      ...e
    });
  }
  static getAverageData(e) {
    return ((e == null ? void 0 : e.client) ?? w).get({
      url: "/umbraco/sustainability/api/v1/getAverageData",
      ...e
    });
  }
  static getOverviewData(e) {
    return ((e == null ? void 0 : e.client) ?? w).get({
      url: "/umbraco/sustainability/api/v1/getOverviewData",
      ...e
    });
  }
  static getPageData(e) {
    return ((e == null ? void 0 : e.client) ?? w).get({
      url: "/umbraco/sustainability/api/v1/getPageData",
      ...e
    });
  }
  static savePageData(e) {
    return ((e == null ? void 0 : e.client) ?? w).post({
      url: "/umbraco/sustainability/api/v1/savePageData",
      ...e,
      headers: {
        "Content-Type": "application/json",
        ...e == null ? void 0 : e.headers
      }
    });
  }
}
var d;
class Be {
  constructor(e) {
    g(this, d);
    v(this, d, e);
  }
  async checkPage(e) {
    return await T(c(this, d), A.checkPage({ query: { pageGuid: e } }));
  }
  async getPageData(e) {
    return await T(c(this, d), A.getPageData({ query: { pageGuid: e } }));
  }
  async savePageData(e, t) {
    return await T(c(this, d), A.savePageData({
      query: { pageGuid: e },
      body: t
    }));
  }
  async getOverviewData(e, t, i, n) {
    return await T(c(this, d), A.getOverviewData({ query: { direction: e, orderBy: t, pageNumber: i, pageSize: n } }));
  }
  async getAverageData() {
    return await T(c(this, d), A.getAverageData());
  }
}
d = new WeakMap();
var h;
class Le extends M {
  constructor(t) {
    super(t);
    g(this, h);
    v(this, h, new Be(this));
  }
  async checkPage(t) {
    return await c(this, h).checkPage(t);
  }
  async getPageData(t) {
    return await c(this, h).getPageData(t);
  }
  async savePageData(t, i) {
    return await c(this, h).savePageData(t, i);
  }
  async getOverviewData(t, i, n, o) {
    return await c(this, h).getOverviewData(t, i, n, o);
  }
  async getAverageData() {
    return await c(this, h).getAverageData();
  }
}
h = new WeakMap();
var p, b, S, O;
class P extends M {
  constructor(t) {
    super(t);
    g(this, p);
    g(this, b);
    g(this, S);
    g(this, O);
    v(this, S, new W(void 0)), this.overviewData = c(this, S).asObservable(), v(this, O, new W(void 0)), this.averageData = c(this, O).asObservable(), v(this, p, new Le(this)), this.consumeContext(ae, (i) => {
      v(this, b, i);
    });
  }
  async checkPage(t, i = !0) {
    var r, s, l;
    const { data: n, error: o } = await c(this, p).checkPage(t);
    if (o) {
      (r = c(this, b)) == null || r.peek("danger", {
        data: { message: "Failed to check page sustainability." }
      });
      return;
    }
    if (n) {
      if (!n.carbonRating && !((s = n.resourceGroups) != null && s.length)) {
        (l = c(this, b)) == null || l.peek("danger", {
          data: { message: "The page couldn't be analysed. Check that it is published and reachable, then run the report again." }
        });
        return;
      }
      return i || await this.savePageData(t, n), n;
    }
  }
  async getPageData(t) {
    var o;
    const { data: i, error: n } = await c(this, p).getPageData(t);
    if (n) {
      (o = c(this, b)) == null || o.peek("danger", {
        data: { message: "Failed to load page data." }
      });
      return;
    }
    if (i)
      return i;
  }
  async savePageData(t, i) {
    return await c(this, p).savePageData(t, i);
  }
  async getOverviewData(t, i, n, o) {
    var l;
    const { data: r, error: s } = await c(this, p).getOverviewData(t, i, n, o);
    if (s) {
      (l = c(this, b)) == null || l.peek("danger", {
        data: { message: "Failed to load overview data." }
      });
      return;
    }
    r && c(this, S).setValue(r);
  }
  async getAverageData() {
    var n;
    const { data: t, error: i } = await c(this, p).getAverageData();
    if (i) {
      (n = c(this, b)) == null || n.peek("danger", {
        data: { message: "Failed to load average data." }
      });
      return;
    }
    t && c(this, O).setValue(t);
  }
}
p = new WeakMap(), b = new WeakMap(), S = new WeakMap(), O = new WeakMap();
const G = new te("SustainabilityContext"), Fe = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  SUSTAINABILITY_CONTEXT: G,
  SustainabilityContext: P,
  default: P
}, Symbol.toStringTag, { value: "Module" }));
var Ye = Object.defineProperty, He = Object.getOwnPropertyDescriptor, Q = (a, e, t, i) => {
  for (var n = i > 1 ? void 0 : i ? He(e, t) : e, o = a.length - 1, r; o >= 0; o--)
    (r = a[o]) && (n = (i ? r(e, t, n) : r(n)) || n);
  return i && n && Ye(e, t, n), n;
};
const Je = "sustainability-carbon-rating";
let $ = class extends re {
  constructor() {
    super(...arguments), this.carbonRating = void 0;
  }
  _getColour(a) {
    return a == "E" || a == "F" ? "danger" : a == "D" ? "warning" : "positive";
  }
  render() {
    return se`
    <uui-tag .color=${this._getColour(this.carbonRating)}>
      ${this.carbonRating}
    </uui-tag>
    `;
  }
};
Q([
  ie({ type: String })
], $.prototype, "carbonRating", 2);
$ = Q([
  ne(Je)
], $);
const it = (a, e) => {
  e.registerMany(ke), a.consumeContext(ee, async (t) => {
    if (!t) return;
    const i = t.getOpenApiConfiguration();
    w.setConfig({
      auth: () => t.getLatestToken(),
      baseUrl: i.base,
      credentials: i.credentials
    }), w.interceptors.request.use(async (n, o) => {
      const r = await i.token();
      return n.headers.set("Authorization", `Bearer ${r}`), n;
    }), e.registerMany([
      ...le,
      ..._e
    ]), a.provideContext(G, new P(a));
  });
};
export {
  G as S,
  $ as a,
  Le as b,
  Be as c,
  it as o
};
//# sourceMappingURL=index-jii1IAL6.js.map
