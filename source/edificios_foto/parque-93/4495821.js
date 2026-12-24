export const medidas = { ancho: 20.2, fondo: 36.6, alto: 9.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x1f2023, NEGRO2 = 0x2b2c30, GRIS = 0x4b4d53, TAN = 0xb79d72, ROJO = 0x5a1f1b;
  const TEJA = 0x8f4640, VID = 0x2c3338, CLARO = 0xb9b8b2, MARCO = 0x18191b;

  // ---------- MAIN VOLUMES ----------
  // black two-storey corner block
  caja(2.4, 15, 0, 5.6, 4.6, 16, 'liso', NEGRO2);
  caja(10.2, 15, 3.1, 5.6, 4.25, 4.6, 'liso', GRIS);
  caja(2.0, 15.3, 5.6, 5.75, 3.8, 16, 'liso', NEGRO);
  caja(1.85, 15.45, 5.75, 5.95, 3.6, 16, 'liso', 0x292b30);
  techo(2.0, 15.3, 3.8, 15.9, 5.97, 'concreto', 0x66675f);
  // low block on the right, behind the lattice
  caja(15, 20.2, 0, 3.1, 4.6, 16, 'concreto', 0x77736b);
  // tan hall
  caja(2.4, 20.2, 0, 5.6, 16, 31.5, 'concreto', TAN);
  caja(2.15, 20.2, 5.6, 5.95, 16, 31.6, 'metal', ROJO);
  techo(2.3, 20.1, 16.1, 31.5, 5.97, 'concreto', 0x6d6a64);
  caja(2.1, 2.5, 3.6, 5.75, 15.7, 16.35, 'concreto', CLARO);
  // rear unit with gold glass
  caja(2.4, 20.2, 0, 3.75, 31.5, 36.6, 'liso', NEGRO2);
  caja(3.1, 14, 3.75, 5.35, 31.5, 36.5, 'concreto', CLARO);
  caja(2.8, 14.2, 5.35, 5.55, 31.5, 36.6, 'concreto', 0xc9c8c2);

  // ---------- ROOF PAVILION WITH CLERESTORY AND BLUE TILES ----------
  caja(5, 18, 5.95, 6.9, 17.5, 30.5, 'ladrillo', 0x9a5a44);
  ventana('izq', 17.8, 30, 6.1, 6.85, 5, {vidrio: 0x9fb0b8, marco: 0x2a2a2a, nx: 20});
  ventana('der', 17.8, 30, 6.1, 6.85, 18, {vidrio: 0x9fb0b8, marco: 0x2a2a2a, nx: 20});
  ventana('frente', 5.4, 17.6, 6.1, 6.85, 17.5, {vidrio: 0x9fb0b8, marco: 0x2a2a2a, nx: 18});
  ventana('fondo', 5.4, 17.6, 6.1, 6.85, 30.5, {vidrio: 0x9fb0b8, marco: 0x2a2a2a, nx: 18});
  caja(4.4, 18.6, 6.9, 7.25, 16.9, 31.1, 'metal', 0x76402f);
  {
    const A = 4.6, B = 18.4, C = 17.1, D = 30.9, a = 8.2, b = 14.8, c = 20.2, d = 27.8, y = 7.25, Y = 8.3, T = 0x3c4a63;
    cuad([A,y,C],[A,y,D],[a,Y,d],[a,Y,c], 'metal', T);
    cuad([B,y,C],[B,y,D],[b,Y,d],[b,Y,c], 'metal', T);
    cuad([A,y,C],[B,y,C],[b,Y,c],[a,Y,c], 'metal', T);
    cuad([A,y,D],[B,y,D],[b,Y,d],[a,Y,d], 'metal', T);
    techo(a, b, c, d, Y, 'metal', 0x46536a);
    for (let i = 1; i < 46; i++) {
      const t = i / 46, z0 = C + (D - C) * t, z1 = c + (d - c) * t;
      cuad([A,y+0.03,z0-0.03],[A,y+0.03,z0+0.03],[a,Y+0.03,z1+0.03],[a,Y+0.03,z1-0.03], 'metal', 0x222b3d);
      const x0 = A + (B - A) * t, x1 = a + (b - a) * t;
      cuad([x0-0.03,y+0.03,C],[x0+0.03,y+0.03,C],[x1+0.03,Y+0.03,c],[x1-0.03,Y+0.03,c], 'metal', 0x222b3d);
    }
    caja(8.3, 8.35, 8.2, 9.2, 25, 25.05, 'metal', 0x555555);
  }
  // silver extractor and roof duct
  caja(2.7, 3.5, 5.95, 6.45, 17.2, 18.1, 'metal', 0xc3c6c8);
  caja(2.6, 3.6, 6.45, 6.55, 17.1, 18.2, 'metal', 0xd4d6d8);

  // ---------- TAN WALL: IRREGULAR PANELS ----------
  for (let i = 0; i < 16; i++) {
    const z0 = 16.4 + i * 0.94, z1 = Math.min(z0 + 0.94, 31.4);
    const tono = [0xb99f74, 0xb0966c, 0xc0a67b, 0xb59a6d][(i * 7) % 4];
    pano('izq', z0, z1, 3.7, 5.6, 2.385, 'concreto', tono);
    pano('izq', z0, z0 + 0.025, 3.7, 5.6, 2.37, 'liso', 0x6e5b3e);
    const h = [0.45, 0.95, 0.65, 1.2, 0.8][(i * 3) % 5];
    pano('izq', z0, z1, 3.7 + h, 3.725 + h, 2.37, 'liso', 0x6e5b3e);
    if (h < 1) pano('izq', z0, z1, 4.4 + h, 4.425 + h, 2.37, 'liso', 0x6e5b3e);
    if (i % 3 === 0) pano('izq', z0 + 0.3, z0 + 0.42, 4.9, 5.6, 2.365, 'liso', 0x86714e);
  }
  // antenna mast and dish
  caja(2.25, 2.4, 4.6, 4.66, 30.8, 30.86, 'metal', 0x999999);
  caja(2.25, 2.3, 4.4, 6.3, 30.8, 30.86, 'metal', 0xb0b0b0);
  cuad([2.25,4.65,30.1],[2.0,4.75,30.6],[2.1,5.1,30.75],[2.3,5.0,30.3], 'metal', 0x55585b);
  caja(2.2, 2.4, 4.75, 4.8, 30.3, 30.4, 'metal', 0x55585b);

  // ---------- SIDE STREET: LIRO RESTAURANT ----------
  const P = 0.6;
  caja(P, 2.4, 0, 2.95, 6, 23.6, 'liso', NEGRO2);
  caja(P, 2.4, 0, 2.95, 25.9, 31.5, 'ladrillo', 0x7d7977);
  caja(1.5, 2.4, 0, 2.95, 23.6, 25.9, 'liso', 0x141416);
  caja(P, 1.5, 2.5, 2.95, 23.6, 25.9, 'liso', NEGRO);
  caja(P, 1.5, 0, 0.16, 23.6, 25.9, 'concreto', 0x79736a);
  caja(0.15, P, 0, 0.15, 6.2, 31.4, 'concreto', 0x8b857b);
  // stacked-stone cladding
  const piedra = (z0, z1, y0, y1) => {
    pano('izq', z0, z1, y0, y1, P - 0.012, 'ladrillo', 0x858180);
    const filas = Math.max(1, Math.round((y1 - y0) / 0.14)), cols = Math.max(1, Math.round((z1 - z0) / 0.45));
    const dz = (z1 - z0) / cols, dy = (y1 - y0) / filas;
    for (let j = 0; j < filas; j++) for (let i = 0; i < cols; i++) {
      const k = (i * 5 + j * 7 + i * j * 3) % 6;
      if (k > 3) continue;
      const s = (j % 2) * dz * 0.25;
      pano('izq', z0 + i * dz + s, z0 + i * dz + s + dz * 0.7, y0 + j * dy, y0 + j * dy + dy * 0.55, P - 0.022, 'liso', [0x4d4a4c, 0xaaa6a2, 0x655f5f, 0x96908c][k]);
    }
  };
  piedra(25.95, 31.35, 0.15, 2.9);
  piedra(23.05, 23.55, 0.15, 2.9);
  piedra(19.3, 23.05, 0.15, 0.75);
  piedra(18.3, 19.3, 0.15, 2.9);
  ventana('izq', 29.2, 31.1, 2.15, 2.65, P - 0.02, {vidrio: 0x6f7974, marco: 0x4b4d4b});
  caja(0.52, P, 1.0, 2.15, 26.6, 28.9, 'liso', 0x141313);
  // red splash behind the logo
  for (let i = 0; i < 6; i++) {
    const a = i * Math.PI / 6, b = a + Math.PI / 6, q = t => [0.51, 1.62 + 0.42 * Math.sin(t), 27.75 + 0.62 * Math.cos(t)];
    cuad(q(a), q(b), q(a + Math.PI), q(b + Math.PI), 'liso', 0x8e1c22);
  }
  aviso('izq', 27.35, 28.15, 1.5, 1.85, 0.5, 'Liro', {fondo: 0x8e1c22, tinta: 0xffffff});
  aviso('izq', 27.1, 28.4, 1.22, 1.4, 0.5, 'RESTAURANTE', {fondo: 0x3a1214, tinta: 0xe8dede});
  pano('izq', 29.0, 29.7, 0.4, 0.75, P - 0.03, 'metal', 0xb5b1a8);
  caja(0.35, P, 0.15, 0.95, 30.3, 31.0, 'metal', 0xbdbba9);
  // entrance
  ventana('izq', 23.75, 25.75, 0.16, 2.45, 1.5, {vidrio: 0x15181b, marco: MARCO, nx: 2});
  caja(0.62, 1.5, 0.16, 2.4, 25.78, 25.84, 'vidrio', 0x4d5a60);
  caja(P - 0.05, P + 0.05, 0.15, 2.95, 25.84, 25.95, 'metal', MARCO);
  caja(P - 0.05, P + 0.05, 0.15, 2.95, 23.55, 23.66, 'metal', MARCO);
  // shop glazing
  ventana('izq', 19.35, 23, 0.78, 2.85, P, {vidrio: VID, marco: MARCO, nx: 3});
  aviso('izq', 18.4, 19.2, 0.35, 2.7, P - 0.05, 'ALMUERZO EJECUTIVO', {fondo: 0x3b2a26, tinta: 0xf3e6d0});
  pano('izq', 18.45, 19.15, 0.4, 1.05, P - 0.06, 'liso', 0xc98a45);
  for (let i = 0; i < 4; i++) {
    const z = 6.2 + i * 3.02;
    ventana('izq', z, z + 2.94, 0.2, 2.85, P, {vidrio: VID, marco: MARCO, nx: 3});
  }
  // corrugated red lean-to roof
  cuad([0.02,2.97,5.9],[0.02,2.97,31.4],[2.4,3.72,31.4],[2.4,3.72,5.9], 'metal', TEJA);
  cuad([P,2.9,5.95],[0.05,2.9,5.95],[2.4,3.7,5.95],[2.4,2.9,5.95], 'liso', 0x4a2a28);
  for (let i = 0; i < 85; i++) {
    const z = 6.05 + i * 0.3, viejo = i > 67 && i % 3 !== 0;
    cuad([0.02,3.0,z],[0.02,3.0,z+0.1],[2.4,3.75,z+0.1],[2.4,3.75,z], 'metal', viejo ? 0x8d8781 : (i % 5 === 0 ? 0xa65a52 : 0x74342f));
  }
  caja(0, 0.12, 2.74, 2.98, 5.9, 31.4, 'metal', 0xaaa9a4);
  techo(0.05, P, 5.9, 31.4, 2.93, 'metal', 0x6b6966);
  caja(2.28, 2.42, 3.66, 3.78, 16.2, 31.4, 'metal', 0xc4c4c0);
  // rusty duct
  caja(0.95, 1.45, 3.05, 3.75, 28.1, 28.6, 'metal', 0x6d3029);
  caja(0.8, 1.05, 3.35, 3.8, 28.05, 28.65, 'metal', 0x7c3a32);
  // upper windows of the black block, side street
  ventana('izq', 12.6, 15.2, 4.25, 5.2, 2.4, {vidrio: 0x59686b, marco: 0x6d7c79});
  ventana('izq', 7.0, 8.7, 4.2, 5.15, 2.4, {vidrio: 0x7d8e90, marco: 0x8fa39e});
  ventana('izq', 5.0, 6.7, 4.2, 5.15, 2.4, {vidrio: 0x7d8e90, marco: 0x8fa39e});
  caja(1.9, 2.4, 3.5, 4.0, 10.8, 11.8, 'metal', 0x27282a);

  // ---------- SIDE STREET: GOLD GLASS UNIT ----------
  caja(0.2, 2.4, 0, 4.0, 31.4, 31.65, 'liso', NEGRO);
  ventana('izq', 31.8, 36.1, 0.95, 3.3, 2.4, {vidrio: 0xb58d30, marco: MARCO, nx: 3, ny: 2});
  ventana('izq', 33.2, 34.6, 0.95, 2.6, 2.36, {vidrio: 0xa3904c, marco: MARCO, nx: 2});
  caja(0.3, 0.6, 0, 1.45, 31.65, 35.3, 'concreto', 0x292a2d);
  caja(0.6, 2.4, 0, 1.0, 31.65, 35.3, 'concreto', 0x3a3027);
  caja(0.3, 2.4, 0, 1.45, 36.4, 36.6, 'concreto', 0x292a2d);
  for (let i = 0; i < 5; i++) caja(0.75 + i * 0.33, 2.4, 0, 0.18 * (i + 1), 35.3, 36.4, 'concreto', 0x6c6b68);
  for (let i = 0; i < 9; i++) caja(0.38, 0.44, 0.15 + i * 0.145, 0.21 + i * 0.145, 35.3, 36.4, 'metal', 0x55575a);
  // navy awning
  cuad([2.4,3.8,31.65],[2.4,3.8,36.55],[0.9,3.4,36.55],[0.9,3.4,31.65], 'liso', 0x20243f);
  cuad([0.9,3.4,31.65],[0.9,3.4,36.55],[0.9,3.18,36.55],[0.9,3.18,31.65], 'liso', 0x181b30);
  caja(2.2, 3.2, 3.75, 3.87, 31.5, 36.55, 'metal', 0x303136);
  ventana('izq', 31.9, 33.9, 4.1, 5.2, 3.1, {vidrio: 0x46535b, marco: 0xc6c7c4, nx: 2});
  ventana('izq', 34.1, 36.3, 4.1, 5.2, 3.1, {vidrio: 0x56656d, marco: 0xc6c7c4, nx: 2});

  // ---------- MAIN FACADE: GLAZED TERRACE ----------
  const F = 0.15;
  caja(F, 5.3, 0, 2.6, F, 6, 'liso', NEGRO);
  caja(8.7, 20.1, 0, 2.6, F, 4.6, 'liso', NEGRO);
  caja(0, 5.3, 2.58, 3.1, 0, 5.9, 'liso', NEGRO2);
  caja(8.7, 20.2, 2.58, 3.1, 0, 4.6, 'liso', NEGRO2);
  techo(0.05, 5.25, 0.05, 5.85, 3.115, 'metal', 0x3a3b3e);
  techo(8.75, 20.1, 0.05, 4.2, 3.115, 'metal', 0x3a3b3e);
  // left part: dark sill, glazing
  caja(0.02, 5.3, 0, 0.75, 0.02, F, 'liso', NEGRO2);
  caja(0.02, F, 0, 0.75, 0.02, 5.9, 'liso', NEGRO2);
  ventana('frente', 0.2, 3.4, 0.77, 2.55, F, {vidrio: 0x5b6a66, marco: MARCO, nx: 3});
  ventana('frente', 3.45, 5.2, 0.77, 2.55, F, {vidrio: 0x4a5552, marco: MARCO, nx: 2});
  ventana('izq', 0.2, 3.0, 0.77, 2.55, F, {vidrio: 0x5b6a66, marco: MARCO, nx: 3});
  ventana('izq', 3.05, 5.85, 0.77, 2.55, F, {vidrio: 0x5b6a66, marco: MARCO, nx: 3});
  aviso('frente', 1.7, 3.0, 1.75, 2.25, 0.07, 'Red y Mar', {fondo: 0x14532f, tinta: 0xffffff});
  pano('frente', 3.6, 4.7, 0.85, 2.45, 0.07, 'liso', 0x9a7b52);
  aviso('frente', 3.7, 4.6, 2.0, 2.35, 0.055, 'Cazuela', {fondo: 0x5a3b28, tinta: 0xf0dfc0});
  pano('frente', 3.8, 4.5, 1.05, 1.75, 0.055, 'liso', 0xc98b3e);
  caja(3.3, 5.2, 0, 0.55, -0.55, 0.02, 'liso', NEGRO);
  techo(3.38, 5.12, -0.48, -0.02, 0.56, 'liso', 0x3e5a2c);
  // right part: large glass panes with posts
  [[8.95, 11.3], [11.45, 14.0], [14.0, 16.7], [16.85, 20.0]].forEach(v =>
    ventana('frente', v[0], v[1], 0.2, 2.55, F, {vidrio: 0x30383b, marco: MARCO}));
  [8.75, 11.3, 16.7, 20.0].forEach(x => caja(x, x + 0.15, 0, 2.6, 0, F, 'metal', MARCO));
  caja(8.75, 20.1, 0, 0.2, 0.02, F, 'liso', NEGRO);
  // Wizard Wings poster
  pano('frente', 9.2, 11.1, 0.55, 1.65, 0.07, 'liso', 0xc3a274);
  pano('frente', 9.2, 11.1, 1.65, 2.35, 0.07, 'liso', 0x17171a);
  aviso('frente', 9.25, 10.4, 1.68, 1.92, 0.055, 'Wizard Wings', {fondo: 0x17171a, tinta: 0xffffff});
  aviso('frente', 10.45, 11.05, 2.05, 2.32, 0.055, 'HAPPY HOUR', {fondo: 0x17171a, tinta: 0xd6dc3a});
  aviso('frente', 10.45, 11.05, 1.7, 2.0, 0.055, 'DESDE $18.900', {fondo: 0x17171a, tinta: 0xe0503f});
  cuad([9.6,2.0,0.055],[10.05,1.98,0.055],[10.12,2.2,0.055],[9.7,2.32,0.055], 'liso', 0xd8583a);

  const disco = (cx, cy, r, z, color) => {
    for (let i = 0; i < 8; i++) {
      const p = k => [cx + r * Math.cos(k * Math.PI / 8), cy + r * Math.sin(k * Math.PI / 8), z];
      cuad([cx, cy, z], p(2 * i), p(2 * i + 1), p(2 * i + 2), 'liso', color);
    }
  };
  const anillo = (cx, cy, r, w, z, color) => {
    for (let i = 0; i < 28; i++) {
      const a = i * Math.PI / 14, b = (i + 1) * Math.PI / 14;
      const p = (t, q) => [cx + q * Math.cos(t), cy + q * Math.sin(t), z];
      cuad(p(a, r), p(b, r), p(b, r - w), p(a, r - w), 'liso', color);
    }
  };
  for (let i = 0; i < 5; i++) {
    const f = [[0.55, 0.85], [1.15, 0.8], [1.65, 1.2], [0.4, 1.3], [1.05, 1.32]][i];
    disco(9.2 + f[0], f[1], 0.21, 0.058, 0xe9e2d2);
    disco(9.2 + f[0], f[1], 0.15, 0.05, [0xb5652b, 0xd39a3a, 0x9c4a25, 0xc77f35, 0x7e8f3a][i]);
  }
  // neon rings
  anillo(13.0, 1.4, 0.85, 0.045, 0.07, 0xff7040);
  anillo(15.3, 1.4, 0.85, 0.045, 0.07, 0xff7040);
  aviso('frente', 12.3, 13.7, 1.25, 1.65, 0.06, 'Wizard', {fondo: 0x30383b, tinta: 0xffe9c0});
  aviso('frente', 14.6, 16.0, 1.25, 1.65, 0.06, 'Wings', {fondo: 0x30383b, tinta: 0xffe9c0});
  // warm bulbs under the fascia
  for (let i = 0; i < 26; i++) {
    const x = 0.4 + i * 0.77;
    if (x > 5.1 && x < 8.9) continue;
    caja(x, x + 0.06, 2.5, 2.6, 0.0, 0.06, 'liso', 0xffdf9a);
  }
  for (let i = 0; i < 7; i++) caja(0.0, 0.06, 2.5, 2.6, 0.5 + i * 0.8, 0.56 + i * 0.8, 'liso', 0xffdf9a);

  // ---------- ENTRANCE PORTAL ----------
  caja(5.3, 8.7, 0, 2.65, 2.2, 4.6, 'liso', NEGRO);
  caja(5.3, 8.7, 0, 0.06, 0.1, 2.2, 'concreto', 0x9a6a44);
  pano('frente', 6.0, 7.7, 0.06, 2.6, 2.18, 'liso', 0xb98378);
  for (let j = 0; j < 7; j++) for (let i = 0; i < 5; i++)
    pano('frente', 6.08 + i * 0.33 + (j % 2) * 0.1, 6.23 + i * 0.33 + (j % 2) * 0.1, 0.2 + j * 0.34, 0.36 + j * 0.34, 2.165, 'liso', (i + j) % 2 ? 0x7c3a38 : 0xd9b7a2);
  ventana('frente', 6.45, 7.25, 1.3, 2.1, 2.16, {vidrio: 0x54504a, marco: 0x2b1e18});
  ventana('frente', 7.8, 8.6, 0.06, 2.4, 2.2, {vidrio: 0x23282a, marco: MARCO});
  caja(5.3, 8.7, 2.6, 3.42, 0.2, 4.6, 'liso', NEGRO);
  for (let i = 0; i < 20; i++) caja(5.45 + i * 0.16, 5.51 + i * 0.16, 2.68, 3.42, 0.12, 0.2, 'metal', 0x303136);
  caja(5.3, 8.7, 2.58, 2.68, 0.05, 0.2, 'metal', MARCO);
  [5.3, 5.85, 8.05, 8.6].forEach(x => caja(x, x + 0.1, 0, 3.45, 0.05, 0.17, 'metal', MARCO));
  // open glass leaves
  caja(5.85, 5.9, 0.08, 2.58, 0.17, 1.1, 'vidrio', 0x5a686b);
  caja(8.1, 8.15, 0.08, 2.58, 0.17, 1.1, 'vidrio', 0x5a686b);
  ventana('frente', 5.4, 5.85, 0.1, 2.58, 0.17, {vidrio: 0x414c4e, marco: MARCO});
  ventana('frente', 8.15, 8.6, 0.1, 2.58, 0.17, {vidrio: 0x414c4e, marco: MARCO});
  caja(6.0, 8.0, 2.42, 2.6, 0.3, 0.5, 'liso', 0x3f5a2e);
  // raised canopy
  caja(4.7, 9.6, 3.42, 3.62, -0.35, 3.4, 'metal', NEGRO2);
  caja(8.7, 9.5, 3.1, 3.42, 1.2, 3.3, 'liso', 0xd8cfae);
  // round projecting sign
  caja(8.5, 8.62, 2.5, 3.0, -0.3, 0.1, 'metal', MARCO);
  disco(8.56, 2.75, 0.44, -0.3, 0xe8e8ea);
  disco(8.56, 2.75, 0.38, -0.32, 0x26282e);
  aviso('frente', 8.25, 8.87, 2.68, 2.84, -0.335, 'Wizard Wings', {fondo: 0x26282e, tinta: 0xffffff});
  aviso('frente', 8.3, 8.82, 2.48, 2.65, -0.335, 'FAST FOOD', {fondo: 0x26282e, tinta: 0xf0c53a});
  cuad([8.42,2.86,-0.335],[8.68,2.86,-0.335],[8.7,3.0,-0.335],[8.46,3.06,-0.335], 'liso', 0xd8583a);

  // ---------- MAIN FACADE: UPPER FLOOR ----------
  ventana('frente', 3.2, 5.2, 4.05, 5.1, 4.6, {vidrio: 0x7e8c8b, marco: 0x7f9a94, nx: 2});
  ventana('frente', 5.5, 7.55, 4.05, 5.1, 4.6, {vidrio: 0x6d7978, marco: 0x7f9a94});
  ventana('frente', 7.85, 10.05, 4.05, 5.1, 4.6, {vidrio: 0x5c6665, marco: 0x7f9a94});
  // folded-open side leaves
  [3.22, 5.52, 7.45, 7.87, 9.95].forEach(x => caja(x, x + 0.05, 4.05, 5.1, 4.25, 4.6, 'metal', 0x7f9a94));

  // lattice screen of the open stair
  caja(15, 19.6, 3.1, 3.35, 4.6, 4.85, 'concreto', 0x55565a);
  caja(19.3, 19.6, 3.1, 5.6, 4.6, 4.85, 'concreto', 0x77756e);
  caja(15, 19.6, 5.35, 5.55, 4.6, 4.85, 'concreto', 0xb5b0a4);
  for (let i = 1; i < 12; i++) caja(15 + i * 0.36, 15.035 + i * 0.36, 3.35, 5.35, 4.7, 4.74, 'metal', 0xa4aeb0);
  for (let j = 1; j < 7; j++) caja(15, 19.3, 3.35 + j * 0.285, 3.385 + j * 0.285, 4.7, 4.74, 'metal', 0xa4aeb0);
  caja(19.3, 19.6, 3.1, 3.35, 4.85, 8, 'concreto', 0x77756e);
  caja(19.3, 19.6, 5.35, 5.55, 4.85, 8, 'concreto', 0xb5b0a4);
  caja(19.3, 19.6, 3.1, 5.55, 8, 8.3, 'concreto', 0x77756e);
  for (let i = 1; i < 9; i++) caja(19.43, 19.47, 3.35, 5.35, 4.85 + i * 0.35, 4.89 + i * 0.35, 'metal', 0xa4aeb0);
  for (let j = 1; j < 7; j++) caja(19.43, 19.47, 3.35 + j * 0.285, 3.385 + j * 0.285, 4.85, 8, 'metal', 0xa4aeb0);
  cuad([15.05,3.1,6.6],[19.3,3.1,6.6],[19.3,5.3,6.6],[15.05,3.5,6.6], 'concreto', 0xc9b89a);

  // ---------- INFERRED RIGHT SIDE AND BACK ----------
  ventana('der', 9.5, 11.3, 4.1, 5.1, 15, {vidrio: 0x5c6665, marco: 0x7f9a94, nx: 2});
  ventana('der', 12.6, 14.4, 4.1, 5.1, 15, {vidrio: 0x5c6665, marco: 0x7f9a94, nx: 2});
  pano('der', 4.7, 15.9, 0, 3.1, 20.195, 'ladrillo', 0x9b5c45);
  rejilla(3.5, 13.6, 4.05, 5.2, 4, 1, (a0, a1, y0, y1) =>
    ventana('fondo', a0, a1, y0, y1, 36.5, {vidrio: 0x4d5b63, marco: 0xc6c7c4, nx: 2}), {margenX: 0.3, margenY: 0.02});
  techo(14.1, 20.1, 31.7, 36.5, 3.765, 'concreto', 0x6d6a64);
}
