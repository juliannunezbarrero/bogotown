export const medidas = { ancho: 24.0, fondo: 21.4, alto: 20.05 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa05e47, BR2 = 0x935440, COP = 0x5b4a44, MK = 0x2a2b2e, GRIS = 0x8b8a86, CLARO = 0xc4c0b6;
  const G = [0x7d8b94, 0xb4babb, 0x55636e, 0x2f3d4a];
  const F = 2.55, H = 18.35, R = 17.6;

  // ---------- main solid volumes ----------
  caja(5.1, 23.8, 0, R, 0.55, 21.2, 'ladrillo', BR);
  caja(0.5, 5.1, 0, R, 4.1, 21.2, 'ladrillo', BR);
  caja(0.5, 5.1, 0, R, 3.2, 4.1, 'ladrillo', BR);

  // ---------- helpers for the two street faces (s = metres from the left end, d = depth) ----------
  const m = (c, s) => c === 'izq' ? 21.2 - s : 5.15 + s * (18.65 / 17.1);
  const pl = (c, d) => c === 'izq' ? 0.2 + d : 0.25 + d;
  const bx = (c, s0, s1, y0, y1, d0, d1, mat, col) => {
    const a = Math.min(m(c, s0), m(c, s1)), b = Math.max(m(c, s0), m(c, s1));
    if (c === 'izq') caja(pl(c, d0), pl(c, d1), y0, y1, a, b, mat, col);
    else caja(a, b, y0, y1, pl(c, d0), pl(c, d1), mat, col);
  };
  const vt = (c, s0, s1, y0, y1, d, op) => {
    const a = Math.min(m(c, s0), m(c, s1)), b = Math.max(m(c, s0), m(c, s1));
    ventana(c, a, b, y0, y1, pl(c, d), op);
  };
  // large window: low fixed strip plus upper panes with uneven mullions
  const grande = (c, s0, s1, y0, y1, d, g, cortes) => {
    const ym = y0 + 0.42;
    vt(c, s0, s1, y0, ym, d, { vidrio: g === G[1] ? G[0] : g, marco: MK, grosor: 0.05, nx: 2, ny: 1 });
    vt(c, s0, s1, ym, y1, d, { vidrio: g, marco: MK, grosor: 0.06 });
    for (const f of cortes) {
      const s = s0 + (s1 - s0) * f;
      bx(c, s - 0.03, s + 0.03, ym, y1, d - 0.05, d + 0.01, 'metal', MK);
    }
  };

  const fachada = (c) => {
    // projecting brick piers; the window bays between them are recessed
    for (const [a, b] of [[0, 4.2], [6.75, 7.7], [11.95, 12.9], [15.75, 17.1]])
      bx(c, a, b, 0, 5 * F + 2.35, 0, 0.3, 'ladrillo', BR);
    bx(c, 0, 17.1, 5 * F + 2.35, H, 0, 0.3, 'ladrillo', BR);
    bx(c, 0, 17.1, H - 0.07, H, -0.05, 0.32, 'liso', COP);

    for (let j = 0; j < 7; j++) {
      const b = j * F, y0 = b + 0.45, y1 = b + 2.35;
      const g = (i) => G[(i * 2 + j * 3 + (j > 3 ? 1 : 0)) % 4];
      // column 1: small windows on the flat wall
      if (j === 0) {
        vt(c, 0.5, 2.0, 0.25, 2.15, 0, { vidrio: G[2], marco: MK, nx: 1, ny: 2 });
      } else {
        vt(c, 0.47, 2.05, b + 0.95, y1, 0, { vidrio: j % 3 === 2 ? G[2] : (j % 2 ? G[1] : G[0]), marco: MK });
        const s = 0.47 + 1.58 * 0.66;
        bx(c, s - 0.03, s + 0.03, b + 0.95, y1, -0.05, 0.01, 'metal', MK);
        bx(c, 0.42, 2.1, b + 0.87, b + 0.95, -0.05, 0.02, 'ladrillo', BR2);
      }
      const d = j === 6 ? 0 : 0.3;
      // column 2
      if (j === 6) grande(c, 4.3, 6.7, b + 0.7, y1, d, G[0], [0.22, 0.78]);
      else grande(c, 4.25, 6.7, y0, y1, d, j === 5 ? G[0] : j === 4 ? G[1] : j === 3 ? G[3] : g(1), [0.62, 0.82]);
      // column 3
      if (j === 6) {
        grande(c, 7.75, 10.5, y0, y1, d, G[0], [0.5, 0.82]);
        vt(c, 11.05, 11.9, b + 0.75, y1, d, { vidrio: G[2], marco: MK });
      } else if (j > 0) {
        grande(c, 7.75, 9.6, y0, y1, d, j === 5 ? G[1] : j === 4 ? G[1] : g(2), [0.6]);
        grande(c, 9.9, 11.9, y0, y1, d, j === 5 ? G[3] : j === 4 ? G[1] : g(3), [0.5]);
      }
      // column 4
      if (j === 4) {
        vt(c, 12.95, 13.8, b + 0.85, y1, d, { vidrio: G[1], marco: MK });
        vt(c, 14.85, 15.7, b + 0.85, y1, d, { vidrio: G[1], marco: MK });
      } else if (j === 0) {
        grande(c, 12.95, 14.5, 0.45, 2.35, d, G[2], [0.5]);
        vt(c, 15.0, 15.7, 0.25, 2.35, d, { vidrio: G[1], marco: MK });
      } else {
        grande(c, 12.95, 15.7, y0, y1, d, j === 5 ? G[3] : j === 6 ? G[0] : g(0), [0.36, 0.72]);
      }
    }
    // entrance in the central recess
    vt(c, 8.3, 11.35, 0.08, 2.3, 0.3, { vidrio: G[3], marco: MK, nx: 4, ny: 1 });
    bx(c, 7.7, 8.2, 0, 2.4, 0.05, 0.3, 'concreto', CLARO);
    bx(c, 11.45, 11.95, 0, 2.4, 0.05, 0.3, 'concreto', CLARO);
    bx(c, 7.7, 11.95, 2.4, 2.62, -0.15, 0.3, 'concreto', CLARO);
    bx(c, 7.7, 11.95, 0, 0.08, 0, 0.3, 'concreto', GRIS);
  };
  fachada('izq');
  fachada('frente');

  // ---------- glazed corner bay on the chamfer ----------
  const P = (u, o) => [0.35 + 0.8716 * u + 0.4903 * o, 3.05 - 0.4903 * u + 0.8716 * o];
  const L = 5.507, V = 3.75;
  const qd = (u0, u1, y0, y1, o, mat, col) => {
    const a = P(u0, o), b = P(u1, o);
    cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
  };
  const repisa = (y) => {
    const a = P(0, 0), b = P(V, 0), c = P(V, 0.13), d = P(0.1, 0.13);
    cuad([a[0], y, a[1]], [b[0], y, b[1]], [c[0], y, c[1]], [d[0], y, d[1]], 'ladrillo', BR2);
  };
  const TB = 17.95;
  let prev = 0;
  for (let j = 0; j < 7; j++) {
    const y0 = j * F + 0.45, y1 = j * F + 2.35, ym = y0 + 0.42;
    const gl = j === 6 ? G[0] : (j === 5 || j === 4) ? G[1] : j === 3 ? G[3] : G[(j + 1) % 3];
    // brick spandrels
    qd(0, L, prev, y0, 0, 'ladrillo', BR);
    caja(0.35, 0.5, prev, y0, 3.05, 4.1, 'ladrillo', BR);
    repisa(y0);
    repisa(y1);
    // blank brick next to the glass
    qd(V, L, y0, y1, 0, 'ladrillo', BR);
    const a = P(V, 0), b = P(V, 0.13);
    cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], 'ladrillo', BR2);
    // angled glass with its frame
    qd(0.1, V, y0, y1, 0.13, 'vidrio', gl);
    qd(0.1, V, y0, y0 + 0.06, 0.115, 'metal', MK);
    qd(0.1, V, y1 - 0.06, y1, 0.115, 'metal', MK);
    qd(0.1, V, ym - 0.03, ym + 0.03, 0.115, 'metal', MK);
    qd(V - 0.07, V, y0, y1, 0.115, 'metal', MK);
    qd(1.9, 1.96, y0, y1, 0.115, 'metal', MK);
    qd(2.8, 2.85, y0, ym, 0.115, 'metal', MK);
    qd(1.0, 1.05, y0, ym, 0.115, 'metal', MK);
    // return pane facing the same way as the side facade
    ventana('izq', 3.2, 4.08, y0, ym, 0.5, { vidrio: gl, marco: MK, grosor: 0.05 });
    ventana('izq', 3.2, 4.08, ym, y1, 0.5, { vidrio: gl, marco: MK, grosor: 0.05 });
    caja(0.45, 0.55, y0, y1, 3.1, 3.22, 'metal', MK);
    prev = y1;
  }
  qd(0, L, prev, TB, 0, 'ladrillo', BR);
  caja(0.35, 0.5, prev, TB, 3.05, 4.1, 'ladrillo', BR);
  qd(0, L, TB - 0.07, TB, -0.02, 'liso', COP);
  cuad([0.35, R, 3.05], [5.15, R, 0.35], [5.15, R, 3.2], [0.45, R, 3.2], 'concreto', GRIS);

  // ---------- roof ----------
  techo(0.5, 23.55, 4.35, 20.95, R + 0.02, 'concreto', GRIS);
  techo(5.4, 23.55, 0.55, 4.35, R + 0.02, 'concreto', GRIS);
  caja(0.5, 23.8, R, H, 20.95, 21.2, 'ladrillo', BR);
  caja(23.55, 23.8, R, H, 0.55, 20.95, 'ladrillo', BR);
  caja(0.5, 5.4, R, H, 4.1, 4.35, 'ladrillo', BR);
  caja(5.15, 5.4, R, H, 0.55, 4.1, 'ladrillo', BR);
  caja(0.5, 23.8, H - 0.07, H + 0.01, 20.93, 21.22, 'liso', COP);
  caja(23.53, 23.82, H - 0.07, H + 0.01, 0.55, 20.93, 'liso', COP);

  // brick chimneys just behind the left-hand parapet
  const chimenea = (x0, x1, z0, z1, y) => {
    caja(x0, x1, R, y - 0.12, z0, z1, 'ladrillo', BR);
    caja(x0 - 0.06, x1 + 0.06, y - 0.12, y, z0 - 0.06, z1 + 0.06, 'ladrillo', BR2);
  };
  chimenea(0.5, 1.9, 17.2, 17.9, 19.85);
  chimenea(0.5, 1.5, 5.2, 5.85, 20.05);
  chimenea(0.5, 1.5, 6.1, 6.75, 19.7);
  chimenea(18.5, 19.2, 0.62, 1.7, 19.85);
  // stair and lift housing
  caja(10.5, 14.5, R, 19.8, 10, 14, 'ladrillo', BR2);
  techo(10.5, 14.5, 10, 14, 19.82, 'concreto', GRIS);
  pano('frente', 12, 12.9, R + 0.02, 19.6, 9.97, 'metal', 0x55585a);

  // ---------- back and right sides (inferred) ----------
  for (let j = 0; j < 7; j++) {
    const b = j * F;
    const cols = [[1.2, 2.8], [5, 7.6], [9.4, 12], [13.2, 15.8], [17.4, 20], [21.4, 22.9]];
    cols.forEach(([a0, a1], i) => {
      const peq = i === 0 || i === 5;
      ventana('fondo', a0, a1, b + (peq ? 0.95 : 0.6), b + 2.35, 21.2,
        { vidrio: G[(i + j * 2) % 3], marco: MK, nx: peq ? 2 : 3, ny: 1 });
    });
    for (const [z0, z1] of [[3, 4.5], [9.4, 10.4], [12, 13], [17.2, 18.7]])
      ventana('der', z0, z1, b + 0.95, b + 2.35, 23.8,
        { vidrio: G[(j + Math.floor(z0)) % 3], marco: MK, nx: 2, ny: 1 });
  }
}
