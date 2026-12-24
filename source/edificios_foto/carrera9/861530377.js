export const medidas = { ancho: 16.0, fondo: 24.0, alto: 6.45 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ALTA = 0x8f9298, BAJA = 0x9d9b9f, ZOC = 0x3a3e45, MARCO = 0xc9cac7;
  const VID = 0x39424a, TECHO = 0x77787a, REMATE = 0xa9abad, OSC = 0x25282c;
  const YL = 3.0, YR = 5.95, YP = 6.35;
  const L = 5.5, R = 15.9, RM = 15.5, RB = 15.2, F = 0.05, FB = 0.55, B = 23.95;
  const D0 = 11.15, D1 = 12.1;   // recessed blind doorway, main facade
  const E0 = 7.4, E1 = 9.8;      // recessed entrance, side facade

  // ---------- Ground floor ----------
  caja(L, 14.5, 0, YL, 0.9, B, 'liso', BAJA);
  caja(L, D0, 0, YL, FB, 0.9, 'liso', BAJA);
  caja(D1, RB, 0, YL, FB, 0.9, 'liso', BAJA);
  caja(14.5, RB, 0, YL, 0.9, E0, 'liso', BAJA);
  caja(14.5, RB, 0, YL, E1, B, 'liso', BAJA);

  // dark painted base
  const HZ = 1.08;
  caja(L, D0, 0, HZ, FB - 0.03, FB + 0.02, 'liso', ZOC);
  caja(D1, RB + 0.03, 0, HZ, FB - 0.03, FB + 0.02, 'liso', ZOC);
  caja(D0, D1, 0, HZ, 0.87, 0.92, 'liso', ZOC);
  caja(RB - 0.02, RB + 0.03, 0, HZ, FB, E0, 'liso', ZOC);
  caja(RB - 0.02, RB + 0.03, 0, HZ, E1, B, 'liso', ZOC);

  // ---------- Upper floor, overhanging ----------
  caja(L, R, YL, YR, F, 7.0, 'liso', ALTA);
  caja(L, RM, YL, YR, 7.0, 13.5, 'liso', ALTA);
  caja(L, R, YL, YR, 13.5, B, 'liso', ALTA);

  // parapets
  const T = 0.2;
  caja(L, R, YR, YP, F, F + T, 'liso', ALTA);
  caja(L, L + T, YR, YP, F + T, B - T, 'liso', ALTA);
  caja(L, R, YR, YP, B - T, B, 'liso', ALTA);
  caja(R - T, R, YR, YP, F + T, 7.0, 'liso', ALTA);
  caja(RM - T, R - T, YR, YP, 7.0 - T, 7.0, 'liso', ALTA);
  caja(RM - T, RM, YR, YP, 7.0, 13.5, 'liso', ALTA);
  caja(RM - T, R - T, YR, YP, 13.5, 13.5 + T, 'liso', ALTA);
  caja(R - T, R, YR, YP, 13.5, B - T, 'liso', ALTA);

  // segmented coping tiles
  const copX = (x0, x1, z0, z1) => {
    const n = Math.max(1, Math.round((x1 - x0) / 0.42)), w = (x1 - x0) / n;
    for (let i = 0; i < n; i++) caja(x0 + i * w, x0 + (i + 1) * w - 0.03, YP, YP + 0.07, z0, z1, 'concreto', REMATE);
  };
  const copZ = (z0, z1, x0, x1) => {
    const n = Math.max(1, Math.round((z1 - z0) / 0.42)), w = (z1 - z0) / n;
    for (let i = 0; i < n; i++) caja(x0, x1, YP, YP + 0.07, z0 + i * w, z0 + (i + 1) * w - 0.03, 'concreto', REMATE);
  };
  copX(L, R + 0.04, F - 0.04, F + T + 0.02);
  copZ(F + T + 0.02, 7.0, R - T - 0.02, R + 0.04);
  copZ(7.0, 13.5, RM - T - 0.02, RM + 0.04);
  copZ(13.5, B, R - T - 0.02, R + 0.04);
  caja(L, L + T + 0.02, YP, YP + 0.07, F + T + 0.02, B, 'concreto', REMATE);
  caja(L + T + 0.02, R - T - 0.02, YP, YP + 0.07, B - T, B, 'concreto', REMATE);

  // thin moulding under the parapet
  caja(L, R + 0.02, 5.62, 5.66, F - 0.025, F + 0.02, 'liso', 0x7f8288);
  caja(R - 0.02, R + 0.025, 5.62, 5.66, F, 7.0, 'liso', 0x7f8288);
  caja(RM - 0.02, RM + 0.025, 5.62, 5.66, 7.0, 13.5, 'liso', 0x7f8288);
  caja(R - 0.02, R + 0.025, 5.62, 5.66, 13.5, B, 'liso', 0x7f8288);

  // drip edge below the overhang
  caja(L, R + 0.02, YL, YL + 0.05, F - 0.02, F + 0.02, 'liso', 0x74777c);
  caja(R - 0.02, R + 0.02, YL, YL + 0.05, F, 7.0, 'liso', 0x74777c);
  caja(R - 0.02, R + 0.02, YL, YL + 0.05, 13.5, B, 'liso', 0x74777c);

  // roof surface
  techo(L + T, RM - T, F + T, B - T, YR + 0.02, 'concreto', TECHO);
  caja(8.0, 9.2, YR, YR + 0.35, 11, 12.2, 'concreto', 0x8a8b8c);
  caja(12.0, 13.0, YR, YR + 0.3, 17, 18.4, 'metal', 0x9a9d9f);

  // ---------- Main facade: upper strip windows ----------
  const cinta = (a0, a1) => {
    const y0 = 4.55, y1 = 5.2, w = a1 - a0;
    ventana('frente', a0, a1, y0, y1, F, {vidrio: VID, marco: MARCO, grosor: 0.05, saliente: 0.05});
    for (const f of [0.14, 0.48, 0.83])
      caja(a0 + f * w - 0.025, a0 + f * w + 0.025, y0, y1, F - 0.05, F + 0.02, 'metal', MARCO);
    caja(a0 - 0.05, a1 + 0.05, y0 - 0.06, y0, F - 0.08, F + 0.02, 'concreto', 0xb4b5b5);
  };
  cinta(6.83, 9.26);
  cinta(11.83, 14.2);

  // open casement on the left window
  cuad([6.85, 4.58, F - 0.04], [6.52, 4.58, -0.3], [6.52, 5.17, -0.3], [6.85, 5.17, F - 0.04], 'liso', 0xc4c9cc);
  // half-open casement at its right end
  cuad([8.88, 4.6, F - 0.04], [8.98, 4.6, -0.2], [8.98, 5.16, -0.2], [8.88, 5.16, F - 0.04], 'vidrio', VID);

  // ---------- Main facade: ground floor windows ----------
  const baja = (a0, a1, frac) => {
    const y0 = 2.05, y1 = 2.97, m = a0 + (a1 - a0) * frac;
    ventana('frente', a0, a1, y0, y1, FB, {vidrio: 0x5b5f5f, marco: MARCO, grosor: 0.05, saliente: 0.05});
    caja(m - 0.03, m + 0.03, y0, y1, FB - 0.05, FB + 0.02, 'metal', MARCO);
    for (let i = 1; i < 5; i++) {
      const x = a0 + (m - a0) * i / 5;
      caja(x - 0.008, x + 0.008, y0, y1, FB - 0.035, FB + 0.01, 'metal', OSC);
    }
    for (let j = 1; j < 6; j++) {
      const y = y0 + (y1 - y0) * j / 6;
      caja(a0, m, y - 0.008, y + 0.008, FB - 0.035, FB + 0.01, 'metal', OSC);
    }
    caja(a0 - 0.04, a1 + 0.04, y0 - 0.05, y0, FB - 0.07, FB + 0.02, 'concreto', 0xb0b0b0);
  };
  baja(7.0, 8.0, 0.62);
  baja(9.33, 10.38, 0.32);
  caja(10.08, 10.33, 2.74, 2.93, FB - 0.08, FB + 0.02, 'metal', 0xb9bab6); // small vent unit

  ventana('frente', 13.2, 14.05, 1.25, 2.23, FB, {vidrio: 0x2f3436, marco: 0xb5b2a8, grosor: 0.05, nx: 2});

  // blind doorway: lintel, grille and round lamp
  caja(D0, D1, 2.02, 2.1, 0.62, 0.92, 'liso', 0xaaa9ac);
  pano('frente', D0 + 0.08, D1 - 0.08, 2.14, 2.54, 0.885, 'liso', OSC);
  for (let j = 0; j < 5; j++) {
    const y = 2.15 + j * 0.09;
    caja(D0 + 0.06, D1 - 0.06, y, y + 0.022, 0.84, 0.91, 'metal', 0xd4d4d0);
  }
  for (let i = 0; i < 5; i++) {
    const x = D0 + 0.06 + i * (D1 - D0 - 0.14) / 4;
    caja(x, x + 0.02, 2.14, 2.54, 0.84, 0.91, 'metal', 0xd4d4d0);
  }
  caja(11.53, 11.73, 2.68, 2.88, 0.8, 0.92, 'liso', 0xc2bfba);
  caja(11.57, 11.69, 2.64, 2.92, 0.82, 0.92, 'liso', 0xc2bfba);
  pano('frente', D0 + 0.06, D1 - 0.06, HZ, 2.02, 0.89, 'liso', 0x929195);

  // downpipe line near the left corner
  caja(5.82, 5.85, 3.9, YP, F - 0.02, F + 0.02, 'metal', 0x85888d);

  // ---------- Right side (secondary street) ----------
  const VERDE = 0x3f6b5c;
  // front section
  ventana('der', 1.6, 4.0, 4.4, 5.35, R, {vidrio: VID, marco: MARCO, nx: 3});
  ventana('der', 4.8, 6.4, 4.4, 5.35, R, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('der', 2.0, 3.6, 1.5, 2.45, RB, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('der', 4.8, 6.3, 1.5, 2.45, RB, {vidrio: VID, marco: MARCO, nx: 2});
  // middle section with green-tinted glazing
  ventana('der', 7.5, 9.1, 4.2, 5.3, RM, {vidrio: VERDE, marco: MARCO, nx: 2});
  ventana('der', 10.0, 12.2, 4.2, 5.3, RM, {vidrio: VERDE, marco: MARCO, nx: 2});
  // rear projecting section
  ventana('der', 14.5, 17.4, 4.2, 5.3, R, {vidrio: VID, marco: MARCO, nx: 3});
  ventana('der', 18.6, 21.4, 4.2, 5.3, R, {vidrio: VID, marco: MARCO, nx: 3});
  ventana('der', 14.6, 17.2, 1.5, 2.5, RB, {vidrio: VID, marco: MARCO, nx: 3});
  ventana('der', 18.6, 21.2, 1.5, 2.5, RB, {vidrio: VID, marco: MARCO, nx: 3});

  // recessed entrance
  pano('der', E0, E1, 0, YL, 14.51, 'liso', 0x33363b);
  ventana('der', E0 + 0.1, E0 + 1.1, 0.05, 2.7, 14.51, {vidrio: 0x1d2225, marco: 0x4a4f55, ny: 2});
  ventana('der', E0 + 1.2, E1 - 0.1, 0.05, 2.7, 14.51, {vidrio: 0x59666c, marco: 0x6a7076, ny: 3});
  caja(14.5, RB, 0, 0.05, E0, E1, 'ladrillo', 0x9a5140);

  // ---------- Rear left wing and low annex ----------
  const BLANCO = 0xc3c2be;
  caja(0.1, L, 0, 5.6, 10.15, B, 'ladrillo', BLANCO);
  techo(0.3, L, 10.35, B - 0.2, 5.62, 'concreto', TECHO);
  caja(0.1, L, 5.6, 5.9, 10.15, 10.35, 'liso', ALTA);
  caja(0.1, 0.3, 5.6, 5.9, 10.35, B, 'liso', ALTA);
  caja(0.3, L, 5.6, 5.9, B - 0.2, B, 'liso', ALTA);
  caja(0.15, 2.05, 0, 3.1, 6.95, 10.15, 'liso', BAJA);
  caja(0.12, 2.08, 3.1, 3.2, 6.92, 10.15, 'concreto', REMATE);
  ventana('frente', 0.6, 1.6, 1.5, 2.4, 6.95, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('frente', 2.6, 3.6, 0.05, 2.2, 10.15, {vidrio: 0x4a5054, marco: 0x6a7076, ny: 2});
  ventana('frente', 4.0, 5.1, 1.2, 2.2, 10.15, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('frente', 1.0, 2.4, 3.9, 4.9, 10.15, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('frente', 3.3, 4.7, 3.9, 4.9, 10.15, {vidrio: VID, marco: MARCO, nx: 2});

  // ---------- Back: mostly blank, small service windows ----------
  for (const x of [2.0, 7.2, 10.4, 13.2])
    ventana('fondo', x, x + 1.2, 4.3, 5.1, B, {vidrio: VID, marco: MARCO, nx: 2, saliente: 0.04});
}
