export const medidas = { ancho: 19, fondo: 38.4, alto: 8.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa8694c, BR2 = 0x9a6046, ST = 0xa4aab4, STD = 0x7b818c, STL = 0xb4bac2;
  const GREEN = 0x1f5a48, GREEN2 = 0x174638, DARK = 0x2b2b2b, FR = 0x77745f, GL = 0x34424a;
  const Z = 4.8, GX0 = 2.6, GX1 = 16, GY0 = 4.1, GY1 = 8.6;

  // ---------- Main volumes ----------
  caja(0, 19, 0, 4.1, Z, 13, 'ladrillo', BR);
  caja(0, GX0, 4.1, 4.9, Z, 13, 'ladrillo', BR);
  caja(GX1, 19, 4.1, 4.9, Z, 13, 'ladrillo', BR);
  caja(GX0, GX1, GY0, GY1, Z, 11.5, 'concreto', ST);
  caja(GX0, GX1, 4.1, 7.2, 11.5, 13, 'ladrillo', BR2);
  caja(0, 19, 0, 7, 13, 38.3, 'ladrillo', BR2);
  techo(0.05, GX0, 5.05, 13, 4.92, 'concreto', 0x85807a);
  techo(GX1, 18.95, 5.05, 13, 4.92, 'concreto', 0x85807a);

  // Coping of the stone volume
  caja(GX0 - 0.1, GX1 + 0.1, GY1, GY1 + 0.14, Z - 0.12, Z + 0.25, 'concreto', 0x80858d);
  caja(GX0 - 0.1, GX0 + 0.2, GY1, GY1 + 0.14, Z + 0.25, 11.5, 'concreto', 0x80858d);
  caja(GX1 - 0.2, GX1 + 0.1, GY1, GY1 + 0.14, Z + 0.25, 11.5, 'concreto', 0x80858d);
  caja(GX0 - 0.1, GX1 + 0.1, GY1, GY1 + 0.14, 11.25, 11.5, 'concreto', 0x80858d);
  techo(GX0 + 0.2, GX1 - 0.2, Z + 0.25, 11.25, GY1 + 0.03, 'concreto', 0x77756f);

  // Stone courses and staggered joints
  const nC = 15, hC = (GY1 - GY0) / nC;
  for (let j = 0; j < nC; j++) {
    const y = GY0 + j * hC;
    if (j > 0) {
      pano('frente', GX0, GX1, y - 0.015, y + 0.015, Z - 0.01, 'liso', STD);
      pano('izq', Z, 11.5, y - 0.015, y + 0.015, GX0 - 0.01, 'liso', STD);
      pano('der', Z, 11.5, y - 0.015, y + 0.015, GX1 + 0.01, 'liso', STD);
    }
    for (let i = 0; i < 14; i++) {
      const x = GX0 + 0.35 + i * 0.93 + (j % 2) * 0.45;
      if (x < GX1 - 0.1) pano('frente', x, x + 0.025, y, y + hC, Z - 0.01, 'liso', STD);
    }
    for (let i = 0; i < 6; i++) {
      const z = Z + 0.6 + i * 1.05 + (j % 2) * 0.45;
      pano('der', z, z + 0.025, y, y + hC, GX1 + 0.01, 'liso', STD);
      pano('izq', z, z + 0.025, y, y + hC, GX0 - 0.01, 'liso', STD);
    }
    // Rough split-face blocks on the end piers
    if (j % 2 === 0) {
      caja(15.62, GX1, y + 0.03, y + hC - 0.03, Z - 0.05, Z, 'concreto', STL);
      caja(GX0, 2.98, y + 0.03, y + hC - 0.03, Z - 0.05, Z, 'concreto', STL);
    }
  }

  // ---------- Left poster (two films) ----------
  caja(3.2, 6.15, 5.0, 8.15, Z - 0.1, Z, 'metal', 0x50545a);
  let p = Z - 0.11;
  pano('frente', 3.27, 4.65, 5.07, 8.08, p, 'liso', 0xb9552f);
  pano('frente', 4.65, 6.08, 5.07, 8.08, p, 'liso', 0x7288a8);
  aviso('frente', 3.35, 4.58, 7.55, 7.9, p - 0.01, 'NO MIRES', {fondo: 0xb9552f, tinta: 0xf3e6d2});
  aviso('frente', 3.35, 4.58, 7.18, 7.52, p - 0.01, 'A LOS OJOS', {fondo: 0xb9552f, tinta: 0xf3e6d2});
  pano('frente', 3.62, 4.38, 6.0, 7.0, p - 0.01, 'liso', 0x7a3322);
  pano('frente', 3.78, 4.2, 6.05, 6.8, p - 0.02, 'liso', 0xc79270);
  cuad([3.35, 5.07, p - 0.02], [4.62, 5.07, p - 0.02], [4.4, 6.02, p - 0.02], [3.65, 6.02, p - 0.02], 'liso', 0x1c1a20);
  cuad([3.9, 5.4, p - 0.03], [4.08, 5.4, p - 0.03], [4.16, 6.02, p - 0.03], [3.82, 6.02, p - 0.03], 'liso', 0xe5ddd2);
  aviso('frente', 4.8, 5.95, 7.4, 7.85, p - 0.01, 'R.M.N.', {fondo: 0x7288a8, tinta: 0xffffff});
  pano('frente', 4.65, 6.08, 5.07, 5.75, p - 0.01, 'liso', 0x34435d);
  for (let i = 0; i < 6; i++) pano('frente', 4.74 + i * 0.23, 4.78 + i * 0.23, 5.75, 7.2, p - 0.01, 'liso', 0x3e5170);
  cuad([4.8, 5.5, p - 0.02], [5.6, 5.5, p - 0.02], [5.4, 6.15, p - 0.02], [5.05, 6.05, p - 0.02], 'liso', 0x161d2a);
  cuad([5.5, 5.6, p - 0.02], [5.9, 5.6, p - 0.02], [5.82, 6.4, p - 0.02], [5.6, 6.4, p - 0.02], 'liso', 0x1a2232);

  // ---------- Right poster ----------
  caja(12.2, 15.5, 4.85, 8.25, Z - 0.12, Z, 'metal', 0x43484e);
  p = Z - 0.13;
  pano('frente', 12.27, 15.43, 4.95, 8.18, p, 'liso', 0x2b4c5b);
  pano('frente', 12.27, 13.2, 4.95, 8.18, p - 0.005, 'liso', 0x243c48);
  const q = p - 0.015;
  // dress, neck, hair, face, tiara
  cuad([12.8, 4.95, q], [15.1, 4.95, q], [14.65, 5.45, q], [13.4, 5.5, q], 'liso', 0xb98a72);
  cuad([12.6, 4.95, q - 0.01], [15.2, 4.95, q - 0.01], [14.8, 5.22, q - 0.01], [13.1, 5.3, q - 0.01], 'liso', 0x2c2428);
  cuad([13.75, 5.4, q], [14.5, 5.4, q], [14.55, 6.3, q], [13.8, 6.5, q], 'liso', 0xb58268);
  cuad([13.55, 6.25, q - 0.01], [14.1, 6.05, q - 0.01], [14.75, 7.75, q - 0.01], [13.7, 7.75, q - 0.01], 'liso', 0x3d251d);
  cuad([13.7, 7.75, q - 0.01], [14.75, 7.75, q - 0.01], [14.45, 8.05, q - 0.01], [14.0, 8.05, q - 0.01], 'liso', 0x3d251d);
  cuad([14.05, 6.4, q - 0.02], [14.75, 6.12, q - 0.02], [14.98, 7.35, q - 0.02], [14.2, 7.4, q - 0.02], 'liso', 0xd3a184);
  cuad([14.9, 6.65, q - 0.02], [15.12, 6.7, q - 0.02], [14.98, 7.05, q - 0.02], [14.9, 7.1, q - 0.02], 'liso', 0xd3a184);
  cuad([14.1, 7.35, q - 0.03], [15.0, 7.25, q - 0.03], [14.85, 7.65, q - 0.03], [14.1, 7.7, q - 0.03], 'liso', 0x4d2f22);
  pano('frente', 14.62, 14.84, 7.03, 7.08, q - 0.03, 'liso', 0x3a241d);
  pano('frente', 14.7, 14.9, 6.43, 6.49, q - 0.03, 'liso', 0xa04b44);
  for (let i = 0; i < 6; i++) pano('frente', 13.9 + i * 0.13, 13.97 + i * 0.13, 7.82, 7.91, q - 0.03, 'liso', 0xa87b63);
  for (let i = 0; i < 7; i++) pano('frente', 13.6 + i * 0.16, 13.7 + i * 0.16, 5.28, 5.38, q - 0.03, 'liso', 0x17151a);
  aviso('frente', 12.8, 13.55, 7.2, 7.42, q - 0.03, 'SISSI', {fondo: 0x243c48, tinta: 0xffffff});
  aviso('frente', 12.4, 14.0, 6.88, 7.13, q - 0.03, 'LA EMPERATRIZ', {fondo: 0x2c3338, tinta: 0xffffff});
  aviso('frente', 12.6, 13.75, 6.6, 6.85, q - 0.03, 'REBELDE', {fondo: 0x2c3338, tinta: 0xffffff});
  for (let j = 0; j < 2; j++) for (let i = 0; i < 4; i++)
    pano('frente', 12.5 + i * 0.3, 12.7 + i * 0.3, 6.12 + j * 0.2, 6.23 + j * 0.2, q - 0.01, 'liso', 0xc5cccd);
  caja(12.2, 15.5, 4.77, 4.85, Z - 0.2, Z, 'concreto', 0xc0c3c6);

  // ---------- Cinemanía sign and film ribbon ----------
  aviso('frente', 6.75, 11.85, 7.25, 8.35, Z - 0.06, 'cinemanía', {fondo: ST, tinta: 0xd9602c});
  caja(6.75, 11.85, 7.25, 8.35, Z - 0.05, Z, 'concreto', ST);
  const wave = t => 6.98 + 0.15 * Math.sin(t * Math.PI * 2 + 2.9) + 0.06 * t;
  const N = 18, rx = 6.5, rw = 5.3;
  for (let i = 0; i < N; i++) {
    const t0 = i / N, t1 = (i + 1) / N, xa = rx + rw * t0, xb = rx + rw * t1;
    const ya = wave(t0), yb = wave(t1), zf = Z - 0.09;
    cuad([xa, ya - 0.14, zf], [xb, yb - 0.14, zf], [xb, yb + 0.14, zf], [xa, ya + 0.14, zf], 'liso', 0x2d8049);
    cuad([xa, ya + 0.14, zf], [xb, yb + 0.14, zf], [xb, yb + 0.14, Z], [xa, ya + 0.14, Z], 'liso', 0xc9d2c8);
    cuad([xa, ya - 0.14, zf], [xb, yb - 0.14, zf], [xb, yb - 0.14, Z], [xa, ya - 0.14, Z], 'liso', 0x1d5933);
    const xm = (xa + xb) / 2, ym = (ya + yb) / 2;
    for (let k = -1; k <= 1; k += 2) {
      pano('frente', xm - 0.1, xm - 0.04, ym + k * 0.09 - 0.02, ym + k * 0.09 + 0.02, zf - 0.01, 'liso', 0xe8eee5);
      pano('frente', xm + 0.04, xm + 0.1, ym + k * 0.09 - 0.02, ym + k * 0.09 + 0.02, zf - 0.01, 'liso', 0xe8eee5);
    }
  }

  // ---------- Upper strip window: three bays ----------
  const bays = [[6.4, 8.15], [8.15, 9.85], [9.85, 11.8]];
  for (const b of bays) {
    ventana('frente', b[0], b[1], 4.95, 6.6, Z - 0.02, {vidrio: GL, marco: FR, grosor: 0.07, nx: 3, ny: 1});
    caja(b[0], b[1], 6.2, 6.25, Z - 0.09, Z, 'metal', FR);
    caja(b[0], b[1], 5.2, 5.24, Z - 0.09, Z, 'metal', FR);
  }
  caja(6.3, 11.9, 4.86, 4.95, Z - 0.13, Z, 'concreto', 0xbfc3c7);

  // Eave, gutter and floodlights between storeys
  caja(0.2, 19, 4.02, 4.14, Z - 0.28, Z, 'metal', 0x77756e);
  for (const x of [5.6, 12.6]) {
    caja(x, x + 0.35, 4.48, 4.68, Z - 0.3, Z - 0.08, 'metal', 0x1d1d1d);
    caja(x + 0.14, x + 0.2, 4.5, 4.56, Z - 0.1, Z, 'metal', 0x1d1d1d);
  }
  caja(17.1, 17.5, 4.5, 4.75, Z - 0.18, Z, 'metal', 0x252525);
  pano('frente', 17.15, 17.45, 4.54, 4.71, Z - 0.19, 'liso', 0xd8d8cf);

  // ---------- Sloped brick wall at the left ----------
  cuad([0, 4.9, Z], [GX0, 4.9, Z], [GX0, 7.2, Z], [0, 5.0, Z], 'ladrillo', BR);
  cuad([0, 4.9, Z + 0.25], [GX0, 4.9, Z + 0.25], [GX0, 7.2, Z + 0.25], [0, 5.0, Z + 0.25], 'ladrillo', BR);
  cuad([0, 5.0, Z], [GX0, 7.2, Z], [GX0, 7.2, Z + 0.25], [0, 5.0, Z + 0.25], 'ladrillo', BR2);
  baranda('izq', Z + 0.3, 12.9, 4.9, 0.1, {alto: 1.7, color: 0x4a3c34, cada: 0.25});
  baranda('frente', 0.1, GX0, 4.9, Z + 0.45, {alto: 2.3, color: 0x4a3c34, cada: 0.22});

  // Right terrace fence
  caja(GX1, 19, 4.88, 4.98, Z - 0.04, Z + 0.24, 'ladrillo', BR2);
  baranda('frente', GX1 + 0.12, 18.95, 4.95, Z + 0.12, {alto: 1.75, color: 0x40342e, cada: 0.2});
  baranda('der', Z + 0.12, 12.9, 4.9, 18.9, {alto: 1.75, color: 0x40342e, cada: 0.25});

  // ---------- Front terrace, x 0..11 ----------
  caja(0.05, 11, 0, 0.15, 0.05, Z, 'ladrillo', 0x8b5641);
  caja(0.05, 11, 0, 0.95, 0.05, 0.3, 'ladrillo', BR);
  caja(0.05, 0.3, 0, 0.95, 0.3, Z, 'ladrillo', BR);
  caja(10.75, 11, 0, 0.95, 0.3, Z, 'ladrillo', BR);
  caja(0.02, 11, 0.95, 1.06, 0.02, 0.36, 'metal', 0x4d463e);
  caja(0.02, 0.34, 0.95, 1.06, 0.36, Z, 'metal', 0x4d463e);
  caja(10.7, 11, 0.95, 1.06, 0.36, Z, 'metal', 0x4d463e);
  baranda('frente', 0.1, 10.92, 1.06, 0.12, {alto: 1.5, color: 0x5a5d5a, vidrio: 0x9fb3ad});
  baranda('izq', 0.12, Z, 1.06, 0.12, {alto: 1.5, color: 0x5a5d5a, vidrio: 0x9fb3ad});
  baranda('der', 0.12, Z, 1.06, 10.9, {alto: 1.5, color: 0x5a5d5a, vidrio: 0x9fb3ad});
  // Built-in planters
  for (let i = 0; i < 7; i++) {
    const x = 0.55 + i * 1.45;
    caja(x, x + 1.25, 0.15, 1.12, 0.42, 0.8, 'liso', 0xa65a3c);
    caja(x + 0.05, x + 1.2, 1.12, 1.42 + (i % 3) * 0.08, 0.46, 0.76, 'liso', 0x3d5230);
  }

  // Terrace back wall openings
  ventana('frente', 1.0, 3.6, 0.9, 2.8, Z - 0.02, {vidrio: 0x252d2e, marco: DARK, nx: 3, ny: 1});
  ventana('frente', 4.1, 6.7, 0.9, 2.8, Z - 0.02, {vidrio: 0x252d2e, marco: DARK, nx: 3, ny: 1});
  ventana('frente', 7.3, 9.5, 0.15, 2.8, Z - 0.02, {vidrio: 0x202526, marco: DARK, nx: 2, ny: 1});
  for (let i = 0; i < 16; i++) caja(7.35, 9.45, 0.3 + i * 0.155, 0.33 + i * 0.155, Z - 0.09, Z, 'metal', 0x4b4642);
  aviso('frente', 10.05, 10.45, 1.85, 2.1, Z - 0.03, '93-', {fondo: 0xe8ecee, tinta: 0x26558a});
  pano('frente', 10.1, 10.4, 2.2, 2.45, Z - 0.03, 'liso', 0xb63a35);

  // ---------- Left awning over the terrace ----------
  const AF = 0.1, AY = 2.95, AT = 4.0;
  cuad([0.3, AY, AF], [10.3, AY, AF], [10.3, AT, Z], [0.3, AT, Z], 'liso', GREEN);
  caja(0.3, 10.3, AY - 0.06, AY + 0.04, AF - 0.05, AF + 0.05, 'metal', 0xc9cbc7);
  pano('frente', 0.3, 10.3, AY - 0.42, AY - 0.05, AF - 0.02, 'liso', GREEN2);
  pano('fondo', 0.3, 10.3, AY - 0.42, AY - 0.05, AF, 'liso', GREEN2);
  for (let i = 0; i < 20; i++) pano('frente', 0.5 + i * 0.5, 0.53 + i * 0.5, AY - 0.42, AY - 0.06, AF - 0.03, 'liso', 0x103529);
  for (const x of [0.32, 3.6, 6.9, 10.2]) {
    caja(x, x + 0.06, 0.95, AY, AF, AF + 0.06, 'metal', 0x6f7370);
    cuad([x, AY - 0.05, AF], [x + 0.05, AY - 0.05, AF], [x + 0.05, AT - 0.05, Z], [x, AT - 0.05, Z], 'metal', 0xb9bcb8);
  }

  // ---------- Right awning over the entrance ----------
  const RZ = 3.65, RY = 3.55;
  cuad([10.3, RY, RZ], [18.95, RY, RZ], [18.95, 4.02, Z], [10.3, 4.02, Z], 'liso', GREEN);
  caja(10.3, 18.95, RY - 0.05, RY + 0.04, RZ - 0.04, RZ + 0.05, 'metal', 0x274f42);
  pano('frente', 10.3, 18.95, RY - 0.42, RY - 0.04, RZ - 0.02, 'liso', GREEN2);
  pano('fondo', 10.3, 18.95, RY - 0.42, RY - 0.04, RZ, 'liso', GREEN2);
  for (let i = 0; i < 17; i++) pano('frente', 10.5 + i * 0.5, 10.53 + i * 0.5, RY - 0.42, RY - 0.05, RZ - 0.03, 'liso', 0x103529);
  for (const x of [10.6, 13.0, 16.0, 18.7]) {
    cuad([x, RY - 0.03, RZ], [x + 0.06, RY - 0.03, RZ], [x + 0.06, 3.2, Z], [x, 3.2, Z], 'metal', 0xe0e0dc);
    caja(x - 0.02, x + 0.08, 3.05, 3.35, Z - 0.1, Z, 'metal', 0xe0e0dc);
  }

  // ---------- Entrance with roller grille ----------
  ventana('frente', 11.3, 14.4, 0, 2.75, Z - 0.02, {vidrio: 0x262b2d, marco: 0x393633, grosor: 0.09, nx: 4, ny: 1});
  for (let i = 0; i < 25; i++) caja(11.38, 14.32, 0.12 + i * 0.103, 0.145 + i * 0.103, Z - 0.1, Z, 'metal', 0x5e5751);
  caja(11.3, 14.4, 0, 0.12, Z - 0.12, Z, 'metal', 0x77736e);
  pano('frente', 11.65, 12.0, 1.9, 2.35, Z - 0.11, 'liso', 0xd9d3c9);
  pano('frente', 13.45, 14.15, 1.85, 2.45, Z - 0.11, 'liso', 0x8f4032);
  pano('frente', 13.6, 14.1, 0.75, 1.65, Z - 0.11, 'liso', 0x3c6273);
  // Utility box
  caja(14.65, 15.2, 1.25, 2.1, Z - 0.1, Z, 'metal', 0xb3aa98);
  pano('frente', 14.75, 14.98, 1.65, 1.95, Z - 0.11, 'liso', 0x3a3d3d);

  // ---------- Box-office window ----------
  ventana('frente', 16.05, 18.35, 1.2, 2.95, Z - 0.02, {vidrio: 0x2a3133, marco: 0x1c3a30, grosor: 0.08});
  caja(16.13, 18.27, 1.25, 2.2, Z - 0.06, Z, 'metal', 0x969a9b);
  for (let i = 0; i < 9; i++) caja(16.13, 18.27, 1.3 + i * 0.1, 1.315 + i * 0.1, Z - 0.075, Z, 'metal', 0x73797b);
  for (let i = 0; i < 7; i++) caja(16.13, 18.27, 2.25 + i * 0.095, 2.275 + i * 0.095, Z - 0.075, Z, 'metal', 0x665f58);
  caja(15.95, 18.45, 0.97, 1.2, Z - 0.2, Z, 'liso', 0x1d3b31);

  // ---------- Auditorium: parapet, roof and equipment ----------
  caja(0, 19, 7, 7.3, 13, 13.25, 'ladrillo', BR2);
  caja(0, 19, 7, 7.3, 38.05, 38.3, 'ladrillo', BR2);
  caja(0, 0.25, 7, 7.3, 13.25, 38.05, 'ladrillo', BR2);
  caja(18.75, 19, 7, 7.3, 13.25, 38.05, 'ladrillo', BR2);
  inclinado(0.25, 18.75, 7.05, 13.25, 7.75, 25.65, 'metal', 0x8b8f90);
  cuad([0.25, 7.75, 25.65], [18.75, 7.75, 25.65], [18.75, 7.05, 38.05], [0.25, 7.05, 38.05], 'metal', 0x858989);
  for (const x of [0.25, 18.75])
    cuad([x, 7, 13.25], [x, 7, 38.05], [x, 7.75, 25.65], [x, 7.75, 25.65], 'metal', 0x7d8182);
  for (let i = 0; i < 3; i++) {
    const x = 3.5 + i * 5;
    caja(x, x + 1.6, 7.2, 8.4, 24.8, 26.4, 'metal', 0xa9adad);
    pano('frente', x + 0.15, x + 1.45, 7.85, 8.3, 24.78, 'metal', 0x565b5d);
  }

  // Rear stair-tower volume behind the right terrace
  caja(16.4, 19, 4.9, 7.9, 10.6, 13, 'ladrillo', BR2);
  caja(16.3, 19, 7.9, 8.05, 10.5, 13.1, 'concreto', 0x8a857e);
  ventana('frente', 17.1, 18.1, 4.95, 7.0, 10.58, {vidrio: 0x2e3638, marco: DARK, nx: 2});

  // ---------- Side party walls and back ----------
  for (let i = 0; i < 6; i++) {
    const z = 14 + i * 4.2;
    caja(0, 0.06, 6.55, 6.7, z, z + 3.6, 'concreto', 0x99938b);
    caja(18.94, 19, 6.55, 6.7, z, z + 3.6, 'concreto', 0x99938b);
  }
  rejilla(1.5, 17.5, 4.1, 6.1, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 38.3, {vidrio: 0x3b474c, marco: 0x55575a, nx: 2});
  }, {margenX: 0.7, margenY: 0.3});
  pano('fondo', 2, 3.8, 0, 2.4, 38.32, 'metal', 0x4b4f51);
  pano('fondo', 14.8, 16.8, 0, 2.4, 38.32, 'metal', 0x4b4f51);
}
