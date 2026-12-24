export const medidas = { ancho: 128.8, fondo: 169.9, alto: 12.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd6d5d0, AZUL = 0x202f78, AZULOSC = 0x182460, GRIS = 0x85837e;
  const BEIGE = 0x8b8379, MARCO = 0xa9b0b8, VID = 0x2c4a78, VIDOSC = 0x1c2c48, LAMA = 0x7fa3dc;
  const CUB = 0x9a9c9c, OSC = 0x2c2d31;
  const H = 12, PB = 4.6, Y0 = 6.2, Y1 = 10.4, PASO = 9.9;

  // Solid volume with a roof deck sunk behind a parapet
  function volumen(x0, x1, y0, h, z0, z1, mat, col, remate) {
    const t = 0.3, d = h - 0.8;
    caja(x0, x1, y0, d, z0, z1, mat, col);
    caja(x0, x1, d, h, z0, z0 + t, mat, col);
    caja(x0, x1, d, h, z1 - t, z1, mat, col);
    caja(x0, x0 + t, d, h, z0 + t, z1 - t, mat, col);
    caja(x1 - t, x1, d, h, z0 + t, z1 - t, mat, col);
    techo(x0 + t, x1 - t, z0 + t, z1 - t, d + 0.02, 'liso', CUB);
    pano('frente', x0, x1, h - 0.12, h, z0 - 0.02, 'metal', remate);
    pano('izq', z0, z1, h - 0.12, h, x0 - 0.02, 'metal', remate);
  }

  // Low metal gables hidden behind the parapets
  function cubierta(x0, x1, z0, z1, h, n) {
    const a = z0 + 0.3, w = (z1 - z0 - 0.6) / n, b = h - 0.77, c = h - 0.1;
    for (let i = 0; i < n; i++) {
      const s = a + i * w;
      inclinado(x0 + 0.3, x1 - 0.3, b, s, c, s + w / 2, 'metal', 0xa3a7a8);
      inclinado(x0 + 0.3, x1 - 0.3, c, s + w / 2, b, s + w, 'metal', 0x969b9d);
    }
  }

  // Window group: 2 panes + 2 narrow louvred panes + 2 panes, in two rows
  function grupo(cara, a, b, p, k) {
    const m = (b - a) / 5, s = (cara === 'der' || cara === 'fondo') ? 1 : -1;
    ventana(cara, a, a + 2 * m, Y0, Y1, p, { vidrio: VID, marco: MARCO, nx: 2, ny: 2 });
    ventana(cara, a + 2 * m, a + 2.5 * m, Y0, Y1, p, { vidrio: 0x496fa8, marco: MARCO, ny: 2 });
    ventana(cara, a + 2.5 * m, a + 3 * m, Y0, Y1, p, { vidrio: 0x5d86c4, marco: MARCO, ny: 2 });
    ventana(cara, a + 3 * m, b, Y0, Y1, p, { vidrio: VID, marco: MARCO, nx: 2, ny: 2 });
    for (let j = 0; j < 14; j++) {
      const y = Y0 + 0.2 + j * 0.28;
      if ((j + k) % 7 !== 6) pano(cara, a + 2.5 * m + 0.1, a + 3 * m - 0.1, y, y + 0.13, p + s * 0.07, 'liso', LAMA);
      if (j > 6 && k % 2 === 0) pano(cara, a + 2 * m + 0.1, a + 2.5 * m - 0.1, y, y + 0.13, p + s * 0.07, 'liso', LAMA);
    }
    if (k % 3 === 0) pano(cara, a + 2 * m + 0.1, a + 2.5 * m - 0.1, Y1 - 0.95, Y1 - 0.4, p + s * 0.075, 'liso', 0x10151f);
  }

  // ---------- White front wing ----------
  volumen(4, 65.2, PB, H, 7.8, 26, 'liso', BLANCO, 0x8d918c);
  caja(5.4, 68.2, 0, PB, 11.3, 26, 'concreto', GRIS);
  for (let i = 0; i < 6; i++) {
    const a = 5.75 + i * PASO;
    grupo('frente', a + 0.2, a + PASO - 0.2, 7.8, i);
  }
  // panel joints
  for (let i = 0; i <= 12; i++) {
    const x = Math.min(5.75 + i * PASO / 2, 65.1);
    pano('frente', x - 0.02, x + 0.02, PB, Y0 - 0.05, 7.78, 'liso', 0xb0afa9);
  }
  for (let i = 1; i < 4; i++) {
    const z = 7.8 + i * 4.55;
    pano('izq', z - 0.02, z + 0.02, PB, H - 0.12, 3.98, 'liso', 0xb5b4ae);
  }
  pano('izq', 7.8, 26, 8.3, 8.34, 3.98, 'liso', 0xb5b4ae);
  pano('frente', 4, 65.2, PB, PB + 0.1, 7.77, 'liso', 0x9c9b96);

  // Recessed shopfronts, white wing
  const fas = [0xa31f2b, 0xa31f2b, 0x232327, 0x232327, 0x3a3b40, 0x55565a, 0x2b2d33, 0x2b2d33, 0x44464b, 0x2b2d33, 0x3a3b40, 0x2b2d33];
  const int = [0x4b2a2c, 0x38302f, 0x8a7434, 0x7c6735, 0x80602e, 0x6b4a2c, 0x35414e, 0x5e5238, 0x2e3b48, 0x4a4334, 0x2b3946, 0x35414e];
  for (let i = 0; i < 12; i++) {
    const a = 5.75 + i * PASO / 2, b = a + PASO / 2;
    ventana('frente', a + 0.25, b - 0.25, 0.15, 3.35, 11.3, { vidrio: int[i], marco: 0x55585c, nx: 3 });
    caja(a + 0.05, b - 0.05, 3.5, 4.5, 11.05, 11.3, 'liso', fas[i]);
    caja(a - 0.22, a + 0.22, 0, PB, 8.1, 8.55, 'concreto', 0x77766f);
  }
  caja(64.7, 65.15, 0, PB, 8.1, 8.55, 'concreto', 0x77766f);
  aviso('frente', 6.6, 14.6, 3.6, 4.4, 11.02, 'Expresito', { fondo: 0xa31f2b, tinta: 0xffffff });
  aviso('frente', 15.9, 20.3, 3.6, 4.4, 11.02, 'Bancolombia', { fondo: 0x232327, tinta: 0xffffff });
  aviso('frente', 35.8, 40, 3.6, 4.4, 11.02, 'Bancolombia', { fondo: 0x2b2d33, tinta: 0xffffff });
  // service door on the left side
  pano('izq', 15, 16.2, 0, 2.3, 5.37, 'metal', 0x5b5e60);

  // ---------- Blue wing, projecting to the street ----------
  volumen(65.2, 128.2, PB, H, 0, 26, 'liso', AZUL, 0x2c3d8c);
  caja(68.2, 128.2, 0, PB, 3.2, 26, 'concreto', 0x6d6e70);
  for (let i = 0; i < 6; i++) {
    const a = 67.0 + i * PASO;
    grupo('frente', a + 0.25, a + PASO - 0.25, 0, i + 1);
    if (i > 0) pano('frente', a - 0.2, a + 0.2, Y0, Y1, -0.03, 'liso', 0xc3c7cb);
  }
  pano('frente', 65.2, 128.2, PB, PB + 0.15, -0.03, 'liso', AZULOSC);
  for (let i = 0; i < 12; i++) {
    const a = 68.6 + i * 4.95, b = Math.min(a + 4.95, 128.1);
    if (i === 6 || i === 7) {
      pano('frente', a + 0.2, b - 0.2, 0.05, 3.35, 3.16, 'metal', 0x9b9fa1);
      for (let j = 1; j < 9; j++) pano('frente', a + 0.2, b - 0.2, j * 0.36, j * 0.36 + 0.04, 3.13, 'metal', 0x6f7375);
    } else {
      ventana('frente', a + 0.2, b - 0.2, 0.15, 3.35, 3.2, { vidrio: i % 3 ? VIDOSC : 0x4c4a42, marco: 0x4a4d52, nx: 3 });
    }
    caja(a + 0.03, b - 0.03, 3.5, 4.5, 2.95, 3.2, 'liso', OSC);
    caja(a - 0.22, a + 0.22, 0, PB, 0.3, 0.75, 'concreto', 0x6d6e70);
  }
  caja(65.35, 65.8, 0, PB, 0.3, 0.75, 'concreto', 0x6d6e70);
  caja(127.7, 128.15, 0, PB, 0.3, 0.75, 'concreto', 0x6d6e70);
  // white entrance canopy
  caja(78, 109, 3.5, 4.5, -1.4, 2.95, 'liso', 0xd2d3d0);
  for (let i = 0; i < 5; i++) {
    const x = 78.2 + i * 7.6;
    caja(x, x + 0.25, 0, 3.5, -1.2, -0.95, 'metal', 0xb8babb);
  }
  aviso('frente', 116.5, 125.5, 3.6, 4.4, 2.92, 'Multinet', { fondo: OSC, tinta: 0xe8e8e8 });

  // Logo wall: the side of the blue wing facing left
  aviso('izq', 0.4, 7.4, 7.2, 8.3, 65.16, 'DORADO PLAZA', { fondo: AZUL, tinta: 0xffffff });
  aviso('izq', 0.5, 7.3, 6.55, 7.0, 65.16, 'CENTRO EMPRESARIAL', { fondo: AZUL, tinta: 0xdfe6f2 });
  caja(65.08, 65.2, 8.7, 10.9, 3.3, 4.2, 'liso', 0x8fc3cc);
  caja(65.08, 65.2, 9.2, 10.4, 4.2, 4.9, 'liso', 0xe8f0f0);
  caja(65.08, 65.2, 8.7, 9.2, 4.2, 5.4, 'liso', 0x4d98a8);
  caja(65.08, 65.2, 9.4, 10.5, 2.7, 3.3, 'liso', 0x4d98a8);

  // Right side of the blue wing
  grupo('der', 2.6, 12.1, 128.2, 1);
  grupo('der', 12.5, 22, 128.2, 2);
  for (let i = 0; i < 4; i++) {
    ventana('der', 4.2 + i * 5, 8.4 + i * 5, 0.9, 3.3, 128.2, { vidrio: VIDOSC, marco: 0x4a4d52, nx: 3 });
  }

  // ---------- Beige hall behind ----------
  volumen(4.2, 128.1, 0, 10.6, 26, 50.2, 'concreto', BEIGE, 0x6f6962);
  cubierta(4.2, 128.1, 26, 50.2, 10.6, 2);
  for (let i = 1; i < 5; i++) {
    const z = 26 + i * 4.84;
    pano('izq', z - 0.03, z + 0.03, 0, 10.4, 4.18, 'liso', 0x746d64);
    pano('der', z - 0.03, z + 0.03, 0, 10.4, 128.12, 'liso', 0x746d64);
  }
  pano('izq', 44.6, 49.6, 0, 4.6, 4.16, 'metal', 0xb9bdbf);
  for (let j = 1; j < 12; j++) pano('izq', 44.6, 49.6, j * 0.38, j * 0.38 + 0.04, 4.13, 'metal', 0x85898c);

  // ---------- Blue rear halls, stepped along the lot ----------
  const R = 10.8;
  volumen(0.9, 127.9, 0, R, 50.2, 115.7, 'liso', AZUL, 0x2c3d8c);
  cubierta(0.9, 127.9, 50.2, 115.7, R, 4);
  volumen(1.1, 125.5, 0, R, 115.7, 153.3, 'liso', AZUL, 0x2c3d8c);
  cubierta(1.1, 125.5, 115.7, 153.3, R, 2);
  volumen(1.5, 84.4, 0, R, 153.3, 161.6, 'liso', AZUL, 0x2c3d8c);
  volumen(1.5, 43.8, 0, R, 161.6, 169.4, 'liso', AZUL, 0x2c3d8c);

  // Side rhythm of the halls: base, high windows and loading doors
  for (let i = 0; i < 6; i++) {
    const z = 52.5 + i * 10.4;
    ventana('izq', z, z + 7.5, 7.2, 8.9, 0.9, { vidrio: VID, marco: MARCO, nx: 5 });
    ventana('der', z, z + 7.5, 7.2, 8.9, 127.9, { vidrio: VID, marco: MARCO, nx: 5 });
    if (i % 2 === 0) {
      pano('izq', z + 1.5, z + 6, 0, 4.4, 0.86, 'metal', 0xa9adb0);
      pano('der', z + 1.5, z + 6, 0, 4.4, 127.94, 'metal', 0xa9adb0);
    }
  }
  for (let i = 0; i < 3; i++) {
    const z = 118 + i * 11.5;
    ventana('izq', z, z + 7.5, 7.2, 8.9, 1.1, { vidrio: VID, marco: MARCO, nx: 5 });
    ventana('der', z, z + 7.5, 7.2, 8.9, 125.5, { vidrio: VID, marco: MARCO, nx: 5 });
  }

  // Back elevations
  function trasera(x0, x1, z, n) {
    rejilla(x0, x1, 7.2, 8.9, n, 1, (a, b, c, d, i) => {
      ventana('fondo', a, b, 7.2, 8.9, z, { vidrio: VID, marco: MARCO, nx: 4 });
      if (i % 2 === 0) {
        const m = (a + b) / 2;
        pano('fondo', m - 2.1, m + 2.1, 0, 4.4, z + 0.04, 'metal', 0xa9adb0);
        pano('fondo', m - 2.3, m + 2.3, 4.4, 4.65, z + 0.05, 'liso', 0xc9ccd0);
      }
    }, { margenX: 1.2, margenY: 0 });
  }
  trasera(3, 42.5, 169.4, 4);
  trasera(46, 83, 161.6, 4);
  trasera(86, 124, 153.3, 4);

  // ---------- Rooftop equipment on the front wings ----------
  const D = H - 0.8;
  caja(56, 58.2, D, 12.7, 13, 15, 'metal', 0x8f9496);
  caja(59.4, 61.2, D, 12.6, 13, 15, 'metal', 0x7f8587);
  caja(98, 101, D, 12.5, 15, 18, 'metal', 0x8f9496);
  caja(20, 23, D, 12.3, 18, 21, 'metal', 0x8f9496);
  for (let i = 0; i < 5; i++) {
    caja(10 + i * 9, 14 + i * 9, D, D + 0.35, 14, 16, 'vidrio', 0x8fa9b5);
    caja(72 + i * 11, 76 + i * 11, D, D + 0.35, 9, 11, 'vidrio', 0x8fa9b5);
  }
}
