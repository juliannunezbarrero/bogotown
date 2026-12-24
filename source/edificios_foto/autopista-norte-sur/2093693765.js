export const medidas = { ancho: 12.1, fondo: 21.2, alto: 7.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe6e7ea, BLANCO2 = 0xd9dbde, AZUL = 0x2443a6, AZUL2 = 0x1c3278;
  const GRIS = 0x8d979f, GRIS2 = 0x737d86, PANEL = 0xc3c6c8, TINTA = 0x1d3a94;
  const XI = 0.1, XD = 12.0, ZB = 21.05, YT = 5.7, YP = 6.5;

  // ---------- Main volumes (L/C-shaped plan around the rear patio) ----------
  caja(XI, XD, 0, YT, 0.3, 13.65, 'liso', BLANCO);
  caja(XI, 7.65, 0, YT, 13.65, 17.65, 'liso', BLANCO2);
  caja(XI, 11.95, 0, YT, 17.65, ZB, 'liso', BLANCO2);

  // ---------- Front wall, with real garage recesses ----------
  caja(XI, 0.3, 0, 2.55, 0, 0.3, 'liso', BLANCO);
  caja(4.55, 4.9, 0, 2.55, 0, 0.3, 'liso', BLANCO);
  caja(XI, 4.9, 2.55, YT, 0, 0.3, 'liso', BLANCO);
  caja(6.9, 7.05, 0, 2.55, 0, 0.3, 'liso', BLANCO);
  caja(11.85, XD, 0, 2.55, 0, 0.3, 'liso', BLANCO);
  caja(6.9, XD, 2.55, YT, 0, 0.3, 'liso', BLANCO);

  // ---------- Roller shutters ----------
  const persiana = (a, b) => {
    pano('frente', a, b, 0, 2.25, 0.2, 'metal', GRIS2);
    const n = 18, h = 2.2 / n;
    for (let i = 0; i < n; i++) {
      caja(a, b, i * h + 0.02, (i + 1) * h, 0.15, 0.3, 'metal', i === 0 ? GRIS2 : GRIS);
    }
    // corrugated housing above the shutter
    caja(a, b, 2.2, 2.58, -0.04, 0.3, 'metal', GRIS2);
    const m = Math.round((b - a) / 0.14), w = (b - a) / m;
    for (let i = 0; i < m; i++) {
      pano('frente', a + i * w + 0.02, a + i * w + w * 0.6, 2.22, 2.56, -0.055, 'metal', 0x9aa4ac);
    }
    // side guides and lock
    caja(a, a + 0.07, 0, 2.2, 0.08, 0.3, 'metal', GRIS2);
    caja(b - 0.07, b, 0, 2.2, 0.08, 0.3, 'metal', GRIS2);
    const c = (a + b) / 2;
    caja(c - 0.1, c + 0.1, 0.16, 0.34, 0.12, 0.2, 'metal', 0x6a7278);
  };
  persiana(0.3, 4.55);
  persiana(7.05, 11.85);

  // ---------- Projecting upper band with blue coping ----------
  caja(XI, 4.9, 5.3, YP, -0.55, 0.3, 'liso', BLANCO);
  caja(6.9, XD, 5.3, YP, -0.55, 0.3, 'liso', BLANCO);
  caja(XI, 4.9, YP, YP + 0.11, -0.62, 0.36, 'liso', AZUL);
  caja(6.9, XD, YP, YP + 0.11, -0.62, 0.36, 'liso', AZUL);

  // ---------- Blue entrance tower ----------
  caja(4.9, 6.9, 0, 5.3, -0.12, 0.3, 'liso', AZUL);
  caja(4.9, 6.9, 5.3, 7.24, -0.75, 1.4, 'liso', AZUL);
  caja(4.8, 7.0, 7.24, 7.4, -0.85, 1.5, 'liso', AZUL2);

  // metal entrance door with grille
  caja(5.3, 6.4, 0, 2.48, -0.17, -0.1, 'metal', 0x8b949b);
  caja(5.37, 6.33, 0.04, 2.41, -0.2, -0.15, 'metal', 0xa7afb5);
  pano('frente', 5.47, 6.23, 0.7, 2.32, -0.21, 'vidrio', 0x3b434a);
  for (let i = 0; i <= 8; i++) {
    const x = 5.47 + i * 0.095;
    caja(x - 0.011, x + 0.011, 0.7, 2.32, -0.235, -0.2, 'metal', 0xb9c0c5);
  }
  for (let j = 0; j <= 12; j++) {
    const y = 0.7 + j * 0.135;
    caja(5.46, 6.24, y - 0.011, y + 0.011, -0.24, -0.2, 'metal', 0xb9c0c5);
  }
  caja(5.46, 6.24, 1.38, 1.5, -0.245, -0.2, 'metal', 0xa7afb5);
  caja(5.39, 5.44, 1.0, 1.2, -0.25, -0.19, 'metal', 0x4a5056);

  // ---------- Second-floor windows ----------
  for (const [a, b] of [[1.1, 2.55], [3.05, 4.5]]) {
    ventana('frente', a, b, 3.85, 5.25, 0, {vidrio: 0x687278, marco: 0x8b8f91, grosor: 0.07, saliente: 0.05});
    caja(a - 0.04, b + 0.04, 3.78, 3.85, -0.09, 0, 'liso', 0xb9bbbc);
  }
  for (const [a, b] of [[8.3, 9.2], [10.4, 11.25]]) {
    ventana('frente', a, b, 4.42, 5.02, 0, {vidrio: 0x35506f, marco: 0x5c6266, grosor: 0.05, saliente: 0.05});
    // ventilation louvre above the glass
    caja(a, b, 5.02, 5.28, -0.03, 0, 'metal', 0x2c3135);
    for (let k = 0; k < 3; k++) {
      caja(a, b, 5.05 + k * 0.08, 5.085 + k * 0.08, -0.07, 0, 'metal', 0x8a9094);
    }
  }

  // ---------- VIRREY SOLIS sign ----------
  caja(6.92, XD, 2.85, 4.38, -0.2, 0, 'liso', PANEL);
  aviso('frente', 7.7, 10.7, 3.56, 3.98, -0.215, 'VIRREY SOLIS', {fondo: PANEL, tinta: TINTA});
  caja(7.75, 9.95, 3.42, 3.5, -0.225, -0.2, 'liso', TINTA);
  aviso('frente', 10.02, 10.68, 3.36, 3.54, -0.215, 'I. P. S.', {fondo: PANEL, tinta: TINTA});
  // logo: green shadow, open blue diamond and round head
  const rombo = (cx, cy, w, h, z, col) =>
    cuad([cx - w, cy, z], [cx, cy - h, z], [cx + w, cy, z], [cx, cy + h, z], 'liso', col);
  const disco = (cx, cy, r, z, col) => {
    const n = 20;
    const P = i => [cx + r * Math.cos(i * 2 * Math.PI / n), cy + r * Math.sin(i * 2 * Math.PI / n), z];
    for (let i = 0; i < n; i += 2) cuad([cx, cy, z], P(i), P(i + 1), P(i + 2), 'liso', col);
  };
  rombo(11.36, 3.55, 0.5, 0.36, -0.207, 0x4c7a45);
  rombo(11.3, 3.61, 0.5, 0.36, -0.214, TINTA);
  disco(11.3, 3.8, 0.29, -0.221, PANEL);
  disco(11.3, 3.82, 0.22, -0.228, TINTA);

  // ---------- Small cameras under the projecting band ----------
  for (const [x, z] of [[1.15, -0.55], [6.1, -0.75], [11.3, -0.55]]) {
    caja(x - 0.05, x + 0.05, 5.4, 5.5, z - 0.12, z, 'metal', x === 6.1 ? 0x22262c : 0x55595d);
  }

  // ---------- Parapets ----------
  const pretil = (x0, x1, z0, z1) => {
    caja(x0, x1, YT, 6.4, z0, z1, 'liso', BLANCO2);
    caja(x0, x1, 6.4, YP, z0, z1, 'liso', AZUL);
  };
  pretil(XI, 0.25, 0.3, ZB);
  pretil(11.85, XD, 0.3, 13.65);
  pretil(7.65, 11.85, 13.5, 13.65);
  pretil(7.5, 7.65, 13.65, 17.65);
  pretil(7.65, 11.95, 17.65, 17.8);
  pretil(11.8, 11.95, 17.8, ZB);
  pretil(0.25, 11.8, ZB - 0.15, ZB);

  // ---------- Roof: low metal gable at the front, flat slab behind ----------
  inclinado(0.25, 11.85, 5.74, 0.3, 6.3, 6.9, 'metal', 0x9a9fa0);
  inclinado(0.25, 11.85, 6.3, 6.9, 5.74, 13.5, 'metal', 0x9a9fa0);
  caja(0.25, 11.85, 6.27, 6.35, 6.75, 7.05, 'metal', 0x858b8e);
  techo(0.25, 7.5, 13.5, ZB - 0.15, YT + 0.02, 'concreto', 0x8f8e8a);
  techo(7.5, 11.8, 17.8, ZB - 0.15, YT + 0.02, 'concreto', 0x8f8e8a);
  caja(2.0, 3.6, YT, 6.7, 15.2, 16.8, 'concreto', 0xa5a49f);

  // ---------- Patio and rear windows ----------
  for (const y of [1.0, 3.9]) {
    ventana('der', 14.5, 16.8, y, y + 1.3, 7.65, {vidrio: 0x5d6a72, marco: 0x8b8f91, nx: 3});
    ventana('fondo', 8.6, 11.0, y, y + 1.3, 13.65, {vidrio: 0x5d6a72, marco: 0x8b8f91, nx: 3});
    ventana('frente', 8.6, 11.0, y, y + 1.3, 17.65, {vidrio: 0x5d6a72, marco: 0x8b8f91, nx: 3});
    for (const x of [1.2, 4.9, 8.6]) {
      ventana('fondo', x, x + 2.0, y, y + 1.3, ZB, {vidrio: 0x5d6a72, marco: 0x8b8f91, nx: 2});
    }
  }
}
