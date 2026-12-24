export const medidas = { ancho: 9.0, fondo: 18.1, alto: 9.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 9.0, ZM = 14.0, ZF = 18.1, ZT = 10.0;
  const VERDE = 0x9fc558, VERDE_OSC = 0x86aa48, BLANCO = 0xe6e8e4;
  const GRIS = 0x8d9092, CORTINA = 0x9a9d9f, OSCURO = 0x35343a, ACERO = 0x77797a;
  const VID = 0x46525a;

  // ---------- Main volumes ----------
  caja(0, W, 0, 2.78, 0.25, ZM, 'liso', VERDE);
  caja(0, W, 2.78, 6.1, 0, ZM, 'liso', VERDE);
  caja(0, W, 0, 3.0, ZM, ZF, 'concreto', 0xa7a498);
  techo(0.15, W - 0.15, 0.15, ZM - 0.15, 6.12, 'concreto', 0x8b8880);
  techo(0.1, W - 0.1, ZM, ZF - 0.1, 3.02, 'concreto', 0x85827a);

  // Terrace parapets
  caja(0, W, 6.1, 6.8, 0, 0.15, 'liso', VERDE);
  caja(0, W, 6.1, 6.8, ZM - 0.15, ZM, 'concreto', 0xa7a498);
  caja(0, 0.15, 6.1, 6.8, 0.15, ZM - 0.15, 'liso', VERDE);
  caja(W - 0.15, W, 6.1, 6.8, 0.15, ZM - 0.15, 'liso', VERDE);
  caja(0, W, 6.8, 6.86, -0.03, 0.18, 'concreto', 0x9aa67a);

  // ---------- Ground floor piers ----------
  const pilas = [[0, 0.3], [1.68, 1.78], [3.1, 3.2], [4.55, 4.95], [7.5, 7.7], [8.7, W]];
  for (const [a, b] of pilas) caja(a, b, 0, 2.78, 0, 0.25, 'liso', VERDE);
  for (const [a, b] of [[0, 0.3], [4.55, 4.95], [8.7, W]])
    pano('frente', a, b, 0, 0.35, -0.01, 'liso', VERDE_OSC);

  // Roller shutters of the left shop
  const cortinas = [[0.3, 1.68], [1.78, 3.1], [3.2, 4.55]];
  for (const [a, b] of cortinas) {
    pano('frente', a, b, 0, 2.45, 0.22, 'metal', CORTINA);
    for (let k = 0; k < 19; k++) {
      const y = 0.1 + k * 0.125;
      caja(a, b, y, y + 0.035, 0.19, 0.25, 'metal', 0x808487);
    }
    caja(a, b, 0, 0.08, 0.17, 0.25, 'metal', 0x606467);
    caja(a, b, 2.45, 2.78, 0.06, 0.25, 'liso', 0x6d5a40);
  }
  aviso('frente', 0.4, 1.6, 2.5, 2.74, 0.04, 'FOTOCOPIAS', {fondo: 0x6b4526, tinta: 0xf0a040});
  aviso('frente', 3.28, 4.48, 2.5, 2.74, 0.04, 'PAPELERIA', {fondo: 0x6b5a26, tinta: 0xf0c040});

  // Printing shop: shutter box and glass front
  caja(4.95, 7.5, 2.12, 2.78, 0.08, 0.25, 'metal', 0xa3a6a4);
  for (let k = 0; k < 4; k++)
    caja(4.95, 7.5, 2.2 + k * 0.14, 2.23 + k * 0.14, 0.06, 0.08, 'metal', 0x7e8280);
  caja(4.95, 7.5, 0, 0.3, 0.1, 0.25, 'concreto', 0x8a8a80);
  ventana('frente', 4.95, 7.5, 0.3, 2.12, 0.25, {vidrio: 0x2c373a, marco: 0x55595a, nx: 3, ny: 1});

  // White barred entrance door
  ventana('frente', 7.7, 8.7, 0, 2.72, 0.25, {vidrio: 0x4a5456, marco: BLANCO, grosor: 0.08, nx: 2, ny: 1});
  for (let k = 1; k < 8; k++) {
    if (k === 4) continue;
    const x = 7.7 + k * 0.125;
    caja(x - 0.015, x + 0.015, 0.05, 2.68, 0.17, 0.25, 'metal', BLANCO);
  }
  caja(7.74, 8.66, 2.08, 2.16, 0.15, 0.25, 'metal', BLANCO);
  caja(7.74, 8.66, 0.05, 0.55, 0.16, 0.25, 'metal', 0xd5d8d4);
  caja(7.74, 8.66, 1.0, 1.08, 0.15, 0.25, 'metal', BLANCO);

  // ---------- Shop signs ----------
  caja(0.4, 4.5, 2.8, 3.9, -0.12, 0, 'metal', 0x4f8299);
  pano('frente', 0.4, 4.5, 2.8, 3.9, -0.125, 'liso', 0x4b8aa8);
  pano('frente', 3.4, 4.5, 2.8, 3.9, -0.135, 'liso', 0x8db9c2);
  cuad([2.95, 2.8, -0.135], [3.4, 2.8, -0.135], [3.4, 3.9, -0.135], [3.25, 3.9, -0.135], 'liso', 0x8db9c2);
  aviso('frente', 0.5, 2.9, 3.62, 3.86, -0.14, 'AUTOSERVICIO', {fondo: 0x4b8aa8, tinta: 0xd9d6b8});
  aviso('frente', 0.5, 2.9, 3.12, 3.62, -0.14, 'PCCESAR', {fondo: 0x4b8aa8, tinta: 0xf2f2ea});
  aviso('frente', 0.5, 2.9, 2.85, 3.08, -0.14, 'DOMICILIO: 240 20 20', {fondo: 0x35708c, tinta: 0xe8eef0});
  // Orange shell-like emblem
  for (let k = 0; k < 5; k++) {
    const a0 = Math.PI * (k + 0.12) / 5, a1 = Math.PI * (k + 0.88) / 5;
    cuad([3.93, 3.12, -0.145], [3.97, 3.12, -0.145],
      [3.95 + 0.42 * Math.cos(a0), 3.14 + 0.55 * Math.sin(a0), -0.145],
      [3.95 + 0.42 * Math.cos(a1), 3.14 + 0.55 * Math.sin(a1), -0.145], 'liso', 0xd9825f);
  }

  caja(4.7, 8.95, 2.83, 3.9, -0.12, 0, 'metal', 0xc9b04a);
  pano('frente', 4.7, 8.95, 2.83, 3.9, -0.125, 'liso', 0xdcc255);
  pano('frente', 4.76, 6.2, 2.89, 3.84, -0.135, 'liso', 0xe3e3bd);
  aviso('frente', 4.95, 6.15, 3.12, 3.62, -0.145, 'Printing', {fondo: 0xe3e3bd, tinta: 0x4d8c3c});
  cuad([4.85, 3.05, -0.15], [4.95, 3.03, -0.15], [5.3, 3.76, -0.15], [5.2, 3.78, -0.15], 'liso', 0x5c9c42);
  cuad([4.85, 3.05, -0.15], [6.1, 2.98, -0.15], [6.1, 3.02, -0.15], [4.87, 3.11, -0.15], 'liso', 0x5c9c42);
  aviso('frente', 6.3, 8.85, 3.6, 3.83, -0.14, 'MAQUINARIA - CONTADORES', {fondo: 0xdcc255, tinta: 0xf7f3dc});
  aviso('frente', 6.3, 8.85, 3.37, 3.59, -0.14, 'Y DUPLICADORES', {fondo: 0xdcc255, tinta: 0xf7f3dc});
  aviso('frente', 6.6, 8.85, 2.9, 3.34, -0.14, '322 273 69 97', {fondo: 0xdcc255, tinta: 0xfaf8ea});

  // ---------- Second floor windows ----------
  // Left: narrow / wide / narrow / wide / narrow
  const cortes = [0.5, 0.84, 2.03, 2.4, 3.61, 3.95];
  for (let i = 0; i < 5; i++) {
    const ancha = i % 2 === 1;
    ventana('frente', cortes[i], cortes[i + 1], 3.97, 5.22, 0,
      {vidrio: i >= 3 ? 0x7c8588 : VID, marco: BLANCO, grosor: 0.05, nx: 1, ny: ancha ? 1 : 2});
  }
  caja(0.45, 4.0, 3.9, 3.97, -0.08, 0, 'concreto', 0xb9c39a);

  // Right: grey frame, four panes with a transom
  ventana('frente', 5.75, 8.25, 4.0, 4.93, 0, {vidrio: 0x767f82, marco: 0xb4b9b5, grosor: 0.05, nx: 4, ny: 1});
  ventana('frente', 5.75, 8.25, 4.93, 5.28, 0, {vidrio: 0x687276, marco: 0xb4b9b5, grosor: 0.05, nx: 4, ny: 1});
  caja(5.7, 8.3, 3.93, 4.0, -0.08, 0, 'concreto', 0xb9c39a);

  // ---------- Covered terrace: gable roof on steel posts ----------
  const XC = 4.4, YE = 8.05, YC = 9.12, Z0 = -0.25;
  const yT = x => x <= XC ? YE + (YC - YE) * x / XC : YC - (YC - YE) * (x - XC) / (W - XC);
  cuad([0, YE, Z0], [XC, YC, Z0], [XC, YC, ZT + 0.2], [0, YE, ZT + 0.2], 'metal', 0x4a474b);
  cuad([XC, YC, Z0], [W, YE, Z0], [W, YE, ZT + 0.2], [XC, YC, ZT + 0.2], 'metal', 0x4a474b);
  // Fascias on front and back edges
  for (const z of [Z0, ZT + 0.2]) {
    cuad([0, YE - 0.12, z], [XC, YC - 0.12, z], [XC, YC, z], [0, YE, z], 'metal', 0x5f5d60);
    cuad([XC, YC - 0.12, z], [W, YE - 0.12, z], [W, YE, z], [XC, YC, z], 'metal', 0x5f5d60);
  }
  // Eave gutters and ridge cap
  caja(0, 0.1, YE - 0.12, YE + 0.02, Z0, ZT + 0.2, 'metal', 0x6d6c6e);
  caja(W - 0.1, W, YE - 0.12, YE + 0.02, Z0, ZT + 0.2, 'metal', 0x6d6c6e);
  caja(XC - 0.1, XC + 0.1, YC - 0.05, YC + 0.05, Z0, ZT + 0.2, 'metal', 0x5a585b);

  // Post rows, tie beams and rafters
  for (const z of [0.04, 3.3, 6.6, 9.85]) {
    for (const x of [0.12, XC, W - 0.2])
      caja(x - 0.04, x + 0.04, 6.1, yT(x), z, z + 0.08, 'metal', ACERO);
    caja(0.08, W - 0.16, 7.93, 8.0, z, z + 0.07, 'metal', ACERO);
    cuad([0, YE - 0.1, z], [XC, YC - 0.1, z], [XC, YC - 0.01, z], [0, YE - 0.01, z], 'metal', ACERO);
    cuad([XC, YC - 0.1, z], [W, YE - 0.1, z], [W, YE - 0.01, z], [XC, YC - 0.01, z], 'metal', ACERO);
  }
  caja(4.98, 5.04, 6.8, 7.95, 0.05, 0.11, 'metal', ACERO);
  caja(6.95, 7.0, 7.95, yT(7), 0.05, 0.11, 'metal', ACERO);
  // Light diagonal members visible under the roof
  cuad([1.6, 6.8, 0.13], [1.9, 6.8, 0.13], [4.4, 7.5, 0.13], [4.4, 7.62, 0.13], 'metal', 0xc9cac6);
  cuad([4.9, 7.93, 0.13], [5.1, 7.95, 0.13], [7.5, 7.32, 0.13], [7.5, 7.22, 0.13], 'metal', 0xc9cac6);
  caja(7.47, 7.53, 6.8, 7.95, 0.1, 0.16, 'metal', ACERO);
  // Light terrace railing
  baranda('frente', 0.15, W - 0.2, 6.86, 0.08, {alto: 0.4, color: 0x5d5f60, cada: 0.6});

  // Rear enclosure of the terrace, following the gable
  cuad([0.1, 6.1, ZT], [XC, 6.1, ZT], [XC, YC, ZT], [0.1, yT(0.1), ZT], 'liso', OSCURO);
  cuad([XC, 6.1, ZT], [W - 0.1, 6.1, ZT], [W - 0.1, yT(W - 0.1), ZT], [XC, YC, ZT], 'liso', OSCURO);

  // Side enclosure towards the rear half of the terrace
  pano('izq', 6.6, ZT, 6.1, YE, 0.08, 'metal', 0x59585c);
  pano('der', 6.6, ZT, 6.1, YE, W - 0.08, 'metal', 0x59585c);

  // ---------- Back facade ----------
  pano('fondo', 0, W, 3.0, 6.8, ZM + 0.01, 'concreto', 0xaaa79b);
  ventana('fondo', 1.0, 3.4, 4.0, 5.2, ZM + 0.01, {vidrio: VID, marco: BLANCO, nx: 3, ny: 1});
  ventana('fondo', 5.6, 8.0, 4.0, 5.2, ZM + 0.01, {vidrio: VID, marco: BLANCO, nx: 3, ny: 1});
  ventana('fondo', 1.2, 3.2, 1.0, 2.1, ZF - 0.07, {vidrio: VID, marco: GRIS, nx: 2, ny: 1});
  pano('fondo', 6.2, 7.2, 0, 2.15, ZF, 'metal', 0x6f7476);
}
