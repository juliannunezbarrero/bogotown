export const medidas = { ancho: 14.4, fondo: 15.4, alto: 6.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 14.4, D = 15.4;
  const BL = 0xe6e4df, BL2 = 0xd6d4ce, GR = 0x9b978f, NEG = 0x24262a, AZ = 0x3f6fae, AZ2 = 0x2f58b8;
  const OSC = 0x34383d, LAD = 0x9a5f49, TINTA = 0x1d1d20;

  // diagonal stroke on a front plane
  const trazo = (x0, y0, x1, y1, z, g, col, mat) => {
    const dx = x1 - x0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * g / 2, ny = dx / l * g / 2;
    cuad([x0 + nx, y0 + ny, z], [x1 + nx, y1 + ny, z], [x1 - nx, y1 - ny, z], [x0 - nx, y0 - ny, z], mat || 'liso', col);
  };

  // ---------- forecourt slab ----------
  caja(0, W, 0, 0.12, 0, 5.6, 'concreto', GR);

  // ---------- main volumes ----------
  const ZL = 3.2, ZC = 3.45, ZM = 5.4, ZR = 3.5;
  caja(0, 3.4, 0, 6.1, ZL, 9, 'liso', BL);            // left tall block
  caja(3.4, 9.9, 0, 5.0, ZM, 9, 'liso', BL2);         // recessed centre
  caja(9.9, W, 0, 5.4, ZR, 9, 'liso', BL);            // right block
  caja(0, W, 0, 4.9, 9, D, 'ladrillo', LAD);          // rear hall
  caja(3.4, 9.9, 4.35, 5.25, ZC, ZM + 0.2, 'liso', BL); // canopy

  // ---------- left block ----------
  caja(0, 3.4, 6.1, 6.24, ZL - 0.08, ZL + 0.2, 'concreto', 0xbdbab3);
  caja(0, 0.2, 6.1, 6.3, ZL + 0.2, 9, 'concreto', 0xbdbab3);
  caja(3.2, 3.4, 6.1, 6.3, ZL + 0.2, 9, 'concreto', 0xbdbab3);
  caja(0.2, 3.2, 6.1, 6.3, 8.8, 9, 'concreto', 0xbdbab3);
  aviso('frente', 0.1, 3.3, 5.62, 6.02, ZL - 0.02, '10FOOT ERROR', {fondo: BL, tinta: TINTA});
  // painted cross symbol
  const zg = ZL - 0.025;
  trazo(1.6, 4.25, 1.6, 5.55, zg, 0.1, TINTA);
  trazo(1.15, 5.12, 2.05, 5.2, zg, 0.09, TINTA);
  trazo(1.0, 4.72, 2.15, 4.85, zg, 0.09, TINTA);
  trazo(1.6, 4.75, 1.1, 4.3, zg, 0.08, TINTA);
  trazo(1.6, 4.75, 2.1, 4.4, zg, 0.08, TINTA);
  // mint-green tag
  trazo(2.35, 5.15, 3.1, 5.35, zg, 0.3, 0xa9cfc2);
  trazo(2.45, 4.95, 3.0, 5.0, zg, 0.2, 0xa9cfc2);
  aviso('frente', 0.35, 2.95, 3.4, 4.2, ZL - 0.02, 'AMES', {fondo: BL, tinta: TINTA});
  // shutter
  caja(0.3, 3.05, 3.0, 3.25, ZL - 0.12, ZL, 'metal', 0x4c6f96);
  pano('frente', 0.4, 2.95, 0.12, 3.0, ZL - 0.02, 'metal', 0x7d93ab);
  for (let i = 0; i < 13; i++) caja(0.4, 2.95, 0.3 + i * 0.21, 0.33 + i * 0.21, ZL - 0.05, ZL, 'metal', 0x62788f);
  caja(0.3, 0.4, 0.12, 3.0, ZL - 0.09, ZL, 'metal', AZ);
  caja(2.95, 3.05, 0.12, 3.0, ZL - 0.09, ZL, 'metal', AZ);
  aviso('frente', 0.55, 2.8, 1.05, 2.45, ZL - 0.07, 'SAKE', {fondo: 0x8ea3bb, tinta: AZ2});

  // ---------- canopy with truss ----------
  caja(3.4, 9.9, 4.92, 5.3, ZC - 0.1, ZC, 'liso', 0xefede8);
  aviso('frente', 3.5, 9.8, 4.95, 5.27, ZC - 0.12, '10FOOT ERROR 10FOOT', {fondo: 0xefede8, tinta: TINTA});
  caja(3.4, 9.9, 4.35, 4.45, ZC - 0.08, ZC, 'metal', 0x6d7478);
  const n = 14, paso = 6.5 / n;
  for (let i = 0; i < n; i++) {
    const a = 3.4 + i * paso;
    if (i % 2) trazo(a, 4.92, a + paso, 4.45, ZC - 0.03, 0.05, 0x555b60, 'metal');
    else trazo(a, 4.45, a + paso, 4.92, ZC - 0.03, 0.05, 0x555b60, 'metal');
    if (i % 2 === 0 && i) caja(a - 0.025, a + 0.025, 4.45, 4.92, ZC - 0.05, ZC, 'metal', 0x555b60);
  }
  techo(3.4, 9.9, ZC, ZM, 5.27, 'metal', 0x8b8f90);
  // blue columns
  for (const x of [6.45, 8.75]) {
    caja(x - 0.14, x + 0.14, 0.12, 4.35, ZC + 0.05, ZC + 0.33, 'metal', AZ);
    caja(x - 0.2, x + 0.2, 4.15, 4.35, ZC, ZC + 0.4, 'metal', 0x9aa6b2);
    caja(x - 0.2, x + 0.2, 0.12, 0.35, ZC, ZC + 0.4, 'concreto', GR);
  }

  // ---------- recessed ground floor ----------
  rejilla(3.6, 9.7, 3.3, 4.25, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, ZM, {vidrio: OSC, marco: 0x5c6165, nx: 3});
  }, {margenX: 0.08, margenY: 0.04});
  caja(3.4, 9.9, 3.08, 3.26, ZM - 0.12, ZM, 'liso', AZ);
  aviso('frente', 3.6, 6.1, 1.1, 2.7, ZM - 0.02, 'HEKO', {fondo: 0xdcdad4, tinta: NEG});
  pano('frente', 3.4, 6.2, 0.12, 0.7, ZM - 0.02, 'liso', 0x7c8790);
  // blue louvred shutter
  pano('frente', 6.7, 8.6, 0.12, 3.05, ZM - 0.02, 'metal', 0x5a7fae);
  for (let i = 0; i < 16; i++) caja(6.7, 8.6, 0.25 + i * 0.17, 0.3 + i * 0.17, ZM - 0.07, ZM, 'metal', 0xc3ccd6);
  caja(6.6, 6.7, 0.12, 3.08, ZM - 0.1, ZM, 'metal', AZ);
  caja(8.6, 8.7, 0.12, 3.08, ZM - 0.1, ZM, 'metal', AZ);
  // glazed entrance
  ventana('frente', 8.82, 9.78, 0.14, 3.0, ZM, {vidrio: OSC, marco: AZ, nx: 2, ny: 3});

  // ---------- right block ----------
  caja(9.9, W, 5.4, 5.54, ZR - 0.08, ZR + 0.2, 'concreto', 0xbdbab3);
  caja(9.9, 10.1, 5.4, 5.6, ZR + 0.2, 9, 'concreto', 0xbdbab3);
  caja(W - 0.2, W, 5.4, 5.6, ZR + 0.2, 9, 'concreto', 0xbdbab3);
  caja(10.1, W - 0.2, 5.4, 5.6, 8.8, 9, 'concreto', 0xbdbab3);
  aviso('frente', 10.0, 14.3, 4.98, 5.36, ZR - 0.02, 'ERROR 10FOOT', {fondo: BL, tinta: TINTA});
  aviso('frente', 10.3, 13.5, 3.5, 4.75, ZR - 0.02, 'SAKE', {fondo: 0xdde5ee, tinta: AZ2});
  caja(9.9, W, 3.12, 3.3, ZR - 0.15, ZR, 'concreto', 0xa9a49b);
  pano('frente', 9.9, W, 0.12, 3.12, ZR - 0.015, 'ladrillo', 0xa8745c);
  // painted panels and shopfront under the ledge
  pano('frente', 10.05, 11.2, 0.4, 2.9, ZR - 0.03, 'liso', 0xd9c9a4);
  aviso('frente', 10.1, 11.15, 1.2, 2.2, ZR - 0.04, 'ZEN', {fondo: 0xd9c9a4, tinta: 0x8c3f3a});
  ventana('frente', 11.4, 12.9, 0.9, 2.9, ZR - 0.015, {vidrio: OSC, marco: 0x5c6165, nx: 3, ny: 2});
  pano('frente', 13.05, 14.25, 0.12, 2.8, ZR - 0.03, 'metal', 0x8d9aa0);
  for (let i = 0; i < 12; i++) caja(13.05, 14.25, 0.3 + i * 0.21, 0.33 + i * 0.21, ZR - 0.06, ZR, 'metal', 0x6f7b81);

  // ---------- roofs ----------
  techo(0.2, 3.2, ZL + 0.2, 8.8, 6.12, 'concreto', 0x85827b);
  techo(10.1, W - 0.2, ZR + 0.2, 8.8, 5.42, 'concreto', 0x85827b);
  techo(3.4, 9.9, ZM + 0.2, 9, 5.02, 'concreto', 0x7f7c76);
  // low-pitched fibre-cement sheets on the rear hall
  inclinado(0.2, W - 0.2, 4.92, 9, 5.7, 12.2, 'metal', 0x8f918e);
  inclinado(0.2, W - 0.2, 4.92, 15.2, 5.7, 12.2, 'metal', 0x8f918e);
  for (const x of [0, W - 0.2]) {
    cuad([x + 0.2 * (x ? 0 : 1), 4.9, 9], [x + 0.2 * (x ? 0 : 1), 4.9, 15.2],
         [x + 0.2 * (x ? 0 : 1), 5.7, 12.2], [x + 0.2 * (x ? 0 : 1), 4.9, 9], 'ladrillo', LAD);
    caja(x, x + 0.2, 4.9, 5.15, 9, D, 'concreto', 0xa9a49b);
  }
  caja(0.2, W - 0.2, 4.9, 5.15, D - 0.2, D, 'concreto', 0xa9a49b);
  for (const x of [3, 7, 11]) inclinado(x - 0.5, x + 0.5, 5.19, 9.9, 5.6, 11.6, 'vidrio', 0x9fb2ba);
  caja(5.2, 6.2, 5.0, 5.7, 7, 8, 'concreto', 0xb3afa7);

  // ---------- back: plain wall with high openings ----------
  rejilla(0.8, 13.6, 3.0, 4.0, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D - 0.08, {vidrio: OSC, marco: 0x5c6165, nx: 3, saliente: 0.08});
  }, {margenX: 0.45, margenY: 0.05});

  // ---------- perimeter fence on the building line ----------
  caja(0, W, 0.12, 0.3, 0.03, 0.2, 'concreto', 0x8a867e);
  baranda('frente', 0, W, 0.3, 0.12, {alto: 2.5, color: NEG, cada: 0.17});
  for (const y of [0.45, 2.55]) caja(0, W, y, y + 0.06, 0.09, 0.15, 'metal', NEG);
  for (let i = 0; i <= 6; i++) {
    const x = Math.min(i * 2.4, W - 0.1);
    caja(x, x + 0.1, 0.12, 2.95, 0.07, 0.17, 'metal', NEG);
  }
}
