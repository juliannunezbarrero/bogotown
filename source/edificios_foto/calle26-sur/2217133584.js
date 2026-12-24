export const medidas = { ancho: 8.2, fondo: 17.2, alto: 12.22 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AZUL = 0x91b1df, AZUL2 = 0x7d9fd0, BLANCO = 0xe6e7e3, MURO = 0xcfcdc5;
  const VID = 0x39434d, GRIS = 0x85877f, OSC = 0x25272b;

  // ---------- Main volumes ----------
  caja(0.06, 8.14, 0, 9.45, 0.2, 17.1, 'concreto', MURO);
  caja(0, 8.2, 0, 3.2, 0, 0.2, 'liso', 0xb9c0c6);
  caja(0, 8.2, 3.2, 9.45, 0, 0.2, 'liso', AZUL);
  // fourth floor, set back behind the terrace
  caja(0.06, 8.14, 9.45, 12.0, 1.5, 17.1, 'concreto', MURO);
  caja(0.03, 8.17, 9.45, 12.0, 1.3, 1.5, 'liso', AZUL);

  // ---------- Second and third floor windows ----------
  const vanos = [[0.6, 3.4], [4.7, 7.5]];
  const pisos = [[4.65, 6.35], [7.5, 9.2]];
  for (let f = 0; f < 2; f++) {
    const y0 = pisos[f][0], y1 = pisos[f][1];
    for (let k = 0; k < 2; k++) {
      const a = vanos[k][0], b = vanos[k][1], s = 0.5;
      ventana('frente', a, a + s, y0, y1, 0, {vidrio: VID, marco: BLANCO, grosor: 0.08, ny: 2});
      ventana('frente', a + s, b - s, y0, y1, 0, {vidrio: VID, marco: BLANCO, grosor: 0.06, nx: 3});
      ventana('frente', b - s, b, y0, y1, 0, {vidrio: VID, marco: BLANCO, grosor: 0.08, ny: 2});
      caja(a - 0.08, b + 0.08, y0 - 0.1, y0, -0.1, 0, 'liso', BLANCO);
      if (f === 0) {
        // security grille on the second floor
        for (let i = 1; i < 12; i++) {
          const x = a + s + (b - a - 2 * s) * i / 12;
          caja(x - 0.012, x + 0.012, y0, y1, -0.08, 0, 'metal', 0xc9cbc8);
        }
        for (let j = 1; j < 5; j++) {
          const y = y0 + (y1 - y0) * j / 5;
          caja(a + s, b - s, y - 0.012, y + 0.012, -0.085, 0, 'metal', 0xc9cbc8);
        }
      }
    }
  }
  caja(0, 8.2, 6.68, 6.76, -0.03, 0, 'liso', AZUL2);
  // drainpipe
  caja(4.0, 4.08, 3.3, 9.45, -0.07, 0, 'metal', 0xaebfd6);

  // ---------- Terrace ----------
  caja(0, 8.2, 9.45, 9.58, -0.12, 1.3, 'liso', AZUL);
  caja(0, 0.4, 9.58, 10.35, -0.1, 0.2, 'liso', AZUL);
  caja(2.95, 3.25, 9.58, 10.35, -0.1, 0.12, 'liso', AZUL);
  caja(3.25, 4.75, 9.58, 10.12, -0.1, 0.06, 'liso', AZUL);
  caja(4.75, 5.05, 9.58, 10.35, -0.1, 0.12, 'liso', AZUL);
  caja(7.8, 8.2, 9.58, 10.35, -0.1, 0.2, 'liso', AZUL);
  caja(0.4, 2.95, 9.58, 9.72, -0.1, 0.06, 'liso', AZUL2);
  caja(5.05, 7.8, 9.58, 9.72, -0.1, 0.06, 'liso', AZUL2);
  baranda('frente', 0.4, 2.95, 9.72, 0, {alto: 0.65, color: 0xd9dcdc, cada: 0.14});
  baranda('frente', 5.05, 7.8, 9.72, 0, {alto: 0.65, color: 0xd9dcdc, cada: 0.14});
  // side parapets
  caja(0.02, 0.16, 9.58, 10.3, 0.2, 1.3, 'liso', BLANCO);
  caja(8.04, 8.18, 9.58, 10.3, 0.2, 1.3, 'liso', AZUL);
  // white posts carrying the roof
  const postes = [0.12, 3.06, 4.86, 7.98];
  for (let i = 0; i < 4; i++) {
    caja(postes[i], postes[i] + 0.09, 10.3, 12.0, -0.02, 0.07, 'metal', BLANCO);
  }
  // fourth floor openings
  ventana('frente', 0.7, 3.5, 10.0, 11.65, 1.3, {vidrio: VID, marco: BLANCO, nx: 4});
  ventana('frente', 4.0, 4.85, 9.6, 11.65, 1.3, {vidrio: 0x4b555e, marco: BLANCO, ny: 3});
  ventana('frente', 5.4, 7.1, 10.0, 11.65, 1.3, {vidrio: VID, marco: BLANCO, nx: 2});
  caja(7.4, 7.75, 10.7, 11.15, 1.1, 1.3, 'liso', BLANCO);

  // ---------- Roof ----------
  caja(0, 8.2, 12.0, 12.14, -0.55, 17.2, 'metal', 0x9a9c98);
  caja(0, 8.2, 12.0, 12.17, -0.62, -0.55, 'metal', 0x4d5155);
  for (let i = 0; i < 28; i++) {
    const x = 0.08 + i * 0.295;
    caja(x, x + 0.07, 12.14, 12.2, -0.6, 17.2, 'metal', 0x8b8e8b);
  }
  pano('frente', 0.05, 8.15, 11.88, 12.0, 1.28, 'liso', BLANCO);

  // ---------- Projecting ground floor ----------
  caja(0, 8.2, 0, 0.12, -1.15, 0, 'concreto', 0x8f8d87);
  // doors and window behind the gates
  ventana('frente', 0.5, 2.7, 0.9, 2.7, 0, {vidrio: 0x2e363d, marco: BLANCO, nx: 4});
  caja(2.95, 3.4, 0.12, 2.5, -0.05, 0, 'metal', 0x6c7378);
  ventana('frente', 7.0, 7.9, 0.12, 2.6, 0, {vidrio: 0x2e363d, marco: BLANCO, ny: 3});

  const reja = (a, b, n) => {
    caja(a, a + 0.09, 0.1, 2.95, -1.12, -1.03, 'metal', BLANCO);
    caja(b - 0.09, b, 0.1, 2.95, -1.12, -1.03, 'metal', BLANCO);
    caja(a, b, 0.12, 0.65, -1.09, -1.05, 'metal', 0xd8d9d3);
    caja(a, b, 1.5, 1.57, -1.11, -1.04, 'metal', BLANCO);
    caja(a, b, 2.5, 2.57, -1.11, -1.04, 'metal', BLANCO);
    caja(a, b, 2.87, 2.95, -1.11, -1.04, 'metal', BLANCO);
    for (let i = 1; i < n; i++) {
      const x = a + (b - a) * i / n;
      caja(x - 0.02, x + 0.02, 0.6, 2.9, -1.095, -1.055, 'metal', BLANCO);
    }
  };
  reja(0.02, 1.4, 11);
  // solid door with stickers
  caja(1.4, 2.25, 0.1, 2.5, -1.1, -1.04, 'metal', 0xdcdcd5);
  caja(1.4, 2.25, 2.5, 2.95, -1.1, -1.04, 'metal', BLANCO);
  pano('frente', 1.55, 1.85, 1.3, 1.75, -1.115, 'liso', 0x9a9a94);
  pano('frente', 1.8, 2.1, 1.85, 2.2, -1.115, 'liso', 0xb98f86);
  pano('frente', 1.6, 2.0, 0.6, 1.05, -1.115, 'liso', 0xb7b9b3);
  reja(2.25, 3.4, 9);
  reja(6.85, 8.18, 11);
  // side enclosures
  caja(0.02, 0.1, 0.1, 2.95, -1.03, 0, 'liso', 0xd2d3cd);
  caja(8.1, 8.18, 0.1, 2.95, -1.03, 0, 'liso', 0xd2d3cd);

  // dark wall with graffiti lettering
  caja(3.4, 6.85, 0.1, 2.95, -1.12, -0.95, 'liso', OSC);
  const g = (pts, z, c) => cuad(
    [pts[0], pts[1], z], [pts[2], pts[3], z], [pts[4], pts[5], z], [pts[6], pts[7], z], 'liso', c);
  g([3.5, 0.3, 6.7, 0.25, 6.75, 1.0, 3.5, 0.85], -1.13, 0x7a4f86);
  g([3.5, 1.7, 4.2, 2.5, 4.9, 2.6, 4.1, 1.4], -1.13, 0xd87fae);
  g([5.7, 1.9, 6.6, 1.5, 6.7, 2.5, 6.0, 2.7], -1.13, 0x79b266);
  g([6.1, 0.6, 6.7, 0.5, 6.7, 1.5, 6.2, 1.6], -1.135, 0xd87fae);
  // P
  g([3.65, 0.45, 3.98, 0.45, 4.1, 2.3, 3.7, 2.3], -1.14, 0xe4e4e8);
  g([3.7, 1.25, 4.5, 1.4, 4.55, 2.2, 3.75, 2.35], -1.142, 0xe4e4e8);
  g([4.02, 1.6, 4.28, 1.65, 4.28, 1.95, 4.05, 2.0], -1.146, 0x55586a);
  // E
  g([4.65, 0.5, 4.95, 0.5, 4.95, 2.2, 4.65, 2.15], -1.14, 0xdadbe2);
  for (let i = 0; i < 3; i++) {
    g([4.9, 0.5 + i * 0.67, 5.35, 0.55 + i * 0.67, 5.35, 0.85 + i * 0.67, 4.9, 0.82 + i * 0.67], -1.14, 0xdadbe2);
  }
  // K
  g([5.5, 0.5, 5.78, 0.5, 5.78, 2.25, 5.5, 2.25], -1.14, 0xe4e4e8);
  g([5.75, 1.2, 6.2, 2.2, 6.5, 2.15, 5.85, 1.0], -1.142, 0xe4e4e8);
  g([5.75, 1.4, 6.25, 0.45, 6.55, 0.5, 5.95, 1.6], -1.144, 0xe4e4e8);

  // corrugated canopy
  caja(0, 8.2, 2.95, 3.05, -1.15, 0, 'metal', 0x6e706b);
  inclinado(0, 8.2, 3.05, -1.42, 3.42, 0, 'metal', GRIS);
  inclinado(0, 8.2, 2.99, -1.42, 3.05, 0, 'metal', 0x5d5f5b);
  caja(0, 8.2, 2.97, 3.07, -1.45, -1.38, 'metal', 0x77796f);
  for (let i = 0; i < 28; i++) {
    const x = 0.08 + i * 0.295;
    inclinado(x, x + 0.08, 3.075, -1.42, 3.445, 0, 'metal', 0xa3a59b);
  }
  cuad([0, 3.0, -1.42], [0, 3.0, 0], [0, 3.42, 0], [0, 3.05, -1.42], 'metal', GRIS);
  cuad([8.2, 3.0, -1.42], [8.2, 3.0, 0], [8.2, 3.42, 0], [8.2, 3.05, -1.42], 'metal', GRIS);

  // ---------- Left party wall: weathered plaster and old gable outline ----------
  const L = 0.035;
  cuad([L, 4.4, 0.7], [L, 4.4, 8.2], [L, 6.8, 8.2], [L, 5.4, 0.7], 'ladrillo', 0x94785f);
  cuad([L, 4.4, 8.2], [L, 4.4, 16.6], [L, 5.3, 16.6], [L, 6.8, 8.2], 'ladrillo', 0x94785f);
  cuad([0.02, 5.36, 0.6], [0.02, 6.8, 8.2], [0.02, 6.93, 8.2], [0.02, 5.49, 0.6], 'concreto', 0x6f6257);
  cuad([0.02, 6.8, 8.2], [0.02, 5.26, 16.7], [0.02, 5.39, 16.7], [0.02, 6.93, 8.2], 'concreto', 0x6f6257);
  pano('izq', 0.7, 16.6, 0, 4.4, L, 'concreto', 0xd9d6cc);
  pano('izq', 3.6, 6.0, 3.1, 4.6, 0.025, 'ladrillo', 0x866650);
  // floor slab lines and stains
  pano('izq', 0.2, 17.1, 9.38, 9.5, L, 'concreto', 0xb3b1aa);
  pano('izq', 0.2, 17.1, 7.05, 7.14, L, 'concreto', 0xbbb9b1);
  for (let i = 0; i < 8; i++) {
    const z = 2.2 + i * 1.9, h = 0.7 + ((i * 3) % 5) * 0.25;
    pano('izq', z, z + 0.3 + (i % 3) * 0.15, 9.38 - h, 9.38, 0.045, 'concreto', 0xbdbab1);
  }
  // mural high up near the front
  pano('izq', 1.55, 4.6, 9.7, 11.7, 0.04, 'liso', 0xa9acae);
  cuad([0.025, 9.8, 1.8], [0.025, 10.1, 3.0], [0.025, 11.5, 2.7], [0.025, 11.2, 1.7], 'liso', 0x646a73);
  cuad([0.025, 9.9, 3.1], [0.025, 9.8, 4.3], [0.025, 11.0, 4.4], [0.025, 11.5, 3.4], 'liso', 0x7b6f78);
  cuad([0.015, 10.3, 2.1], [0.015, 10.5, 3.9], [0.015, 10.8, 3.8], [0.015, 10.9, 2.2], 'liso', 0xd8d8d4);

  // ---------- Right party wall ----------
  pano('der', 0.2, 17.1, 9.38, 9.5, 8.165, 'concreto', 0xb3b1aa);
  pano('der', 0.2, 17.1, 6.65, 6.75, 8.165, 'concreto', 0xb9b7af);

  // ---------- Back (inferred) ----------
  for (let f = 0; f < 4; f++) {
    const y = [1.0, 4.65, 7.5, 10.1][f];
    ventana('fondo', 1.0, 3.0, y, y + 1.4, 17.1, {vidrio: VID, marco: BLANCO, nx: 3});
    ventana('fondo', 5.2, 7.2, y, y + 1.4, 17.1, {vidrio: VID, marco: BLANCO, nx: 3});
  }
  caja(4.0, 4.1, 0, 12.0, 17.1, 17.18, 'metal', 0x9fa3a3);
}
