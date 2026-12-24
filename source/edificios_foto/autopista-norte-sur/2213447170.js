export const medidas = { ancho: 20.0, fondo: 9.2, alto: 8.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd6d3ca, BLANCO2 = 0xc9c5ba, ZOCALO = 0x8f8b83;
  const TEJA = 0x9a6249, TEJA2 = 0x7d4c39, CUMB = 0x8a5540;
  const VID = 0x39424a, MARCO = 0x5a4a40, REJA = 0xdedcd5, OSCURO = 0x4a4039;

  // House body with a gabled clay-tile roof, ridge parallel to the street
  function casa(x0, x1, z0, z1, h, hr, vuelo, color) {
    caja(x0, x1, 0, h, z0, z1, 'liso', color);
    const zr = (z0 + z1) / 2;
    const m = (hr - h) / (zr - z0);
    const ze = z0 - vuelo, ye = h - m * vuelo;
    // gable ends
    for (const x of [x0, x1]) {
      cuad([x, h, z0], [x, hr, zr], [x, h, z1], [x, h, zr], 'liso', color);
    }
    // roof slopes
    cuad([x0, ye + 0.04, ze], [x1, ye + 0.04, ze], [x1, hr + 0.04, zr], [x0, hr + 0.04, zr], 'liso', TEJA);
    cuad([x0, h + 0.04, z1], [x1, h + 0.04, z1], [x1, hr + 0.04, zr], [x0, hr + 0.04, zr], 'liso', TEJA);
    // rows of tiles
    const n = Math.floor((x1 - x0) / 0.3);
    const paso = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      const a = x0 + i * paso + paso * 0.3, b = a + paso * 0.4;
      cuad([a, ye + 0.07, ze], [b, ye + 0.07, ze], [b, hr + 0.07, zr], [a, hr + 0.07, zr], 'liso', TEJA2);
      cuad([a, h + 0.07, z1], [b, h + 0.07, z1], [b, hr + 0.07, zr], [a, hr + 0.07, zr], 'liso', TEJA2);
    }
    // ridge and eave
    caja(x0, x1, hr - 0.04, hr + 0.13, zr - 0.13, zr + 0.13, 'liso', CUMB);
    caja(x0, x1, ye - 0.1, ye + 0.05, ze, ze + 0.1, 'liso', OSCURO);
  }

  // ---- Main volume: two attached two-storey houses ----
  const F = 1.3;
  casa(3.9, 15.2, F, 9.2, 5.25, 6.75, 0.45, BLANCO);

  // ---- Set-back left wing and right wing ----
  casa(0, 3.9, 3.2, 9.2, 5.0, 6.15, 0, BLANCO2);
  casa(15.2, 18.1, 6.2, 9.2, 4.9, 5.6, 0, BLANCO2);

  // ---- Low annex on the right ----
  caja(17.3, 20, 0, 2.8, 3.0, 6.1, 'liso', BLANCO2);
  caja(17.3, 18.1, 0, 2.8, 6.0, 6.25, 'liso', BLANCO2);
  inclinado(17.3, 20, 2.84, 3.0, 3.1, 6.1, 'liso', TEJA);
  caja(17.3, 20, 2.75, 3.1, 5.95, 6.1, 'liso', BLANCO2);
  ventana('frente', 18.0, 19.3, 1.0, 2.2, 3.0, {vidrio: VID, marco: MARCO, nx: 2});

  // ---- Raised rear upper floor ----
  caja(10.0, 15.2, 5.0, 8.0, 5.7, 9.2, 'liso', BLANCO);
  caja(9.9, 15.2, 8.0, 8.2, 5.55, 9.2, 'concreto', 0xaaa59a);
  ventana('frente', 10.6, 12.2, 6.85, 7.75, 5.7, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('frente', 13.0, 14.6, 6.85, 7.75, 5.7, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 10.8, 12.0, 6.6, 7.6, 9.14, {vidrio: VID, marco: MARCO, saliente: 0.03, nx: 2});
  ventana('fondo', 13.2, 14.4, 6.6, 7.6, 9.14, {vidrio: VID, marco: MARCO, saliente: 0.03, nx: 2});
  pano('izq', 7.0, 8.0, 7.0, 7.6, 9.98, 'vidrio', VID);

  // ---- Main facade, two mirrored units ----
  const U = 5.65;
  for (let k = 0; k < 2; k++) {
    const x = 3.9 + k * U;
    // upper floor
    ventana('frente', x + 0.55, x + 2.35, 3.25, 4.6, F, {vidrio: VID, marco: MARCO, nx: 3});
    ventana('frente', x + 3.3, x + 5.1, 3.25, 4.6, F, {vidrio: VID, marco: MARCO, nx: 3});
    caja(x + 0.45, x + 2.45, 3.1, 3.22, F - 0.12, F + 0.05, 'concreto', 0xb0aba0);
    caja(x + 3.2, x + 5.2, 3.1, 3.22, F - 0.12, F + 0.05, 'concreto', 0xb0aba0);
    // ground floor
    ventana('frente', x + 0.55, x + 2.75, 0.9, 2.25, F, {vidrio: VID, marco: MARCO, nx: 3});
    caja(x + 3.6, x + 4.6, 0.1, 2.25, F - 0.05, F + 0.05, 'liso', 0x5b3d2c);
    ventana('frente', x + 4.7, x + 5.2, 0.9, 2.25, F, {vidrio: VID, marco: MARCO});
  }
  // floor band, party-wall pilaster and downpipe
  caja(3.9, 15.2, 2.62, 2.8, F - 0.08, F + 0.05, 'liso', BLANCO2);
  caja(9.46, 9.64, 0, 5.1, F - 0.12, F + 0.05, 'liso', BLANCO2);
  caja(14.95, 15.05, 0, 5.1, F - 0.1, F + 0.02, 'metal', 0x9a9992);

  // ---- Wing windows ----
  ventana('frente', 1.0, 2.9, 3.2, 4.45, 3.2, {vidrio: VID, marco: MARCO, nx: 3});
  ventana('frente', 0.5, 1.9, 0.9, 2.2, 3.2, {vidrio: VID, marco: MARCO, nx: 2});
  caja(2.5, 3.4, 0, 2.2, 3.15, 3.25, 'liso', 0x5b3d2c);
  ventana('frente', 15.9, 17.2, 3.1, 4.3, 6.2, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('frente', 15.9, 17.0, 0.9, 2.1, 6.2, {vidrio: VID, marco: MARCO, nx: 2});

  // ---- Front boundary wall: tile coping and white bars ----
  caja(3.9, 15.2, 0, 0.1, 0, 1.35, 'concreto', 0x8d8a83);
  caja(3.9, 15.2, 0, 2.05, 0, 0.2, 'liso', BLANCO);
  caja(3.9, 4.1, 0, 2.05, 0.1, 1.35, 'liso', BLANCO);
  caja(15.0, 15.2, 0, 2.05, 0.1, 1.35, 'liso', BLANCO);
  pano('frente', 3.9, 15.2, 0, 0.35, -0.01, 'concreto', ZOCALO);
  caja(3.9, 15.2, 2.0, 2.1, -0.18, 0.32, 'liso', TEJA2);
  inclinado(3.9, 15.2, 2.1, -0.2, 2.32, 0.1, 'liso', TEJA);
  cuad([3.9, 2.1, 0.34], [15.2, 2.1, 0.34], [15.2, 2.32, 0.1], [3.9, 2.32, 0.1], 'liso', TEJA);
  const nt = 38, pt = 11.3 / nt;
  for (let i = 0; i < nt; i++) {
    const a = 3.9 + i * pt + 0.08;
    inclinado(a, a + 0.13, 2.13, -0.21, 2.35, 0.09, 'liso', TEJA2);
  }
  baranda('frente', 3.9, 15.2, 2.28, 0.1, {alto: 0.95, color: REJA, cada: 0.17});
  for (let i = 0; i <= 4; i++) {
    const c = 3.98 + i * 2.785;
    caja(c - 0.06, c + 0.06, 2.0, 3.25, 0.04, 0.16, 'liso', REJA);
  }

  // street gates, one per house
  for (let k = 0; k < 2; k++) {
    const x = 3.9 + k * U + 3.55;
    caja(x, x + 1.1, 0, 1.95, -0.05, 0.05, 'metal', 0x6b665f);
    caja(x + 0.53, x + 0.57, 0.05, 1.9, -0.08, 0, 'metal', 0x46423d);
  }

  // graffiti scrawl on the boundary wall
  const g = [[0, 0.8], [0.25, 1.4], [0.5, 0.85], [0.75, 1.45], [1.05, 0.9], [1.3, 1.4], [1.6, 0.85], [1.9, 1.3]];
  for (const base of [4.7, 10.5]) {
    for (let i = 0; i < g.length - 1; i++) {
      const a = g[i], b = g[i + 1];
      cuad([base + a[0], a[1], -0.012], [base + b[0], b[1], -0.012],
           [base + b[0], b[1] + 0.09, -0.012], [base + a[0], a[1] + 0.09, -0.012], 'liso', 0x45474a);
    }
  }

  // ---- Rear facade ----
  for (let i = 0; i < 4; i++) {
    const x = 4.7 + i * 2.75;
    ventana('fondo', x, x + 1.4, 3.2, 4.4, 9.14, {vidrio: VID, marco: MARCO, saliente: 0.06, nx: 2});
    ventana('fondo', x, x + 1.4, 0.9, 2.1, 9.14, {vidrio: VID, marco: MARCO, saliente: 0.06, nx: 2});
  }
  ventana('fondo', 1.2, 2.6, 3.2, 4.4, 9.14, {vidrio: VID, marco: MARCO, saliente: 0.06, nx: 2});
  ventana('fondo', 16.0, 17.2, 3.1, 4.2, 9.14, {vidrio: VID, marco: MARCO, saliente: 0.06, nx: 2});
}
