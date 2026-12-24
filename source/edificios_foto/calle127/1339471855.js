export const medidas = { ancho: 37.9, fondo: 24, alto: 32.6 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const L = 0xa9623f, L2 = 0x8f4f33, OSC = 0x3a2f2b, MAR = 0x2a2523, GRIS = 0x8b8780, ACERO = 0x4a4e50;
  const R = 29.0, T = 29.7, N = 10, H = 2.8;
  const vidrios = [0x6c7a82, 0x8d999e, 0x465057, 0xa3adaf, 0x59666d];
  const vid = (i, j) => vidrios[(i * 3 + j * 7 + ((i * j) % 4)) % 5];
  const sill = j => 1.55 + j * H;
  const alto = 1.65;

  // ---------- MASSING ----------
  const vol = (x0, x1, z0, z1) => {
    caja(x0, x1, 0, R, z0, z1, 'ladrillo', L);
    techo(x0, x1, z0, z1, R + 0.02, 'concreto', GRIS);
  };
  // left tower, with its chamfered street corner
  vol(1.7, 16, 0, 1.7);
  vol(0.1, 16, 1.7, 14);
  vol(0.7, 15, 14, 23.9);
  cuad([0.1, 0, 1.7], [1.7, 0, 0], [1.7, T, 0], [0.1, T, 1.7], 'ladrillo', L2);
  cuad([0.1, R + 0.02, 1.7], [1.7, R + 0.02, 0], [1.7, R + 0.02, 1.7], [0.9, R + 0.02, 1.7], 'concreto', GRIS);
  // stepped centre and deep recess
  vol(16, 17.7, 2.6, 14);
  vol(17.7, 20.2, 5.2, 14);
  vol(20.2, 21.9, 2.6, 14);
  vol(15, 22.9, 14, 21);
  // right tower
  vol(21.9, 37.8, 0, 14);
  vol(22.9, 37.2, 14, 23.9);

  // ---------- PARAPETS ----------
  const e = 0.25;
  const par = (x0, x1, z0, z1) => caja(x0, x1, R, T, z0, z1, 'ladrillo', L);
  par(1.7, 16, 0, e);
  par(16 - e, 16, e, 2.6);
  par(16 - e, 17.7, 2.6, 2.6 + e);
  par(17.7 - e, 17.7, 2.6 + e, 5.2);
  par(17.7 - e, 20.2 + e, 5.2, 5.2 + e);
  par(20.2, 20.2 + e, 2.6 + e, 5.2);
  par(20.2, 21.9 + e, 2.6, 2.6 + e);
  par(21.9, 21.9 + e, e, 2.6);
  par(21.9, 37.8, 0, e);
  par(0.1, 0.1 + e, 1.7, 14);
  par(0.1, 0.7 + e, 14 - e, 14);
  par(0.7, 0.7 + e, 14, 23.9);
  par(37.8 - e, 37.8, e, 14);
  par(37.2 - e, 37.8, 14 - e, 14);
  par(37.2 - e, 37.2, 14, 23.9);
  par(0.7 + e, 15, 23.9 - e, 23.9);
  par(22.9, 37.2 - e, 23.9 - e, 23.9);
  par(15 - e, 15, 21, 23.9 - e);
  par(22.9, 22.9 + e, 21, 23.9 - e);
  par(15, 22.9, 21 - e, 21);

  // ---------- MAIN FACADE WINDOWS ----------
  // [x0, x1, side of the narrow opening light]
  const frente = [
    [2.9, 5.05, 1], [6.0, 8.15, -1], [10.0, 12.85, -1],
    [26.2, 29.05, 1], [31.2, 33.35, 1], [34.3, 36.45, -1]
  ];
  for (let j = 0; j < N; j++) {
    const y0 = sill(j), y1 = y0 + alto;
    frente.forEach((c, i) => {
      ventana('frente', c[0], c[1], y0, y1, 0, { vidrio: vid(i, j), marco: MAR });
      const m = c[2] > 0 ? c[1] - 0.5 : c[0] + 0.5;
      caja(m - 0.04, m + 0.04, y0, y1, -0.06, 0, 'metal', MAR);
      pano('frente', c[0] - 0.1, c[1] + 0.1, y1, y1 + 0.24, -0.015, 'ladrillo', L2);
    });

    // corner windows wrapping the two steps of each tower
    const a = vid(7, j), b = vid(8, j + 1), d = 0x343638;
    ventana('frente', 14.85, 16, y0, y1, 0, { vidrio: a, marco: MAR });
    ventana('der', 0, 2.15, y0, y1, 16, { vidrio: d, marco: MAR });
    ventana('frente', 16.55, 17.7, y0, y1, 2.6, { vidrio: b, marco: MAR });
    ventana('der', 2.6, 4.75, y0, y1, 17.7, { vidrio: d, marco: MAR });
    ventana('frente', 21.9, 23.05, y0, y1, 0, { vidrio: b, marco: MAR });
    ventana('izq', 0, 2.15, y0, y1, 21.9, { vidrio: a, marco: MAR });
    ventana('frente', 20.2, 21.35, y0, y1, 2.6, { vidrio: a, marco: MAR });
    ventana('izq', 2.6, 4.75, y0, y1, 20.2, { vidrio: d, marco: MAR });
  }

  // central recess: dark spandrels with a continuous strip of windows
  pano('frente', 17.7, 20.2, 0, 28.5, 5.17, 'liso', OSC);
  for (let j = 0; j < N; j++) {
    const y0 = sill(j) + 0.3;
    ventana('frente', 17.85, 20.05, y0, y0 + 1.3, 5.16, { vidrio: vid(4, j), marco: MAR });
    caja(18.91, 18.99, y0, y0 + 1.3, 5.08, 5.17, 'metal', MAR);
  }

  // ---------- SIDES ----------
  const lados = [[3.2, 5.3], [6.6, 8.7], [10.3, 12.4], [15.2, 17.2], [19.4, 21.4]];
  for (let j = 0; j < N; j++) {
    const y0 = sill(j), y1 = y0 + alto;
    lados.forEach((c, i) => {
      const atras = i > 2;
      ventana('izq', c[0], c[1], y0, y1, atras ? 0.7 : 0.1, { vidrio: vid(i + 1, j + 2), marco: MAR });
      ventana('der', c[0], c[1], y0, y1, atras ? 37.2 : 37.8, { vidrio: vid(i + 3, j + 1), marco: MAR });
    });
  }

  // ---------- BACK ----------
  const fondo = [[2.2, 4.35], [5.6, 7.75], [10.0, 12.85], [25.05, 27.9], [30.15, 32.3], [33.55, 35.7]];
  for (let j = 0; j < N; j++) {
    const y0 = sill(j), y1 = y0 + alto;
    fondo.forEach((c, i) => ventana('fondo', c[0], c[1], y0, y1, 23.9, { vidrio: vid(i + 2, j), marco: MAR }));
    if (j > 0) {
      ventana('fondo', 16, 18.1, y0, y1, 21, { vidrio: vid(5, j), marco: MAR });
      ventana('fondo', 19.8, 21.9, y0, y1, 21, { vidrio: vid(6, j), marco: MAR });
    }
  }
  // entrance in the rear court
  ventana('fondo', 17.2, 20.7, 0.05, 2.6, 21, { vidrio: 0x465057, marco: MAR, nx: 4 });
  caja(16.6, 21.3, 2.8, 3.05, 21, 23, 'concreto', GRIS);

  // ---------- ROOF: LEFT TOWER, GLAZED CROWN ----------
  const gx0 = 2.0, gx1 = 15.7, gy = 31.2, gz = 2.3;
  inclinado(gx0, gx1, T, 0.15, gy, gz, 'vidrio', 0x4d585e);
  caja(gx0, gx1, R, gy, gz, 9, 'vidrio', 0x4d585e);
  techo(gx0, gx1, gz, 9, gy + 0.02, 'metal', 0x5a5754);
  cuad([gx0, T, 0.15], [gx0, T, gz], [gx0, gy, gz], [gx0, (T + gy) / 2, (0.15 + gz) / 2], 'vidrio', 0x4d585e);
  cuad([gx1, T, 0.15], [gx1, T, gz], [gx1, gy, gz], [gx1, (T + gy) / 2, (0.15 + gz) / 2], 'vidrio', 0x4d585e);
  for (let i = 0; i <= 12; i++) {
    const x = gx0 + (gx1 - gx0 - 0.09) * i / 12;
    inclinado(x, x + 0.09, T + 0.03, 0.13, gy + 0.03, gz - 0.02, 'metal', MAR);
  }
  caja(gx0, gx1, gy - 0.05, gy + 0.1, gz - 0.06, gz + 0.06, 'metal', MAR);
  caja(gx0, gx1, T, T + 0.08, 0.08, 0.2, 'metal', MAR);
  for (let i = 0; i <= 5; i++) {
    const z = gz + (9 - gz - 0.08) * i / 5;
    caja(gx0 - 0.04, gx0 + 0.04, R, gy, z, z + 0.08, 'metal', MAR);
    caja(gx1 - 0.04, gx1 + 0.04, R, gy, z, z + 0.08, 'metal', MAR);
  }
  baranda('izq', 1.8, 13.8, T, 0.22, { alto: 0.7, color: MAR, vidrio: 0x5b676d });

  // ---------- ROOF: RIGHT TOWER, STEEL PERGOLA ----------
  const px0 = 22.6, px1 = 37.7;
  for (let i = 0; i <= 6; i++) {
    const x = px0 + (px1 - px0 - 0.12) * i / 6;
    caja(x, x + 0.12, R, 30.95, 0.08, 0.2, 'metal', ACERO);
    caja(x, x + 0.12, R, 30.95, 3.2, 3.32, 'metal', ACERO);
  }
  caja(px0, px1, 30.85, 31.0, 0.06, 0.22, 'metal', ACERO);
  caja(px0, px1, 30.85, 31.0, 3.18, 3.34, 'metal', ACERO);
  for (let i = 0; i <= 20; i++) {
    const x = px0 + (px1 - px0 - 0.08) * i / 20;
    caja(x, x + 0.08, 31.0, 31.13, -0.45, 3.9, 'metal', ACERO);
  }
  baranda('frente', px0, px1, T, 0.14, { alto: 0.6, color: ACERO, vidrio: 0x7c8a90 });
  // set-back penthouse behind the pergola
  caja(23, 36.8, R, 31.3, 3.9, 11, 'ladrillo', L);
  techo(23, 36.8, 3.9, 11, 31.32, 'concreto', GRIS);
  rejilla(23.4, 36.4, 29.2, 30.8, 5, 1, (a0, a1, y0, y1, i) => {
    ventana('frente', a0, a1, y0, y1, 3.9, { vidrio: vid(i, 2), marco: MAR });
  }, { margenX: 0.2, margenY: 0 });

  // ---------- LIFT CORE AND CHIMNEYS ----------
  caja(16.8, 21.1, R, 31.7, 9, 14.5, 'ladrillo', L2);
  techo(16.8, 21.1, 9, 14.5, 31.72, 'concreto', GRIS);
  const chimenea = (x, z) => {
    caja(x, x + 0.9, R, 32.3, z, z + 0.9, 'ladrillo', L2);
    caja(x - 0.08, x + 0.98, 32.3, 32.45, z - 0.08, z + 0.98, 'concreto', GRIS);
  };
  chimenea(13.8, 9.2);
  chimenea(24, 11.2);
}
