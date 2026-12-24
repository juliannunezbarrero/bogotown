export const medidas = { ancho: 13.0, fondo: 18.3, alto: 15.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e3df, ROSA = 0xb9705a, NEGRO = 0x1d1d20, MARCO = 0xd9dcda;
  const VID = 0x4d5b66, VIDOSC = 0x20262b, SILL = 0x9c5f4e, GRIS = 0xb9b8b2;
  // horizontal face seen from below
  const bajo = (x0, x1, z0, z1, y, mat, col) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], mat, col);

  // ---------- massing ----------
  caja(0, 13, 0, 3.75, 0.5, 10.5, 'concreto', GRIS);
  caja(0, 13, 3.75, 12.1, 0.25, 10.5, 'concreto', BLANCO);
  caja(0, 5.3, 0, 12.1, 10.5, 17.9, 'concreto', BLANCO);
  caja(7.1, 13, 0, 12.1, 10.5, 17.9, 'concreto', BLANCO);

  // ---------- white front skin, leaving recessed windows ----------
  const Y0 = 3.75, Y1 = 11.0;
  [[0, 1.3], [1.9, 3.15], [6.55, 8.2], [11.25, 13]].forEach(([a, b]) =>
    caja(a, b, Y0, Y1, 0, 0.25, 'concreto', BLANCO));

  const columna = (a, b, huecos) => {
    let y = Y0;
    huecos.forEach(([h0, h1]) => {
      caja(a, b, y, h0, 0, 0.25, 'concreto', BLANCO);
      bajo(a, b, 0, 0.25, h1, 'liso', 0xc9c8c4);
      y = h1;
    });
    if (Y1 - y > 0.02) caja(a, b, y, Y1, 0, 0.25, 'concreto', BLANCO);
  };
  const izqH = [[4.3, 5.55], [6.6, 8.2], [9.35, 10.9]];
  const derH = [[4.2, 5.6], [7.0, 8.25], [9.8, 10.92]];
  columna(1.3, 1.9, izqH);
  columna(8.2, 11.25, derH);

  // narrow left windows
  izqH.forEach(([a, b], i) => {
    if (i === 0) {
      ventana('frente', 1.3, 1.9, a, b, 0.25, {vidrio: 0x777b7c, marco: MARCO, nx: 1, ny: 8, grosor: 0.05});
    } else {
      ventana('frente', 1.3, 1.52, a, b, 0.25, {vidrio: VIDOSC, marco: MARCO, nx: 1, ny: 3, grosor: 0.05});
      ventana('frente', 1.52, 1.9, a, b, 0.25, {vidrio: VID, marco: MARCO, grosor: 0.05});
      caja(1.22, 1.98, a - 0.07, a, -0.07, 0.24, 'liso', SILL);
      bajo(1.22, 1.98, -0.07, 0, a - 0.07, 'liso', SILL);
    }
  });

  // right windows
  derH.forEach(([a, b], i) => {
    if (i === 0) {
      ventana('frente', 8.2, 9.7, a, b, 0.25, {vidrio: 0x5d6058, marco: MARCO});
      ventana('frente', 9.7, 11.25, a, b, 0.25, {vidrio: 0x59645f, marco: MARCO, nx: 2});
      aviso('frente', 8.26, 9.66, a + 0.06, b - 0.05, 0.17, 'VENTA DE COMPUTADORES', {fondo: 0xe6cf6a, tinta: 0x1c1a16});
    } else {
      ventana('frente', 8.2, 8.7, a, b, 0.25, {vidrio: VIDOSC, marco: MARCO, ny: 2, grosor: 0.06});
      ventana('frente', 8.7, 10.7, a, b, 0.25, {vidrio: i === 1 ? 0x6e7468 : VID, marco: MARCO, nx: 2, grosor: 0.06});
      ventana('frente', 10.7, 11.25, a, b, 0.25, {vidrio: VID, marco: MARCO, ny: 2, grosor: 0.06});
      caja(8.1, 11.45, a - 0.08, a, -0.08, 0.24, 'liso', SILL);
      bajo(8.1, 11.45, -0.08, 0, a - 0.08, 'liso', SILL);
    }
  });

  // central bay: large windows and terracotta spandrels
  const cen = [[3.8, 5.55], [6.6, 8.25], [9.3, 10.95]];
  cen.forEach(([a, b], i) => {
    const v = [0x4a5450, 0x8f9696, 0x4c6075][i];
    const c = i === 0 ? [3.15, 3.65, 4.95, 5.95, 6.55] : [3.15, 3.7, 4.85, 5.98, 6.55];
    for (let k = 0; k < 4; k++) {
      const lado = k === 0 || k === 3;
      ventana('frente', c[k], c[k + 1], a, b, 0.25,
        {vidrio: lado ? 0x46525a : v, marco: MARCO, ny: lado && i > 0 ? 3 : 1, grosor: 0.06});
    }
  });
  caja(3.15, 6.55, 3.72, 3.8, 0, 0.25, 'liso', 0xcfcfca);
  caja(3.15, 6.55, 10.95, 11.0, 0, 0.25, 'liso', BLANCO);
  bajo(3.15, 6.55, 0, 0.25, 10.95, 'liso', 0xc9c8c4);
  [[5.55, 6.6], [8.25, 9.3]].forEach(([a, b]) => {
    caja(3.1, 6.6, a, b, -0.15, 0.25, 'liso', ROSA);
    bajo(3.1, 6.6, -0.15, 0.25, a, 'liso', 0x945848);
    caja(3.95, 4.22, a + 0.52, a + 0.6, -0.21, -0.15, 'liso', 0x6d3a30);
  });
  aviso('frente', 3.72, 4.9, 4.3, 5.48, 0.17, 'FOTO VIDEO', {fondo: 0xd9ddd6, tinta: 0x9b8f3c});

  // ---------- projecting terracotta cornice ----------
  caja(0, 13, 11.0, 12.1, -0.6, 0.25, 'liso', ROSA);
  bajo(0, 13, -0.6, 0, 11.0, 'liso', 0xcfcdc8);
  caja(0, 13, 12.1, 12.22, -0.62, 0.3, 'liso', 0xc9cac6);
  pano('frente', 7.7, 7.73, 11.02, 12.08, -0.605, 'liso', 0x8d5141);

  // ---------- glazed top floor ----------
  caja(0.1, 12.9, 12.1, 14.0, 0.1, 9.0, 'liso', 0xc3c9c9);
  const e = [0.1, 1.29, 1.65, 3.08, 3.46, 4.98, 5.37, 6.7, 6.9, 8.1, 8.5, 9.7, 10.1, 11.4, 11.75, 12.9];
  for (let k = 0; k < 15; k++) {
    if (k === 7) continue;
    const angosta = k < 7 ? k % 2 === 1 : k % 2 === 1;
    const oscura = k === 1 || k === 3 || k === 5 || k === 6;
    ventana('frente', e[k], e[k + 1], 12.24, 13.93, 0.1, {
      vidrio: oscura ? 0x526779 : (angosta ? 0x8496a0 : 0x9fb4b8),
      marco: 0xc5cbcb, grosor: 0.045, saliente: 0.05
    });
    if (angosta) pano('frente', e[k] + 0.04, e[k + 1] - 0.04, 13.55, 13.59, 0.045, 'metal', 0xc5cbcb);
  }
  caja(6.7, 6.9, 12.22, 14.0, 0.02, 0.1, 'metal', 0xd0d4d3);
  for (let k = 0; k < 3; k++) {
    const z0 = 0.2 + k * 1.4;
    ventana('izq', z0, z0 + 1.35, 12.24, 13.93, 0.1, {vidrio: 0x8fa3a9, marco: 0xc5cbcb, grosor: 0.05, saliente: 0.05});
    ventana('der', z0, z0 + 1.35, 12.24, 13.93, 12.9, {vidrio: 0x8fa3a9, marco: 0xc5cbcb, grosor: 0.05, saliente: 0.05});
  }
  for (let k = 0; k < 4; k++)
    ventana('fondo', 0.9 + k * 2.9, 3.0 + k * 2.9, 12.35, 13.75, 9.0, {vidrio: 0x5c6e78, marco: MARCO, nx: 2});
  caja(0, 13, 14.0, 14.12, -0.08, 9.15, 'metal', 0xb4b9b8);
  bajo(0, 13, -0.08, 0.1, 14.0, 'metal', 0x9da3a3);
  techo(0.15, 12.85, 0.1, 9.0, 14.13, 'liso', 0x92979a);
  // machine room
  caja(9.9, 12.0, 14.12, 14.9, 3.0, 6.0, 'concreto', 0x55565a);
  caja(9.8, 12.1, 14.9, 15.0, 2.9, 6.1, 'liso', 0x3f4044);

  // ---------- rear terrace and parapets ----------
  techo(0.15, 12.85, 9.0, 10.35, 12.12, 'concreto', 0x8f8d87);
  techo(0.15, 5.15, 10.35, 17.75, 12.12, 'concreto', 0x8f8d87);
  techo(7.25, 12.85, 10.35, 17.75, 12.12, 'concreto', 0x8f8d87);
  const pa = (a, b, c, d) => caja(a, b, 12.1, 12.95, c, d, 'concreto', 0xd4d2cc);
  pa(0, 0.15, 9.15, 17.9);
  pa(12.85, 13, 9.15, 17.9);
  pa(0.15, 5.3, 17.75, 17.9);
  pa(7.1, 12.85, 17.75, 17.9);
  pa(5.15, 5.3, 10.35, 17.75);
  pa(7.1, 7.25, 10.35, 17.75);
  pa(5.3, 7.1, 10.35, 10.5);

  // ---------- back and light-well windows ----------
  for (let f = 0; f < 4; f++) {
    const y = f === 0 ? 1.1 : 4.7 + (f - 1) * 2.75;
    ventana('fondo', 0.8, 2.4, y, y + 1.35, 17.9, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('fondo', 3.0, 4.6, y, y + 1.35, 17.9, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('fondo', 7.8, 9.6, y, y + 1.35, 17.9, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('fondo', 10.4, 12.2, y, y + 1.35, 17.9, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('fondo', 5.6, 6.8, y, y + 1.35, 10.5, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('der', 12.5, 14.0, y, y + 1.35, 5.3, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('izq', 12.5, 14.0, y, y + 1.35, 7.1, {vidrio: VID, marco: MARCO, nx: 2});
  }

  // ---------- ground floor ----------
  caja(0, 13, 2.68, 3.72, -0.05, 0.5, 'liso', NEGRO);
  bajo(0, 13, -0.05, 0.5, 2.68, 'liso', 0x141416);
  caja(0, 0.35, 0, 2.68, 0, 0.5, 'concreto', 0xd2d1cc);
  caja(12.5, 13, 0, 2.68, 0, 0.5, 'concreto', 0xcfcec9);
  caja(5.45, 5.75, 0, 2.68, 0, 0.5, 'liso', 0x242427);
  caja(6.5, 6.75, 0, 2.68, 0, 0.5, 'liso', 0x1f1f22);

  // restaurant front
  pano('frente', 0.35, 5.45, 0, 2.68, 0.49, 'liso', 0x19191b);
  caja(0.35, 3.0, 0, 0.75, 0.2, 0.5, 'liso', 0x232326);
  ventana('frente', 0.45, 1.65, 0.75, 2.5, 0.48, {vidrio: 0x24352c, marco: 0x2b2b2e});
  ventana('frente', 1.75, 2.95, 0.75, 2.5, 0.48, {vidrio: VIDOSC, marco: 0x2b2b2e});
  ventana('frente', 3.05, 4.05, 0.02, 2.5, 0.48, {vidrio: 0x171b1e, marco: 0x303034, nx: 2});
  ventana('frente', 4.15, 5.4, 0.6, 2.5, 0.48, {vidrio: 0x25372d, marco: 0x2b2b2e});

  // awning
  const ax0 = 0.05, ax1 = 5.5, zf = -1.4, yf = 2.6;
  inclinado(ax0, ax1, yf, zf, 3.68, -0.05, 'liso', 0x2b2c2f);
  cuad([ax0, yf - 0.01, zf], [ax1, yf - 0.01, zf], [ax1, 3.66, -0.05], [ax0, 3.66, -0.05], 'liso', 0x202124);
  [ax0, ax1].forEach(x =>
    cuad([x, yf - 0.18, zf], [x, yf, zf], [x, 3.68, -0.05], [x, 2.7, -0.05], 'liso', 0x242528));
  cuad([ax0, yf - 0.18, zf], [ax1, yf - 0.18, zf], [ax1, yf, zf], [ax0, yf, zf], 'liso', 0x242528);
  [ax0, 2.75, ax1 - 0.06].forEach(x => caja(x, x + 0.06, 0, yf, zf + 0.01, zf + 0.07, 'liso', 0x8a6238));
  // string of flags
  const fl = [[0x2f8f4a, 0xf0d23c], [0xc8322e, 0xffffff], [0x3a6fc0, 0xffffff], [0x1f3f94, 0xd23a34],
    [0xf1c62f, 0xc8322e], [0xffffff, 0xc8322e], [0x2f8f4a, 0xc8322e], [0xf1c62f, 0x27479c]];
  for (let i = 0; i < 20; i++) {
    const a = 0.16 + i * 0.265, c = fl[(i * 3) % 8];
    const y = 2.44 - 0.03 * (i % 3);
    pano('frente', a, a + 0.1, y - 0.2, 2.46, zf - 0.012, 'liso', c[0]);
    pano('frente', a + 0.1, a + 0.2, y - 0.2, 2.46, zf - 0.012, 'liso', c[1]);
  }

  // MAMBA sign and round lantern sign
  caja(1.1, 2.95, 3.72, 4.28, -0.14, 0, 'liso', 0x17130f);
  aviso('frente', 1.13, 2.92, 3.75, 4.25, -0.15, 'MAMBA', {fondo: 0x1b1511, tinta: 0xf0a550});
  caja(0.72, 0.78, 4.3, 4.36, -0.35, 0, 'metal', NEGRO);
  caja(0.7, 0.8, 4.1, 4.56, -0.62, -0.3, 'liso', 0x17171a);
  caja(0.69, 0.81, 4.19, 4.47, -0.69, -0.23, 'liso', 0x17171a);

  // entrance to upper floors
  ventana('frente', 5.8, 6.46, 0.02, 2.55, 0.5, {vidrio: 0x15181b, marco: 0x3a3a3d, ny: 2});
  aviso('frente', 5.8, 6.15, 2.72, 2.86, -0.06, '79 - 83', {fondo: 0x1d1d20, tinta: 0xe0e0e0});

  // phone-repair sign
  caja(6.2, 7.65, 2.76, 3.78, -0.12, -0.05, 'liso', 0xd4d8d6);
  aviso('frente', 6.22, 7.63, 3.48, 3.76, -0.13, '313 374 7348', {fondo: 0xe6e8e6, tinta: 0x23252b});
  aviso('frente', 6.22, 7.63, 3.22, 3.47, -0.13, 'VIDEOS Y AUDIOS', {fondo: 0xdfe3e0, tinta: 0xb03a35});
  aviso('frente', 6.22, 7.63, 2.78, 2.98, -0.13, '313 374 7348 / 356 3623', {fondo: 0xdfe3e0, tinta: 0x2a2c33});
  pano('frente', 6.27, 6.65, 3.0, 3.2, -0.13, 'liso', 0x4f8f8c);
  for (let i = 0; i < 6; i++) pano('frente', 6.75 + i * 0.14, 6.84 + i * 0.14, 3.02 + 0.05 * (i % 2), 3.14 + 0.05 * (i % 2), -0.13, 'liso', 0x3a3d42);

  // MIAMI SYSTEM sign
  caja(8.1, 12.25, 2.74, 3.66, -0.14, -0.05, 'liso', 0xe9ebec);
  aviso('frente', 8.25, 9.35, 2.98, 3.36, -0.15, 'MIAMI', {fondo: 0xe9ebec, tinta: 0x2536c0});
  aviso('frente', 8.65, 9.3, 2.83, 2.97, -0.15, 'TECNOBOX', {fondo: 0xe9ebec, tinta: 0x2536c0});
  aviso('frente', 9.95, 11.05, 3.12, 3.42, -0.15, 'SYSTEM', {fondo: 0xe9ebec, tinta: 0xc9302c});
  aviso('frente', 9.95, 11.1, 2.93, 3.11, -0.15, 'PORTATILES Y PC', {fondo: 0xe9ebec, tinta: 0x25262c});
  aviso('frente', 11.2, 12.18, 3.3, 3.52, -0.15, 'ALQUILER', {fondo: 0xe9ebec, tinta: 0x25262c});
  aviso('frente', 11.2, 12.18, 3.03, 3.27, -0.15, 'EQUIPOS DE COMPUTO', {fondo: 0xe9ebec, tinta: 0x25262c});
  aviso('frente', 11.2, 12.2, 2.79, 2.98, -0.15, '310 312 73 62', {fondo: 0x2b3fd0, tinta: 0xffffff});
  // star logo
  const cx = 9.64, cy = 3.2;
  for (let k = 0; k < 5; k++) {
    const t = Math.PI / 2 + k * 2 * Math.PI / 5, d = Math.PI / 5;
    const P = (r, g) => [cx + r * Math.cos(g), cy + r * Math.sin(g), -0.155];
    cuad([cx, cy, -0.155], P(0.13, t - d), P(0.33, t), P(0.13, t + d), 'liso', k === 2 || k === 3 ? 0xc9302c : 0x2742c4);
  }

  // computer shop front
  pano('frente', 6.75, 12.5, 0, 2.68, 0.49, 'liso', 0x1b1c1f);
  caja(6.75, 8.75, 0, 0.35, 0.1, 0.5, 'liso', 0x3a3b3e);
  ventana('frente', 6.8, 8.75, 0.35, 2.6, 0.4, {vidrio: 0x2a343b, marco: 0x8f9496, nx: 2, ny: 2});
  caja(6.75, 8.75, 0.3, 0.36, 0.1, 0.5, 'metal', 0x8f9496);
  caja(6.75, 6.82, 0.35, 2.68, 0.33, 0.5, 'metal', 0x8f9496);
  caja(8.7, 8.77, 0.35, 2.68, 0.33, 0.5, 'metal', 0x8f9496);
  aviso('frente', 7.0, 8.65, 0.9, 1.3, 0.32, 'SYSTEM', {fondo: 0xd5d8da, tinta: 0x2a3ca8});
  aviso('frente', 7.0, 8.65, 0.42, 0.9, 0.32, 'PORTATILES $350.000', {fondo: 0xd5d8da, tinta: 0xb8322e});
  aviso('frente', 7.15, 7.65, 2.4, 2.58, 0.32, 'MONITO', {fondo: 0x2440c8, tinta: 0xffffff});
  aviso('frente', 7.65, 8.15, 2.4, 2.58, 0.32, 'RES', {fondo: 0xd0342f, tinta: 0xffffff});
  ventana('frente', 8.85, 10.1, 0.02, 2.6, 0.49, {vidrio: 0x17191c, marco: 0x55585b, grosor: 0.05});
  // glazed product display
  caja(10.2, 12.45, 0, 0.4, 0.05, 0.5, 'metal', 0x7f8587);
  caja(10.2, 12.45, 0.4, 2.62, 0.12, 0.5, 'liso', 0x55605f);
  ventana('frente', 10.2, 12.45, 0.4, 2.6, 0.12, {vidrio: 0x7d9490, marco: 0xa9afb0, nx: 3, ny: 5, grosor: 0.05});
  ventana('izq', 0.14, 0.48, 0.4, 2.6, 10.2, {vidrio: 0x6f8682, marco: 0xa9afb0, grosor: 0.04});
}
