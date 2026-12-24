export const medidas = { ancho: 16.3, fondo: 28.8, alto: 5.15 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xecedf0, ROSA = 0xdfd0d2, AMAR = 0xd9cc78, VERDE = 0x23814a;
  const ORO = 0xa88d4a, NEGRO = 0x22221f, GRIS = 0x8b8984, VID = 0x2b3236;
  const F = 0.6; // depth of the shopfront recess
  const X0 = 0.1, X1 = 3.85, X2 = 6.95, X3 = 10.15, X4 = 16.3;

  // ---------- main volumes ----------
  caja(X0, X1, 0, 3.85, F, 20.6, 'liso', 0xe2e2e2);
  caja(X1, X2, 0, 3.85, F, 20.6, 'liso', 0xd8cccc);
  caja(X2, X3, 0, 3.85, F, 20.6, 'liso', 0xcfc7a4);
  caja(X3, X4, 0, 3.85, F, 20.6, 'liso', 0xc9ccc6);
  // rear wings either side of the courtyard
  caja(X0, 5.6, 0, 3.6, 20.6, 28.4, 'concreto', 0xc9c6bf);
  caja(11.2, X4, 0, 3.6, 20.6, 28.6, 'concreto', 0xc2c0b8);

  // ---------- facade helpers ----------
  const dintel = (a, b, y0, y1, col) => {
    caja(a, b, y0, y1, 0, F, 'liso', col);
    cuad([a, y0 - 0.005, 0], [b, y0 - 0.005, 0], [b, y0 - 0.005, F], [a, y0 - 0.005, F], 'liso', col);
  };
  const pilar = (a, b, y1, col) => caja(a, b, 0, y1, 0, F, 'liso', col);

  // ---------- 1. Los Auces ----------
  dintel(X0, X1, 2.8, 4.5, BL);
  pilar(X0, 0.55, 2.8, BL);
  pilar(1.5, 1.72, 2.8, BL);
  pilar(3.5, X1, 2.8, BL);
  caja(1.72, 3.5, 0, 0.5, 0, F, 'liso', BL);
  const persiana = (a, b, y0, y1) => {
    caja(a, b, y0, y1, 0.17, F, 'metal', 0xd5d7da);
    const n = Math.round((y1 - y0) / 0.14), h = (y1 - y0) / n;
    for (let i = 0; i < n; i++)
      caja(a, b, y0 + i * h + 0.02, y0 + (i + 1) * h - 0.015, 0.14, 0.18, 'liso', 0xe6e7ea);
  };
  persiana(0.55, 1.5, 0, 2.8);
  persiana(1.72, 3.5, 0.5, 2.8);
  caja(0.5, 3.2, 2.93, 3.62, -0.12, 0, 'liso', 0xdedfdf);
  caja(0.57, 1.02, 3.02, 3.53, -0.14, -0.1, 'liso', 0x4f9a3c);
  aviso('frente', 0.59, 1.0, 3.05, 3.5, -0.15, 'A', {fondo: 0x4f9a3c, tinta: 0xffffff});
  aviso('frente', 1.05, 3.1, 3.23, 3.58, -0.13, 'Los Auces', {fondo: 0xdedfdf, tinta: 0x30363a});
  aviso('frente', 1.05, 2.75, 2.97, 3.21, -0.13, 'Tiendas Naturistas', {fondo: 0xdedfdf, tinta: 0x4f8a3c});
  caja(2.85, 3.08, 3.03, 3.13, -0.135, -0.11, 'liso', 0x4f9a3c);

  // ---------- 2. Lissa ----------
  dintel(X1, X2, 2.85, 4.5, ROSA);
  pilar(X1, 4.05, 2.85, ROSA);
  pilar(6.72, X2, 2.85, 0xe8dfdf);
  caja(X1, X2, 3.12, 3.2, -0.06, 0, 'liso', 0xe9dfe0);
  caja(X1, X2, 2.85, 3.12, -0.03, 0, 'liso', 0xe6dadb);
  aviso('frente', 4.5, 6.35, 3.65, 4.25, -0.02, 'LISSA', {fondo: ROSA, tinta: 0xa08a55});
  aviso('frente', 4.95, 5.95, 3.36, 3.6, -0.02, 'HAIR SPA', {fondo: ROSA, tinta: 0xa39470});
  caja(5.02, 6.72, 0, 0.35, 0.1, F, 'liso', 0xe3d8d6);
  ventana('frente', 4.05, 4.98, 0.05, 2.2, F, {vidrio: VID, marco: ORO, grosor: 0.08});
  ventana('frente', 4.05, 4.98, 2.24, 2.85, F, {vidrio: VID, marco: ORO, grosor: 0.06});
  ventana('frente', 5.02, 6.72, 0.35, 2.2, F, {vidrio: VID, marco: ORO, grosor: 0.07});
  ventana('frente', 5.02, 6.72, 2.24, 2.85, F, {vidrio: VID, marco: ORO, grosor: 0.06});
  caja(4.82, 4.87, 0.9, 1.4, F - 0.12, F, 'metal', ORO);
  // security light and alarm box
  caja(3.95, 4.05, 3.95, 4.12, -0.12, 0, 'metal', 0x9a9696);
  caja(6.6, 6.75, 2.92, 3.05, -0.08, 0, 'liso', 0xc2a640);

  // ---------- 3. Alibaba ----------
  dintel(X2, X3, 2.85, 4.55, AMAR);
  pilar(X2, 7.13, 2.85, AMAR);
  pilar(10.0, X3, 2.85, AMAR);
  caja(X2 + 0.02, X3 - 0.02, 3.38, 4.55, -0.1, 0, 'liso', AMAR);
  aviso('frente', 7.35, 9.8, 3.98, 4.5, -0.11, 'ALIBABA', {fondo: AMAR, tinta: 0x292417});
  aviso('frente', 7.45, 9.7, 3.7, 3.96, -0.11, 'Tapetes Artesanias', {fondo: AMAR, tinta: 0x3b341f});
  aviso('frente', 7.45, 9.7, 3.42, 3.68, -0.11, 'Persas y Orientales', {fondo: AMAR, tinta: 0x3b341f});
  // hookah and standing figure silhouettes
  caja(7.14, 7.2, 3.6, 4.35, -0.115, -0.09, 'liso', 0x564b28);
  caja(7.06, 7.28, 3.5, 3.72, -0.115, -0.09, 'liso', 0x564b28);
  caja(7.1, 7.24, 4.0, 4.08, -0.115, -0.09, 'liso', 0x564b28);
  caja(9.89, 10.04, 3.8, 4.22, -0.115, -0.09, 'liso', NEGRO);
  caja(9.92, 10.01, 4.24, 4.36, -0.115, -0.09, 'liso', NEGRO);
  caja(9.88, 9.94, 3.45, 3.8, -0.115, -0.09, 'liso', NEGRO);
  caja(9.99, 10.05, 3.45, 3.8, -0.115, -0.09, 'liso', NEGRO);
  // black strip sign
  caja(X2 + 0.02, X3 - 0.02, 2.85, 3.38, -0.14, 0, 'liso', NEGRO);
  aviso('frente', 7.05, 10.05, 3.12, 3.35, -0.15, 'VENTA - LAVADO Y RESTAURACIÓN', {fondo: NEGRO, tinta: 0xe5d77c});
  aviso('frente', 7.05, 10.05, 2.89, 3.1, -0.15, 'DE TAPETES Y KILIMS PERSAS CEL.312 4949446', {fondo: NEGRO, tinta: 0xe5d77c});
  // display window, door and hanging rug
  caja(7.13, 9.1, 0, 0.32, 0.12, F, 'liso', 0xcdbb62);
  ventana('frente', 7.13, 9.1, 0.32, 2.85, 0.35, {vidrio: 0x2d302e, marco: 0x383229, grosor: 0.06});
  caja(7.13, 9.1, 0.32, 2.85, 0.35, F, 'liso', 0x38342c);
  aviso('frente', 8.05, 8.75, 2.35, 2.8, 0.27, '50%', {fondo: 0x2d302e, tinta: 0xf0f0ec});
  aviso('frente', 7.65, 8.75, 2.0, 2.28, 0.27, 'Alfombras', {fondo: 0x2d302e, tinta: 0xf0f0ec});
  ventana('frente', 9.14, 10.0, 0.03, 2.85, F, {vidrio: 0x1d1c1a, marco: 0x383229, grosor: 0.07});
  caja(9.78, 10.13, 0.12, 2.2, -0.05, 0.02, 'liso', 0x5e2b2b);
  for (let i = 0; i < 7; i++)
    caja(9.86, 10.05, 0.25 + i * 0.27, 0.41 + i * 0.27, -0.06, -0.04, 'liso', i % 2 ? 0xa68b6d : 0x8d3b36);

  // ---------- 4. San Jorge ----------
  dintel(X3, X4, 2.55, 4.6, VERDE);
  pilar(X3, 10.55, 2.55, VERDE);
  pilar(15.75, X4, 2.55, VERDE);
  caja(X3, X4, 2.55, 2.63, -0.05, 0, 'liso', 0x1c6c3d);
  // square logo
  caja(10.62, 11.86, 3.05, 4.5, -0.1, 0, 'liso', 0xe9eee8);
  caja(10.68, 11.8, 3.11, 4.44, -0.115, -0.09, 'liso', VERDE);
  caja(10.71, 11.77, 3.14, 4.41, -0.125, -0.1, 'liso', 0xe9eee8);
  aviso('frente', 10.75, 11.73, 4.17, 4.36, -0.135, 'FARMACIA', {fondo: 0xe9eee8, tinta: 0x1f6b41});
  aviso('frente', 10.8, 11.68, 3.78, 4.15, -0.135, 'San', {fondo: 0xe9eee8, tinta: 0x1f6b41});
  aviso('frente', 10.75, 11.73, 3.39, 3.77, -0.135, 'Jorge', {fondo: 0xe9eee8, tinta: 0x1f6b41});
  aviso('frente', 10.75, 11.73, 3.18, 3.36, -0.135, 'DROGUERIA', {fondo: 0xe9eee8, tinta: 0x1f6b41});
  // large lettering
  aviso('frente', 12.1, 16.0, 3.45, 4.54, -0.02, 'San Jorge', {fondo: VERDE, tinta: 0xf5f8f4});
  aviso('frente', 12.1, 15.0, 3.14, 3.42, -0.02, 'FARMACIA-DROGUERIA', {fondo: VERDE, tinta: 0xf5f8f4});
  caja(15.45, 15.95, 3.2, 3.3, -0.06, 0, 'liso', 0xf5f8f4);
  aviso('frente', 12.1, 14.9, 2.7, 3.0, -0.02, 'Domicilios 482 3388', {fondo: VERDE, tinta: 0xf5f8f4});
  // shopfront: entrance, central panel, display window
  ventana('frente', 10.55, 11.85, 0.03, 2.55, F, {vidrio: 0x30383a, marco: 0xdfe3e2, grosor: 0.08, nx: 2});
  ventana('frente', 11.9, 13.05, 0.03, 2.55, 0.4, {vidrio: 0x3c4a4a, marco: 0xe6e9e8, grosor: 0.08});
  caja(11.85, 13.1, 0, 2.55, 0.4, F, 'liso', 0xdfe3e2);
  caja(13.1, 13.3, 0, 2.55, 0.2, F, 'liso', 0xe6e9e8);
  caja(13.3, 15.75, 0, 0.18, 0.05, F, 'liso', VERDE);
  ventana('frente', 13.3, 15.75, 0.18, 2.55, F, {vidrio: 0x3a4a4c, marco: 0xe6e9e8, grosor: 0.08, nx: 2});
  // promotional panel
  caja(11.95, 12.95, 0, 2.05, 0.1, 0.4, 'liso', 0xe8ece6);
  caja(11.98, 12.92, 1.1, 2.02, 0.08, 0.12, 'liso', 0x2c9a50);
  aviso('frente', 12.02, 12.88, 1.15, 1.42, 0.07, 'OFERTAS', {fondo: 0x2c9a50, tinta: 0xf4e04a});
  aviso('frente', 12.02, 12.88, 0.7, 0.98, 0.09, 'San Jorge', {fondo: 0xe8ece6, tinta: 0x2c8a4a});
  // white notice on the right pier
  caja(15.86, 16.24, 0.35, 1.45, -0.05, 0, 'liso', 0xecefec);
  caja(15.93, 16.17, 0.65, 1.15, -0.06, -0.04, 'liso', 0x3a8c58);

  // ---------- roof ----------
  const div = [[X0, X0 + 0.18], [X1 - 0.09, X1 + 0.09], [X2 - 0.09, X2 + 0.09], [X3 - 0.09, X3 + 0.09], [X4 - 0.18, X4]];
  for (const [a, b] of div) caja(a, b, 3.85, 4.15, F, 20.6, 'concreto', 0xb9b6af);
  caja(X0, X4, 3.85, 4.1, 20.42, 20.6, 'concreto', 0xb9b6af);
  const tramos = [[X0 + 0.18, X1 - 0.09], [X1 + 0.09, X2 - 0.09], [X2 + 0.09, X3 - 0.09], [X3 + 0.09, X4 - 0.18]];
  tramos.forEach(([a, b], k) => {
    techo(a, b, F, 20.42, 3.865, 'concreto', k % 2 ? 0x85827c : GRIS);
    const n = Math.round((b - a) / 0.5);
    for (let i = 1; i < n; i++) {
      const x = a + (b - a) * i / n;
      caja(x - 0.03, x + 0.03, 3.86, 3.91, F, 20.42, 'metal', 0x9a9892);
    }
    const c = (a + b) / 2;
    for (const z of [7, 14]) {
      caja(c - 0.55, c + 0.55, 3.86, 4.02, z, z + 1.8, 'metal', 0xaaa9a5);
      techo(c - 0.48, c + 0.48, z + 0.07, z + 1.73, 4.03, 'vidrio', 0x8fa3aa);
    }
  });
  // wing roofs
  techo(X0, 5.6, 20.6, 28.4, 3.615, 'concreto', GRIS);
  techo(11.2, X4, 20.6, 28.6, 3.615, 'concreto', GRIS);
  for (const [a, b, z] of [[X0, 5.6, 28.4], [11.2, X4, 28.6]]) {
    caja(a, a + 0.15, 3.6, 3.85, 20.6, z, 'concreto', 0xb5b2aa);
    caja(b - 0.15, b, 3.6, 3.85, 20.6, z, 'concreto', 0xb5b2aa);
    caja(a, b, 3.6, 3.85, z - 0.15, z, 'concreto', 0xb5b2aa);
  }
  // parapet copings
  caja(X0, X1, 4.5, 4.54, 0, F, 'liso', 0xd3d4d6);
  caja(X1, X2, 4.5, 4.54, 0, F, 'liso', 0xcdbfc1);
  caja(X2, X3, 4.55, 4.59, 0, F, 'liso', 0xb9ac60);
  caja(X3, X4, 4.6, 4.64, 0, F, 'liso', 0x1c6c3d);

  // security wire along the parapet
  for (let i = 0; i <= 8; i++) {
    const x = 0.2 + i * 1.98;
    caja(x - 0.015, x + 0.015, 4.45, 5.13, 0.4, 0.43, 'metal', 0x4c4c4c);
  }
  for (let j = 0; j < 4; j++)
    caja(0.2, 16.04, 4.74 + j * 0.12, 4.75 + j * 0.12, 0.41, 0.42, 'metal', 0x5a5a5a);

  // ---------- rear and courtyard ----------
  const mb = 0xd6d6d2;
  ventana('fondo', 0.9, 2.5, 1.1, 2.5, 28.4, {vidrio: VID, marco: mb, nx: 2});
  ventana('fondo', 3.6, 4.6, 0.05, 2.2, 28.4, {vidrio: VID, marco: mb});
  ventana('fondo', 12.0, 13.0, 0.05, 2.2, 28.6, {vidrio: VID, marco: mb});
  ventana('fondo', 13.8, 15.5, 1.1, 2.5, 28.6, {vidrio: VID, marco: mb, nx: 2});
  ventana('fondo', 6.0, 6.8, 0.05, 2.2, 20.6, {vidrio: VID, marco: mb});
  ventana('fondo', 7.4, 8.9, 1.1, 2.5, 20.6, {vidrio: VID, marco: mb, nx: 2});
  ventana('fondo', 9.4, 10.8, 1.1, 2.5, 20.6, {vidrio: VID, marco: mb, nx: 2});
  for (const z of [22, 25]) {
    ventana('der', z, z + 1.5, 1.1, 2.5, 5.6, {vidrio: VID, marco: mb, nx: 2});
    ventana('izq', z, z + 1.5, 1.1, 2.5, 11.2, {vidrio: VID, marco: mb, nx: 2});
  }
}
