export const medidas = { ancho: 14.0, fondo: 35.0, alto: 18.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x86705d, LADOSC = 0x6d5a4b, LADLAT = 0xa39280, LADROJO = 0x8a5640;
  const NEGRO = 0x222428, VID = 0x8299a8, VIDOSC = 0x2c3338, GRIS = 0x8d8f8e, MADERA = 0x9a6238;
  const W = 13.5;      // right edge of the main body
  const F = 4.0;       // brick facade plane (terrace and pergola in front)
  const R = 4.35;      // recessed glazing plane
  const B = 22;        // back of the main body
  const TOP = 16.6;

  // ---------- MAIN VOLUME ----------
  caja(0, W, 0, TOP, R, B, 'ladrillo', LADLAT);

  // front brick skin: piers and spandrels, leaving the ribbon windows recessed
  const wx0 = 1.2, wx1 = 12.1;
  const filas = [[4.9, 6.45], [7.9, 9.45], [10.9, 12.45], [13.9, 15.45]];
  caja(0, wx0, 3.9, TOP, F, R, 'ladrillo', LAD);
  caja(wx1, W, 3.9, TOP, F, R, 'ladrillo', LAD);
  let yb = 3.9;
  for (let i = 0; i < filas.length; i++) {
    caja(wx0, wx1, yb, filas[i][0], F, R, 'ladrillo', LAD);
    yb = filas[i][1];
  }
  caja(wx0, wx1, yb, TOP, F, R, 'ladrillo', LAD);

  // ribbon windows: two halves of casement + 2 large panes + casement
  const mitad = 5.3, medio = 0.3;
  const partes = [0.6, 2.05, 2.05, 0.6];
  for (let i = 0; i < filas.length; i++) {
    const y0 = filas[i][0], y1 = filas[i][1];
    for (let h = 0; h < 2; h++) {
      let x = wx0 + h * (mitad + medio);
      for (let k = 0; k < 4; k++) {
        const hoja = k === 0 || k === 3;
        ventana('frente', x, x + partes[k], y0, y1, R, {
          vidrio: hoja ? 0x55646e : VID, marco: NEGRO,
          grosor: hoja ? 0.09 : 0.05, saliente: hoja ? 0.12 : 0.06
        });
        x += partes[k];
      }
    }
    caja(wx0 + mitad, wx0 + mitad + medio, y0, y1, F + 0.12, R, 'metal', NEGRO);
    // soldier courses at sill and lintel
    pano('frente', wx0, wx1, y0 - 0.2, y0, F - 0.012, 'ladrillo', LADOSC);
    pano('frente', wx0, wx1, y1, y1 + 0.2, F - 0.012, 'ladrillo', LADOSC);
  }

  // ---------- ROOF: glazed front slope, ridge, long fall to the back ----------
  const zr = 7.0, yr = 18.05, yf = TOP + 0.2, ye = TOP + 0.25;
  caja(0, W, TOP, yf, F, R, 'metal', 0x4a4a4a);
  caja(0, W, TOP, TOP + 0.1, F - 0.15, F, 'metal', 0x3b3c3e);
  inclinado(0, W, yf, F, yr, zr, 'metal', 0x55595d);
  inclinado(0, W, yr, zr, ye, B, 'metal', 0x6a6c6c);
  cuad([0, TOP, B], [W, TOP, B], [W, ye, B], [0, ye, B], 'ladrillo', LADLAT);
  for (const x of [0, W]) {
    cuad([x, TOP, F], [x, TOP, zr], [x, yr, zr], [x, yf, F], 'vidrio', 0x7d919c);
    cuad([x, TOP, zr], [x, TOP, B], [x, ye, B], [x, yr, zr], 'ladrillo', LADLAT);
  }
  for (let i = 1; i <= 3; i++) {
    const z = F + i * (zr - F) / 3;
    const y = yf + (yr - yf) * i / 3;
    caja(W - 0.05, W + 0.05, TOP, y, z - 0.09, z, 'metal', NEGRO);
  }
  caja(0, W + 0.06, yr - 0.05, yr + 0.08, zr - 0.1, zr + 0.1, 'metal', 0x3b3c3e);

  // brick fin on the exposed right party wall
  caja(W, W + 0.42, 0, 7.6, 12.6, 13.3, 'ladrillo', 0x6b4e3e);
  caja(W, W + 0.46, 7.6, 7.7, 12.55, 13.35, 'concreto', 0x77716a);

  // ---------- REAR VOLUME ----------
  const RB = 34.85, RX = 13.85, RH = 14.4;
  caja(1.0, RX, 0, RH, B, RB, 'ladrillo', 0x7d5f4d);
  pano('der', B + 0.6, RB, 0, RH, RX + 0.012, 'concreto', 0x7e8486);
  caja(0.9, 13.98, RH, RH + 0.18, B, 34.95, 'metal', 0x303338);
  baranda('der', B + 0.5, RB - 0.2, RH + 0.18, RX, { alto: 0.9, color: NEGRO, cada: 0.8 });
  rejilla(1.6, 13.3, 3.6, 13.9, 4, 4, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, RB, { vidrio: VID, marco: NEGRO, nx: 2 });
  }, { margenX: 0.45, margenY: 0.55 });
  for (let i = 0; i < 4; i++) {
    const y = 4.4 + i * 2.6;
    ventana('der', 25.5, 27.0, y, y + 1.2, RX + 0.012, { vidrio: VID, marco: NEGRO });
    ventana('der', 30.0, 31.5, y, y + 1.2, RX + 0.012, { vidrio: VID, marco: NEGRO });
  }
  ventana('fondo', 2.0, 5.0, 0.3, 2.7, RB, { vidrio: VIDOSC, marco: NEGRO, nx: 3 });
  caja(6.4, 7.6, 0, 2.3, RB, RB + 0.06, 'metal', 0x3d4144);

  // ---------- FACADE LETTERING ----------
  aviso('frente', 4.6, 8.4, 6.75, 7.6, F - 0.03, 'emprendu', { fondo: LAD, tinta: 0xf0eee8 });
  aviso('frente', 0.7, 2.9, 15.75, 16.3, F - 0.03, 'emprendu', { fondo: LAD, tinta: 0xf0eee8 });

  // ---------- GROUND FLOOR ----------
  caja(0, 0.6, 0, 3.9, F, R, 'ladrillo', LADROJO);
  caja(12.9, W, 0, 3.9, F, R, 'ladrillo', LAD);
  caja(0.6, 12.9, 2.95, 3.9, F - 0.12, R, 'liso', MADERA);
  for (let i = 1; i < 6; i++) {
    const y = 2.95 + i * 0.158;
    pano('frente', 0.6, 12.9, y, y + 0.015, F - 0.132, 'liso', 0x6e4225);
  }
  aviso('frente', 0.8, 3.4, 3.08, 3.78, F - 0.15, 'colombia', { fondo: MADERA, tinta: 0x1f2947 });
  aviso('frente', 4.0, 6.6, 3.08, 3.78, F - 0.15, 'emprendu', { fondo: MADERA, tinta: 0xe9e2d2 });
  aviso('frente', 6.9, 12.6, 3.0, 3.85, F - 0.15, 'BEST BURGERS', { fondo: 0xa77a48, tinta: 0xe0c594 });
  const loc = [0.6, 2.7, 4.2, 6.4, 8.6, 10.8, 12.9];
  for (let i = 0; i < loc.length - 1; i++) {
    const puerta = i === 1;
    ventana('frente', loc[i], loc[i + 1], puerta ? 0.15 : 0.45, 2.95, R, {
      vidrio: VIDOSC, marco: NEGRO, grosor: 0.09, nx: 2, ny: puerta ? 1 : 2
    });
    if (!puerta) caja(loc[i], loc[i + 1], 0, 0.45, F + 0.1, R, 'ladrillo', LADROJO);
  }

  // ---------- TERRACE ----------
  caja(0, 11, 0, 0.15, 0, R, 'concreto', 0x77736c);
  // left: brick base with blue-grey planter
  caja(0, 1.9, 0, 0.6, 0, 1.0, 'ladrillo', LADROJO);
  caja(0, 1.9, 0.6, 1.2, 0, 1.0, 'liso', 0x71858f);
  techo(0.1, 1.8, 0.1, 0.9, 1.21, 'liso', 0x3f5a2c);
  // entrance step in the gap
  caja(1.9, 3.3, 0, 0.3, 2.9, R, 'concreto', 0x8a857c);
  // street wall
  caja(3.3, 10.1, 0, 0.55, 0, 0.3, 'ladrillo', 0x765443);
  caja(3.3, 10.1, 0.55, 1.55, 0.04, 0.3, 'concreto', GRIS);
  caja(3.25, 10.1, 1.55, 1.63, 0, 0.34, 'concreto', 0x6f706d);
  // pierced concrete blocks
  rejilla(3.4, 5.5, 1.02, 1.52, 9, 2, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, 0.025, 'liso', 0x3b3b38);
    const c = (a0 + a1) / 2, m = (y0 + y1) / 2;
    pano('frente', c - 0.035, c + 0.035, m - 0.035, m + 0.035, 0.015, 'concreto', 0xa3a29b);
  }, { margenX: 0.03, margenY: 0.03 });
  aviso('frente', 3.45, 5.45, 0.6, 0.98, 0.02, 'Chef Burger', { fondo: 0x7f817f, tinta: 0x4d4f4f });
  caja(5.6, 6.4, 0.58, 1.55, -0.02, 0.04, 'liso', 0x1d1d1d);
  aviso('frente', 5.64, 6.36, 0.75, 1.2, -0.035, 'NUEVA', { fondo: 0x1d1d1d, tinta: 0xd9c27a });
  caja(6.4, 8.7, 0.5, 1.85, -0.07, 0.04, 'liso', 0xa7683a);
  aviso('frente', 6.5, 8.6, 0.58, 1.0, -0.085, 'CHEF BURGER', { fondo: 0xa7683a, tinta: 0x3a1f14 });
  // three hands painted on the wooden board
  for (let i = 0; i < 3; i++) {
    const c = 6.95 + i * 0.6;
    pano('frente', c - 0.13, c + 0.13, 1.1, 1.38, -0.085, 'liso', 0xd99a78);
    pano('frente', c - 0.13, c - 0.06, 1.38, 1.68, -0.085, 'liso', 0xd99a78);
    pano('frente', c + 0.06, c + 0.13, 1.38, 1.68, -0.085, 'liso', 0xd99a78);
  }
  caja(8.7, 10.1, 0.58, 1.55, -0.02, 0.04, 'liso', 0x1d1d1d);
  aviso('frente', 9.05, 9.95, 0.8, 1.3, -0.035, 'BBC', { fondo: 0x1d1d1d, tinta: 0xe0c566 });
  caja(10.1, 11, 0, 1.85, 0, 0.9, 'concreto', 0x96948d);
  techo(10.18, 10.92, 0.08, 0.82, 1.86, 'liso', 0x4b6a2f);
  pano('frente', 10.6, 10.9, 1.0, 1.5, -0.012, 'liso', 0x5aa5a6);
  // planting strip behind the wall
  caja(3.3, 10.1, 0.15, 1.68, 0.34, 0.75, 'liso', 0x3c5529);

  // white swan-neck lamps rising from the wall
  for (let l = 0; l < 3; l++) {
    const xb = 6.9 + l * 1.25, r = 0.42, z = 0.17, t = 0.035, yc = 2.75;
    caja(xb - t, xb + t, 1.6, yc, z - t, z + t, 'metal', 0xf0f0ec);
    const n = 8;
    for (let i = 0; i < n; i++) {
      const a = Math.PI * i / n, b = Math.PI * (i + 1) / n;
      const cx = xb - r;
      const q = (ang, rad) => [cx + rad * Math.cos(ang), yc + rad * Math.sin(ang), z];
      cuad(q(a, r - t), q(a, r + t), q(b, r + t), q(b, r - t), 'metal', 0xf0f0ec);
    }
    const xl = xb - 2 * r;
    caja(xl - t, xl + t, 2.3, yc, z - t, z + t, 'metal', 0xf0f0ec);
    caja(xl - 0.1, xl + 0.1, 2.2, 2.32, z - 0.1, z + 0.1, 'metal', 0xf0f0ec);
    caja(xl - 0.21, xl + 0.21, 2.12, 2.2, z - 0.21, z + 0.21, 'metal', 0xf0f0ec);
  }

  // ---------- PERGOLA: glazed left part, higher slatted right part ----------
  const px = 4.4, pr = 12.2;
  // left, steel and glass
  for (const z of [0, 1.95, 3.88]) caja(0, px, 3.92, 4.06, z, z + 0.12, 'metal', NEGRO);
  for (let i = 0; i <= 4; i++) {
    const x = i * (px - 0.1) / 4;
    caja(x, x + 0.1, 3.92, 4.06, 0, F, 'metal', NEGRO);
  }
  techo(0, px, 0, F, 4.08, 'vidrio', 0xa4b4ba);
  for (const x of [0.05, 2.0]) caja(x, x + 0.12, 0, 3.92, 0.02, 0.14, 'metal', NEGRO);
  // right, timber slats in a steel frame with a grey fascia
  caja(px, pr, 4.4, 4.68, -0.12, 0.02, 'metal', 0x92999a);
  caja(pr - 0.12, pr, 4.4, 4.68, 0.02, F, 'metal', 0x5b6062);
  caja(px, px + 0.12, 3.92, 4.68, 0.02, F, 'metal', NEGRO);
  for (const z of [1.3, 2.6, 3.88]) caja(px, pr, 4.36, 4.5, z, z + 0.12, 'metal', NEGRO);
  for (const x of [6.95, 9.55]) caja(x, x + 0.12, 4.36, 4.56, 0.02, F, 'metal', NEGRO);
  for (let x = px + 0.22; x < pr - 0.2; x += 0.19) {
    caja(x, x + 0.06, 4.48, 4.6, 0.02, F, 'liso', 0x7a4a36);
  }
  for (const x of [px, 7.9]) caja(x, x + 0.14, 0, 4.42, 0.32, 0.46, 'metal', NEGRO);
  caja(pr - 0.14, pr, 0, 4.42, 2.4, 2.54, 'metal', NEGRO);
  // white tarpaulin closing the right end
  cuad([pr, 2.6, 0.3], [pr, 2.6, F], [pr, 4.45, F], [pr, 4.45, 0], 'liso', 0xc9ccd0);

  // round "Chef Burger" blade sign on the post
  caja(px - 0.75, px, 3.0, 3.06, 0.36, 0.42, 'metal', NEGRO);
  caja(px - 0.72, px - 0.08, 2.35, 3.0, 0.35, 0.43, 'liso', 0x2a2020);
  aviso('frente', px - 0.7, px - 0.1, 2.45, 2.9, 0.335, 'Chef', { fondo: 0x2a2020, tinta: 0xf0ead8 });

  // pendant lamps hanging from the slats
  for (let i = 0; i < 3; i++) {
    const x = 9.0 + i * 0.9, y = 3.25 - (i % 2) * 0.25;
    caja(x - 0.012, x + 0.012, y, 4.5, 1.34, 1.37, 'metal', NEGRO);
    caja(x - 0.18, x + 0.18, y - 0.16, y, 1.17, 1.53, 'metal', i === 1 ? 0xd9783f : 0x9fc4b0);
  }

  // ---------- KIOSK (Podsalt / Glucloud) ----------
  const k0 = 11.0, k1 = 13.95, kz = -0.9;
  caja(k0, k1, 0, 2.55, kz, 2.3, 'metal', 0x1c1b20);
  caja(k0 - 0.03, 14, 2.55, 3.4, kz - 0.12, 2.35, 'metal', 0x202026);
  // upper multicolour sign
  const cols = [0x5a2f86, 0x8c2f7d, 0x2f4fa0, 0x2a8a8c, 0xa8324e];
  const zs = kz - 0.135;
  for (let i = 0; i < 5; i++) {
    const a = k0 + 0.05 + i * 0.57;
    pano('frente', a, a + 0.57, 2.88, 3.35, zs, 'liso', cols[i]);
  }
  aviso('frente', 11.1, 11.75, 2.95, 3.25, zs - 0.015, 'HQD', { fondo: 0x3b2360, tinta: 0xffffff });
  aviso('frente', 13.2, 13.85, 2.95, 3.25, zs - 0.015, 'fume', { fondo: 0x7a2746, tinta: 0xffffff });
  // cloud-shaped sign
  const zc = kz - 0.24;
  caja(11.85, 13.1, 2.9, 3.3, zc, zs, 'liso', 0xdedfe2);
  caja(12.0, 12.95, 2.8, 3.42, zc, zs, 'liso', 0xdedfe2);
  caja(12.2, 12.7, 2.76, 3.55, zc, zs, 'liso', 0xdedfe2);
  aviso('frente', 11.95, 13.0, 2.96, 3.26, zc - 0.015, 'GLUcloud', { fondo: 0xdedfe2, tinta: 0x1b1b1f });
  aviso('frente', 11.5, 13.5, 2.28, 2.73, kz - 0.14, 'PODSALT', { fondo: 0x1c1b20, tinta: 0xe8e6ff });
  // mural on the shutter
  const m = (pts, dz, c) => cuad(
    [pts[0], pts[1], kz - dz], [pts[2], pts[3], kz - dz],
    [pts[4], pts[5], kz - dz], [pts[6], pts[7], kz - dz], 'liso', c);
  m([11.1, 0.1, 13.85, 0.1, 13.85, 2.2, 11.1, 2.2], 0.012, 0x35243f);
  m([12.6, 0.1, 13.8, 0.1, 13.8, 1.9, 12.9, 2.1], 0.02, 0x7d4a86);
  m([11.2, 0.15, 12.1, 0.15, 12.4, 1.5, 11.8, 1.9], 0.028, 0x3f57a6);
  m([12.1, 0.9, 13.0, 0.5, 13.4, 1.5, 12.4, 2.05], 0.036, 0x4f9fd0);
  m([12.0, 0.15, 12.7, 0.15, 12.6, 0.95, 12.15, 1.15], 0.044, 0xb0788c);
  m([12.3, 1.75, 13.2, 1.6, 13.5, 1.85, 12.7, 2.15], 0.052, 0xd0c7a0);
  m([12.5, 0.8, 12.95, 0.7, 13.05, 1.1, 12.6, 1.25], 0.06, 0x24408f);
  // shutter joints
  for (let i = 1; i < 5; i++) {
    const x = k0 + i * 0.59;
    pano('frente', x, x + 0.02, 0.1, 2.2, kz - 0.068, 'liso', 0x17151b);
  }
}
