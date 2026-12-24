export const medidas = { ancho: 32.6, fondo: 14.9, alto: 7.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xdcdcd6, GR = 0xb9bab6, OSC = 0x24272a, VID = 0x2c363b, ROJO = 0xb5202b, NEG = 0x1b1b1e;
  const OLIVA = 0x6d7846, OLIVA2 = 0x59643a, MAD = 0x8a5230, AL = 0xc9cccc;
  const W = 1.0, F = 0.4, KX = 25.4, KR = 32.0, KZ = 6.6;

  // ---------- main volumes ----------
  caja(0, KX, 0, 6.6, W, 14.9, 'liso', BL);
  caja(KX, KR, 0, 6.5, 0, KZ, 'liso', NEG);
  caja(KX, KR, 0, 6.2, KZ, 14.9, 'liso', 0xe2e2de);

  // ---------- corrugated gable roof ----------
  const RZ = 7.6, RY = 7.45;
  inclinado(0, KX, 6.8, 0.12, RY, RZ, 'metal', 0xb4b7b6);
  cuad([0, RY, RZ], [KX, RY, RZ], [KX, 6.6, 14.9], [0, 6.6, 14.9], 'metal', 0xa9acab);
  for (const x of [0, KX]) {
    cuad([x, 6.6, 0.25], [x, 6.8, 0.25], [x, RY, RZ], [x, 6.6, RZ], 'liso', GR);
    cuad([x, 6.6, RZ], [x, RY, RZ], [x, 7.025, 11.25], [x, 6.6, 14.9], 'liso', GR);
  }
  for (let i = 0; i < 84; i++) {
    const x = 0.06 + i * 0.3;
    caja(x, x + 0.15, 6.74, 6.84, 0.1, 0.5, 'metal', 0xd2d4d2);
  }
  for (let i = 1; i < 32; i++) {
    const x = i * 0.79;
    inclinado(x, x + 0.08, 6.84, 0.12, RY + 0.04, RZ, 'metal', 0x969a99);
  }
  caja(0, KX, RY - 0.08, 7.5, RZ - 0.15, RZ + 0.15, 'metal', 0xa0a3a2);

  // ---------- projecting white fascia ----------
  caja(0, KX, 5.6, 6.76, 0.25, W, 'liso', 0xd6d7d3);
  caja(0, KX, 5.54, 5.64, 0.2, W, 'liso', 0xa5a7a3);
  for (const x of [2.25, 5.95, 9.65, 13.35, 17.4, 21.5]) {
    pano('frente', x - 0.015, x + 0.015, 5.64, 6.74, 0.24, 'liso', 0x9c9e9a);
  }

  // ---------- slanted fins between the upper windows ----------
  const aletas = [2.25, 5.95, 9.65, 13.35, 17.4, 21.5, 25.29];
  for (const c of aletas) {
    const a = c - 0.11, b = c + 0.11;
    cuad([a, 4.0, F], [b, 4.0, F], [b, 5.6, 0.75], [a, 5.6, 0.75], 'liso', 0xe4e4df);
    cuad([a, 4.0, F], [a, 5.6, 0.75], [a, 5.6, W], [a, 4.0, W], 'liso', 0xcfcfca);
    cuad([b, 4.0, F], [b, 5.6, 0.75], [b, 5.6, W], [b, 4.0, W], 'liso', 0xcfcfca);
  }

  // ---------- upper windows ----------
  for (let i = 0; i < 6; i++) {
    const a = aletas[i] + 0.13, b = aletas[i + 1] - 0.13;
    if (i === 5) {
      ventana('frente', a, b, 4.1, 5.52, W, {vidrio: VID, marco: 0xe6e6e2, nx: 3, ny: 1});
      const n = 19;
      for (let k = 1; k < n; k++) {
        const x = a + (b - a) * k / n;
        caja(x - 0.015, x + 0.015, 4.1, 5.52, W - 0.1, W, 'metal', 0xe8e8e4);
      }
      caja(a, b, 4.78, 4.82, W - 0.11, W, 'metal', 0xe8e8e4);
    } else {
      ventana('frente', a, b, 4.1, 5.52, W, {vidrio: VID, marco: 0x4a4c4b, nx: i === 2 ? 3 : 2, ny: 1});
      if (i === 0) caja(a + 2.1, a + 2.5, 4.1, 5.52, W - 0.08, W, 'liso', MAD);
      if (i === 1) caja(b - 0.45, b, 4.1, 5.52, W - 0.08, W, 'liso', MAD);
      if (i === 4) caja(b - 0.75, b, 4.1, 5.52, W - 0.08, W, 'liso', MAD);
    }
  }
  caja(0.5, 1.7, 4.95, 5.5, W - 0.06, W, 'liso', 0xeeeeea);

  // ---------- ground floor lintel and piers ----------
  caja(0, KX, 2.55, 4.02, F, W, 'liso', BL);
  for (const [a, b, c] of [[0, 0.2, BL], [4.2, 4.45, OLIVA], [13.05, 13.35, OLIVA], [17.2, 17.45, BL], [21.3, 21.6, 0xeeeeea], [25.0, 25.4, 0xeeeeea]]) {
    caja(a, b, 0, 2.55, F, W, 'liso', c);
  }

  // Claro
  caja(0.05, 4.2, 2.65, 3.5, F - 0.1, F, 'liso', 0xe8e6e2);
  aviso('frente', 0.05, 2.4, 2.67, 3.48, F - 0.12, 'Claro', {fondo: 0xd52b1e, tinta: 0xffffff});
  aviso('frente', 2.4, 4.2, 2.67, 3.48, F - 0.12, 'BRACOM 94', {fondo: 0xd9d9d6, tinta: 0xc62a24});
  pano('frente', 0.2, 4.2, 0, 2.55, W - 0.02, 'liso', OSC);
  ventana('frente', 0.25, 1.9, 0.05, 2.45, W - 0.03, {vidrio: 0x3a4144, marco: 0xb9bcbc, nx: 2});
  ventana('frente', 2.3, 4.15, 0.8, 2.45, W - 0.03, {vidrio: 0x3a4144, marco: 0xb9bcbc, nx: 2});
  caja(2.3, 4.15, 0, 0.95, W - 0.35, W, 'liso', 0xd4d2cd);

  // La Boutique del Pan
  caja(4.3, 13.38, 2.5, 3.98, F - 0.15, F, 'liso', OLIVA);
  aviso('frente', 6.5, 12.3, 3.15, 3.8, F - 0.17, 'LA BOUTIQUE DEL PAN', {fondo: OLIVA, tinta: 0xf3f1e4});
  aviso('frente', 7.4, 11.4, 2.78, 3.1, F - 0.17, 'PANADERÍA ARTESANAL', {fondo: OLIVA, tinta: 0xe4e2d0});
  const disco = (cx, cy, r, z, col, mat) => {
    const n = 20;
    for (let k = 0; k < n; k += 2) {
      const p = t => [cx + r * Math.cos(2 * Math.PI * t / n), cy + r * Math.sin(2 * Math.PI * t / n), z];
      cuad([cx, cy, z], p(k), p(k + 1), p(k + 2), mat || 'liso', col);
    }
  };
  disco(5.75, 3.3, 0.52, F - 0.17, 0xf2f1ea);
  cuad([5.55, 3.02, F - 0.19], [5.61, 2.99, F - 0.19], [5.95, 3.58, F - 0.19], [5.9, 3.62, F - 0.19], 'liso', OLIVA2);
  pano('frente', 4.45, 13.05, 0, 2.5, W - 0.02, 'liso', OSC);
  ventana('frente', 4.55, 6.6, 0.03, 2.45, W - 0.03, {vidrio: 0x39423d, marco: OLIVA2, nx: 3, ny: 1});
  caja(6.6, 7.1, 0, 2.5, F + 0.1, W, 'liso', OLIVA);
  caja(7.1, 13.05, 0, 0.45, F + 0.15, W, 'liso', OLIVA2);
  ventana('frente', 7.15, 9.0, 0.45, 2.45, W - 0.03, {vidrio: 0x343d3b, marco: OLIVA2, nx: 1});
  aviso('frente', 7.4, 8.75, 1.4, 2.05, W - 0.12, 'PAN &', {fondo: 0x2d3433, tinta: 0xf2f2ee});
  aviso('frente', 7.4, 8.75, 0.75, 1.4, W - 0.12, 'CAFÉ', {fondo: 0x2d3433, tinta: 0xf2f2ee});
  caja(9.0, 9.2, 0, 2.5, F + 0.2, W, 'liso', OLIVA);
  ventana('frente', 9.2, 12.45, 0.45, 2.45, W - 0.03, {vidrio: 0x3b4543, marco: OLIVA2, nx: 4, ny: 1});
  caja(12.45, 13.05, 0, 2.5, F + 0.1, W, 'liso', OLIVA);
  caja(9.3, 12.3, 0.42, 0.5, F, W, 'liso', 0x9b7047);
  for (let i = 0; i < 6; i++) caja(7.2 + i * 0.3, 7.42 + i * 0.3, 0.45, 0.68, F + 0.2, F + 0.42, 'liso', 0x3f6a34);

  // Delicias California
  caja(13.45, 17.25, 2.85, 3.98, F - 0.1, F, 'liso', 0x1d4a86);
  aviso('frente', 13.5, 17.2, 3.42, 3.94, F - 0.12, 'Delicias California', {fondo: 0x1d4a86, tinta: 0xf4d43a});
  aviso('frente', 13.5, 17.2, 2.88, 3.42, F - 0.12, 'FRUTERÍA Y CAFETERÍA', {fondo: 0x24569a, tinta: 0xf5f5f0});
  inclinado(13.45, 17.25, 2.5, -0.3, 2.85, F, 'liso', 0x233f7c);
  caja(13.45, 17.25, 2.34, 2.52, -0.32, -0.28, 'liso', 0x1c3468);
  pano('frente', 13.35, 17.2, 0, 2.55, W - 0.02, 'liso', OSC);
  ventana('frente', 14.1, 17.1, 0.9, 2.45, W - 0.03, {vidrio: 0x3a3b38, marco: 0x8b8d8c, nx: 3});
  caja(13.4, 13.95, 0.5, 2.3, F + 0.05, W, 'liso', 0xc8572a);
  aviso('frente', 13.42, 13.93, 1.8, 2.25, F + 0.03, 'MENÚ', {fondo: 0xc8572a, tinta: 0xffe9a0});
  caja(14.2, 15.0, 0, 1.0, F + 0.1, W, 'metal', AL);
  caja(16.1, 17.1, 0, 1.05, F + 0.1, W, 'metal', AL);
  ventana('frente', 16.15, 17.05, 0.45, 1.0, F + 0.1, {vidrio: 0x5a4a35, marco: AL});

  // Adelfia 94
  caja(17.45, 21.35, 2.95, 3.72, F - 0.1, F, 'liso', 0x25232b);
  aviso('frente', 17.45, 18.5, 2.97, 3.7, F - 0.12, 'Coca-Cola', {fondo: 0xc91f26, tinta: 0xffffff});
  aviso('frente', 18.5, 21.35, 2.97, 3.7, F - 0.12, 'ADELFIA 94', {fondo: 0x25232b, tinta: 0xf0eef0});
  inclinado(17.45, 21.35, 2.55, -0.25, 2.9, F, 'liso', 0xb7a78f);
  caja(17.45, 21.35, 2.4, 2.57, -0.27, -0.23, 'liso', 0x7d3b30);
  pano('frente', 17.45, 21.3, 0, 2.55, W - 0.02, 'liso', OSC);
  ventana('frente', 17.55, 19.3, 0.9, 2.45, W - 0.03, {vidrio: 0x4a3f33, marco: 0x55504a, nx: 2, ny: 2});
  ventana('frente', 19.4, 21.2, 0.05, 2.45, W - 0.03, {vidrio: 0x2f2d2b, marco: 0x55504a, nx: 2});
  caja(17.6, 19.2, 0, 1.0, F + 0.1, W, 'metal', 0xa9aaa8);
  ventana('frente', 17.65, 19.15, 0.35, 0.95, F + 0.1, {vidrio: 0x6b4d2c, marco: AL, nx: 2});

  // La Economia
  caja(21.5, 25.38, 2.55, 4.15, F - 0.22, F, 'liso', 0xf0f0ee);
  aviso('frente', 21.55, 25.33, 3.52, 4.12, F - 0.24, 'La Economía', {fondo: 0xf3f3f1, tinta: 0xd0202c});
  aviso('frente', 21.55, 25.33, 3.14, 3.52, F - 0.24, 'Droguería', {fondo: 0x1f4aa5, tinta: 0xffdf3a});
  aviso('frente', 21.55, 23.4, 2.6, 3.08, F - 0.24, 'DOMICILIOS', {fondo: 0xf3f3f1, tinta: 0x1f3f96});
  aviso('frente', 23.4, 25.33, 2.6, 3.08, F - 0.24, '605 369 9090', {fondo: 0xd42a33, tinta: 0xffffff});
  pano('frente', 21.6, 25.0, 0, 2.55, W - 0.02, 'liso', 0x3a3d40);
  ventana('frente', 21.65, 24.95, 0.05, 2.48, W - 0.03, {vidrio: 0x74858a, marco: 0xe9e9e6, nx: 4, ny: 1});
  caja(21.7, 23.6, 0, 0.95, F + 0.15, W, 'liso', 0xd8dedf);

  // ---------- Korea BAP red corner cube ----------
  caja(KX, KR, 6.5, 6.8, 0, 0.15, 'liso', NEG);
  caja(KR - 0.15, KR, 6.5, 6.8, 0.15, KZ, 'liso', NEG);
  caja(KX, KX + 0.15, 6.5, 6.8, 0.15, KZ, 'liso', NEG);
  caja(KX + 0.15, KR - 0.15, 6.5, 6.8, KZ - 0.15, KZ, 'liso', NEG);
  const cx = [25.4, 26.8, 28.15, 29.4, 31.3, 32.0];
  const cy = [0.6, 1.84, 3.08, 4.32, 5.56, 6.8];
  const g = 0.05;
  for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) {
    if (i === 3 && j < 4) continue;
    caja(cx[i] + g, cx[i + 1] - g, cy[j] + g, cy[j + 1] - g, -0.05, 0, 'liso', ROJO);
  }
  // corner opening: glass above, grey panel, dark entrance
  ventana('frente', 29.45, 31.25, 3.85, 5.5, 0, {vidrio: 0x23292d, marco: NEG, nx: 2});
  caja(29.45, 31.25, 3.05, 3.85, -0.04, 0, 'liso', 0x48494b);
  ventana('frente', 29.45, 31.25, 0.03, 3.0, 0, {vidrio: 0x1f2427, marco: NEG, nx: 2});
  caja(29.4, 31.3, 2.95, 3.08, -0.15, 0, 'liso', NEG);
  // round logo
  disco(27.4, 4.05, 0.76, -0.065, 0x2a2118);
  disco(27.4, 4.05, 0.71, -0.075, 0xf0b92c);
  aviso('frente', 26.95, 27.85, 3.76, 4.14, -0.09, 'BAP', {fondo: 0xf0b92c, tinta: 0x2a2118});
  aviso('frente', 27.1, 27.7, 4.2, 4.42, -0.09, 'Korea', {fondo: 0xf0b92c, tinta: 0x2a2118});
  aviso('frente', 28.3, 29.35, 3.4, 3.72, -0.08, 'Carrera 15', {fondo: 0x20493a, tinta: 0xffffff});
  // posters
  caja(26.98, 27.95, 0.7, 1.78, -0.07, -0.04, 'liso', 0xe9ddca);
  aviso('frente', 27.02, 27.91, 1.35, 1.7, -0.08, 'KOREAN', {fondo: 0xe9ddca, tinta: 0xb5202b});
  disco(27.46, 1.02, 0.24, -0.08, 0xb8572e);
  caja(28.3, 29.25, 0.7, 1.78, -0.07, -0.04, 'liso', 0xefeeea);
  aviso('frente', 28.34, 29.21, 1.35, 1.7, -0.08, 'COREANO', {fondo: 0xefeeea, tinta: 0x1c1c1c});
  caja(28.5, 29.05, 0.82, 1.22, -0.08, -0.06, 'liso', 0x33302c);

  // side of the cube
  const cz = [0, 1.2, 2.3, 3.4, 4.5, 5.6, 6.6];
  for (let i = 0; i < 6; i++) for (let j = 0; j < 5; j++) {
    if (i >= 1 && i <= 3 && j < 4) continue;
    caja(KR, KR + 0.05, cy[j] + g, cy[j + 1] - g, cz[i] + g, cz[i + 1] - g, 'liso', ROJO);
  }
  caja(KR, KR + 0.12, 4.2, 5.5, 1.25, 4.45, 'liso', 0xe9c52f);
  aviso('der', 1.3, 4.4, 4.28, 5.05, KR + 0.14, 'Korea BAP', {fondo: 0xe9c52f, tinta: 0x2a2118});
  aviso('der', 1.6, 4.1, 5.1, 5.4, KR + 0.14, 'Comida Coreana', {fondo: 0xe9c52f, tinta: 0x8c2a22});
  cuad([KR, 4.15, 1.2], [KR, 4.15, 5.4], [32.57, 3.2, 5.4], [32.57, 3.2, 1.2], 'liso', 0x242427);
  cuad([32.57, 3.2, 1.2], [32.57, 3.2, 5.4], [32.57, 3.0, 5.4], [32.57, 3.0, 1.2], 'liso', 0x1a1a1c);
  for (const z of [1.2, 5.4]) cuad([KR, 4.15, z], [32.57, 3.2, z], [32.28, 3.2, z], [KR, 3.2, z], 'liso', 0x1f1f22);
  ventana('der', 1.25, 3.2, 0.03, 3.1, KR, {vidrio: 0x1f2427, marco: NEG, nx: 2});
  ventana('der', 3.25, 4.45, 0.03, 3.1, KR, {vidrio: 0x2a3034, marco: 0x3a3a3c, nx: 1, ny: 6});

  // ---------- rear section on the side street ----------
  caja(KR, KR + 0.06, 0, 6.2, KZ, 8.0, 'liso', 0x2a2b2d);
  caja(KR + 0.06, KR + 0.1, 3.9, 5.7, 6.85, 7.8, 'liso', 0xd9d8d0);
  aviso('der', 6.9, 7.75, 4.4, 5.1, KR + 0.12, 'CAFÉ', {fondo: 0xd9d8d0, tinta: 0x2a2b2d});
  ventana('der', 6.8, 7.85, 0.03, 2.5, KR + 0.06, {vidrio: 0x262c30, marco: NEG});
  cuad([KR + 0.06, 3.3, 6.65], [KR + 0.06, 3.3, 8.0], [32.55, 2.75, 8.0], [32.55, 2.75, 6.65], 'liso', 0x242427);
  ventana('der', 8.4, 10.5, 4.2, 5.4, KR, {vidrio: VID, marco: 0x55585a, nx: 2});
  ventana('der', 11.3, 13.2, 4.2, 5.4, KR, {vidrio: VID, marco: 0x55585a, nx: 2});
  caja(KR, KR + 0.08, 3.2, 3.32, 8.0, 14.9, 'liso', 0xc4c4bf);
  ventana('der', 8.5, 9.6, 0.03, 2.4, KR, {vidrio: 0x30363a, marco: 0x6a6c6d});
  aviso('der', 9.9, 11.3, 0.9, 2.3, KR + 0.03, 'ARTE', {fondo: 0xe6e2d6, tinta: 0x2f7f86});
  ventana('der', 11.8, 14.5, 0.03, 2.4, KR, {vidrio: 0x30363a, marco: 0x4a4c4d, nx: 3});
  caja(KR, KR + 0.12, 2.5, 3.15, 11.7, 14.6, 'liso', 0xe2b52e);
  aviso('der', 11.75, 14.55, 2.54, 3.11, KR + 0.14, 'CAFETERÍA', {fondo: 0xe2b52e, tinta: 0x8c2a22});
  // parapet and roof of the rear section
  caja(KR - 0.15, KR, 6.2, 6.4, KZ, 14.9, 'liso', 0xd4d4cf);
  caja(KX, KR - 0.15, 6.2, 6.4, 14.75, 14.9, 'liso', 0xd4d4cf);
  techo(KX + 0.05, KR - 0.15, KZ, 14.75, 6.22, 'concreto', 0x8f8f8a);
  techo(KX + 0.15, KR - 0.15, 0.15, KZ - 0.15, 6.52, 'concreto', 0x5c5c5b);
  caja(27.2, 28.6, 6.2, 7.0, 9.0, 10.2, 'metal', 0xa8abab);

  // ---------- back: plain wall with small service windows ----------
  for (let i = 0; i < 8; i++) {
    const x = 1.3 + i * 4;
    ventana('fondo', x, x + 1.7, 4.2, 5.4, 14.9 - 0.06, {vidrio: VID, marco: 0x77797a, nx: 2, saliente: 0.05});
  }
}
