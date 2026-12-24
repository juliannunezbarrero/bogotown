export const medidas = { ancho: 15.1, fondo: 27.2, alto: 7.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xa89c8c, W2 = 0x9a8f80, UP = 0xb3a899, TRIM = 0xc4bbad;
  const TILE = 0xa8604f, TILE2 = 0xbb7565, GREY = 0x85857f, DARK = 0x3a3634;
  const GL = 0x39444a, FR = 0xd8d5cc, BAR = 0x37302d;
  const X1 = 14.94, F = 0.12, H = 3.2;

  // ---- Ground floor massing, following the lot outline ----
  caja(0.02, X1, 0, H, F, 23.0, 'concreto', W);
  caja(0.02, 5.35, 0, H, 23.0, 27.0, 'concreto', W);
  caja(7.65, X1, 0, H, 23.0, 24.6, 'concreto', W);
  // base course and wall joints
  caja(0.02, 9.2, 0, 0.3, F - 0.04, F, 'concreto', 0x81786c);
  for (const x of [3.05, 6.1]) pano('frente', x, x + 0.04, 0.3, H - 0.1, F - 0.012, 'liso', 0x8b8174);
  // coping of the terrace
  caja(0.02, X1, H, H + 0.12, F, F + 0.25, 'concreto', TRIM);
  caja(0.02, 0.27, H, H + 0.12, F + 0.25, 2.6, 'concreto', TRIM);
  caja(X1 - 0.25, X1, H, H + 0.12, F + 0.25, 2.6, 'concreto', TRIM);
  techo(0.27, X1 - 0.25, F + 0.25, 2.6, H + 0.02, 'concreto', 0x8a7f74);

  // ---- Terrace railing ----
  baranda('frente', 0.05, X1 - 0.03, H + 0.12, F + 0.12, {alto: 1.0, color: BAR, cada: 0.16});
  baranda('izq', F + 0.12, 2.6, H + 0.12, 0.14, {alto: 1.0, color: BAR, cada: 0.16});
  baranda('der', F + 0.12, 2.6, H + 0.12, X1 - 0.12, {alto: 1.0, color: BAR, cada: 0.16});

  // ---- Ground floor, right end: kiosk front with awning ----
  pano('frente', 9.2, X1, 0, H, F - 0.01, 'concreto', W2);
  // corrugated dark shutter
  caja(9.6, 12.3, 0, 2.15, F - 0.08, F, 'metal', 0x34363a);
  for (let i = 0; i < 13; i++) {
    caja(9.65, 12.25, 0.08 + i * 0.16, 0.14 + i * 0.16, F - 0.12, F - 0.08, 'metal', 0x4b4e53);
  }
  // door and glazing
  caja(12.55, 13.55, 0, 2.15, F - 0.05, F, 'metal', DARK);
  ventana('frente', 12.68, 13.42, 0.95, 2.05, F - 0.06, {vidrio: GL, marco: DARK, grosor: 0.05, saliente: 0.04});
  ventana('frente', 13.75, 14.7, 0.9, 2.15, F - 0.01, {vidrio: GL, marco: FR, nx: 2, ny: 1});
  // striped blue / white awning
  const n = 18, a0 = 9.4, a1 = 14.0;
  for (let i = 0; i < n; i++) {
    const s = a0 + (a1 - a0) * i / n, e = a0 + (a1 - a0) * (i + 1) / n;
    const c = i % 2 ? 0xd9dde0 : 0x2f4a78;
    inclinado(s, e, 2.3, -0.98, 2.7, F, 'liso', c);
    pano('frente', s, e, 2.1, 2.3, -0.98, 'liso', c);
  }
  caja(a0, a1, 2.27, 2.31, -0.98, -0.94, 'metal', 0xb9bcbe);
  caja(a0, a0 + 0.04, 2.27, 2.31, -0.94, F, 'metal', 0xb9bcbe);
  caja(a1 - 0.04, a1, 2.27, 2.31, -0.94, F, 'metal', 0xb9bcbe);

  // ---- Upper floor, set back behind the terrace ----
  const ux0 = 0.25, ux1 = 14.68, uz0 = 2.6, uz1 = 14.6;
  const E = 5.7, R = 7.5, zr = 8.6, zf = 2.0, zb = 15.2;
  caja(ux0, ux1, H, 5.84, uz0, uz1, 'concreto', UP);
  // gable ends
  for (const x of [ux0, ux1]) {
    cuad([x, 5.8, uz0], [x, 5.8, uz1], [x, R - 0.03, zr + 0.08], [x, R - 0.03, zr - 0.08], 'concreto', UP);
  }
  // upper windows between pilasters
  const bays = 5, bw = (ux1 - ux0) / bays;
  for (let i = 0; i < bays; i++) {
    const s = ux0 + i * bw;
    if (i === 2) {
      ventana('frente', s + 0.35, s + 1.3, H + 0.08, 5.35, uz0, {vidrio: GL, marco: 0x5b4a3e, nx: 1, ny: 2});
      ventana('frente', s + 1.42, s + bw - 0.3, 4.1, 5.35, uz0, {vidrio: GL, marco: FR, nx: 2, ny: 1});
    } else {
      ventana('frente', s + 0.35, s + bw - 0.3, 4.1, 5.35, uz0, {vidrio: GL, marco: FR, nx: 3, ny: 1});
      caja(s + 0.3, s + bw - 0.25, 3.98, 4.06, uz0 - 0.1, uz0, 'concreto', TRIM);
    }
  }
  for (let i = 0; i <= bays; i++) {
    const c = Math.min(Math.max(ux0 + i * bw, ux0 + 0.14), ux1 - 0.14);
    caja(c - 0.14, c + 0.14, H, 5.7, uz0 - 0.14, uz0, 'concreto', TRIM);
  }

  // ---- Gabled roof: clay tiles, grey sheet strip near the ridge ----
  const rx0 = 0.04, rx1 = X1;
  const yf = z => E + (R - E) * (z - zf) / (zr - zf);
  const yb = z => E + (R - E) * (zb - z) / (zb - zr);
  const zm = 6.7;
  inclinado(rx0, rx1, E, zf, yf(zm), zm, 'liso', TILE);
  inclinado(rx0, 10.2, yf(zm), zm, R, zr, 'metal', GREY);
  inclinado(10.2, rx1, yf(zm), zm, R, zr, 'liso', TILE);
  inclinado(rx0, rx1, E, zb, R, zr, 'liso', TILE);
  const nt = 50, tw = (rx1 - rx0) / nt;
  for (let i = 0; i < nt; i++) {
    const s = rx0 + i * tw, e = s + tw * 0.5;
    const top = e > 10.2 ? zr : zm;
    inclinado(s, e, E + 0.035, zf, yf(top) + 0.035, top, 'liso', TILE2);
    inclinado(s, e, E + 0.035, zb, R + 0.035, zr, 'liso', TILE2);
    if (top === zm) inclinado(s, e, yf(zm) + 0.025, zm, R + 0.025, zr, 'metal', 0x98988f);
  }
  // tile course lines
  for (let k = 1; k < 9; k++) {
    const z = zf + k * 0.52;
    inclinado(rx0, rx1, yf(z) + 0.042, z, yf(z + 0.05) + 0.042, z + 0.05, 'liso', 0x8a4c3f);
  }
  caja(rx0, rx1, R - 0.05, R + 0.12, zr - 0.13, zr + 0.13, 'liso', 0x8d5547);
  // soffits, gutters, verge boards
  caja(rx0, rx1, E - 0.12, E + 0.01, zf, uz0, 'liso', 0x6b5a4e);
  caja(rx0, rx1, E - 0.12, E + 0.01, uz1, zb, 'liso', 0x6b5a4e);
  caja(rx0, rx1, E - 0.12, E + 0.03, zf - 0.1, zf, 'metal', 0xcfccc4);
  caja(rx0, rx1, E - 0.12, E + 0.03, zb, zb + 0.1, 'metal', 0xcfccc4);
  for (const x of [rx0, rx1]) {
    cuad([x, E - 0.12, zf], [x, E + 0.04, zf], [x, R + 0.04, zr], [x, R - 0.14, zr], 'liso', 0x3f312b);
    cuad([x, E - 0.12, zb], [x, E + 0.04, zb], [x, R + 0.04, zr], [x, R - 0.14, zr], 'liso', 0x3f312b);
  }
  // white downpipe
  caja(0.3, 0.4, H, E - 0.1, uz0 - 0.24, uz0 - 0.14, 'metal', FR);

  // ---- Right side ----
  pano('der', F, 24.6, 0, 0.3, X1 + 0.01, 'concreto', 0x81786c);
  // tall white louvred window
  ventana('der', 5.6, 6.5, 0.7, 3.0, X1, {vidrio: 0x7d8587, marco: 0xe2e0da, grosor: 0.09, saliente: 0.05, nx: 1, ny: 10});
  ventana('der', 11.0, 12.6, 1.1, 2.4, X1, {vidrio: GL, marco: FR, nx: 2, ny: 1, saliente: 0.05});
  ventana('der', 17.5, 19.1, 1.1, 2.4, X1, {vidrio: GL, marco: FR, nx: 2, ny: 1, saliente: 0.05});
  ventana('der', 7.8, 9.4, 4.1, 5.35, ux1, {vidrio: GL, marco: FR, nx: 2, ny: 1});

  // ---- Back ----
  for (let i = 0; i < 4; i++) {
    const s = 1.3 + i * 3.5;
    ventana('fondo', s, s + 1.9, 4.1, 5.35, uz1, {vidrio: GL, marco: FR, nx: 2, ny: 1});
  }
  ventana('fondo', 1.6, 3.6, 1.0, 2.4, 27.0, {vidrio: GL, marco: FR, nx: 2, ny: 1});
  ventana('fondo', 11.3, 13.3, 1.0, 2.4, 24.6, {vidrio: GL, marco: FR, nx: 2, ny: 1});
  caja(8.6, 9.6, 0, 2.15, 24.6, 24.65, 'metal', DARK);

  // ---- Flat rear roof with low parapets ----
  techo(0.02, X1, uz1, 23.0, H + 0.02, 'concreto', 0x7f7a72);
  caja(0.02, 0.2, H, H + 0.35, uz1, 27.0, 'concreto', W);
  caja(X1 - 0.18, X1, H, H + 0.35, uz1, 24.6, 'concreto', W);
  caja(0.2, 5.35, H, H + 0.35, 26.82, 27.0, 'concreto', W);
  caja(7.65, X1 - 0.18, H, H + 0.35, 24.42, 24.6, 'concreto', W);
  caja(5.17, 5.35, H, H + 0.35, 23.0, 26.82, 'concreto', W);
  caja(7.65, 7.83, H, H + 0.35, 23.0, 24.42, 'concreto', W);
  caja(5.17, 7.83, H, H + 0.35, 22.82, 23.0, 'concreto', W);
}
