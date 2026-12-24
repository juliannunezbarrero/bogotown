export const medidas = { ancho: 15, fondo: 21.6, alto: 12.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x94614c, CON = 0x9c988c, CONC = 0xb3afa4, OSC = 0x24262a, VID = 0x46525a, MAR = 0x2b2d30;
  const F = 2.45, B = 12.05;

  // ---------- massing ----------
  caja(0, 10.8, 0, 3.9, F, B, 'concreto', CON);
  caja(10.8, 15, 0, 3.9, 4.2, B, 'concreto', CONC);
  caja(14.75, 15, 0, 3.9, F, 4.2, 'concreto', CONC);
  caja(0, 15, 3.9, 11.45, F + 0.4, B, 'concreto', 0xa8a294);
  caja(0, 15, 3.9, 11.45, F, F + 0.4, 'ladrillo', LAD);
  // lower rear wing
  caja(10.3, 15, 0, 8.8, B, 21.5, 'concreto', 0xa8a294);
  caja(10.3, 15, 8.8, 9.1, B, 21.5, 'concreto', CON);
  techo(10.5, 14.8, B + 0.1, 21.3, 9.12, 'concreto', 0x77756f);

  // ---------- projecting roof slab and parapet ----------
  caja(0, 15, 11.45, 11.6, 1.85, B, 'concreto', 0x55544f);
  caja(0, 15, 11.6, 12.2, 1.65, B, 'concreto', 0x8d8a7e);
  caja(0, 15, 12.2, 12.27, 1.6, 2.1, 'concreto', 0x6b6a62);
  // weathering stains on the parapet
  for (let i = 0; i < 24; i++) {
    const a = 0.15 + i * 0.615;
    const h = 0.14 + ((i * 7) % 5) * 0.07;
    pano('frente', a, a + 0.22 + ((i * 3) % 4) * 0.08, 12.2 - h, 12.2, 1.635, 'concreto', 0x66645b);
  }
  techo(0.2, 14.8, 2.2, B - 0.2, 12.22, 'concreto', 0x74736d);
  caja(4.2, 6, 12.2, 12.7, 4, 5.4, 'concreto', 0x6f6d67);
  caja(11.8, 14, 12.2, 12.75, 8, 10.5, 'concreto', CON);

  // ---------- concrete edges on the brick facade ----------
  caja(0, 0.35, 3.9, 11.45, F - 0.12, F, 'concreto', CONC);
  caja(11.45, 12.05, 3.9, 11.45, F - 0.3, F, 'concreto', CONC);

  // ---------- top storey: continuous window strip ----------
  pano('frente', 0.85, 11.4, 9.85, 11.42, F - 0.02, 'liso', OSC);
  const grupos = [[0.9, 4.0, 4], [4.15, 7.25, 4], [7.4, 11.35, 5]];
  for (const g of grupos) {
    ventana('frente', g[0], g[1], 9.9, 11.2, F - 0.03, {vidrio: VID, marco: MAR, nx: g[2], ny: 1, grosor: 0.06});
  }
  caja(0.8, 11.45, 9.78, 9.88, F - 0.12, F, 'concreto', 0x77736a);
  aviso('frente', 4.75, 5.45, 10.45, 10.85, F - 0.1, 'SE ARRIENDA', {fondo: 0xe6d3d3, tinta: 0xb5404c});
  aviso('frente', 8.3, 9.0, 10.45, 10.85, F - 0.1, 'SE ARRIENDA', {fondo: 0xe6d3d3, tinta: 0xb5404c});

  // ---------- third storey ----------
  ventana('frente', 2.0, 3.45, 7.1, 8.55, F, {vidrio: VID, marco: MAR, nx: 2, ny: 1, grosor: 0.08});
  aviso('frente', 2.15, 3.3, 7.65, 8.35, F - 0.09, 'SE ARRIENDA', {fondo: 0xe9dcdc, tinta: 0xb5404c});
  ventana('frente', 5.0, 11.3, 7.0, 8.55, F, {vidrio: VID, marco: MAR, nx: 6, ny: 1, grosor: 0.08});
  // projecting concrete planter
  caja(6.2, 13.4, 6.05, 6.85, 1.6, F, 'concreto', CONC);
  caja(6.35, 13.25, 6.85, 6.9, 1.72, F, 'liso', 0x3f3a30);
  for (let i = 0; i < 5; i++) {
    const a = 11.0 + i * 0.44;
    caja(a, a + 0.38, 6.88, 7.12 + (i % 3) * 0.11, 1.8, 2.2, 'concreto', 0x55683a);
  }

  // ---------- second storey ----------
  ventana('frente', 1.75, 3.2, 4.25, 5.7, F, {vidrio: VID, marco: MAR, nx: 2, ny: 1, grosor: 0.08});
  ventana('frente', 5.0, 11.3, 4.25, 5.7, F, {vidrio: VID, marco: MAR, nx: 6, ny: 1, grosor: 0.08});
  caja(1.7, 3.25, 7.0, 7.08, F - 0.1, F, 'concreto', CONC);

  // ---------- stair bay: tall window ----------
  ventana('frente', 13.0, 14.5, 7.5, 11.1, F, {vidrio: 0x353f46, marco: MAR, nx: 2, ny: 4, grosor: 0.08});

  // ---------- restaurant, projecting ground floor ----------
  caja(0, 7.2, 0, 3.0, 0.85, F, 'liso', 0x1d1c1c);
  caja(0, 7.2, 3.0, 3.9, 0.25, F, 'liso', 0x1c1b1d);
  techo(0.05, 7.15, 0.3, F, 3.91, 'concreto', 0x55544f);
  aviso('frente', 0.15, 6.9, 3.08, 3.84, 0.23, 'l♥ve·chicharrón', {fondo: 0x1c1b1d, tinta: 0xf0eeee});
  // awning with light edge
  inclinado(0, 7.2, 2.78, -0.55, 3.02, 0.25, 'liso', 0x3a3a3c);
  caja(0, 7.2, 2.72, 2.8, -0.6, -0.5, 'liso', 0xe4e4e0);
  caja(0, 0.08, 2.72, 3.02, -0.55, 0.27, 'liso', 0x3a3a3c);
  caja(7.12, 7.2, 2.72, 3.02, -0.55, 0.27, 'liso', 0x3a3a3c);
  // shopfront posts and glazing
  caja(0, 0.15, 0, 3.0, 0.27, 0.85, 'liso', 0x2a2a2b);
  caja(7.0, 7.2, 0, 3.0, 0.25, 0.85, 'concreto', CONC);
  for (let i = 0; i < 4; i++) {
    const a = 0.25 + i * 1.32;
    ventana('frente', a, a + 1.24, 0.9, 2.65, 0.85, {vidrio: 0x2c2a28, marco: 0x1a1a1a, nx: 2, ny: 1, grosor: 0.05});
  }
  ventana('frente', 5.6, 6.9, 0.05, 2.65, 0.85, {vidrio: 0x2f3334, marco: 0x1a1a1a, nx: 2, ny: 1});
  for (let i = 0; i < 6; i++) {
    const a = 0.7 + i * 0.95;
    caja(a, a + 0.4, 2.45, 2.55, 0.74, 0.85, 'liso', 0xd99a4e);
  }
  // planters with hedges, and menu board
  for (let i = 0; i < 3; i++) {
    const a = 0.2 + i * 1.75;
    caja(a, a + 1.65, 0, 0.45, 0.3, 0.85, 'liso', 0x232323);
    caja(a + 0.03, a + 1.62, 0.45, 1.25 + (i % 2) * 0.06, 0.32, 0.84, 'concreto', 0x4d6636);
  }
  caja(0.75, 1.95, 0.5, 2.3, 0.24, 0.34, 'liso', 0xe9e6e0);
  aviso('frente', 0.82, 1.88, 1.85, 2.22, 0.22, 'love·chicharrón', {fondo: 0xf1eeea, tinta: 0x2a2020});
  for (let j = 0; j < 3; j++) {
    pano('frente', 0.9, 1.3, 0.65 + j * 0.4, 0.93 + j * 0.4, 0.225, 'liso', 0xc98242);
    pano('frente', 1.42, 1.8, 0.72 + j * 0.4, 0.84 + j * 0.4, 0.225, 'liso', 0x8a8580);
  }

  // ---------- slatted steel gate ----------
  pano('frente', 7.35, 9.75, 0, 2.75, F - 0.02, 'liso', 0x2b2d2f);
  for (let i = 0; i < 20; i++) {
    const a = 7.38 + i * 0.12;
    caja(a, a + 0.055, 0.05, 2.7, F - 0.09, F, 'metal', 0x85898a);
  }
  caja(7.3, 9.8, 2.7, 2.82, F - 0.11, F, 'metal', 0x6d7172);
  caja(7.3, 9.8, 0, 0.07, F - 0.11, F, 'metal', 0x6d7172);
  aviso('frente', 7.4, 9.7, 2.95, 3.7, F - 0.03, '', {fondo: 0x35524d, tinta: 0xffffff});
  aviso('frente', 9.8, 10.3, 2.3, 3.5, F - 0.03, '', {fondo: 0xdfe6da, tinta: 0x5b9a3c});

  // ---------- red fin, wider at its base ----------
  caja(10.35, 10.75, 0, 3.8, F - 0.35, F, 'liso', 0xb3262b);
  cuad([10.35, 0, 1.55], [10.75, 0, 1.55], [10.75, 3.8, 2.1], [10.35, 3.8, 2.1], 'liso', 0xc02a2f);
  cuad([10.35, 0, 1.55], [10.35, 0, 2.1], [10.35, 3.8, 2.1], [10.35, 3.8, 2.1], 'liso', 0xa82227);
  cuad([10.75, 0, 1.55], [10.75, 0, 2.1], [10.75, 3.8, 2.1], [10.75, 3.8, 2.1], 'liso', 0xa82227);

  // ---------- entrance: steps, recess, door ----------
  for (let i = 0; i < 6; i++) {
    const y = i * 0.17;
    caja(10.8, 14.95, y, y + 0.17, 1.5 + i * 0.3, 4.2, 'concreto', i % 2 ? 0x9a968c : 0xa6a298);
  }
  caja(10.8, 15, 3.35, 4.2, F - 0.08, F + 0.3, 'concreto', CONC);
  caja(10.8, 11.1, 1.0, 3.4, 3.0, 4.2, 'concreto', CONC);
  caja(12.05, 12.35, 1.0, 3.9, 3.6, 4.2, 'concreto', 0xa39f95);
  aviso('frente', 11.2, 12.2, 3.6, 3.9, F - 0.1, '16A', {fondo: 0xb3afa4, tinta: 0x333333});
  ventana('frente', 12.6, 14.4, 1.02, 3.3, 4.2, {vidrio: 0x2f3a3e, marco: 0x3a3c3e, nx: 2, ny: 1, grosor: 0.09});
  caja(13.42, 13.47, 1.8, 2.4, 4.08, 4.2, 'metal', 0xb8babb);

  // ---------- rear facades ----------
  for (let f = 0; f < 3; f++) {
    const y = 4.4 + f * 2.85;
    rejilla(0.6, 9.8, y, y + 1.4, 4, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, B, {vidrio: VID, marco: 0x55585a, nx: 2, ny: 1, saliente: 0.04});
    }, {margenX: 0.35, margenY: 0});
  }
  ventana('fondo', 1.2, 4.2, 0.9, 2.6, B, {vidrio: VID, marco: 0x55585a, nx: 3, ny: 1, saliente: 0.04});
  pano('fondo', 6.2, 7.2, 0, 2.2, B + 0.02, 'metal', 0x5c5f60);
  ventana('fondo', 11.6, 13.8, 10.1, 11.1, B, {vidrio: VID, marco: 0x55585a, nx: 2, ny: 1, saliente: 0.04});
  for (let f = 0; f < 3; f++) {
    const y = 1.0 + f * 2.85;
    ventana('fondo', 10.8, 12.4, y, y + 1.4, 21.5, {vidrio: VID, marco: 0x55585a, nx: 2, ny: 1, saliente: 0.04});
    ventana('fondo', 12.9, 14.5, y, y + 1.4, 21.5, {vidrio: VID, marco: 0x55585a, nx: 2, ny: 1, saliente: 0.04});
    for (let k = 0; k < 3; k++) {
      const z = 13.2 + k * 2.8;
      ventana('izq', z, z + 1.7, y, y + 1.4, 10.3, {vidrio: VID, marco: 0x55585a, nx: 2, ny: 1, saliente: 0.04});
    }
  }
}
