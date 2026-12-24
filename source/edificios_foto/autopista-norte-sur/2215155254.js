export const medidas = { ancho: 34.9, fondo: 11.6, alto: 5.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const F = 'frente';
  // filled polygon (ellipse) on a front plane
  const disco = (cx, cy, rx, ry, z, mat, col) => {
    const n = 16, P = (i) => {
      const a = i * 2 * Math.PI / n;
      return [cx + rx * Math.cos(a), cy + ry * Math.sin(a), z];
    };
    for (let i = 0; i < n; i += 2) cuad([cx, cy, z], P(i), P(i + 1), P(i + 2), mat, col);
  };
  // roll-up shutter with slats
  const cortina = (x0, x1, y0, y1, z, col, col2) => {
    pano(F, x0, x1, y0, y1, z - 0.01, 'metal', col);
    const n = Math.max(1, Math.round((y1 - y0) / 0.17)), h = (y1 - y0) / n;
    for (let i = 0; i < n; i++)
      caja(x0, x1, y0 + i * h, y0 + i * h + h * 0.35, z - 0.035, z, 'metal', col2);
  };
  // shallow gabled sheet roof, ridge parallel to the street
  const tejado = (x0, x1, z0, z1, y, yc, col, colMuro) => {
    const zm = (z0 + z1) / 2;
    inclinado(x0, x1, y, z0, yc, zm, 'metal', col);
    inclinado(x0, x1, yc, zm, y, z1, 'metal', col);
    for (const x of [x0, x1]) {
      cuad([x, y, z0], [x, yc, zm], [x, y, z1], [x, y, zm], 'liso', colMuro);
    }
  };

  // ============ 1. COCINAS KITCHEN HOUSE (x 0 - 7.8) ============
  const GRIS = 0x3f444e, NEGRO = 0x1f2023, BLANCO = 0xe6e3da, ORO = 0xc98a24;
  caja(0, 7.8, 0, 4.75, 1.9, 11.6, 'concreto', 0xc9c8c4);
  tejado(0, 7.8, 1.9, 11.6, 4.77, 5.25, 0x8b8e90, 0xc9c8c4);

  // portal frame: pillars with a base that leans out to the street
  const pilar = (x0, x1) => {
    caja(x0, x1, 0, 2.65, 1.25, 1.9, 'liso', NEGRO);
    caja(x0, x1, 2.65, 5.4, 1.25, 1.9, 'liso', GRIS);
    const zb = 1.0, zm = 1.11, zt = 1.22, zf = 1.25;
    cuad([x0, 0, zb], [x1, 0, zb], [x1, 2.65, zm], [x0, 2.65, zm], 'liso', NEGRO);
    cuad([x0, 2.65, zm], [x1, 2.65, zm], [x1, 5.4, zt], [x0, 5.4, zt], 'liso', GRIS);
    for (const x of [x0, x1]) {
      cuad([x, 0, zb], [x, 0, zf], [x, 2.65, zf], [x, 2.65, zm], 'liso', NEGRO);
      cuad([x, 2.65, zm], [x, 2.65, zf], [x, 5.4, zf], [x, 5.4, zt], 'liso', GRIS);
    }
    cuad([x0, 5.4, zt], [x1, 5.4, zt], [x1, 5.4, zf], [x0, 5.4, zf], 'liso', GRIS);
    // panel joints
    pano(F, x0, x1, 3.98, 4.0, 1.14, 'liso', 0x2c3038);
  };
  pilar(0, 0.98);
  pilar(7.05, 7.8);
  caja(0.98, 7.05, 4.68, 5.4, 1.22, 1.9, 'liso', GRIS);
  for (let i = 1; i < 5; i++) pano(F, 0.98 + i * 1.21, 1.0 + i * 1.21, 4.68, 5.4, 1.21, 'liso', 0x2c3038);
  caja(0, 7.8, 5.4, 5.45, 1.2, 1.95, 'metal', 0x2f333b);
  // ochre lining of the recess
  caja(0.98, 7.05, 4.6, 4.68, 1.25, 1.9, 'liso', ORO);
  caja(6.87, 7.05, 2.62, 4.6, 1.25, 1.9, 'liso', ORO);
  caja(2.7, 3.4, 4.56, 4.6, 1.35, 1.45, 'liso', 0xf4f4f0);
  // white sign panel
  caja(0.98, 6.87, 2.62, 4.6, 1.7, 1.9, 'liso', BLANCO);
  for (let i = 1; i < 5; i++) pano(F, 0.98 + i * 1.178, 0.99 + i * 1.178, 2.62, 4.6, 1.69, 'liso', 0xcac7be);
  aviso(F, 2.95, 5.15, 3.72, 4.22, 1.66, 'Cocinas', {fondo: BLANCO, tinta: 0x25272b});
  aviso(F, 2.95, 6.5, 3.2, 3.71, 1.66, 'Kitchen House', {fondo: BLANCO, tinta: 0x25272b});
  aviso(F, 4.6, 6.8, 2.67, 2.86, 1.66, 'Constructora · Remodelación general', {fondo: BLANCO, tinta: 0x25272b});
  // round logo with golden house
  disco(2.4, 3.72, 0.42, 0.42, 1.67, 'liso', 0xa08a4c);
  disco(2.4, 3.72, 0.385, 0.385, 1.655, 'liso', 0x1b1c1c);
  pano(F, 2.22, 2.58, 3.45, 3.78, 1.64, 'liso', 0xc0a660);
  cuad([2.12, 3.76, 1.64], [2.68, 3.76, 1.64], [2.42, 4.03, 1.64], [2.38, 4.03, 1.64], 'liso', 0xc0a660);
  for (let i = 0; i < 3; i++) pano(F, 2.29 + i * 0.09, 2.32 + i * 0.09, 3.5, 3.77, 1.63, 'liso', 0x1b1c1c);

  // ground floor: two dark shutters and central pier
  caja(0.98, 7.05, 0, 0.12, 1.6, 1.9, 'concreto', 0x8a7768);
  caja(3.42, 4.08, 0, 2.62, 1.6, 1.9, 'liso', 0x25262a);
  cortina(0.98, 3.42, 0.12, 2.62, 1.88, 0x232528, 0x34363a);
  cortina(4.08, 7.05, 0.12, 2.62, 1.88, 0x232528, 0x34363a);
  // graffiti
  const zg = 1.835;
  disco(2.82, 1.22, 0.45, 0.68, zg, 'liso', 0xdfe6da);
  disco(2.82, 1.22, 0.39, 0.61, zg - 0.006, 'liso', 0x5d9a3c);
  pano(F, 2.58, 3.06, 0.98, 1.2, zg - 0.012, 'liso', 0xe8ebe2);
  pano(F, 2.6, 3.04, 1.08, 1.1, zg - 0.016, 'liso', 0x22301c);
  pano(F, 2.6, 2.78, 1.4, 1.48, zg - 0.012, 'liso', 0x1c2a18);
  pano(F, 2.86, 3.04, 1.4, 1.48, zg - 0.012, 'liso', 0x1c2a18);
  disco(1.65, 1.6, 0.35, 0.42, zg, 'liso', 0xd5d8d2);
  disco(1.28, 1.85, 0.17, 0.2, zg - 0.004, 'liso', 0x8d9a8a);
  disco(2.02, 1.85, 0.17, 0.2, zg - 0.004, 'liso', 0x8d9a8a);
  pano(F, 1.4, 1.9, 1.86, 2.02, zg - 0.008, 'liso', 0x4c8436);
  disco(1.52, 1.65, 0.08, 0.07, zg - 0.008, 'liso', 0x222222);
  disco(1.78, 1.65, 0.08, 0.07, zg - 0.008, 'liso', 0x222222);
  cuad([1.15, 0.8, zg - 0.008], [2.2, 0.8, zg - 0.008], [1.9, 1.2, zg - 0.008], [1.4, 1.2, zg - 0.008], 'liso', 0x4c8436);
  aviso(F, 4.5, 6.6, 1.72, 2.05, zg, 'CRIAR Y NUPETE', {fondo: 0x2a2c2f, tinta: 0xd8d8d8});
  aviso(F, 4.35, 6.85, 0.5, 1.6, zg, 'RAPEM', {fondo: 0x2a2c2f, tinta: 0xd4d4d8});

  // ============ 2. ALKALA (x 7.8 - 19.0) ============
  const A = 2.75;
  caja(7.8, 19.0, 0, 4.5, A, 11.6, 'concreto', 0xb9b6ad);
  tejado(7.8, 19.0, A, 11.6, 4.52, 5.05, 0x84827c, 0xb9b6ad);
  // full-width billboard
  caja(7.85, 18.95, 3.45, 5.4, 2.47, A, 'metal', 0x26352f);
  const zs = 2.45;
  pano(F, 7.9, 14.3, 3.5, 5.36, zs, 'liso', 0x22352f);
  aviso(F, 8.0, 14.2, 4.82, 5.3, zs - 0.015, 'DISEÑOS REMODELACIÓN Y ACABADOS', {fondo: 0x22352f, tinta: 0xf2f4ee});
  aviso(F, 8.0, 14.2, 4.56, 4.8, zs - 0.015, 'PISOS LAMINADO - SPC - CORTINAS Y PORCELANATOS', {fondo: 0x22352f, tinta: 0xe6e9e2});
  aviso(F, 8.0, 14.2, 4.32, 4.54, zs - 0.015, 'GUARDAESCOBAS - PERFILERIA - NACIONAL E IMPORTADA', {fondo: 0x22352f, tinta: 0xe6e9e2});
  const fotos = [0xc9d2c4, 0xdfe2da, 0xb9c878, 0xd8dcd4];
  for (let i = 0; i < 4; i++) {
    const a = 8.02 + i * 1.12;
    pano(F, a, a + 1.02, 3.56, 4.26, zs - 0.015, 'liso', fotos[i]);
    pano(F, a + 0.15, a + 0.8, 3.64, 3.84, zs - 0.025, 'liso', 0x59645a);
    pano(F, a + 0.3, a + 0.62, 3.98, 4.16, zs - 0.025, 'liso', 0x9aa79a);
  }
  aviso(F, 12.55, 15.2, 3.56, 4.26, zs - 0.02, 'OUTLET', {fondo: 0xb5bf62, tinta: 0xd8dc9a});
  pano(F, 14.3, 18.9, 4.45, 5.36, zs, 'liso', 0x9db39a);
  pano(F, 14.3, 18.9, 3.5, 4.45, zs, 'liso', 0xa9c05a);
  cuad([14.3, 4.3, zs - 0.01], [15.8, 4.1, zs - 0.01], [17.3, 4.75, zs - 0.01], [14.3, 4.6, zs - 0.01], 'liso', 0x4d7263);
  aviso(F, 14.6, 18.7, 4.7, 5.32, zs - 0.02, 'ALKALA', {fondo: 0x9db39a, tinta: 0xdfe3c4});
  aviso(F, 15.9, 18.8, 4.12, 4.42, zs - 0.02, '311 477 0028', {fondo: 0xa9c05a, tinta: 0xe9efcf});
  aviso(F, 15.4, 18.1, 3.55, 3.78, zs - 0.02, 'CONSTRUCTORA ALKALA', {fondo: 0xa9c05a, tinta: 0xeef2da});
  pano(F, 18.12, 18.85, 3.6, 4.0, zs - 0.02, 'liso', 0xdde3b4);
  // rail and posts above the billboard
  caja(7.9, 18.95, 5.56, 5.6, 2.55, 2.59, 'metal', 0x4a4a48);
  for (let i = 0; i < 7; i++) caja(8.0 + i * 1.8, 8.05 + i * 1.8, 5.4, 5.68, 2.55, 2.6, 'metal', 0x4a4a48);

  // left entrance
  pano(F, 7.82, 8.15, 0, 3.45, A - 0.01, 'liso', 0xd9d8d0);
  caja(8.15, 10.45, 2.12, 3.38, A - 0.09, A, 'liso', 0xa5cf9a);
  aviso(F, 8.35, 10.25, 2.88, 3.24, A - 0.11, 'ALKALA', {fondo: 0xa5cf9a, tinta: 0xb09a3c});
  pano(F, 8.95, 9.75, 2.24, 2.74, A - 0.11, 'liso', 0xe2eadb);
  pano(F, 9.05, 9.65, 2.28, 2.48, A - 0.12, 'liso', 0x4f5b48);
  pano(F, 8.3, 9.95, 0, 2.12, A - 0.01, 'liso', 0x23211f);
  ventana(F, 8.95, 9.9, 0.05, 2.08, A - 0.01, {vidrio: 0x6d7a7c, marco: 0x4a4038, grosor: 0.06});
  caja(8.3, 8.9, 0, 2.1, A - 0.05, A, 'liso', 0x5a4030);
  // stone-clad pier
  caja(10.45, 11.85, 0, 2.3, A - 0.06, A, 'concreto', 0x9c8a76);
  for (let i = 0; i < 5; i++) pano(F, 10.45, 11.85, 0.42 + i * 0.42, 0.44 + i * 0.42, A - 0.07, 'liso', 0x7c6c5c);
  disco(11.1, 1.65, 0.36, 0.42, A - 0.08, 'liso', 0x2e3036);
  disco(11.1, 1.65, 0.29, 0.34, A - 0.09, 'liso', 0xb9bcc0);
  disco(11.12, 1.66, 0.14, 0.2, A - 0.1, 'liso', 0x3a3d44);
  pano(F, 10.5, 11.8, 2.3, 3.42, A - 0.01, 'liso', 0xcfcdc4);

  // banner over the shops
  caja(11.85, 18.35, 2.52, 3.4, A - 0.09, A, 'liso', 0x9fbf9a);
  pano(F, 11.9, 13.4, 2.57, 3.35, A - 0.1, 'liso', 0xb8cc86);
  pano(F, 13.45, 15.35, 2.57, 3.35, A - 0.1, 'liso', 0xc3c9b4);
  pano(F, 13.7, 14.4, 2.75, 3.02, A - 0.11, 'liso', 0x2c2a28);
  pano(F, 14.55, 15.15, 2.75, 3.0, A - 0.11, 'liso', 0x2c2a28);
  pano(F, 12.2, 13.0, 2.72, 2.95, A - 0.11, 'liso', 0xe6e6dc);
  aviso(F, 15.8, 18.1, 3.05, 3.33, A - 0.11, 'ALKALA', {fondo: 0x9fbf9a, tinta: 0xb8942e});
  aviso(F, 16.4, 17.9, 2.78, 3.02, A - 0.11, 'Ingeniería', {fondo: 0x9fbf9a, tinta: 0x3b4a3c});
  caja(11.85, 18.35, 2.24, 2.52, A - 0.11, A, 'liso', 0x1d1e20);
  aviso(F, 12.1, 15.0, 2.27, 2.49, A - 0.13, 'Tableta de Gres', {fondo: 0x1d1e20, tinta: 0xeeeeee});
  aviso(F, 15.7, 18.2, 2.27, 2.49, A - 0.13, 'Productos en pizarra para: Gres - Cerámica - Porcelanato', {fondo: 0x1d1e20, tinta: 0xeeeeee});
  // half-open shutter with timber leaning in the doorway
  pano(F, 11.85, 15.1, 0, 2.24, A - 0.01, 'liso', 0x1b1816);
  cortina(11.85, 15.1, 1.86, 2.24, A - 0.02, 0x8f9496, 0xb0b5b7);
  const mad = [0x8a6a4c, 0x6f5038, 0xa58460, 0x5c4433];
  for (let i = 0; i < 12; i++) {
    const a = i < 4 ? 11.95 + i * 0.17 : 13.35 + (i - 4) * 0.2;
    caja(a, a + 0.13, 0, 1.3 + ((i * 7) % 5) * 0.1, A - 0.06, A, 'liso', mad[i % 4]);
  }
  // pier and closed shutter with graffiti
  caja(15.1, 15.6, 0, 2.24, A - 0.08, A, 'ladrillo', 0x94705a);
  caja(15.15, 15.35, 0, 1.75, A - 0.13, A - 0.08, 'liso', 0xb58a63);
  caja(15.1, 18.35, 0, 0.14, A - 0.25, A, 'ladrillo', 0x9a6a54);
  caja(15.6, 18.35, 0.14, 0.42, A - 0.04, A, 'concreto', 0x8e7c69);
  cortina(15.6, 18.35, 0.42, 2.24, A - 0.01, 0xa3aaae, 0xbcc3c7);
  aviso(F, 15.8, 18.2, 0.8, 1.95, A - 0.055, 'JERN', {fondo: 0x9aa3a9, tinta: 0x25272d});
  aviso(F, 16.0, 17.6, 0.46, 0.74, A - 0.055, 'EPE', {fondo: 0xaab1b5, tinta: 0x4e8296});
  // black tiled pier
  caja(18.35, 19.0, 0, 3.45, A - 0.12, A, 'liso', 0x1c1d20);
  for (let i = 1; i < 9; i++) pano(F, 18.35, 19.0, i * 0.38, i * 0.38 + 0.015, A - 0.13, 'liso', 0x3a3c40);
  pano(F, 18.67, 18.685, 0, 3.45, A - 0.13, 'liso', 0x3a3c40);
  aviso(F, 18.45, 18.9, 1.0, 1.3, A - 0.14, 'YAS', {fondo: 0x1c1d20, tinta: 0xc9c04a});
  pano('der', A, 4.7, 0, 3.45, 19.01, 'liso', 0x1f2023);

  // ============ 3. PAPELES & PISOS (x 19.0 - 34.3) ============
  const X = 19.0, P = 4.7, D = 34.3;
  const MARCO = 0x2d323b, VID = 0x7d8b92, VID2 = 0x56636b;
  caja(X, D, 0, 3.95, P, 11.6, 'liso', 0x343941);
  tejado(X, D, P, 11.6, 3.97, 4.6, 0x8d9091, 0xb5b4af);
  pano('der', P, 11.6, 0, 3.95, D + 0.01, 'concreto', 0xc4c2bc);
  // plinth
  caja(X, X + 5.05, 0, 0.3, P - 0.07, P, 'liso', 0x262b34);
  caja(X + 9.2, D, 0, 0.3, P - 0.07, P, 'liso', 0x262b34);
  // structural posts
  for (const a of [0, 1.28, 4.79, 11.2, 15.06])
    caja(X + a, X + a + 0.24, 0, 3.9, P - 0.1, P, 'metal', MARCO);
  const V = (a, b, y0, y1, nx, v) =>
    ventana(F, X + a, X + b, y0, y1, P, {vidrio: v, marco: MARCO, grosor: 0.07, saliente: 0.06, nx: nx, ny: 1});
  // lower shop windows
  V(0.27, 1.25, 0.36, 2.55, 1, VID);
  V(1.56, 4.76, 0.36, 2.55, 2, VID);
  V(9.25, 11.17, 0.36, 2.55, 2, VID2);
  V(11.48, 15.03, 0.36, 2.55, 3, VID);
  // clerestory
  V(0.27, 1.25, 2.9, 3.72, 1, VID2);
  V(1.56, 3.18, 2.9, 3.72, 1, VID2);
  V(5.08, 7.68, 2.9, 3.72, 2, VID2);
  V(7.75, 9.38, 2.9, 3.72, 1, VID2);
  V(9.45, 11.17, 2.9, 3.72, 1, VID2);
  V(13.0, 15.03, 2.9, 3.72, 2, VID2);
  // "Techos & Pisos en PVC" panels
  for (const a of [3.24, 11.5]) {
    caja(X + a, X + a + 1.46, 2.88, 3.72, P - 0.08, P, 'liso', 0xd5dde0);
    aviso(F, X + a + 0.1, X + a + 0.95, 3.45, 3.68, P - 0.1, 'Techos', {fondo: 0xd5dde0, tinta: 0x24304a});
    aviso(F, X + a + 0.1, X + a + 0.95, 3.2, 3.43, P - 0.1, '& Pisos', {fondo: 0xd5dde0, tinta: 0x24304a});
    aviso(F, X + a + 0.5, X + a + 1.4, 2.92, 3.17, P - 0.1, 'en PVC', {fondo: 0xd5dde0, tinta: 0x24304a});
  }
  // entrance: glass leaves with transoms and the open doorway
  V(5.08, 6.36, 0.05, 1.95, 1, VID2);
  V(5.08, 6.36, 2.02, 2.55, 1, VID2);
  V(7.75, 9.15, 0.05, 2.0, 1, VID2);
  V(7.75, 9.15, 2.07, 2.55, 1, VID2);
  pano(F, X + 6.4, X + 7.7, 0, 2.58, P - 0.01, 'liso', 0x2a211c);
  caja(X + 6.4, X + 7.7, 0, 0.05, P - 0.1, P, 'liso', 0x8a6a50);
  caja(X + 6.34, X + 6.42, 0, 2.58, P - 0.08, P, 'metal', MARCO);
  caja(X + 7.68, X + 7.76, 0, 2.58, P - 0.08, P, 'metal', MARCO);
  caja(X + 6.22, X + 6.26, 0.85, 1.25, P - 0.12, P - 0.05, 'metal', 0xb0b2b4);
  caja(X + 9.05, X + 9.09, 0.85, 1.25, P - 0.12, P - 0.05, 'metal', 0xb0b2b4);
  aviso(F, X + 0.36, X + 0.0 + 1.16, 0.42, 0.6, P - 0.03, 'PISOS', {fondo: 0x7d8b92, tinta: 0xe4e6e6});

  // cream lettering band
  const CREMA = 0xe2bd93;
  caja(X + 0.15, D, 2.58, 2.86, P - 0.16, P, 'liso', CREMA);
  const banda = [
    [0.3, 2.45, 'PISOS EN MADERA'], [2.65, 4.85, 'PULIDAS SIN POLVO'],
    [5.2, 7.6, 'PAPEL COLGADURA'], [7.95, 11.4, 'PERSIANAS MOTORIZADAS O MANUALES'],
    [11.75, 13.3, 'CORTINAS'], [13.5, 15.1, 'PISOS PVC']
  ];
  for (const b of banda)
    aviso(F, X + b[0], X + b[1], 2.61, 2.83, P - 0.18, b[2], {fondo: CREMA, tinta: 0x2b2622});

  // blue awning over the entrance
  const t0 = X + 4.9, t1 = X + 7.95, zt = 3.95, AZUL = 0x2c4f9e;
  inclinado(t0, t1, 3.32, zt, 3.66, P, 'liso', AZUL);
  caja(t0, t1, 2.72, 3.32, zt, zt + 0.04, 'liso', AZUL);
  for (const x of [t0, t1])
    cuad([x, 2.72, zt], [x, 3.32, zt], [x, 3.66, P], [x, 2.9, P], 'liso', 0x24407f);
  aviso(F, t0 + 0.55, t1 - 0.5, 2.99, 3.29, zt - 0.02, 'Papeles & Pisos', {fondo: 0xeceaf0, tinta: 0xc0468c});
  aviso(F, t0 + 0.05, t1 - 0.05, 2.73, 2.97, zt - 0.02, 'Tel: 312 491 6108', {fondo: 0x1c2740, tinta: 0xf2f2f2});

  // corrugated eave
  inclinado(X, D, 3.86, P - 0.33, 3.97, P, 'metal', 0xc2c4c3);
  for (let i = 0; i < 76; i++) {
    const a = X + 0.03 + i * 0.2;
    caja(a, a + 0.1, 3.83, 3.89, P - 0.34, P - 0.28, 'metal', 0xd6d7d5);
  }
  caja(X, D, 3.8, 3.86, P - 0.3, P, 'metal', 0x5b5e62);

  // long pale billboard on the roof edge
  const zb = P - 0.02, LONA = 0xc9cbcc;
  caja(X + 0.2, D, 3.93, 5.2, P, P + 0.16, 'metal', LONA);
  for (let i = 1; i < 11; i++) pano(F, X + 0.2 + i * 1.37, X + 0.215 + i * 1.37, 3.98, 5.18, zb + 0.01, 'liso', 0xb2b5b7);
  aviso(F, X + 0.4, X + 2.0, 4.78, 4.98, zb, 'PISOS LAMINADOS', {fondo: LONA, tinta: 0xb4b7b9});
  aviso(F, X + 0.4, X + 2.0, 4.52, 4.72, zb, 'MADERA MACIZA', {fondo: LONA, tinta: 0xb4b7b9});
  aviso(F, X + 0.4, X + 2.0, 4.26, 4.46, zb, 'PULIDAS DE PISOS', {fondo: LONA, tinta: 0xb4b7b9});
  // staircase picture
  pano(F, X + 2.45, X + 3.3, 4.05, 4.98, zb, 'liso', 0xb9bbbb);
  for (let i = 0; i < 5; i++)
    cuad([X + 2.48, 4.82 - i * 0.15, zb - 0.01], [X + 3.25, 4.6 - i * 0.12, zb - 0.01],
         [X + 3.25, 4.65 - i * 0.12, zb - 0.01], [X + 2.48, 4.88 - i * 0.15, zb - 0.01], 'liso', 0x3a3b3d);
  // curtain picture
  pano(F, X + 3.8, X + 4.42, 4.05, 5.08, zb, 'liso', 0xa3a7a9);
  pano(F, X + 3.87, X + 4.08, 4.1, 5.0, zb - 0.01, 'liso', 0xd9dbdb);
  pano(F, X + 4.15, X + 4.35, 4.1, 5.0, zb - 0.01, 'liso', 0x6f7476);
  // main name
  aviso(F, X + 4.65, X + 7.4, 4.62, 5.08, zb, 'Papeles', {fondo: LONA, tinta: 0x55585b});
  aviso(F, X + 4.65, X + 7.1, 4.08, 4.58, zb, '& Pisos', {fondo: LONA, tinta: 0x55585b});
  aviso(F, X + 7.15, X + 8.85, 4.05, 4.28, zb, 'Los Especialistas', {fondo: LONA, tinta: 0x8b8e90});
  pano(F, X + 7.7, X + 8.25, 4.3, 5.02, zb, 'liso', 0xaeb1b2);
  pano(F, X + 7.8, X + 8.15, 4.3, 4.55, zb - 0.01, 'liso', 0x505355);
  pano(F, X + 8.95, X + 10.1, 4.2, 5.05, zb, 'liso', 0xa9acad);
  pano(F, X + 9.0, X + 9.5, 4.25, 4.55, zb - 0.01, 'liso', 0x3b3d3f);
  pano(F, X + 9.65, X + 10.0, 4.35, 4.7, zb - 0.01, 'liso', 0x4a4c4e);
  aviso(F, X + 10.3, X + 12.9, 4.8, 5.06, zb, 'IMPORTADOR', {fondo: LONA, tinta: 0x8d9093});
  aviso(F, X + 10.6, X + 12.6, 4.5, 4.77, zb, 'DIRECTO', {fondo: LONA, tinta: 0x8d9093});
  disco(X + 10.45, 4.24, 0.16, 0.16, zb, 'liso', 0x6fae8c);
  aviso(F, X + 10.7, X + 12.9, 4.1, 4.4, zb, '320 494 1610', {fondo: LONA, tinta: 0xeff1f1});
  pano(F, X + 13.4, X + 14.9, 4.15, 5.05, zb, 'liso', 0xb0b3b4);
  pano(F, X + 13.6, X + 14.5, 4.2, 4.5, zb - 0.01, 'liso', 0x55585a);
  // billboard posts and rear braces
  for (let i = 0; i < 6; i++) {
    const a = X + 0.4 + i * 2.88;
    caja(a, a + 0.05, 3.95, 5.32, P + 0.14, P + 0.2, 'metal', 0x3c3e40);
    cuad([a, 5.0, P + 0.18], [a + 0.05, 5.0, P + 0.18], [a + 0.05, 4.1, P + 1.2], [a, 4.1, P + 1.2], 'metal', 0x55585a);
  }

  // ============ BACK ============
  const B = 11.6, atras = {vidrio: 0x5f6c73, marco: 0x55585c, grosor: 0.06, saliente: 0.04, nx: 2, ny: 1};
  for (const a of [1.2, 5.0, 9.0, 12.6, 16.2, 20.4, 24.2, 30.6])
    ventana('fondo', a, a + 1.5, 2.2, 3.1, B, atras);
  for (const a of [3.4, 14.6, 28.0]) {
    caja(a, a + 1.0, 0, 2.1, B - 0.02, B, 'metal', 0x4b4f54);
    pano('fondo', a, a + 1.0, 0, 2.1, B + 0.005, 'metal', 0x4b4f54);
  }
}
