export const medidas = { ancho: 19.9, fondo: 28.7, alto: 7.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd9dadd, GRISCL = 0xc3c5c9, AZUL = 0x2f86a3, AZULOSC = 0x226780;
  const NEGRO = 0x1c1c1f, CARBON = 0x2b2a30, VERDE = 0x86b832, VERDEOSC = 0x4f8a2c, VERDECL = 0xc9dcae;
  const TECHO = 0x8b8a86, MARCO = 0x3a3a3d, REJA = 0x9aa1a8, VID = 0x4a5a63;

  // ---------- MASSING ----------
  caja(0, 7.9, 0, 5.2, 0, 28.6, 'liso', BLANCO);
  caja(7.9, 11.7, 0, 5.2, 2.2, 23.5, 'liso', BLANCO);
  caja(7.9, 10.2, 0, 5.2, 23.5, 28.6, 'liso', BLANCO);
  caja(11.7, 19.9, 0, 5.1, 0.35, 23.5, 'liso', 0xd8dfcf);

  // roofs
  techo(0.2, 7.9, 0.3, 28.4, 5.22, 'concreto', TECHO);
  techo(7.9, 11.7, 2.4, 23.3, 5.22, 'concreto', TECHO);
  techo(11.7, 19.7, 0.4, 23.3, 5.12, 'concreto', 0x94938e);

  // front parapets
  caja(0, 7.9, 5.2, 6.1, 0, 0.3, 'liso', BLANCO);
  caja(7.9, 11.7, 4.0, 6.5, 0, 2.2, 'liso', 0xdcdcde);
  caja(7.86, 11.74, 6.5, 6.56, -0.04, 2.24, 'liso', GRISCL);
  // side and rear parapets
  caja(0, 0.2, 5.2, 5.6, 0.3, 28.6, 'liso', GRISCL);
  caja(0.2, 10.2, 5.2, 5.6, 28.4, 28.6, 'liso', GRISCL);
  caja(10.0, 10.2, 5.2, 5.6, 23.5, 28.4, 'liso', GRISCL);
  caja(10.2, 19.9, 5.1, 5.55, 23.3, 23.5, 'liso', GRISCL);
  caja(19.7, 19.9, 5.1, 5.55, 0.35, 23.3, 'liso', GRISCL);
  caja(7.8, 8.0, 5.2, 5.45, 2.24, 28.4, 'liso', GRISCL);
  caja(11.6, 11.8, 5.1, 5.45, 2.24, 23.3, 'liso', GRISCL);

  // rooftop: water tank, skylights, stair box
  caja(11.0, 11.9, 5.1, 6.6, 2.8, 3.7, 'liso', 0x26272a);
  for (let i = 0; i < 3; i++) {
    const z = 7 + i * 5.5;
    caja(3, 5, 5.2, 5.5, z, z + 1.6, 'metal', 0x8f9396);
    techo(3.1, 4.9, z + 0.1, z + 1.5, 5.52, 'vidrio', 0x8fa5ae);
  }
  for (let i = 0; i < 2; i++) {
    const z = 8 + i * 6;
    caja(14.6, 16.8, 5.1, 5.45, z, z + 1.6, 'metal', 0x8f9396);
    techo(14.7, 16.7, z + 0.1, z + 1.5, 5.47, 'vidrio', 0x8fa5ae);
  }
  caja(8.6, 10.6, 5.2, 6.4, 15, 18, 'liso', GRISCL);
  caja(17.4, 18.5, 5.1, 5.8, 17, 18, 'metal', 0xb4b7b9);

  // ---------- LEFT: FAJATE / DELIE ----------
  caja(0, 7.86, 4.45, 6.1, -0.2, 0, 'liso', AZUL);
  caja(0, 7.88, 6.1, 6.17, -0.24, 0.32, 'metal', AZULOSC);
  caja(0, 7.88, 4.38, 4.45, -0.23, 0, 'metal', 0xb9c4ca);
  aviso('frente', 0.6, 2.7, 5.0, 5.9, -0.22, 'Fájate', { fondo: AZUL, tinta: 0xf4f8fa });
  aviso('frente', 1.0, 2.7, 4.65, 4.95, -0.22, 'Tu segunda piel', { fondo: AZUL, tinta: 0xf4f8fa });
  pano('frente', 3.52, 3.57, 4.7, 5.9, -0.22, 'liso', 0xe6eef1);
  aviso('frente', 4.4, 6.6, 5.0, 5.9, -0.22, 'Delié', { fondo: AZUL, tinta: 0xf4f8fa });
  aviso('frente', 5.4, 6.6, 4.65, 4.95, -0.22, 'by Fájate', { fondo: AZUL, tinta: 0xf4f8fa });

  // poster by the left corner
  caja(0.2, 1.55, 1.1, 2.75, -0.05, 0, 'liso', 0xc9cccb);
  aviso('frente', 0.28, 1.47, 2.1, 2.65, -0.06, 'PARA', { fondo: 0xd9dbd8, tinta: 0x55585a });
  pano('frente', 0.28, 1.47, 1.2, 2.05, -0.06, 'liso', 0xaeb4b2);

  // entrance door and curved dark awning
  ventana('frente', 2.35, 3.75, 0.05, 2.5, 0, { vidrio: 0x39434a, marco: 0x55595e, nx: 2 });
  {
    const n = 5, x0 = 1.65, x1 = 3.9, R = 0.85, H = 0.5, yb = 2.55;
    for (let i = 0; i < n; i++) {
      const a = i / n * Math.PI / 2, b = (i + 1) / n * Math.PI / 2;
      const za = -R * Math.cos(a), zb = -R * Math.cos(b);
      const ya = yb + H * Math.sin(a), yc = yb + H * Math.sin(b);
      cuad([x0, ya, za], [x1, ya, za], [x1, yc, zb], [x0, yc, zb], 'liso', 0x4a4c52);
      for (const x of [x0, x1])
        cuad([x, yb, za], [x, ya, za], [x, yc, zb], [x, yb, zb], 'liso', 0x3c3e44);
    }
    caja(x0, x1, yb - 0.06, yb, -R, 0, 'metal', 0x3c3e44);
  }

  // LUCE banner, with reclining model
  caja(4.1, 7.8, 2.7, 4.15, -0.08, 0, 'liso', 0xc9b7a5);
  aviso('frente', 4.15, 5.35, 3.35, 4.05, -0.09, 'LUCE', { fondo: 0xb9c6c8, tinta: 0xf7f7f5 });
  aviso('frente', 4.15, 5.35, 2.8, 3.3, -0.09, 'sin límites', { fondo: 0xb9c6c8, tinta: 0x3a8da5 });
  const hz = -0.1;
  cuad([5.4, 2.8, hz], [5.85, 2.8, hz], [5.95, 3.95, hz], [5.6, 3.95, hz], 'liso', 0x6b4632);
  cuad([5.65, 2.85, hz - 0.01], [6.3, 2.85, hz - 0.01], [6.15, 3.6, hz - 0.01], [5.75, 3.7, hz - 0.01], 'liso', 0xcf9a7c);
  cuad([6.2, 2.85, hz - 0.01], [7.0, 2.85, hz - 0.01], [6.75, 3.2, hz - 0.01], [6.2, 3.4, hz - 0.01], 'liso', 0xc98f70);
  cuad([5.75, 3.05, hz - 0.02], [6.35, 2.95, hz - 0.02], [6.3, 3.3, hz - 0.02], [5.8, 3.4, hz - 0.02], 'liso', 0xe9ddd4);
  aviso('frente', 6.95, 7.7, 3.3, 4.0, -0.09, 'MARCA LÍDER', { fondo: 0x4b9db4, tinta: 0xffffff });
  aviso('frente', 7.0, 7.7, 2.8, 3.05, -0.09, 'fajate.com', { fondo: 0xc9b7a5, tinta: 0x333333 });

  // OUTLET band and lower glazing
  caja(4.1, 7.8, 1.65, 2.55, -0.06, 0, 'liso', 0x3b93ae);
  aviso('frente', 4.2, 5.9, 1.75, 2.45, -0.07, 'FÁJATE', { fondo: 0x3b93ae, tinta: 0xf4f8fa });
  aviso('frente', 5.95, 7.7, 1.75, 2.45, -0.07, 'OUTLET', { fondo: 0x3b93ae, tinta: 0xf4f8fa });
  ventana('frente', 4.15, 7.75, 0.4, 1.6, 0, { vidrio: 0x7a929c, marco: 0xaab0b4, nx: 4 });
  caja(3.95, 7.88, 0, 0.3, -0.04, 0, 'concreto', 0x8f9194);

  // ---------- CENTRE: NEUROSALUD ----------
  caja(7.9, 11.4, 0, 0.5, 0, 2.2, 'concreto', 0x9b8f88);
  caja(11.4, 11.7, 0, 4.0, 0, 2.2, 'liso', BLANCO);
  // splayed white wall on the left of the recess
  cuad([7.92, 0.5, 0], [9.25, 0.5, 2.18], [9.25, 4.0, 2.18], [7.92, 4.0, 0], 'liso', 0xcfd0d5);
  ventana('frente', 9.35, 11.3, 0.52, 3.0, 2.2, { vidrio: 0x3c4950, marco: MARCO, nx: 2 });
  ventana('frente', 9.35, 11.3, 3.05, 3.9, 2.2, { vidrio: 0x56666e, marco: MARCO, nx: 2 });
  aviso('frente', 9.4, 10.3, 4.12, 4.35, -0.02, '106-23', { fondo: 0xdcdcde, tinta: 0x333333 });
  caja(8.0, 8.2, 3.95, 4.2, -0.1, 0, 'metal', 0x4a3c30);
  // sloped access and hand rails
  inclinado(7.95, 10.0, 0, -1.4, 0.5, 0, 'concreto', 0xa3a5a8);
  cuad([10.0, 0, -1.4], [10.0, 0.5, 0], [10.0, 0, 0], [10.0, 0, 0], 'concreto', 0x8f8f90);
  cuad([7.95, 0, -1.4], [7.95, 0.5, 0], [7.95, 0, 0], [7.95, 0, 0], 'concreto', 0x8f8f90);
  baranda('der', 0.03, 2.1, 0.5, 9.95, { alto: 0.95, color: NEGRO, cada: 0.4 });
  // low green wall
  caja(10.1, 11.7, 0, 1.25, -0.2, 0, 'liso', 0x8fb653);

  // relief sign panel
  caja(8.15, 11.45, 4.6, 6.15, -0.12, 0, 'liso', 0xc6c8cc);
  aviso('frente', 8.35, 11.3, 4.85, 5.38, -0.14, 'Neurosalud', { fondo: 0xc6c8cc, tinta: 0x1f7f86 });
  pano('frente', 8.4, 11.25, 4.72, 4.77, -0.14, 'liso', 0x8a9aa6);
  // sound-wave bars and head profile
  const barras = [[8.95, 5.95, 6.05], [9.12, 5.88, 6.12], [9.29, 5.8, 6.25], [9.46, 5.6, 6.4], [9.63, 5.75, 6.2], [9.8, 5.45, 6.5], [9.97, 5.6, 6.3]];
  for (const b of barras) caja(b[0], b[0] + 0.1, b[1], b[2], -0.2, 0, 'liso', 0x27406f);
  const cab = [[5.45, 10.2, 10.6], [5.65, 10.12, 10.72], [5.8, 10.1, 10.98], [6.0, 10.1, 10.95], [6.15, 10.1, 11.05], [6.4, 10.1, 10.92], [6.6, 10.15, 10.8], [6.75, 10.3, 10.6]];
  for (let i = 0; i < cab.length - 1; i++) {
    const a = cab[i], b = cab[i + 1];
    cuad([a[1], a[0], -0.2], [a[2], a[0], -0.2], [b[2], b[0], -0.2], [b[1], b[0], -0.2], 'liso', i < 3 ? 0x3568ad : 0x2c559a);
  }
  caja(10.25, 10.6, 5.6, 6.52, -0.19, 0, 'liso', 0x2c559a);

  // ---------- RIGHT: FORMA TU CUERPO ----------
  caja(11.7, 12.05, 0, 4.5, 0, 0.35, 'liso', VERDECL);
  caja(19.3, 19.9, 0, 4.5, 0, 0.35, 'liso', 0xe3e6df);
  caja(12.05, 19.3, 2.3, 2.7, 0, 0.35, 'liso', 0xa9c67a);
  caja(11.7, 19.9, 4.5, 5.9, 0, 0.35, 'liso', 0xdfe5d3);
  caja(11.7, 19.9, 5.9, 5.98, -0.2, 0.38, 'liso', 0xd3dcc2);

  // sign band: green stripes around the black panel
  const franjaI = [[11.75, 12.0, 0xb7d36c], [12.0, 12.3, 0x9cc647], [12.3, 12.58, VERDE], [12.58, 12.85, VERDEOSC]];
  const franjaD = [[18.85, 19.1, VERDEOSC], [19.1, 19.4, VERDE], [19.4, 19.63, 0x9cc647], [19.63, 19.85, 0xb7d36c]];
  for (const f of franjaI.concat(franjaD)) caja(f[0], f[1], 4.6, 5.85, -0.15, 0, 'liso', f[2]);
  caja(12.85, 18.85, 4.6, 5.9, -0.22, 0, 'liso', CARBON);
  aviso('frente', 13.2, 18.5, 4.72, 5.5, -0.24, 'Forma Tu Cuerpo', { fondo: CARBON, tinta: 0xf5f5f2 });

  // semicircular crest
  {
    const cx = 15.75, R = 1.28, yb = 5.9, ys = 6.0, H = 1.12, n = 14;
    for (let i = 0; i < n; i++) {
      const a = Math.PI * i / n, b = Math.PI * (i + 1) / n;
      const xa = cx - R * Math.cos(a), xb = cx - R * Math.cos(b);
      const ya = ys + H * Math.sin(a), yc = ys + H * Math.sin(b);
      cuad([xa, yb, -0.24], [xb, yb, -0.24], [xb, yc, -0.24], [xa, ya, -0.24], 'liso', CARBON);
      cuad([xa, yb, 0.05], [xb, yb, 0.05], [xb, yc, 0.05], [xa, ya, 0.05], 'liso', CARBON);
      cuad([xa, ya, -0.24], [xb, yc, -0.24], [xb, yc, 0.05], [xa, ya, 0.05], 'liso', 0x1f1e23);
    }
    // "fc" figure logo
    const W = 0xf2f2ee, z0 = -0.27, z1 = -0.24;
    caja(15.55, 15.63, 5.72, 6.62, z0, z1, 'liso', W);
    caja(15.72, 15.79, 5.72, 6.45, z0, z1, 'liso', W);
    caja(15.35, 16.05, 6.45, 6.52, z0, z1, 'liso', W);
    caja(15.58, 15.76, 6.65, 6.83, z0, z1, 'liso', W);
    let px = 0, py = 0;
    for (let i = 0; i <= 8; i++) {
      const t = Math.PI * (0.25 + 1.5 * i / 8);
      const c = Math.cos(t), s = Math.sin(t);
      if (i > 0) cuad(
        [16.17 + 0.25 * px, 6.05 + 0.29 * py, z0], [16.17 + 0.18 * px, 6.05 + 0.22 * py, z0],
        [16.17 + 0.18 * c, 6.05 + 0.22 * s, z0], [16.17 + 0.25 * c, 6.05 + 0.29 * s, z0], 'liso', W);
      px = c; py = s;
    }
  }

  // recessed upper glazing with green vinyl
  ventana('frente', 12.05, 19.3, 3.8, 4.5, 0.35, { vidrio: 0x5b5148, marco: MARCO, nx: 4 });
  ventana('frente', 12.05, 19.3, 2.7, 3.8, 0.35, { vidrio: VID, marco: MARCO, nx: 4 });
  aviso('frente', 13.2, 18.3, 2.78, 3.75, 0.27, 'Abierto', { fondo: 0x9dbb6a, tinta: 0xe4eed2 });
  aviso('frente', 12.12, 13.2, 2.78, 3.75, 0.27, 'fc', { fondo: 0x9dbb6a, tinta: 0xd4e3b8 });
  // opening hours board
  caja(18.4, 19.65, 2.75, 4.42, -0.06, 0.34, 'liso', 0x4a3a30);
  aviso('frente', 18.45, 19.6, 3.8, 4.36, -0.07, 'HORARIO DE ATENCIÓN', { fondo: 0x4a3a30, tinta: 0xf2efe8 });
  aviso('frente', 18.45, 19.6, 3.32, 3.72, -0.07, '8:00 am - 6:00 pm', { fondo: 0x2a2320, tinta: 0xf2efe8 });
  aviso('frente', 18.45, 19.6, 2.82, 3.22, -0.07, '8:00 am - 3:00 pm', { fondo: 0x2a2320, tinta: 0xf2efe8 });

  // black ground-floor doors
  pano('frente', 12.05, 19.3, 0, 2.3, 0.33, 'metal', NEGRO);
  caja(14.95, 15.1, 0, 2.3, 0.2, 0.34, 'metal', 0x111113);
  rejilla(15.15, 19.25, 0.08, 2.25, 8, 5, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, 0.31, 'metal', 0x29292d);
  }, { margenX: 0.04, margenY: 0.04 });
  rejilla(12.1, 14.9, 0.08, 2.25, 3, 1, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, 0.31, 'metal', 0x252529);
  }, { margenX: 0.04, margenY: 0.02 });
  pano('frente', 13.85, 14.35, 1.25, 2.1, 0.29, 'liso', 0xc9ccd0);
  pano('frente', 14.42, 14.88, 1.25, 2.1, 0.29, 'liso', 0xb9bdc3);
  caja(15.45, 15.7, 2.36, 2.6, -0.04, 0, 'liso', 0xd8c23c);

  // ---------- FRONT RAILINGS ----------
  const zf = -1.2;
  // black grille in front of the centre and right premises
  caja(10.1, 19.88, 2.42, 2.52, zf - 0.05, zf + 0.05, 'metal', NEGRO);
  for (const x of [10.1, 12.5, 15.0, 19.78]) caja(x, x + 0.1, 0, 2.5, zf - 0.05, zf + 0.05, 'metal', NEGRO);
  for (let i = 1; i < 17; i++) {
    const x = 10.15 + i * 4.9 / 17;
    caja(x - 0.015, x + 0.015, 0.1, 2.42, zf - 0.015, zf + 0.015, 'metal', NEGRO);
  }
  for (const y of [0.1, 0.55, 1.0, 1.45, 1.9])
    caja(10.15, 15.05, y, y + 0.04, zf - 0.02, zf + 0.02, 'metal', NEGRO);
  // returns to the facade
  for (const x of [10.1, 19.78]) {
    for (const y of [0.1, 1.2, 2.42]) caja(x + 0.02, x + 0.08, y, y + 0.06, zf, 0.02, 'metal', NEGRO);
    for (let i = 1; i < 5; i++) {
      const z = zf + i * 0.24;
      caja(x + 0.035, x + 0.065, 0, 2.42, z - 0.015, z + 0.015, 'metal', NEGRO);
    }
  }
  // grey railing in front of the left shop
  for (const t of [[0.02, 2.1], [4.2, 7.7]]) {
    for (const y of [0.12, 1.6]) caja(t[0], t[1], y, y + 0.05, zf - 0.025, zf + 0.025, 'metal', REJA);
    const n = Math.round((t[1] - t[0]) / 0.16);
    for (let i = 0; i <= n; i++) {
      const x = t[0] + 0.02 + (t[1] - t[0] - 0.04) * i / n;
      caja(x - 0.018, x + 0.018, 0, 1.75, zf - 0.018, zf + 0.018, 'metal', REJA);
    }
    for (const x of [t[0], t[1] - 0.06]) {
      caja(x, x + 0.06, 0, 1.85, zf - 0.03, zf + 0.03, 'metal', REJA);
      for (const y of [0.12, 1.6]) caja(x, x + 0.05, y, y + 0.05, zf, 0.02, 'metal', REJA);
    }
  }

  // ---------- SIDES AND BACK (inferred) ----------
  pano('izq', 0.02, 28.58, 0, 0.5, -0.0, 'concreto', 0xa9aaac);
  pano('der', 0.4, 23.45, 0, 0.5, 19.9, 'concreto', 0xa9aaac);
  rejilla(0.6, 9.6, 1.0, 4.8, 4, 2, (a0, a1, y0, y1, i, j) => {
    if (i === 1 && j === 0) return;
    ventana('fondo', a0, a1, y0, y1, 28.6, { vidrio: VID, marco: MARCO, nx: 2 });
  }, { margenX: 0.45, margenY: 0.35 });
  caja(3.3, 4.4, 0, 2.2, 28.6, 28.66, 'metal', 0x6c7074);
  rejilla(10.8, 19.4, 1.0, 4.8, 4, 2, (a0, a1, y0, y1, i, j) => {
    if (i === 2 && j === 0) return;
    ventana('fondo', a0, a1, y0, y1, 23.5, { vidrio: VID, marco: MARCO, nx: 2 });
  }, { margenX: 0.4, margenY: 0.35 });
  caja(15.6, 16.7, 0, 2.2, 23.42, 23.5, 'metal', 0x6c7074);
}
