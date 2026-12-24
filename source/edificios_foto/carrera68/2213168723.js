export const medidas = { ancho: 10, fondo: 18.4, alto: 14.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const OCRE = 0xc0892f, OCRE2 = 0xb27d2a, VERDE = 0x3f7a55, BLANCO = 0xdcdcd6;
  const ROJO = 0xa8201f, GRIS = 0x8f8b84, NEGRO = 0x1d1e20, CORTINA = 0xb4bcc0, VID = 0x4a5860;
  const F = 14, R = 8.8, V = -0.7;

  // ---------- massing ----------
  caja(0, 10, 0, 3, 0, F, 'liso', OCRE2);
  caja(0, 10, 3, 5.55, 0, F, 'liso', OCRE);
  caja(0, 10, 5.55, R, V, F, 'liso', OCRE);
  caja(0, 10, 0, 3, F, 18.4, 'concreto', GRIS);
  // party walls and back, bare render
  pano('izq', 0, F, 0, R, -0.0, 'concreto', GRIS);
  pano('der', 0, F, 0, R, 10, 'concreto', GRIS);
  // soffit edge of the projecting floor
  caja(0, 10, 5.5, 5.6, V - 0.03, 0, 'liso', OCRE2);

  // ---------- roof ----------
  techo(0.15, 9.85, V + 0.15, F - 0.15, R + 0.02, 'concreto', 0x77746e);
  caja(0, 10, R, 9.08, V, V + 0.15, 'liso', OCRE);
  caja(0, 10, R, 9.08, F - 0.15, F, 'concreto', GRIS);
  caja(0, 0.15, R, 9.08, V + 0.15, F - 0.15, 'concreto', GRIS);
  caja(9.85, 10, R, 9.08, V + 0.15, F - 0.15, 'concreto', GRIS);
  // green flashing along the front edge
  caja(0, 10, 9.08, 9.2, V - 0.08, V + 0.2, 'metal', VERDE);
  caja(0, 0.15, 9.08, 9.14, V + 0.2, F, 'metal', 0x6d5a45);
  caja(9.85, 10, 9.08, 9.14, V + 0.2, F, 'metal', 0x6d5a45);
  // back wing parapet
  caja(0, 10, 3, 3.25, 18.25, 18.4, 'concreto', GRIS);
  caja(0, 0.15, 3, 3.25, F, 18.25, 'concreto', GRIS);
  caja(9.85, 10, 3, 3.25, F, 18.25, 'concreto', GRIS);

  // ---------- water tanks ----------
  const tanque = (cx, cz, r, h) => {
    caja(cx - r, cx + r, R, 9.1, cz - r, cz + r, 'concreto', GRIS);
    const anillo = (y0, y1, r0, r1, col) => {
      const n = 12;
      for (let i = 0; i < n; i++) {
        const a = i * 2 * Math.PI / n, b = (i + 1) * 2 * Math.PI / n;
        cuad([cx + r0 * Math.cos(a), y0, cz + r0 * Math.sin(a)],
             [cx + r0 * Math.cos(b), y0, cz + r0 * Math.sin(b)],
             [cx + r1 * Math.cos(b), y1, cz + r1 * Math.sin(b)],
             [cx + r1 * Math.cos(a), y1, cz + r1 * Math.sin(a)], 'liso', col);
      }
    };
    const y = 9.1;
    anillo(y, y + h * 0.82, r * 0.8, r * 0.95, NEGRO);
    anillo(y + h * 0.82, y + h * 0.9, r, r, 0x2b2c2f);
    anillo(y + h * 0.9, y + h, r, 0.08, 0x26272a);
    anillo(y + h * 0.82, y + h * 0.821, r * 0.95, r, NEGRO);
  };
  tanque(5.6, 2.6, 0.5, 0.95);
  tanque(6.75, 2.6, 0.5, 0.95);
  tanque(8.0, 1.6, 0.68, 1.35);

  // ---------- lattice antenna ----------
  const ax = 6.0, az = 4.4, s = 0.34, t = 0.05, y0 = R, y1 = 14.2, AC = 0x8c8583;
  for (const dx of [0, s]) for (const dz of [0, s])
    caja(ax + dx, ax + dx + t, y0, y1, az + dz, az + dz + t, 'metal', AC);
  const tramos = 12, dh = (y1 - y0 - 0.05) / tramos;
  for (let i = 0; i < tramos; i++) {
    const a = y0 + i * dh, b = a + dh, w = 0.045;
    for (const dz of [0, s]) {
      caja(ax, ax + s + t, b, b + 0.04, az + dz, az + dz + t, 'metal', AC);
      const l = i % 2 ? ax + s : ax + t, r = i % 2 ? ax + t : ax + s, z = az + dz + t / 2;
      cuad([l, a, z], [r, b - w, z], [r, b, z], [l, a + w, z], 'metal', AC);
    }
    for (const dx of [0, s]) {
      caja(ax + dx, ax + dx + t, b, b + 0.04, az, az + s + t, 'metal', AC);
      const l = i % 2 ? az + s : az + t, r = i % 2 ? az + t : az + s, x = ax + dx + t / 2;
      cuad([x, a, l], [x, b - w, r], [x, b, r], [x, a + w, l], 'metal', AC);
    }
  }

  // ---------- third floor windows ----------
  const ventanaAlta = (a0, a1, nx) => {
    caja(a0 - 0.1, a1 + 0.1, 6.72, 6.82, V - 0.12, V, 'liso', VERDE);
    caja(a0 - 0.1, a1 + 0.1, 8.32, 8.42, V - 0.1, V, 'liso', VERDE);
    caja(a0 - 0.1, a0, 6.82, 8.32, V - 0.09, V, 'liso', VERDE);
    caja(a1, a1 + 0.1, 6.82, 8.32, V - 0.09, V, 'liso', VERDE);
    ventana('frente', a0, a1, 6.82, 7.9, V, {vidrio: CORTINA, marco: BLANCO, grosor: 0.06, nx: nx, ny: 1});
    pano('frente', a0, a1, 7.9, 8.32, V - 0.03, 'liso', 0xc9b88c);
    caja(a0, a1, 7.88, 7.95, V - 0.07, V, 'liso', BLANCO);
  };
  ventanaAlta(1.9, 5.0, 4);
  ventanaAlta(6.9, 8.8, 3);

  // ---------- second floor windows with bars ----------
  const ventanaMedia = (a0, a1, nx) => {
    ventana('frente', a0, a1, 3.98, 5.32, 0, {vidrio: VID, marco: VERDE, grosor: 0.09, nx: nx, ny: 1});
    caja(a0 - 0.08, a1 + 0.08, 3.88, 3.98, -0.14, 0, 'liso', VERDE);
    const n = Math.round((a1 - a0) / 0.2);
    for (let i = 1; i < n; i++) {
      const x = a0 + (a1 - a0) * i / n;
      caja(x - 0.012, x + 0.012, 3.98, 5.3, -0.11, -0.085, 'metal', BLANCO);
    }
    for (const y of [4.4, 4.9])
      caja(a0, a1, y, y + 0.03, -0.12, 0, 'metal', BLANCO);
  };
  ventanaMedia(1.6, 4.8, 4);
  ventanaMedia(6.6, 8.6, 3);

  // ---------- ground floor ----------
  caja(0, 10, 2.62, 2.74, -0.12, 0, 'liso', OCRE2);
  // white metal grille doors over glass
  const puertaReja = (a0, a1, hojas) => {
    ventana('frente', a0, a1, 0.05, 2.5, 0, {vidrio: 0x3b4246, marco: BLANCO, grosor: 0.08, nx: hojas, ny: 1});
    pano('frente', a0 + 0.08, a1 - 0.08, 0.1, 0.95, -0.065, 'metal', BLANCO);
    const n = Math.max(3, Math.round((a1 - a0) / 0.14));
    for (let i = 1; i < n; i++) {
      const x = a0 + (a1 - a0) * i / n;
      caja(x - 0.016, x + 0.016, 0.95, 2.45, -0.1, -0.06, 'metal', BLANCO);
    }
    for (const y of [0.95, 1.65, 2.15])
      caja(a0, a1, y, y + 0.05, -0.1, 0, 'metal', BLANCO);
  };
  puertaReja(1.7, 3.8, 3);
  puertaReja(4.2, 5.55, 2);
  puertaReja(6.0, 6.75, 1);
  // green and red painted piers
  caja(5.6, 5.95, 0, 2.62, -0.05, 0, 'liso', 0x5c9a3c);
  caja(6.8, 7.0, 0, 2.62, -0.05, 0, 'liso', ROJO);
  caja(9.4, 10, 0, 2.62, -0.05, 0, 'liso', ROJO);
  caja(7.0, 9.4, 2.45, 2.62, -0.05, 0, 'liso', ROJO);
  // red shop gates
  pano('frente', 7.0, 9.4, 0, 2.45, -0.015, 'metal', 0x6e1516);
  for (let i = 0; i <= 16; i++) {
    const x = 7.0 + i * 2.36 / 16;
    caja(x, x + 0.04, 0, 2.45, -0.06, 0, 'metal', ROJO);
  }
  for (const y of [0.08, 0.85, 1.6, 2.3])
    caja(7.0, 9.4, y, y + 0.07, -0.075, 0, 'metal', ROJO);

  // ---------- signs ----------
  caja(1.8, 4.2, 2.95, 3.55, -0.14, 0, 'liso', 0xd99a1c);
  aviso('frente', 1.83, 4.17, 2.98, 3.52, -0.15, 'FERRETERIA', {fondo: 0xe0a01e, tinta: 0x18160f});
  caja(6.55, 9.3, 2.8, 3.75, -0.2, 0, 'metal', 0x6fae22);
  aviso('frente', 6.58, 9.27, 3.0, 3.52, -0.21, 'Surtidora de Aves la 26', {fondo: 0x8fcb2a, tinta: 0xb3201c});
  aviso('frente', 6.58, 7.8, 3.52, 3.72, -0.21, 'Pollo Dorado', {fondo: 0x8fcb2a, tinta: 0x1c4a1a});
  aviso('frente', 8.05, 9.27, 3.52, 3.72, -0.21, 'Pollo Dorado', {fondo: 0x8fcb2a, tinta: 0x1c4a1a});
  pano('frente', 6.58, 9.27, 2.82, 3.0, -0.21, 'liso', 0x3f8a2a);

  // dark graffiti wall at the left edge
  caja(0, 0.18, 0, 2.9, -1.5, 0, 'liso', 0x2a2a2d);
  caja(0.18, 1.5, 0, 2.62, -0.06, 0, 'liso', 0x2a2a2d);
  const trazo = (z, y, dz, dy) => {
    for (const x of [0.19]) cuad([x, y, z], [x, y, z + 0.07], [x, y + dy, z + dz + 0.07], [x, y + dy, z + dz], 'liso', 0xb9b9bb);
  };
  trazo(-1.35, 0.8, 0.18, 1.1);
  trazo(-0.98, 0.8, -0.18, 1.1);
  trazo(-0.85, 0.8, 0, 1.1);
  trazo(-0.55, 0.9, -0.25, 0.9);
  trazo(-0.4, 0.8, 0, 1.1);
  trazo(-0.15, 0.8, -0.2, 1.1);

  // satellite dish and downpipe
  caja(5.85, 5.9, 6.3, 6.36, V - 0.3, V, 'metal', GRIS);
  cuad([5.62, 6.15, V - 0.3], [6.12, 6.15, V - 0.3], [6.12, 6.6, V - 0.2], [5.62, 6.6, V - 0.2], 'metal', 0x6a6a6a);
  caja(9.8, 9.88, 2.74, 5.5, -0.08, 0, 'metal', 0x8a6a35);

  // ---------- back ----------
  for (const y of [3.9, 6.7]) {
    ventana('fondo', 1.4, 3.4, y, y + 1.3, F, {vidrio: VID, marco: BLANCO, nx: 3});
    ventana('fondo', 6.4, 8.4, y, y + 1.3, F, {vidrio: VID, marco: BLANCO, nx: 3});
  }
  ventana('fondo', 1.4, 3.4, 1.1, 2.3, 18.34, {vidrio: VID, marco: BLANCO, nx: 3, saliente: 0.05});
  pano('fondo', 6.6, 7.6, 0, 2.2, 18.4, 'metal', 0x6b6f70);
}
