export const medidas = { ancho: 15.2, fondo: 24.1, alto: 7.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xa39c94, MURO2 = 0x918a84, ZOC = 0x77726d, BLANCO = 0xe2e0d9;
  const TEJAS = [0xa65f48, 0x9a5540, 0xb06a50, 0x8f4e3c];
  const OSC = 0x2c2f33, VID = 0x46525a, LAM = 0xb3b8bb;

  // Tiled slope from the low edge (zA, yA) to the high edge (zB, yB), in overlapping courses
  function tejas(x0, x1, zA, yA, zB, yB, paso) {
    const largo = Math.hypot(zB - zA, yB - yA);
    const n = Math.max(2, Math.round(largo / (paso || 0.33)));
    const m = Math.max(1, Math.round((x1 - x0) / 1.3));
    for (let i = 0; i < n; i++) {
      const t0 = i / n, t1 = (i + 1) / n;
      const za = zA + (zB - zA) * t0, zb = zA + (zB - zA) * t1;
      const ya = yA + (yB - yA) * t0, yb = yA + (yB - yA) * t1;
      for (let j = 0; j < m; j++) {
        const xa = x0 + (x1 - x0) * j / m, xb = x0 + (x1 - x0) * (j + 1) / m;
        const c = TEJAS[(i * 7 + j * 5 + ((i * j) % 3)) % 4];
        cuad([xa, ya + 0.07, za], [xb, ya + 0.07, za], [xb, yb + 0.015, zb], [xa, yb + 0.015, zb], 'liso', c);
      }
      cuad([x0, ya - 0.01, za], [x1, ya - 0.01, za], [x1, ya + 0.07, za], [x0, ya + 0.07, za], 'liso', 0x6f3c2f);
    }
  }

  // Side infill wall under a slope
  function hastial(x, zA, yA, zB, yB, col) {
    cuad([x, yA - 0.2, zA], [x, yA, zA], [x, yB, zB], [x, yA - 0.2, zB], 'concreto', col);
  }

  // Volume with a single pitch rising to the back
  function ala(x0, x1, z0, z1, yE, yT, vuelo, teja) {
    caja(x0, x1, 0, yE - 0.2, z0, z1, 'concreto', MURO);
    pano('frente', x0, x1, yE - 0.2, yE, z0, 'concreto', MURO);
    pano('fondo', x0, x1, yE - 0.2, yT, z1, 'concreto', MURO);
    hastial(x0, z0, yE, z1, yT, MURO);
    hastial(x1, z0, yE, z1, yT, MURO);
    const p = (yT - yE) / (z1 - z0), ye = yE - p * vuelo;
    caja(x0, x1, ye - 0.14, ye, z0 - vuelo, z0 + 0.02, 'liso', 0x6d6762);
    if (teja) tejas(x0, x1, z0 - vuelo, ye, z1, yT);
    else {
      inclinado(x0, x1, ye + 0.03, z0 - vuelo, yT + 0.03, z1, 'metal', LAM);
      const n = 5;
      for (let i = 0; i <= n; i++) {
        const x = x0 + (x1 - x0 - 0.05) * i / n;
        cuad([x, ye + 0.06, z0 - vuelo], [x + 0.05, ye + 0.06, z0 - vuelo], [x + 0.05, yT + 0.06, z1], [x, yT + 0.06, z1], 'metal', 0x959b9f);
      }
    }
  }

  // Two-storey volume with its ridge parallel to the street
  function casa(x0, x1, z0, zr, z1, yE, yR, vuelo) {
    caja(x0, x1, 0, yE - 0.2, z0, z1, 'concreto', MURO);
    pano('frente', x0, x1, yE - 0.2, yE, z0, 'concreto', MURO);
    pano('fondo', x0, x1, yE - 0.2, yE, z1, 'concreto', MURO);
    for (const x of [x0, x1]) {
      hastial(x, z0, yE, zr, yR, MURO);
      hastial(x, z1, yE, zr, yR, MURO);
    }
    const pa = (yR - yE) / (zr - z0), pb = (yR - yE) / (z1 - zr);
    const ya = yE - pa * vuelo, yb = yE - pb * vuelo;
    caja(x0, x1, ya - 0.14, ya, z0 - vuelo, z0 + 0.02, 'liso', 0x6d6762);
    caja(x0, x1, yb - 0.14, yb, z1 - 0.02, z1 + vuelo, 'liso', 0x6d6762);
    tejas(x0, x1, z0 - vuelo, ya, zr, yR);
    tejas(x0, x1, z1 + vuelo, yb, zr, yR);
    caja(x0, x1, yR - 0.04, yR + 0.1, zr - 0.11, zr + 0.11, 'liso', 0x8f4e3c);
  }

  // ---- Massing ----
  ala(0.05, 2.9, 2.9, 7.5, 3.0, 4.8, 0.3, false);      // pale metal lean-to
  ala(2.9, 7.15, 2.9, 7.5, 3.0, 4.35, 0.3, true);      // front left wing
  ala(7.15, 9.85, 4.6, 8.0, 3.2, 4.45, 0.33, true);    // set-back entrance
  ala(9.85, 14.95, 0.1, 8.0, 3.0, 4.45, 0.4, true);    // front right wing
  casa(2.9, 7.15, 7.5, 11.5, 16.0, 4.95, 6.5, 0.3);    // upper left house
  casa(7.15, 14.95, 8.0, 13.0, 18.0, 5.4, 7.2, 0.35);  // upper right house

  // Low flat-roofed rear and side parts
  caja(0.05, 2.9, 0, 3.6, 7.5, 16.0, 'concreto', MURO);
  techo(0.05, 2.9, 7.5, 16.0, 3.62, 'concreto', 0x8b8883);
  caja(0.05, 0.2, 3.6, 3.95, 7.5, 16.0, 'concreto', MURO2);
  caja(0.05, 7.15, 0, 3.2, 16.0, 23.9, 'concreto', MURO);
  caja(7.15, 14.95, 0, 3.2, 18.0, 23.9, 'concreto', MURO);
  techo(0.05, 7.15, 16.0, 23.9, 3.22, 'concreto', 0x8b8883);
  techo(7.15, 14.95, 18.0, 23.9, 3.22, 'concreto', 0x8b8883);
  caja(0.05, 14.95, 3.2, 3.5, 23.75, 23.9, 'concreto', MURO2);
  caja(0.05, 0.2, 3.2, 3.5, 16.0, 23.75, 'concreto', MURO2);
  caja(14.8, 14.95, 3.2, 3.5, 18.0, 23.75, 'concreto', MURO2);
  caja(9.5, 12.0, 3.2, 3.5, 20.0, 22.0, 'liso', BLANCO);
  techo(9.6, 11.9, 20.1, 21.9, 3.52, 'vidrio', 0x7d929b);

  // White flashing against the tall neighbour on the right
  const flash = (zA, yA, zB, yB) =>
    cuad([14.72, yA + 0.11, zA], [14.95, yA + 0.15, zA], [14.95, yB + 0.15, zB], [14.72, yB + 0.11, zB], 'liso', 0xd2d2ce);
  flash(-0.3, 2.93, 8.0, 4.45);
  flash(7.65, 5.27, 13.0, 7.2);

  // ---- Tower with vertical openings ----
  caja(1.5, 2.9, 3.6, 5.95, 10.0, 11.4, 'concreto', MURO);
  caja(1.68, 2.72, 5.95, 6.95, 10.2, 11.2, 'liso', OSC);
  for (let i = 0; i < 4; i++) {
    const x = 1.5 + i * (1.4 - 0.17) / 3;
    caja(x, x + 0.17, 5.95, 6.95, 10.0, 10.2, 'concreto', MURO);
    caja(x, x + 0.17, 5.95, 6.95, 11.2, 11.4, 'concreto', MURO);
  }
  caja(1.5, 1.68, 5.95, 6.95, 10.2, 11.2, 'concreto', MURO);
  caja(2.72, 2.9, 5.95, 6.95, 10.2, 11.2, 'concreto', MURO);
  caja(1.42, 2.98, 6.95, 7.07, 9.88, 11.52, 'concreto', MURO2);
  for (const x of [1.42, 2.98])
    cuad([x, 7.0, 9.88], [x, 7.08, 9.88], [x, 7.5, 11.52], [x, 7.0, 11.52], 'concreto', MURO);
  pano('fondo', 1.42, 2.98, 7.05, 7.5, 11.52, 'concreto', MURO);
  tejas(1.42, 2.98, 9.88, 7.08, 11.52, 7.5, 0.28);

  // Small chimney beside the upper left ridge
  caja(4.0, 4.7, 5.9, 6.85, 11.9, 12.5, 'concreto', MURO2);
  caja(3.92, 4.78, 6.85, 6.95, 11.82, 12.58, 'liso', 0xa65f48);

  // ---- Front right wing: large window with white bars ----
  caja(9.85, 14.95, 0, 0.35, 0.04, 0.12, 'concreto', ZOC);
  ventana('frente', 10.15, 13.35, 0.65, 2.3, 0.1, {vidrio: VID, marco: BLANCO, nx: 5, ny: 1, saliente: 0.06});
  for (let i = 0; i <= 24; i++) {
    const x = 10.15 + i * 3.17 / 24;
    caja(x, x + 0.03, 0.6, 2.35, -0.07, -0.03, 'metal', BLANCO);
  }
  for (const y of [0.6, 1.45, 2.31]) caja(10.13, 13.37, y, y + 0.05, -0.08, 0.1, 'metal', BLANCO);
  caja(10.0, 13.5, 2.4, 2.47, -0.5, 0.1, 'liso', 0x6d6762);
  tejas(10.0, 13.5, -0.52, 2.46, 0.1, 2.68, 0.22);

  // Service door, lamp and plate
  caja(13.8, 14.7, 0, 2.2, 0.03, 0.12, 'metal', 0x6f6a68);
  caja(13.88, 14.62, 0.06, 2.12, 0.0, 0.05, 'liso', 0x85807d);
  caja(14.48, 14.54, 1.0, 1.15, -0.04, 0.02, 'metal', 0xc8c8c8);
  caja(13.5, 13.68, 1.9, 2.15, 0.0, 0.12, 'liso', 0xd8d4c8);

  // Side of the wing facing the recess
  ventana('izq', 1.3, 1.75, 1.7, 2.45, 9.85, {vidrio: VID, marco: 0x5f5b58});
  ventana('izq', 2.4, 2.85, 1.7, 2.45, 9.85, {vidrio: VID, marco: 0x5f5b58});

  // ---- Set-back entrance ----
  caja(7.15, 9.85, 0, 0.14, 4.35, 4.62, 'concreto', ZOC);
  caja(7.45, 8.5, 0.14, 2.35, 4.52, 4.62, 'liso', 0x5a3c2c);
  for (let i = 0; i < 3; i++) caja(7.55, 8.4, 0.3 + i * 0.68, 0.85 + i * 0.68, 4.48, 4.54, 'liso', 0x6b4935);
  ventana('frente', 8.75, 9.6, 0.9, 2.35, 4.6, {vidrio: VID, marco: BLANCO, nx: 2});

  // ---- Front left, mostly behind the hedge ----
  caja(0.05, 7.15, 0, 0.35, 2.84, 2.92, 'concreto', ZOC);
  ventana('frente', 3.4, 4.9, 0.95, 2.35, 2.9, {vidrio: VID, marco: BLANCO, nx: 3});
  ventana('frente', 5.3, 6.8, 0.95, 2.35, 2.9, {vidrio: VID, marco: BLANCO, nx: 3});
  ventana('frente', 0.7, 2.2, 0.95, 2.35, 2.9, {vidrio: VID, marco: BLANCO, nx: 3});

  // ---- Upper windows below the eaves ----
  ventana('frente', 10.9, 12.3, 4.62, 5.08, 8.0, {vidrio: 0x30383e, marco: 0x55504c, nx: 2});
  ventana('frente', 12.8, 14.2, 4.62, 5.08, 8.0, {vidrio: 0x30383e, marco: 0x55504c, nx: 2});
  ventana('frente', 7.8, 9.0, 4.62, 5.08, 8.0, {vidrio: 0x30383e, marco: 0x55504c, nx: 2});
  ventana('izq', 12.6, 13.9, 3.95, 4.95, 2.9, {vidrio: VID, marco: 0x5f5b58, nx: 2});
  ventana('izq', 8.3, 9.3, 3.95, 4.7, 2.9, {vidrio: VID, marco: 0x5f5b58, nx: 2});

  // ---- Back ----
  rejilla(7.6, 14.5, 3.75, 4.85, 3, 1, (a0, a1, y0, y1) =>
    ventana('fondo', a0, a1, y0, y1, 18.0, {vidrio: VID, marco: BLANCO, nx: 2}), {margenX: 0.4, margenY: 0});
  ventana('fondo', 3.8, 6.2, 3.6, 4.5, 16.0, {vidrio: VID, marco: BLANCO, nx: 3});
  for (const x of [1.2, 4.6, 11.6])
    ventana('fondo', x, x + 2.0, 0.95, 2.4, 23.9, {vidrio: VID, marco: BLANCO, nx: 3});
  caja(8.3, 9.3, 0, 2.2, 23.88, 23.96, 'metal', 0x6f6a68);
}
