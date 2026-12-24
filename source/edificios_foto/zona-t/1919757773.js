export const medidas = { ancho: 12.0, fondo: 22.1, alto: 23.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb0694a, BR2 = 0xa86245, GRIS = 0x8b8c88, GRIS2 = 0x7a7c7b;
  const NEGRO = 0x2b2f31, GRAN = 0x363d3f, MARCO = 0x1d1f21, VID = 0x8d9aa0, VOSC = 0x3a444a;
  const F = [3.6, 6.4, 9.2, 12.0, 14.8, 17.6]; // floor levels 2 to 7
  const ROOF = 20.6;

  // ---------- Massing ----------
  caja(0.1, 11.98, 0, ROOF, 1.3, 21.8, 'ladrillo', BR);
  // left tower, taller than the rest
  caja(0.1, 3.9, 3.0, ROOF, 0.6, 1.3, 'ladrillo', BR);
  caja(0.1, 4.6, ROOF, 23.2, 1.3, 9.0, 'ladrillo', BR);
  caja(0.1, 3.9, ROOF, 23.2, 0.6, 1.3, 'ladrillo', BR);
  techo(0.35, 4.35, 0.9, 8.75, 23.19, 'concreto', 0x77756f);
  // projecting brick fin
  caja(3.9, 5.1, 0, 22.3, 0.3, 1.3, 'ladrillo', BR);
  caja(4.6, 5.1, ROOF, 22.3, 1.3, 4.5, 'ladrillo', BR);
  // brick piers flanking the window strip
  caja(6.3, 7.5, 2.6, 21.0, 0.85, 1.3, 'ladrillo', BR);
  caja(10.4, 11.98, 2.6, 21.0, 0.85, 1.3, 'ladrillo', BR);

  // ---------- Roof and parapets ----------
  techo(0.4, 11.7, 1.6, 21.5, ROOF + 0.02, 'concreto', 0x7d7a74);
  caja(5.1, 11.98, ROOF, 21.0, 1.3, 1.6, 'ladrillo', BR);
  caja(11.7, 11.98, ROOF, 21.0, 1.6, 21.8, 'ladrillo', BR2);
  caja(0.1, 0.38, ROOF, 21.0, 9.0, 21.8, 'ladrillo', BR2);
  caja(0.38, 11.7, ROOF, 21.0, 21.5, 21.8, 'ladrillo', BR2);
  caja(6.4, 9.6, ROOF, 22.6, 11.5, 15.5, 'ladrillo', BR2);
  pano('frente', 7.2, 8.1, ROOF + 0.05, 22.4, 11.48, 'metal', 0x4b4e50);
  caja(2.0, 3.8, ROOF, 21.7, 13, 15, 'metal', 0x9a9c9c);

  // ---------- Louvre strip in the recess ----------
  pano('frente', 5.1, 6.3, 6.4, 20.5, 1.28, 'liso', 0x191715);
  for (let y = 6.5; y < 20.4; y += 0.21) {
    caja(5.1, 6.3, y, y + 0.07, 1.06, 1.29, 'metal', 0x3c3430);
  }
  caja(5.66, 5.74, 6.4, 20.5, 1.03, 1.29, 'metal', 0x2c2725);
  for (let i = 2; i < 6; i++) caja(5.1, 6.3, F[i] - 0.12, F[i] + 0.12, 1.02, 1.3, 'metal', 0x2c2725);
  caja(5.1, 6.3, 5.4, 6.4, 1.0, 1.3, 'concreto', GRIS);
  pano('frente', 5.1, 6.3, 3.6, 5.4, 1.28, 'vidrio', VOSC);

  // ---------- Main window strip ----------
  for (let i = 0; i < 6; i++) {
    const balcon = (i === 3 || i === 4);
    const y0 = F[i] + (balcon ? 0.25 : 0.85);
    const y1 = F[i] + 2.5;
    // grey spandrel below, lintel above
    caja(7.5, 10.4, F[i] - 0.3, y0, 1.0, 1.3, 'concreto', GRIS);
    ventana('frente', 7.62, 10.35, y0, y1, 1.24, {vidrio: VID, marco: MARCO, grosor: 0.08, saliente: 0.08, nx: balcon ? 4 : 3, ny: balcon ? 2 : 1});
    // dark metal reveal on the left of each window
    caja(7.5, 7.62, y0, y1, 0.9, 1.3, 'metal', MARCO);
    // joints of the grey panels
    if (!balcon) for (let k = 1; k < 3; k++) {
      const x = 7.5 + k * 0.967;
      pano('frente', x - 0.012, x + 0.012, F[i] - 0.3, y0, 0.99, 'liso', 0x656764);
    }
  }
  caja(7.5, 10.4, 20.1, 21.0, 0.95, 1.3, 'ladrillo', BR);

  // ---------- Black granite beams with railings ----------
  for (const y of [F[3], F[4]]) {
    caja(3.5, 10.9, y - 0.3, y + 0.2, -0.45, 1.05, 'liso', GRAN);
    pano('frente', 3.6, 10.9, y - 0.06, y - 0.04, -0.46, 'liso', 0x1b1f20);
    baranda('frente', 5.1, 10.8, y + 0.2, -0.35, {alto: 0.75, color: 0x25282a, cada: 1.1});
    caja(5.1, 10.8, y + 0.52, y + 0.56, -0.37, -0.33, 'metal', 0x25282a);
    baranda('der', -0.35, 0.8, y + 0.2, 10.8, {alto: 0.75, color: 0x25282a, cada: 0.55});
  }

  // ---------- Grey projecting bay, floors 3 to 7 ----------
  const bx0 = 1.1, bx1 = 3.6, bz = -0.85;
  caja(bx0, bx1, 6.3, 21.9, bz, 0.6, 'concreto', GRIS);
  // chamfered underside
  cuad([bx0, 6.3, bz], [bx1, 6.3, bz], [bx1, 5.6, 0.0], [bx0, 5.6, 0.0], 'concreto', GRIS2);
  caja(bx0, bx1, 5.6, 6.3, 0.0, 0.6, 'concreto', GRIS2);
  cuad([bx0, 6.3, bz], [bx0, 6.3, 0], [bx0, 5.6, 0], [bx0, 5.6, 0], 'concreto', GRIS2);
  cuad([bx1, 6.3, bz], [bx1, 6.3, 0], [bx1, 5.6, 0], [bx1, 5.6, 0], 'concreto', GRIS2);
  techo(bx0 + 0.15, bx1 - 0.15, bz + 0.15, 0.55, 21.91, 'concreto', 0x6f706d);
  // granite frame around the three middle floors
  const g0 = 8.95, g1 = 17.9, gz = -1.15;
  caja(bx0 - 0.08, bx0 + 0.42, g0, g1, gz, bz + 0.02, 'liso', GRAN);
  caja(bx1 - 0.3, bx1 + 0.08, g0, g1, gz, bz + 0.02, 'liso', GRAN);
  for (const [a, b] of [[g0, 9.75], [11.65, 12.55], [14.45, 15.35], [17.2, g1]]) {
    caja(bx0 + 0.42, bx1 - 0.3, a, b, gz, bz + 0.02, 'liso', GRAN);
  }
  for (let y = g0 + 0.6; y < g1; y += 0.6) {
    pano('frente', bx0 - 0.08, bx0 + 0.42, y, y + 0.015, gz - 0.005, 'liso', 0x565e60);
  }
  // bay windows: front, left and right
  for (let i = 1; i < 6; i++) {
    const y0 = F[i] + 0.6, y1 = F[i] + 2.4;
    if (i === 1 || i === 5) {
      ventana('frente', 1.6, 3.2, y0, y1, bz, {vidrio: VID, marco: MARCO, grosor: 0.09, saliente: 0.08, nx: 2});
    } else {
      ventana('frente', 1.52, 3.3, y0 - 0.05, y1 + 0.05, bz, {vidrio: VID, marco: MARCO, grosor: 0.08, saliente: 0.08, nx: 2});
    }
    ventana('izq', -0.45, 0.4, y0, y1, bx0, {vidrio: VID, marco: MARCO, grosor: 0.07});
    ventana('der', -0.45, 0.4, y0, y1, bx1, {vidrio: VID, marco: MARCO, grosor: 0.07});
    // granite ledges on the sides
    if (i >= 2) {
      caja(bx0 - 0.3, bx0, F[i] - 0.05, F[i] + 0.5, -0.6, 0.6, 'liso', GRAN);
    }
  }
  // narrow slit beside the bay
  pano('frente', 3.66, 3.84, 15.6, 20.3, 0.59, 'vidrio', 0x23282b);
  // second-floor window beneath the bay
  ventana('frente', 1.3, 3.4, 4.0, 5.45, 0.6, {vidrio: VOSC, marco: MARCO, nx: 3});

  // ---------- Ground floor: entrance on the left ----------
  caja(0.1, 0.55, 0, 3.0, 0.6, 1.3, 'liso', GRAN);
  caja(3.5, 3.9, 0, 3.0, 0.6, 1.3, 'liso', GRAN);
  caja(0.55, 3.5, 2.7, 3.0, 0.7, 1.3, 'metal', NEGRO);
  ventana('frente', 0.55, 1.35, 0.05, 2.7, 1.25, {vidrio: VOSC, marco: MARCO, ny: 2});
  ventana('frente', 1.35, 2.7, 0.05, 2.7, 1.25, {vidrio: 0x4a565c, marco: 0x55595b, nx: 2});
  ventana('frente', 2.7, 3.5, 0.05, 2.7, 1.25, {vidrio: VOSC, marco: MARCO, ny: 2});
  caja(1.93, 1.96, 0.9, 1.7, 1.12, 1.22, 'metal', 0xc0c2c2);
  caja(2.09, 2.12, 0.9, 1.7, 1.12, 1.22, 'metal', 0xc0c2c2);
  // curved canopy
  const N = 12, cx = 2.4, rx = 2.2, cy = 2.95, ry = 0.75;
  for (let k = 0; k < N; k++) {
    const a = Math.PI * (1 - k / N), b = Math.PI * (1 - (k + 1) / N);
    const xa = cx + rx * Math.cos(a), xb = cx + rx * Math.cos(b);
    const ya = cy + ry * Math.sin(a), yb = cy + ry * Math.sin(b);
    cuad([xa, ya, -1.45], [xb, yb, -1.45], [xb, yb, 0.6], [xa, ya, 0.6], 'metal', 0x8f9290);
    cuad([xa, ya, -1.46], [xb, yb, -1.46], [xb, yb - 0.14, -1.46], [xa, ya - 0.14, -1.46], 'metal', 0x55595a);
  }
  caja(0.2, 0.3, 2.82, 2.96, -1.45, 0.62, 'metal', 0x55595a);
  caja(4.5, 4.6, 2.82, 2.96, -1.45, 0.62, 'metal', 0x55595a);
  caja(0.2, 4.6, 2.82, 2.92, -1.46, -1.38, 'metal', 0x55595a);

  // ---------- Ground floor: dark wall with the BQ logo ----------
  caja(5.1, 11.98, 0, 2.6, 0.85, 1.3, 'liso', 0x2c2d33);
  caja(5.1, 11.98, 2.6, 3.4, 0.82, 1.3, 'ladrillo', BR);
  for (let k = 1; k < 6; k++) {
    const x = 5.1 + k * 1.147;
    pano('frente', x - 0.01, x + 0.01, 0, 2.6, 0.84, 'liso', 0x17181b);
  }
  pano('frente', 5.1, 11.98, 1.29, 1.31, 0.84, 'liso', 0x17181b);
  // thin flat canopy
  caja(5.1, 11.98, 3.42, 3.56, -0.5, 1.3, 'metal', 0x34383a);
  caja(5.1, 11.98, 3.56, 3.64, -0.5, -0.4, 'metal', 0x6b7072);
  // circular logo
  const lx = 8.7, ly = 1.6, R = 0.86, r = 0.76, M = 28, VERDE = 0x5f8a62;
  aviso('frente', lx - 0.5, lx + 0.5, ly - 0.28, ly + 0.28, 0.825, 'BQ', {fondo: 0x2c2d33, tinta: 0x7fa87c});
  for (let k = 0; k < M; k++) {
    const a = 2 * Math.PI * k / M, b = 2 * Math.PI * (k + 1) / M;
    cuad([lx + R * Math.cos(a), ly + R * Math.sin(a), 0.82], [lx + R * Math.cos(b), ly + R * Math.sin(b), 0.82],
         [lx + r * Math.cos(b), ly + r * Math.sin(b), 0.82], [lx + r * Math.cos(a), ly + r * Math.sin(a), 0.82], 'liso', VERDE);
  }

  // ---------- Back facade ----------
  for (let i = 0; i < 6; i++) {
    pano('fondo', 0.8, 11.3, F[i] - 0.1, F[i] + 0.75, 21.82, 'concreto', GRIS);
    rejilla(0.8, 11.3, F[i] + 0.85, F[i] + 2.4, 4, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 21.8, {vidrio: VID, marco: MARCO, nx: 3});
    }, {margenX: 0.3, margenY: 0});
  }
  pano('fondo', 1.5, 2.6, 0, 2.3, 21.82, 'metal', 0x4b4e50);
  ventana('fondo', 4.5, 10.5, 1.0, 2.5, 21.8, {vidrio: VOSC, marco: MARCO, nx: 5});
}
