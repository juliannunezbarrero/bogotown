export const medidas = { ancho: 20.3, fondo: 75.8, alto: 37 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PIEDRA = 0xd3cabb, PIEDRA2 = 0xc2b8a8, JUNTA = 0xaaa194;
  const OSCURO = 0x2c2f33, VID = 0x35424c, VIDCLARO = 0x8198a8, MARCO = 0x4a4d50;
  const LAMA = 0x646870, LAMA2 = 0x50545b, SOFITO = 0xd8cfba, VERDE = 0x46603a;
  const X0 = 0.3, X1 = 20.1, Z1 = 75.6;
  const YB = 4.6, YR0 = 8.8, YR1 = 11.0, YL = 12.4, YT = 31;
  const NB = 10, BZ = Z1 / NB;

  // ---------- Ground floor, set back behind columns ----------
  caja(2.6, 17.9, 0, YB, 2.6, 73.4, 'liso', OSCURO);
  caja(2.4, 18.1, 0, 0.35, 2.4, 73.6, 'concreto', 0x77736c);
  // arcade soffit: joins the top of the ground floor to the bottom edge of the stone base
  cuad([X0, YB, 0], [X1, YB, 0], [17.9, YB, 2.6], [2.6, YB, 2.6], 'liso', PIEDRA2);
  cuad([X0, YB, Z1], [X1, YB, Z1], [17.9, YB, 73.4], [2.6, YB, 73.4], 'liso', PIEDRA2);
  cuad([X0, YB, 0], [X0, YB, Z1], [2.6, YB, 73.4], [2.6, YB, 2.6], 'liso', PIEDRA2);
  cuad([X1, YB, 0], [X1, YB, Z1], [17.9, YB, 73.4], [17.9, YB, 2.6], 'liso', PIEDRA2);
  for (let i = 0; i < 4; i++) {
    const a = 2.8 + i * 3.725;
    ventana('frente', a, a + 3.5, 0.4, 4.3, 2.6, {vidrio: VID, marco: MARCO, nx: 3, ny: 2});
    ventana('fondo', a, a + 3.5, 0.4, 4.3, 73.4, {vidrio: VID, marco: MARCO, nx: 2, ny: 2});
  }
  // entrance and blue awnings
  caja(8.2, 12.2, 0, 3, 2.35, 2.6, 'metal', 0x3b3e42);
  ventana('frente', 8.4, 12, 0.1, 2.85, 2.35, {vidrio: 0x1f282e, marco: 0x8b8f92, nx: 4});
  inclinado(6.4, 14, 3.1, 1.5, 4.0, 2.6, 'liso', 0x2c4f8c);
  caja(6.4, 14, 2.95, 3.12, 1.48, 2.6, 'liso', 0x24437a);
  pano('frente', 14.6, 17.6, 3.5, 4.2, 2.5, 'liso', 0x2c4f8c);
  caja(14.6, 17.6, 3.5, 4.2, 2.52, 2.6, 'liso', 0x2c4f8c);

  for (let i = 0; i < NB; i++) {
    const a = Math.max(2.9, i * BZ + 0.3), b = Math.min(73.1, (i + 1) * BZ - 0.3);
    ventana('der', a, b, 0.4, 4.2, 17.9, {vidrio: VID, marco: MARCO, nx: 4, ny: 2});
    ventana('izq', a, b, 0.4, 4.2, 2.6, {vidrio: VID, marco: MARCO, nx: 4, ny: 2});
    if (i >= 1 && i <= 5) caja(17.9, 18.12, 3.4, 4.2, a + 0.2, b - 0.2, 'liso', 0xa82a2c);
    if (i === 2 || i === 3) {
      caja(2.35, 2.6, 3.3, 4.2, a + 0.2, b - 0.2, 'liso', i === 2 ? 0x24704a : 0xa83a28);
      if (i === 2) caja(2.28, 2.36, 3.45, 4.05, a + 0.5, a + 1.7, 'liso', 0xe08a2c);
    }
  }
  // perimeter columns
  for (let i = 0; i <= NB; i++) {
    const z = Math.min(Z1 - 0.9, Math.max(0.1, i * BZ - 0.4));
    caja(19.1, 19.95, 0, YB, z, z + 0.8, 'concreto', PIEDRA);
    caja(0.45, 1.3, 0, YB, z, z + 0.8, 'concreto', PIEDRA);
    // beams tying the columns to the ground floor volume
    if (i > 0 && i < NB) {
      caja(1.3, 2.6, 4.32, YB, z, z + 0.8, 'concreto', PIEDRA2);
      caja(17.9, 19.1, 4.32, YB, z, z + 0.8, 'concreto', PIEDRA2);
    }
  }
  for (const x of [6.6, 13]) {
    caja(x, x + 0.8, 0, YB, 0.1, 0.9, 'concreto', PIEDRA);
    caja(x, x + 0.8, 0, YB, Z1 - 0.9, Z1 - 0.1, 'concreto', PIEDRA);
    caja(x, x + 0.8, 4.32, YB, 0.9, 2.6, 'concreto', PIEDRA2);
    caja(x, x + 0.8, 4.32, YB, 73.4, Z1 - 0.9, 'concreto', PIEDRA2);
  }

  // ---------- Stone base: levels 2 and 3 ----------
  caja(X0, X1, YB, YR0, 0, Z1, 'liso', PIEDRA);
  caja(X0, X1 - 0.45, YR0, YR1, 0.45, Z1 - 0.45, 'liso', OSCURO);
  caja(X0, X1, YR1, YL, 0, Z1, 'liso', PIEDRA);
  // cladding joints
  for (const y of [5.6, 7.75, 11.7]) {
    pano('frente', X0, X1, y, y + 0.035, -0.012, 'liso', JUNTA);
    pano('der', 0, Z1, y, y + 0.035, X1 + 0.012, 'liso', JUNTA);
  }
  for (let i = 1; i < 14; i++) {
    const x = X0 + i * (X1 - X0) / 14;
    pano('frente', x, x + 0.03, YB, 5.6, -0.012, 'liso', JUNTA);
    pano('frente', x, x + 0.03, 7.75, YR0, -0.012, 'liso', JUNTA);
    pano('frente', x, x + 0.03, YR1, YL, -0.012, 'liso', JUNTA);
  }
  for (let i = 1; i < 50; i++) {
    const z = i * Z1 / 50;
    pano('der', z, z + 0.03, YB, 5.6, X1 + 0.012, 'liso', JUNTA);
    pano('der', z, z + 0.03, 7.75, YR0, X1 + 0.012, 'liso', JUNTA);
    pano('der', z, z + 0.03, YR1, YL, X1 + 0.012, 'liso', JUNTA);
  }
  // level 2: small square windows
  for (const x of [2.2, 4.3, 8.2, 10.3, 12.4]) {
    ventana('frente', x, x + 1.35, 5.9, 7.5, 0, {vidrio: 0x27313a, marco: 0x5b5a57});
    ventana('fondo', x, x + 1.35, 5.9, 7.5, Z1, {vidrio: 0x27313a, marco: 0x5b5a57});
  }
  for (let i = 0; i < NB; i++) {
    const n = i === 0 ? 4 : 3, paso = (BZ - 0.8) / n;
    for (let k = 0; k < n; k++) {
      const z = i * BZ + 0.6 + k * paso + (paso - 1.2) / 2;
      ventana('der', z, z + 1.2, 5.9, 7.5, X1, {vidrio: 0x27313a, marco: 0x5b5a57});
    }
  }
  // level 3: recessed ribbon windows between stone piers
  caja(X0, 1.3, YR0, YR1, 0, 1, 'liso', PIEDRA);
  caja(X1 - 0.8, X1, YR0, YR1, 0, 0.8, 'liso', PIEDRA);
  caja(X0, 1.3, YR0, YR1, Z1 - 1, Z1, 'liso', PIEDRA);
  caja(X1 - 0.8, X1, YR0, YR1, Z1 - 0.8, Z1, 'liso', PIEDRA);
  for (let i = 0; i < 3; i++) {
    const a = 1.35 + i * 5.97;
    ventana('frente', a, a + 5.9, YR0 + 0.05, YR1 - 0.05, 0.45, {vidrio: VID, marco: MARCO, nx: 4});
    ventana('fondo', a, a + 5.9, YR0 + 0.05, YR1 - 0.05, Z1 - 0.45, {vidrio: VID, marco: MARCO, nx: 4});
  }
  for (let i = 0; i < NB; i++) {
    const a = i === 0 ? 0.85 : i * BZ + 0.35, b = i === NB - 1 ? Z1 - 0.85 : (i + 1) * BZ - 0.35;
    ventana('der', a, b, YR0 + 0.05, YR1 - 0.05, X1 - 0.45, {vidrio: VID, marco: MARCO, nx: 4});
    if (i > 0) caja(X1 - 0.5, X1, YR0, YR1, i * BZ - 0.32, i * BZ + 0.32, 'liso', PIEDRA);
  }

  // ---------- Upper office block ----------
  caja(X0, 19.6, YL, YT, 0.6, 75.2, 'liso', OSCURO);
  const FH = (YT - YL) / 5;
  for (let f = 0; f < 5; f++) {
    const y = YL + f * FH;
    pano('frente', 1, 19.5, y + 0.8, y + FH - 0.15, 0.58, 'vidrio', 0x252d34);
    pano('der', 0.8, 75, y + 0.8, y + FH - 0.15, 19.62, 'vidrio', 0x252d34);
  }
  // louvre supports
  for (let i = 0; i <= 5; i++) {
    const x = 1 + i * 3.7;
    caja(x, x + 0.1, YL, YT, 0.25, 0.6, 'metal', 0x3a3d42);
  }
  for (let i = 0; i <= 20; i++) {
    const z = 0.6 + i * 3.7;
    caja(19.6, 19.95, YL, YT, z, z + 0.1, 'metal', 0x3a3d42);
  }
  // horizontal louvres wrapping the front and right side
  const NL = 40;
  for (let i = 0; i < NL; i++) {
    const y = YL + 0.2 + i * (YT - YL - 0.2) / NL;
    const c = i % 2 ? LAMA : LAMA2;
    caja(0.9, 20.1, y, y + 0.17, 0.08, 0.45, 'metal', c);
    caja(19.73, 20.1, y, y + 0.17, 0.45, 75.2, 'metal', c);
  }

  // ---------- Left side: stone frame and curtain wall ----------
  caja(0, 0.9, YB, YT, 0, 4.6, 'liso', PIEDRA);
  for (let i = 1; i < 18; i++) {
    const y = YB + i * (YT - YB) / 18;
    caja(0, 0.02, y, y + 0.03, 0, 4.6, 'liso', JUNTA);
    pano('frente', 0, 0.9, y, y + 0.03, -0.012, 'liso', JUNTA);
  }
  caja(0, X0, YB, 5.8, 4.6, Z1, 'liso', PIEDRA);
  caja(0, X0, 30.2, YT, 4.6, Z1, 'liso', PIEDRA);
  caja(0, X0, 5.8, 30.2, 17.2, 17.8, 'liso', PIEDRA2);
  caja(0, 0.6, YB, YT, 74.6, Z1, 'liso', PIEDRA);
  // darker gridded bay beside the front corner
  for (let f = 0; f < 7; f++) {
    const h = 24.4 / 7, y = 5.8 + f * h;
    ventana('izq', 4.7, 17.1, y, y + h, X0, {vidrio: 0x2d3a45, marco: 0xa7a9a8, grosor: 0.08, nx: 6, ny: 3});
  }
  // large reflective curtain wall
  for (let i = 0; i < 7; i++) {
    const w = 56.8 / 7, a = 17.8 + i * w;
    ventana('izq', a, a + w, 5.8, 30.2, X0, {vidrio: i < 3 ? 0x71818c : VIDCLARO, marco: 0x66727a, grosor: 0.05, saliente: 0.05, nx: 5, ny: 14});
  }

  // ---------- Back facade (inferred) ----------
  caja(X0, 20.1, YL, YT, 75.2, Z1, 'liso', PIEDRA2);
  rejilla(1.2, 19.2, YL + 0.3, YT - 0.2, 5, 5, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0 + 0.4, y1 - 0.4, Z1, {vidrio: VID, marco: MARCO, nx: 3});
  }, {margenX: 0.3, margenY: 0.3});

  // ---------- Stone crown and planted terrace ----------
  caja(0, 20.3, YT, 32.1, 0, 75.8, 'liso', PIEDRA);
  caja(0, 20.3, 32.1, 32.8, 0, 0.35, 'liso', PIEDRA);
  caja(0, 20.3, 32.1, 32.8, 75.45, 75.8, 'liso', PIEDRA);
  caja(0, 0.35, 32.1, 32.8, 0.35, 75.45, 'liso', PIEDRA);
  caja(19.95, 20.3, 32.1, 32.8, 0.35, 75.45, 'liso', PIEDRA);
  techo(0.35, 19.95, 0.35, 75.45, 32.12, 'concreto', 0x9b948a);
  pano('frente', 0, 20.3, 31.85, 31.89, -0.012, 'liso', JUNTA);
  for (let i = 0; i < 6; i++) {
    const x = 0.5 + i * 3.2, h = 33.05 + ((i * 7) % 4) * 0.14;
    caja(x, x + 3.2, 32.1, h, 0.4, 1.15, 'liso', i % 2 ? VERDE : 0x55703f);
  }
  for (let i = 0; i < 24; i++) {
    const z = 1.3 + i * 3.05, h = 33 + ((i * 5) % 4) * 0.15;
    caja(0.4, 1.1, 32.1, h, z, z + 3.05, 'liso', i % 2 ? VERDE : 0x55703f);
    caja(19.2, 19.9, 32.1, h, z, z + 3.05, 'liso', i % 2 ? 0x55703f : VERDE);
  }

  // ---------- Penthouse beneath the two overhanging roofs ----------
  caja(4.2, 16.2, 32.1, 35.2, 5.5, 70.5, 'liso', PIEDRA2);
  for (let i = 0; i < 3; i++) {
    const a = 4.4 + i * 3.9;
    ventana('frente', a, a + 3.7, 32.3, 35, 5.5, {vidrio: VID, marco: MARCO, nx: 3});
    ventana('fondo', a, a + 3.7, 32.3, 35, 70.5, {vidrio: VID, marco: MARCO, nx: 3});
  }
  for (let i = 0; i < 10; i++) {
    const a = 5.8 + i * 6.45;
    ventana('izq', a, a + 6.1, 32.3, 35, 4.2, {vidrio: VID, marco: MARCO, nx: 4});
    ventana('der', a, a + 6.1, 32.3, 35, 16.2, {vidrio: VID, marco: MARCO, nx: 4});
  }
  for (let i = 0; i < 9; i++) {
    const z = 1.9 + i * 8.8;
    caja(1.7, 2.2, 32.1, 35.2, z, z + 0.5, 'concreto', SOFITO);
    caja(18.1, 18.6, 32.1, 35.2, z, z + 0.5, 'concreto', SOFITO);
  }
  // lower roof slab, with a thin metal edge
  caja(0.5, 19.8, 35.2, 35.45, 0.5, 74.6, 'liso', SOFITO);
  caja(0.4, 19.9, 35.45, 35.6, 0.4, 74.7, 'metal', 0x8f8b80);
  // clerestory and upper roof slab
  caja(5, 15.4, 35.6, 36.65, 6.5, 60, 'liso', PIEDRA2);
  pano('frente', 5.2, 15.2, 35.75, 36.55, 6.48, 'vidrio', VID);
  pano('izq', 6.8, 59.7, 35.75, 36.55, 4.98, 'vidrio', VID);
  pano('der', 6.8, 59.7, 35.75, 36.55, 15.42, 'vidrio', VID);
  caja(2.6, 17.6, 36.65, 36.87, 3.6, 62, 'liso', SOFITO);
  caja(2.5, 17.7, 36.87, 37, 3.5, 62.1, 'metal', 0x8f8b80);
  // rooftop equipment at the back
  caja(5, 9, 35.6, 36.8, 64, 68, 'metal', 0x8d9092);
  caja(10.5, 15, 35.6, 36.6, 64.5, 70, 'metal', 0x7f8386);
}
