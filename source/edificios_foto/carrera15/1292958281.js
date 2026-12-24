export const medidas = { ancho: 16.3, fondo: 36.2, alto: 28.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa8674a, LAD2 = 0x9c5d42, CON = 0xa39f95, CONL = 0xb9b6ad, CONO = 0x8b877e;
  const BEI = 0xc9c1ae, NEG = 0x24262a, VID = 0x39444c, MAR = 0x4a463f, GRIS = 0x77756f;
  const F = 2.9, B = 3.8; // storey height, height of first upper floor

  // ---------- LEFT WING (brick, 6 storeys) ----------
  caja(0.1, 3.6, 0, 19, 1.8, 14, 'ladrillo', LAD);
  caja(0.1, 3.6, 19, 19.12, 1.72, 2.0, 'concreto', BEI);
  techo(0.3, 3.6, 2.0, 13.9, 19.03, 'concreto', GRIS);
  baranda('izq', 1.9, 13.9, 19, 0.2, {alto: 0.9, color: 0x55585a, cada: 0.6});
  // stair-like window column, slightly recessed, two storeys taller
  caja(3.6, 5.6, 0, 24.6, 2.1, 14, 'ladrillo', LAD2);
  techo(3.6, 5.6, 2.1, 14, 24.62, 'concreto', GRIS);
  baranda('frente', 3.65, 5.6, 24.6, 2.2, {alto: 0.8, color: 0x55585a, cada: 0.4});
  baranda('izq', 2.2, 13.9, 24.6, 3.68, {alto: 0.8, color: 0x55585a, cada: 0.6});
  for (let i = 0; i < 5; i++) {
    const y = B + i * F;
    ventana('frente', 1.15, 2.75, y + 0.75, y + 2.25, 1.8, {vidrio: VID, marco: 0x9a8c78, nx: 1, ny: 1});
    caja(1.05, 2.85, y + 0.64, y + 0.75, 1.7, 1.85, 'concreto', BEI);
  }
  for (let i = 0; i < 7; i++) {
    const y = B + i * F;
    ventana('frente', 3.95, 5.55, y + 0.85, y + 2.6, 2.1, {vidrio: VID, marco: MAR});
    pano('frente', 3.95, 5.6, y - 0.25, y + 0.8, 2.07, 'concreto', BEI);
  }
  // corner windows on the two setback storeys
  for (let i = 5; i < 7; i++) {
    const y = B + i * F;
    ventana('izq', 2.2, 4.0, y + 0.85, y + 2.6, 3.6, {vidrio: VID, marco: MAR});
    ventana('izq', 6.5, 8.1, y + 0.85, y + 2.4, 3.6, {vidrio: VID, marco: MAR});
    ventana('izq', 10, 11.6, y + 0.85, y + 2.4, 3.6, {vidrio: VID, marco: MAR});
  }
  // rear of the left wing
  for (let i = 0; i < 5; i++) {
    const y = B + i * F;
    ventana('fondo', 1.2, 2.8, y + 0.75, y + 2.25, 14, {vidrio: VID, marco: MAR});
  }

  // garage door, black vertical slats
  caja(0.35, 5.6, 0, 3.65, 1.7, 2.1, 'metal', NEG);
  for (let i = 0; i < 30; i++) {
    const x = 0.42 + i * 0.172;
    caja(x, x + 0.07, 0.05, 3.6, 1.64, 1.7, 'metal', 0x34373b);
  }
  aviso('frente', 1.65, 2.05, 1.95, 2.55, 1.61, 'P', {fondo: 0x24262a, tinta: 0xf0ae20});
  pano('frente', 1.68, 2.02, 1.6, 1.9, 1.61, 'liso', 0xe8e4d8);

  // ---------- MAIN BLOCK (8 storeys) ----------
  caja(5.6, 14.9, 0, 3.6, 3.2, 29, 'ladrillo', LAD2);
  caja(5.6, 15.5, 3.6, 7.0, 3.2, 29, 'ladrillo', LAD2);
  caja(5.6, 15.85, 6.9, 26, 0.4, 29, 'ladrillo', LAD);
  // brick piers framing the entrance
  caja(5.6, 7.4, 0, 6.9, 0.4, 3.4, 'ladrillo', LAD);
  caja(13.9, 15.85, 0, 6.9, 0.4, 3.4, 'ladrillo', LAD);
  // brick parapets
  caja(5.6, 7.2, 26, 26.5, 0.4, 0.7, 'ladrillo', LAD);
  caja(5.6, 5.85, 26, 26.5, 0.7, 29, 'ladrillo', LAD);
  caja(5.85, 15.85, 26, 26.5, 28.75, 29, 'ladrillo', LAD);

  // blank concrete screen on the main facade
  caja(7.2, 16.1, 6.9, 26.6, 0, 0.45, 'concreto', CON);
  for (let k = 1; k < 14; k++) {
    const y = 6.9 + k * 1.407;
    pano('frente', 7.2, 16.1, y, y + 0.025, -0.012, 'liso', CONO);
  }
  for (let k = 0; k < 14; k++) {
    for (let j = 0; j < 6; j++) {
      const s = (k * 5 + j * 3) % 7;
      const x = 7.45 + j * 1.43 + s * 0.11;
      const y = 6.98 + k * 1.407;
      if (s === 2) continue;
      if (s % 3 === 0) pano('frente', x, x + 0.75, y + 0.75, y + 1.1, -0.02, 'concreto', CONL);
      else pano('frente', x, x + 0.4, y + 0.25, y + 1.05, -0.02, 'concreto', s % 2 ? CONL : 0xafaba1);
      pano('frente', x - 0.12, x - 0.1, y, y + 1.38, -0.012, 'liso', CONO);
    }
  }

  // small vents on the pier's left return
  for (let i = 0; i < 6; i++) {
    pano('izq', 1.0, 1.3, B + 2.3 + i * F, B + 2.5 + i * F, 5.58, 'liso', NEG);
  }

  // ---------- ENTRANCE ----------
  for (let i = 0; i < 4; i++) {
    caja(7.4, 13.9, i * 0.15, (i + 1) * 0.15, -0.6 + i * 0.35, 3.2, 'concreto', 0x55565a);
  }
  ventana('frente', 7.5, 9.0, 0.6, 3.5, 3.2, {vidrio: VID, marco: 0x8b8e90, nx: 1, ny: 1});
  ventana('frente', 9.0, 11.6, 0.6, 2.85, 3.2, {vidrio: 0x46535a, marco: 0xb4b6b6, nx: 4, ny: 1});
  ventana('frente', 9.0, 11.6, 2.85, 3.5, 3.2, {vidrio: VID, marco: 0x8b8e90, nx: 2, ny: 1});
  ventana('frente', 11.6, 13.8, 0.6, 3.5, 3.2, {vidrio: VID, marco: 0x8b8e90, nx: 2, ny: 1});
  for (let i = 0; i < 4; i++) {
    const x = 9.55 + i * 0.5;
    caja(x, x + 0.05, 1.2, 2.2, 3.06, 3.2, 'metal', 0xc8caca);
  }
  // canopy
  caja(7.4, 14.6, 3.6, 4.1, -1.2, 3.2, 'concreto', BEI);
  pano('frente', 7.4, 14.6, 3.6, 3.68, -1.22, 'liso', 0x9f9888);
  // recessed second-floor terrace
  ventana('frente', 7.5, 13.8, 4.15, 6.85, 3.2, {vidrio: VID, marco: NEG, nx: 6, ny: 1});
  baranda('frente', 7.4, 13.9, 4.1, 0.6, {alto: 0.95, color: 0x70777a, vidrio: 0x7d8c92});
  // signs on the piers
  caja(5.72, 7.02, 5.0, 6.35, 0.26, 0.4, 'metal', 0x1c1d20);
  aviso('frente', 5.76, 6.98, 5.05, 6.3, 0.24, 'cité', {fondo: 0x1c1d20, tinta: 0xe9a92c});
  caja(6.0, 6.7, 4.15, 4.75, 0.34, 0.4, 'metal', 0x3a3531);
  aviso('frente', 6.05, 6.95, 2.2, 2.5, 0.37, '88-10', {fondo: 0xa8674a, tinta: 0xf0ece2});
  // totem on the corner pier, park side
  caja(15.85, 15.98, 1.7, 5.1, 0.9, 2.5, 'metal', 0x2f3236);
  aviso('der', 0.95, 2.45, 4.0, 5.05, 16.0, 'cité', {fondo: 0x2f3236, tinta: 0xe9a92c});
  aviso('der', 0.95, 2.45, 2.7, 3.9, 16.0, 'STARBUCKS', {fondo: 0x1c6b4a, tinta: 0xffffff});
  aviso('der', 0.95, 2.45, 1.75, 2.6, 16.0, 'bingo', {fondo: 0x2f3236, tinta: 0xd8323a});

  // ---------- PARK SIDE (right) ----------
  caja(15.8, 16.1, 6.7, 26.3, 2.6, 29, 'concreto', CON);
  for (let i = 0; i < 7; i++) {
    const y = B + 2.9 + i * F;
    pano('der', 2.6, 29, y + 0.02, y + 0.06, 16.112, 'liso', CONO);
  }
  const n = 8, z0 = 3.0, paso = 3.22;
  for (let i = 0; i < 6; i++) {
    const y = B + (i + 1) * F;
    for (let j = 0; j < n; j++) {
      const a = z0 + j * paso + 0.65;
      ventana('der', a, a + 1.85, y + 0.8, y + 2.35, 16.1, {vidrio: VID, marco: 0xd8d5cc, nx: 1, ny: 2});
      pano('der', a + 0.07, a + 1.78, y + 0.55, y + 0.72, 16.115, 'liso', BEI);
      if ((i * 3 + j) % 4 !== 1) {
        pano('der', a + 2.1, a + 2.5, y + 0.6 + ((i + j) % 3) * 0.4, y + 1.4 + ((i + j) % 3) * 0.4, 16.115, 'concreto', CONL);
      }
    }
  }
  // lower two storeys: beige frame with large glazing
  caja(14.9, 16.1, 3.6, 3.95, 3.4, 29, 'concreto', BEI);
  for (let j = 0; j <= n; j++) {
    const z = Math.min(3.4 + j * 3.15, 28.6);
    caja(15.5, 16.0, 3.95, 6.7, z, z + 0.4, 'concreto', BEI);
    caja(14.9, 15.5, 0, j < 3 ? 3.6 : 3.0, z, z + 0.4, 'concreto', BEI);
    if (j < n) {
      ventana('der', z + 0.45, z + 3.1, 4.0, 6.65, 15.5, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
      ventana('der', z + 0.45, z + 3.1, 0.3, 3.4, 14.9, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
    }
  }
  // cafe awning
  cuad([14.9, 3.55, 10.2], [16.2, 2.75, 10.2], [16.2, 2.75, 28.9], [14.9, 3.55, 28.9], 'liso', 0x6d6f72);
  cuad([16.2, 2.75, 10.2], [16.2, 2.5, 10.2], [16.2, 2.5, 28.9], [16.2, 2.75, 28.9], 'liso', 0x55575b);
  for (let j = 0; j < 7; j++) {
    const z = 10.25 + j * 3.08;
    caja(16.1, 16.17, 0, 2.77, z, z + 0.07, 'metal', 0x3c3e41);
  }
  baranda('der', 10.3, 28.8, 0, 16.12, {alto: 1.0, color: 0x3d4a3a, cada: 0.5});
  // brick planter
  caja(15.5, 16.2, 0, 0.5, 3.5, 9.8, 'ladrillo', LAD);
  caja(15.6, 16.1, 0.5, 0.75, 3.6, 9.7, 'liso', 0x55703f);

  // ---------- LEFT PARTY SIDE AND BACK ----------
  for (let i = 0; i < 7; i++) {
    const y = B + i * F;
    for (let j = 0; j < 4; j++) {
      const a = 15.6 + j * 3.3;
      ventana('izq', a, a + 1.6, y + 0.8, y + 2.3, 5.6, {vidrio: VID, marco: MAR});
    }
    ventana('fondo', 13.5, 15.0, y + 0.8, y + 2.3, 29, {vidrio: VID, marco: MAR});
  }
  // rear brick volume
  caja(5.6, 12.8, 0, 21.2, 29, 36.05, 'ladrillo', LAD2);
  techo(5.6, 12.8, 29, 36.05, 21.22, 'concreto', GRIS);
  caja(5.6, 12.8, 21.2, 21.8, 35.8, 36.05, 'ladrillo', LAD2);
  caja(12.55, 12.8, 21.2, 21.8, 29, 35.8, 'ladrillo', LAD2);
  caja(5.6, 5.85, 21.2, 21.8, 29, 35.8, 'ladrillo', LAD2);
  for (let i = 0; i < 6; i++) {
    const y = B + i * F;
    rejilla(5.9, 12.5, y + 0.8, y + 2.3, 3, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, 36.05, {vidrio: VID, marco: MAR});
    }, {margenX: 0.35, margenY: 0});
    ventana('der', 30, 31.8, y + 0.8, y + 2.3, 12.8, {vidrio: VID, marco: MAR});
    ventana('der', 33.2, 35, y + 0.8, y + 2.3, 12.8, {vidrio: VID, marco: MAR});
  }

  // ---------- ROOF ----------
  techo(5.85, 15.8, 0.45, 28.75, 26.03, 'concreto', GRIS);
  baranda('frente', 7.25, 16.0, 26.6, 0.2, {alto: 1.05, color: 0x8d9698, vidrio: 0x9fb4ba});
  baranda('der', 10.5, 28.8, 26.3, 15.95, {alto: 1.05, color: 0x8d9698, vidrio: 0x9fb4ba});
  baranda('izq', 0.6, 28.8, 26.5, 5.72, {alto: 0.9, color: 0x8d9698, vidrio: 0x9fb4ba});
  // setback rooftop pavilion and machine room
  caja(7.4, 13.2, 26, 28.4, 9, 21, 'liso', 0x6c6a66);
  caja(7.1, 13.5, 28.4, 28.6, 8.6, 21.4, 'concreto', CONL);
  ventana('frente', 7.6, 13.0, 26.2, 28.2, 9, {vidrio: VID, marco: MAR, nx: 4, ny: 1});
  ventana('der', 9.4, 20.6, 26.2, 28.2, 13.2, {vidrio: VID, marco: MAR, nx: 7, ny: 1});
  caja(7.4, 10.4, 26, 28.2, 23, 27, 'ladrillo', LAD2);
  // rooftop "cité" sign facing the park
  caja(15.82, 15.94, 26.3, 28.2, 3.2, 8.4, 'metal', 0x8e9196);
  aviso('der', 3.25, 8.35, 26.35, 28.15, 15.96, 'cité', {fondo: 0x8e9196, tinta: 0xf0b030});
  for (let i = 0; i < 4; i++) {
    caja(15.4, 15.82, 26, 27.6, 3.5 + i * 1.5, 3.6 + i * 1.5, 'metal', 0x5c5f62);
  }
}
