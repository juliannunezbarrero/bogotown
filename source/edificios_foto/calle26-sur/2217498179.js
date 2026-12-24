export const medidas = { ancho: 8.5, fondo: 9.9, alto: 18.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x9c5a44, LAD2 = 0x874a38, REV = 0x8b6a5e, CON = 0xb9b3a8, CONO = 0x8d887f;
  const BLA = 0xe4e2dc, VID = 0x66747c, MAR = 0x3b3835, OSC = 0x2b2a2b, MET = 0xa9adb0;
  const G = 4.8, H = 2.7, T = 12.9;
  const pisos = [G, G + H, G + 2 * H];

  // ---------- Volumes ----------
  // ground floor + mezzanine, set back under the brick volume
  caja(0, 8.4, 0, G, 0.6, 9.0, 'liso', 0x6d5148);
  // rear strip (narrower at the back of the lot)
  caja(0, 7.5, 0, T, 9.0, 9.9, 'ladrillo', LAD2);
  // upper floors: old plastered party wall on the left, brick elsewhere
  caja(0, 0.3, G, T, 1.6, 9.0, 'liso', REV);
  caja(0.3, 8.4, G, T, 1.6, 9.0, 'ladrillo', LAD);
  // projecting front, left and centre bays
  caja(0, 5.4, G, T, -0.5, 1.6, 'ladrillo', LAD);
  caja(3.0, 5.3, G, T, -0.8, -0.5, 'ladrillo', LAD);
  // right bay: solid on the first brick floor, balconies above
  caja(5.4, 8.4, G, G + H, -0.5, 1.6, 'ladrillo', LAD);
  caja(5.4, 8.4, G + H, T, 0.7, 1.6, 'ladrillo', LAD2);
  // underside edge of the overhang
  caja(0, 8.4, G - 0.14, G, -0.45, 0.6, 'concreto', CONO);

  // ---------- Upper windows ----------
  for (let i = 0; i < 3; i++) {
    const y = pisos[i];
    ventana('frente', 0.75, 2.5, y + 0.75, y + 2.3, -0.5, {vidrio: VID, marco: MAR, nx: 3, ny: 1});
    pano('frente', 0.9, 1.25, y + 0.85, y + 2.2, -0.515, 'liso', 0xc3c4c0);
    caja(0.65, 2.6, y + 0.63, y + 0.73, -0.6, -0.5, 'concreto', CONO);
    ventana('frente', 3.4, 5.0, y + 0.75, y + 2.3, -0.8, {vidrio: VID, marco: MAR, nx: 3, ny: 1});
    caja(3.3, 5.1, y + 0.63, y + 0.73, -0.9, -0.8, 'concreto', CONO);
    // thin course lines at slab level
    if (i > 0) {
      caja(0, 3.0, y - 0.04, y + 0.04, -0.53, -0.5, 'ladrillo', LAD2);
      caja(3.0, 5.3, y - 0.04, y + 0.04, -0.83, -0.8, 'ladrillo', LAD2);
    }
  }
  ventana('frente', 5.85, 7.65, G + 0.75, G + 2.3, -0.5, {vidrio: VID, marco: MAR, nx: 3, ny: 1});
  caja(5.75, 7.75, G + 0.63, G + 0.73, -0.6, -0.5, 'concreto', CONO);

  // ---------- Balconies ----------
  for (let i = 1; i < 3; i++) {
    const y = pisos[i];
    caja(5.4, 8.4, y - 0.1, y + 0.1, -0.65, 0.7, 'concreto', CONO);
    caja(5.4, 8.4, y + 0.1, y + 0.42, -0.65, -0.5, 'ladrillo', LAD);
    caja(8.25, 8.4, y + 0.1, y + 0.42, -0.5, 0.7, 'ladrillo', LAD);
    baranda('frente', 5.4, 8.4, y + 0.42, -0.58, {alto: 0.65, color: BLA, cada: 0.14});
    baranda('der', -0.55, 0.7, y + 0.42, 8.33, {alto: 0.65, color: BLA, cada: 0.14});
    ventana('frente', 5.7, 7.9, y + 0.12, y + 2.3, 0.7, {vidrio: VID, marco: 0xd5d3cc, nx: 3, ny: 1});
  }

  // ---------- Ground floor ----------
  // brick / dark piers
  caja(0, 0.3, 0, G - 0.14, 0.2, 0.6, 'ladrillo', LAD2);
  caja(2.6, 2.85, 0, G - 0.14, 0.2, 0.6, 'liso', 0x4b403c);
  caja(5.4, 5.65, 0, G - 0.14, 0.2, 0.6, 'liso', 0x4b403c);
  caja(8.1, 8.4, 0, G - 0.14, 0.2, 0.6, 'ladrillo', LAD2);
  // dark mezzanine glazing
  const vanos = [[0.3, 2.6], [2.85, 5.4], [5.65, 8.1]];
  for (let k = 0; k < 3; k++) {
    const a = vanos[k][0], b = vanos[k][1];
    ventana('frente', a, b, 3.35, 4.6, 0.6, {vidrio: 0x37434a, marco: OSC, nx: 4, ny: 2});
    caja(a, b, 3.05, 3.3, 0.4, 0.6, 'liso', k === 0 ? 0x54728a : 0x4a4442);
  }
  // left entrance: door and side light
  ventana('frente', 0.4, 1.45, 0.05, 2.95, 0.6, {vidrio: 0x303a40, marco: OSC, nx: 2, ny: 3});
  ventana('frente', 1.5, 2.55, 0.05, 2.95, 0.6, {vidrio: 0x3d4a52, marco: OSC, nx: 2, ny: 4});
  // shopfronts with grilles
  ventana('frente', 2.95, 5.3, 0.45, 2.95, 0.6, {vidrio: 0x46565f, marco: 0x55585a, nx: 5, ny: 4});
  caja(2.85, 5.4, 0, 0.4, 0.5, 0.6, 'liso', 0x66605a);
  ventana('frente', 5.75, 7.0, 0.45, 2.95, 0.6, {vidrio: 0x46565f, marco: 0x55585a, nx: 3, ny: 4});
  caja(5.65, 7.05, 0, 0.4, 0.5, 0.6, 'liso', 0x66605a);
  ventana('frente', 7.1, 8.05, 0.05, 2.95, 0.6, {vidrio: 0x303a40, marco: OSC, nx: 2, ny: 3});
  // long pale sign, with muted illegible lettering, and blue strip below
  caja(2.7, 8.2, 3.05, 4.05, 0.05, 0.2, 'liso', 0xd3d5d0);
  for (let k = 0; k < 14; k++) {
    if (k === 6) continue;
    const a = 3.05 + k * 0.33;
    pano('frente', a, a + 0.22, 3.5, 3.83, 0.035, 'liso', 0x9aa4a5);
  }
  pano('frente', 3.05, 7.2, 3.22, 3.31, 0.035, 'liso', 0x8fa3ac);
  caja(2.85, 8.1, 2.72, 3.05, 0.12, 0.2, 'liso', 0x4b6f93);

  // ---------- Left side: traces on the old party wall ----------
  caja(0, 0.12, T, T + 0.3, 1.6, 9.0, 'ladrillo', LAD2);

  // ---------- Right side ----------
  for (let i = 0; i < 3; i++) {
    const y = pisos[i];
    ventana('der', 4.2, 5.2, y + 1.0, y + 2.2, 8.4, {vidrio: VID, marco: MAR, nx: 2, ny: 1, saliente: 0.03});
  }

  // ---------- Back ----------
  for (let i = 0; i < 3; i++) {
    const y = pisos[i];
    ventana('fondo', 1.0, 2.8, y + 0.8, y + 2.2, 9.9, {vidrio: VID, marco: MAR, nx: 3, ny: 1, saliente: 0});
    ventana('fondo', 4.5, 6.3, y + 0.8, y + 2.2, 9.9, {vidrio: VID, marco: MAR, nx: 3, ny: 1, saliente: 0});
  }

  // ---------- Roof ----------
  techo(0.12, 8.3, 1.0, 8.95, T + 0.02, 'concreto', 0x8a857c);
  // pale concrete crown following the bays
  caja(0, 3.0, T - 0.12, T + 0.25, -0.65, -0.3, 'concreto', CON);
  caja(3.0, 5.4, T - 0.12, T + 0.25, -0.95, -0.3, 'concreto', CON);
  caja(5.4, 8.4, T - 0.12, T + 0.08, -0.75, 1.0, 'concreto', CON);
  caja(0, 0.15, T, T + 0.25, -0.3, 1.6, 'concreto', CON);
  caja(8.25, 8.4, T, T + 0.3, 1.0, 9.0, 'ladrillo', LAD2);
  caja(0, 7.5, T, T + 0.3, 9.75, 9.9, 'ladrillo', LAD2);
  // stair box and water tank
  caja(2.6, 5.0, T, T + 1.3, 5.6, 8.4, 'ladrillo', LAD2);
  caja(2.5, 5.1, T + 1.3, T + 1.42, 5.5, 8.5, 'concreto', CONO);
  caja(0.5, 1.9, T, T + 0.5, 4.4, 5.8, 'concreto', CONO);
  const tx = 1.2, tz = 5.1, r = 0.55, n = 10, y0 = T + 0.5, y1 = T + 1.45;
  for (let k = 0; k < n; k++) {
    const a = k / n * Math.PI * 2, b = (k + 1) / n * Math.PI * 2;
    const ax = tx + r * Math.cos(a), az = tz + r * Math.sin(a);
    const bx = tx + r * Math.cos(b), bz = tz + r * Math.sin(b);
    cuad([ax, y0, az], [bx, y0, bz], [bx, y1, bz], [ax, y1, az], 'liso', 0x292a2c);
    cuad([ax, y1, az], [bx, y1, bz], [tx, y1 + 0.15, tz], [tx, y1 + 0.15, tz], 'liso', 0x333437);
  }

  // ---------- Telecom masts ----------
  function mastil(x, z, top, paneles) {
    caja(x - 0.25, x + 0.25, T, T + 0.15, z - 0.25, z + 0.25, 'concreto', CONO);
    caja(x - 0.05, x + 0.05, T, top, z - 0.05, z + 0.05, 'metal', MET);
    for (let k = 0; k < paneles; k++) {
      const y = top - 1.75 - k * 1.65;
      caja(x - 0.42, x + 0.42, y + 0.65, y + 0.73, z - 0.04, z + 0.04, 'metal', MET);
      caja(x - 0.5, x - 0.3, y, y + 1.4, z - 0.12, z + 0.06, 'liso', 0xc9ccca);
      caja(x + 0.3, x + 0.5, y, y + 1.4, z - 0.12, z + 0.06, 'liso', 0xc9ccca);
    }
  }
  mastil(1.5, 2.6, 18.0, 2);
  mastil(3.1, 2.6, 16.6, 1);
  mastil(4.4, 2.9, 17.6, 2);
  // slim lightning rod and ties between masts
  caja(3.72, 3.78, T, 18.2, 2.57, 2.63, 'metal', 0x85898c);
  caja(1.5, 3.78, T + 1.2, T + 1.26, 2.57, 2.63, 'metal', MET);
  caja(3.1, 3.78, T + 2.4, T + 2.46, 2.57, 2.63, 'metal', MET);
  // equipment cabinets
  caja(1.9, 2.6, T, T + 0.95, 2.9, 3.5, 'metal', 0xb9bcba);
  caja(3.3, 4.0, T, T + 0.8, 3.1, 3.7, 'metal', 0xa7aaa8);
}
