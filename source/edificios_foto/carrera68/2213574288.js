export const medidas = { ancho: 35.6, fondo: 45.4, alto: 56.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 35.6, D = 45.4, R = 0.75;
  const C = 0xc9bfa9, C2 = 0xbdb39d, SOF = 0xa89f8c;
  const G = 0x39434a, G2 = 0x4b585f, M = 0x4a4d4e, ACERO = 0x9a9c9b;
  const NF = 24, NL = 22, bx = W / NF, bz = D / NL;
  const Y = k => 11.5 + 3.5 * k;
  const H = 0.35;
  const LOG = 16 * bx;            // end of the double-height loggia
  const LZ = 2 * bz;              // loggia return on the left side
  const VX0 = 10 * bx, VX1 = 17 * bx, VY0 = Y(7), VY1 = Y(9); // upper void
  const LOWZ = 10 * bz;           // the rear part comes down one more storey
  const TZ = 5 * bz;              // tall windows on the left side

  // point on a facade: u along it, d inward from the lot edge
  const pt = (f, u, y, d) =>
    f === 'frente' ? [u, y, d] :
    f === 'fondo' ? [u, y, D - d] :
    f === 'izq' ? [d, y, u] : [W - d, y, u];
  const bloque = (f, u0, u1, y0, y1, d0, d1, abajo, col) => {
    const a = pt(f, u0, y0, d0), b = pt(f, u1, y1, d1);
    const x0 = Math.min(a[0], b[0]), x1 = Math.max(a[0], b[0]);
    const z0 = Math.min(a[2], b[2]), z1 = Math.max(a[2], b[2]);
    caja(x0, x1, y0, y1, z0, z1, 'concreto', col || C);
    if (abajo) cuad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], 'concreto', SOF);
  };
  const viga = (f, u0, u1, yc) => bloque(f, u0, u1, yc - H, yc + H, 0.05, R, true);
  const poste = (f, u, y0, y1, w, d) => {
    const L = (f === 'frente' || f === 'fondo') ? W : D;
    bloque(f, Math.max(0, u - w / 2), Math.min(L, u + w / 2), y0, y1, 0, d || R, false);
  };
  const pata = (f, ub, ut, yt) => {
    const h = 0.75, d0 = 0.15, d1 = 1.35;
    const a = pt(f, ub - h, 0, d0), b = pt(f, ub + h, 0, d0);
    const c = pt(f, ut + h, yt, d0), d = pt(f, ut - h, yt, d0);
    const a2 = pt(f, ub - h, 0, d1), b2 = pt(f, ub + h, 0, d1);
    const c2 = pt(f, ut + h, yt, d1), e2 = pt(f, ut - h, yt, d1);
    cuad(a, b, c, d, 'concreto', C);
    cuad(a2, b2, c2, e2, 'concreto', C2);
    cuad(a, a2, e2, d, 'concreto', C2);
    cuad(b, b2, c2, c, 'concreto', C2);
  };

  // ---------- upper volumes (glass skin behind the concrete grid) ----------
  caja(0, W, 10.8, 11.9, 0, D, 'concreto', C);
  cuad([0, 10.8, 0], [W, 10.8, 0], [W, 10.8, LOWZ], [0, 10.8, LOWZ], 'concreto', SOF);
  caja(R, W - R, 11.9, Y(2), 4.2, D - R, 'vidrio', G);
  caja(LOG, W - R, 11.9, Y(2), R, 4.2, 'vidrio', G);
  caja(R, W - R, Y(2), VY0, R, D - R, 'vidrio', G);
  caja(R, W - R, VY0, VY1, 4.2, D - R, 'vidrio', G);
  caja(R, VX0, VY0, VY1, R, 4.2, 'vidrio', G);
  caja(VX1, W - R, VY0, VY1, R, 4.2, 'vidrio', G);
  caja(R, W - R, VY1, Y(12), R, D - R, 'vidrio', G);

  // lower rear storey
  caja(0, W, 7.4, 8.4, LOWZ, D, 'concreto', C);
  cuad([0, 7.4, LOWZ], [W, 7.4, LOWZ], [W, 7.4, D], [0, 7.4, D], 'concreto', SOF);
  caja(R, W - R, 8.4, 10.8, LOWZ, D - R, 'vidrio', G);
  pano('frente', 0, W, 8.4, 10.8, LOWZ - 0.03, 'concreto', C2);

  // ---------- main facade grid ----------
  for (let i = 0; i <= NF; i++) {
    const u = i * bx, w = (i === 0 || i === NF) ? 1.0 : 0.46;
    if (i <= 16) {
      if (i % 2 === 0) poste('frente', u, 11.9, Y(2), i === 0 ? 1.3 : 0.85, 0.95);
    } else poste('frente', u, 11.9, Y(2), w);
    if (i > 10 && i < 17) {
      poste('frente', u, Y(2), VY0, w);
      poste('frente', u, VY1, 55.6, w);
    } else poste('frente', u, Y(2), 55.6, w);
  }
  viga('frente', LOG, W - 0.05, Y(1));
  viga('frente', 0.05, W - 0.05, Y(2));
  for (let k = 5; k <= 12; k++) {
    if (k === 8) {
      viga('frente', 0.05, VX0, Y(k));
      viga('frente', VX1, W - 0.05, Y(k));
    } else viga('frente', 0.05, W - 0.05, Y(k));
  }
  // beam with the gentle ramp between the two tall storeys
  const S0 = 9 * bx, S1 = 13 * bx, YA = 23.75, YB = 22.5;
  viga('frente', 0.05, S0, YA);
  viga('frente', S1, W - 0.05, YB);
  cuad([S0, YA - H, 0.05], [S1, YB - H, 0.05], [S1, YB + H, 0.05], [S0, YA + H, 0.05], 'concreto', C);
  cuad([S0, YA - H, 0.05], [S1, YB - H, 0.05], [S1, YB - H, R], [S0, YA - H, R], 'concreto', SOF);
  cuad([S0, YA + H, 0.05], [S1, YB + H, 0.05], [S1, YB + H, R], [S0, YA + H, R], 'concreto', C);
  const ym = x => x <= S0 ? YA : x >= S1 ? YB : YA + (YB - YA) * (x - S0) / (S1 - S0);

  for (let i = 0; i < NF; i++) {
    const a = i * bx + (i === 0 ? 0.76 : 0.23), b = (i + 1) * bx - (i === NF - 1 ? 0.76 : 0.23);
    const m = ym((i + 0.5) * bx);
    const op = { vidrio: i % 5 === 2 ? G2 : G, marco: M, grosor: 0.06, saliente: 0.05, ny: 2 };
    ventana('frente', a, b, Y(2) + H, m - H, R - 0.02, op);
    ventana('frente', a, b, m + H, Y(5) - H, R - 0.02, op);
    for (let k = 5; k < 12; k++) {
      if ((k === 7 || k === 8) && i >= 10 && i < 17) continue;
      const claro = (i * 3 + k * 5) % 7 === 0;
      const y0 = Y(k) + H, y1 = Y(k + 1) - H;
      if (k < 8) {
        ventana('frente', a, b, y0, y1, R - 0.02,
          { vidrio: claro ? G2 : G, marco: M, grosor: 0.06, saliente: 0.05 });
      } else {
        // high storeys: flat frame strips over the glass volume
        if (claro) pano('frente', a, b, y0, y1, R - 0.02, 'vidrio', G2);
        pano('frente', a, b, y0, y0 + 0.08, R - 0.05, 'metal', M);
        pano('frente', a, b, y1 - 0.08, y1, R - 0.05, 'metal', M);
      }
    }
    if (i >= 16) for (let k = 0; k < 2; k++) {
      ventana('frente', a, b, Y(k) + 0.42, Y(k + 1) - H, R - 0.02,
        { vidrio: G, marco: M, grosor: 0.06, saliente: 0.05 });
    }
  }

  // double-height corner loggia
  cuad([0.05, 18.14, 0.05], [LOG, 18.14, 0.05], [LOG, 18.14, 4.2], [0.05, 18.14, 4.2], 'concreto', SOF);
  for (let i = 0; i < 8; i++) {
    const a = i * 2 * bx, b = a + 2 * bx;
    ventana('frente', Math.max(a, R) + 0.03, b - 0.03, 11.95, 18.1, 4.17,
      { vidrio: G, marco: M, nx: 2, ny: 3 });
    baranda('frente', a + (i ? 0.43 : 0.66), b - 0.43, 11.9, 0.6,
      { alto: 1.4, vidrio: 0x9fb4b4, color: ACERO });
  }
  baranda('izq', 0.96, LZ - 0.25, 11.9, 0.6, { alto: 1.4, vidrio: 0x9fb4b4, color: ACERO });

  // large void in the upper storeys
  techo(VX0, VX1, 0.1, 4.2, VY0 + 0.03, 'concreto', C2);
  cuad([VX0, VY1 - H, 0.1], [VX1, VY1 - H, 0.1], [VX1, VY1 - H, 4.2], [VX0, VY1 - H, 4.2], 'concreto', SOF);
  ventana('frente', VX0 + 0.05, VX1 - 0.05, VY0 + 0.1, VY1 - H, 4.17, { vidrio: G, marco: M, nx: 7, ny: 2 });
  baranda('frente', VX0 + 0.23, VX1 - 0.23, VY0 + H, 0.5, { alto: 1.0, vidrio: 0x9fb4b4, color: ACERO });

  // ---------- side facades ----------
  for (const f of ['izq', 'der']) {
    const izq = f === 'izq';
    for (let j = 1; j < NL; j++) {
      const u = j * bz;
      poste(f, u, izq && j === 1 ? Y(2) : 11.9, 55.6, 0.55);
      if (j >= 10) poste(f, u, 8.4, 10.8, 0.55);
    }
    for (let k = 1; k <= 12; k++) {
      let s = R;
      if (izq && k === 1) s = LZ;
      if (izq && (k === 3 || k === 4)) s = TZ;
      viga(f, s, D - R, Y(k));
    }
    if (izq) viga(f, R, TZ, YA);
    const p = izq ? R - 0.03 : W - R + 0.03;
    const p2 = izq ? R - 0.05 : W - R + 0.05;
    for (let j = 0; j < NL; j++) {
      const a = j * bz + (j === 0 ? 0.8 : 0.28), b = (j + 1) * bz - (j === NL - 1 ? 0.8 : 0.28);
      for (let k = (j >= 10 ? -1 : 0); k < 12; k++) {
        if (izq && k < 2 && k >= 0 && j < 2) continue;
        if (izq && j < 5 && k >= 2 && k < 5) continue;
        const y0 = Y(k) + 0.4, y1 = Y(k + 1) - (k === -1 ? 0.7 : H);
        if (izq && (j * 7 + k * 5) % 4 !== 0) pano(f, a, b, y0 + 0.75, y1, p, 'liso', 0x7d7f7c);
        pano(f, a, b, y0 + 0.68, y0 + 0.76, p2, 'metal', M);
        if (izq) pano(f, (a + b) / 2 - 0.03, (a + b) / 2 + 0.03, y0, y1, p2, 'metal', M);
      }
      if (izq && j < 5) {
        ventana(f, a, b, Y(2) + H, YA - H, R - 0.02, { vidrio: G, marco: M, nx: 2, ny: 2 });
        ventana(f, a, b, YA + H, Y(5) - H, R - 0.02, { vidrio: G, marco: M, nx: 2, ny: 2 });
      }
    }
  }

  // ---------- back facade ----------
  for (let i = 0; i <= NF; i++) {
    const w = (i === 0 || i === NF) ? 1.0 : 0.46;
    poste('fondo', i * bx, 11.9, 55.6, w);
    poste('fondo', i * bx, 8.4, 10.8, w);
  }
  for (let k = 1; k <= 12; k++) viga('fondo', 0.05, W - 0.05, Y(k));
  for (let k = -1; k < 12; k++)
    pano('fondo', R, W - R, Y(k) + 1.08, Y(k) + 1.16, D - R + 0.04, 'metal', M);

  // ---------- open crown and roof ----------
  bloque('frente', 0, W, 55.6, 56.2, 0, R, true);
  bloque('fondo', 0, W, 55.6, 56.2, 0, R, true);
  bloque('izq', R, D - R, 55.6, 56.2, 0, R, true);
  bloque('der', R, D - R, 55.6, 56.2, 0, R, true);
  techo(R, W - R, R, D - R, Y(12) + 0.06, 'concreto', 0x9c978c);
  caja(10, 25.6, Y(12), 56.0, 15, 31, 'concreto', C2);
  caja(12, 16, Y(12), 55.2, 33, 37, 'metal', ACERO);
  caja(19, 23, Y(12), 55.2, 33, 37, 'metal', ACERO);

  // ---------- V-shaped columns ----------
  const pies = [0.9, 8.9, 17.8, 26.7, 34.7];
  for (const f of ['frente', 'fondo']) {
    const yt = f === 'frente' ? 10.8 : 7.4;
    for (let i = 0; i < 4; i++) {
      const ap = 4.45 + 8.9 * i;
      pata(f, i === 0 ? pies[0] : pies[i] + 0.7, ap - 0.65, yt);
      pata(f, i === 3 ? pies[4] : pies[i + 1] - 0.7, ap + 0.65, yt);
      bloque(f, ap - 0.8, ap + 0.8, yt - 0.9, yt, 0.17, 1.33, true);
      if (i > 0) bloque(f, pies[i] - 0.8, pies[i] + 0.8, 0, 1.3, 0.17, 1.33, false);
    }
  }
  for (const f of ['izq', 'der']) {
    pata(f, 0.9, 5.4, 10.8);
    pata(f, 12.4, 9.6, 10.8);
    pata(f, 13.7, 17.0, 10.8);
    pata(f, 24.0, 19.8, 10.8);
    pata(f, 25.3, 28.0, 7.4);
    pata(f, 33.8, 31.0, 7.4);
    pata(f, 35.2, 38.0, 7.4);
    pata(f, 44.5, 41.4, 7.4);
    for (const u of [13.05, 24.65, 34.5]) bloque(f, u - 0.7, u + 0.7, 0, 1.2, 0.17, 1.33, false);
  }

  // ---------- recessed lower storeys ----------
  const X0 = 5, X1 = 30.6, Z0 = 6;
  caja(X0, X1, 0, 10.8, Z0, LOWZ, 'concreto', C2);
  caja(4, 31.6, 0, 7.4, LOWZ, 41, 'concreto', C2);
  caja(3, X0, 0, 10.8, 13.5, LOWZ, 'concreto', C);
  caja(X1, 32.6, 0, 10.8, 13.5, LOWZ, 'concreto', C);
  const pisos = [[0.1, 3.2], [4.1, 7.0], [7.9, 10.5]];
  for (const q of pisos) {
    rejilla(X0 + 0.1, X1 - 0.1, q[0], q[1], 8, 1, (a0, a1, y0, y1) => {
      ventana('frente', a0, a1, y0, y1, Z0, { vidrio: G, marco: M, nx: 3 });
    }, { margenX: 0.08, margenY: 0 });
    rejilla(Z0 + 0.1, 13.4, q[0], q[1], 3, 1, (a0, a1, y0, y1) => {
      ventana('izq', a0, a1, y0, y1, X0, { vidrio: G, marco: M, nx: 2 });
      ventana('der', a0, a1, y0, y1, X1, { vidrio: G, marco: M });
    }, { margenX: 0.08, margenY: 0 });
  }
  for (let i = 0; i < 6; i++) {
    const a = 21.5 + i * 3.2;
    ventana('izq', a, a + 2.8, 0.2, 3.4, 4, { vidrio: G, marco: M, nx: 2 });
    ventana('der', a, a + 2.8, 0.2, 3.4, 31.6, { vidrio: G, marco: M });
    ventana('fondo', 5 + i * 4.4, 8.6 + i * 4.4, 0.2, 3.4, 41, { vidrio: G, marco: M });
  }
  pano('izq', 15.6, 16.7, 0, 2.3, 2.97, 'metal', 0x77797a);

  // interior balconies overlooking the entrance hall
  caja(X0, X1, 3.3, 4.0, 5.6, Z0, 'concreto', C);
  caja(8, 27.5, 7.0, 7.8, 4.4, Z0, 'concreto', C);
  cuad([8, 7.0, 4.4], [27.5, 7.0, 4.4], [27.5, 7.0, 6], [8, 7.0, 6], 'concreto', SOF);
  baranda('frente', 8.1, 27.4, 7.8, 4.5, { alto: 1.1, vidrio: 0x8fa5a6, color: ACERO });

  // crossing steel escalators
  const escalera = (xa, xb, z0, z1) => {
    const yt = 7.7, g = 1.7;
    const s = xb > xa ? 1 : -1;
    const a = [xa, 0], b = [xa + s * 1.6, 0], c = [xb, yt - g], d = [xb, yt], e = [xa, 0.9];
    for (const z of [z0, z1]) {
      cuad([a[0], a[1], z], [b[0], b[1], z], [c[0], c[1], z], [d[0], d[1], z], 'metal', ACERO);
      cuad([a[0], a[1], z], [d[0], d[1], z], [d[0], d[1] + 0.9, z], [e[0], e[1], z], 'vidrio', 0x5d6a6d);
    }
    cuad([b[0], b[1], z0], [c[0], c[1], z0], [c[0], c[1], z1], [b[0], b[1], z1], 'metal', 0x85888a);
    cuad([a[0], a[1], z0], [d[0], d[1], z0], [d[0], d[1], z1], [a[0], a[1], z1], 'metal', 0x3c3f41);
  };
  escalera(8.2, 17.2, 3.1, 4.4);
  escalera(27.4, 18.4, 3.1, 4.4);
  caja(17.2, 18.4, 6.0, 7.75, 3.1, 4.4, 'metal', ACERO);
  cuad([17.2, 6.0, 3.1], [18.4, 6.0, 3.1], [18.4, 6.0, 4.4], [17.2, 6.0, 4.4], 'metal', 0x85888a);

  // ---------- sign and logo on the lintel ----------
  const T = 0x6f6859;
  for (const q of [[0.75, 11.4], [1.07, 11.52], [0.85, 11.08], [1.17, 11.2]])
    caja(q[0], q[0] + 0.25, q[1], q[1] + 0.22, -0.05, 0.02, 'metal', T);
  aviso('frente', 1.55, 4.0, 11.05, 11.7, -0.03, 'compensar', { fondo: C, tinta: T });
  caja(4.12, 4.16, 11.0, 11.75, -0.05, 0.02, 'metal', T);
  aviso('frente', 4.3, 7.3, 11.05, 11.7, -0.03, 'fundación universitaria', { fondo: C, tinta: T });
}
