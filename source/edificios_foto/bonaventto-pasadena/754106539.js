export const medidas = { ancho: 9.0, fondo: 24.6, alto: 7.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const M = 0xbdb27c, M2 = 0xb0a570, COP = 0x7a5540, BL = 0xf0f0ec, OSC = 0x2b2c2a;
  const VID = 0x9a9da2, ROOF = 0x8d877c;
  const T = 5.95; // top of walls, coping above

  // ---------- main massing ----------
  caja(0.1, 4.4, 0, 2.85, 6.0, 15.8, 'concreto', M2);       // ground floor, left
  caja(4.4, 9.0, 0, 2.95, 2.2, 15.8, 'concreto', M2);       // ground floor, right
  caja(0.1, 1.9, 2.85, T, 5.1, 15.8, 'concreto', M);        // upper left bay
  caja(1.9, 4.4, 2.85, T, 2.8, 15.8, 'concreto', M);        // upper middle bay
  caja(4.4, 9.0, 2.95, T + 0.1, 1.0, 15.8, 'concreto', M);  // upper right bay (cantilevered)
  caja(0.2, 4.0, 0, 3.0, 15.8, 24.6, 'concreto', M2);       // rear wing

  // roofs
  techo(0.12, 1.9, 5.12, 15.78, T + 0.01, 'liso', ROOF);
  techo(1.9, 4.4, 2.82, 15.78, T + 0.01, 'liso', ROOF);
  techo(4.42, 8.98, 1.02, 15.78, T + 0.11, 'liso', ROOF);
  techo(0.22, 3.98, 15.82, 24.58, 3.01, 'liso', ROOF);

  // copings
  const cop = (x0, x1, z0, z1, y) => caja(x0, x1, y, y + 0.09, z0, z1, 'liso', COP);
  cop(0.1, 1.9, 5.04, 5.26, T);
  cop(0.1, 0.28, 5.26, 15.8, T);
  cop(1.86, 2.04, 2.96, 5.1, T);
  cop(1.86, 4.4, 2.74, 2.96, T);
  cop(0.28, 4.4, 15.6, 15.8, T);
  cop(4.35, 9.0, 0.94, 1.16, T + 0.1);
  cop(4.35, 4.55, 1.16, 15.6, T + 0.1);
  cop(8.82, 9.0, 1.16, 15.6, T + 0.1);
  cop(4.35, 9.0, 15.6, 15.8, T + 0.1);
  cop(0.2, 4.0, 24.4, 24.6, 3.0);
  cop(0.2, 0.38, 15.8, 24.4, 3.0);
  cop(3.82, 4.0, 15.8, 24.4, 3.0);

  // ---------- garage front, stepping with the lot outline ----------
  caja(0.1, 0.38, 0, 2.9, 4.8, 5.15, 'concreto', M);
  caja(0.1, 0.25, 0, 2.85, 5.15, 6.0, 'concreto', M2);
  caja(0.38, 1.9, 2.3, 2.9, 4.8, 5.15, 'concreto', M);
  caja(1.9, 2.05, 0, 2.9, 2.5, 6.0, 'concreto', M);
  caja(2.05, 4.1, 2.3, 2.9, 2.5, 2.85, 'concreto', M);
  caja(4.1, 4.4, 0, 2.9, 2.5, 2.85, 'concreto', M);
  caja(4.25, 4.4, 0, 2.85, 2.85, 6.0, 'concreto', M2);
  caja(0.1, 1.9, 2.9, 2.99, 4.74, 5.15, 'liso', COP);
  caja(1.84, 4.4, 2.9, 2.99, 2.44, 2.85, 'liso', COP);
  caja(1.84, 1.95, 2.9, 2.99, 2.85, 5.1, 'liso', COP);
  // dark interior of the garage
  pano('frente', 0.25, 1.9, 0, 2.3, 5.98, 'liso', OSC);
  pano('frente', 2.05, 4.25, 0, 2.3, 5.98, 'liso', OSC);

  // white picket gates with clipped tops
  const reja = (a0, a1, z, h, n) => {
    const p = (a1 - a0) / n, w = p * 0.76;
    for (let i = 0; i < n; i++) {
      const x = a0 + p * i + (p - w) / 2;
      caja(x, x + w, 0.06, h - 0.07, z, z + 0.04, 'liso', BL);
      cuad([x, h - 0.07, z], [x + w, h - 0.07, z], [x + w * 0.75, h, z], [x + w * 0.25, h, z], 'liso', BL);
    }
    caja(a0, a1, 0.35, 0.42, z + 0.04, z + 0.09, 'metal', BL);
    caja(a0, a1, 1.15, 1.22, z + 0.04, z + 0.09, 'metal', BL);
    caja(a0, a1, h - 0.3, h - 0.23, z + 0.04, z + 0.09, 'metal', BL);
  };
  reja(0.38, 1.9, 4.95, 2.2, 5);
  reja(2.05, 4.02, 2.65, 2.2, 7);
  caja(4.03, 4.1, 0, 2.3, 2.64, 2.72, 'metal', BL);

  // ---------- right street wall at z = 0 ----------
  caja(4.4, 4.62, 0, 2.9, 0, 0.22, 'concreto', M);
  caja(4.62, 5.85, 2.28, 2.9, 0, 0.22, 'concreto', M);
  caja(5.85, 6.12, 0, 2.9, 0, 0.22, 'concreto', M);
  caja(6.12, 7.15, 0, 2.5, 0, 0.22, 'concreto', M);
  caja(7.15, 8.8, 0, 0.28, 0, 0.22, 'concreto', M);
  caja(7.15, 8.8, 2.12, 2.5, 0, 0.22, 'concreto', M);
  caja(8.8, 9.0, 0, 2.5, 0, 0.22, 'concreto', M);
  caja(4.4, 4.55, 0, 2.9, 0.22, 2.5, 'concreto', M);
  caja(8.85, 9.0, 0, 2.5, 0.22, 2.2, 'concreto', M);
  caja(4.36, 6.16, 2.9, 2.99, -0.07, 0.28, 'liso', COP);
  caja(4.36, 4.58, 2.9, 2.95, 0.28, 2.5, 'liso', COP);
  caja(6.12, 9.0, 2.5, 2.58, -0.07, 0.28, 'liso', COP);
  // pedestrian gate, number plate
  reja(4.65, 5.82, 0.08, 2.02, 5);
  aviso('frente', 5.02, 5.42, 2.52, 2.67, -0.02, '104 - 19', {fondo: 0x3f7565, tinta: 0xffffff});
  caja(5.0, 5.44, 2.5, 2.69, -0.015, 0.0, 'metal', 0xd8dcd4);

  // ornamental grille with looped ends
  pano('frente', 7.15, 8.8, 0.28, 2.12, 0.2, 'liso', OSC);
  const n = 8, g0 = 7.18, gp = (8.77 - 7.18) / n;
  for (let i = 0; i < n; i++) {
    const a = g0 + gp * i + 0.015, b = g0 + gp * (i + 1) - 0.015, z = 0.03, t = 0.025;
    caja(a, a + t, 0.4, 2.0, z, z + 0.03, 'metal', BL);
    caja(b - t, b, 0.4, 2.0, z, z + 0.03, 'metal', BL);
    const c = (a + b) / 2, r = (b - a) / 2, q = r - t;
    for (let s = 0; s < 6; s++) {
      const u = Math.PI * s / 6, v = Math.PI * (s + 1) / 6;
      const cu = Math.cos(u), su = Math.sin(u), cv = Math.cos(v), sv = Math.sin(v);
      cuad([c + r * cu, 2.0 + r * su, z], [c + r * cv, 2.0 + r * sv, z],
           [c + q * cv, 2.0 + q * sv, z], [c + q * cu, 2.0 + q * su, z], 'metal', BL);
      cuad([c + r * cu, 0.4 - r * su, z], [c + r * cv, 0.4 - r * sv, z],
           [c + q * cv, 0.4 - q * sv, z], [c + q * cu, 0.4 - q * su, z], 'metal', BL);
    }
    const y = i % 2 ? 1.05 : 1.35;
    caja(b - 0.03, b + 0.05, y, y + 0.09, z - 0.005, z + 0.035, 'metal', BL);
    caja(b - 0.03, b + 0.05, y + 0.45, y + 0.54, z - 0.005, z + 0.035, 'metal', BL);
  }
  caja(7.15, 8.8, 0.7, 0.73, 0.03, 0.06, 'metal', BL);
  caja(7.15, 8.8, 1.7, 1.73, 0.03, 0.06, 'metal', BL);
  // mailbox
  caja(7.2, 7.58, 0.85, 1.38, -0.12, 0.05, 'metal', 0xe4e5e0);
  caja(7.17, 7.61, 1.38, 1.43, -0.16, 0.05, 'metal', BL);
  pano('frente', 7.27, 7.51, 1.26, 1.3, -0.125, 'liso', OSC);

  // ground floor openings behind the street wall
  caja(4.8, 5.7, 0, 2.15, 2.15, 2.2, 'liso', 0xe6e4da);
  ventana('frente', 6.5, 8.5, 0.9, 2.2, 2.2, {vidrio: VID, marco: BL, nx: 3});

  // ---------- upper windows ----------
  const w = {vidrio: VID, marco: BL, grosor: 0.06};
  // left bay: narrow - wide - narrow
  ventana('frente', 0.2, 0.62, 3.72, 5.02, 5.1, w);
  ventana('frente', 0.62, 1.32, 3.72, 5.02, 5.1, w);
  ventana('frente', 1.32, 1.84, 3.72, 5.02, 5.1, w);
  caja(0.12, 1.9, 3.61, 3.72, 4.97, 5.12, 'liso', BL);
  // middle bay: wide - narrow
  ventana('frente', 2.0, 3.12, 3.72, 5.05, 2.8, w);
  ventana('frente', 3.12, 3.65, 3.72, 5.05, 2.8, w);
  caja(1.9, 3.75, 3.61, 3.72, 2.66, 2.82, 'liso', BL);
  // right bay: corner window
  ventana('frente', 4.42, 5.95, 3.75, 5.15, 1.0, w);
  ventana('frente', 5.95, 6.7, 3.75, 5.15, 1.0, w);
  ventana('izq', 1.02, 1.75, 3.75, 5.15, 4.4, w);
  ventana('izq', 1.75, 2.3, 3.75, 5.15, 4.4, w);
  caja(4.27, 6.82, 3.64, 3.75, 0.86, 1.02, 'liso', BL);
  caja(4.27, 4.42, 3.64, 3.75, 1.02, 2.4, 'liso', BL);
  // little spouts on the blank wall
  caja(5.75, 5.82, 5.42, 5.6, 0.88, 1.0, 'concreto', 0x8f8558);
  caja(7.75, 7.82, 5.42, 5.6, 0.88, 1.0, 'concreto', 0x8f8558);
  // cable drop next to the right bay
  caja(4.2, 4.23, 3.0, 5.5, 2.77, 2.8, 'liso', 0x4a4638);
  caja(4.12, 4.28, 5.42, 5.52, 2.72, 2.8, 'liso', 0x4a4638);

  // ---------- back ----------
  ventana('fondo', 4.8, 6.4, 3.8, 5.1, 15.8, {vidrio: VID, marco: BL, nx: 2});
  ventana('fondo', 7.0, 8.6, 3.8, 5.1, 15.8, {vidrio: VID, marco: BL, nx: 2});
  ventana('fondo', 1.2, 3.0, 3.8, 5.1, 15.8, {vidrio: VID, marco: BL, nx: 2});
  ventana('fondo', 4.8, 6.6, 0.1, 2.2, 15.8, {vidrio: VID, marco: BL, nx: 2});
  ventana('fondo', 7.2, 8.6, 0.9, 2.2, 15.8, {vidrio: VID, marco: BL, nx: 2});
  ventana('fondo', 1.2, 3.0, 0.9, 2.2, 24.6, {vidrio: VID, marco: BL, nx: 2});
  ventana('der', 17.2, 18.8, 0.9, 2.2, 4.0, {vidrio: VID, marco: BL, nx: 2});
  ventana('der', 20.8, 22.4, 0.9, 2.2, 4.0, {vidrio: VID, marco: BL, nx: 2});

  // ---------- roof items ----------
  // satellite dish
  caja(1.55, 1.61, T, 6.42, 5.42, 5.48, 'metal', 0x55585a);
  const dx = 1.58, dy = 6.42, dz = 5.4, R = 0.36;
  for (let i = 0; i < 12; i++) {
    const a = Math.PI * 2 * i / 12, b = Math.PI * 2 * (i + 1) / 12;
    const m = (a + b) / 2;
    cuad([dx, dy, dz + 0.04],
         [dx + R * Math.cos(a), dy + R * Math.sin(a), dz - 0.06],
         [dx + R * Math.cos(m), dy + R * Math.sin(m), dz - 0.06],
         [dx + R * Math.cos(b), dy + R * Math.sin(b), dz - 0.06], 'metal', 0x4c5054);
  }
  // TV antenna
  caja(3.9, 3.93, T, 7.1, 4.5, 4.53, 'metal', 0x77797a);
  caja(3.55, 4.28, 6.92, 6.95, 4.5, 4.53, 'metal', 0x77797a);
  for (let i = 0; i < 5; i++) {
    const x = 3.57 + i * 0.165;
    caja(x, x + 0.02, 6.925, 6.945, 4.27, 4.76, 'metal', 0x77797a);
  }
  // roof access / tank base
  caja(2.6, 4.2, T, 6.5, 8.5, 10.0, 'concreto', 0xd9d6cb);
}
