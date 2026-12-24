export const medidas = { ancho: 63.3, fondo: 45.9, alto: 10.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const L = 57, D = 12.7;
  const GRIS = 0x9a9d9d, OSC = 0x4b4e4f, PLATA = 0xbfc2c3, CONC = 0x9b988e, NEGRO = 0x17191b;
  const AMAR = 0xe3cf4a, AZUL = 0x27478c;
  // stepped screen: [x0, x1, top]
  const tramos = [
    [0, 33.5, 5.2], [33.5, 38, 5.4], [38, 42.5, 5.6], [42.5, 47, 5.8],
    [47, 51, 6.0], [51, 55, 6.25], [55, L, 6.5]
  ];

  // ---------- ground floor: open car park behind a fence ----------
  caja(0.2, 56.8, 0, 0.1, 0.2, 12.5, 'concreto', 0x55565a);
  caja(1.0, 56.0, 0.1, 3.05, 1.3, 11.5, 'liso', NEGRO);
  const n = 11, paso = 55 / n;
  for (let i = 0; i < n; i++) {
    const a = 1 + i * paso, b = a + paso;
    pano('frente', a + 0.25, b - 0.25, 0.1, 3.05, 1.27, 'vidrio', 0x1b2024);
    pano('frente', a + 0.5, b - 0.5, 2.3, 2.5, 1.25, 'liso', 0x8c897c);
    pano('fondo', a + 0.25, b - 0.25, 0.1, 3.05, 11.53, 'vidrio', 0x1b2024);
  }
  for (let i = 0; i <= n; i++) {
    const c = 1 + i * paso;
    const x0 = Math.max(0.75, c - 0.25), x1 = Math.min(56.3, c + 0.25);
    caja(x0, x1, 0.1, 3.05, 0.85, 1.35, 'concreto', 0x6d6c68);
    caja(x0, x1, 0.1, 3.05, 11.45, 11.85, 'concreto', 0x6d6c68);
    for (let k = 0; k < 5; k++)
      pano('frente', x0, x1, 0.6 + k * 0.25, 0.85 + k * 0.25, 0.83, 'liso', k % 2 ? 0x1c1c1c : 0xd29a2c);
  }
  // striped column faces and glazing on the right side
  pano('der', 1.4, 11.4, 0.1, 3.05, 56.03, 'vidrio', 0x1b2024);
  pano('izq', 1.4, 11.4, 0.1, 3.05, 0.97, 'vidrio', 0x1b2024);
  for (let k = 0; k < 5; k++)
    pano('der', 0.85, 1.35, 0.6 + k * 0.25, 0.85 + k * 0.25, 56.32, 'liso', k % 2 ? 0x1c1c1c : 0xd29a2c);

  // concrete plinth
  caja(0.1, 34, 0, 0.48, 0.2, 0.5, 'concreto', CONC);
  caja(34, 56.9, 0, 0.6, 0.2, 0.5, 'concreto', CONC);
  caja(56.6, 56.9, 0, 0.6, 0.5, 12.5, 'concreto', CONC);
  caja(0.1, 0.4, 0, 0.48, 0.5, 12.5, 'concreto', CONC);
  caja(0.4, 56.6, 0, 0.5, 12.2, 12.5, 'concreto', CONC);

  // tubular fence, slightly undulating
  const nb = 282;
  for (let i = 0; i <= nb; i++) {
    const x = 0.2 + i * (56.5 / nb);
    const w = 0.05 * Math.sin(i * 0.55);
    caja(x - 0.03, x + 0.03, 0.45, 2.72 + 0.03 * Math.sin(i * 0.8), 0.31 + w, 0.37 + w, 'metal', 0xb6b9ba);
  }
  for (let i = 1; i <= 58; i++) {
    const z = 0.35 + i * 0.205;
    caja(56.72, 56.78, 0.5, 2.72, z - 0.03, z + 0.03, 'metal', 0xb6b9ba);
    if (i % 2 === 0) caja(0.22, 0.28, 0.45, 2.72, z - 0.03, z + 0.03, 'metal', 0xb6b9ba);
  }
  for (let i = 0; i <= 110; i++) {
    const x = 0.6 + i * 0.505;
    caja(x - 0.03, x + 0.03, 0.45, 2.72, 12.32, 12.38, 'metal', 0xa4a7a8);
  }

  // ---------- upper deck ----------
  caja(0.2, 56.8, 3.05, 3.9, 0.2, 12.5, 'concreto', 0x77766f);
  techo(0.25, 56.75, 0.25, 12.45, 3.92, 'concreto', 0x7d7c77);
  for (let i = 0; i <= 22; i++) {
    const x = 1 + i * 2.5;
    techo(x - 0.05, x + 0.05, 0.5, 4.8, 3.94, 'liso', 0xd8d6c8);
    techo(x - 0.05, x + 0.05, 8.2, 12.2, 3.94, 'liso', 0xd8d6c8);
  }

  // ---------- louvred screen ----------
  for (const [a, b, h] of tramos) {
    caja(a, b, 3.1, h - 0.03, 0.12, 0.24, 'liso', OSC);
    caja(a, b, 3.1, h - 0.03, D - 0.24, D - 0.12, 'liso', OSC);
    caja(a, b, h - 0.05, h, -0.02, 0.26, 'metal', PLATA);
    caja(a, b, h - 0.05, h, D - 0.26, D, 'metal', PLATA);
    // exposed edge of each step
    caja(a, a + 0.05, 3.2, h, -0.02, 0.24, 'metal', 0x6d7071);
  }
  caja(0.12, 0.24, 3.1, 5.17, 0.12, D - 0.12, 'liso', OSC);
  caja(L - 0.24, L - 0.12, 3.1, 6.47, 0.12, D - 0.12, 'liso', OSC);
  caja(0, 0.26, 5.15, 5.2, 0, D, 'metal', PLATA);
  caja(L - 0.26, L, 6.45, 6.5, 0, D, 'metal', PLATA);
  for (let y = 3.27; y < 6.42; y += 0.115) {
    let xi = 0;
    for (const [a, b, h] of tramos) {
      if (y + 0.07 < h) { xi = a; break; }
    }
    caja(xi, L, y, y + 0.065, 0, 0.13, 'metal', GRIS);
    caja(xi, L, y, y + 0.065, D - 0.13, D, 'metal', GRIS);
    caja(L - 0.13, L, y, y + 0.065, 0.13, D - 0.13, 'metal', GRIS);
    if (y + 0.07 < 5.2) caja(0, 0.13, y, y + 0.065, 0.13, D - 0.13, 'metal', GRIS);
  }
  // pale steel edge beam under the screen
  caja(0, L, 3.02, 3.22, -0.06, 0.25, 'metal', PLATA);
  caja(0, L, 3.02, 3.22, D - 0.25, D, 'metal', PLATA);
  caja(0, 0.25, 3.02, 3.22, 0.25, D - 0.25, 'metal', PLATA);
  caja(L - 0.25, L, 3.02, 3.22, 0.25, D - 0.25, 'metal', PLATA);
  // vertical panel joints
  const juntas = [2.4, 4.8, 7.2, 9.6, 12, 14.4, 16.8, 19.2, 21.6, 24, 26.4, 28.8, 31.2, 35.8, 40.3, 44.8, 49, 53];
  for (const x of juntas) {
    let h = 5.2;
    for (const t of tramos) if (x >= t[0] && x < t[1]) h = t[2];
    caja(x - 0.02, x + 0.02, 3.22, h - 0.05, -0.015, 0.13, 'liso', 0x3a3c3d);
    caja(x - 0.02, x + 0.02, 3.22, h - 0.05, D - 0.13, D - 0.005, 'liso', 0x3a3c3d);
  }
  for (let i = 1; i < 5; i++) {
    const z = i * D / 5;
    caja(L - 0.13, L + 0.015, 3.22, 6.45, z - 0.02, z + 0.02, 'liso', 0x3a3c3d);
    caja(0.005, 0.13, 3.22, 5.15, z - 0.02, z + 0.02, 'liso', 0x3a3c3d);
  }
  // weathered louvre panels
  pano('frente', 21.65, 23.95, 4.45, 4.65, -0.008, 'metal', 0x6f6d63);
  pano('frente', 21.65, 23.95, 3.24, 3.5, -0.008, 'metal', 0x77756b);
  pano('frente', 24.05, 26.35, 4.95, 5.13, -0.008, 'metal', 0x6f6d63);

  // ---------- signs on the fence ----------
  caja(24.5, 33, 0.6, 2.1, 0.17, 0.3, 'liso', AMAR);
  aviso('frente', 24.7, 27.9, 1.35, 1.85, 0.15, 'Parqueadero Larga Estadía', {fondo: AMAR, tinta: 0x35382c});
  aviso('frente', 24.7, 26.6, 1.0, 1.3, 0.15, 'Parking / Long Stay', {fondo: AMAR, tinta: 0x35382c});
  aviso('frente', 28.1, 30.1, 1.45, 1.85, 0.15, 'Entrada a 100 m', {fondo: AMAR, tinta: 0x35382c});
  aviso('frente', 28.1, 30.1, 1.0, 1.4, 0.15, 'gire a su derecha', {fondo: AMAR, tinta: 0x35382c});
  pano('frente', 30.3, 31.7, 0.75, 2.0, 0.15, 'liso', 0xd9dce0);
  // turn-right arrow
  pano('frente', 30.55, 30.65, 1.0, 1.75, 0.135, 'liso', AZUL);
  pano('frente', 30.55, 31.15, 1.65, 1.75, 0.135, 'liso', AZUL);
  pano('frente', 30.55, 31.5, 0.95, 1.05, 0.135, 'liso', AZUL);
  cuad([31.1, 1.88, 0.135], [31.1, 1.52, 0.135], [31.4, 1.7, 0.135], [31.4, 1.7, 0.135], 'liso', AZUL);
  aviso('frente', 31.9, 33, 0.6, 2.1, 0.15, 'P', {fondo: AZUL, tinta: 0xffffff});
  caja(11, 11.8, 1.1, 2.3, 0.2, 0.3, 'liso', 0xe4e5e4);
  aviso('frente', 11.05, 11.75, 1.7, 2.1, 0.18, 'AVISO', {fondo: 0xe4e5e4, tinta: 0x3a4a66});

  // ---------- floodlight masts standing on the deck ----------
  for (const x of [7, 21, 35, 50]) {
    const z = 8;
    caja(x - 0.2, x + 0.2, 3.9, 4.1, z - 0.2, z + 0.2, 'concreto', 0x8a8983);
    caja(x - 0.08, x + 0.08, 4.1, 10.3, z - 0.08, z + 0.08, 'metal', 0xdfe1e2);
    caja(x - 0.75, x + 0.75, 10.15, 10.23, z - 0.05, z + 0.05, 'metal', 0x55585a);
    caja(x - 0.05, x + 0.05, 10.15, 10.23, z - 0.6, z + 0.6, 'metal', 0x55585a);
    for (const s of [-1, 1]) {
      const c = x + s * 0.6;
      cuad([c - 0.4, 10.2 - s * 0.18, z - 0.18], [c + 0.4, 10.2 + s * 0.18, z - 0.18],
           [c + 0.4, 10.2 + s * 0.18, z + 0.18], [c - 0.4, 10.2 - s * 0.18, z + 0.18], 'metal', 0x3c3f42);
      caja(c - 0.3, c + 0.3, 10.2, 10.34, z - 0.14, z + 0.14, 'metal', 0x3c3f42);
      caja(x - 0.14, x + 0.14, 10.2, 10.34, z + s * 0.55 - 0.3, z + s * 0.55 + 0.3, 'metal', 0x3c3f42);
    }
  }

  // ---------- exit lane on the right (open to the sky) ----------
  caja(56.8, 62.7, 0, 0.05, 0.1, 14.8, 'concreto', 0x4a4b4d);
  caja(58.25, 63.2, 0, 0.05, 14.8, 45.9, 'concreto', 0x4a4b4d);
  for (let i = 0; i < 7; i++) {
    const x = 57.4 + i * 0.75;
    caja(x, x + 0.5, 0.04, 0.1, 1.6, 1.9, 'liso', 0xd9a03a);
    caja(x, x + 0.5, 0.04, 0.1, 2.6, 2.9, 'liso', 0xd9a03a);
  }

  // exit gantry sign
  for (const x of [56.45, 62.3]) {
    caja(x - 0.09, x + 0.09, 0, 5.5, -0.42, -0.24, 'metal', 0x8b959b);
    caja(x - 0.2, x + 0.2, 0, 0.06, -0.53, -0.13, 'metal', 0x7a8388);
  }
  caja(56.3, 62.6, 4.55, 5.55, -0.62, -0.42, 'liso', AMAR);
  aviso('frente', 56.9, 60.1, 5.05, 5.42, -0.64, 'Parqueadero Larga Estadía', {fondo: AMAR, tinta: 0x35382c});
  aviso('frente', 56.9, 58.9, 4.7, 5.0, -0.64, 'Parking / Long Stay', {fondo: AMAR, tinta: 0x35382c});
  pano('frente', 60.4, 61.45, 4.65, 5.45, -0.635, 'liso', 0xd5d5cb);
  aviso('frente', 60.5, 61.35, 5.07, 5.4, -0.65, 'Salida', {fondo: 0xd5d5cb, tinta: AZUL});
  aviso('frente', 60.5, 61.35, 4.7, 5.02, -0.65, 'Exit', {fondo: 0xd5d5cb, tinta: AZUL});
  aviso('frente', 61.85, 62.6, 4.55, 5.55, -0.64, 'P', {fondo: AZUL, tinta: 0xffffff});
  // white CCTV post at the corner
  caja(57.12, 57.24, 0, 4.6, -0.2, -0.08, 'metal', 0xe6e8e8);
  caja(57.24, 57.55, 4.2, 4.28, -0.18, -0.1, 'metal', 0xe6e8e8);
  caja(57.42, 57.6, 4.02, 4.2, -0.23, -0.05, 'liso', 0x2a2c2e);
}
