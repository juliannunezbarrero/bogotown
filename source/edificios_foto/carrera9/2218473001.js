export const medidas = { ancho: 14.0, fondo: 35.9, alto: 7.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa9654a, BR2 = 0x96553e, BL = 0xe4e2dc, GR = 0x8d9296, VD = 0x1f6b54, VD2 = 0x185543;
  const VI = 0x33424c, MB = 0xeeeeea, CO = 0xb5aea2;
  const h = (n) => { const s = Math.sin(n * 127.1 + 11.7) * 43758.5453; return s - Math.floor(s); };

  // ---------- paved forecourt and base (ties the whole lot together) ----------
  caja(0.05, 13.95, 0, 0.06, 0.0, 13.2, 'ladrillo', 0xa58272);
  caja(0.05, 13.95, 0, 0.06, 23.8, 35.8, 'concreto', 0x9c978c);

  // ---------- perimeter walls ----------
  caja(0.0, 0.2, 0, 2.6, 0.0, 35.85, 'ladrillo', BR2);
  caja(13.8, 14.0, 0, 2.6, 0.0, 35.85, 'ladrillo', BR2);
  caja(0.2, 13.8, 0, 2.6, 35.65, 35.85, 'ladrillo', BR2);

  // ---------- green metal gate ----------
  const postes = [0.2, 1.75, 4.65, 7.5];
  for (const x of postes) caja(x, x + 0.18, 0, 2.85, 0.0, 0.18, 'metal', VD2);
  for (let k = 0; k < 3; k++) {
    const a = postes[k] + 0.18, b = postes[k + 1];
    caja(a, b, 0.06, 0.95, 0.06, 0.12, 'metal', VD);
    caja(a, b, 0.95, 1.05, 0.04, 0.15, 'metal', VD2);
    caja(a, b, 2.62, 2.76, 0.04, 0.15, 'metal', VD2);
    const n = Math.round((b - a) / 0.27);
    for (let i = 0; i < n; i++) {
      const c = a + (i + 0.5) * (b - a) / n;
      caja(c - 0.075, c + 0.075, 1.05, 2.62, 0.07, 0.11, 'metal', VD);
    }
  }
  caja(3.75, 4.3, 1.62, 1.82, 0.02, 0.08, 'liso', 0xb03a35);
  caja(5.05, 5.35, 1.5, 1.95, 0.0, 0.08, 'liso', 0xe2dcc0);

  // ---------- creeper-covered front wall with brick piers ----------
  caja(7.68, 13.8, 0, 2.6, 0.05, 0.25, 'ladrillo', BR2);
  caja(8.3, 13.4, 0.0, 2.95, -0.12, 0.5, 'liso', 0x35422a);
  for (const x of [7.68, 10.65, 13.4]) {
    caja(x, x + 0.6, 0, 2.5, -0.32, 0.3, 'ladrillo', 0xb0644c);
  }
  caja(7.68, 14.0, 2.45, 3.0, -0.3, 0.5, 'liso', 0x40502f);
  const verdes = [0x3f5230, 0x4d6636, 0x5d7a3c, 0x34452b, 0x56683a];
  for (let i = 0; i < 120; i++) {
    const x = 8.35 + h(i) * 4.6, y = 0.1 + h(i + 200) * 2.3;
    if (x > 10.25 && x < 11.25) continue;
    const s = 0.18 + h(i + 400) * 0.25;
    caja(x, x + s, y, y + s, -0.14 - h(i + 600) * 0.12, 0.0, 'liso', verdes[i % 5]);
  }
  for (let i = 0; i < 60; i++) {
    const x = 7.7 + h(i + 800) * 5.85, s = 0.25 + h(i + 900) * 0.2;
    caja(x, x + s, 2.6, 3.02 + h(i + 1000) * 0.25, -0.33 - h(i + 1100) * 0.08, 0.2 + h(i + 1200) * 0.35, 'liso', verdes[(i * 3) % 5]);
  }
  for (let i = 0; i < 170; i++) {
    const x = 7.75 + h(i + 1300) * 6.1, y = 2.48 + h(i + 1500) * 0.45;
    caja(x, x + 0.08, y, y + 0.07, -0.44, -0.28, 'liso', i % 4 ? 0xf1edf2 : 0xdcc6d6);
  }
  for (let i = 0; i < 70; i++) {
    const x = 8.35 + h(i + 1700) * 4.9, y = 1.5 + h(i + 1800) * 0.95;
    if (x > 10.55 && x < 11.3) continue;
    caja(x, x + 0.07, y, y + 0.07, -0.29, -0.1, 'liso', 0xf1edf2);
  }

  // ---------- house: left brick volume, roof rising to the right ----------
  caja(0.4, 5.2, 0, 5.6, 13.0, 24.0, 'ladrillo', BR);
  cuad([0.4, 5.6, 13.0], [5.2, 5.6, 13.0], [5.2, 6.4, 13.0], [0.4, 5.75, 13.0], 'ladrillo', BR);
  cuad([0.4, 5.6, 24.0], [5.2, 5.6, 24.0], [5.2, 6.4, 24.0], [0.4, 5.75, 24.0], 'ladrillo', BR);
  pano('izq', 13.0, 24.0, 5.6, 5.75, 0.4, 'ladrillo', BR);
  pano('der', 13.0, 24.0, 5.6, 6.4, 5.2, 'ladrillo', BR);
  cuad([0.3, 5.75, 12.85], [5.3, 6.43, 12.85], [5.3, 6.43, 24.15], [0.3, 5.75, 24.15], 'metal', GR);
  cuad([0.3, 5.6, 12.85], [5.3, 6.28, 12.85], [5.3, 6.43, 12.85], [0.3, 5.75, 12.85], 'liso', 0xd5d5d1);
  cuad([0.3, 5.6, 12.85], [5.3, 6.28, 12.85], [5.3, 6.28, 13.02], [0.3, 5.6, 13.02], 'liso', 0xc5c5c1);

  // ---------- house: right volume with pitched grey roof ----------
  caja(5.2, 13.5, 0, 5.6, 13.2, 24.0, 'ladrillo', BR);
  inclinado(5.2, 13.7, 5.68, 12.9, 6.9, 18.6, 'metal', GR);
  inclinado(5.2, 13.7, 5.68, 24.2, 6.9, 18.6, 'metal', GR);
  for (const x of [5.21, 13.5]) {
    cuad([x, 5.6, 13.2], [x, 5.6, 18.6], [x, 6.88, 18.6], [x, 5.72, 13.2], 'ladrillo', BR);
    cuad([x, 5.6, 24.0], [x, 5.6, 18.6], [x, 6.88, 18.6], [x, 5.72, 24.0], 'ladrillo', BR);
  }
  caja(8.1, 13.7, 5.42, 5.68, 12.9, 13.25, 'liso', BL);
  caja(5.2, 13.7, 5.45, 5.68, 23.95, 24.2, 'liso', BL);

  // white rendered projecting volume
  caja(5.2, 7.2, 0, 5.75, 12.4, 13.4, 'liso', BL);
  caja(5.12, 7.2, 5.75, 5.87, 12.3, 13.5, 'metal', GR);

  // brick chimney
  caja(7.2, 8.1, 0, 7.2, 12.2, 13.5, 'ladrillo', BR2);
  caja(7.12, 8.18, 7.2, 7.32, 12.12, 13.58, 'concreto', CO);
  caja(7.4, 7.9, 7.32, 7.55, 12.5, 13.2, 'ladrillo', BR2);
  caja(7.32, 7.98, 7.55, 7.7, 12.4, 13.3, 'concreto', CO);

  // ---------- front openings, upper floor ----------
  ventana('frente', 1.75, 2.3, 3.45, 5.0, 13.0, {vidrio: VI, marco: 0x4a3d35, ny: 2});
  ventana('frente', 3.95, 4.6, 3.45, 5.0, 13.0, {vidrio: 0x71828b, marco: MB, nx: 3, ny: 6});
  caja(1.65, 2.4, 3.35, 3.45, 12.9, 13.02, 'concreto', CO);
  caja(3.85, 4.7, 3.35, 3.45, 12.9, 13.02, 'concreto', CO);

  // white bay window with gridded side lights
  caja(8.75, 12.75, 3.55, 5.42, 12.75, 13.25, 'liso', BL);
  ventana('frente', 9.5, 12.0, 3.85, 5.2, 12.75, {vidrio: 0x8b9ca6, marco: MB, nx: 3});
  ventana('frente', 8.9, 9.4, 3.85, 5.2, 12.75, {vidrio: 0x5d6c74, marco: MB, nx: 3, ny: 6});
  ventana('frente', 12.1, 12.6, 3.85, 5.2, 12.75, {vidrio: 0x5d6c74, marco: MB, nx: 3, ny: 6});

  // lean-to porch under the bay
  inclinado(8.3, 13.6, 2.75, 11.4, 3.35, 13.2, 'metal', GR);
  caja(8.3, 13.6, 2.55, 2.75, 11.35, 11.5, 'liso', BL);
  for (const x of [8.3, 13.45]) {
    caja(x, x + 0.15, 0, 2.6, 11.37, 11.52, 'liso', BL);
    caja(x, x + 0.15, 2.55, 2.74, 11.5, 13.2, 'liso', BL);
  }

  // ---------- front openings, ground floor ----------
  caja(1.0, 4.4, 0.05, 2.45, 12.94, 13.02, 'metal', 0xd8d6cf);
  for (let i = 1; i < 7; i++) caja(1.0, 4.4, 0.05 + i * 0.34, 0.08 + i * 0.34, 12.91, 12.95, 'liso', 0xaaa9a4);
  caja(0.4, 5.2, 2.75, 2.93, 12.93, 13.02, 'concreto', CO);
  ventana('frente', 5.75, 6.65, 1.0, 2.2, 12.4, {vidrio: VI, marco: MB, nx: 2});
  caja(8.7, 9.7, 0.06, 2.3, 13.12, 13.22, 'liso', 0x5b3a28);
  caja(9.5, 9.58, 1.05, 1.2, 13.07, 13.14, 'metal', 0xc8c8c8);
  ventana('frente', 10.2, 12.9, 0.7, 2.3, 13.2, {vidrio: VI, marco: MB, nx: 4});

  // ---------- rear wing, narrower like the irregular lot ----------
  caja(4.6, 13.3, 0, 5.2, 24.0, 33.4, 'ladrillo', BR);
  techo(4.6, 13.3, 24.0, 33.4, 5.21, 'concreto', 0x8f8b84);
  caja(4.6, 13.3, 5.2, 5.5, 33.2, 33.4, 'ladrillo', BR2);
  caja(4.6, 4.8, 5.2, 5.5, 24.2, 33.2, 'ladrillo', BR2);
  caja(13.1, 13.3, 5.2, 5.5, 24.2, 33.2, 'ladrillo', BR2);
  caja(4.55, 13.35, 5.5, 5.57, 33.15, 33.45, 'concreto', CO);
  caja(4.55, 4.85, 5.5, 5.57, 24.2, 33.15, 'concreto', CO);
  caja(13.05, 13.35, 5.5, 5.57, 24.2, 33.15, 'concreto', CO);
  caja(8.0, 9.4, 5.2, 5.7, 28.0, 29.6, 'metal', GR);
  techo(8.1, 9.3, 28.1, 29.5, 5.72, 'vidrio', 0x7f939d);

  // ---------- side facades ----------
  for (const z of [14.8, 18.0, 21.2]) {
    ventana('izq', z, z + 1.3, 3.5, 4.9, 0.4, {vidrio: VI, marco: MB, nx: 2});
    ventana('der', z, z + 1.3, 3.5, 4.9, 13.5, {vidrio: VI, marco: MB, nx: 2});
  }
  for (const z of [25.2, 28.0, 30.8]) {
    for (const y of [0.9, 3.5]) {
      ventana('izq', z, z + 1.5, y, y + 1.3, 4.6, {vidrio: VI, marco: MB, nx: 2});
    }
    ventana('der', z, z + 1.5, 3.5, 4.8, 13.3, {vidrio: VI, marco: MB, nx: 2});
  }
  caja(4.52, 4.62, 2.75, 2.93, 24.0, 33.4, 'concreto', CO);
  caja(13.28, 13.38, 2.75, 2.93, 24.0, 33.4, 'concreto', CO);

  // ---------- back facades ----------
  ventana('fondo', 1.3, 3.6, 3.5, 4.9, 24.0, {vidrio: VI, marco: MB, nx: 3});
  ventana('fondo', 1.3, 3.6, 0.1, 2.3, 24.0, {vidrio: VI, marco: MB, nx: 3});
  rejilla(5.0, 12.9, 3.3, 4.9, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 33.4, {vidrio: VI, marco: MB, nx: 2});
  }, {margenX: 0.4, margenY: 0.1});
  ventana('fondo', 5.4, 8.2, 0.1, 2.3, 33.4, {vidrio: VI, marco: MB, nx: 4});
  ventana('fondo', 9.6, 12.4, 0.9, 2.3, 33.4, {vidrio: VI, marco: MB, nx: 3});
  caja(4.6, 13.3, 2.75, 2.93, 33.38, 33.48, 'concreto', CO);
}
