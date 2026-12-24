export const medidas = { ancho: 13.0, fondo: 20.4, alto: 5.62 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xd3d0c6, BL2 = 0xc2beb2, CON = 0x9c988c, REJA = 0xc9cac6, OSC = 0x34383a;
  const LAD = 0x9a5a43, JUNTA = 0xa19d92, TEJA = 0x75665a;

  // Ground slab of the whole lot
  caja(0, 13, 0, 0.08, 0, 20.4, 'concreto', 0x8d897f);

  // ---------- Rear warehouse ----------
  caja(0, 13, 0, 3.8, 8, 20.35, 'concreto', CON);
  caja(0, 0.2, 3.8, 5.05, 8, 20.35, 'concreto', CON);
  caja(12.8, 13, 3.8, 5.05, 8, 20.35, 'concreto', CON);
  inclinado(0.2, 12.8, 3.82, 8, 4.95, 14.2, 'metal', TEJA);
  inclinado(0.2, 12.8, 4.95, 14.2, 3.82, 20.35, 'metal', TEJA);
  caja(0.2, 12.8, 4.88, 5.0, 14.1, 14.3, 'metal', 0x685b51);
  for (let i = 0; i < 4; i++) {
    const a = 1.2 + i * 3;
    ventana('fondo', a, a + 1.6, 2.2, 3.2, 20.35, {vidrio: 0x3c4749, marco: 0x77787a, saliente: 0.04, nx: 3});
  }
  // Warehouse wall facing the yard
  caja(0.2, 5, 3.6, 3.85, 7.75, 8, 'liso', 0x6d5a4d);
  ventana('frente', 0.9, 2.3, 2.0, 3.1, 8, {vidrio: 0x3a4548, marco: 0xb9b8b1, nx: 2});
  ventana('frente', 2.8, 4.2, 2.0, 3.1, 8, {vidrio: 0x3a4548, marco: 0xb9b8b1, nx: 2});

  // ---------- Left yard: party wall, white gate and upper grille ----------
  caja(0, 0.15, 0, 2.6, 2.6, 8, 'concreto', CON);
  caja(0.1, 5, 0.08, 2.5, 2.62, 2.7, 'metal', 0xc6c8c6);
  for (let i = 0; i < 14; i++) {
    const y = 0.25 + i * 0.16;
    pano('frente', 0.15, 4.95, y, y + 0.035, 2.61, 'metal', 0x9fa2a1);
  }
  for (const x of [0.05, 1.68, 3.3, 4.9]) caja(x, x + 0.1, 0.08, 2.6, 2.54, 2.72, 'metal', REJA);
  caja(0.05, 5, 2.5, 2.62, 2.56, 2.72, 'metal', 0x8c8f8e);
  for (const y of [3.45, 4.35]) caja(0.05, 5, y, y + 0.06, 2.61, 2.67, 'metal', REJA);
  for (let i = 0; i <= 32; i++) {
    const x = 0.06 + i * 0.152;
    caja(x, x + 0.03, 2.6, 4.6, 2.625, 2.655, 'metal', REJA);
  }

  // ---------- "Quimica Alemana" block ----------
  caja(5, 9.2, 0, 4.0, 3.3, 8, 'concreto', BL2);
  caja(5, 9.2, 2.6, 5.3, 2.5, 3.3, 'concreto', BL);
  // Side walls and roof falling toward the back
  cuad([5, 3.98, 3.3], [5, 3.98, 8], [5, 4.15, 8], [5, 5.3, 3.3], 'concreto', BL2);
  cuad([9.2, 3.98, 3.3], [9.2, 3.98, 8], [9.2, 4.15, 8], [9.2, 5.3, 3.3], 'concreto', BL2);
  inclinado(5, 9.2, 5.1, 3.3, 4.02, 8, 'metal', 0x827d74);
  // Piers with block coursing
  caja(5, 5.35, 0, 2.6, 2.5, 3.3, 'concreto', BL);
  caja(8.7, 9.2, 0, 2.6, 2.5, 3.3, 'concreto', BL);
  caja(8.8, 9.25, 0.08, 5.35, 2.4, 2.9, 'concreto', BL);
  for (let i = 1; i < 14; i++) {
    const y = i * 0.38;
    pano('frente', 8.8, 9.25, y, y + 0.025, 2.39, 'liso', JUNTA);
    pano('der', 2.4, 2.9, y, y + 0.025, 9.26, 'liso', JUNTA);
  }
  // Parapet caps
  caja(5, 9.25, 5.3, 5.38, 2.42, 2.95, 'concreto', 0xaaa69b);
  caja(8.72, 9.33, 5.35, 5.6, 2.34, 2.98, 'concreto', 0xb9b5aa);
  caja(4.95, 5.3, 5.3, 5.5, 2.4, 2.95, 'concreto', 0xb9b5aa);
  // Weathering on the side wall, downpipe
  caja(4.92, 5, 0.08, 5.2, 2.75, 2.85, 'metal', 0x77766f);

  // Signs
  caja(5.25, 8.78, 4.3, 5.22, 2.4, 2.5, 'metal', 0x4c3433);
  pano('frente', 5.32, 8.71, 4.37, 5.15, 2.39, 'liso', 0xd5d5d1);
  aviso('frente', 5.6, 8.45, 4.68, 5.13, 2.38, 'Cosméticos', {fondo: 0xd5d5d1, tinta: 0x444547});
  aviso('frente', 5.8, 8.25, 4.39, 4.67, 2.38, 'para tu belleza', {fondo: 0xd5d5d1, tinta: 0x444547});
  caja(5.3, 8.78, 3.32, 4.24, 2.4, 2.5, 'metal', 0x4c3433);
  pano('frente', 5.37, 8.71, 3.39, 4.17, 2.39, 'liso', 0xe2e3e0);
  aviso('frente', 5.42, 8.66, 3.41, 3.8, 2.38, 'QUIMICA ALEMANA', {fondo: 0xe2e3e0, tinta: 0x17181a});
  // Round eagle emblem
  const cx = 7.04, cy = 3.98;
  const disco = (r, z, c) => {
    const n = 12;
    for (let i = 0; i < n; i += 2) {
      const q = k => [cx + r * Math.cos(k * 2 * Math.PI / n), cy + r * Math.sin(k * 2 * Math.PI / n), z];
      cuad([cx, cy, z], q(i), q(i + 1), q(i + 2), 'liso', c);
    }
  };
  disco(0.18, 2.375, 0x222325);
  disco(0.15, 2.37, 0xe2e3e0);
  pano('frente', cx - 0.03, cx + 0.03, cy - 0.11, cy + 0.12, 2.363, 'liso', 0x222325);
  cuad([cx - 0.12, cy + 0.08, 2.363], [cx, cy + 0.03, 2.363], [cx, cy - 0.05, 2.363], [cx - 0.09, cy - 0.06, 2.363], 'liso', 0x222325);
  cuad([cx + 0.12, cy + 0.08, 2.363], [cx, cy + 0.03, 2.363], [cx, cy - 0.05, 2.363], [cx + 0.09, cy - 0.06, 2.363], 'liso', 0x222325);
  // Small plate and lamp on the white band
  caja(5.75, 5.93, 2.95, 3.08, 2.46, 2.5, 'liso', 0x3d4f80);

  // Recessed ground floor: door and barred shop window
  ventana('frente', 5.42, 6.35, 0.1, 2.45, 3.3, {vidrio: 0x2b3133, marco: 0xd0d0ca, ny: 2});
  ventana('frente', 6.45, 8.65, 0.45, 2.45, 3.3, {vidrio: 0x30383a, marco: 0xd0d0ca, nx: 3});
  caja(6.4, 8.7, 0.08, 0.45, 3.1, 3.3, 'ladrillo', LAD);
  for (let i = 0; i < 15; i++) {
    const x = 6.5 + i * 0.15;
    caja(x, x + 0.025, 0.4, 2.6, 3.12, 3.145, 'metal', REJA);
  }
  caja(6.4, 8.7, 1.45, 1.5, 3.11, 3.15, 'metal', REJA);

  // Access ramp with brick edges
  inclinado(5.5, 6.4, 0.09, 0.6, 0.3, 2.5, 'concreto', 0x8f8a80);
  caja(5.5, 6.4, 0.08, 0.3, 2.5, 3.2, 'concreto', 0x8f8a80);
  for (let i = 0; i < 5; i++) {
    const z = 0.6 + i * 0.38;
    caja(5.38, 5.5, 0.08, 0.25 + i * 0.07, z, z + 0.38, 'ladrillo', LAD);
    caja(6.4, 6.52, 0.08, 0.25 + i * 0.07, z, z + 0.38, 'ladrillo', LAD);
  }

  // ---------- Right glazed wing ----------
  caja(9.2, 13, 0, 4.3, 3.4, 8, 'concreto', 0xa9a69c);
  techo(9.2, 13, 3.4, 8, 4.32, 'concreto', 0x7e7c75);
  caja(9.2, 13, 4.3, 4.5, 3.4, 3.6, 'concreto', 0xb5b2a8);
  caja(12.75, 13, 0, 4.7, 2.6, 8, 'concreto', 0xaaa79d);
  for (let i = 1; i < 12; i++) {
    pano('frente', 12.75, 13, i * 0.38, i * 0.38 + 0.025, 2.59, 'liso', 0x85837b);
  }
  caja(9.2, 12.75, 0.08, 0.5, 3.2, 3.4, 'concreto', BL2);
  ventana('frente', 9.3, 10.95, 0.5, 2.85, 3.4, {vidrio: 0x465457, marco: 0x9da2a1});
  ventana('frente', 11.0, 12.7, 0.5, 2.85, 3.4, {vidrio: 0x465457, marco: 0x9da2a1});
  // Ventilation grille
  caja(9.25, 12.75, 2.9, 3.3, 3.32, 3.4, 'metal', 0x656a69);
  for (let i = 0; i < 26; i++) {
    const x = 9.3 + i * 0.133;
    pano('frente', x, x + 0.06, 2.95, 3.25, 3.31, 'metal', 0xa6aaa8);
  }
  // Horizontal tubes across the top
  for (let i = 0; i < 4; i++) {
    const y = 3.42 + i * 0.25;
    caja(9.2, 12.75, y, y + 0.14, 3.15, 3.4, 'metal', 0x8b9492);
    pano('frente', 9.25, 12.75, y + 0.09, y + 0.14, 3.14, 'metal', 0xb1b8b5);
  }

  // ---------- Street fence ----------
  caja(0, 3.0, 0.08, 0.4, 0.03, 0.25, 'ladrillo', LAD);
  for (const x of [0, 1.5, 3.0, 5.85, 9.0]) {
    caja(x, x + 0.1, 0.08, 2.5, 0.06, 0.16, 'metal', REJA);
  }
  caja(0, 3.1, 0.45, 0.52, 0.08, 0.14, 'metal', REJA);
  caja(3.1, 9.1, 0.18, 0.26, 0.08, 0.14, 'metal', REJA);
  caja(0, 9.1, 2.1, 2.18, 0.08, 0.14, 'metal', REJA);
  for (let i = 0; i < 56; i++) {
    const x = 0.12 + i * 0.16;
    const y0 = x < 3.05 ? 0.4 : 0.15;
    caja(x, x + 0.035, y0, 2.4, 0.09, 0.125, 'metal', REJA);
  }
  // Side return of the fence to the building
  for (const y of [0.18, 2.1]) caja(9.03, 9.09, y, y + 0.07, 0.1, 2.45, 'metal', REJA);
  for (let i = 0; i < 14; i++) {
    const z = 0.25 + i * 0.16;
    caja(9.045, 9.08, 0.08, 2.4 + i * 0.045, z, z + 0.035, 'metal', REJA);
  }
}
