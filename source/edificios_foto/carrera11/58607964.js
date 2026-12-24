export const medidas = { ancho: 32.7, fondo: 35.8, alto: 25.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb0694a, LAD2 = 0xa66144, OSC = 0x3a2f2a, VID = 0x4b575b, MAR = 0x2a2725, GRIS = 0x8d8a84;
  const HB = 24.1, H = 24.7;           // roof slab / parapet top
  const S0 = 4.4, PASO = 2.9, HV = 1.45, N = 7; // window strips of floors 2 to 8
  const R = 0.25;                      // recess of the window strips
  const W = z => 0.10625 * z + 0.1;    // oblique left wall

  // Vertical prism with a 4-point plan [x, z]
  const prisma = (p, y0, y1, mat, col) => {
    for (let i = 0; i < 4; i++) {
      const a = p[i], b = p[(i + 1) % 4];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
    }
    cuad([p[0][0], y1, p[0][1]], [p[1][0], y1, p[1][1]], [p[2][0], y1, p[2][1]], [p[3][0], y1, p[3][1]], mat, col);
    cuad([p[0][0], y0, p[0][1]], [p[1][0], y0, p[1][1]], [p[2][0], y0, p[2][1]], [p[3][0], y0, p[3][1]], mat, col);
  };
  // Rectangle on the oblique left wall, d = offset from the wall towards the inside
  const pIzq = (z0, z1, y0, y1, d, mat, col) =>
    cuad([W(z0) + d, y0, z0], [W(z1) + d, y0, z1], [W(z1) + d, y1, z1], [W(z0) + d, y1, z0], mat, col);
  const vIzq = (z0, z1, y0, y1, d, n, vid) => {
    pIzq(z0, z1, y0, y1, d - 0.03, 'vidrio', vid);
    const g = 0.07, f = d - 0.07;
    pIzq(z0, z1, y0, y0 + g, f, 'metal', MAR);
    pIzq(z0, z1, y1 - g, y1, f, 'metal', MAR);
    for (let i = 0; i <= n; i++) {
      const c = z0 + (z1 - z0 - g) * i / n;
      pIzq(c, c + g, y0, y1, f, 'metal', MAR);
    }
  };

  // ---------- GROUND FLOOR ----------
  prisma([[W(0), 0], [15.2, 0], [15.2, 9], [W(9), 9]], 0, S0, 'ladrillo', LAD);
  caja(19.6, 32.3, 0, S0, 0, 15, 'ladrillo', LAD);
  caja(15.2, 19.6, 3.0, S0, 0, 2.6, 'ladrillo', LAD);
  caja(15.2, 19.6, 0, 3.0, 1.2, 2.6, 'liso', OSC);

  // ---------- MASSING ----------
  prisma([[W(R) + R, R], [13.9, R], [13.9, 9], [W(9) + R, 9]], S0, 23.25, 'liso', OSC);
  caja(22.8, 32.3 - R, S0, 23.25, R, 15, 'liso', OSC);
  caja(13.9, 22.8, S0, 5.85, R, 2.6, 'liso', OSC);
  caja(13.9, 22.8, 5.85, 7.3, 0, 2.6, 'ladrillo', LAD);
  caja(13.9, 15, 7.3, HB, 0, 9, 'ladrillo', LAD);
  caja(21.3, 22.8, 7.3, HB, 0, 15, 'ladrillo', LAD);
  caja(15, 21.3, 0, 22.3, 2.6, 31.9, 'ladrillo', LAD);
  prisma([[W(9), 9], [15, 9], [15, 31.9], [W(31.9), 31.9]], 0, HB, 'ladrillo', LAD);
  caja(21.3, 32.3, 0, HB, 15, 20, 'ladrillo', LAD);
  caja(21.3, 32.6, 0, 23.3, 20, 29.2, 'ladrillo', LAD2);
  caja(30, 32.6, 0, 23.3, 29.2, 35.6, 'ladrillo', LAD2);
  caja(21.55, 23.4, 0, 23.3, 29.2, 35.5, 'ladrillo', LAD2);

  // Projecting brick bands and recessed window strips
  for (let k = 0; k < N; k++) {
    const s = S0 + PASO * k, t = s + HV;
    const b1 = k === N - 1 ? HB : s + PASO;
    prisma([[W(0), 0], [13.9, 0], [13.9, 9], [W(9), 9]], t, b1, 'ladrillo', LAD);
    caja(22.8, 32.3, t, b1, 0, 15, 'ladrillo', LAD);

    ventana('frente', W(R) + R, 13.9, s, t, R, { vidrio: VID, marco: MAR, nx: 13, ny: 1 });
    ventana('frente', 22.8, 32.3 - R, s, t, R, { vidrio: VID, marco: MAR, nx: 9, ny: 1 });
    if (k === 0) ventana('frente', 13.9, 22.8, s, t, R, { vidrio: VID, marco: MAR, nx: 8, ny: 1 });

    // Left side
    vIzq(R, 9, s, t, R, 7, VID);
    vIzq(12.3, 16.5, s, t, 0, 3, VID);
    vIzq(19.3, 21.3, s, t, 0, 2, VID);
    vIzq(24.5, 30.2, s, t, 0, 5, VID);

    // Right side
    ventana('der', R, 15, s, t, 32.3 - R, { vidrio: 0x3c474c, marco: MAR, nx: 14, ny: 1 });
    ventana('der', 16.6, 18.6, s, t, 32.3, { vidrio: VID, marco: MAR, nx: 2, ny: 1 });
    const zs = [[21.5, 24], [25.5, 28], [30.5, 34]];
    for (const q of zs) ventana('der', q[0], q[1], s, t, 32.6, { vidrio: VID, marco: MAR, nx: 3, ny: 1 });

    // Back
    ventana('fondo', 4.8, 8.8, s, t, 31.9, { vidrio: VID, marco: MAR, nx: 4, ny: 1 });
    ventana('fondo', 10.2, 14.2, s, t, 31.9, { vidrio: VID, marco: MAR, nx: 4, ny: 1 });
    if (k < N - 1) ventana('fondo', 16, 20, s, t, 31.9, { vidrio: VID, marco: MAR, nx: 4, ny: 1 });
    ventana('fondo', 24.4, 29, s, t, 29.2, { vidrio: VID, marco: MAR, nx: 4, ny: 1 });
    ventana('fondo', 30.5, 32.1, s, t, 35.6, { vidrio: VID, marco: MAR, nx: 2, ny: 1 });
  }

  // ---------- CENTRAL CURTAIN WALL, deep in the recess ----------
  const filas = 12, yb = 7.3, yt = 21.2, dh = (yt - yb) / filas;
  for (let j = 0; j < filas; j++) {
    ventana('frente', 15.05, 21.25, yb + j * dh, yb + (j + 1) * dh, 2.6,
      { vidrio: j % 2 ? 0x8f8a66 : 0x4d5148, marco: MAR, grosor: 0.05, nx: 5, ny: 1 });
  }
  ventana('frente', 15.05, 21.25, yt, 21.65, 2.6, { vidrio: 0xc9d3d6, marco: 0xb9bcbc, grosor: 0.05, nx: 5, ny: 1 });

  // ---------- LEFT SHOP ----------
  caja(0.15, 12.2, 2.65, 3.1, -0.15, 0, 'liso', 0xc3242b);
  aviso('frente', 3.2, 4.4, 2.68, 3.07, -0.17, 'OXXO', { fondo: 0xf0e2c0, tinta: 0xc3242b });
  ventana('frente', 0.8, 3.0, 0.3, 2.65, 0, { vidrio: 0x5c7480, marco: 0x8c2a28, nx: 2, ny: 1 });
  ventana('frente', 3.0, 4.6, 0, 2.65, 0, { vidrio: 0x23282b, marco: MAR, nx: 2, ny: 1 });
  caja(4.65, 6.45, 0.45, 2.6, -0.06, 0, 'liso', 0xe9dcc0);
  for (let i = 0; i < 3; i++) {
    const y = 1.85 - i * 0.6;
    pano('frente', 5.25, 6.25, y, y + 0.35, -0.075, 'liso', i === 1 ? 0xc9502f : 0xb03a33);
    pano('frente', 4.85, 5.0, y, y + 0.35, -0.075, 'liso', 0x3a2a24);
  }
  ventana('frente', 10.2, 12.2, 0.4, 2.65, 0, { vidrio: 0x55646a, marco: MAR, nx: 2, ny: 1 });
  aviso('frente', 12.6, 14.8, 2.35, 2.85, -0.02, 'Edificio', { fondo: LAD, tinta: 0x2b2220 });
  aviso('frente', 12.6, 14.8, 1.8, 2.35, -0.02, 'Monserrat', { fondo: LAD, tinta: 0x2b2220 });

  // ---------- MAIN ENTRANCE ----------
  ventana('frente', 15.25, 19.55, 0, 2.95, 1.2, { vidrio: 0x343c3e, marco: MAR, nx: 5, ny: 1 });

  // ---------- RIGHT SHOP ----------
  caja(22.1, 30.5, 2.6, 3.15, -0.12, 0, 'liso', 0x3d2a6b);
  aviso('frente', 22.2, 30.4, 2.63, 3.12, -0.14, 'ESPINOSA GÓMEZ', { fondo: 0x3d2a6b, tinta: 0xf0edf5 });
  ventana('frente', 22.2, 27.4, 0.4, 2.6, 0, { vidrio: 0xb4c0c4, marco: 0x55585a, nx: 5, ny: 1 });
  ventana('frente', 27.4, 29.5, 0.1, 2.6, 0, { vidrio: 0x46545a, marco: 0x55585a, nx: 2, ny: 1 });
  caja(29.5, 30.5, 0.2, 2.6, -0.08, 0, 'liso', 0x3d2a6b);
  pano('frente', 29.75, 30.25, 1.55, 2.05, -0.095, 'liso', 0xe08a3c);
  pano('frente', 29.7, 30.3, 0.7, 1.2, -0.095, 'liso', 0xd9d4e6);

  // ---------- LEFT SIDE, GROUND FLOOR ----------
  vIzq(1.2, 8.8, 0.5, 3.1, 0, 6, 0x39454a);
  vIzq(12.3, 16.5, 0, 2.6, 0, 3, 0x2f393e);
  pIzq(12.2, 16.6, 2.6, 3.2, -0.06, 'liso', 0x1f2c55);
  vIzq(19.3, 21.3, 1, 2.8, 0, 2, VID);
  vIzq(24.5, 30.2, 0.6, 2.8, 0, 5, VID);

  // Phone banner behind the fifth-floor windows
  aviso('frente', 1.4, 5.2, S0 + PASO * 3 + 0.1, S0 + PASO * 3 + HV - 0.1, R - 0.09, '322 533 31 37', { fondo: 0xcdb93f, tinta: 0x1d1c18 });

  // ---------- ROOF AND PARAPETS ----------
  const g = 0.25;
  cuad([W(0), HB + 0.02, 0.1], [14.9, HB + 0.02, 0.1], [14.9, HB + 0.02, 31.8], [W(31.8), HB + 0.02, 31.8], 'concreto', GRIS);
  techo(21.4, 32.2, 0.1, 19.9, HB + 0.02, 'concreto', GRIS);
  techo(15, 21.3, 2.7, 31.8, 22.32, 'concreto', GRIS);
  techo(21.4, 32.5, 20.1, 29.1, 23.32, 'concreto', GRIS);
  // left wing
  caja(W(0), 15, HB, H, 0, g, 'ladrillo', LAD);
  prisma([[W(0), 0], [W(0) + g, 0], [W(31.9) + g, 31.9], [W(31.9), 31.9]], HB, H, 'ladrillo', LAD);
  caja(15 - g, 15, HB, H, g, 31.9, 'ladrillo', LAD);
  caja(W(31.9), 15 - g, HB, H, 31.9 - g, 31.9, 'ladrillo', LAD);
  // right wing
  caja(21.3, 32.3, HB, H, 0, g, 'ladrillo', LAD);
  caja(21.3, 21.3 + g, HB, H, g, 20, 'ladrillo', LAD);
  caja(32.3 - g, 32.3, HB, H, g, 20, 'ladrillo', LAD);
  caja(21.3 + g, 32.3 - g, HB, H, 20 - g, 20, 'ladrillo', LAD);
  // centre and rear
  caja(15, 21.3, 22.3, 22.7, 2.6, 2.6 + g, 'ladrillo', LAD);
  caja(15, 21.3, 22.3, 22.9, 31.9 - g, 31.9, 'ladrillo', LAD);
  caja(32.6 - g, 32.6, 23.3, 23.8, 20, 35.6, 'ladrillo', LAD2);
  caja(23.4, 30, 23.3, 23.8, 29.2 - g, 29.2, 'ladrillo', LAD2);
  // small square vent high on the left wing
  pano('frente', 11.8, 12.3, 23.75, 24.2, -0.02, 'liso', 0x2d2421);
  // lift and stair penthouse
  caja(16, 20.6, 22.3, 25.6, 12, 18, 'ladrillo', LAD2);
  caja(15.9, 20.7, 25.55, 25.7, 11.9, 18.1, 'concreto', GRIS);
  ventana('frente', 17.2, 19.4, 23.6, 24.8, 12, { vidrio: VID, marco: MAR, nx: 3, ny: 1 });
}
