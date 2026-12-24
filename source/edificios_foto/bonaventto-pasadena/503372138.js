export const medidas = { ancho: 9.1, fondo: 15.6, alto: 7.05 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e5e3, MURO = 0xd3d3ca, SOMBRA = 0xb9bab6, TEJA = 0xa9705a, TEJA2 = 0xbd8470;
  const NEGRO = 0x24262a, ZOCALO = 0xa7a69c, PISO = 0x94786b, VID = 0x55626a;

  // ---------- Main volumes ----------
  caja(0, 5.3, 0, 5.2, 4.6, 15.6, 'liso', BLANCO);
  caja(5.3, 9.1, 0, 2.75, 8.8, 15.6, 'liso', BLANCO);
  caja(5.3, 9.1, 2.75, 5.2, 4.6, 15.6, 'liso', BLANCO);
  // ground floor steps slightly forward, with a ledge
  caja(0, 5.3, 0, 3.0, 4.2, 4.6, 'liso', BLANCO);
  caja(0, 5.3, 3.0, 3.13, 4.1, 4.6, 'liso', 0xc9cbca);

  // ---------- Patio and carport floors ----------
  caja(0, 5.3, 0, 0.06, 0.12, 4.2, 'concreto', PISO);
  caja(5.3, 9.1, 0, 0.06, 2.75, 8.8, 'ladrillo', PISO);
  techo(7.6, 8.9, 2.95, 4.6, 0.08, 'liso', 0x6f8a45);

  // ---------- Main tiled roof ----------
  const zA = 4.35, zM = 10, zB = 15.6, yA = 5.2, yM = 6.2;
  cuad([0, yA, zA], [9.1, yA, zA], [9.1, yM, zM], [0, yM, zM], 'liso', TEJA);
  cuad([0, yM, zM], [9.1, yM, zM], [9.1, yA, zB], [0, yA, zB], 'liso', TEJA);
  for (const x of [0, 9.1]) {
    cuad([x, 5.1, zA], [x, 5.1, zM], [x, yM, zM], [x, yA, zA], 'liso', BLANCO);
    cuad([x, 5.1, zM], [x, 5.1, zB], [x, yA, zB], [x, yM, zM], 'liso', BLANCO);
  }
  const n = 35, w = 9.1 / n;
  for (let i = 0; i < n; i++) {
    const a = i * w, m = a + w * 0.35, b = a + w * 0.7, h = 0.07;
    cuad([a, yA, zA], [m, yA + h, zA], [m, yM + h, zM], [a, yM, zM], 'liso', TEJA2);
    cuad([m, yA + h, zA], [b, yA, zA], [b, yM, zM], [m, yM + h, zM], 'liso', TEJA);
    cuad([a, yM, zM], [m, yM + h, zM], [m, yA + h, zB], [a, yA, zB], 'liso', TEJA2);
    cuad([m, yM + h, zM], [b, yM, zM], [b, yA, zB], [m, yA + h, zB], 'liso', TEJA);
  }
  caja(0, 9.1, 6.15, 6.3, 9.9, 10.1, 'liso', TEJA);
  caja(0, 9.1, 5.08, 5.2, 4.35, 4.6, 'liso', 0xd0cfca);

  // ---------- White boxes on the roof ----------
  for (const x of [2.1, 6.9]) {
    caja(x + 0.15, x + 1.25, 5.4, 6.1, 7.0, 8.1, 'liso', 0x8f8a84);
    caja(x, x + 1.4, 6.1, 6.99, 6.85, 8.25, 'concreto', 0xd2cdc8);
    caja(x - 0.03, x + 1.43, 6.97, 7.05, 6.82, 8.28, 'concreto', 0xc2bdb8);
  }

  // ---------- Upper floor windows ----------
  const persiana = (a0, a1, y0, y1, nx) => {
    ventana('frente', a0, a1, y0, y1, 4.6, { vidrio: VID, marco: 0xc6c9c8, grosor: 0.07, nx, ny: 1 });
    const k = 7;
    for (let j = 1; j < k; j++) {
      const y = y0 + (y1 - y0) * j / k;
      caja(a0 + 0.05, a1 - 0.05, y - 0.02, y + 0.02, 4.54, 4.6, 'metal', 0xb4b8b8);
    }
    caja(a0 - 0.08, a1 + 0.08, y0 - 0.08, y0, 4.5, 4.6, 'liso', 0xcfd0ce);
  };
  persiana(3.7, 5.2, 3.65, 4.8, 2);
  persiana(0.25, 1.75, 3.65, 4.6, 3);

  // yellow plate on the upper wall
  caja(7.75, 8.5, 4.05, 4.5, 4.56, 4.6, 'liso', 0xe5a91f);
  for (let j = 0; j < 3; j++)
    pano('frente', 7.85, 8.4, 4.13 + j * 0.12, 4.18 + j * 0.12, 4.55, 'liso', 0x3a2c12);
  // conduit and electric fence post beside the carport roof
  caja(7.2, 7.24, 3.55, 5.1, 4.56, 4.6, 'metal', 0x55575a);
  caja(7.1, 7.34, 4.75, 4.95, 4.5, 4.6, 'metal', 0x6a6c6e);

  // ---------- Ground floor behind the front wall ----------
  ventana('frente', 2.2, 4.6, 0.8, 2.4, 4.2, { vidrio: VID, marco: 0xe9e9e6, nx: 3 });
  caja(0.5, 1.45, 0.06, 2.3, 4.14, 4.2, 'liso', 0x5b3f2e);
  ventana('frente', 1.52, 1.85, 0.3, 2.3, 4.2, { vidrio: VID, marco: 0x5b3f2e });

  // ---------- Carport ----------
  caja(8.95, 9.1, 0, 2.75, 2.75, 8.8, 'liso', MURO);
  caja(5.3, 5.45, 0, 2.75, 3.1, 4.6, 'liso', BLANCO);
  caja(5.3, 9.1, 2.62, 2.75, 3.1, 8.8, 'liso', 0x9b9893);
  caja(5.3, 9.1, 2.6, 2.95, 3.05, 3.2, 'liso', 0xd6d4ce);
  caja(5.3, 5.45, 2.6, 2.95, 3.2, 4.6, 'liso', 0xd6d4ce);
  caja(7.05, 7.35, 2.7, 2.84, 3.02, 3.05, 'liso', 0x3b4048);
  ventana('frente', 5.8, 7.2, 1.0, 2.2, 8.8, { vidrio: VID, marco: 0xd8d8d4, nx: 2 });
  caja(7.7, 8.6, 0.06, 2.2, 8.74, 8.8, 'liso', 0x5a4335);

  // hipped tile roof over the carport
  const f = 2.95, yF = 2.95, yT = 3.72, zT = 4.6, xL = 5.3, hip = 1.0;
  cuad([xL, yF, f], [9.1, yF, f], [9.1, yT, zT], [xL + hip, yT, zT], 'liso', TEJA);
  cuad([xL, yF, f], [xL + hip, yT, zT], [xL, yF, zT], [xL, yF, (f + zT) / 2], 'liso', TEJA);
  cuad([9.1, 2.75, 3.1], [9.1, 2.75, zT], [9.1, yT, zT], [9.1, yF, f], 'liso', BLANCO);
  caja(5.3, 9.1, 2.89, 2.95, 2.95, 3.1, 'liso', TEJA);
  const nc = 19, wc = 3.8 / nc;
  for (let i = 0; i < nc; i++) {
    const a = xL + i * wc, m = a + wc * 0.35, b = a + wc * 0.7, h = 0.06;
    const t = Math.min(1, (a - xL + 0.05) / hip);
    const y1 = yF + (yT - yF) * t, z1 = f + (zT - f) * t;
    cuad([a, yF, f], [m, yF + h, f], [m, y1 + h, z1], [a, y1, z1], 'liso', TEJA2);
    cuad([m, yF + h, f], [b, yF, f], [b, y1, z1], [m, y1 + h, z1], 'liso', 0xb0745d);
  }
  // hip ridge
  cuad([xL, yF, f], [xL + 0.14, yF + 0.07, f], [xL + hip + 0.14, yT + 0.07, zT], [xL + hip, yT, zT], 'liso', 0xcb9680);

  // ---------- Front perimeter wall ----------
  caja(1.5, 5.3, 0, 2.6, 0.12, 0.32, 'concreto', MURO);
  caja(1.5, 5.3, 0, 0.35, 0.1, 0.12, 'concreto', ZOCALO);
  caja(1.47, 5.3, 2.6, 2.68, 0.1, 0.37, 'liso', 0xa8604f);
  caja(5.1, 5.3, 0, 2.6, 0.32, 4.2, 'concreto', MURO);
  caja(5.07, 5.3, 2.6, 2.68, 0.37, 4.2, 'liso', 0xa8604f);
  caja(0, 0.15, 0, 2.6, 0.5, 4.2, 'concreto', MURO);
  caja(0, 0.5, 0, 2.65, 0.12, 0.5, 'concreto', MURO);
  // no parking plate on the pillar
  caja(0.12, 0.4, 1.55, 1.95, 0.1, 0.12, 'liso', 0xf2f2f0);
  pano('frente', 0.17, 0.35, 1.7, 1.9, 0.098, 'liso', 0xb93a35);
  pano('frente', 0.21, 0.31, 1.74, 1.86, 0.096, 'liso', 0xf2f2f0);

  // ---------- Bar gates and grilles ----------
  const reja = (x0, x1, y0, y1, z, cada) => {
    const k = Math.round((x1 - x0) / cada);
    for (let i = 0; i <= k; i++) {
      const x = x0 + (x1 - x0 - 0.03) * i / k;
      caja(x, x + 0.03, y0, y1, z, z + 0.03, 'metal', NEGRO);
    }
    for (const y of [y0 + 0.08, (y0 + y1) / 2, y1 - 0.15])
      caja(x0, x1, y, y + 0.045, z - 0.005, z + 0.04, 'metal', NEGRO);
  };
  // pedestrian gate
  reja(0.5, 1.5, 0.05, 2.55, 0.2, 0.13);
  caja(0.5, 0.58, 0, 2.6, 0.17, 0.26, 'metal', NEGRO);
  caja(1.42, 1.5, 0, 2.6, 0.17, 0.26, 'metal', NEGRO);
  caja(1.22, 1.42, 1.1, 1.3, 0.18, 0.25, 'metal', NEGRO);
  // set-back grille on a low wall
  caja(5.4, 9.1, 0, 0.62, 2.75, 2.92, 'concreto', ZOCALO);
  caja(5.4, 9.1, 0.62, 0.68, 2.73, 2.94, 'concreto', 0xc3c1b6);
  reja(5.4, 9.05, 0.66, 2.6, 2.8, 0.17);

  // ---------- Electric fence on the front wall ----------
  const postes = [1.7, 3.4, 5.1];
  for (const x of postes)
    caja(x, x + 0.05, 2.66, 4.15, 0.2, 0.25, 'metal', NEGRO);
  for (let j = 0; j < 6; j++) {
    const y = 2.9 + j * 0.23;
    caja(1.7, 5.15, y, y + 0.012, 0.19, 0.202, 'metal', 0x777a7c);
    for (const x of postes) caja(x - 0.03, x + 0.08, y - 0.025, y + 0.035, 0.17, 0.21, 'metal', NEGRO);
  }

  // ---------- Back facade (inferred) ----------
  for (const [a, b] of [[0.9, 2.9], [5.9, 7.9]]) {
    ventana('fondo', a, b, 3.5, 4.75, 15.6 - 0.06, { vidrio: VID, marco: 0xd8d8d4, nx: 2, saliente: 0.05 });
    pano('fondo', a + 0.07, b - 0.07, 3.57, 4.68, 15.6, 'vidrio', VID);
    pano('fondo', a, b, 0.9, 2.3, 15.6, 'vidrio', VID);
  }
}
