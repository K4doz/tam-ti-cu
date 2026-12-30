// Phép tính tâm tỉ cự, dùng được cho điểm 2 chiều và 3 chiều. Kiểm tra: node test.js
const TAM = {
  sub: (p, q) => p.map((x, i) => x - q[i]),
  dot: (p, q) => p.reduce((t, x, i) => t + x * q[i], 0),
  len: p => Math.hypot(...p),
  sum: w => w.reduce((t, x) => t + x, 0),
  // Tọa độ (hoặc trọng số) nhập vào là bội của 0,5 hoặc 0,1 nên |s| < 1e-9 chỉ xảy ra khi s = 0.
  F: (M, P, w) => M.map((m, k) => P.reduce((t, p, i) => t + w[i] * (p[k] - m), 0)),
  phi: (M, P, w) => P.reduce((t, p, i) => t + w[i] * TAM.dot(TAM.sub(p, M), TAM.sub(p, M)), 0),
  tam(P, w) {
    const s = TAM.sum(w);
    return Math.abs(s) < 1e-9 ? null : P[0].map((_, k) => P.reduce((t, p, i) => t + w[i] * p[k], 0) / s);
  },
  // Hình chiếu của X lên đường thẳng EF (E khác F)
  chieu(X, E, F) {
    const u = TAM.sub(F, E), t = TAM.dot(TAM.sub(X, E), u) / TAM.dot(u, u);
    return E.map((e, i) => e + t * u[i]);
  },
  // Hình chiếu của X lên mặt phẳng n.x + d = 0
  chieuMP(X, n, d) {
    const t = (TAM.dot(X, n) + d) / TAM.dot(n, n);
    return X.map((x, i) => x - t * n[i]);
  },
  // Tọa độ tỉ cự (x+y+z=1) của P đối với tam giác ABC trong mặt phẳng; null nếu A, B, C thẳng hàng
  toaDo(P, A, B, C) {
    const S = (X, Y, Z) => (Y[0] - X[0]) * (Z[1] - X[1]) - (Y[1] - X[1]) * (Z[0] - X[0]), D = S(A, B, C);
    return Math.abs(D) < 1e-9 ? null : [S(P, B, C) / D, S(A, P, C) / D, S(A, B, P) / D];
  },
  // Đọc "3", "-1,5", "43/9" hoặc "-1;2;1". Trả về mảng số, hoặc null nếu không đọc được.
  doc(s) {
    const r = s.replace(/[()\s]/g, '').replace(/−/g, '-').split(';').map(t => {
      const m = /^([+-]?\d+(?:[.,]\d+)?)(?:\/(\d+(?:[.,]\d+)?))?$/.exec(t), f = x => +x.replace(',', '.');
      return m ? f(m[1]) / (m[2] ? f(m[2]) : 1) : NaN;
    });
    return r.every(Number.isFinite) ? r : null;
  }
};
if (typeof module !== 'undefined') module.exports = TAM;
