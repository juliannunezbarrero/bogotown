export const medidas = { ancho: 17, fondo: 34.7, alto: 23.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const B = 0xa66b50, B2 = 0x955b43, BD = 0x7c4634, LED = 0x8a5540;
  const MAR = 0x4a4038, NEG = 0x2a2a2a, CLARO = 0xc6ced1, OSC = 0x4c565b, GRIS = 0x8f9b9f;
  const R = 16.9, L = 2.9, F = 31.6;
  const lad = (x0, x1, y0, y1, z0, z1, c) => caja(x0, x1, y0, y1, z0, z1, 'ladrillo', c === undefined ? B : c);
  const sofito = (x0, x1, z0, z1, y, c) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', c === undefined ? BD : c);
  const mata = (x, y, z, r, h, c) => {
    cuad([x - r * 0.4, y, z], [x + r * 0.4, y, z], [x + r, y + h, z - r * 0.4], [x - r, y + h * 0.85, z + r * 0.3], 'liso', c);
    cuad([x, y, z - r * 0.4], [x, y, z + r * 0.4], [x + r * 0.3, y + h * 0.8, z + r], [x - r * 0.3, y + h, z - r], 'liso', c);
  };
  const hoja = (x, y, z, dx, dz, h, c) =>
    cuad([x - 0.05, y, z], [x + 0.05, y, z], [x + dx + 0.015, y + h, z + dz], [x + dx - 0.015, y + h, z + dz], 'liso', c);

  // ---------- MASSING ----------
  // recessed ground floor
  lad(L, 14, 0, 3.4, 1.5, F, B2);
  lad(14, R, 0, 3.4, 2.6, F, B2);
  // low left wing carrying a planted terrace
  lad(0.1, L, 0, 4.3, 0.6, 20);
  caja(0.05, L, 4.3, 4.4, 0.55, 20, 'ladrillo', LED);
  // rear volume that steps out to the left
  lad(0.1, L, 0, 17.6, 20, F);
  caja(0.05, L, 17.6, 17.75, 19.95, F, 'ladrillo', LED);
  // floors 2 to 4, and floor 5 on the centre and right
  lad(L, 14, 3.4, 13, 0, F);
  lad(14, R, 3.4, 15.6, 1.1, F);
  lad(7, 14, 13, 15.6, 0, F);
  lad(L, 7, 13, 17.6, 2.2, F);
  lad(7, R, 15.6, 17.6, 2.2, F);
  // floor 7 slab / parapet
  lad(L, R, 17.6, 19, 2.2, F);
  // penthouse
  lad(L, R, 19, 21.1, 3.2, 26);
  caja(L - 0.05, R + 0.05, 21.1, 21.28, 3.1, 26.05, 'ladrillo', LED);
  techo(L, R, 3.2, 26, 21.3, 'concreto', 0x8d8780);
  techo(L + 0.1, R - 0.1, 26, F - 0.1, 19.02, 'concreto', 0x9a8f85);
  // rear right stair core
  lad(14.3, R, 0, 17.6, F, 34.6);
  caja(14.25, R + 0.05, 17.6, 17.75, F, 34.65, 'ladrillo', LED);

  // soffits
  sofito(L, 14, -0.15, 1.5, 3.39);
  sofito(14, R, 1.1, 2.6, 3.39);

  // lower brick band and ledges
  lad(L, 7, 3.4, 4.62, -0.15, 0);
  lad(9.7, 14, 3.4, 4.62, -0.15, 0);
  caja(L, 7, 4.62, 4.74, -0.25, 0, 'ladrillo', LED);
  caja(9.7, 14, 4.62, 4.74, -0.25, 0, 'ladrillo', LED);
  caja(14, R, 4.62, 4.74, 0.98, 1.1, 'ladrillo', LED);

  // ---------- FRONT CHIMNEY PIER ----------
  lad(7, 9.7, 3.4, 22.6, -0.4, 1.9);
  sofito(7, 9.7, -0.4, 0, 3.39);
  lad(6.35, 7, 4.74, 13, -0.14, 0);
  caja(6.92, 9.78, 22.6, 23.2, -0.48, 1.98, 'ladrillo', B2);
  pano('frente', 7.5, 9.2, 22.72, 23.02, -0.5, 'liso', 0x2c2420);
  caja(7.1, 9.6, 23.2, 23.3, -0.3, 1.8, 'concreto', 0x7d756c);
  // ribbed brick panel
  pano('frente', 7.08, 9.62, 4.2, 6.72, -0.42, 'ladrillo', BD);
  for (let i = 0; i < 14; i++) {
    const y = 4.22 + i * 0.18;
    caja(7.08, 9.62, y, y + 0.1, -0.47, -0.4, 'ladrillo', B);
  }

  // ---------- RIGHT-SIDE CHIMNEY ----------
  lad(15.3, R, 19, 22.8, 4.2, 6.8);
  caja(15.2, R + 0.07, 22.8, 23.4, 4.1, 6.9, 'ladrillo', B2);
  pano('frente', 15.5, 16.7, 22.94, 23.22, 4.08, 'liso', 0x2c2420);
  pano('der', 4.6, 6.4, 22.94, 23.22, 16.985, 'liso', 0x2c2420);

  // ---------- LEFT BALCONIES ----------
  // floor 5 planted terrace
  caja(L, 7, 13, 13.12, -0.06, 0.2, 'ladrillo', LED);
  baranda('frente', L + 0.05, 6.95, 13.12, 0.05, {alto: 0.7, color: NEG, cada: 0.2});
  baranda('izq', 0.05, 2.2, 13, L + 0.06, {alto: 0.8, color: NEG, cada: 0.2});
  ventana('frente', 3.3, 6.7, 13.1, 14.85, 2.2, {vidrio: OSC, marco: MAR, nx: 3});
  for (let i = 0; i < 13; i++) {
    const c = [0x35502c, 0x46653a, 0x2c4425][i % 3];
    mata(3.3 + i * 0.27, 13, 0.55 + (i % 3) * 0.25, 0.42, 1.1 + (i * 7 % 5) * 0.14, c);
  }
  // floor 6 balcony
  lad(L, 7, 15, 15.9, -0.1, 2.2);
  sofito(L, 7, -0.1, 2.2, 14.99);
  baranda('frente', L + 0.05, 6.95, 15.9, -0.03, {alto: 0.75, color: NEG, cada: 0.18});
  baranda('izq', 0, 2.2, 15.9, L + 0.06, {alto: 0.75, color: NEG, cada: 0.18});
  ventana('frente', 3.3, 6.7, 15.95, 17.5, 2.2, {vidrio: OSC, marco: MAR, nx: 3});
  // floor 7 balcony
  lad(L, 7, 17.6, 19, -0.3, 2.2);
  sofito(L, 7, -0.3, 2.2, 17.59);
  baranda('frente', L + 0.05, 6.95, 19, -0.22, {alto: 0.75, color: NEG, cada: 0.18});
  baranda('izq', -0.2, 3.2, 19, L + 0.06, {alto: 0.75, color: NEG, cada: 0.18});
  ventana('frente', 3.2, 6.8, 19.05, 20.9, 3.2, {vidrio: OSC, marco: MAR, nx: 3});
  for (let i = 0; i < 4; i++) mata(3.5 + i * 0.75, 19, 0.5, 0.35, 0.9 + (i % 2) * 0.25, 0x46653a);

  // ---------- CENTRE / RIGHT UPPER FLOORS ----------
  // floor 6: recessed glazing, planter railing in the centre, glazed right bay
  ventana('frente', 9.8, 13.95, 15.65, 17.55, 2.2, {vidrio: OSC, marco: MAR, nx: 4});
  baranda('frente', 9.75, 13.95, 15.6, 0.07, {alto: 0.75, color: NEG, cada: 0.18});
  baranda('der', 0.07, 1.1, 15.6, 13.93, {alto: 0.75, color: NEG, cada: 0.18});
  caja(14, R - 0.05, 15.6, 17.6, 1.2, 2.2, 'vidrio', OSC);
  ventana('frente', 14, R - 0.05, 15.62, 17.58, 1.2, {vidrio: OSC, marco: MAR, nx: 3});
  caja(14, R, 16.2, 16.26, 1.1, 1.2, 'metal', NEG);
  // floor 7 projecting slab with chamfered corner
  lad(9.7, 15.9, 17.6, 19, -0.3, 2.2);
  lad(15.9, R, 17.6, 19, 0.9, 2.2);
  cuad([15.9, 17.6, -0.3], [R, 17.6, 0.9], [R, 19, 0.9], [15.9, 19, -0.3], 'ladrillo', B);
  cuad([15.9, 19, -0.3], [R, 19, 0.9], [15.9, 19, 0.9], [15.9, 19, 0.3], 'ladrillo', LED);
  cuad([15.9, 17.59, -0.3], [R, 17.59, 0.9], [15.9, 17.59, 0.9], [15.9, 17.59, 0.3], 'liso', BD);
  sofito(9.7, 15.9, -0.3, 2.2, 17.59);
  sofito(15.9, R, 0.9, 2.2, 17.59);
  baranda('frente', 9.75, 15.9, 19, -0.22, {alto: 0.75, color: NEG, cada: 0.18});
  baranda('der', 0.9, 3.2, 19, R - 0.06, {alto: 0.75, color: NEG, cada: 0.18});
  for (let i = 0; i <= 8; i++) {
    const t = i / 8, x = 15.88 + t * 0.94, z = -0.2 + t * 1.12;
    caja(x - 0.015, x + 0.015, 19, 19.75, z - 0.015, z + 0.015, 'metal', NEG);
  }
  cuad([15.88, 19.7, -0.2], [16.82, 19.7, 0.92], [16.82, 19.77, 0.92], [15.88, 19.77, -0.2], 'metal', NEG);
  ventana('frente', 9.9, 16.7, 19.05, 20.9, 3.2, {vidrio: OSC, marco: MAR, nx: 6});

  // slanted glass pergolas
  const pergola = (x0, x1, n) => {
    const z0 = -0.45, z1 = 3.2, y0 = 20.85, y1 = 21.2;
    cuad([x0, y0, z0], [x1, y0, z0], [x1, y1, z1], [x0, y1, z1], 'liso', 0xcdd3d3);
    for (let i = 0; i <= n; i++) {
      const x = x0 + (x1 - x0 - 0.07) * i / n;
      cuad([x, y0 - 0.03, z0], [x + 0.07, y0 - 0.03, z0], [x + 0.07, y1 - 0.03, z1], [x, y1 - 0.03, z1], 'metal', 0x3a3634);
      cuad([x, y0 + 0.02, z0], [x + 0.07, y0 + 0.02, z0], [x + 0.07, y1 + 0.02, z1], [x, y1 + 0.02, z1], 'metal', 0x3a3634);
    }
    caja(x0, x1, y0 - 0.1, y0 + 0.02, z0, z0 + 0.07, 'metal', 0x3a3634);
  };
  pergola(L, 7, 6);
  pergola(9.7, R, 11);
  caja(L + 0.03, L + 0.1, 19, 20.85, -0.25, -0.18, 'metal', NEG);
  caja(15.8, 15.87, 19, 20.85, -0.25, -0.18, 'metal', NEG);

  // ---------- MAIN WINDOW GRID ----------
  const S = [4.75, 7.5, 10.25, 13.0], H = 1.85;
  const vent = (a0, a1, y, p, v, nx) => {
    ventana('frente', a0, a1, y, y + H, p, {vidrio: v, marco: MAR, nx: nx, grosor: 0.06});
    caja(a0, a1, y + 0.36, y + 0.41, p - 0.07, p, 'metal', MAR);
    caja(a0 - 0.05, a1 + 0.05, y - 0.08, y, p - 0.08, p, 'ladrillo', LED);
  };
  for (let i = 0; i < 4; i++) {
    const y = S[i];
    if (i < 3) vent(3.2, 6.2, y, 0, i === 0 ? 0xb39f70 : CLARO, 2);
    vent(9.8, 13.6, y, 0, CLARO, 2);
    caja(10.08, 10.14, y, y + H, -0.07, 0, 'metal', MAR);
    vent(14.25, 16.75, y, 1.1, i === 2 ? GRIS : CLARO, 2);
  }
  // F2 horizontal blind lines
  for (let k = 1; k < 4; k++) {
    pano('frente', 10.2, 13.5, 4.85 + k * 0.42, 4.87 + k * 0.42, -0.065, 'metal', 0x8d9494);
    pano('frente', 14.35, 16.65, 4.85 + k * 0.42, 4.87 + k * 0.42, 1.035, 'metal', 0x8d9494);
  }

  // ---------- GROUND FLOOR ----------
  const rejas = (a0, a1, y0, y1, p, n) => {
    for (let i = 1; i < n; i++) {
      const x = a0 + (a1 - a0) * i / n;
      pano('frente', x - 0.015, x + 0.015, y0, y1, p - 0.08, 'metal', 0xe6e4dc);
    }
    pano('frente', a0, a1, y0 + 0.45, y0 + 0.49, p - 0.085, 'metal', 0xe6e4dc);
    pano('frente', a0, a1, y1 - 0.4, y1 - 0.36, p - 0.085, 'metal', 0xe6e4dc);
  };
  ventana('frente', 0.6, 2.6, 1.3, 3.15, 0.6, {vidrio: 0xb9bfbc, marco: MAR, nx: 2});
  rejas(0.6, 2.6, 1.3, 3.15, 0.6, 14);
  ventana('frente', 4.3, 6.9, 1.3, 3.2, 1.5, {vidrio: 0x9da39e, marco: MAR, nx: 2});
  rejas(4.3, 6.9, 1.3, 3.2, 1.5, 18);
  ventana('frente', 8.9, 13.1, 1.5, 3.25, 1.5, {vidrio: 0x2f3638, marco: 0x2b2522, nx: 7, ny: 2});
  ventana('frente', 13.35, 13.85, 1.5, 3.25, 1.5, {vidrio: 0x2f3638, marco: 0x2b2522, ny: 2});
  // entrance: timber and glass double door
  caja(14.45, 16.65, 1.02, 3.25, 2.5, 2.6, 'liso', 0x3b2820);
  ventana('frente', 14.55, 15.5, 1.1, 3.15, 2.5, {vidrio: 0x5b5148, marco: 0x4a3023, grosor: 0.12, nx: 2, ny: 4});
  ventana('frente', 15.6, 16.55, 1.1, 3.15, 2.5, {vidrio: 0x5b5148, marco: 0x4a3023, grosor: 0.12, nx: 2, ny: 4});
  caja(15.42, 15.47, 1.8, 2.4, 2.38, 2.5, 'metal', 0xb0a890);
  // building sign
  aviso('frente', 14.12, 15.4, 4.2, 4.42, 1.07, 'EDIFICIO', {fondo: B, tinta: 0x2b2523});
  aviso('frente', 14.12, 16.75, 3.84, 4.18, 1.07, 'SERREZUELA', {fondo: B, tinta: 0x2b2523});
  aviso('frente', 14.12, 15.7, 3.58, 3.8, 1.07, 'CALLE 94', {fondo: B, tinta: 0x2b2523});

  // ---------- FRONT PLANTER AND STEPS ----------
  lad(0.05, 14, 0, 1.08, -1.45, 1.5);
  caja(0.05, 14, 1.08, 1.18, -1.5, -1.2, 'ladrillo', LED);
  techo(0.1, 14, -1.2, 1.5, 1.1, 'concreto', 0xb9b0a3);
  techo(0.1, 14, 0.1, 1.5, 1.12, 'liso', 0x4b4034);
  for (let i = 0; i < 6; i++) {
    const z = -1.5 + i * 0.3, y = 0.17 * (i + 1);
    caja(14, 16.55, y - 0.17, y, z, 1.2, 'ladrillo', B2);
    caja(14, 16.55, y - 0.05, y + 0.005, z - 0.0, z + 0.3, 'concreto', 0x6d5148);
  }
  caja(14, 16.55, 0, 1.02, 1.2, 2.6, 'concreto', 0x7d6156);
  lad(16.55, R, 0, 1.4, -1.45, 2.6);
  caja(16.52, R + 0.03, 1.4, 1.48, -1.48, 2.6, 'ladrillo', LED);
  // handrail
  caja(14.08, 14.12, 1.02, 1.95, 0.3, 0.34, 'metal', NEG);
  caja(14.08, 14.12, 0.17, 1.1, -1.4, -1.36, 'metal', NEG);
  cuad([14.1, 1.05, -1.4], [14.1, 1.1, -1.4], [14.1, 1.95, 0.34], [14.1, 1.9, 0.34], 'metal', NEG);
  // planting
  for (let i = 0; i < 9; i++)
    mata(0.6 + i * 0.85, 1.1, 0.25 + (i % 2) * 0.15, 0.32, 0.35 + (i % 3) * 0.12, i % 2 ? 0x4d6b35 : 0x3c5a30);
  for (let k = 0; k < 3; k++) for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6;
    hoja(9.7 + k * 1.6, 1.1, 0.3, Math.cos(a) * 0.55, Math.sin(a) * 0.55, 0.75 + (i % 3) * 0.17, i % 2 ? 0x7f9a72 : 0x64845e);
  }

  // ---------- LEFT TERRACE ----------
  baranda('frente', 0.15, 2.85, 4.4, 0.68, {alto: 1.0, color: NEG, cada: 0.18});
  baranda('izq', 0.7, 20, 4.4, 0.16, {alto: 1.0, color: NEG, cada: 0.35});
  for (let i = 0; i < 26; i++)
    hoja(0.3 + i * 0.098, 4.4, 0.95 + (i % 3) * 0.2, ((i * 5) % 7 - 3) * 0.05, 0.05, 1.2 + (i * 3 % 5) * 0.15, i % 2 ? 0x5e7044 : 0x465a38);

  // ---------- RIGHT SIDE ----------
  const lat = {vidrio: GRIS, marco: MAR, nx: 2};
  const chica = {vidrio: 0x7d888b, marco: MAR};
  for (let i = 0; i < 4; i++) {
    const y = S[i] + 0.35;
    ventana('der', 8, 8.7, y, y + 1.2, R, chica);
    ventana('der', 10.5, 11.2, y, y + 1.2, R, chica);
    ventana('der', 11.9, 14, y, y + 1.2, R, lat);
    ventana('der', 14.6, 17, y, y + 1.2, R, lat);
    ventana('der', 20, 22.2, y, y + 1.2, R, lat);
    ventana('der', 23.4, 24.1, y, y + 1.2, R, chica);
    ventana('der', 26, 29, y, y + 1.2, R, lat);
    ventana('der', 32.6, 33.6, y, y + 1.2, R, chica);
  }
  ventana('der', 11.2, 16.2, 15.75, 17.45, R, {vidrio: GRIS, marco: MAR, nx: 4});
  ventana('der', 20, 24, 15.75, 17.45, R, {vidrio: GRIS, marco: MAR, nx: 3});
  ventana('der', 26, 29, 15.75, 17.45, R, lat);
  ventana('der', 10.2, 15, 19.1, 20.9, R, {vidrio: GRIS, marco: MAR, nx: 3});
  ventana('der', 19, 23, 19.1, 20.9, R, {vidrio: GRIS, marco: MAR, nx: 3});
  // decorative darker brick patch below the chimney
  pano('der', 4.6, 6.4, 13.3, 15, R + 0.02, 'ladrillo', BD);
  for (let i = 0; i < 4; i++) ventana('der', 7 + i * 5.5, 8.6 + i * 5.5, 1.7, 2.8, R, chica);

  // ---------- LEFT SIDE ----------
  for (let i = 0; i < 5; i++) {
    const y = S[0] + i * 2.75 + (i === 0 ? 0.35 : 0.1);
    [[3.4, 4.6], [7, 8.9], [11.4, 12.6], [15.2, 17.4]].forEach(w =>
      ventana('izq', w[0], w[1], y, y + 1.5, L, {vidrio: GRIS, marco: MAR, nx: w[1] - w[0] > 1.5 ? 2 : 1}));
    [[21.5, 23.3], [25, 26.2], [28, 30]].forEach(w =>
      ventana('izq', w[0], w[1], y, y + 1.5, 0.1, {vidrio: GRIS, marco: MAR, nx: 2}));
    ventana('frente', 0.9, 2.1, y, y + 1.5, 20, {vidrio: GRIS, marco: MAR});
  }
  ventana('izq', 6, 10, 19.1, 20.9, L, {vidrio: GRIS, marco: MAR, nx: 3});
  ventana('izq', 14, 18, 19.1, 20.9, L, {vidrio: GRIS, marco: MAR, nx: 3});

  // ---------- BACK ----------
  for (let i = 0; i < 5; i++) {
    const y = S[0] + i * 2.75;
    [[0.8, 3.8], [5, 8.6], [9.8, 13.4]].forEach(w =>
      ventana('fondo', w[0], w[1], y, y + 1.75, F, {vidrio: GRIS, marco: MAR, nx: 3}));
    ventana('fondo', 15, 16.2, y + 0.3, y + 1.5, 34.6, chica);
  }
  ventana('fondo', 1, 4, 0.9, 2.8, F, {vidrio: OSC, marco: MAR, nx: 3});
  ventana('fondo', 5.2, 8.4, 0.1, 2.8, F, {vidrio: OSC, marco: MAR, nx: 3});
  ventana('fondo', 9.8, 13.4, 0.9, 2.8, F, {vidrio: OSC, marco: MAR, nx: 3});
  ventana('fondo', 4, 15.8, 19.05, 20.9, 26, {vidrio: OSC, marco: MAR, nx: 8});
  baranda('fondo', L + 0.05, R - 0.05, 19, F - 0.08, {alto: 0.8, color: NEG, cada: 0.35});
  baranda('izq', 26.05, F - 0.1, 19, L + 0.08, {alto: 0.8, color: NEG, cada: 0.35});
  baranda('der', 26.05, F - 0.1, 19, R - 0.08, {alto: 0.8, color: NEG, cada: 0.35});

  // ---------- ROOF ----------
  baranda('frente', 9.8, 15.1, 21.28, 4.3, {alto: 0.95, color: 0x55504c, cada: 0.25});
  baranda('izq', 4.3, 12, 21.28, 9.8, {alto: 0.95, color: 0x55504c, cada: 0.3});
  baranda('der', 7, 16, 21.28, R - 0.1, {alto: 0.95, color: 0x55504c, cada: 0.3});
  lad(8, 11.5, 21.28, 23.1, 12, 16, B2);
  caja(7.92, 11.58, 23.1, 23.22, 11.92, 16.08, 'concreto', 0x8b8178);
  pano('der', 13, 13.9, 21.3, 23, 11.52, 'metal', 0x4d4a47);
  lad(14.8, R, 21.28, 22.4, 22.5, 24.3, B2);
  caja(14.72, R + 0.05, 22.4, 22.55, 22.42, 24.38, 'ladrillo', LED);
}
