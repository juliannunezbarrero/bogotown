export const medidas = { ancho: 33, fondo: 9, alto: 7.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd9dcdd, JUNTA = 0xbfc4c7, AZUL = 0x2563b4, OSCURO = 0x45474c,
        NEGRO = 0x2b2c30, PANEL = 0xeceded, AMAR = 0xd3a526, ROJO = 0xcf2f3c,
        TINTA = 0x1c2f86, VID = 0x33424d, GRIS = 0x8d9296;
  const ZW = 2.4;   // high store wall
  const ZB = 1.7;   // recessed wall under the canopy
  const H = 7.05, HP = 7.3;

  // ---------- Main massing (L-shaped back) ----------
  caja(0, 13.1, 0, H, ZW, 7, 'liso', BLANCO);
  caja(13.1, 33, 0, H, ZW, 9, 'liso', BLANCO);

  // Parapets
  caja(0, 33, H, HP, ZW, ZW + 0.2, 'liso', BLANCO);
  caja(0, 0.2, H, HP, ZW + 0.2, 7, 'liso', BLANCO);
  caja(0.2, 13.1, H, HP, 6.8, 7, 'liso', BLANCO);
  caja(13.1, 13.3, H, HP, 6.8, 9, 'liso', BLANCO);
  caja(13.3, 33, H, HP, 8.8, 9, 'liso', BLANCO);
  caja(32.8, 33, H, HP, ZW + 0.2, 8.8, 'liso', BLANCO);
  caja(0, 33, HP, HP + 0.06, ZW - 0.05, ZW + 0.22, 'metal', 0xb4babe);

  // Metal roof, seams, skylights and vents
  techo(0.2, 13.1, ZW + 0.2, 6.8, H + 0.02, 'metal', 0xb3b8bb);
  techo(13.1, 32.8, ZW + 0.2, 6.8, H + 0.02, 'metal', 0xb3b8bb);
  techo(13.3, 32.8, 6.8, 8.8, H + 0.02, 'metal', 0xb3b8bb);
  for (let x = 1.2; x < 32.5; x += 1.2) {
    caja(x, x + 0.06, H, H + 0.08, ZW + 0.2, x > 13.3 ? 8.8 : 6.8, 'metal', 0x9fa5a9);
  }
  for (let i = 0; i < 5; i++) {
    const x = 3.7 + i * 6;
    caja(x, x + 0.95, H, H + 0.1, 3.4, 6.2, 'vidrio', 0xb9c9d0);
  }
  for (let i = 0; i < 8; i++) {
    const x = 2 + i * 4.1;
    caja(x, x + 0.25, HP - 0.2, HP + 0.1, ZW + 0.05, ZW + 0.3, 'metal', GRIS);
  }

  // ---------- Vertical cladding joints ----------
  for (let x = 1.1; x < 32.9; x += 1.1) {
    pano('frente', x, x + 0.035, 5.75, HP, ZW - 0.015, 'liso', JUNTA);
    pano('fondo', x, x + 0.035, 0.5, HP, (x > 13.05 ? 9 : 7) + 0.015, 'liso', JUNTA);
  }
  for (let z = 3.2; z < 8.9; z += 1.1) {
    if (z < 6.9) pano('izq', z, z + 0.035, 0.5, HP, -0.015, 'liso', JUNTA);
    pano('der', z, z + 0.035, 0.5, HP, 33, 'liso', JUNTA);
  }

  // ---------- Blue band and white trim ----------
  caja(2.9, 33, 3.88, 5.72, ZW - 0.15, ZW, 'liso', AZUL);
  caja(2.9, 33, 3.68, 3.88, ZW - 0.18, ZW, 'liso', 0xf0f1f1);
  caja(2.9, 33, 3.56, 3.68, ZW - 0.16, ZW, 'liso', AZUL);
  for (let x = 14.4; x < 32.9; x += 1.1) {
    pano('frente', x, x + 0.03, 3.9, 5.7, ZW - 0.16, 'liso', 0x1f569f);
  }

  // ---------- HOMECENTER sign ----------
  caja(3.7, 13.75, 3.95, 5.68, ZW - 0.24, ZW - 0.1, 'liso', 0xf3f4f4);
  const zs = ZW - 0.26;
  aviso('frente', 5.85, 13.45, 4.72, 5.62, zs, 'HOMECENTER', {fondo: 0xf3f4f4, tinta: TINTA});
  aviso('frente', 8.75, 11.1, 4.08, 4.68, zs, 'SODIMAC', {fondo: 0xf3f4f4, tinta: 0xc3272f});
  aviso('frente', 11.15, 13.45, 4.08, 4.68, zs, 'corona', {fondo: 0xf3f4f4, tinta: TINTA});
  // Little house logo
  caja(3.95, 5.5, 4.1, 4.95, ZW - 0.3, ZW - 0.2, 'liso', 0x20242c);
  const zl = ZW - 0.32;
  cuad([4.02, 4.18, zl], [4.62, 4.18, zl], [4.62, 4.88, zl], [4.02, 4.88, zl], 'liso', 0xc92f35);
  cuad([4.7, 4.18, zl], [5.43, 4.18, zl], [5.43, 4.88, zl], [4.7, 4.88, zl], 'liso', 0xf4f4f2);
  cuad([4.02, 4.9, zl], [4.62, 4.9, zl], [4.38, 5.45, zl], [4.3, 5.45, zl], 'liso', 0xf0c22e);
  cuad([4.62, 4.9, zl], [5.68, 4.9, zl], [5.3, 5.55, zl], [4.33, 5.55, zl], 'liso', 0x2450a8);

  // ---------- Promotional banner ----------
  caja(22.25, 25.85, 3.92, 5.45, ZW - 0.23, ZW - 0.1, 'liso', 0xe6e2da);
  pano('frente', 22.35, 24.75, 4.0, 5.37, ZW - 0.245, 'liso', 0xe99a4f);
  aviso('frente', 22.5, 24.6, 4.95, 5.3, ZW - 0.26, 'TEMPORADA', {fondo: 0xe99a4f, tinta: 0xffffff});
  aviso('frente', 22.5, 24.6, 4.45, 4.95, ZW - 0.26, 'DE CASA', {fondo: 0xe99a4f, tinta: 0xffffff});
  pano('frente', 22.7, 24.4, 4.12, 4.35, ZW - 0.26, 'liso', 0xf4e6cc);
  pano('frente', 24.75, 25.75, 4.0, 5.37, ZW - 0.245, 'liso', 0x7c8fa5);
  pano('frente', 24.95, 25.25, 4.0, 5.1, ZW - 0.26, 'liso', 0x3c4d66);
  pano('frente', 25.4, 25.62, 4.0, 4.75, ZW - 0.26, 'liso', 0xd8d3c8);

  // ---------- Low front volume with dark canopy ----------
  caja(0, 33, 0, 2.5, ZB, ZW, 'liso', PANEL);
  caja(0, 33, 2.42, 3.4, 0.2, ZW, 'liso', OSCURO);
  caja(0, 33, 2.36, 3.5, 0, 0.2, 'liso', OSCURO);
  caja(0, 33, 3.5, 3.55, 0, 0.25, 'metal', 0x6d7075);
  techo(0, 33, 0.25, ZW - 0.2, 3.41, 'metal', 0x77797d);
  for (let x = 2.2; x < 32.9; x += 2.2) {
    pano('frente', x, x + 0.03, 2.38, 3.48, -0.012, 'liso', 0x36383c);
  }
  // Side returns and front posts
  caja(0, 0.15, 0, 2.42, 0.2, ZB, 'liso', OSCURO);
  caja(32.85, 33, 0, 2.42, 0.2, ZB, 'liso', OSCURO);
  const postes = [0.15, 3.4, 9.2, 12.4, 17.2, 21.2, 25.1, 29, 32.65];
  for (const x of postes) caja(x, x + 0.18, 0, 2.42, 0.25, 0.43, 'metal', NEGRO);

  // CAR CENTER sign over the fascia
  caja(12.6, 15.75, 2.42, 3.62, -0.12, 0.05, 'liso', NEGRO);
  caja(12.75, 13.75, 3.2, 3.42, -0.18, -0.1, 'liso', ROJO);
  caja(12.75, 12.98, 2.65, 3.42, -0.18, -0.1, 'liso', ROJO);
  caja(12.75, 13.75, 2.65, 2.85, -0.18, -0.1, 'liso', ROJO);
  caja(13.15, 13.75, 2.95, 3.08, -0.18, -0.1, 'liso', ROJO);
  aviso('frente', 13.85, 15.65, 3.0, 3.52, -0.14, 'CAR', {fondo: NEGRO, tinta: 0xffffff});
  aviso('frente', 13.85, 15.65, 2.52, 2.98, -0.14, 'CENTER', {fondo: NEGRO, tinta: 0xffffff});

  // Dark low wall, open at the entrance
  caja(0, 21.2, 0, 0.88, 0.05, 0.25, 'liso', OSCURO);
  caja(25.3, 33, 0, 0.88, 0.05, 0.25, 'liso', OSCURO);
  caja(0, 21.2, 0.88, 0.93, 0.03, 0.27, 'metal', 0x65686c);
  caja(25.3, 33, 0.88, 0.93, 0.03, 0.27, 'metal', 0x65686c);

  // ---------- Shopfront bays under the canopy ----------
  const op = {vidrio: VID, marco: 0x55595e};
  ventana('frente', 0.5, 3.2, 0.5, 2.3, ZB, {...op, nx: 3});
  ventana('frente', 3.6, 9.1, 0.3, 2.3, ZB, {...op, nx: 5});

  // Yellow racking
  const estante = (a, b, n) => {
    const w = (b - a) / n;
    for (let i = 0; i <= n; i++) {
      const x = a + i * w;
      caja(x - 0.04, x + 0.04, 0, 2.42, 0.95, 1.05, 'metal', AMAR);
    }
    for (const y of [0.95, 1.4, 1.85, 2.25]) {
      caja(a, b, y, y + 0.08, 0.93, 1.07, 'metal', AMAR);
    }
    for (let i = 0; i < n; i++) {
      const x = a + i * w;
      caja(x + 0.12, x + w * 0.7, 1.48, 1.72, 0.98, 1.3, 'liso', i % 2 ? 0x3b3d42 : 0x8a7a55);
      caja(x + 0.1, x + w - 0.12, 1.03, 1.25, 0.98, 1.3, 'liso', i % 2 ? 0x6f7479 : 0x33353a);
    }
  };
  estante(3.7, 9.05, 5);
  estante(26.6, 30.2, 3);

  // White panels with small high windows
  for (let i = 0; i < 4; i++) {
    const x = 9.5 + i * 1.33;
    pano('frente', x - 0.05, x - 0.02, 0, 2.4, ZB - 0.012, 'liso', 0xb4b8ba);
    if (i !== 2) ventana('frente', x + 0.25, x + 0.95, 1.8, 2.25, ZB, op);
  }
  // Red poster panel
  caja(14.9, 16.4, 0, 2.38, 0.5, 0.62, 'liso', ROJO);
  aviso('frente', 15.0, 16.3, 1.45, 2.0, 0.48, 'CAR CENTER', {fondo: ROJO, tinta: 0xffffff});
  pano('frente', 15.1, 16.2, 1.2, 1.28, 0.48, 'liso', 0xf0d9da);

  ventana('frente', 17.5, 21.0, 0.7, 2.3, ZB, {...op, nx: 4});

  // Glazed entrance
  ventana('frente', 21.45, 22.6, 0.05, 2.32, ZB, {...op, nx: 2, ny: 2});
  ventana('frente', 22.7, 23.95, 0.03, 2.32, ZB, {vidrio: 0x26323b, marco: 0x9aa0a4, nx: 2});
  ventana('frente', 24.05, 25.05, 0.05, 2.32, ZB, {...op, nx: 2, ny: 2});
  caja(21.38, 22.55, 0, 0.06, 0.1, 0.3, 'concreto', 0x9a9a96);
  baranda('frente', 21.38, 22.55, 0.06, 0.2, {alto: 0.9, color: 0x9aa0a4, cada: 0.25});
  caja(24.1, 25.1, 0, 0.06, 0.1, 0.3, 'concreto', 0x9a9a96);
  baranda('frente', 24.1, 25.1, 0.06, 0.2, {alto: 0.9, color: 0x9aa0a4, cada: 0.25});

  // Right-hand service bays
  ventana('frente', 26.5, 30.3, 0.3, 2.3, ZB, {...op, nx: 4});
  caja(25.45, 26.35, 0, 2.38, 0.5, 0.62, 'liso', ROJO);
  aviso('frente', 25.5, 26.3, 1.4, 1.8, 0.48, 'BATERIAS', {fondo: ROJO, tinta: 0xffffff});
  caja(30.5, 32.4, 0, 2.38, 0.5, 0.62, 'liso', NEGRO);
  aviso('frente', 30.6, 32.3, 1.35, 1.85, 0.48, 'Bateriacar', {fondo: NEGRO, tinta: 0xffffff});
  pano('frente', 30.5, 30.62, 0.95, 2.38, 0.48, 'liso', ROJO);

  // ---------- Sides and back ----------
  pano('izq', ZW, 7, 0, 0.5, -0.02, 'concreto', 0x8f9190);
  pano('der', ZW, 9, 0, 0.5, 33, 'concreto', 0x8f9190);
  pano('fondo', 0, 13, 0, 0.5, 7.02, 'concreto', 0x8f9190);
  pano('fondo', 13.1, 33, 0, 0.5, 9, 'concreto', 0x8f9190);
  // Loading shutters and service door at the back
  for (const x of [17, 24]) {
    caja(x, x + 3.4, 0, 3.4, 8.9, 8.98, 'metal', GRIS);
    pano('fondo', x, x + 3.4, 0, 3.4, 8.995, 'metal', GRIS);
  }
  caja(5, 6.1, 0, 2.2, 6.95, 7.04, 'metal', 0x5a6066);
  for (let i = 0; i < 3; i++) {
    ventana('fondo', 1.2 + i * 4, 3.2 + i * 4, 4.9, 5.6, 7, {...op, nx: 2});
  }
}
