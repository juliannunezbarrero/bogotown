export const medidas = { ancho: 8.7, fondo: 17.5, alto: 10.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ROSA = 0xd98b70, ROSA2 = 0xc97b62, LAD = 0xb8714c, LAD2 = 0xc98058, BLOQ = 0x9a9183;
  const CONC = 0x8f8b82, LATA = 0x5b5652, LATA2 = 0x453f3c, VERDE = 0x2f7a48, PASTO = 0x5f7f35;
  const BLANCO = 0xe4e2dc, NEGRO = 0x1d1d22, VID = 0x4a5660, AZUL = 0x4a4a78;

  // corrugated tin roof with ribs, sloping along z
  function lata(x0, x1, y0, z0, y1, z1, paso) {
    inclinado(x0, x1, y0, z0, y1, z1, 'metal', LATA);
    cuad([x0, y0 - 0.09, z0], [x1, y0 - 0.09, z0], [x1, y0, z0], [x0, y0, z0], 'metal', LATA2);
    cuad([x0, y0 - 0.09, z0], [x0, y1 - 0.09, z1], [x0, y1, z1], [x0, y0, z0], 'metal', LATA2);
    cuad([x1, y0 - 0.09, z0], [x1, y1 - 0.09, z1], [x1, y1, z1], [x1, y0, z0], 'metal', LATA2);
    cuad([x0, y0 - 0.09, z0], [x1, y0 - 0.09, z0], [x1, y1 - 0.09, z1], [x0, y1 - 0.09, z1], 'metal', LATA2);
    const n = Math.floor((x1 - x0) / paso);
    for (let i = 0; i < n; i++) {
      const a = x0 + (i + 0.25) * paso;
      inclinado(a, a + paso * 0.4, y0 + 0.02, z0, y1 + 0.02, z1, 'metal', i % 5 === 2 ? 0x74584a : 0x6d6863);
    }
  }

  // ---------- RETAINING WALL WITH MURAL (front right) ----------
  caja(3.9, 8.7, 0, 2.3, 0, 0.3, 'concreto', 0x77747a);
  caja(3.9, 8.7, 0, 2.3, 0.3, 7.5, 'concreto', CONC);
  pano('frente', 3.9, 8.7, 0, 2.27, -0.01, 'liso', AZUL);
  pano('frente', 3.9, 5.25, 0, 2.27, -0.015, 'liso', 0x2b3446);

  function arco(cx, cy, r0x, r0y, r1x, r1y, t0, t1, n, z, color) {
    for (let i = 0; i < n; i++) {
      const a = t0 + (t1 - t0) * i / n, b = t0 + (t1 - t0) * (i + 1) / n;
      cuad([cx + r0x * Math.cos(a), cy + r0y * Math.sin(a), z],
           [cx + r1x * Math.cos(a), cy + r1y * Math.sin(a), z],
           [cx + r1x * Math.cos(b), cy + r1y * Math.sin(b), z],
           [cx + r0x * Math.cos(b), cy + r0y * Math.sin(b), z], 'liso', color);
    }
  }
  const PI = Math.PI;
  // large white lettering
  arco(6.95, 0.12, 0, 0, 1.7, 1.92, 0, PI, 20, -0.02, 0x3f7fae);
  arco(6.95, 0.12, 0, 0, 1.64, 1.85, 0, PI, 20, -0.025, NEGRO);
  arco(6.95, 0.12, 0, 0, 1.55, 1.74, 0, PI, 20, -0.03, 0xd9d8d2);
  arco(7.25, 0.12, 0.75, 0.8, 1.1, 1.12, 0.15, PI * 0.9, 14, -0.035, NEGRO);
  arco(7.25, 0.12, 0.82, 0.86, 1.02, 1.02, 0.25, PI * 0.8, 12, -0.04, 0x8d6877);
  arco(7.35, 0.12, 0.3, 0.3, 0.62, 0.6, 0, PI, 12, -0.035, 0x2a2a30);
  arco(7.35, 0.12, 0.4, 0.38, 0.5, 0.48, 0.2, PI * 0.85, 10, -0.04, 0x4c86ad);
  arco(5.95, 0.72, 0.22, 0.24, 0.27, 0.3, 0, PI * 2, 14, -0.035, 0x55555c);
  arco(6.2, 1.15, 0.24, 0.32, 0.29, 0.37, 0, PI * 2, 14, -0.035, 0x55555c);
  // arrow
  cuad([8.3, 0.9, -0.035], [8.45, 0.9, -0.035], [8.38, 1.7, -0.035], [8.26, 1.7, -0.035], 'liso', BLANCO);
  cuad([8.1, 1.62, -0.036], [8.55, 1.6, -0.036], [8.33, 1.95, -0.036], [8.3, 1.95, -0.036], 'liso', NEGRO);
  cuad([8.17, 1.66, -0.04], [8.48, 1.65, -0.04], [8.33, 1.89, -0.04], [8.31, 1.89, -0.04], 'liso', BLANCO);
  // black tag strokes
  for (let i = 0; i < 6; i++) {
    const a = 6.1 + i * 0.32;
    cuad([a, 0.45, -0.045], [a + 0.05, 0.45, -0.045], [a + 0.12, 1.15, -0.045], [a + 0.07, 1.15, -0.045], 'liso', 0x25252a);
  }
  // painted portrait
  cuad([4.05, 0.05, -0.02], [5.15, 0.05, -0.02], [4.85, 1.25, -0.02], [4.3, 1.2, -0.02], 'liso', 0x8095a3);
  cuad([4.6, 0.05, -0.025], [4.95, 0.05, -0.025], [4.8, 1.15, -0.025], [4.62, 1.15, -0.025], 'liso', 0x262b36);
  arco(4.7, 1.55, 0, 0, 0.27, 0.48, 0, PI * 2, 14, -0.03, 0x84798a);
  arco(4.6, 1.78, 0, 0, 0.08, 0.08, 0, PI * 2, 8, -0.035, 0xb9b3bb);
  arco(4.83, 1.78, 0, 0, 0.08, 0.08, 0, PI * 2, 8, -0.035, 0xb9b3bb);
  cuad([4.65, 1.27, -0.035], [4.85, 1.3, -0.035], [4.85, 1.37, -0.035], [4.65, 1.34, -0.035], 'liso', BLANCO);
  for (let i = 0; i < 4; i++) pano('frente', 3.97, 4.27, 0.75 + i * 0.2, 0.89 + i * 0.2, -0.025, 'liso', i % 2 ? 0x9fb0ba : 0x66798a);
  // pale spray dots
  for (let i = 0; i < 7; i++) arco(5.3 + (i % 3) * 0.1, 0.75 + i * 0.18, 0, 0, 0.05, 0.05, 0, PI * 2, 6, -0.02, 0x7fb0d0);

  // green tube railing
  for (let i = 0; i < 4; i++) {
    const x = 3.98 + i * 1.53;
    caja(x, x + 0.06, 2.3, 3.4, 0.12, 0.18, 'metal', VERDE);
  }
  for (const y of [2.68, 3.02, 3.36]) {
    caja(3.98, 8.68, y, y + 0.05, 0.12, 0.18, 'metal', VERDE);
  }

  // planted embankment between the wall and the house
  inclinado(3.9, 8.7, 2.31, 0.3, 4.7, 7.5, 'liso', PASTO);
  cuad([8.69, 2.3, 0.3], [8.69, 2.3, 7.5], [8.69, 4.7, 7.5], [8.69, 2.31, 0.3], 'liso', 0x55702f);
  for (let i = 0; i < 14; i++) {
    const z = 0.7 + i * 0.46, x = 4.1 + ((i * 7) % 10) * 0.33;
    const y = 2.33 + (z - 0.3) * 0.332;
    inclinado(x, x + 1.1, y, z, y + 0.116, z + 0.35, 'liso', i % 2 ? 0x6f9140 : 0x4f6b2d);
  }

  // ---------- FRONT BRICK ANNEX (left) ----------
  caja(0.05, 3.9, 0, 2, 0, 7.5, 'concreto', 0x8c8678);
  caja(0.05, 3.9, 2, 4.4, 1.6, 7.5, 'ladrillo', LAD2);
  caja(2.15, 3.9, 2, 4.4, 0.1, 1.6, 'ladrillo', LAD2);
  // wedge walls up to the sloping roof
  cuad([3.9, 4.4, 0.1], [3.9, 4.4, 7.5], [3.9, 5.02, 7.5], [3.9, 4.46, 0.1], 'ladrillo', LAD2);
  cuad([0.05, 4.4, 0.1], [0.05, 4.4, 7.5], [0.05, 5.02, 7.5], [0.05, 4.46, 0.1], 'ladrillo', LAD);
  caja(0.05, 3.9, 4.32, 4.44, 0.1, 0.22, 'metal', LATA2);
  lata(0, 4.05, 4.53, -0.3, 5.13, 7.5, 0.2);
  // grey block repairs on the brick side wall
  for (let i = 0; i < 6; i++) {
    const z = 4.3 + (i % 2) * 0.25;
    pano('der', z, z + 0.75, 3.55 + i * 0.2, 3.73 + i * 0.2, 3.915, 'concreto', 0xaaa393);
  }
  // concrete corner post
  caja(3.82, 3.92, 2, 4.4, 0.08, 0.2, 'concreto', 0x81705f);
  // multi-pane glazed screen
  ventana('frente', 2.2, 3.8, 2.08, 4.28, 0.1, {vidrio: 0x858b8c, marco: 0x5a4c43, grosor: 0.05, nx: 6, ny: 9});
  // porch
  pano('frente', 0.1, 2.15, 2, 4.4, 1.59, 'liso', 0x3b3632);
  caja(1.4, 2.05, 2, 4.05, 1.52, 1.6, 'liso', 0x2f5574);
  ventana('frente', 1.5, 1.95, 3.1, 3.9, 1.52, {vidrio: 0x3b4b58, marco: 0x274760, grosor: 0.05});
  ventana('frente', 0.3, 1.2, 2.9, 3.95, 1.59, {vidrio: VID, marco: 0x6b5a4b, nx: 2});
  for (const x of [0.1, 1.1, 2.05]) caja(x, x + 0.08, 2, 4.44, 0.12, 0.2, 'metal', 0x6c6e6e);
  caja(0.18, 0.55, 2, 2.75, 0.14, 0.19, 'liso', 0x8a7965);
  caja(0.55, 1.1, 2, 2.65, 0.14, 0.19, 'metal', 0x9a9c99);
  baranda('frente', 0.18, 1.1, 2.65, 0.16, {alto: 0.35, color: 0x5d5148, cada: 0.18});
  // graffiti on the low wall
  pano('frente', 0.05, 1.2, 0.05, 1.95, -0.01, 'liso', 0x8f9d83);
  for (let i = 0; i < 6; i++) {
    const a = 0.12 + i * 0.17;
    cuad([a, 1.05, -0.02], [a + 0.08, 1.05, -0.02], [a + 0.17, 1.8, -0.02], [a + 0.07, 1.8, -0.02], 'liso', i % 2 ? 0xb9b974 : 0x9c6f7c);
  }
  pano('frente', 2.1, 3.85, 0.05, 1.93, -0.01, 'liso', 0x5b8ca5);
  for (let i = 0; i < 9; i++) {
    const a = 2.2 + (i % 3) * 0.52, y = 0.4 + Math.floor(i / 3) * 0.5;
    cuad([a, y, -0.02], [a + 0.36, y + 0.08, -0.02], [a + 0.28, y + 0.36, -0.02], [a + 0.07, y + 0.28, -0.02], 'liso', i % 2 ? 0x3e6f90 : 0x8a866f);
  }
  // metal gate, landing and ribbed ramp
  pano('frente', 1.3, 2.05, 1, 2, -0.012, 'liso', 0x34383c);
  caja(1.28, 2.07, 1.92, 1.98, -0.06, 0, 'metal', 0x65727c);
  for (let i = 0; i < 7; i++) caja(1.3 + i * 0.115, 1.35 + i * 0.115, 1, 1.94, -0.05, 0, 'metal', 0x65727c);
  caja(0.9, 2, 0, 1, -1.1, 0, 'concreto', 0x9b8f7c);
  cuad([2, 1, -1.1], [3.1, 0.02, -1.1], [3.1, 0.02, 0], [2, 1, 0], 'concreto', 0x8f897e);
  cuad([2, 0, -1.1], [3.1, 0, -1.1], [3.1, 0.02, -1.1], [2, 1, -1.1], 'concreto', 0x9b8f7c);
  for (let i = 0; i < 9; i++) {
    const x = 2.05 + i * 0.115, y = 1.015 - (x - 2) * 0.891;
    cuad([x, y, -1.08], [x + 0.04, y - 0.036, -1.08], [x + 0.04, y - 0.036, -0.03], [x, y, -0.03], 'concreto', 0x68645d);
  }
  // concrete steps next to the mural
  caja(3.15, 3.88, 0, 0.2, -0.9, 0, 'concreto', 0x8a8478);
  caja(3.15, 3.88, 0.2, 0.4, -0.5, 0, 'concreto', 0x8a8478);

  // ---------- PINK HOUSE ON THE UPPER TERRACE ----------
  caja(0.35, 8.35, 0, 4.7, 7.5, 17.3, 'concreto', BLOQ);
  caja(0.35, 8.35, 4.7, 7.25, 7.5, 17.3, 'concreto', ROSA);
  // upper storey: recessed left part, projecting right part
  caja(0.35, 4.5, 7.25, 9.75, 8.35, 17.3, 'concreto', ROSA);
  caja(4.5, 8.35, 7.25, 9.75, 7.95, 17.3, 'concreto', ROSA);
  // exposed block flank on the lower storey
  pano('der', 7.55, 17.3, 4.7, 7.2, 8.36, 'concreto', BLOQ);
  for (let i = 1; i < 11; i++) pano('der', 7.55, 17.3, 4.7 + i * 0.23, 4.72 + i * 0.23, 8.37, 'liso', 0x7c7468);
  // rough render courses
  for (let i = 1; i < 10; i++) {
    const y = 7.25 + i * 0.25;
    pano('der', 7.95, 17.3, y, y + 0.03, 8.36, 'liso', ROSA2);
    if (i < 3 || i > 8) {
      pano('frente', 0.35, 4.5, y, y + 0.025, 8.34, 'liso', ROSA2);
      pano('frente', 4.5, 8.35, y, y + 0.025, 7.94, 'liso', ROSA2);
    }
  }
  // tin ledge between storeys
  lata(0.2, 8.5, 7.24, 7.2, 7.45, 8.36, 0.22);

  // lower storey windows
  ventana('frente', 0.75, 2.15, 5.55, 6.75, 7.5, {vidrio: 0x7d8a90, marco: 0xc9c6bd, nx: 3});
  ventana('frente', 3.7, 6.9, 5.35, 6.85, 7.5, {vidrio: 0x46586a, marco: 0x3b2c26, grosor: 0.09, nx: 4});
  caja(7.3, 8.1, 4.7, 6.75, 7.44, 7.5, 'metal', 0x6a5548);

  // dark tin lean-to in front of the lower storey, on posts
  inclinado(4.3, 8.3, 5.3, 6.1, 5.65, 7.5, 'metal', 0x2b2727);
  caja(4.3, 8.3, 5.05, 5.32, 6.08, 6.14, 'metal', 0x2b2727);
  for (const x of [4.4, 6.25, 8.1]) caja(x, x + 0.08, 4.0, 5.3, 6.12, 6.2, 'metal', 0x3b322d);

  // upper storey windows
  ventana('frente', 1.05, 2.75, 7.95, 9.25, 8.35, {vidrio: 0x7b8588, marco: BLANCO, grosor: 0.08, nx: 3});
  ventana('frente', 5.5, 7.5, 7.95, 9.35, 7.95, {vidrio: 0x3d4346, marco: BLANCO, grosor: 0.08});
  caja(5.92, 5.98, 7.98, 9.32, 7.89, 7.95, 'metal', BLANCO);
  caja(5.4, 7.6, 7.86, 7.95, 7.83, 7.95, 'concreto', 0xc9b5a5);
  caja(0.95, 2.85, 7.86, 7.95, 8.23, 8.35, 'concreto', 0xc9b5a5);

  // sides and back (inferred)
  ventana('izq', 10.5, 11.7, 8.1, 9.2, 0.35, {vidrio: VID, marco: BLANCO, nx: 2});
  ventana('izq', 13.8, 15, 8.1, 9.2, 0.35, {vidrio: VID, marco: BLANCO, nx: 2});
  rejilla(0.8, 7.9, 7.9, 9.2, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 17.3, {vidrio: VID, marco: BLANCO, nx: 2});
  }, {margenX: 0.5, margenY: 0.05});
  ventana('fondo', 1.2, 2.6, 5.5, 6.7, 17.3, {vidrio: VID, marco: BLANCO, nx: 2});
  caja(5.4, 6.4, 4.7, 6.8, 17.3, 17.36, 'metal', 0x6a5548);

  // main tin roof and its wedge-shaped infill
  cuad([0.35, 9.75, 7.95], [8.35, 9.75, 7.95], [8.35, 9.8, 7.95], [0.35, 9.8, 7.95], 'liso', ROSA2);
  for (const x of [0.35, 8.35]) {
    cuad([x, 9.75, 7.95], [x, 9.75, 17.3], [x, 10.52, 17.3], [x, 9.8, 7.95], 'concreto', ROSA);
  }
  pano('fondo', 0.35, 8.35, 9.75, 10.52, 17.3, 'concreto', ROSA);
  lata(0.15, 8.55, 9.86, 7.55, 10.62, 17.45, 0.24);
  // timber eave beam
  caja(0.35, 8.35, 9.68, 9.79, 7.85, 7.97, 'liso', 0x5a4334);
  caja(0.35, 4.5, 9.6, 9.75, 7.95, 8.36, 'liso', 0x5a4334);
}
