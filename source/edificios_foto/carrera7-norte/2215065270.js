export const medidas = { ancho: 20.7, fondo: 8.0, alto: 6.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xa9694c, BRICK2 = 0x98583f, CONC = 0xa39c8d, CONC2 = 0x8a8478;
  const DARK = 0x2b2a29, GLASS = 0x39444a, FRAME = 0x5a5650, RUST = 0x7a5848;
  const ZINC = [0xc3c7c9, 0xaeb4b7, 0xd3d6d6, 0xb9bdbd, 0xa3a9ac];

  // Volume with a flat body and a wedge under a single-pitch roof (low at the front)
  function volumen(x0, x1, z0, z1, h0, h1, mat, col){
    caja(x0, x1, 0, h0, z0, z1, mat, col);
    for (const x of [x0, x1])
      cuad([x, h0 - 0.02, z0], [x, h0 - 0.02, z1], [x, h1, z1], [x, h0, z0], mat, col);
    pano('fondo', x0, x1, h0 - 0.02, h1, z1, mat, col);
  }

  // Zinc roof: sheets in slightly different greys, ribs and edge trims
  function cubierta(x0, x1, z0, z1, y0, y1, n, claros){
    const w = (x1 - x0) / n;
    for (let i = 0; i < n; i++){
      const a = x0 + i * w, b = a + w;
      const c = claros && i % 4 === 2 ? 0xe4e6e3 : ZINC[(i * 3 + 1) % 5];
      cuad([a, y0, z0], [b, y0, z0], [b, y1, z1], [a, y1, z1], 'metal', c);
      if (i > 0)
        cuad([a - 0.03, y0 + 0.035, z0], [a + 0.03, y0 + 0.035, z0],
             [a + 0.03, y1 + 0.035, z1], [a - 0.03, y1 + 0.035, z1], 'metal', 0x92989b);
    }
    caja(x0, x1, y0 - 0.1, y0 + 0.03, z0, z0 + 0.05, 'metal', 0x9da2a4);
    caja(x0, x1, y1 - 0.12, y1 + 0.04, z1 - 0.05, z1, 'metal', 0x8d9294);
    for (const x of [x0, x1])
      cuad([x, y0 - 0.1, z0], [x, y1 - 0.1, z1], [x, y1 + 0.03, z1], [x, y0 + 0.03, z0], 'metal', 0x979c9e);
  }

  // ---- 1. Left shed: sheet-metal and concrete-panel wall, low zinc roof ----
  volumen(0.2, 8.6, 0.2, 7.85, 3.35, 4.35, 'concreto', CONC2);
  cubierta(0, 8.6, -0.2, 8.0, 3.4, 4.47, 12, true);
  const chapa = [0x8f9290, 0x7b7f7e, 0xa3a59f, 0x6f7270, 0x94908a, 0x85807a];
  for (let i = 0; i < 12; i++){
    const a = 0.25 + i * 0.69;
    if (i === 8 || i === 9) continue;
    const top = 3.05 + ((i * 7) % 4) * 0.07;
    caja(a, a + 0.66, 0, top, 0.13, 0.21, 'metal', chapa[(i * 5 + 2) % 6]);
    for (let k = 1; k < 4; k++)
      caja(a + k * 0.165 - 0.02, a + k * 0.165 + 0.02, 0.05, top - 0.05, 0.1, 0.14, 'metal', chapa[(i * 5 + 3) % 6]);
    if (i % 3 === 1) pano('frente', a + 0.05, a + 0.6, 0, 0.55, 0.095, 'liso', RUST);
  }
  // sheet-metal gate
  caja(5.77, 7.12, 0, 2.45, 0.12, 0.21, 'metal', 0x5f5a54);
  caja(6.42, 6.47, 0.05, 2.4, 0.09, 0.13, 'metal', 0x3d3a37);
  ventana('frente', 5.85, 7.05, 2.55, 3.1, 0.2, {vidrio: GLASS, marco: FRAME, nx: 3});
  // concrete posts
  for (const x of [0.2, 2.95, 5.7, 8.35])
    caja(x, x + 0.16, 0, 3.32, 0.02, 0.21, 'concreto', 0x9b968a);

  // ---- 2. Taller brick volume with its own zinc roof ----
  volumen(8.6, 19.2, 2.2, 7.85, 5.4, 6.1, 'ladrillo', BRICK);
  // front brick bay reaching the ground beside the plastered room
  caja(8.6, 12.5, 0, 4.0, 1.0, 2.25, 'ladrillo', BRICK);
  caja(8.5, 12.5, 4.0, 4.1, 0.9, 2.25, 'concreto', CONC2);
  cubierta(8.4, 19.45, 1.85, 8.0, 5.42, 6.2, 15, false);
  // slender concrete frame
  for (const x of [8.6, 12.4, 15.6, 18.98])
    caja(x, x + 0.22, 4.0, 5.38, 2.14, 2.22, 'concreto', CONC);
  caja(8.6, 19.2, 5.2, 5.38, 2.13, 2.22, 'concreto', CONC);
  caja(8.6, 12.5, 2.65, 2.83, 0.95, 1.02, 'concreto', CONC);
  // darker repaired brickwork
  pano('frente', 8.9, 10.1, 0, 1.0, 0.985, 'ladrillo', BRICK2);
  pano('frente', 13.0, 15.2, 4.5, 5.1, 2.185, 'ladrillo', BRICK2);
  // upper dark opening and secondary windows
  ventana('frente', 16.1, 18.6, 4.42, 5.16, 2.2, {vidrio: 0x232a2e, marco: 0x6b5a4c, nx: 3});
  ventana('frente', 9.5, 11.5, 1.25, 2.45, 1.0, {vidrio: GLASS, marco: FRAME, nx: 2});
  caja(9.4, 11.6, 1.12, 1.22, 0.9, 1.02, 'concreto', CONC);

  // ---- 3. Right plastered room, lower roof, towards the lane ----
  volumen(12.5, 20.5, 0.2, 2.25, 3.55, 3.9, 'concreto', CONC);
  volumen(19.2, 20.5, 2.25, 7.85, 3.9, 4.3, 'ladrillo', BRICK2);
  cubierta(12.3, 20.7, -0.25, 2.2, 3.58, 4.0, 12, false);
  cubierta(19.2, 20.7, 2.2, 8.0, 4.0, 4.42, 2, false);
  caja(12.5, 20.5, 0, 0.4, 0.15, 0.22, 'concreto', 0x77726a);
  for (const x of [12.5, 15.2, 17.9, 20.3])
    caja(x, x + 0.2, 0, 3.5, 0.13, 0.22, 'concreto', CONC2);
  // damp stains and exposed brick patch
  pano('frente', 13.0, 14.6, 2.75, 3.35, 0.185, 'concreto', 0x8d8678);
  pano('frente', 18.2, 18.8, 0.4, 1.2, 0.185, 'ladrillo', BRICK2);
  ventana('frente', 13.2, 14.6, 1.35, 2.45, 0.2, {vidrio: GLASS, marco: FRAME, nx: 2});
  ventana('frente', 18.4, 19.8, 1.35, 2.45, 0.2, {vidrio: GLASS, marco: FRAME, nx: 2});
  // metal door with glazed transom
  caja(15.85, 17.15, 0, 2.2, 0.12, 0.22, 'metal', 0x4c4a48);
  caja(16.48, 16.52, 0.05, 2.15, 0.09, 0.13, 'metal', DARK);
  ventana('frente', 15.85, 17.15, 2.25, 2.7, 0.2, {vidrio: GLASS, marco: FRAME, nx: 2});

  // ---- Right side: dark doorways and posts seen from the lane ----
  caja(20.48, 20.56, 0, 2.6, 0.7, 1.9, 'metal', DARK);
  caja(20.48, 20.57, 0, 2.7, 2.9, 4.7, 'metal', 0x3a3533);
  for (let k = 1; k < 6; k++)
    caja(20.56, 20.59, 0.05, 2.65, 2.9 + k * 0.3 - 0.015, 2.9 + k * 0.3 + 0.015, 'metal', 0x55504c);
  ventana('der', 5.4, 6.9, 1.3, 2.5, 20.5, {vidrio: GLASS, marco: FRAME, nx: 2});
  for (const z of [2.25, 4.95, 7.6])
    caja(20.45, 20.6, 0, 3.85, z, z + 0.2, 'concreto', CONC2);
  ventana('der', 4.0, 5.4, 4.65, 5.25, 19.2, {vidrio: GLASS, marco: FRAME, nx: 2});

  // ---- Left side: party wall with concrete frame ----
  for (const z of [0.25, 2.7, 5.2, 7.6])
    caja(0.1, 0.22, 0, 3.3, z, z + 0.2, 'concreto', 0x9b968a);
  caja(0.1, 0.22, 3.1, 3.3, 0.25, 7.8, 'concreto', 0x9b968a);

  // ---- Back: brick infill, frame and a few small windows ----
  pano('fondo', 0.3, 8.5, 0.2, 3.1, 7.87, 'ladrillo', BRICK2);
  for (const x of [0.2, 4.3, 8.6, 12.1, 15.6, 18.98])
    caja(x, x + 0.22, 0, x < 8 ? 4.1 : 5.38, 7.83, 7.93, 'concreto', CONC);
  caja(8.6, 19.2, 2.7, 2.9, 7.83, 7.92, 'concreto', CONC);
  for (const x of [9.8, 13.2, 16.7])
    ventana('fondo', x, x + 1.3, 3.7, 4.7, 7.85, {vidrio: GLASS, marco: FRAME, nx: 2});
  ventana('fondo', 5.8, 7.0, 1.6, 2.4, 7.87, {vidrio: GLASS, marco: FRAME, nx: 2});
}
