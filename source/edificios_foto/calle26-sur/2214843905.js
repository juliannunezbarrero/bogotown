export const medidas = { ancho: 75.0, fondo: 157.4, alto: 23.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa87a60, BR2 = 0x85563f, BR3 = 0x9a6b52, GRIS = 0x8d8c88;
  const VID = 0x26313a, TEAL = 0x4f8583, MAR = 0x2a2c2e;

  // Box with roof slab and brick parapet
  function volumen(x0, x1, z0, z1, h, color, par) {
    const g = 0.35;
    caja(x0, x1, 0, h - par, z0, z1, 'ladrillo', color);
    techo(x0 + g, x1 - g, z0 + g, z1 - g, h - par + 0.03, 'concreto', GRIS);
    caja(x0, x1, h - par, h, z0, z0 + g, 'ladrillo', BR2);
    caja(x0, x1, h - par, h, z1 - g, z1, 'ladrillo', BR2);
    caja(x0, x0 + g, h - par, h, z0 + g, z1 - g, 'ladrillo', BR2);
    caja(x1 - g, x1, h - par, h, z0 + g, z1 - g, 'ladrillo', BR2);
  }
  // Evenly spaced row of windows
  function fila(cara, a0, a1, p, n, w, y0, y1, op) {
    const s = (a1 - a0) / n;
    for (let i = 0; i < n; i++) {
      const c = a0 + s * (i + 0.5);
      ventana(cara, c - w / 2, c + w / 2, y0, y1, p, op);
    }
  }

  // ---------- MAIN HALL ----------
  const X0 = 29.6, X1 = 64.3, Z0 = 0.95, Z1 = 40, HP = 9.6;
  volumen(X0, X1, Z0, Z1, HP, BR, 0.6);

  // Corbelled brick cornice
  caja(X0, X1, 8.92, 9.06, Z0 - 0.08, Z0, 'ladrillo', BR2);
  caja(X0, X1, 9.46, 9.62, Z0 - 0.1, Z0 + 0.38, 'ladrillo', BR3);
  caja(X0 - 0.08, X0, 8.92, 9.06, Z0, Z1, 'ladrillo', BR2);
  caja(X1, X1 + 0.08, 8.92, 9.06, Z0, Z1, 'ladrillo', BR2);
  for (let i = 0; i < 50; i++) {
    const x = X0 + 0.2 + i * (X1 - X0 - 0.65) / 49;
    caja(x, x + 0.25, 9.06, 9.3, Z0 - 0.07, Z0, 'ladrillo', BR3);
  }
  for (let i = 0; i < 40; i++) {
    const z = Z0 + 0.3 + i * (Z1 - Z0 - 0.9) / 39;
    caja(X0 - 0.07, X0, 9.06, 9.3, z, z + 0.3, 'ladrillo', BR3);
  }

  // Front: ten bays, two storeys
  const paso = (X1 - X0) / 10;
  for (let i = 0; i < 10; i++) {
    const c = X0 + paso * (i + 0.5);
    ventana('frente', c - 0.65, c + 0.65, 5.0, 7.2, Z0, {vidrio: VID, marco: MAR, nx: 2});
    caja(c - 0.75, c + 0.75, 4.88, 5.0, Z0 - 0.09, Z0, 'ladrillo', BR2);
    caja(c - 0.75, c + 0.75, 7.2, 7.4, Z0 - 0.03, Z0, 'ladrillo', BR2);
    const teal = i === 4 || i === 5 || i === 8;
    ventana('frente', c - 0.7, c + 0.7, 0.15, 2.95, Z0,
      {vidrio: teal ? TEAL : VID, marco: teal ? 0x8fa5a2 : MAR, nx: 2, ny: 2});
    caja(c - 0.8, c + 0.8, 2.95, 3.15, Z0 - 0.03, Z0, 'ladrillo', BR2);
    caja(c - 0.8, c + 0.8, 0, 0.15, Z0 - 0.12, Z0, 'concreto', 0x99948a);
  }

  // Lettering and round seal
  aviso('frente', 43.1, 53.3, 7.75, 8.5, Z0 - 0.03, 'Gobernación de Cundinamarca', {fondo: BR, tinta: 0x4a3930});
  const lx = 42.4, ly = 8.12, lr = 0.33;
  for (let k = 0; k < 4; k++) {
    const q = (j) => [lx + lr * Math.cos(j * Math.PI / 4), ly + lr * Math.sin(j * Math.PI / 4), Z0 - 0.04];
    if (k < 3) cuad([lx, ly, Z0 - 0.04], q(k * 2), q(k * 2 + 1), q(k * 2 + 2), 'liso', 0x3b3a3c);
    else cuad([lx, ly, Z0 - 0.04], q(6), q(7), q(8), 'liso', 0x3b3a3c);
  }

  // Side facades: narrow windows between shallow pilasters
  const nl = 10, zl = 36, sl = (zl - Z0) / nl;
  for (let i = 0; i < nl; i++) {
    const c = Z0 + sl * (i + 0.5);
    for (const cara of ['izq', 'der']) {
      const p = cara === 'izq' ? X0 : X1;
      ventana(cara, c - 0.6, c + 0.6, 5.0, 7.2, p, {vidrio: VID, marco: MAR});
      ventana(cara, c - 0.65, c + 0.65, 0.15, 2.95, p, {vidrio: VID, marco: MAR, ny: 2});
    }
    const z = Z0 + sl * (i + 1);
    caja(X0 - 0.1, X0, 0, 8.92, z - 0.2, z + 0.2, 'ladrillo', BR3);
    caja(X1, X1 + 0.1, 0, 8.92, z - 0.2, z + 0.2, 'ladrillo', BR3);
  }
  for (const y of [2.0, 6.2]) {
    ventana('izq', 36.8, 38.9, y, y + 0.9, X0, {vidrio: VID, marco: MAR, nx: 2});
    ventana('der', 36.8, 38.9, y, y + 0.9, X1, {vidrio: VID, marco: MAR, nx: 2});
  }
  for (const y of [0.3, 5.0]) {
    ventana('fondo', 31.6, 33.0, y, y + 2.2, Z1, {vidrio: VID, marco: MAR});
    ventana('fondo', 60.8, 62.2, y, y + 2.2, Z1, {vidrio: VID, marco: MAR});
  }

  // ---------- GLAZED PYRAMID ----------
  const cx = (X0 + X1) / 2, cz = (Z0 + Z1) / 2;
  const hx = (X1 - X0) / 2 - 1.1, hz = (Z1 - Z0) / 2 - 1.1;
  const YB = 9.0, H = 14.6, TC = 0.78, TT = 0.985;
  // f: 0 front, 1 back, 2 left, 3 right; a: lateral metres; t: height fraction; o: outward offset
  function P(f, a, t, o) {
    const d = (f < 2 ? hz : hx) * (1 - t) + o * 0.65;
    const y = YB + H * t + o * 0.75;
    if (f === 0) return [cx + a, y, cz - d];
    if (f === 1) return [cx + a, y, cz + d];
    if (f === 2) return [cx - d, y, cz + a];
    return [cx + d, y, cz + a];
  }
  for (let f = 0; f < 4; f++) {
    const h = f < 2 ? hx : hz;
    const w = (t) => h * (1 - t);
    cuad(P(f, -h, 0, 0), P(f, h, 0, 0), P(f, w(TC), TC, 0), P(f, -w(TC), TC, 0), 'vidrio', 0x2c3646);
    cuad(P(f, -w(TC), TC, 0), P(f, w(TC), TC, 0), P(f, w(TT), TT, 0), P(f, -w(TT), TT, 0), 'metal', 0x5c6166);
    // horizontal joints
    const nr = 12;
    for (let j = 0; j <= nr; j++) {
      const t = TC * j / nr, t2 = t + 0.0055;
      cuad(P(f, -w(t), t, 0.05), P(f, w(t), t, 0.05), P(f, w(t2), t2, 0.05), P(f, -w(t2), t2, 0.05), 'metal', 0x98a1aa);
    }
    // joints running up the slope, cut by the hips
    const nc = 20;
    for (let i = 1; i < nc; i++) {
      const a = -h + 2 * h * i / nc;
      const t = Math.min(TC, 1 - (Math.abs(a) + 0.05) / h);
      cuad(P(f, a - 0.045, 0, 0.06), P(f, a + 0.045, 0, 0.06), P(f, a + 0.045, t, 0.06), P(f, a - 0.045, t, 0.06), 'metal', 0x98a1aa);
    }
    // hip flashings
    for (const s of [-1, 1]) {
      const b = w(TT);
      cuad(P(f, s * h, 0, 0.07), P(f, s * (h - 0.3), 0, 0.07), P(f, s * (b - 0.1), TT, 0.02), P(f, s * b, TT, 0.02), 'metal', 0x6d7379);
    }
  }
  techo(cx - hx * (1 - TT), cx + hx * (1 - TT), cz - hz * (1 - TT), cz + hz * (1 - TT), YB + H * TT, 'metal', 0x5c6166);

  // ---------- CONNECTOR TO THE REAR ----------
  volumen(35.3, 58.6, 40, 46.7, 7.2, BR3, 0.5);
  for (const y of [0.3, 4.2]) {
    ventana('izq', 41.6, 45.2, y, y + 2.2, 35.3, {vidrio: VID, marco: MAR, nx: 3});
    ventana('der', 41.6, 44.6, y, y + 2.2, 58.6, {vidrio: VID, marco: MAR, nx: 3});
  }

  // ---------- LOW REAR WINGS AROUND A COURTYARD ----------
  const op = {vidrio: VID, marco: MAR, nx: 2};
  volumen(1.7, 74.5, 46.7, 62, 7.6, BR, 0.5);
  volumen(1.7, 24, 62, 76, 7.6, BR, 0.5);
  volumen(56, 74.5, 62, 122, 7.6, BR, 0.5);
  volumen(24, 71, 122, 138, 11.2, BR, 0.6);
  volumen(26.7, 67.3, 138, 157.1, 11.2, BR3, 0.6);
  volumen(71, 74.5, 122, 138, 7.6, BR, 0.5);
  caja(24, 56, 0, 0.12, 62, 122, 'concreto', 0x9c988c);

  for (const y of [0.6, 4.3]) {
    const y1 = y + 2.0;
    fila('frente', 2.5, 34.5, 46.7, 8, 1.8, y, y1, op);
    fila('frente', 59.5, 74, 46.7, 4, 1.8, y, y1, op);
    fila('izq', 47.5, 75.5, 1.7, 7, 1.8, y, y1, op);
    fila('der', 47.5, 137, 74.5, 20, 1.8, y, y1, op);
    fila('fondo', 25, 55, 62, 7, 1.8, y, y1, op);
    fila('izq', 63, 121, 56, 10, 1.8, y, y1, op);
    fila('der', 63, 75.5, 24, 3, 1.8, y, y1, op);
  }
  for (const y of [0.7, 4.2, 7.7]) {
    const y1 = y + 1.9;
    fila('frente', 25, 55, 122, 7, 2.0, y, y1, op);
    fila('fondo', 27.5, 66.5, 157.1, 9, 2.0, y, y1, op);
    fila('izq', 139, 156, 26.7, 4, 2.0, y, y1, op);
    fila('der', 139, 153, 67.3, 3, 2.0, y, y1, op);
  }

  // ---------- SIX-STOREY OFFICE BLOCK (left rear) ----------
  const TX0 = 1.7, TX1 = 24, TZ0 = 76, TZ1 = 138, HT = 20.8;
  volumen(TX0, TX1, TZ0, TZ1, HT, BR, 0.7);
  const cinta = {vidrio: 0x2d3a42, marco: 0x3a3b3c, nx: 3};
  for (let k = 0; k < 6; k++) {
    const y = k * 3.35 + 1.0, y1 = y + 1.6;
    if (y > 7.6) {
      fila('frente', TX0 + 0.5, TX1 - 0.5, TZ0, 2, 9.4, y, y1, {vidrio: 0x2d3a42, marco: 0x3a3b3c, nx: 5});
      caja(TX0, TX1, y - 0.2, y - 0.05, TZ0 - 0.1, TZ0, 'concreto', 0xa59a8c);
    }
    fila('izq', TZ0 + 1, TZ1 - 1, TX0, 5, 10.2, y, y1, cinta);
    fila('der', TZ0 + 1, 121.5, TX1, 4, 9.6, y, y1, cinta);
    fila('fondo', TX0 + 0.5, TX1 - 1.5, TZ1, 2, 8.8, y, y1, cinta);
  }
  // Rooftop machine room
  caja(8, 17, HT - 0.7, HT + 1.9, 98, 112, 'ladrillo', BR3);
  techo(8, 17, 98, 112, HT + 1.92, 'concreto', GRIS);
}
