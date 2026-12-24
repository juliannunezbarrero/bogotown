export const medidas = { ancho: 24.5, fondo: 15.8, alto: 29.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x9ba3ab, CLARO = 0xb9bdc0, OSC = 0x4a4344, LAD = 0x94735c, NEG = 0x24262a;
  const VID = 0x66747d, CORT = 0xa9b2b8, VB = 0xa9bcc4, LOSA = 0x85837f;
  const F = n => 3.7 + 2.72 * (n - 2);
  const TOP = F(11);
  const V = (c, a0, a1, y0, y1, p, nx, ny, vidrio) =>
    ventana(c, a0, a1, y0, y1, p, {vidrio: vidrio || VID, marco: NEG, grosor: 0.07, saliente: 0.06, nx: nx || 1, ny: ny || 1});
  const B = (c, a0, a1, y, p) => baranda(c, a0, a1, y, p, {alto: 0.95, color: 0x8c9296, vidrio: VB});

  // ---------- GROUND FLOOR ----------
  caja(0.2, 24.2, 0, 3.2, 2.0, 14.5, 'liso', GRIS);
  caja(0.2, 15.2, 0, 3.15, 0.75, 2.0, 'liso', 0x1b1c1f);
  for (let i = 0; i < 22; i++) {
    const y = 0.12 + i * 0.138;
    caja(0.25, 15.1, y, y + 0.075, 0.66, 0.76, 'metal', 0x33353a);
  }
  [0.2, 2.6, 4.9, 6.8, 8.6, 10.3, 12.4, 15.0].forEach(x => caja(x, x + 0.12, 0, 3.15, 0.6, 0.76, 'metal', NEG));
  // meter cabinets seen behind the gate
  for (let g = 0; g < 3; g++) for (let r = 0; r < 3; r++) {
    const x = 5.45 + g * 1.05 + (g > 0 ? 0.25 : 0);
    caja(x, x + 0.5, 1.0 + r * 0.45, 1.25 + r * 0.45, 0.63, 0.76, 'metal', 0x6c6d6e);
  }
  // lobby
  caja(15.2, 16.1, 0, 3.15, 0.5, 2.0, 'liso', CLARO);
  V('frente', 16.15, 19.9, 0.05, 2.95, 1.98, 4, 1, 0x596a70);
  caja(17.95, 18.0, 0.9, 1.7, 1.84, 1.98, 'metal', 0xc9cdd0);
  caja(19.9, 20.8, 0, 3.15, 0.6, 2.0, 'liso', CLARO);
  V('frente', 20.85, 23.6, 0.3, 2.95, 1.98, 3, 1, 0x596a70);
  caja(23.6, 24.2, 0, 3.15, 0.3, 2.0, 'liso', GRIS);
  caja(22.5, 23.6, 1.0, 2.1, 1.3, 2.0, 'liso', 0xc4c5c2);
  aviso('frente', 22.55, 23.55, 1.35, 2.0, 1.28, 'CL 105', {fondo: 0xc4c5c2, tinta: 0x33353a});
  // planter
  caja(16.3, 23.4, 0, 0.4, 0.0, 0.5, 'ladrillo', 0x6d5145);

  // ---------- PODIUM (floors 2-3) ----------
  caja(0.2, 24.2, 3.15, 9.25, 0.6, 14.5, 'liso', GRIS);
  caja(9.4, 13.4, 3.7, 9.0, -0.2, 0.6, 'liso', GRIS);
  caja(16.8, 21.3, 3.7, 9.0, -0.1, 0.6, 'liso', GRIS);
  caja(0.2, 13.4, 3.1, 3.82, -0.4, 0.62, 'liso', OSC);
  caja(16.8, 24.2, 3.1, 3.82, -0.4, 0.62, 'liso', OSC);
  caja(0.2, 13.4, 8.98, 9.8, -0.4, 0.62, 'liso', OSC);
  caja(16.8, 24.2, 8.98, 9.8, -0.4, 0.62, 'liso', OSC);
  caja(23.65, 24.2, 3.8, 9.0, -0.4, 0.6, 'liso', OSC);
  // brick frame with central slot
  caja(13.4, 14.35, 3.0, 10.0, -0.6, 0.62, 'ladrillo', LAD);
  caja(15.65, 16.8, 3.0, 10.0, -0.6, 0.62, 'ladrillo', LAD);
  caja(14.35, 15.65, 3.0, 3.9, -0.6, 0.62, 'ladrillo', LAD);
  caja(14.35, 15.65, 9.1, 10.0, -0.6, 0.62, 'ladrillo', LAD);
  caja(14.35, 15.65, 3.9, 9.1, -0.3, 0.6, 'liso', OSC);
  // facade joints
  pano('frente', 0.2, 9.4, 6.36, 6.4, 0.58, 'liso', 0x7f878e);
  [[3.95, 6.05], [6.75, 8.88]].forEach((h, k) => {
    V('frente', 1.6, 3.8, h[0], h[1], 0.6, 2, 2, k ? VID : CORT);
    V('frente', 5.2, 6.6, h[0], h[1], 0.6, 2, 2, k ? VID : CORT);
    V('frente', 6.8, 8.3, h[0], h[1], 0.6, 2, 2, k ? CORT : VID);
    V('frente', 9.5, 13.3, h[0], h[1], -0.2, 3, 2, k ? VID : CORT);
    V('izq', -0.12, 0.5, h[0], h[1], 9.4, 1, 2, VID);
    V('frente', 14.45, 15.55, h[0] + 0.05, h[1], -0.3, 2, 2, VID);
    V('frente', 17.1, 21.1, h[0], h[1], -0.1, 4, 2, k ? CORT : VID);
    V('frente', 21.75, 23.45, h[0] + 0.1, h[1] - 0.1, 0.6, 2, 2, VID);
    V('fondo', 1.5, 3.6, h[0] + 0.4, h[1], 14.5, 2, 1);
    V('fondo', 4.8, 6.9, h[0] + 0.4, h[1], 14.5, 2, 1);
    V('fondo', 18.2, 20.2, h[0] + 0.4, h[1], 14.5, 2, 1);
    V('fondo', 21.4, 23.4, h[0] + 0.4, h[1], 14.5, 2, 1);
  });
  // podium terraces
  techo(0.2, 4.4, 0.6, 14.5, 9.28, 'concreto', LOSA);
  techo(21.3, 24.2, 0.6, 14.5, 9.28, 'concreto', LOSA);
  caja(0.2, 0.4, 9.2, 9.8, 0.6, 14.5, 'liso', GRIS);
  caja(24.0, 24.2, 9.2, 9.8, 0.6, 14.5, 'liso', GRIS);
  caja(0.4, 4.4, 9.2, 9.8, 14.3, 14.5, 'liso', GRIS);
  caja(21.3, 24.0, 9.2, 9.8, 14.3, 14.5, 'liso', GRIS);
  baranda('frente', 0.3, 4.4, 9.8, 0.1, {alto: 0.6, color: NEG, vidrio: VB});
  baranda('frente', 21.3, 24.1, 9.8, 0.1, {alto: 0.6, color: NEG, vidrio: VB});
  baranda('izq', 0.6, 14.4, 9.8, 0.3, {alto: 0.6, color: NEG, vidrio: VB});
  baranda('der', 0.6, 14.4, 9.8, 24.1, {alto: 0.6, color: NEG, vidrio: VB});

  // ---------- TOWER MASSING ----------
  const L10 = F(10);
  caja(4.4, 21.3, 9.2, L10, 2.0, 14.0, 'liso', GRIS);
  caja(12.8, 21.3, L10, TOP, 2.0, 14.0, 'liso', GRIS);
  caja(4.4, 12.8, L10, TOP, 5.0, 14.0, 'liso', OSC);
  // rear projections of the lot outline
  caja(7.7, 11.5, 0, TOP + 0.4, 13.9, 15.6, 'liso', CLARO);
  caja(13.3, 17.1, 0, TOP + 0.4, 13.9, 15.6, 'liso', CLARO);

  // grey vertical shaft, with the open frame at the top
  caja(8.9, 12.8, 9.2, L10, 0.3, 2.0, 'liso', GRIS);
  caja(8.9, 10.4, L10, 29.0, 0.3, 0.9, 'liso', GRIS);
  caja(12.0, 12.8, L10, 29.0, 0.3, 0.9, 'liso', GRIS);
  caja(10.4, 12.0, L10, L10 + 0.6, 0.3, 0.9, 'liso', GRIS);
  caja(10.4, 12.0, L10 + 2.1, 29.0, 0.3, 0.9, 'liso', GRIS);
  V('frente', 10.4, 12.0, 9.85, 11.45, 0.3, 2, 2, CORT);
  for (let n = 5; n <= 9; n++) {
    const y = F(n);
    pano('frente', 8.9, 12.8, y - 0.03, y + 0.01, 0.28, 'liso', 0x7f878e);
    caja(10.4, 12.0, y + 0.38, y + 0.6, 0.24, 0.32, 'liso', OSC);
    V('frente', 10.4, 12.0, y + 0.6, y + 2.1, 0.3, 2, 1, VID);
    pano('frente', 10.47, 11.93, y + 1.0, y + 1.05, 0.23, 'metal', NEG);
  }

  // brick vertical shaft
  const B0 = F(5) - 0.4;
  caja(12.8, 16.5, 9.2, B0, 0.3, 2.0, 'liso', GRIS);
  V('frente', 14.05, 15.6, 9.85, 11.3, 0.3, 2, 2, CORT);
  caja(12.8, 14.2, B0, 29.7, -0.2, 2.0, 'ladrillo', LAD);
  caja(15.5, 16.5, B0, 29.7, -0.2, 2.0, 'ladrillo', LAD);
  caja(14.2, 15.5, B0, F(5) + 0.35, -0.2, 2.0, 'ladrillo', LAD);
  caja(14.2, 15.5, TOP - 0.2, 29.7, -0.2, 2.0, 'ladrillo', LAD);
  caja(14.2, 15.5, F(5) + 0.35, TOP - 0.2, 0.1, 2.0, 'liso', OSC);
  for (let n = 5; n <= 10; n++) V('frente', 14.27, 15.43, F(n) + 0.45, F(n) + 2.15, 0.1, 2, 2, VID);

  // ---------- LEFT BALCONIES ----------
  caja(4.4, 8.9, 9.2, F(5) - 0.5, 1.3, 2.0, 'liso', GRIS);
  caja(4.38, 4.9, 9.2, F(5) - 0.5, 1.26, 2.0, 'ladrillo', LAD);
  V('frente', 5.0, 7.2, 9.4, 11.2, 1.3, 2, 2, CORT);
  for (let n = 5; n <= 10; n++) {
    const y = F(n), c = n >= 9 ? OSC : CLARO;
    caja(4.4, 8.9, y - 0.5, y + 0.15, 0.6, 2.0, 'liso', c);
    B('frente', 4.45, 8.88, y + 0.15, 0.66);
    B('izq', 0.66, n === 10 ? 5.0 : 2.0, y + (n === 10 ? 0 : 0.15), 4.46);
    if (n < 10) V('frente', 4.95, 8.8, y + 0.17, y + 2.15, 2.0, 4, 1, 0x566169);
    if (n < 10) caja(4.4, 4.92, y + 0.15, y + 2.22, 1.94, 2.05, 'ladrillo', LAD);
  }
  caja(4.4, 4.6, F(9) + 0.15, L10 - 0.5, 0.6, 0.85, 'liso', OSC);
  // roof terrace and set-back penthouse
  techo(4.4, 12.8, 2.0, 5.0, L10 + 0.03, 'concreto', LOSA);
  V('frente', 5.2, 8.6, L10 + 0.1, L10 + 2.3, 5.0, 4, 1);
  V('frente', 9.2, 12.2, L10 + 0.1, L10 + 2.3, 5.0, 3, 1);

  // ---------- RIGHT BALCONIES ----------
  caja(16.5, 21.3, 9.2, F(5) - 0.5, 0.3, 2.0, 'liso', GRIS);
  caja(20.4, 21.33, 9.2, F(5) - 0.5, 0.26, 2.0, 'ladrillo', LAD);
  V('frente', 16.9, 20.3, 9.85, 11.3, 0.3, 3, 1, CORT);
  for (let n = 5; n <= 10; n++) {
    const y = F(n), c = n % 2 ? CLARO : OSC;
    caja(16.5, 21.3, y - 0.5, y + 0.15, -0.15, 2.0, 'liso', c);
    if (n < 10) {
      B('frente', 16.55, 21.25, y + 0.15, -0.08);
      B('der', -0.08, 2.0, y + 0.15, 21.24);
      V('frente', 16.6, 20.3, y + 0.17, y + 2.15, 2.0, 4, 1, 0x566169);
      caja(20.35, 21.3, y + 0.15, y + 2.22, 1.94, 2.05, 'ladrillo', LAD);
    }
  }
  // dark C-shaped frame tying floors 6 and 8
  caja(16.5, 16.75, F(6) + 0.15, F(8) - 0.5, -0.15, 2.0, 'liso', OSC);
  // glazed top floor
  caja(16.5, 21.3, L10 + 0.15, TOP, 0.0, 2.0, 'liso', CLARO);
  V('frente', 16.55, 21.25, L10 + 0.2, TOP - 0.15, 0.0, 4, 2, 0x7c8e98);
  V('der', 0.05, 1.95, L10 + 0.2, TOP - 0.15, 21.3, 2, 2, 0x7c8e98);
  caja(16.5, 21.3, TOP, 29.1, -0.05, 0.2, 'liso', 0xc9cccb);

  // ---------- LEFT SIDE ----------
  caja(4.3, 4.42, 9.25, L10, 2.0, 3.1, 'ladrillo', LAD);
  caja(4.3, 4.42, 9.25, TOP + 0.6, 9.3, 10.4, 'ladrillo', LAD);
  caja(4.32, 4.42, F(7), TOP, 10.4, 14.0, 'liso', OSC);
  caja(4.3, 4.42, L10, TOP, 5.0, 5.6, 'ladrillo', LAD);
  for (let n = 4; n <= 10; n++) {
    const y = F(n), alta = n === 10;
    if (!alta) {
      caja(4.3, 4.42, y + 2.25, y + 2.72, 3.1, 7.5, 'liso', n % 2 ? OSC : CLARO);
      V('izq', 3.3, 7.3, y + 0.4, y + 2.2, 4.4, 3, 2, n % 2 ? VID : CORT);
    } else {
      V('izq', 5.75, 7.8, y + 0.2, y + 2.4, 4.4, 2, 2, CORT);
    }
    V('izq', 8.05, 9.1, y + 0.8, y + 2.1, 4.4, 2, 1);
    V('izq', 11.2, 12.6, y + 0.8, y + 2.1, n >= 7 ? 4.32 : 4.4, 2, 1);
  }

  // ---------- RIGHT SIDE ----------
  caja(21.28, 21.4, 9.25, TOP, 2.0, 3.2, 'ladrillo', LAD);
  caja(21.28, 21.4, 9.25, TOP + 0.6, 9.3, 10.4, 'ladrillo', LAD);
  for (let n = 4; n <= 10; n++) {
    const y = F(n);
    caja(21.28, 21.38, y + 2.25, y + 2.72, 3.2, 7.5, 'liso', n % 2 ? OSC : CLARO);
    V('der', 3.6, 7.0, y + 0.6, y + 2.15, 21.3, 3, 1);
    V('der', 8.0, 9.0, y + 0.8, y + 2.1, 21.3, 1, 1);
    V('der', 11.2, 12.6, y + 0.8, y + 2.1, 21.3, 2, 1);
  }

  // ---------- BACK ----------
  for (let n = 2; n <= 10; n++) {
    const y = F(n);
    V('fondo', 8.5, 10.7, y + 0.7, y + 2.15, 15.6, 3, 1);
    V('fondo', 14.1, 16.3, y + 0.7, y + 2.15, 15.6, 3, 1);
    if (n >= 4) {
      V('fondo', 5.1, 7.1, y + 0.7, y + 2.15, 14.0, 2, 1);
      V('fondo', 11.9, 12.9, y + 1.0, y + 2.15, 14.0, 1, 1);
      V('fondo', 18.0, 20.5, y + 0.7, y + 2.15, 14.0, 3, 1);
    }
  }

  // ---------- ROOF ----------
  techo(4.4, 12.8, 5.0, 14.0, TOP + 0.03, 'concreto', LOSA);
  techo(12.8, 21.3, 2.0, 14.0, TOP + 0.03, 'concreto', LOSA);
  techo(16.5, 21.3, 0.2, 2.0, TOP + 0.03, 'concreto', LOSA);
  caja(4.4, 12.8, TOP, TOP + 0.6, 5.0, 5.2, 'liso', OSC);
  caja(4.4, 4.6, TOP, TOP + 0.6, 5.2, 14.0, 'liso', OSC);
  caja(21.1, 21.3, TOP, TOP + 0.6, 0.2, 14.0, 'liso', CLARO);
  caja(4.6, 21.1, TOP, TOP + 0.6, 13.8, 14.0, 'liso', GRIS);
  caja(12.7, 12.9, TOP, TOP + 0.6, 2.0, 5.2, 'liso', GRIS);
  // stair and lift housing
  caja(10.5, 15.0, TOP, 29.5, 7.0, 11.0, 'liso', GRIS);
  techo(10.5, 15.0, 7.0, 11.0, 29.53, 'concreto', LOSA);
  caja(17.5, 18.7, TOP, TOP + 0.8, 8.5, 9.7, 'metal', 0x8f9496);
}
