import e, { useMemo as t, useRef as n } from "react";
// src/components/helpers.ts
var r = (e, t, n) => (r) => {
	let i = e.current;
	i && t(i, "change"), n && n(r);
}, i = (e, t, n) => (r) => {
	let i = e.current;
	i && t(i, "blur"), n && n(r);
}, a = " ", o = (e) => {
	let { blocks: t = [], separators: n = [], overflow: r = !1 } = e, i = +!r;
	return t.length - i > n.length ? [...n, a] : n;
}, s = (e, t, n) => (n && (e = e.filter((e) => n.test(e))), e.filter((e) => !(t || [a]).includes(e))), c = (e, t, n, r, i) => {
	if (!t || t.length === 0) return e.join("");
	let o = t.map((r, o) => {
		let s = e.splice(0, r), c = s.length === r, l = o === t.length - 1, u = e.length;
		if (!l && u || c && i && !l) {
			let e = (n || [])[o] ?? a;
			s.push(e);
		}
		return s.join("");
	});
	return r && e.length && (o.push((n || [])[t.length] || a), o.push(e.join(""))), o.join("");
}, l = (e, t, n) => {
	let r = (e || "").split(""), i = t.blocks || [], a = o(t);
	return c(s(r, a, t.range), i, a, t.overflow ?? !1, n ?? !1);
}, u = (e, t) => {
	let n = (t.blocks ?? []).reduce((e, t) => e + t, 0) + Array((Math.max((t.blocks ?? []).length - 1), 0)).fill("").reduce((e, n, r) => e + ((t.separators ?? [])[r] ?? a).length, 0);
	return e.length >= n;
}, d = (e, t, n, r, i) => {
	if (n === "change") return r && i;
	if (n === "blur") {
		let n = (t.separators ?? [a]).includes(e[e.length - 1]);
		return !u(e, t) && n;
	}
	return !1;
}, f = (e, t) => {
	let n = e;
	return (e, r) => {
		let { value: i, selectionStart: a, selectionEnd: o } = e, s = n.length < i.length, c = i.length === a && i.length === o, u = l(i, t, d(i, t, r, s, c));
		e.value = u, r === "change" && (c ? (e.selectionStart = u.length, e.selectionEnd = u.length) : (e.selectionStart = a, e.selectionEnd = o)), n = e.value;
	};
}, p = ({ options: a, defaultValue: o, onChange: s, onBlur: c, ...u }) => {
	let d = t(() => l(o ? `${o}` : "", a, !1), [o, a]), p = t(() => f(d, a), [d, a]), m = n(null);
	return /* @__PURE__ */ e.createElement("input", {
		ref: m,
		defaultValue: d ?? "",
		onChange: r(m, p, s),
		onBlur: i(m, p, c),
		...u
	});
}, m = ".", h = " ", g = 0, _ = !1, v = (e, t, n, r) => (r ? e.replace(/^0+/, "") || "0" : e).split("").reverse().reduce((e, n, r) => `${n}${r % 3 == 0 && r > 0 ? t : ""}${e}`, "") || (n ? "0" : ""), y = (e, t, n) => {
	let r = e.substring(0, t);
	return n ? r.padEnd(t, "0") : r;
}, b = (e, t, n) => {
	if (e === "") return "";
	let { delimiter: r = m, separator: i = h, decimals: a = g, padDecimals: o = _ } = t, s = e.includes(r), [c = "", l = ""] = e.split(r).map((e) => e.replace(/\D/g, ""));
	if (!s && c === "" && l === "") return "";
	let u = n === "blur" && a > 0 && o, d = y(l, a, u), f = a > 0 && (s || u);
	return `${v(c, i, n === "blur" && f, n === "blur")}${f && (n !== "blur" || d !== "") ? r : ""}${d}`;
}, x = (e, t, n) => {
	let { delimiter: r = m } = n, i = e.replace(r, "");
	return e.includes(r) && i === t;
}, S = (e, t) => {
	let n = e;
	return (e, r) => {
		let { value: i, selectionStart: a, selectionEnd: o } = e, s = n.length < i.length, c = i.length === a && i.length === o, l = x(n, i, t), u = b(i, t, r);
		e.value = u, r === "change" && (c ? (e.selectionStart = u.length, e.selectionEnd = u.length) : s ? (e.selectionStart = (a || 0) + (u.length - i.length), e.selectionEnd = (o || 0) + (u.length - i.length)) : l ? (e.selectionStart = (a || 0) + 1, e.selectionEnd = (o || 0) + 1) : (e.selectionStart = a, e.selectionEnd = o)), n = e.value;
	};
}, C = ({ options: a, defaultValue: o, onChange: s, onBlur: c, ...l }) => {
	let u = t(() => b(o ? `${o}` : "", a, "blur"), [o, a]), d = t(() => S(u, a), [u, a]), f = n(null);
	return /* @__PURE__ */ e.createElement("input", {
		ref: f,
		defaultValue: u ?? "",
		onChange: r(f, d, s),
		onBlur: i(f, d, c),
		inputMode: "decimal",
		style: { textAlign: "right" },
		...l
	});
};
export { p as BlocksRangeInput, C as NumberInput };
