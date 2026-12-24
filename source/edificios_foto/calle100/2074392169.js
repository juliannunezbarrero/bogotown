export const medidas = { ancho: 22.3, fondo: 39.2, alto: 38 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x9c6450, ST = 0xc6baa0, GL = 0x39434b, DK = 0x24272a, CO = 0xb5aa94, ROOF = 0x7d7a74;
  const Y0 = 3.5, H = 2.9, N = 11, YT = Y0 + H * N; // 35.4
  const out = (cara, p, d) => (cara === 'frente' || cara === 'izq') ? p - d : p + d;

  // ---------- volumes ----------
  // ground floor (set back under the tower) and one-storey left annex
  caja(5.1, 21.3, 0, Y0, 1.5, 38.9, 'ladrillo', BR);
  caja(0.05, 5.1, 0, 4.1, 1.5, 38.9, 'ladrillo', BR);
  caja(0.05, 5.1, 4.1, 4.25, 1.5, 38.9, 'concreto', CO);
  // tower
  caja(5.1, 21.5, Y0, YT, 0.4, 35.2, 'ladrillo', BR);
  caja(5.1, 10.7, Y0, YT, 0.2, 0.5, 'ladrillo', BR);
  caja(15.9, 21.5, Y0, YT, 0.2, 0.5, 'ladrillo', BR);
  caja(3.7, 5.2, Y0, YT, 4, 38.9, 'ladrillo', BR);
  caja(5.1, 17.1, Y0, YT, 35.1, 38.9, 'ladrillo', BR);
  caja(21.4, 22.1, Y0, YT, 5.4, 15.4, 'ladrillo', BR);
  caja(21.4, 21.75, Y0, YT, 15.4, 22.2, 'ladrillo', BR);
  caja(21.4, 22.1, Y0, YT, 22.2, 31.4, 'ladrillo', BR);
  // soffits
  cuad([5.1, Y0, 0.2], [21.5, Y0, 0.2], [21.5, Y0, 1.5], [5.1, Y0, 1.5], 'concreto', CO);
  cuad([21.3, Y0, 1.5], [21.5, Y0, 1.5], [21.5, Y0, 35.2], [21.3, Y0, 35.2], 'concreto', CO);
  cuad([21.5, Y0, 5.4], [22.1, Y0, 5.4], [22.1, Y0, 31.4], [21.5, Y0, 31.4], 'concreto', CO);
  // stone band at the base of the tower
  caja(5.04, 21.56, Y0, Y0 + 0.24, 0.13, 0.45, 'concreto', ST);
  caja(21.45, 21.56, Y0, Y0 + 0.24, 0.2, 5.4, 'concreto', ST);
  caja(22.05, 22.16, Y0, Y0 + 0.24, 5.4, 15.4, 'concreto', ST);
  caja(22.05, 22.16, Y0, Y0 + 0.24, 22.2, 31.4, 'concreto', ST);

  // ---------- cornice and roof ----------
  const cor = (x0, x1, z0, z1) => {
    caja(x0 + 0.08, x1 - 0.08, YT - 0.25, YT, z0 + 0.08, z1 - 0.08, 'concreto', ST);
    caja(x0, x1, YT, YT + 0.25, z0, z1, 'concreto', 0xa79d88);
  };
  cor(4.92, 21.68, 0.02, 35.2);
  cor(3.52, 5.3, 3.82, 39);
  cor(5.1, 17.1, 35, 39);
  cor(21.3, 22.28, 5.22, 31.58);
  techo(5.4, 21.2, 0.5, 34.9, YT + 0.27, 'concreto', ROOF);
  caja(9.5, 15.5, YT + 0.2, 37.8, 14, 22, 'ladrillo', BR);
  caja(9.4, 15.6, 37.8, 38, 13.9, 22.1, 'concreto', CO);

  // ---------- quoins ----------
  const quoin = (cara, a, s, p) => {
    const q = out(cara, p, 0.03), f = (w, y0, y1) =>
      pano(cara, Math.min(a, a + s * w), Math.max(a, a + s * w), y0, y1, q, 'concreto', ST);
    f(0.24, Y0, YT - 0.25);
    const step = 0.83;
    for (let y = Y0 + 0.24; y + 0.42 < YT - 0.25; y += step) {
      const b = a + s * 0.24, c = a + s * 0.46;
      pano(cara, Math.min(b, c), Math.max(b, c), y, y + 0.42, q, 'concreto', ST);
    }
  };
  quoin('frente', 5.1, 1, 0.2);
  quoin('frente', 10.7, -1, 0.2);
  quoin('frente', 15.9, 1, 0.2);
  quoin('frente', 21.5, -1, 0.2);
  quoin('izq', 0.2, 1, 5.1);
  quoin('frente', 3.7, 1, 4);
  quoin('izq', 4, 1, 3.7);
  quoin('izq', 38.9, -1, 3.7);
  quoin('der', 0.2, 1, 21.5);
  quoin('der', 5.4, 1, 22.1);
  quoin('der', 15.4, -1, 22.1);
  quoin('der', 22.2, 1, 22.1);
  quoin('der', 31.4, -1, 22.1);
  quoin('der', 35.2, -1, 21.5);

  // ---------- upper-floor windows ----------
  const op = { vidrio: GL, marco: ST, grosor: 0.13, saliente: 0.07 };
  const win = (cara, a0, a1, y0, y1, p) => ventana(cara, a0, a1, y0, y1, p, op);
  const bar = (cara, a, y0, y1, p) =>
    pano(cara, a - 0.03, a + 0.03, y0 + 0.12, y1 - 0.12, out(cara, p, 0.05), 'metal', DK);
  const flat = (cara, a0, a1, y0, y1, p) => {
    pano(cara, a0 - 0.12, a1 + 0.12, y0 - 0.12, y1 + 0.12, out(cara, p, 0.02), 'concreto', ST);
    pano(cara, a0, a1, y0, y1, out(cara, p, 0.04), 'vidrio', GL);
  };

  for (let i = 0; i < N; i++) {
    const y = Y0 + i * H, s = y + 0.75, t = y + 2.55;

    // main facade: wide + narrow | two balconies | narrow + wide
    for (const [a0, a1] of [[5.7, 8.35], [18.25, 20.9]]) {
      win('frente', a0, a1, s, t, 0.2);
      bar('frente', a0 + 0.5, s, t, 0.2);
      bar('frente', a1 - 0.5, s, t, 0.2);
      const m = (a0 + a1) / 2;
      caja(m - 0.3, m + 0.3, t - 0.04, t + 0.13, 0.1, 0.22, 'concreto', ST);
    }
    for (const [a0, a1] of [[9.1, 9.75], [16.85, 17.5]]) {
      win('frente', a0, a1, s, t, 0.2);
      caja(a0 + 0.18, a1 - 0.18, t - 0.04, t + 0.12, 0.1, 0.22, 'concreto', ST);
    }
    for (const [a0, a1] of [[11.05, 13.05], [13.55, 15.55]]) {
      win('frente', a0, a1, y + 0.2, t, 0.4);
      const m = (a0 + a1) / 2;
      bar('frente', m, y + 0.2, t, 0.4);
      caja(m - 0.25, m + 0.25, t - 0.04, t + 0.12, 0.3, 0.42, 'concreto', ST);
    }
    for (const [b0, b1] of [[10.78, 13.26], [13.34, 15.82]]) {
      caja(b0, b1, y, y + 0.2, -0.3, 0.42, 'concreto', ST);
      cuad([b0, y, -0.3], [b1, y, -0.3], [b1, y, 0.4], [b0, y, 0.4], 'concreto', CO);
      baranda('frente', b0 + 0.04, b1 - 0.04, y + 0.2, -0.24, { alto: 0.95, color: DK, cada: 0.4 });
    }
    pano('izq', -0.24, 0.4, y + 1.08, y + 1.15, 10.82, 'metal', DK);
    pano('der', -0.24, 0.4, y + 1.08, y + 1.15, 15.78, 'metal', DK);

    // right side
    win('der', 2, 3.5, s, t, 21.5);
    caja(21.45, 21.85, s - 0.3, s - 0.02, 1.9, 3.6, 'metal', 0x3a2c28);
    for (const [a0, a1] of [[6.5, 9.1], [10.9, 13.5], [23.5, 26], [27.4, 29.9]]) {
      win('der', a0, a1, s, t, 22.1);
      bar('der', (a0 + a1) / 2, s, t, 22.1);
    }
    for (const [a0, a1] of [[16, 18.3], [19.3, 21.6]]) {
      win('der', a0, a1, y + 0.2, t, 21.75);
      bar('der', (a0 + a1) / 2, y + 0.2, t, 21.75);
    }
    caja(21.7, 22.27, y, y + 0.2, 15.5, 22.1, 'concreto', ST);
    cuad([21.75, y, 15.5], [22.27, y, 15.5], [22.27, y, 22.1], [21.75, y, 22.1], 'concreto', CO);
    baranda('der', 15.55, 18.76, y + 0.2, 22.2, { alto: 0.95, color: DK, cada: 0.8 });
    baranda('der', 18.84, 22.05, y + 0.2, 22.2, { alto: 0.95, color: DK, cada: 0.8 });
    flat('der', 32.4, 34, s, t, 21.5);
    flat('der', 36.3, 37.8, s, t, 17.1);

    // left side
    win('izq', 1.5, 2.9, s, t, 5.1);
    win('izq', 5.4, 7.6, s, t, 3.7);
    flat('izq', 19.6, 20.6, s, t, 3.7);
    flat('izq', 23, 25.2, s, t, 3.7);
    flat('izq', 28, 30.2, s, t, 3.7);
    flat('izq', 33.5, 35.7, s, t, 3.7);

    // back
    flat('fondo', 5, 7.4, s, t, 38.9);
    flat('fondo', 9.2, 11.6, s, t, 38.9);
    flat('fondo', 13.4, 15.8, s, t, 38.9);
    flat('fondo', 18.3, 20.5, s, t, 35.2);
  }

  // faceted dark glass bay on the left side
  const bay = [[3.7, 13.6], [2.6, 14.8], [2.6, 16.8], [3.7, 18]];
  for (let k = 0; k < 3; k++) {
    const [xa, za] = bay[k], [xb, zb] = bay[k + 1];
    cuad([xa, 4.25, za], [xb, 4.25, zb], [xb, YT - 0.3, zb], [xa, YT - 0.3, za], 'vidrio', 0x23282c);
    for (let i = 1; i < N; i++) {
      const y = Y0 + i * H;
      cuad([xa - 0.03, y, za], [xb - 0.03, y, zb], [xb - 0.03, y + 0.1, zb], [xa - 0.03, y + 0.1, za], 'metal', 0x15181a);
    }
  }
  cuad([3.7, YT - 0.3, 13.6], [2.6, YT - 0.3, 14.8], [2.6, YT - 0.3, 16.8], [3.7, YT - 0.3, 18], 'concreto', CO);

  // ---------- annex: fence and mural ----------
  baranda('frente', 0.12, 5.05, 4.25, 1.6, { alto: 1.8, color: 0x2a2422, cada: 0.4 });
  baranda('izq', 1.6, 14, 4.25, 0.12, { alto: 1.8, color: 0x2a2422, cada: 0.7 });
  pano('frente', 1.1, 4, 0.85, 2.65, 1.48, 'liso', 0x3b3f42);
  pano('frente', 1.16, 3.94, 0.91, 2.59, 1.46, 'liso', 0x8fc0e4);
  pano('frente', 1.75, 2.3, 0.91, 2.5, 1.45, 'liso', 0x77806a);
  pano('frente', 2.75, 3.0, 0.91, 2.2, 1.45, 'liso', 0xe9e6e0);
  pano('frente', 3.2, 3.6, 0.91, 2.45, 1.45, 'liso', 0x35557f);
  pano('frente', 2.5, 2.53, 0.91, 2.59, 1.44, 'metal', 0x3b3f42);

  // ---------- ground floor shopfronts ----------
  const shop = { vidrio: 0x2c3439, marco: 0x33373a, grosor: 0.08, saliente: 0.05 };
  // Audifarma
  caja(4.4, 7.7, 2.65, 3.42, 1.36, 1.55, 'liso', 0x8d9090);
  aviso('frente', 4.4, 7.7, 2.65, 3.42, 1.34, 'AUDIFARMA', { fondo: 0x989b9a, tinta: 0x1f2a38 });
  ventana('frente', 4.7, 7.2, 0, 2.6, 1.5, { ...shop, nx: 3 });
  // bank
  caja(9.9, 12, 2.65, 3.42, 1.36, 1.55, 'liso', 0x1d3566);
  aviso('frente', 9.9, 12, 2.65, 3.42, 1.34, 'Banco Caja Social', { fondo: 0x1d3566, tinta: 0xdfe6f0 });
  ventana('frente', 10, 11.9, 0, 2.6, 1.5, { ...shop, nx: 2 });
  pano('frente', 10.15, 10.8, 1, 2.2, 1.43, 'liso', 0x3a6fb0);
  // Cruz Verde
  const GR = 0x0f4a34;
  caja(12, 20.2, 2.62, 3.44, 1.32, 1.55, 'liso', GR);
  aviso('frente', 12.3, 15.6, 2.66, 3.4, 1.3, 'Cruz Verde', { fondo: GR, tinta: 0xffffff });
  const diag = (a, b, col) =>
    cuad([a, 2.62, 1.29], [b, 2.62, 1.29], [b + 0.6, 3.44, 1.29], [a + 0.6, 3.44, 1.29], 'liso', col);
  diag(15.5, 15.95, 0xe2b63a);
  diag(15.95, 17.9, 0xcfd8cc);
  pano('frente', 16.85, 17.09, 2.7, 3.36, 1.27, 'liso', 0x15703f);
  pano('frente', 16.64, 17.3, 2.91, 3.15, 1.27, 'liso', 0x15703f);
  ventana('frente', 12.2, 14.7, 0, 2.55, 1.5, { ...shop, nx: 3 });
  ventana('frente', 16.2, 19.4, 0.75, 2.5, 1.5, { ...shop, marco: 0xb9bcba, nx: 3 });
  aviso('frente', 18.35, 19.25, 1, 2.1, 1.42, '30%', { fondo: 0x2d5b4a, tinta: 0xffffff });
  aviso('frente', 16.35, 17.2, 1, 2.1, 1.42, '25%', { fondo: 0x3f8a4c, tinta: 0xffffff });
  caja(20.3, 21.25, 2.45, 3.4, 1.4, 1.55, 'liso', 0xd8412f);
  aviso('frente', 20.3, 21.25, 2.45, 3.4, 1.38, '24 HORAS', { fondo: 0xd8412f, tinta: 0xffffff });
  // brick planters
  for (const [a0, a1] of [[7.8, 9.8], [15, 20.6]]) {
    caja(a0, a1, 0, 0.35, 0.8, 1.5, 'ladrillo', BR);
    caja(a0 + 0.1, a1 - 0.1, 0.35, 0.72, 0.9, 1.45, 'liso', 0x48602f);
  }

  // side street ground floor
  for (let k = 0; k < 7; k++) {
    const z = 2.6 + k * 4.6;
    ventana('der', z, z + 3.4, 0.3, 2.8, 21.3, { ...shop, nx: 3 });
  }
  // back service doors
  pano('fondo', 7, 10, 0, 2.6, 38.93, 'metal', 0x4a4d4f);
  pano('fondo', 13, 14.1, 0, 2.2, 38.93, 'metal', 0x4a4d4f);
}
