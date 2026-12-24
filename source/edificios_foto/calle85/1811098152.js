export const medidas = { ancho: 19.6, fondo: 23.9, alto: 8.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe6e7ea, ROJO = 0xc8323a, OSCURO = 0x2b2220, NEGRO = 0x1c1d20;
  const GRIS = 0xb9bcc0, VERDE = 0x4fa52e, BEIGE = 0xc7b3a5, VID = 0x5f7480;
  const L = 4.2, R = 19.5, T = 4.65, C = 12.2;

  // ---------- Massing ----------
  caja(L, R, 0, 3.3, 0.9, 9.4, 'liso', BLANCO);            // recessed ground floor
  caja(L, 5.4, 0, 3.3, 0, 0.9, 'liso', BLANCO);            // left white pier
  caja(19.05, R, 0, 3.3, 0, 0.9, 'liso', OSCURO);          // right dark pier
  caja(L, R, 3.3, T, 0, 9.4, 'liso', BLANCO);              // projecting fascia
  caja(C, R, T, 8.0, 0, 9.4, 'liso', BLANCO);              // upper right volume
  caja(0.4, 7.4, 0, 7.4, 9.4, 23.9, 'liso', BLANCO);       // rear left block
  caja(7.4, 19.45, 0, 6.9, 9.4, 21.4, 'liso', 0xdcdee0);   // rear block

  // ---------- Red bands ----------
  caja(L, R, T, 5.0, -0.04, 0.16, 'liso', ROJO);
  caja(C, 13.12, 5.0, 8.0, -0.04, 0, 'liso', ROJO);
  // roof edge flashing
  caja(C, R, 8.0, 8.08, -0.04, 0.12, 'metal', 0x4a4b4e);
  caja(C, C + 0.12, 8.0, 8.08, 0.12, 9.4, 'metal', 0x4a4b4e);
  caja(R - 0.12, R, 8.0, 8.08, 0.12, 9.4, 'metal', 0x4a4b4e);
  caja(C, R, 8.0, 8.08, 9.28, 9.4, 'metal', 0x4a4b4e);
  techo(C + 0.12, R - 0.12, 0.12, 9.28, 8.02, 'concreto', 0x85868a);
  // fascia soffit edge
  caja(5.4, R, 3.24, 3.3, 0, 0.9, 'liso', 0x3a302d);

  // ---------- Panther logo ----------
  const px = [[0,28],[10,33],[23,22],[43,21],[68,28],[86,29],[91,20],[78,15],[58,17],[43,10],[50,0],[35,5],[18,17],[6,17],[0,28]];
  const cola = [[23,22],[30,12],[42,4],[38,-6]];
  function trazo(pts, punto, s, w){
    for (let i = 0; i < pts.length - 1; i++){
      const a = pts[i], b = pts[i + 1];
      const ax = a[0] * s, ay = a[1] * s, bx = b[0] * s, by = b[1] * s;
      const len = Math.sqrt((bx - ax) * (bx - ax) + (by - ay) * (by - ay));
      const nx = -(by - ay) / len * w / 2, ny = (bx - ax) / len * w / 2;
      cuad(punto(ax + nx, ay + ny), punto(bx + nx, by + ny),
           punto(bx - nx, by - ny), punto(ax - nx, ay - ny), 'liso', NEGRO);
    }
  }
  const enFrente = (u, v) => [14.35 + u, 6.42 + v, -0.03];
  trazo(px, enFrente, 0.0265, 0.075);
  trazo(cola, enFrente, 0.0265, 0.06);
  aviso('frente', 15.45, 17.45, 5.98, 6.42, -0.02, 'ACCION', {fondo: BLANCO, tinta: 0x3a2a2c});
  aviso('frente', 15.3, 17.5, 5.68, 5.95, -0.02, 'FIDUCIARIA', {fondo: BLANCO, tinta: 0x3a3b3e});

  // fascia lettering
  aviso('frente', 5.0, 8.5, 3.86, 4.2, -0.02, 'CENTRO DE NEGOCIOS', {fondo: BLANCO, tinta: 0x3b2c2e});

  // ---------- Ground floor, main facade (plane z = 0.9) ----------
  const G = 0.9;
  caja(5.4, 9.15, 0, 3.24, G - 0.08, G, 'liso', OSCURO);
  for (let i = 1; i < 4; i++) caja(5.4, 9.15, i * 0.8, i * 0.8 + 0.03, G - 0.1, G - 0.08, 'metal', 0x57453d);
  // Carulla oval
  const cx = 7.3, cy = 1.95, rx = 1.2, ry = 0.62, N = 16;
  function ovalo(ax, ay, z, col){
    for (let i = 0; i < N; i++){
      const t0 = Math.PI * i / N, t1 = Math.PI * (i + 1) / N;
      const x0 = cx - ax * Math.cos(t0), x1 = cx - ax * Math.cos(t1);
      const h0 = ay * Math.sin(t0), h1 = ay * Math.sin(t1);
      cuad([x0, cy - h0, z], [x1, cy - h1, z], [x1, cy + h1, z], [x0, cy + h0, z], 'liso', col);
    }
  }
  ovalo(rx + 0.05, ry + 0.05, G - 0.12, 0x9fd36a);
  ovalo(rx, ry, G - 0.14, VERDE);
  aviso('frente', cx - 0.85, cx + 0.85, cy - 0.28, cy + 0.3, G - 0.16, 'Carulla', {fondo: VERDE, tinta: 0xffffff});
  aviso('frente', 5.8, 8.8, 0.72, 1.16, G - 0.12, 'FreshMarket', {fondo: OSCURO, tinta: 0x5cab35});
  // small round-type blade sign hanging from the fascia
  caja(7.3, 7.36, 2.8, 3.3, 0.1, 0.5, 'liso', 0xe9edf2);

  // Entrance
  caja(9.15, 12.1, 2.62, 3.24, G - 0.08, G, 'liso', OSCURO);
  aviso('frente', 10.2, 11.9, 2.9, 3.15, G - 0.1, 'EXPRESS Carulla', {fondo: OSCURO, tinta: 0xd8d0c4});
  ventana('frente', 9.25, 10.9, 0.05, 2.6, G, {vidrio: 0x4a3d30, marco: NEGRO, nx: 2, ny: 1});
  ventana('frente', 10.95, 12.05, 0.05, 2.6, G, {vidrio: 0x3c4038, marco: NEGRO});
  aviso('frente', 11.05, 11.95, 2.18, 2.45, G - 0.08, 'Bienvenidos', {fondo: OSCURO, tinta: 0xffffff});
  // Pink poster
  caja(12.1, 13.05, 0, 3.24, G - 0.08, G, 'liso', OSCURO);
  pano('frente', 12.15, 12.98, 0.5, 2.5, G - 0.1, 'liso', 0xd93a63);
  pano('frente', 12.32, 12.8, 1.55, 2.1, G - 0.12, 'liso', 0xe0a34a);
  aviso('frente', 12.2, 12.93, 1.05, 1.35, G - 0.12, '120 años', {fondo: 0xd93a63, tinta: 0xffffff});
  // Shopfront behind the truck
  caja(13.05, 17.2, 2.62, 3.24, G - 0.08, G, 'liso', OSCURO);
  caja(13.05, 17.2, 0, 0.35, G - 0.08, G, 'liso', OSCURO);
  ventana('frente', 13.15, 17.1, 0.35, 2.62, G, {vidrio: 0x46525a, marco: NEGRO, nx: 4, ny: 1});
  // Grey panel with vegetable drawings
  caja(17.2, 19.05, 0, 3.24, G - 0.06, G, 'liso', 0x77767a);
  for (let i = 0; i < 3; i++){
    const u = 17.45 + i * 0.5, v = 2.45 - i * 0.45;
    cuad([u, v, G - 0.08], [u + 0.35, v - 0.3, G - 0.08], [u + 0.42, v - 0.2, G - 0.08], [u + 0.12, v + 0.1, G - 0.08], 'liso', 0xb9b8ba);
  }
  // meter box on the left pier
  caja(4.85, 5.1, 1.45, 1.95, -0.04, 0, 'metal', 0x55585c);

  // ---------- Left side: Accion Fiduciaria entrance ----------
  pano('izq', 0.9, 3.7, 0, 2.7, L - 0.01, 'liso', 0xcfd2d5);
  for (let i = 0; i <= 14; i++){
    const z = 0.92 + i * 0.193;
    const h = 2.25 + 0.4 * Math.abs(i - 7) / 7;
    caja(L - 0.07, L, 0, h, z, z + 0.05, 'metal', NEGRO);
  }
  for (const y of [0.25, 1.2, 2.0]) caja(L - 0.06, L, y, y + 0.08, 0.92, 3.67, 'metal', NEGRO);
  caja(L - 0.08, L, 0, 2.6, 2.24, 2.36, 'metal', NEGRO);
  const enLado = (u, v) => [L - 0.03, 3.62 + v, 3.35 - u];
  trazo(px, enLado, 0.0175, 0.05);
  trazo(cola, enLado, 0.0175, 0.04);
  aviso('izq', 1.2, 2.7, 3.26, 3.58, L - 0.02, 'ACCION', {fondo: BLANCO, tinta: 0x3a2a2c});
  aviso('izq', 1.15, 2.75, 3.03, 3.23, L - 0.02, 'FIDUCIARIA', {fondo: BLANCO, tinta: 0x3a3b3e});
  aviso('izq', 3.85, 4.45, 2.6, 2.85, L - 0.02, '9-65', {fondo: BLANCO, tinta: NEGRO});
  caja(L - 0.03, L, 0, 4.3, 4.7, 6.3, 'liso', ROJO);
  caja(L - 0.08, L, 0, 0.65, 3.9, 9.38, 'ladrillo', 0x9c5a40);
  caja(L - 0.04, L + 0.16, T, 4.8, 0.16, 9.4, 'liso', BLANCO);

  // ---------- Terrace ----------
  techo(L + 0.16, C, 0.16, 9.4, T + 0.02, 'concreto', 0x9a8f86);
  baranda('frente', L + 0.05, C, 5.0, 0.08, {alto: 0.95, color: 0xb4babd, vidrio: 0xa9bcc2});
  baranda('izq', 0.1, 9.35, 4.8, L + 0.08, {alto: 1.1, color: 0xb4babd, vidrio: 0xa9bcc2});
  // planters and shrubs
  const hojas = [0x4b5a33, 0x59683c, 0x3f4e2c];
  for (let i = 0; i < 5; i++){
    const x = 4.5 + i * 0.85;
    caja(x, x + 0.7, T, 5.1, 0.35, 0.85, 'liso', 0x6b4a3a);
    caja(x - 0.03, x + 0.74, 5.1, 5.95 + 0.2 * (i % 3), 0.3, 0.92, 'liso', hojas[i % 3]);
    caja(x + 0.12, x + 0.5, 5.9, 6.3 + 0.12 * (i % 2), 0.42, 0.8, 'liso', hojas[(i + 1) % 3]);
  }
  for (let i = 0; i < 8; i++){
    const z = 1.2 + i * 0.98;
    caja(4.5, 5.0, T, 5.1, z, z + 0.8, 'liso', 0x6b4a3a);
    caja(4.45, 5.08, 5.1, 5.9 + 0.17 * ((i * 2) % 3), z - 0.04, z + 0.86, 'liso', hojas[(i + 1) % 3]);
  }
  // glazed room facing the terrace
  ventana('frente', 7.7, 12.0, 4.75, 6.5, 9.4, {vidrio: VID, marco: 0xd5d8da, nx: 5, ny: 1});
  // side wall of the upper volume
  pano('izq', 0.2, 9.4, 5.0, 8.0, C - 0.01, 'liso', GRIS);
  caja(C - 0.05, C, T, 6.9, 3.4, 4.6, 'liso', 0x3a3c40);
  ventana('izq', 5.6, 8.6, 5.3, 6.8, C, {vidrio: VID, marco: 0x3a3c40, nx: 3});

  // Black sloping awning, high against the right volume
  const ax0 = 8.3, ay0 = 6.45, ay1 = 7.85, az0 = 0.7, az1 = 8.9;
  cuad([ax0, ay0, az0], [C, ay1, az0], [C, ay1, az1], [ax0, ay0, az1], 'liso', 0x202226);
  cuad([ax0, ay0 - 0.25, az0], [ax0, ay0, az0], [ax0, ay0, az1], [ax0, ay0 - 0.25, az1], 'liso', 0x17181b);
  for (let i = 0; i <= 5; i++){
    const z = az0 + (az1 - az0) * i / 5;
    cuad([ax0, ay0 - 0.12, z], [C, ay1 - 0.12, z], [C, ay1, z], [ax0, ay0, z], 'metal', 0x8b8e92);
  }
  for (const z of [az0, 4.75, az1 - 0.08]) caja(ax0, ax0 + 0.08, T, ay0, z, z + 0.08, 'metal', 0x3a3c40);
  // louvred dark screen between the awning and the red corner
  for (let i = 0; i < 7; i++) caja(11.3, C, 5.75 + i * 0.25, 5.81 + i * 0.25, 0.75, 0.81, 'metal', 0x45484c);
  caja(11.3, 11.36, T, 7.45, 0.75, 0.81, 'metal', 0x3a3c40);

  // ---------- Rear left block ----------
  pano('izq', 9.4, 23.9, 0, 7.4, 0.39, 'liso', BEIGE);
  ventana('frente', 0.75, 4.0, 5.55, 6.5, 9.4, {vidrio: 0x45535c, marco: 0x4a4d50, nx: 4});
  ventana('frente', 4.3, 7.0, 5.55, 6.5, 9.4, {vidrio: 0x45535c, marco: 0x4a4d50, nx: 3});
  ventana('frente', 1.0, 3.4, 1.0, 2.3, 9.4, {vidrio: 0x45535c, marco: 0x4a4d50, nx: 3});
  caja(0.4, 7.4, 7.4, 7.55, 9.4, 9.6, 'liso', BLANCO);
  caja(0.4, 0.6, 7.4, 7.55, 9.6, 23.9, 'liso', BLANCO);
  caja(7.2, 7.4, 7.4, 7.55, 9.6, 23.9, 'liso', BLANCO);
  caja(0.6, 7.2, 7.4, 7.55, 23.7, 23.9, 'liso', BLANCO);
  techo(0.6, 7.2, 9.6, 23.7, 7.42, 'concreto', 0x8d8e90);
  for (let i = 0; i < 6; i++) caja(0.9 + i * 1.15, 0.95 + i * 1.15, 7.55, 7.8, 9.45, 9.5, 'metal', 0x55585c);

  // ---------- Rear block roof ----------
  techo(7.45, 19.3, 9.45, 21.3, 6.92, 'concreto', 0x8a8b8d);
  caja(7.4, 19.45, 6.9, 7.05, 21.2, 21.4, 'liso', BLANCO);
  caja(19.25, 19.45, 6.9, 7.05, 9.4, 21.2, 'liso', BLANCO);
  for (let i = 0; i < 3; i++){
    caja(9 + i * 3.2, 10.8 + i * 3.2, 6.9, 7.15, 13, 15.2, 'metal', 0x9a9da0);
    techo(9.1 + i * 3.2, 10.7 + i * 3.2, 13.1, 15.1, 7.17, 'vidrio', VID);
  }
  caja(15, 16.3, 6.9, 7.8, 17.8, 18.8, 'metal', 0xa7aaac);
  caja(12.6, 13.6, 6.9, 7.6, 17.8, 18.7, 'metal', 0xa7aaac);

  // ---------- Back facades ----------
  rejilla(0.9, 6.9, 0.9, 7.0, 3, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0 + 0.4, y1 - 0.5, 23.9, {vidrio: VID, marco: 0x4a4d50, nx: 2});
  }, {margenX: 0.25, margenY: 0.2});
  rejilla(8, 17.2, 3.6, 6.7, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0 + 0.4, y1 - 0.4, 21.4, {vidrio: VID, marco: 0x4a4d50, nx: 2});
  }, {margenX: 0.3, margenY: 0.2});
  caja(17.6, 18.8, 0, 2.3, 21.36, 21.4, 'metal', 0x5a5d60);
  pano('fondo', 17.6, 18.8, 0, 2.3, 21.41, 'metal', 0x5a5d60);
}
