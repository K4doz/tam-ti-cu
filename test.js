const assert = require('assert'), T = require('./tam.js'), Q = require('./cau-hoi.js');
const near = (a, b) => [].concat(a).forEach((x, i) => assert(Math.abs(x - [].concat(b)[i]) < 1e-6, a + ' khác ' + b));
const rnd = () => Math.random() * 10 - 5, pt = d => Array.from({length: d}, rnd);
for (let k = 0; k < 500; k++) for (const d of [2, 3]) {
  const P = [pt(d), pt(d), pt(d)], M = pt(d), w = [1, 2, -1].map(x => x * (1 + k % 3));
  const I = T.tam(P, w), s = T.sum(w);
  near(T.F(I, P, w), Array(d).fill(0));
  near(T.F(M, P, w), T.sub(I, M).map(x => s * x));
  near(T.phi(M, P, w), s * T.len(T.sub(M, I)) ** 2 + T.phi(I, P, w));
  let c = 0; for (let i = 0; i < 3; i++) for (let j = 0; j < i; j++) c += w[i] * w[j] * T.len(T.sub(P[i], P[j])) ** 2;
  near(T.phi(I, P, w), c / s);
  const z = [1, 1, -2], v = T.F(M, P, z); assert.equal(T.tam(P, z), null);
  near(v, T.F(pt(d), P, z)); near(T.phi(M, P, z), T.phi(P[0], P, z) + 2 * T.dot(T.sub(P[0], M), v));
  if (d === 2) near(T.tam(P, T.toaDo(M, ...P)), M);
}
// Đáp số phần tự kiểm tra: tính lại từ dữ kiện
const a = n => Q.find(q => q.n === n).a, mp = (P, w, n, d) => T.chieuMP(T.tam(P, w), n, d), S = (P, w, n, d) => T.sum(mp(P, w, n, d));
near(S([[1,-2,3],[3,2,-1],[0,2,1]], [1,1,2], [1,1,-2], -6), a(3));
near(S([[2,-3,7],[0,4,-3],[4,2,5]], [1,1,1], [0,0,1], 0), a(4));
{ const P = [[1,0,2],[2,3,-1],[0,3,2]], w = [1,1,1]; near(T.len(T.F(mp(P, w, [1,-2,2], -7), P, w)), a(5)); }
{ const m = mp([[1,2,3],[-3,4,5],[1,3,-1]], [1,-1,2], [2,-1,-1], 0); near(m[0] - m[1] + 2 * m[2], a(8)); }
near(mp([[6,4,-7],[2,2,-1]], [1,-3], [1,-1,1], 2), a(9));
near(S([[1,0,2],[1,1,3],[3,2,0]], [1,2,-1], [1,2,-2], 1), a(13));
{ const P = [[2,0,1],[-1,-6,7]], w = [2,1]; near(T.phi(mp(P, w, [1,-1,1], -3), P, w), a(14)); }
{ const P = [[5,-2,0],[4,5,-2],[0,3,2]]; let m = 1e9;
  for (let x = -10; x < 10; x += 1e-4) m = Math.min(m, 2 * T.len(T.F([x,0,0], P, [1,1,1])) + 3 * T.len(T.F([x,0,0], P, [0,1,1])));
  near(m, 6 * Math.sqrt(37)); near(6 + 37, a(6)); }
near(T.doc('43/9'), 43/9); near(T.doc('(-1; 2; 1)'), [-1,2,1]); near(T.doc('−1,5'), -1.5);
for (const x of ['', 'abc', '1/', '1;;2', '1/0']) assert.equal(T.doc(x), null);
console.log('Đạt');
