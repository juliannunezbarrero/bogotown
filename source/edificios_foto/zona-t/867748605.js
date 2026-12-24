export const medidas = { ancho: 10, fondo: 25.7, alto: 7.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CON = 0x9a978f, SCR = 0xc6c3ba, DARK = 0x2a2a2c, BLK = 0x1b1c1e;
  const NAR = 0xd9622b, ROJO = 0xc93f2c, BLANCO = 0xe6e3dc, GRIS = 0x77787a;

  // ---------- Main volumes ----------
  caja(0, 10, 0, 3.5, 1.2, 25.7, 'concreto', 0x55524e);
  caja(0, 7.4, 3.5, 6.9, 1.7, 22, 'concreto', CON);
  caja(7.4, 10, 3.5, 6.2, 3.5, 22, 'liso', 0xd6d4ce);
  caja(0, 10, 0, 0.18, 0, 1.2, 'concreto', 0x6b6864);

  // ---------- Leaning perforated screen ----------
  const zs = y => 1.0 + (y - 3.5) * 0.5 / 3.4;
  const P = (x, y, d) => [x, y, zs(y) + d];
  const panel = (x0, x1, y0, y1, d, mat, c) =>
    cuad(P(x0, y0, d), P(x1, y0, d), P(x1, y1, d), P(x0, y1, d), mat, c);
  panel(0, 7.4, 3.5, 6.9, 0.17, 'liso', DARK);
  panel(0, 0.1, 3.5, 6.9, 0, 'concreto', CON);
  panel(7.3, 7.4, 3.5, 6.9, 0, 'concreto', CON);
  panel(0.1, 7.3, 3.5, 3.6, 0, 'concreto', CON);
  panel(0.1, 7.3, 6.84, 6.9, 0, 'concreto', CON);
  for (const x of [0, 7.4]) {
    cuad([x, 3.5, 1.0], [x, 3.5, 1.7], [x, 6.9, 1.7], [x, 6.9, 1.5], 'concreto', 0xa5a29a);
  }
  cuad([0, 3.5, 1.0], [7.4, 3.5, 1.0], [7.4, 3.5, 1.2], [0, 3.5, 1.2], 'concreto', 0x66635f);

  const NX = 30, NY = 14, X0 = 0.1, Y0 = 3.6;
  const dx = 7.2 / NX, dy = 3.24 / NY, h = 0.034, r = 0.082;
  for (let j = 0; j <= NY; j++) {
    const y = Y0 + j * dy;
    const a = Math.max(3.5, y - h), b = Math.min(6.9, y + h);
    panel(X0, 7.3, a, b, -0.004, 'liso', SCR);
    cuad(P(X0, a, 0), P(7.3, a, 0), P(7.3, a, 0.17), P(X0, a, 0.17), 'liso', 0x8d8a83);
    cuad(P(X0, b, 0), P(7.3, b, 0), P(7.3, b, 0.17), P(X0, b, 0.17), 'liso', 0xb2afa6);
  }
  for (let i = 0; i <= NX; i++) {
    const x = X0 + i * dx;
    panel(x - h, x + h, 3.56, 6.87, -0.007, 'liso', SCR);
    for (const s of [-h, h]) {
      cuad(P(x + s, 3.56, 0), P(x + s, 6.87, 0), P(x + s, 6.87, 0.17), P(x + s, 3.56, 0.17), 'liso', 0x99968e);
    }
    // diamonds at the crossings turn square openings into octagonal ones
    for (let j = 1; j < NY; j++) {
      const y = Y0 + j * dy;
      cuad(P(x - r, y, -0.011), P(x, y - r, -0.011), P(x + r, y, -0.011), P(x, y + r, -0.011), 'liso', SCR);
    }
  }

  // ---------- ROKKO sign ----------
  caja(2.75, 5.55, 4.98, 5.8, 1.08, 1.5, 'metal', BLK);
  aviso('frente', 3.72, 5.48, 5.26, 5.74, 1.065, 'ROKKO', {fondo: 0xe8e2dc, tinta: 0xc52f2a});
  aviso('frente', 3.72, 5.48, 5.03, 5.22, 1.065, 'asian+table', {fondo: 0xc9c7c1, tinta: 0x2a2a2a});
  pano('frente', 2.8, 3.64, 5.03, 5.75, 1.068, 'liso', 0x20302f);
  // bowl-shaped logo
  const bowl = [[2.95, 5.45], [3.0, 5.27], [3.15, 5.16], [3.32, 5.18], [3.45, 5.32], [3.5, 5.55]];
  for (let i = 0; i < bowl.length - 1; i++) {
    const a = bowl[i], b = bowl[i + 1];
    cuad([a[0], a[1], 1.055], [b[0], b[1], 1.055], [b[0], b[1] + 0.06, 1.055], [a[0], a[1] + 0.06, 1.055], 'liso', BLANCO);
  }
  cuad([3.08, 5.4, 1.055], [3.36, 5.5, 1.055], [3.36, 5.55, 1.055], [3.08, 5.45, 1.055], 'liso', BLANCO);

  // ---------- Dark coping and roof ----------
  caja(0, 7.4, 6.9, 7.06, 1.4, 1.95, 'metal', 0x3a3b3d);
  caja(0, 0.2, 6.9, 7.06, 1.95, 21.8, 'concreto', 0x55555a);
  caja(7.2, 7.4, 6.9, 7.06, 1.95, 21.8, 'concreto', 0x55555a);
  caja(0, 7.4, 6.9, 7.06, 21.8, 22, 'concreto', 0x55555a);
  techo(0.2, 7.2, 1.95, 21.8, 6.915, 'concreto', 0x807e79);
  for (let k = 0; k < 3; k++) {
    const z = 7 + k * 4;
    caja(1.3, 3.5, 6.9, 7.12, z, z + 1.8, 'metal', 0x9b9d9e);
    techo(1.4, 3.4, z + 0.1, z + 1.7, 7.135, 'vidrio', 0x8fa5ad);
  }
  caja(4.8, 6.1, 6.9, 7.6, 12, 13.2, 'metal', 0xb0b1ae);
  caja(4.8, 5.8, 6.9, 7.45, 15.5, 16.5, 'metal', 0xa4a5a2);
  pano('frente', 4.95, 5.95, 7.02, 7.48, 11.985, 'metal', 0x4a4c4e);

  // ---------- Recessed right-hand volume ----------
  caja(7.4, 10, 6.2, 6.42, 3.4, 22, 'metal', 0x55585b);
  ventana('frente', 7.9, 9.6, 4.15, 5.2, 3.5, {vidrio: 0x46545a, marco: 0x8a8880, nx: 3, ny: 1});
  caja(7.75, 9.75, 4.02, 4.12, 3.38, 3.5, 'concreto', 0xb5b1a5);
  caja(7.4, 10, 5.45, 5.57, 3.4, 3.5, 'concreto', 0xa9a69c);
  techo(7.4, 10, 1.2, 3.5, 3.512, 'concreto', 0x74726d);

  // ---------- Left ground floor: dark frontage ----------
  pano('frente', 0, 4.1, 0.18, 3.5, 1.19, 'liso', 0x302e2d);
  for (let j = 0; j < 8; j++) {
    const y = 2.55 + j * 0.11;
    caja(0.05, 4.05, y, y + 0.045, 1.14, 1.2, 'metal', 0x47443f);
  }
  ventana('frente', 0.25, 2.45, 0.95, 2.15, 1.18, {vidrio: 0x28343a, marco: 0x4b4844, nx: 3, ny: 1});
  ventana('frente', 2.75, 3.8, 0.2, 2.4, 1.18, {vidrio: 0x2c383c, marco: 0x3a3632, nx: 2, ny: 1});
  for (let j = 0; j < 5; j++) {
    caja(0.15, 2.55, 0.24 + j * 0.13, 0.33 + j * 0.13, 1.12, 1.2, 'liso', 0x5b4a3c);
  }
  // small pale awning
  inclinado(0.1, 2.5, 2.12, 0.35, 2.52, 1.2, 'liso', 0xcdd2d0);
  caja(0.1, 2.5, 2.02, 2.13, 0.33, 0.37, 'liso', 0xbfc4c2);
  // large grey retractable awning
  inclinado(0, 4.1, 2.9, -0.35, 3.45, 1.2, 'liso', 0x8b8b88);
  caja(0, 4.1, 2.76, 2.92, -0.38, -0.32, 'liso', GRIS);
  caja(0, 4.1, 3.36, 3.49, 1.02, 1.2, 'metal', 0x4a4b4d);
  for (const x of [0.04, 2.0, 3.92]) {
    caja(x, x + 0.07, 0.18, 3.05, 0.04, 0.11, 'metal', DARK);
    cuad([x, 2.84, -0.34], [x, 2.92, -0.34], [x, 3.42, 1.2], [x, 3.32, 1.2], 'metal', DARK);
  }
  // low timber terrace fence
  for (let j = 0; j < 5; j++) {
    caja(0.11, 2.0, 0.24 + j * 0.13, 0.33 + j * 0.13, 0.05, 0.1, 'liso', 0x443a32);
  }

  // ---------- Right ground floor: HOOTERS terrace ----------
  caja(4.1, 10, 0.18, 2.62, 0.1, 1.2, 'liso', 0x292826);
  ventana('frente', 5.45, 7.68, 1.52, 2.55, 0.1, {vidrio: 0x34433e, marco: DARK, nx: 2, ny: 1});
  ventana('frente', 7.76, 9.92, 1.52, 2.55, 0.1, {vidrio: 0x34433e, marco: DARK, nx: 2, ny: 1});
  ventana('izq', 0.2, 1.1, 1.0, 2.5, 4.1, {vidrio: 0x34433e, marco: DARK});

  // owl panel
  caja(4.18, 5.3, 1.0, 2.5, 0.03, 0.1, 'liso', ROJO);
  aviso('frente', 4.26, 5.22, 2.2, 2.43, 0.018, 'HOOTERS', {fondo: ROJO, tinta: 0xf3ede2});
  const owl = (x0, x1, y0, y1, z, c) => pano('frente', x0, x1, y0, y1, z, 'liso', c);
  cuad([4.48, 1.72, 0.02], [4.74, 1.2, 0.02], [5.0, 1.72, 0.02], [4.74, 1.98, 0.02], 'liso', 0x6b3a28);
  owl(4.46, 4.72, 1.72, 2.0, 0.014, 0xf0e8da);
  owl(4.76, 5.02, 1.72, 2.0, 0.014, 0xf0e8da);
  owl(4.55, 4.66, 1.8, 1.92, 0.008, 0x1d1a18);
  owl(4.82, 4.93, 1.8, 1.92, 0.008, 0x1d1a18);
  cuad([4.69, 1.76, 0.007], [4.74, 1.64, 0.007], [4.79, 1.76, 0.007], [4.74, 1.82, 0.007], 'liso', 0xe59a35);
  owl(4.62, 4.86, 1.38, 1.6, 0.014, 0xe2d3bb);
  // grey service cabinet
  caja(4.18, 5.3, 0.18, 0.96, 0.02, 0.1, 'metal', 0x55595e);
  pano('frente', 4.3, 5.18, 0.28, 0.86, 0.008, 'metal', 0x747b84);
  for (let j = 0; j < 4; j++) {
    pano('frente', 4.36, 5.12, 0.36 + j * 0.12, 0.4 + j * 0.12, 0.002, 'metal', 0x3d4249);
  }

  // orange printed banners
  caja(5.42, 7.7, 0.2, 1.46, 0.03, 0.1, 'liso', 0xd4512f);
  caja(7.76, 9.95, 0.2, 1.46, 0.03, 0.1, 'liso', 0xd4512f);
  for (let i = 0; i < 4; i++) {
    pano('frente', 5.44 + i * 0.1, 5.5 + i * 0.1, 0.22, 1.44, 0.022, 'liso', 0xeaa43b);
  }
  aviso('frente', 5.95, 7.45, 0.92, 1.32, 0.018, "Feelin'", {fondo: 0xd4512f, tinta: 0x2b1713});
  aviso('frente', 6.15, 7.62, 0.38, 0.86, 0.018, 'saucy', {fondo: 0xd4512f, tinta: 0xf6ead2});
  aviso('frente', 8.75, 9.85, 0.95, 1.34, 0.018, 'BONELESS', {fondo: 0x2b1713, tinta: 0xf0b63c});
  cuad([7.9, 1.12, 0.018], [8.25, 0.92, 0.018], [8.65, 1.12, 0.018], [8.25, 1.34, 0.018], 'liso', 0x2a1a14);
  cuad([8.02, 1.13, 0.01], [8.26, 1.0, 0.01], [8.53, 1.13, 0.01], [8.26, 1.27, 0.01], 'liso', 0xe39531);
  aviso('frente', 8.0, 9.7, 0.36, 0.8, 0.018, 'HOOTERS', {fondo: 0xd4512f, tinta: 0xf6ead2});
  for (const x of [4.1, 5.33, 7.69, 9.92]) {
    caja(x, x + 0.08, 0.18, 2.62, 0, 0.1, 'metal', 0x5e6062);
  }

  // orange awning with a hipped left end
  const ye = 2.65, yr = 3.38, ze = -0.75, zr = 1.2;
  cuad([4.0, ye, ze], [10, ye, ze], [10, yr, zr], [5.3, yr, zr], 'liso', NAR);
  cuad([4.0, ye, ze], [5.3, yr, zr], [4.0, ye, zr], [4.0, ye, (ze + zr) / 2], 'liso', 0xc65526);
  cuad([10, ye, ze], [10, yr, zr], [10, ye, zr], [10, ye, (ze + zr) / 2], 'liso', 0xc65526);
  caja(4.0, 10, 2.36, 2.66, ze - 0.02, ze + 0.02, 'liso', 0xd65a25);
  caja(4.0, 10, 2.6, 2.65, ze - 0.035, ze - 0.02, 'liso', BLANCO);
  caja(4.0, 4.04, 2.36, 2.66, ze + 0.02, zr, 'liso', 0xc65526);
  caja(9.96, 10, 2.36, 2.66, ze + 0.02, zr, 'liso', 0xc65526);
  for (const x of [5.5, 7.0, 8.5]) {
    caja(x, x + 0.05, 2.56, 2.62, ze, 0.1, 'metal', 0x4b4b4b);
  }

  // ---------- Rear and blank party walls ----------
  rejilla(0.5, 7.0, 4.2, 5.8, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 22, {vidrio: 0x4a5960, marco: 0x5a5b5c, nx: 2, ny: 1});
  }, {margenX: 0.3, margenY: 0.1});
  ventana('fondo', 7.9, 9.5, 4.3, 5.5, 22, {vidrio: 0x4a5960, marco: 0x5a5b5c, nx: 2});
  ventana('fondo', 0.8, 3.4, 1.0, 2.5, 25.7, {vidrio: 0x3f4c52, marco: 0x5a5b5c, nx: 3});
  ventana('fondo', 6.6, 9.2, 1.0, 2.5, 25.7, {vidrio: 0x3f4c52, marco: 0x5a5b5c, nx: 3});
  caja(4.4, 5.5, 0, 2.3, 25.62, 25.7, 'metal', 0x47494b);
  pano('fondo', 4.5, 5.4, 0.1, 2.2, 25.7, 'metal', 0x5b5e61);
  techo(0, 10, 22, 25.7, 3.512, 'concreto', 0x74726d);
  baranda('fondo', 0.1, 9.9, 3.5, 25.6, {alto: 0.9, color: 0x4a4b4d, cada: 0.4});
}
