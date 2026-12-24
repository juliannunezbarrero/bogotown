export const medidas = { ancho: 10, fondo: 20.5, alto: 9.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10, H = 9.4, ZB = 20.4;
  const muro = 0xd3d3d2, lado = 0xc6c6c4, junta = 0xa9aaab, remate = 0x77797b;
  const blanco = 0xe2e2df, oscuro = 0x25272a, marcoC = 0xc9cbcb;
  const X0 = 1.1, X1 = 9.1;

  // ---------- Main massing ----------
  caja(0, W, 0, 3.7, 1.0, ZB, 'liso', lado);
  caja(0, W, 3.7, 8.6, 0.4, ZB, 'liso', lado);

  // ---------- Front wall, built around real openings ----------
  caja(0, X0, 0, 9.32, 0, 1.0, 'liso', muro);
  caja(X1, W, 0, 9.32, 0, 1.0, 'liso', muro);
  caja(X0, X1, 3.7, 4.6, 0, 1.0, 'liso', muro);
  caja(X0, X1, 6.5, 9.32, 0, 0.4, 'liso', muro);

  // Parapets and coping
  caja(0, 0.2, 8.6, 9.1, 1.0, ZB, 'liso', lado);
  caja(W - 0.2, W, 8.6, 9.1, 1.0, ZB, 'liso', lado);
  caja(0.2, W - 0.2, 8.6, 9.1, ZB - 0.2, ZB, 'liso', lado);
  caja(0, W, 9.32, H, -0.04, 0.42, 'metal', remate);
  caja(0, 0.24, 9.1, 9.15, 1.0, ZB, 'metal', remate);
  caja(W - 0.24, W, 9.1, 9.15, 1.0, ZB, 'metal', remate);
  caja(0.24, W - 0.24, 9.1, 9.15, ZB - 0.24, ZB, 'metal', remate);

  // ---------- Facade panel joints ----------
  const jh = (a, b, y) => pano('frente', a, b, y - 0.012, y + 0.012, -0.008, 'liso', junta);
  const jv = (x, a, b) => pano('frente', x - 0.012, x + 0.012, a, b, -0.008, 'liso', junta);
  jh(0, W, 8.85);
  jh(0, W, 8.1);
  jh(0, W, 6.68);
  jh(0, X0, 5.55);
  jh(X1, W, 5.55);
  jh(0, W, 4.42);
  jh(0, W, 3.84);
  jh(0, X0, 2.7);
  jh(X1, W, 2.7);
  jh(0, X0, 1.35);
  jh(X1, W, 1.35);
  jv(X0, 3.84, 4.42);
  jv(6.45, 3.84, 4.42);

  // ---------- Upper display window (recessed) ----------
  ventana('frente', X0, X1, 4.6, 6.5, 0.32, {vidrio: 0xc3cbc8, marco: blanco, grosor: 0.06, saliente: 0.05});
  caja(X0, X1, 4.6, 4.66, 0.02, 0.4, 'liso', blanco);
  aviso('frente', 4.05, 6.0, 5.52, 5.98, 0.28, 'live your life', {fondo: 0xc3cbc8, tinta: 0xffffff});

  // Hanging jeans in the display
  const jean = (x, y, color) => {
    const z = 0.27;
    pano('frente', x + 0.02, x + 0.34, y + 0.78, y + 1.12, z, 'liso', color);
    cuad([x + 0.02, y + 0.8, z], [x + 0.17, y + 0.8, z], [x + 0.13, y, z], [x - 0.04, y, z], 'liso', color);
    cuad([x + 0.19, y + 0.8, z], [x + 0.34, y + 0.8, z], [x + 0.40, y, z], [x + 0.23, y, z], 'liso', color);
    pano('frente', x + 0.17, x + 0.19, y + 1.12, y + 1.3, z, 'metal', oscuro);
  };
  jean(1.45, 4.86, 0x526b8c);
  jean(2.1, 4.86, 0x24262d);
  jean(7.45, 4.86, 0x9db4c6);
  jean(8.2, 4.86, 0x20242c);

  // Small blue butterflies
  const mariposa = (x, y) => {
    const z = 0.265, c = 0x7488a6;
    cuad([x, y, z], [x - 0.15, y + 0.12, z], [x - 0.17, y - 0.02, z], [x - 0.07, y - 0.12, z], 'liso', c);
    cuad([x, y, z], [x + 0.15, y + 0.12, z], [x + 0.17, y - 0.02, z], [x + 0.07, y - 0.12, z], 'liso', c);
  };
  mariposa(3.0, 5.2);
  mariposa(3.45, 6.05);
  mariposa(6.45, 5.95);
  mariposa(7.0, 5.25);

  // ---------- Main sign ----------
  aviso('frente', 1.75, 8.6, 7.28, 7.95, -0.03, 'AMERICAN EAGLE', {fondo: muro, tinta: 0x1c1e21});
  aviso('frente', 3.9, 6.6, 6.84, 7.18, -0.03, 'OUTFITTERS', {fondo: muro, tinta: 0x1c1e21});

  // ---------- Ground floor ----------
  // Transom volume, also the ceiling of the recessed entrance
  caja(X0, X1, 2.7, 3.7, 0.16, 1.0, 'liso', blanco);
  // Pillars
  caja(4.2, 4.4, 0, 3.7, 0.04, 1.0, 'liso', blanco);
  caja(6.3, 6.6, 0, 3.7, 0.02, 1.0, 'liso', muro);
  // Transom frosted panes
  const mont = {vidrio: 0xa3aeaa, marco: marcoC, grosor: 0.06, saliente: 0.06};
  ventana('frente', X0, 4.2, 2.78, 3.68, 0.16, {...mont, nx: 2});
  ventana('frente', 4.4, 6.3, 2.78, 3.68, 0.16, mont);
  ventana('frente', 6.6, X1, 2.78, 3.68, 0.16, mont);
  // Beam below the transoms
  caja(X0, X1, 2.68, 2.8, 0.06, 0.2, 'metal', marcoC);

  // Recessed main entrance
  ventana('frente', X0, 4.2, 0.05, 2.68, 1.0, {vidrio: 0x2b2724, marco: 0x3a3b3c, grosor: 0.07, saliente: 0.05, nx: 3});
  pano('frente', X0, 4.2, 0, 0.06, 0.93, 'metal', 0x55585a);
  caja(3.02, 3.05, 0.9, 1.6, 0.88, 0.96, 'metal', 0xb9bcbd);

  // Second bay: dark glass door and pale panel
  ventana('frente', 4.4, 5.4, 0.05, 2.68, 0.8, {vidrio: 0x26282b, marco: 0x3a3b3c, grosor: 0.06, saliente: 0.05, nx: 2});
  caja(4.4, 5.4, 0, 2.7, 0.8, 1.0, 'liso', oscuro);
  caja(5.4, 6.3, 0, 2.7, 0.45, 1.0, 'liso', 0xc4c6c5);
  ventana('frente', 5.45, 6.27, 0.08, 2.66, 0.45, {vidrio: 0xaeb6b5, marco: marcoC, grosor: 0.05, saliente: 0.04});

  // Right shop window
  caja(6.6, X1, 0, 2.7, 0.22, 1.0, 'liso', blanco);
  caja(6.6, X1, 0, 0.28, 0.05, 0.22, 'liso', muro);
  ventana('frente', 6.6, X1, 0.28, 2.68, 0.22, {vidrio: 0x89948f, marco: marcoC, grosor: 0.06, saliente: 0.06});
  // Window graphic: floral panel with a round picture
  pano('frente', 6.95, 8.6, 0.42, 2.42, 0.17, 'liso', 0x4b5666);
  const disco = (cx, cy, rx, ry, z, color) => {
    const n = 16;
    for (let i = 0; i < n; i += 2) {
      const p = k => {
        const t = k * Math.PI * 2 / n;
        return [cx + rx * Math.cos(t), cy + ry * Math.sin(t), z];
      };
      cuad([cx, cy, z], p(i), p(i + 1), p(i + 2), 'liso', color);
    }
  };
  disco(7.75, 1.45, 0.66, 0.8, 0.16, 0xdcdeda);
  disco(7.75, 1.45, 0.59, 0.73, 0.15, 0x68765a);
  aviso('frente', 7.35, 8.15, 1.38, 1.6, 0.14, 'AMERICAN EAGLE', {fondo: 0x68765a, tinta: 0xffffff});

  // Wall boxes on the right pier
  caja(9.42, 9.66, 1.65, 1.95, -0.07, 0, 'metal', 0x3b3d3f);
  caja(9.42, 9.66, 1.15, 1.42, -0.07, 0, 'metal', 0x4b4d4f);

  // ---------- Party walls: discreet panel joints ----------
  for (let z = 4; z < 20; z += 4) {
    pano('izq', z - 0.015, z + 0.015, 0, 8.6, -0.006, 'liso', junta);
    pano('der', z - 0.015, z + 0.015, 0, 8.6, W + 0.006, 'liso', junta);
  }
  pano('izq', 0, ZB, 4.18, 4.21, -0.006, 'liso', junta);
  pano('der', 0, ZB, 4.18, 4.21, W + 0.006, 'liso', junta);

  // ---------- Back facade (inferred) ----------
  rejilla(0.8, 9.2, 4.9, 6.7, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: 0x6f7d82, marco: 0x55585a, nx: 2});
  }, {margenX: 0.4, margenY: 0.1});
  ventana('fondo', 5.6, 8.6, 1.1, 2.7, ZB, {vidrio: 0x6f7d82, marco: 0x55585a, nx: 3});
  caja(1.5, 3.3, 0, 2.5, ZB, ZB + 0.05, 'metal', 0x696c6e);
  pano('fondo', 2.39, 2.41, 0.05, 2.45, ZB + 0.06, 'liso', oscuro);
  pano('fondo', 0, W, 4.18, 4.21, ZB + 0.006, 'liso', junta);

  // ---------- Roof ----------
  techo(0.2, W - 0.2, 0.4, ZB - 0.2, 8.62, 'concreto', 0x8d8e8c);
  // Low skylights
  for (let i = 0; i < 3; i++) {
    const z = 5 + i * 3.6;
    caja(3.4, 6.6, 8.6, 8.8, z, z + 1.4, 'metal', 0xb4b7b8);
    techo(3.5, 6.5, z + 0.1, z + 1.3, 8.82, 'vidrio', 0x8fa3ab);
  }
  // Air-conditioning units
  caja(1.2, 2.4, 8.6, 9.3, 15.5, 16.6, 'metal', 0xa7aaab);
  caja(1.2, 2.4, 8.6, 9.3, 17.1, 18.2, 'metal', 0xa7aaab);
  techo(1.4, 2.2, 15.65, 16.45, 9.32, 'metal', 0x3b3d3f);
  techo(1.4, 2.2, 17.25, 18.05, 9.32, 'metal', 0x3b3d3f);
}
