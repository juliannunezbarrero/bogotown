export const medidas = { ancho: 9.9, fondo: 45.1, alto: 15 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa9634b, BR2 = 0x96543f, BR3 = 0x7f4636, CON = 0x9a9180, CON2 = 0x857d6e;
  const MAR = 0x4a4640, NEG = 0x1b1c1e, VID = 0x8fa0a8, VCL = 0xb9c2c2, ROOF = 0x77706a;
  const L = 2.88, R = 9.72, ZF = 4.0, ZB = 44.95, H = 10.4;

  // ---------- MAIN MASSING ----------
  caja(4.1, 9.2, 0, 10.1, 4.8, ZB, 'ladrillo', BR);
  caja(3.4, 4.1, 0, 9.0, 5.2, ZB, 'ladrillo', BR);
  techo(4.1, 9.2, 4.8, ZB, 10.12, 'concreto', ROOF);

  // front wall, with the garage opening at the right
  caja(4.5, R, 1.25, H, ZF, 4.8, 'ladrillo', BR);
  caja(4.5, 7.45, 0, 1.25, ZF, 4.8, 'ladrillo', BR);
  caja(9.15, R, 0, 1.25, ZF, 4.8, 'ladrillo', BR);
  pano('frente', 7.45, 9.15, 0, 1.25, 4.78, 'liso', NEG);
  cuad([7.45, 1.25, ZF], [9.15, 1.25, ZF], [9.15, 1.25, 4.8], [7.45, 1.25, 4.8], 'liso', BR3);
  for (let i = 0; i <= 12; i++) {
    const x = 7.48 + i * 0.135;
    caja(x, x + 0.03, 0, 1.25, 4.25, 4.28, 'metal', NEG);
  }
  caja(7.45, 9.15, 0.6, 0.65, 4.24, 4.29, 'metal', NEG);
  caja(7.35, 9.25, 1.25, 1.43, 3.96, ZF, 'ladrillo', BR2);
  caja(7.0, R, H - 0.14, H + 0.02, 3.96, 4.8, 'ladrillo', BR2);

  // left part of the front, with its chamfered shoulder
  caja(L, 4.5, 0, 9.0, ZF, 5.2, 'ladrillo', BR);
  for (const z of [ZF, 5.2]) {
    cuad([L, 9.0, z], [4.5, 9.0, z], [4.5, H, z], [4.1, H, z], 'ladrillo', BR);
  }
  cuad([L, 9.0, ZF], [L, 9.0, 5.2], [4.1, H, 5.2], [4.1, H, ZF], 'ladrillo', BR2);
  techo(4.1, 4.5, ZF, 5.2, H, 'ladrillo', BR2);

  // ---------- TOWER ----------
  const T0 = 4.5, T1 = 7.0, A0 = 4.85, A1 = 6.65, TF = 3.06, TG = 3.55, TT = 12.8;
  caja(T0, T1, 3.4, TT, TG, 7.5, 'ladrillo', BR);
  caja(T0, A0, 3.4, TT, TF, TG, 'ladrillo', BR);
  caja(A1, T1, 3.4, TT, TF, TG, 'ladrillo', BR);
  cuad([T0, 3.4, TF], [T1, 3.4, TF], [T1, 3.4, ZF], [T0, 3.4, ZF], 'concreto', CON2);
  const cx = (A0 + A1) / 2, r = (A1 - A0) / 2, sy = 10.4, N = 16;
  for (let i = 0; i < N; i++) {
    const a = Math.PI * i / N, b = Math.PI * (i + 1) / N;
    const xa = cx - r * Math.cos(a), xb = cx - r * Math.cos(b);
    const ya = sy + r * Math.sin(a), yb = sy + r * Math.sin(b);
    cuad([xa, ya, TF], [xb, yb, TF], [xb, TT, TF], [xa, TT, TF], 'ladrillo', BR);
    cuad([xa, ya, TF], [xb, yb, TF], [xb, yb, TG], [xa, ya, TG], 'ladrillo', BR3);
    const q = r + 0.2;
    cuad([xa, ya, TF - 0.02], [xb, yb, TF - 0.02],
      [cx - q * Math.cos(b), sy + q * Math.sin(b), TF - 0.02],
      [cx - q * Math.cos(a), sy + q * Math.sin(a), TF - 0.02], 'ladrillo', BR2);
  }
  caja(T0, T1, TT - 0.14, TT + 0.02, TF - 0.02, 7.5, 'ladrillo', BR2);
  techo(T0 + 0.2, T1 - 0.2, TF + 0.2, 7.3, TT + 0.03, 'concreto', ROOF);
  caja(5.9, 6.6, TT, TT + 0.35, 6.2, 6.9, 'liso', 0x25282a);

  // concrete spandrels
  caja(A0, A1, 3.4, 4.3, 3.25, TG, 'concreto', CON);
  caja(A0, A1, 6.2, 7.0, 3.25, TG, 'concreto', CON);
  caja(A0, A1, 8.9, 9.65, 3.25, TG, 'concreto', CON);
  // tower windows: tall panes over a low strip
  for (const y of [4.3, 7.0]) {
    ventana('frente', A0, A1, y, y + 0.55, TG - 0.02, {vidrio: VCL, marco: MAR, grosor: 0.05, nx: 2, ny: 1});
    ventana('frente', A0, A1, y + 0.55, y + 1.9, TG - 0.02, {vidrio: VCL, marco: MAR, grosor: 0.05, nx: 3, ny: 1});
  }
  // arched window
  pano('frente', A0, A1, 9.65, 11.32, TG - 0.03, 'vidrio', 0x7f94a6);
  for (const x of [5.42, 6.05]) caja(x, x + 0.05, 9.65, 11.2, TG - 0.09, TG, 'metal', MAR);
  caja(A0, A1, 9.65, 9.71, TG - 0.09, TG, 'metal', MAR);
  caja(A0, A1, 10.0, 10.05, TG - 0.09, TG, 'metal', MAR);
  caja(5.46, 6.06, 9.15, 10.65, 3.1, TG, 'ladrillo', BR);

  // stepped brick corbels under the tower piers
  const S = 16;
  for (let i = 0; i < S; i++) {
    const y1 = 3.4 - i * 0.14;
    const z = TF + (i / S) * 0.86 + (i % 2 ? 0.05 : 0);
    const c = i % 2 ? BR3 : BR;
    caja(T0, A0, y1 - 0.14, y1, z, ZF, 'ladrillo', c);
    caja(A1, T1, y1 - 0.14, y1, z, ZF, 'ladrillo', c);
  }
  // low window beneath the tower
  ventana('frente', A0 + 0.05, A1 - 0.05, 1.95, 3.38, ZF, {vidrio: 0x6f7a7c, marco: MAR, grosor: 0.05, nx: 3, ny: 1});
  for (let i = 0; i < 12; i++) {
    const x = A0 + 0.12 + i * 0.14;
    caja(x, x + 0.02, 2.0, 3.0, 3.92, 3.94, 'metal', 0xb8b8ae);
  }
  for (const y of [2.0, 2.35, 2.7, 3.0]) caja(A0 + 0.05, A1 - 0.05, y, y + 0.02, 3.92, ZF, 'metal', 0xb8b8ae);
  caja(A0 + 0.05, A1 - 0.05, 1.83, 1.95, 3.93, ZF, 'ladrillo', BR2);
  caja(4.95, 5.7, 2.65, 3.15, 3.88, ZF, 'liso', 0x35549a);
  aviso('frente', 4.95, 5.7, 2.65, 3.15, 3.87, 'SE ARRIENDA', {fondo: 0x35549a, tinta: 0xf0e8e0});
  caja(5.75, 6.15, 0.95, 1.2, 3.96, ZF, 'liso', 0xcfc39a);

  // planter along the facade
  caja(4.0, 7.3, 0, 0.42, 3.35, ZF, 'ladrillo', BR2);
  techo(4.1, 7.2, 3.43, 3.98, 0.43, 'liso', 0x6d7a35);

  // ---------- RIGHT FRONT WINDOW, double brick surround ----------
  const W0 = 8.2, W1 = 9.02;
  const marcoLad = (o, y0, y1, w, z, c) => {
    caja(W0 - o, W0 - o + w, y0, y1, z, ZF, 'ladrillo', c);
    caja(W1 + o - w, W1 + o, y0, y1, z, ZF, 'ladrillo', c);
    caja(W0 - o, W1 + o, y1 - w, y1, z, ZF, 'ladrillo', c);
  };
  marcoLad(0.24, 4.85, 9.0, 0.13, 3.94, BR2);
  marcoLad(0.11, 4.95, 8.87, 0.11, 3.87, BR);
  caja(W0 - 0.3, W1 + 0.3, 4.75, 4.87, 3.86, ZF, 'ladrillo', BR3);
  caja(W0 - 0.2, W1 + 0.2, 4.87, 5.0, 3.82, ZF, 'ladrillo', BR2);
  ventana('frente', W0, W1, 5.0, 6.3, ZF, {vidrio: VCL, marco: MAR, grosor: 0.05});
  caja(W0, W1, 6.3, 7.5, 3.95, ZF, 'concreto', CON);
  ventana('frente', W0, W1, 7.5, 8.76, ZF, {vidrio: 0xb4c4d0, marco: MAR, grosor: 0.05});
  caja(9.35, 9.55, 3.75, 3.9, 3.8, ZF, 'metal', NEG);

  // ---------- RIGHT SIDE ----------
  const XI = 9.2, filas = [[2.4, 3.7], [5.1, 6.5], [7.8, 9.1]];
  caja(XI, R, 0, 1.9, 4.8, ZB, 'ladrillo', BR);
  caja(XI, R, 9.3, H, 4.8, ZB, 'ladrillo', BR);
  caja(R - 0.02, R + 0.03, H - 0.14, H + 0.02, 4.0, ZB, 'ladrillo', BR2);
  const bays = [];
  for (let m = 0; m < 2; m++) {
    const z = 4 + m * 20.4;
    bays.push([z + 4.4, z + 9.2], [z + 11.8, z + 16.6]);
    for (const c of [z + 2.5, z + 17.2]) {
      filas.forEach((f, j) => {
        ventana('der', c, c + 1.25, f[0], f[1], R, {vidrio: VID, marco: MAR, grosor: 0.05, nx: 2});
        if (j > 0) caja(R, R + 0.03, f[0] - 0.12, f[0], c - 0.05, c + 1.3, 'ladrillo', BR2);
      });
    }
  }
  let prev = 4.8;
  for (const [b0, b1] of bays) {
    caja(XI, R, 1.9, 9.3, prev, b0, 'ladrillo', BR);
    prev = b1;
    pano('der', b0, b1, 1.9, 9.3, XI + 0.01, 'concreto', CON);
    cuad([XI, 9.3, b0], [R, 9.3, b0], [R, 9.3, b1], [XI, 9.3, b1], 'concreto', CON2);
    filas.forEach((f, j) => {
      ventana('der', b0 + 0.25, b0 + 1.7, f[0], f[1], XI + 0.02, {vidrio: VID, marco: MAR, grosor: 0.05, nx: 2});
      ventana('der', b1 - 1.7, b1 - 0.25, f[0], f[1], XI + 0.02, {vidrio: VID, marco: MAR, grosor: 0.05, nx: 2});
      if (j > 0) caja(XI, XI + 0.1, f[0] - 0.95, f[0] - 0.75, b0, b1, 'concreto', CON2);
      if (j === 0) {
        for (const s of [b0 + 0.25, b1 - 1.7]) {
          for (let i = 0; i < 9; i++) {
            const z = s + 0.08 + i * 0.16;
            caja(XI + 0.1, XI + 0.12, f[0], f[1], z, z + 0.02, 'metal', 0xc0c0b8);
          }
          for (const y of [f[0], f[1] - 0.03]) caja(XI, XI + 0.12, y, y + 0.03, s, s + 1.45, 'metal', 0xc0c0b8);
        }
      }
    });
  }
  caja(XI, R, 1.9, 9.3, prev, ZB, 'ladrillo', BR);

  // ---------- LEFT SIDE: glazed bays, sloped glass, chimneys ----------
  const k = (10.3 - 9.0) / (4.1 - L);
  const bahia = (z0, z1) => {
    caja(L, 3.4, 3.3, 9.0, z0, z1, 'concreto', CON);
    cuad([L, 3.3, z0], [3.4, 3.3, z0], [3.4, 3.3, z1], [L, 3.3, z1], 'concreto', CON2);
    for (const y of [4.2, 7.0]) {
      ventana('izq', z0 + 0.06, z1 - 0.06, y, y + 1.95, L, {vidrio: VCL, marco: 0x6d6a64, grosor: 0.06, nx: 4, ny: 1});
      ventana('frente', L + 0.04, 3.38, y, y + 1.95, z0, {vidrio: VCL, marco: 0x6d6a64, grosor: 0.04, saliente: 0.03});
    }
    ventana('izq', z0 + 0.3, z1 - 0.3, 1.4, 3.1, 3.4, {vidrio: 0x65727a, marco: MAR, nx: 3});
    cuad([L, 9.0, z0], [L, 9.0, z1], [4.1, 10.3, z1], [4.1, 10.3, z0], 'vidrio', 0x9fb0b6);
    for (const z of [z0, z1]) {
      cuad([L, 9.0, z], [4.1, 9.0, z], [4.1, 10.3, z], [3.6, 9.0 + (3.6 - L) * k, z], 'vidrio', 0x9fb0b6);
    }
    for (let i = 0; i <= 4; i++) {
      const z = z0 + (z1 - z0 - 0.06) * i / 4;
      cuad([L, 9.03, z], [L, 9.03, z + 0.06], [4.1, 10.33, z + 0.06], [4.1, 10.33, z], 'metal', 0x6d6a64);
    }
  };
  for (let m = 0; m < 3; m++) {
    const z = 5.2 + m * 13.2;
    bahia(z + 0.1, z + 3.7);
    // pier chimney rising from the ground
    caja(L - 0.05, 4.1, 0, 13.9, z + 4.0, z + 5.6, 'ladrillo', BR);
    caja(L - 0.07, 4.12, 13.78, 13.92, z + 3.98, z + 5.62, 'ladrillo', BR2);
    // taller chimney standing on the roof
    caja(4.9, 6.5, 10.1, 14.98, z + 3.2, z + 4.7, 'ladrillo', BR);
    caja(4.88, 6.52, 14.85, 15, z + 3.18, z + 4.72, 'ladrillo', BR2);
    pano('frente', 5.2, 5.7, 10.6, 11.0, z + 3.17, 'liso', NEG);
    // roof access volume between both
    caja(4.1, 6.4, 10.1, 11.5, z + 4.7, z + 7.4, 'ladrillo', BR2);
    techo(4.1, 6.4, z + 4.7, z + 7.4, 11.51, 'concreto', ROOF);
    ventana('izq', z + 5.8, z + 7.2, 10.35, 11.3, 4.1, {vidrio: VID, marco: MAR, nx: 2});
    bahia(z + 6.2, z + 9.7);
    // set-back stretch of brick with plain windows
    for (const y of [1.6, 4.4, 7.1]) {
      ventana('izq', z + 10.3, z + 12.5, y, y + 1.5, 3.4, {vidrio: VID, marco: MAR, nx: 3});
      caja(3.32, 3.4, y - 0.14, y, z + 10.2, z + 12.6, 'concreto', CON);
    }
    baranda('izq', z + 9.8, z + 13.0, 9.0, 3.45, {alto: 0.9, color: MAR, cada: 0.25});
  }

  // terrace room and awning behind the tower
  caja(4.5, 6.2, 10.1, 11.9, 7.5, 8.35, 'concreto', CON);
  techo(4.5, 6.2, 7.5, 8.35, 11.91, 'concreto', ROOF);
  ventana('izq', 7.55, 8.3, 10.4, 11.6, 4.5, {vidrio: VID, marco: MAR});
  cuad([3.75, 11.1, 7.4], [3.75, 11.1, 8.35], [4.5, 11.7, 8.35], [4.5, 11.7, 7.4], 'liso', 0x8c7b5c);

  // ---------- BACK ----------
  for (const f of filas) {
    for (const x of [4.4, 6.3, 8.1]) {
      ventana('fondo', x, x + 1.2, f[0], f[1], ZB, {vidrio: VID, marco: MAR, nx: 2});
    }
  }
  caja(4.1, R, 10.1, H, ZB - 0.2, ZB, 'ladrillo', BR2);

  // ---------- ENTRANCE PAVILION ----------
  const G0 = 0.05, G1 = 3.95, GZ = 0.06, GH = 3.3;
  caja(0.35, 3.65, 0, 2.5, 0.4, 3.0, 'liso', 0x34302d);
  caja(G0, G1, 2.5, GH, GZ, 3.0, 'ladrillo', BR);
  caja(G0 - 0.02, G1 + 0.02, GH - 0.14, GH + 0.02, GZ - 0.02, 3.0, 'ladrillo', BR2);
  techo(0.25, 3.75, 0.3, 2.9, GH + 0.03, 'concreto', ROOF);
  cuad([G0, 2.5, GZ], [G1, 2.5, GZ], [G1, 2.5, 3], [G0, 2.5, 3], 'concreto', CON2);
  caja(L, G1, 0, GH, 3.0, ZF, 'ladrillo', BR);
  for (const x of [G0, G1 - 0.5]) {
    caja(x, x + 0.5, 0, 2.5, GZ, 0.56, 'ladrillo', BR);
    caja(x, x + 0.5, 0, 2.5, 2.6, 3.0, 'ladrillo', BR);
  }
  // front: glazed side panels, double door in the middle
  caja(0.55, 1.4, 0, 0.4, 0.15, 0.4, 'ladrillo', BR2);
  caja(2.6, 3.45, 0, 0.4, 0.15, 0.4, 'ladrillo', BR2);
  ventana('frente', 0.55, 1.4, 0.4, 2.5, 0.4, {vidrio: 0x59666b, marco: NEG, nx: 2, ny: 1});
  ventana('frente', 2.6, 3.45, 0.4, 2.5, 0.4, {vidrio: 0x59666b, marco: NEG, nx: 2, ny: 1});
  ventana('frente', 1.4, 2.6, 0.02, 2.5, 0.4, {vidrio: 0x3b4549, marco: NEG, grosor: 0.09, saliente: 0.1, nx: 2, ny: 1});
  for (let i = 0; i < 20; i++) {
    const x = 0.6 + i * 0.147;
    const y0 = x > 1.38 && x < 2.6 ? 0.05 : 0.4;
    caja(x, x + 0.025, y0, 2.5, 0.24, 0.265, 'metal', NEG);
  }
  for (const y of [0.75, 1.5, 2.2]) caja(0.55, 3.45, y, y + 0.035, 0.235, 0.27, 'metal', NEG);
  caja(1.93, 2.07, 1.0, 1.25, 0.2, 0.4, 'metal', 0xb8a878);
  // sides: barred windows over a low brick wall
  caja(0.12, 0.35, 0, 0.8, 0.56, 2.6, 'ladrillo', BR);
  caja(3.65, 3.88, 0, 0.8, 0.56, 2.6, 'ladrillo', BR);
  ventana('izq', 0.56, 2.6, 0.8, 2.5, 0.35, {vidrio: 0x59666b, marco: NEG, nx: 3});
  ventana('der', 0.56, 2.6, 0.8, 2.5, 3.65, {vidrio: 0x59666b, marco: NEG, nx: 3});
  for (const x of [0.19, 3.785]) {
    for (let i = 0; i < 14; i++) {
      const z = 0.62 + i * 0.147;
      caja(x, x + 0.025, 0.8, 2.5, z, z + 0.025, 'metal', NEG);
    }
    for (const y of [1.15, 2.15]) caja(x - 0.005, x + 0.03, y, y + 0.035, 0.56, 2.6, 'metal', NEG);
  }
  aviso('frente', 1.6, 2.4, 2.96, 3.12, GZ - 0.015, 'EDIFICIO', {fondo: BR, tinta: 0x2c211d});
  aviso('frente', 0.8, 3.2, 2.65, 2.93, GZ - 0.015, 'TREBOL DORADO', {fondo: BR, tinta: 0x2c211d});
  caja(0.12, 0.5, 2.85, 3.08, 0.03, GZ, 'liso', 0x2f7a5c);
}
