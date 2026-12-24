export const medidas = { ancho: 7.3, fondo: 36.7, alto: 4.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb9836c, LAD2 = 0xa87460, CEM = 0x8f8b82, CEM2 = 0x7c7a73, PAN = 0xb0a58c;
  const ZINC = 0x8d9194, OXI = 0x7a4a3a, NEGRO = 0x2e2826, ROJO = 0x7d3a30;

  // ---------- Front boundary wall, right stretch (on the street line) ----------
  caja(4.0, 7.3, 0, 2.75, 0.14, 0.3, 'ladrillo', LAD);
  caja(4.0, 7.3, 2.72, 2.95, 0.1, 0.34, 'concreto', CEM);
  caja(4.0, 7.3, 0, 0.14, 0.11, 0.3, 'concreto', CEM2);
  caja(4.0, 4.24, 0, 2.75, 0.1, 0.34, 'concreto', CEM);
  caja(6.26, 6.38, 0, 2.75, 0.11, 0.32, 'concreto', CEM);
  caja(7.14, 7.3, 0, 2.75, 0.1, 0.34, 'concreto', PAN);

  // Cement arch patch on the brick
  const cx = 5.25, n = 10;
  for (let i = 0; i < n; i++) {
    const a = Math.PI * i / n, b = Math.PI * (i + 1) / n;
    const r0 = 0.62, r1 = 0.95, yb = 1.15;
    cuad([cx + r0 * Math.cos(a), yb + r0 * Math.sin(a), 0.128],
         [cx + r1 * Math.cos(a), yb + r1 * Math.sin(a), 0.128],
         [cx + r1 * Math.cos(b), yb + r1 * Math.sin(b), 0.128],
         [cx + r0 * Math.cos(b), yb + r0 * Math.sin(b), 0.128], 'concreto', 0x9a8a7c);
  }

  // Red metal door
  caja(6.42, 7.1, 0.05, 2.1, 0.125, 0.2, 'metal', ROJO);
  caja(6.38, 6.43, 0.05, 2.15, 0.11, 0.2, 'metal', 0x5e2b25);
  caja(7.09, 7.14, 0.05, 2.15, 0.11, 0.2, 'metal', 0x5e2b25);
  caja(6.38, 7.14, 2.1, 2.16, 0.11, 0.2, 'metal', 0x5e2b25);
  caja(6.745, 6.775, 0.08, 1.55, 0.112, 0.15, 'metal', 0x5e2b25);
  caja(6.43, 7.09, 0.8, 0.83, 0.112, 0.15, 'metal', 0x5e2b25);
  caja(6.98, 7.03, 1.02, 1.12, 0.105, 0.15, 'metal', 0x2b2726);
  ventana('frente', 6.48, 7.04, 1.6, 2.02, 0.122, {vidrio: 0x4a5354, marco: 0x5e2b25, grosor: 0.04, saliente: 0.015, nx: 3, ny: 1});

  // ---------- Return wall along the setback ----------
  caja(4.02, 4.18, 0, 2.75, 0.3, 7.14, 'ladrillo', LAD2);
  caja(4.0, 4.22, 2.72, 2.95, 0.3, 7.3, 'concreto', CEM);
  caja(4.0, 4.2, 0, 2.75, 3.5, 3.74, 'concreto', CEM);

  // ---------- Set-back stretch with the PGS graffiti ----------
  caja(0.2, 4.2, 0, 2.75, 7.16, 7.32, 'ladrillo', LAD);
  caja(0.2, 4.2, 2.72, 2.95, 7.11, 7.36, 'concreto', CEM);
  caja(0.2, 4.2, 0, 0.14, 7.13, 7.32, 'concreto', CEM2);
  caja(0.2, 0.52, 0, 2.8, 7.11, 7.36, 'concreto', CEM2);
  caja(3.76, 4.02, 0, 2.75, 7.11, 7.36, 'concreto', CEM);

  const trazo = (x0, y0, x1, y1, g) => {
    const dx = x1 - x0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy);
    const px = -dy / l * g / 2, py = dx / l * g / 2, z = 7.148;
    cuad([x0 + px, y0 + py, z], [x1 + px, y1 + py, z], [x1 - px, y1 - py, z], [x0 - px, y0 - py, z], 'liso', NEGRO);
  };
  const linea = (pts, g) => {
    for (let i = 0; i < pts.length - 1; i++) trazo(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], g);
  };
  // P
  linea([[1.0, 2.1], [1.08, 1.6], [1.12, 1.08]], 0.08);
  linea([[0.78, 2.12], [1.15, 2.1], [1.45, 1.92], [1.42, 1.72], [1.1, 1.52]], 0.08);
  // G
  linea([[2.12, 2.12], [1.9, 1.85], [1.62, 1.4], [1.68, 1.14], [1.95, 1.06], [2.18, 1.2], [2.2, 1.5], [1.92, 1.5]], 0.08);
  linea([[2.12, 2.12], [2.2, 1.85]], 0.07);
  // S
  linea([[3.0, 1.85], [2.9, 2.15], [2.65, 1.85], [2.55, 1.62], [2.95, 1.55], [3.1, 1.3], [2.9, 1.08], [2.55, 1.05], [2.42, 1.2]], 0.08);
  // underline
  linea([[1.3, 0.92], [2.5, 0.9]], 0.07);

  // ---------- "No se vende" sign on its post ----------
  caja(1.12, 1.19, 0, 4.9, 7.42, 7.49, 'metal', 0x77766f);
  caja(0.55, 1.8, 4.08, 4.88, 7.38, 7.43, 'metal', 0xd9d5cb);
  const txt = ['NO SE VENDE', 'NO SE ARRIENDA', 'NO SE HIPOTECA', 'NO SE PERMUTA'];
  for (let i = 0; i < 4; i++) {
    const y1 = 4.85 - i * 0.185;
    aviso('frente', 0.59, 1.76, y1 - 0.185, y1, 7.37, txt[i], {fondo: 0xe6e1d6, tinta: 0xb0563c});
  }

  // ---------- Side and rear party walls ----------
  caja(7.12, 7.3, 0, 2.95, 0.3, 10.1, 'ladrillo', LAD2);
  caja(0.2, 0.38, 0, 2.9, 7.3, 10.1, 'ladrillo', LAD2);

  // ---------- Patio floor and front shed behind the wall ----------
  caja(0.3, 7.2, 0, 0.06, 7.2, 10.1, 'concreto', 0x86837b);
  caja(4.18, 7.12, 0, 2.7, 0.3, 7.6, 'concreto', 0x99948a);
  inclinado(4.18, 7.14, 2.84, 0.32, 3.08, 7.8, 'metal', ZINC);
  cuad([4.18, 2.68, 0.32], [4.18, 2.68, 7.6], [4.18, 3.07, 7.6], [4.18, 2.84, 0.32], 'concreto', CEM);
  cuad([7.13, 2.68, 0.32], [7.13, 2.68, 7.6], [7.13, 3.07, 7.6], [7.13, 2.84, 0.32], 'concreto', CEM);
  pano('fondo', 4.18, 7.12, 2.68, 3.07, 7.6, 'concreto', CEM);
  for (let i = 0; i < 7; i++) {
    const x = 4.35 + i * 0.42;
    inclinado(x, x + 0.08, 2.86, 0.34, 3.1, 7.78, 'metal', i % 3 === 1 ? OXI : 0xa4a7a8);
  }

  // ---------- Low house behind the patio ----------
  caja(0.2, 7.3, 0, 3.1, 10, 24, 'ladrillo', LAD2);
  pano('frente', 0.2, 7.3, 0, 3.1, 9.98, 'liso', PAN);
  caja(0.2, 7.3, 3.0, 3.15, 9.94, 10.15, 'concreto', CEM);
  ventana('frente', 0.7, 2.3, 1.0, 2.3, 9.97, {vidrio: 0x4d5a60, marco: 0xd2cec4, nx: 3, ny: 1});
  caja(2.75, 3.65, 0.05, 2.15, 9.93, 10.02, 'metal', 0x6d6338);
  ventana('frente', 4.2, 6.6, 1.0, 2.3, 9.97, {vidrio: 0x4d5a60, marco: 0xd2cec4, nx: 4, ny: 1});
  inclinado(0.2, 7.3, 3.16, 9.95, 3.55, 24, 'metal', ZINC);
  cuad([0.21, 3.08, 10], [0.21, 3.08, 24], [0.21, 3.55, 24], [0.21, 3.16, 10], 'ladrillo', LAD2);
  cuad([7.29, 3.08, 10], [7.29, 3.08, 24], [7.29, 3.55, 24], [7.29, 3.16, 10], 'ladrillo', LAD2);
  for (let i = 0; i < 14; i++) {
    const x = 0.4 + i * 0.5;
    inclinado(x, x + 0.09, 3.18, 9.97, 3.57, 23.98, 'metal', i % 4 === 2 ? OXI : 0xa3a6a7);
  }

  // Dark sheet panels and bare posts showing above the wall
  caja(0.75, 1.45, 3.1, 3.85, 11.0, 11.06, 'metal', 0x4b5154);
  caja(2.0, 3.5, 3.1, 3.7, 11.4, 11.46, 'metal', 0x555c60);
  const postes = [0.72, 1.45, 1.97, 3.5];
  for (let i = 0; i < 4; i++) {
    const z = i < 2 ? 11.0 : 11.4;
    caja(postes[i], postes[i] + 0.05, 3.1, 4.1, z, z + 0.06, 'metal', 0x3c3f40);
  }
  caja(1.97, 3.55, 4.05, 4.1, 11.4, 11.46, 'metal', 0x3c3f40);
  caja(4.7, 4.76, 3.1, 4.0, 12, 12.06, 'metal', 0x3c3f40);
  caja(5.9, 5.96, 3.1, 3.95, 12.6, 12.66, 'metal', 0x3c3f40);

  // ---------- Rear brick volume ----------
  caja(0.2, 7.3, 0, 3.7, 24, 36.5, 'ladrillo', LAD);
  techo(0.3, 7.2, 24.1, 36.4, 3.72, 'concreto', 0x85827a);
  caja(0.2, 7.3, 3.65, 3.95, 24, 24.15, 'concreto', CEM);
  caja(0.2, 7.3, 3.65, 3.95, 36.35, 36.5, 'concreto', CEM);
  caja(0.2, 0.35, 3.65, 3.95, 24.15, 36.35, 'concreto', CEM);
  caja(7.15, 7.3, 3.65, 3.95, 24.15, 36.35, 'concreto', CEM);
  ventana('fondo', 1.0, 2.6, 1.2, 2.4, 36.5, {vidrio: 0x4d5a60, marco: 0xbdb9b0, nx: 2, ny: 1});
  ventana('fondo', 4.7, 6.3, 1.2, 2.4, 36.5, {vidrio: 0x4d5a60, marco: 0xbdb9b0, nx: 2, ny: 1});
}
