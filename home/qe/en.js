/* 영어판: 그림 도구 안에 들어 있는 한글을 그리는 순간에 영어로 바꾼다. 바꾸지 못한 한글은 window.KO 에 모인다 */
(() => { const D = window.EN ??= {}; D['목소리는 음성 합성으로 만들었습니다'] = 'Computer-generated voice'; window.KO = new Set(); if (typeof CanvasRenderingContext2D === 'undefined') return;
const P = CanvasRenderingContext2D.prototype, has = /[가-힣]/;
for (const n of ['fillText', 'strokeText']) { const o = P[n]; P[n] = function (s, x, y, ...r) { s = String(s); if (!has.test(s)) return o.call(this, s, x, y, ...r); const v = D[s]; if (v === undefined) { window.KO.add(s); return o.call(this, s, x, y, ...r); } const [q, k] = Array.isArray(v) ? v : [v, 1]; this.save(); this.translate(x, y); this.scale(k, k); o.call(this, q, 0, 0); this.restore(); }; }
const m = P.measureText; P.measureText = function (s) { const v = D[s]; return m.call(this, v === undefined ? s : Array.isArray(v) ? v[0] : v); }; })();
