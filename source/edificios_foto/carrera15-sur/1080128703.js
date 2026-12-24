export const medidas = { ancho: 10, fondo: 18.3, alto: 9.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10, D = 18.3;
  const ROSA = 0xc02a78, ROSA2 = 0xa32064, ROSA3 = 0xd44a90;
  const NEGRO = 0x17151a, BLANCO = 0xc9ccce, GRIS = 0x8b8e90, VID = 0x2a3238;

  // ---------- Main volumes ----------
  caja(0, W, 0, 2.95, 0.6, D, 'liso', BLANCO);          // ground floor, recessed shopfront
  caja(0, 1.35, 0, 2.95, 0, 0.6, 'liso', ROSA);         // left pier
  caja(9.2, W, 0, 2.95, 0, 0.6, 'liso', ROSA);          // right pier
  caja(0, W, 2.95, 6.1, 0, 5, 'liso', ROSA);            // pink upper floor
  caja(0, W, 2.95, 6.1, 5, D, 'liso', BLANCO);          // rear of second floor
  caja(0, W, 6.1, 9.0, 5, D, 'liso', BLANCO);           // set-back third floor

  // ---------- Pink facade: parapet and mouldings ----------
  caja(0, W, 6.1, 6.4, 0, 0.22, 'liso', ROSA);
  caja(0, W, 6.32, 6.42, -0.1, 0.24, 'liso', ROSA2);
  caja(0, W, 5.92, 6.0, -0.06, 0, 'liso', ROSA3);
  caja(0, W, 4.2, 4.3, -0.08, 0, 'liso', ROSA2);
  caja(0, 0.22, 0, 6.32, -0.08, 0, 'liso', ROSA2);
  caja(9.78, W, 0, 6.32, -0.08, 0, 'liso', ROSA2);

  // ---------- Four upper windows with posters ----------
  const vx = [[0.65, 2.55], [2.95, 4.75], [5.2, 7.0], [7.4, 9.3]];
  for (let i = 0; i < 4; i++) {
    const a = vx[i][0], b = vx[i][1], m = (a + b) / 2;
    ventana('frente', a, b, 4.5, 5.7, 0, {vidrio: VID, marco: 0x2a1c2a, grosor: 0.08, saliente: 0.08, nx: 2});
    caja(a - 0.08, b + 0.08, 4.4, 4.5, -0.12, 0, 'liso', ROSA2);
    if (i === 0 || i === 3) {
      pano('frente', a + 0.13, m - 0.06, 4.63, 5.57, -0.02, 'liso', 0x55309a);
      pano('frente', m + 0.06, b - 0.13, 4.63, 5.57, -0.02, 'liso', 0x6a35a8);
      pano('frente', a + 0.3, m - 0.2, 4.85, 5.2, -0.03, 'liso', 0xc84aa8);
      pano('frente', m + 0.2, b - 0.35, 4.95, 5.35, -0.03, 'liso', 0x3a78c0);
    } else {
      for (let k = 0; k < 2; k++) {
        const p0 = k ? m + 0.06 : a + 0.13, p1 = k ? b - 0.13 : m - 0.06, c = (p0 + p1) / 2;
        pano('frente', p0, p1, 4.63, 5.57, -0.02, 'liso', 0xcfc4c0);
        // simplified printed figure
        pano('frente', c - 0.13, c + 0.13, 4.65, 5.25, -0.03, 'liso', 0xb98268);
        pano('frente', c - 0.08, c + 0.08, 5.25, 5.48, -0.03, 'liso', 0x6b4030);
        pano('frente', c - 0.14, c + 0.14, 5.02, 5.14, -0.04, 'liso', k ? 0xb02040 : 0x2a2026);
        pano('frente', c - 0.14, c + 0.14, 4.74, 4.83, -0.04, 'liso', k ? 0xb02040 : 0x2a2026);
      }
    }
    // spotlight above each window
    caja(m - 0.02, m + 0.02, 5.84, 5.88, -0.32, 0, 'metal', NEGRO);
    caja(m - 0.08, m + 0.08, 5.76, 5.88, -0.42, -0.3, 'metal', NEGRO);
  }

  // ---------- Main sign ----------
  caja(0.75, 9.75, 2.88, 4.15, -0.2, 0, 'liso', NEGRO);
  aviso('frente', 0.95, 9.55, 3.32, 4.1, -0.215, 'guiatereza.com', {fondo: NEGRO, tinta: 0xe85aa6});
  aviso('frente', 1.9, 8.6, 2.95, 3.3, -0.215, 'BOUTIQUE SENSUAL   304 3572677', {fondo: NEGRO, tinta: 0xe6dfe4});

  // ---------- Round projecting SEX SHOP sign ----------
  caja(0.15, 0.21, 3.72, 3.78, -0.4, 0, 'metal', NEGRO);
  const R = 0.52, cy = 3.75, cz = -0.72, n = 10;
  for (let i = 0; i < n; i++) {
    const y0 = -R + 2 * R * i / n, y1 = y0 + 2 * R / n, ym = (y0 + y1) / 2;
    const h = Math.sqrt(R * R - ym * ym);
    caja(0.12, 0.24, cy + y0, cy + y1, cz - h, cz + h, 'liso', NEGRO);
  }
  aviso('izq', cz - 0.34, cz + 0.34, 3.77, 4.05, 0.11, 'SEX', {fondo: NEGRO, tinta: 0xf060ae});
  aviso('izq', cz - 0.34, cz + 0.34, 3.45, 3.73, 0.11, 'SHOP', {fondo: NEGRO, tinta: 0xf060ae});
  aviso('der', cz - 0.34, cz + 0.34, 3.77, 4.05, 0.25, 'SEX', {fondo: NEGRO, tinta: 0xf060ae});
  aviso('der', cz - 0.34, cz + 0.34, 3.45, 3.73, 0.25, 'SHOP', {fondo: NEGRO, tinta: 0xf060ae});

  // ---------- Shopfront ----------
  caja(1.35, 9.2, 0, 0.12, 0.05, 0.6, 'concreto', 0x77736f);
  caja(1.35, 9.2, 2.72, 2.95, 0.3, 0.6, 'metal', NEGRO);
  // open-looking entrance door, left
  ventana('frente', 1.45, 2.9, 0.12, 2.72, 0.6, {vidrio: 0x8d9296, marco: NEGRO, grosor: 0.09, saliente: 0.08, nx: 2});
  caja(2.13, 2.17, 0.95, 1.5, 0.46, 0.56, 'metal', 0xb8babc);
  caja(2.9, 3.1, 0.12, 2.72, 0.35, 0.6, 'metal', NEGRO);
  // display windows
  const ex = [[3.1, 5.05], [5.05, 7.05], [7.05, 9.15]];
  for (let i = 0; i < 3; i++) {
    ventana('frente', ex[i][0], ex[i][1], 0.12, 2.72, 0.6, {vidrio: 0x4a4038, marco: NEGRO, grosor: 0.08, saliente: 0.1});
  }
  // lit vertical strips and backdrop panels against the glass
  pano('frente', 4.72, 4.86, 0.25, 2.6, 0.57, 'liso', 0xf0b450);
  pano('frente', 5.25, 5.75, 0.25, 2.6, 0.57, 'liso', 0xb98a58);
  pano('frente', 6.74, 6.86, 0.25, 2.6, 0.57, 'liso', 0xf0b450);
  pano('frente', 8.2, 8.95, 0.25, 2.6, 0.57, 'liso', 0xa88a78);

  // ---------- Pier posters and pink boxes ----------
  caja(0.32, 1.22, 1.45, 2.6, -0.05, 0, 'liso', ROSA2);
  rejilla(0.38, 1.16, 1.52, 2.53, 2, 3, (a0, a1, y0, y1, i, j) => {
    pano('frente', a0, a1, y0, y1, -0.06, 'liso', (i + j) % 2 ? 0xc98aa6 : 0x7a3a5a);
  }, {margenX: 0.03, margenY: 0.03});
  const cajon = (x0, x1) => {
    caja(x0, x1, 0, 1.05, -0.35, 0.02, 'liso', ROSA);
    pano('frente', x0 + 0.08, x1 - 0.08, 0.12, 0.95, -0.36, 'liso', ROSA2);
    const c = (x0 + x1) / 2;
    cuad([c, 0.2, -0.37], [x1 - 0.14, 0.53, -0.37], [c, 0.87, -0.37], [x0 + 0.14, 0.53, -0.37], 'liso', ROSA3);
    cuad([c, 0.34, -0.38], [c + 0.16, 0.53, -0.38], [c, 0.73, -0.38], [c - 0.16, 0.53, -0.38], 'liso', ROSA2);
  };
  cajon(0.25, 1.25);
  cajon(9.0, 9.95);

  // ---------- Low front roof, sloping up to the set-back floor ----------
  inclinado(0.1, 9.9, 6.13, 0.22, 6.75, 5, 'metal', 0xa4a8aa);
  cuad([0.1, 6.1, 0.22], [0.1, 6.1, 5], [0.1, 6.75, 5], [0.1, 6.13, 0.22], 'liso', BLANCO);
  cuad([9.9, 6.1, 0.22], [9.9, 6.1, 5], [9.9, 6.75, 5], [9.9, 6.13, 0.22], 'liso', BLANCO);
  for (let i = 0; i <= 14; i++) {
    const x = 0.15 + i * 0.69;
    inclinado(x, x + 0.06, 6.16, 0.22, 6.78, 5, 'metal', 0x7f8486);
  }

  // ---------- Set-back third floor ----------
  ventana('frente', 0.7, 4.5, 7.15, 8.4, 5, {vidrio: VID, marco: 0x3a3d40, nx: 5});
  ventana('frente', 5.4, 9.3, 7.15, 8.4, 5, {vidrio: VID, marco: 0x3a3d40, nx: 5});
  caja(0.55, 9.45, 7.02, 7.12, 4.88, 5, 'concreto', GRIS);
  caja(0, W, 8.85, 9.0, 4.75, 5, 'concreto', GRIS);

  // main roof with perimeter parapet
  techo(0.15, 9.85, 5.15, D - 0.15, 9.02, 'concreto', 0x85868a);
  caja(0, W, 9.0, 9.3, 5, 5.15, 'liso', BLANCO);
  caja(0, W, 9.0, 9.3, D - 0.15, D, 'liso', BLANCO);
  caja(0, 0.15, 9.0, 9.3, 5.15, D - 0.15, 'liso', BLANCO);
  caja(9.85, W, 9.0, 9.3, 5.15, D - 0.15, 'liso', BLANCO);
  // flush skylights
  for (let i = 0; i < 2; i++) {
    const z = 8 + i * 4.5;
    caja(3.8, 6.2, 9.0, 9.15, z, z + 1.6, 'metal', 0x6d7174);
    techo(3.9, 6.1, z + 0.1, z + 1.5, 9.17, 'vidrio', 0x7f929c);
  }

  // ---------- Back facade ----------
  for (let f = 0; f < 2; f++) {
    const y = f ? 7.0 : 4.1;
    rejilla(0.8, 9.2, y, y + 1.3, 3, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, D, {vidrio: VID, marco: 0x55585a, saliente: 0, nx: 2});
    }, {margenX: 0.45, margenY: 0});
  }
  pano('fondo', 1.2, 2.2, 0, 2.2, D, 'metal', 0x4a4d50);
  ventana('fondo', 4.2, 7.8, 1.1, 2.3, D, {vidrio: VID, marco: 0x55585a, saliente: 0, nx: 3});
}
