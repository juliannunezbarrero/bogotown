export const medidas = { ancho: 36, fondo: 20.8, alto: 27.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x9c6950, LAD2 = 0x8a5a45, CON = 0xaaa497, CON2 = 0x989285;
  const VID = 0x56677a, VOSC = 0x2a3036, MAR = 0x2b2a2a, NEG = 0x25262a;
  const CREMA = 0xcfc8ba, ROJO = 0xb3262a, VERDE = 0x1f6a5c;
  const X0 = 2.4, X1 = 36, Z0 = 3, Z1 = 19.4, ZM = 11.4;
  const PB = 3.6, H = 3.0, YB = 15.5, YF = 17.6, YP = 18.5, YA = 16.1;

  // ---------- main volume ----------
  caja(X0, X1, 0, YB, Z0, Z1, 'ladrillo', LAD);

  // concrete gables, left (street side) and right
  for (const x of [X0 - 0.06, X1 - 0.02]) {
    const m = x < 10 ? 'concreto' : 'ladrillo';
    const c = x < 10 ? CON : LAD;
    cuad([x, YB - 0.2, Z1], [x, YA, Z1], [x, YP, ZM], [x, YB - 0.2, ZM], m, c);
    cuad([x, YB - 0.2, ZM], [x, YP, ZM], [x, YF, Z0], [x, YB - 0.2, Z0], m, c);
  }
  // gable coping
  cuad([X0 - 0.2, YA, Z1], [X0 + 0.4, YA, Z1], [X0 + 0.4, YP + 0.04, ZM], [X0 - 0.2, YP + 0.04, ZM], 'concreto', CON2);
  cuad([X0 - 0.2, YP + 0.04, ZM], [X0 + 0.4, YP + 0.04, ZM], [X0 + 0.4, YF + 0.04, Z0], [X0 - 0.2, YF + 0.04, Z0], 'concreto', CON2);
  cuad([X0 - 0.2, YA - 0.3, Z1], [X0 - 0.2, YA, Z1], [X0 - 0.2, YP + 0.04, ZM], [X0 - 0.2, YP - 0.26, ZM], 'concreto', CON2);
  cuad([X0 - 0.2, YP - 0.26, ZM], [X0 - 0.2, YP + 0.04, ZM], [X0 - 0.2, YF + 0.04, Z0], [X0 - 0.2, YF - 0.26, Z0], 'concreto', CON2);

  // roof slopes
  inclinado(X0, X1, YF - 0.1, Z0, YP - 0.05, ZM, 'concreto', 0x77736c);
  inclinado(X0, X1, YA - 0.05, Z1, YP - 0.05, ZM, 'concreto', 0x77736c);

  // front concrete crown and cornice, rear parapet
  caja(X0 - 0.06, X1, YB - 0.2, YF, Z0 - 0.08, Z0 + 0.3, 'concreto', CON);
  caja(X0 - 0.2, X1, YF - 0.3, YF + 0.08, Z0 - 0.25, Z0 + 0.35, 'concreto', CON2);
  caja(X0 - 0.12, X1, YB - 0.25, YB - 0.08, Z0 - 0.16, Z0 + 0.1, 'concreto', CON2);
  caja(X0, X1, YB - 0.2, YA, Z1 - 0.3, Z1 + 0.05, 'concreto', CON);

  // ---------- brick penthouse ----------
  caja(7.5, 31, 16, 20.2, 6, 13.2, 'ladrillo', LAD2);
  caja(7.35, 31.15, 20.2, 20.4, 5.85, 13.35, 'concreto', CON2);
  rejilla(12, 30, 18.4, 19.7, 5, 1, (a, b, c, d) => {
    ventana('frente', a, b, c, d, 6, { vidrio: VID, marco: MAR, nx: 2 });
  }, { margenX: 0.9, margenY: 0.1 });
  // rooftop equipment by the corner
  caja(3.6, 5.6, 17, 18.9, 4.6, 6.4, 'metal', 0x9a9c9c);
  caja(5.6, 7.5, 18, 18.6, 5.2, 6.3, 'metal', 0x7f8284);

  // ---------- telecom mast ----------
  const ax = 10.5, az = 8.5, s = 0.55;
  for (const dx of [-s, s]) for (const dz of [-s, s])
    caja(ax + dx - 0.05, ax + dx + 0.05, 20.35, 25.6, az + dz - 0.05, az + dz + 0.05, 'metal', 0x8d9092);
  for (let k = 0; k < 6; k++) {
    const y = 20.6 + k * 0.98;
    caja(ax - s, ax + s, y, y + 0.07, az - s - 0.04, az - s + 0.04, 'metal', 0x8d9092);
    caja(ax - s, ax + s, y, y + 0.07, az + s - 0.04, az + s + 0.04, 'metal', 0x8d9092);
    caja(ax - s - 0.04, ax - s + 0.04, y, y + 0.07, az - s, az + s, 'metal', 0x8d9092);
    caja(ax + s - 0.04, ax + s + 0.04, y, y + 0.07, az - s, az + s, 'metal', 0x8d9092);
    if (k < 5) {
      const q = k % 2 ? 1 : -1;
      cuad([ax - q * s, y, az - s], [ax - q * s, y + 0.09, az - s], [ax + q * s, y + 1.05, az - s], [ax + q * s, y + 0.96, az - s], 'metal', 0x8d9092);
      cuad([ax - s, y, az - q * s], [ax - s, y + 0.09, az - q * s], [ax - s, y + 1.05, az + q * s], [ax - s, y + 0.96, az + q * s], 'metal', 0x8d9092);
    }
  }
  for (const y of [22.3, 24.2]) {
    caja(ax - 1.4, ax + 1.4, y + 0.6, y + 0.7, az - 0.6, az - 0.5, 'metal', 0x8d9092);
    caja(ax - 0.6, ax - 0.5, y + 0.6, y + 0.7, az - 1.4, az + 1.4, 'metal', 0x8d9092);
    for (const d of [-1.4, -0.75, 0.75, 1.4]) {
      caja(ax + d - 0.13, ax + d + 0.13, y, y + 1.4, az - 0.75, az - 0.55, 'liso', 0xc3c6c8);
      caja(ax - 0.75, ax - 0.55, y, y + 1.4, az + d - 0.13, az + d + 0.13, 'liso', 0xc3c6c8);
    }
  }
  caja(ax - 0.6, ax + 0.6, 25.5, 25.6, az - 0.6, az + 0.6, 'metal', 0x8d9092);
  caja(ax - 0.04, ax + 0.04, 25.6, 27.4, az - 0.04, az + 0.04, 'metal', 0x8d9092);

  // ---------- left gable facade: 3 bays x 4 floors ----------
  const cols = [6.0, ZM, 16.7];
  for (let i = 0; i < 3; i++) {
    const c = cols[i], w = 1.4;
    for (let j = 0; j < 4; j++) {
      const f = PB + H * j;
      if (i === 1 && j === 3) continue;
      const y0 = f + 0.55, y1 = f + 2.5;
      ventana('izq', c - w, c + w, y0, y1, X0, { vidrio: VID, marco: MAR, nx: 3 });
      baranda('izq', c - w, c + w, y0, X0 - 0.1, { alto: 0.5, color: NEG, cada: 0.25 });
      // projecting brick surround
      caja(X0 - 0.16, X0, y1, y1 + 0.22, c - w - 0.28, c + w + 0.28, 'ladrillo', LAD2);
      caja(X0 - 0.2, X0, y0 - 0.2, y0, c - w - 0.28, c + w + 0.28, 'ladrillo', LAD2);
      caja(X0 - 0.16, X0, y0, y1, c - w - 0.28, c - w, 'ladrillo', LAD2);
      caja(X0 - 0.16, X0, y0, y1, c + w, c + w + 0.28, 'ladrillo', LAD2);
    }
  }
  // central arched window with concrete surround
  const R = 1.2, RO = 1.65, yc = 15.2, yb = 12.9;
  ventana('izq', ZM - R, ZM + R, yb, yc, X0 - 0.07, { vidrio: 0x4a5f7c, marco: MAR, nx: 3, ny: 2 });
  caja(X0 - 0.2, X0, yb - 0.3, yc, ZM - RO, ZM - R, 'concreto', CON2);
  caja(X0 - 0.2, X0, yb - 0.3, yc, ZM + R, ZM + RO, 'concreto', CON2);
  caja(X0 - 0.26, X0, yb - 0.4, yb, ZM - RO - 0.1, ZM + RO + 0.1, 'concreto', CON2);
  // concrete cheeks running down beside the arch
  caja(X0 - 0.06, X0, yb - 0.4, YB, ZM - 2.4, ZM - RO, 'concreto', CON);
  caja(X0 - 0.06, X0, yb - 0.4, YB, ZM + RO, ZM + 2.4, 'concreto', CON);
  const N = 12, xg = X0 - 0.1, xr = X0 - 0.2;
  for (let k = 0; k < N; k++) {
    const a = Math.PI * k / N, b = Math.PI * (k + 1) / N;
    const ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
    cuad([xg, yc - 0.02, ZM + R * ca], [xg, yc + R * sa, ZM + R * ca], [xg, yc + R * sb, ZM + R * cb], [xg, yc - 0.02, ZM + R * cb], 'vidrio', 0x4a5f7c);
    cuad([xr, yc + R * sa, ZM + R * ca], [xr, yc + RO * sa, ZM + RO * ca], [xr, yc + RO * sb, ZM + RO * cb], [xr, yc + R * sb, ZM + R * cb], 'concreto', CON2);
    cuad([xr, yc + RO * sa, ZM + RO * ca], [X0, yc + RO * sa, ZM + RO * ca], [X0, yc + RO * sb, ZM + RO * cb], [xr, yc + RO * sb, ZM + RO * cb], 'concreto', CON2);
    cuad([xr, yc + R * sa, ZM + R * ca], [xg, yc + R * sa, ZM + R * ca], [xg, yc + R * sb, ZM + R * cb], [xr, yc + R * sb, ZM + R * cb], 'concreto', CON2);
  }
  for (const d of [-0.4, 0.4])
    caja(X0 - 0.15, X0 - 0.06, yc, yc + 1.12, ZM + d - 0.035, ZM + d + 0.035, 'metal', MAR);
  caja(X0 - 0.15, X0 - 0.06, yc - 0.04, yc + 0.04, ZM - R, ZM + R, 'metal', MAR);

  // ground floor under the long dark awning
  rejilla(4, 18.8, 0.3, 2.9, 5, 1, (a, b, c, d) => {
    ventana('izq', a, b, c, d, X0, { vidrio: VOSC, marco: NEG, nx: 2 });
  }, { margenX: 0.2, margenY: 0 });
  const tz0 = 4.6, tz1 = 19.2;
  cuad([X0, 3.75, tz0], [X0, 3.75, tz1], [0.05, 2.75, tz1], [0.05, 2.75, tz0], 'liso', 0x34343a);
  cuad([0.05, 2.75, tz0], [0.05, 2.75, tz1], [0.05, 2.45, tz1], [0.05, 2.45, tz0], 'liso', NEG);
  for (let k = 0; k <= 5; k++) {
    const z = tz0 + 0.05 + (tz1 - tz0 - 0.1) * k / 5;
    caja(0.05, 0.14, 0, 2.75, z - 0.045, z + 0.045, 'metal', NEG);
    caja(0.05, X0, 2.6, 2.7, z - 0.04, z + 0.04, 'metal', NEG);
  }

  // ---------- front (long) facade ----------
  for (let i = 0; i < 8; i++) {
    const c = X0 + 2.1 + i * 4.2;
    const w = i % 2 ? 1.3 : 0.8;
    for (let j = 0; j < 4; j++) {
      if (j === 0 && c < 23) continue;
      const f = PB + H * j, y0 = f + 0.75, y1 = f + 2.4;
      ventana('frente', c - w, c + w, y0, y1, Z0, { vidrio: VID, marco: MAR, nx: i % 2 ? 2 : 1 });
      caja(c - w - 0.12, c + w + 0.12, y0 - 0.15, y0, Z0 - 0.12, Z0, 'ladrillo', LAD2);
      caja(c - w - 0.12, c + w + 0.12, y1, y1 + 0.14, Z0 - 0.08, Z0, 'ladrillo', LAD2);
    }
  }

  // corner shop: glazing, brown awning, planter
  ventana('frente', 2.8, 5.3, 0.3, 2.8, Z0, { vidrio: VOSC, marco: NEG, nx: 3 });
  inclinado(X0, 5.5, 2.75, 0.7, 3.7, Z0, 'liso', 0x4a2d28);
  cuad([X0, 2.45, 0.7], [5.5, 2.45, 0.7], [5.5, 2.75, 0.7], [X0, 2.75, 0.7], 'liso', 0x3d2421);
  cuad([X0, 2.45, 0.7], [X0, 2.75, 0.7], [X0, 3.7, Z0], [X0, 2.45, Z0], 'liso', 0x3d2421);
  caja(X0, X0 + 0.09, 0, 2.75, 0.7, 0.79, 'metal', NEG);
  caja(X0 + 0.1, 5.4, 0, 0.75, 0.8, 1.1, 'ladrillo', LAD2);

  // cream block with window above and white box
  caja(5.5, 9.5, 0, 5.0, 0.6, Z0, 'liso', CREMA);
  caja(5.4, 9.5, 5.0, 5.15, 0.5, Z0, 'concreto', CON);
  ventana('frente', 6.1, 8.9, 0.2, 2.7, 0.6, { vidrio: VOSC, marco: NEG, nx: 2 });
  aviso('frente', 6.3, 8.7, 3.0, 3.6, 0.55, 'RESTAURANTE', { fondo: 0x4a2d28, tinta: 0xf0eadc });
  ventana('frente', 3.4, 8.6, 5.2, 6.1, Z0, { vidrio: VOSC, marco: MAR, nx: 4 });
  caja(3.1, 8.9, 6.1, 6.95, 1.9, Z0, 'liso', 0xd9d8d3);

  // red parking annex with dark glazed upper floor
  const g0 = 9.5, g1 = 23;
  caja(g0, g1, 0, 7.2, 0.4, Z0, 'liso', 0x2c2d30);
  caja(g0, g1, 3.7, 4.9, 0, 0.5, 'liso', ROJO);
  caja(g0, g1, 7.2, 7.45, 0, Z0, 'metal', NEG);
  rejilla(g0 + 0.1, g1 - 0.1, 5.0, 7.1, 6, 1, (a, b, c, d) => {
    ventana('frente', a, b, c, d, 0.4, { vidrio: 0x3b4650, marco: NEG, nx: 2 });
  }, { margenX: 0.08, margenY: 0.03 });
  for (const x of [g0, 14, 18.5, g1 - 0.35])
    caja(x, x + 0.35, 0, 3.7, 0.05, 0.45, 'liso', ROJO);
  // garage shutters / glass
  pano('frente', g0 + 0.4, 13.9, 0, 2.7, 0.37, 'metal', 0x18191b);
  pano('frente', 14.4, 18.4, 0, 2.7, 0.37, 'metal', 0x18191b);
  ventana('frente', 19, 22.5, 0.2, 2.9, 0.4, { vidrio: VOSC, marco: NEG, nx: 3 });
  aviso('frente', g0 + 0.5, 13.8, 2.7, 3.6, 0.33, 'SALIDA  ENTRADA', { fondo: VERDE, tinta: 0xffffff });
  aviso('frente', 14.5, 18.3, 2.7, 3.6, 0.33, 'PARQUEADERO PUBLICO', { fondo: VERDE, tinta: 0xffffff });
  baranda('izq', 0.5, 2.9, 5.15, g0 - 0.1, { alto: 0.9, color: NEG, cada: 0.3 });

  // remaining ground-floor shopfronts
  rejilla(23.4, 35.7, 0.25, 2.9, 3, 1, (a, b, c, d) => {
    ventana('frente', a, b, c, d, Z0, { vidrio: VOSC, marco: NEG, nx: 3 });
  }, { margenX: 0.3, margenY: 0 });
  caja(23, X1, 3.15, 3.5, Z0 - 0.35, Z0, 'concreto', CON);

  // ---------- back and right side (inferred) ----------
  for (let j = 0; j < 4; j++) {
    const f = PB + H * j;
    for (let i = 0; i < 8; i++) {
      const c = X0 + 2.1 + i * 4.2, w = i % 2 ? 1.2 : 0.8;
      ventana('fondo', c - w, c + w, f + 0.8, f + 2.3, Z1, { vidrio: VID, marco: MAR, nx: i % 2 ? 2 : 1 });
    }
    for (const c of [7, 15.4])
      ventana('der', c - 0.8, c + 0.8, f + 0.8, f + 2.3, X1 - 0.06, { vidrio: VID, marco: MAR, saliente: 0.05 });
  }
  pano('fondo', 17, 19, 0, 2.4, Z1 + 0.03, 'metal', 0x3a3b3d);
}
