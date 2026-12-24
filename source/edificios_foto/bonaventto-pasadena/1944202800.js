export const medidas = { ancho: 12, fondo: 24.2, alto: 13.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const L = 0xb5795a, L2 = 0xa3664b, LO = 0x94583f, CR = 0xd9cba4, MAR = 0x2b2523, VI = 0x8b999f;
  const MAD = 0xa9652f, MADO = 0x5a3320, HI = 0x1f1f21, GR = 0x9a958b, ROJO = 0x7d3f38;
  const F = 0.1, X0 = 0.05, X1 = 11.95, R = 1.5, T = 10.9;
  const op = { vidrio: VI, marco: MAR, nx: 2, ny: 2 };

  // ---------- main volumes ----------
  caja(X0, X1, 2.5, T, R, 10.2, 'ladrillo', L);
  caja(X0, 2.6, 0, 2.5, 0.7, 10.2, 'ladrillo', L2);
  caja(2.6, 4.0, 0, 2.5, 2.4, 10.2, 'ladrillo', L2);
  caja(4.0, 6.2, 0, 2.5, 1.5, 10.2, 'ladrillo', L2);
  caja(6.2, X1, 0, 2.5, 0.9, 10.2, 'ladrillo', L2);
  caja(3.2, 8.9, 0, T, 10.2, 14.3, 'ladrillo', L);
  caja(0.12, X1, 0, T, 14.3, 24.1, 'ladrillo', L);

  // ---------- front strip: bands and piers around the recesses ----------
  caja(X0, X1, 2.5, 3.3, F, R, 'ladrillo', L);
  caja(X0, X1, 5.55, 6.0, F, R, 'ladrillo', L);
  caja(X0, X1, 8.15, T, F, R, 'ladrillo', L);
  for (const [a, b] of [[X0, 0.9], [3.0, 3.5], [8.5, 9.0], [11.1, X1]]) {
    caja(a, b, 3.3, 5.55, F, R, 'ladrillo', L);
    caja(a, b, 6.0, 8.15, F, R, 'ladrillo', L);
  }
  caja(11.5, X1, 0, 2.5, F, 0.9, 'ladrillo', L);
  caja(6.15, 6.45, 0, 2.5, 0.5, 0.9, 'ladrillo', L);

  // soldier-course bands
  caja(X0, X1, 8.17, 8.4, F - 0.03, F, 'ladrillo', L2);
  for (const [a, b] of [[X0, 3.4], [8.6, X1]]) {
    caja(a, b, 5.57, 5.8, F - 0.03, F, 'ladrillo', L2);
    caja(a, b, 3.08, 3.28, F - 0.03, F, 'ladrillo', L2);
  }
  caja(X0, X1, 2.5, 2.58, F - 0.03, F, 'ladrillo', LO);

  // ---------- outer bays, floors 2 and 3 ----------
  for (const y of [3.3, 6.0]) {
    const h = y < 4 ? 2.25 : 2.15;
    for (const [a, b] of [[0.9, 3.0], [9.0, 11.1]]) {
      ventana('frente', a + 0.35, b - 0.2, y + 0.05, y + h - 0.2, R, op);
      baranda('frente', a, b, y, F + 0.06, { alto: 0.85, color: HI, cada: 0.12 });
      caja(a, b, y, y + 0.05, F, F + 0.16, 'ladrillo', L2);
    }
    // security grille on the left bay of floor 2
    if (y < 4) {
      for (let i = 1; i < 8; i++) {
        const yy = y + 0.1 + i * 0.23;
        caja(1.25, 2.8, yy, yy + 0.02, R - 0.09, R, 'metal', HI);
      }
    }
    // central recess: cream lining and glazed doors
    pano('frente', 3.5, 8.5, y, y + h, R - 0.015, 'liso', CR);
    pano('der', F + 0.12, R, y, y + h, 3.515, 'liso', CR);
    pano('izq', F + 0.12, R, y, y + h, 8.485, 'liso', CR);
    ventana('frente', 3.65, 5.15, y + 0.05, y + h - 0.12, R - 0.02, { vidrio: VI, marco: MAR, nx: 2, ny: 1 });
    ventana('frente', 6.85, 8.35, y + 0.05, y + h - 0.12, R - 0.02, { vidrio: VI, marco: MAR, nx: 2, ny: 1 });
  }

  // ---------- curved central balconies ----------
  const balcon = (yb, yt, s) => {
    const n = 16, xa = 3.4, w = 5.2;
    const zf = (x) => { const u = (x - 6) / 2.6; return F - 0.02 - s * (1 - u * u); };
    for (let i = 0; i < n; i++) {
      const a = xa + w * i / n, b = xa + w * (i + 1) / n, za = zf(a), zb = zf(b);
      cuad([a, yb, za], [b, yb, zb], [b, yt, zb], [a, yt, za], 'ladrillo', L);
      cuad([a, yt - 0.2, za - 0.015], [b, yt - 0.2, zb - 0.015], [b, yt, zb - 0.015], [a, yt, za - 0.015], 'ladrillo', L2);
      cuad([a, yt, F + 0.02], [b, yt, F + 0.02], [b, yt, zb - 0.015], [a, yt, za - 0.015], 'ladrillo', L2);
      cuad([a, yb, F + 0.02], [b, yb, F + 0.02], [b, yb, zb], [a, yb, za], 'concreto', GR);
      // rails
      for (const [q, t] of [[0.06, 0.03], [0.66, 0.025], [0.85, 0.05]]) {
        cuad([a, yt + q, za + 0.05], [b, yt + q, zb + 0.05], [b, yt + q + t, zb + 0.05], [a, yt + q + t, za + 0.05], 'metal', HI);
      }
      cuad([a, yt + 0.9, za + 0.02], [b, yt + 0.9, zb + 0.02], [b, yt + 0.9, zb + 0.08], [a, yt + 0.9, za + 0.08], 'metal', HI);
    }
    const m = 44;
    for (let i = 0; i <= m; i++) {
      const x = xa + 0.02 + (w - 0.04) * i / m, z = zf(x) + 0.05;
      cuad([x - 0.01, yt, z], [x + 0.01, yt, z], [x + 0.01, yt + 0.88, z], [x - 0.01, yt + 0.88, z], 'metal', HI);
    }
    // wrought-iron half circles in the centre
    for (const r of [0.3, 0.45, 0.6]) {
      for (let i = 0; i < 12; i++) {
        const t0 = Math.PI * i / 12, t1 = Math.PI * (i + 1) / 12;
        const p = (rr, t) => { const x = 6 + rr * Math.cos(t); return [x, yt + 0.06 + rr * Math.sin(t), zf(x) + 0.035]; };
        cuad(p(r, t0), p(r, t1), p(r + 0.03, t1), p(r + 0.03, t0), 'metal', HI);
      }
    }
  };
  balcon(3.0, 3.32, 0.8);
  balcon(5.56, 6.02, 1.1);

  // ---------- cylindrical tower ----------
  const CZ = 0.55, N = 28;
  const anillo = (r, y0, y1, mat, col) => {
    for (let i = 0; i < N; i++) {
      const t0 = 2 * Math.PI * i / N, t1 = 2 * Math.PI * (i + 1) / N;
      const xa = 6 + r * Math.cos(t0), za = CZ + r * Math.sin(t0);
      const xb = 6 + r * Math.cos(t1), zb = CZ + r * Math.sin(t1);
      cuad([xa, y0, za], [xb, y0, zb], [xb, y1, zb], [xa, y1, za], mat, col);
    }
  };
  const tapa = (r, y, mat, col) => {
    for (let i = 0; i < N; i += 2) {
      const p = (k) => [6 + r * Math.cos(2 * Math.PI * k / N), y, CZ + r * Math.sin(2 * Math.PI * k / N)];
      cuad([6, y, CZ], p(i), p(i + 1), p(i + 2), mat, col);
    }
  };
  anillo(1.0, 3.3, 8.15, 'liso', CR);
  anillo(1.02, 8.15, 8.85, 'ladrillo', L);
  tapa(1.02, 8.15, 'ladrillo', L);
  tapa(1.02, 8.85, 'ladrillo', L2);
  anillo(1.0, 8.85, 13.5, 'liso', CR);
  for (const y of [10.3, 11.9]) anillo(1.008, y, y + 0.03, 'liso', 0xb9ab86);
  anillo(1.06, 13.5, 13.72, 'ladrillo', LO);
  tapa(1.06, 13.5, 'ladrillo', LO);
  tapa(1.06, 13.72, 'ladrillo', LO);

  // ---------- top floor ----------
  ventana('frente', 3.35, 5.1, 8.85, 10.5, F, op);
  ventana('frente', 6.9, 8.65, 8.85, 10.5, F, op);
  caja(3.3, 5.05, 8.75, 8.85, F - 0.06, F, 'ladrillo', L2);
  caja(6.95, 8.7, 8.75, 8.85, F - 0.06, F, 'ladrillo', L2);
  for (const [a, b] of [[0.8, 2.95], [9.05, 11.2]]) {
    const z = F - 0.32;
    caja(a, a + 0.24, 8.8, 10.5, z, F, 'ladrillo', L);
    caja(b - 0.24, b, 8.8, 10.5, z, F, 'ladrillo', L);
    caja(a, b, 10.5, 10.72, z, F, 'ladrillo', L2);
    caja(a - 0.04, b + 0.04, 8.6, 8.8, z - 0.05, F, 'ladrillo', L2);
    ventana('frente', a + 0.26, b - 0.26, 8.83, 10.47, F, op);
  }

  // ---------- parapets, arches, terrace ----------
  const arco = (cx, hw, y0, h, z0, z1) => {
    const n = 14;
    const f = (x) => { const u = (x - cx) / hw; return y0 + h * Math.sqrt(Math.max(0, 1 - u * u)); };
    for (let i = 0; i < n; i++) {
      const a = cx - hw * Math.cos(Math.PI * i / n), b = cx - hw * Math.cos(Math.PI * (i + 1) / n);
      const ya = f(a), yb = f(b);
      cuad([a, y0, z0], [b, y0, z0], [b, yb, z0], [a, ya, z0], 'ladrillo', L);
      cuad([a, y0, z1], [b, y0, z1], [b, yb, z1], [a, ya, z1], 'ladrillo', L);
      cuad([a, ya, z0 - 0.03], [b, yb, z0 - 0.03], [b, yb, z1], [a, ya, z1], 'ladrillo', LO);
      const da = Math.max(y0, ya - 0.13), db = Math.max(y0, yb - 0.13);
      cuad([a, da, z0 - 0.03], [b, db, z0 - 0.03], [b, yb, z0 - 0.03], [a, ya, z0 - 0.03], 'ladrillo', LO);
    }
  };
  for (const [a, b, c] of [[X0, 3.3, 1.88], [8.7, X1, 10.12]]) {
    caja(a, b, T, 11.25, F, F + 0.25, 'ladrillo', L);
    caja(a, b, 11.17, 11.25, F - 0.03, F, 'ladrillo', LO);
    arco(c, 1.1, 11.25, 0.5, F, F + 0.25);
  }
  caja(3.3, 8.7, T, 11.0, F - 0.03, F + 0.25, 'ladrillo', LO);
  baranda('frente', 3.3, 5.1, 11.0, F + 0.12, { alto: 0.8, color: HI, cada: 0.12 });
  baranda('frente', 6.9, 8.7, 11.0, F + 0.12, { alto: 0.8, color: HI, cada: 0.12 });

  // side and rear parapets
  caja(X0, X0 + 0.2, T, 11.25, F + 0.25, 10.2, 'ladrillo', L);
  caja(X1 - 0.2, X1, T, 11.25, F + 0.25, 10.2, 'ladrillo', L);
  caja(0.12, 0.32, T, 11.25, 14.3, 24.1, 'ladrillo', L);
  caja(X1 - 0.2, X1, T, 11.25, 14.3, 24.1, 'ladrillo', L);
  caja(0.32, X1 - 0.2, T, 11.25, 23.9, 24.1, 'ladrillo', L);
  caja(0.32, 3.2, T, 11.25, 14.3, 14.5, 'ladrillo', L);
  caja(8.9, X1 - 0.2, T, 11.25, 14.3, 14.5, 'ladrillo', L);
  caja(X0 + 0.2, 3.2, T, 11.25, 10.0, 10.2, 'ladrillo', L);
  caja(8.9, X1 - 0.2, T, 11.25, 10.0, 10.2, 'ladrillo', L);
  techo(X0 + 0.2, X1 - 0.2, F + 0.25, 10.0, T + 0.015, 'concreto', 0xa2705a);
  techo(3.2, 8.9, 10.2, 14.3, T + 0.015, 'concreto', GR);
  techo(0.32, X1 - 0.2, 14.5, 23.9, T + 0.015, 'concreto', GR);

  // set-back rooftop room
  caja(0.3, 5.2, T, 12.7, 6.2, 10.0, 'ladrillo', L2);
  caja(0.25, 5.3, 12.7, 13.0, 6.1, 10.05, 'liso', ROJO);
  ventana('frente', 1.0, 2.6, 11.05, 12.5, 6.2, op);
  ventana('frente', 3.2, 4.7, 11.0, 12.5, 6.2, { vidrio: VI, marco: MAR, nx: 2, ny: 1 });
  caja(9.6, 10.3, T, 12.5, 8.6, 9.3, 'ladrillo', L);
  caja(9.55, 10.35, 12.5, 12.6, 8.55, 9.35, 'concreto', GR);

  // ---------- ground floor ----------
  ventana('frente', 0.6, 1.9, 1.05, 2.15, 0.7, { vidrio: 0x4c565b, marco: MAR, nx: 3, ny: 1 });
  ventana('frente', 2.8, 3.75, 0.95, 2.2, 2.4, { vidrio: 0x4c565b, marco: MAR, nx: 2, ny: 1 });
  // wooden glazed entrance
  caja(4.1, 6.1, 0, 0.12, 1.1, 1.5, 'concreto', GR);
  ventana('frente', 4.2, 4.72, 0.12, 2.2, 1.5, { vidrio: 0x59605c, marco: MAD, nx: 2, ny: 5, grosor: 0.08 });
  ventana('frente', 4.72, 5.52, 0.12, 2.2, 1.5, { vidrio: 0x59605c, marco: MAD, nx: 3, ny: 5, grosor: 0.1, saliente: 0.09 });
  ventana('frente', 5.52, 6.04, 0.12, 2.2, 1.5, { vidrio: 0x59605c, marco: MAD, nx: 2, ny: 5, grosor: 0.08 });
  caja(4.1, 6.12, 2.22, 2.42, 1.42, 1.5, 'ladrillo', LO);
  // garage: two wooden slatted leaves in a dark frame
  pano('frente', 6.45, 11.5, 0, 2.5, 0.88, 'liso', MADO);
  for (const [a, b] of [[6.55, 8.9], [9.05, 11.4]]) {
    const n = 15, w = (b - a) / n;
    for (let i = 0; i < n; i++) {
      caja(a + i * w + 0.02, a + (i + 1) * w - 0.02, 0.1, 2.32, 0.82, 0.9, 'liso', i % 3 === 1 ? 0xb87338 : MAD);
    }
  }
  caja(6.45, 11.5, 2.34, 2.5, 0.78, 0.9, 'metal', MADO);
  caja(8.91, 9.04, 0, 2.34, 0.78, 0.9, 'metal', MADO);
  // name above the entrance
  aviso('frente', 3.45, 5.25, 2.61, 2.97, F - 0.02, 'Edificio Montana', { fondo: L, tinta: 0x1c1816 });
  // security camera
  caja(8.72, 8.8, 3.35, 3.43, F - 0.3, F, 'metal', 0xd8d8d4);

  // ---------- light wells and rear facade ----------
  for (let k = 0; k < 4; k++) {
    const y = k === 0 ? 0.9 : 3.3 + (k - 1) * 2.7 + 0.85;
    const y1 = y + 1.3;
    ventana('fondo', 0.8, 2.4, y, y1, 10.2, op);
    ventana('fondo', 9.6, 11.2, y, y1, 10.2, op);
    ventana('frente', 0.8, 2.4, y, y1, 14.3, op);
    ventana('frente', 9.6, 11.2, y, y1, 14.3, op);
    ventana('izq', 11.6, 12.9, y, y1, 3.2, op);
    ventana('der', 11.6, 12.9, y, y1, 8.9, op);
    rejilla(0.5, 11.5, y - 0.1, y1 + 0.1, 4, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0 + 0.4, a1 - 0.4, b0 + 0.1, b1 - 0.1, 24.1, op);
      caja(a0 + 0.35, a1 - 0.35, b0, b0 + 0.09, 24.1, 24.16, 'ladrillo', L2);
    });
    if (k > 0) caja(0.12, X1, y - 1.05, y - 0.85, 24.1, 24.13, 'ladrillo', L2);
  }
}
