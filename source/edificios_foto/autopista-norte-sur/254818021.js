export const medidas = { ancho: 8.9, fondo: 19.7, alto: 14 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xeeeeea, SOMBRA = 0xd9dad7, MARCO = 0xe4e7e7, GRIS = 0x9a9e9f;
  const AZUL = 0x2f6fc4, OSCURO = 0x4c5154, LAMA = 0xa3a8aa;
  const XI = 0.12, XD = 8.9, ZF = 19.6;   // upper volume
  const GX = 0.6, GZ = 1.2;               // recessed ground floor
  const YB = 2.8, YR = 12.5, YT = 13;

  // ---------- massing ----------
  caja(GX, XD, 0, YB, GZ, ZF, 'liso', SOMBRA);
  caja(XI, XD, YB, YR, 0, ZF, 'liso', BLANCO);
  // soffit of the overhang (front and left)
  cuad([XI, YB - 0.01, 0], [XD, YB - 0.01, 0], [XD, YB - 0.01, GZ], [XI, YB - 0.01, GZ], 'liso', SOMBRA);
  cuad([XI, YB - 0.01, GZ], [GX, YB - 0.01, GZ], [GX, YB - 0.01, ZF], [XI, YB - 0.01, ZF], 'liso', SOMBRA);

  // parapet, coping and roof
  caja(XI, XD, YR, YT - 0.06, 0, 0.2, 'liso', BLANCO);
  caja(XI, XD, YR, YT - 0.06, ZF - 0.2, ZF, 'liso', BLANCO);
  caja(XI, XI + 0.2, YR, YT - 0.06, 0.2, ZF - 0.2, 'liso', BLANCO);
  caja(XD - 0.2, XD, YR, YT - 0.06, 0.2, ZF - 0.2, 'liso', BLANCO);
  caja(XI - 0.04, XD, YT - 0.06, YT, -0.04, 0.24, 'metal', GRIS);
  caja(XI - 0.04, XD, YT - 0.06, YT, ZF - 0.24, ZF + 0.04, 'metal', GRIS);
  caja(XI - 0.04, XI + 0.24, YT - 0.06, YT, 0.24, ZF - 0.24, 'metal', GRIS);
  caja(XD - 0.24, XD, YT - 0.06, YT, 0.24, ZF - 0.24, 'metal', GRIS);
  techo(XI + 0.2, XD - 0.2, 0.2, ZF - 0.2, YR + 0.02, 'concreto', 0x9b9a95);

  // rooftop equipment
  caja(4.6, 6.4, YR, 13.75, 6.2, 8.0, 'metal', 0x8d9294);
  caja(4.5, 6.5, 13.75, 13.85, 6.1, 8.1, 'metal', 0x73787a);
  caja(5.2, 5.8, 13.85, 14, 6.8, 7.4, 'metal', 0x666b6d);
  caja(5.4, 8.7, YR, 13.7, 14.5, 18, 'liso', SOMBRA);

  // ---------- glazing rhythm, bottom to top ----------
  const T = 1.42, S = 0.648;
  const filas = [T, S, S, T, S, S, T, S];
  const Y0 = 3.7;
  const ys = [Y0];
  for (let i = 0; i < filas.length; i++) ys.push(ys[i] + filas[i]);
  const Y1 = ys[8];

  // main facade: 5 columns x 8 rows
  const FX0 = 1.75, FX1 = 7.0, NC = 5, dx = (FX1 - FX0) / NC;
  const vf = [0x40525a, 0x50626c, 0x46565f, 0x7690a6, 0x7c9ab4, 0x829fb7, 0x9db1c0, 0xa5b5bf];
  for (let j = 0; j < 8; j++) {
    for (let i = 0; i < NC; i++) {
      ventana('frente', FX0 + i * dx, FX0 + (i + 1) * dx, ys[j], ys[j + 1], 0,
        {vidrio: vf[j], marco: MARCO, grosor: 0.035, saliente: 0.05});
    }
  }
  caja(FX0 - 0.06, FX1 + 0.06, Y0 - 0.07, Y0, -0.1, 0, 'liso', MARCO);

  // top-hung open panes on the front
  const abierta = (i, j, sal) => {
    const a = FX0 + i * dx + 0.03, b = FX0 + (i + 1) * dx - 0.03;
    const yt = ys[j + 1] - 0.03, yb = ys[j] + 0.05, zt = -0.05, zb = -sal;
    cuad([a, yb, zb], [b, yb, zb], [b, yt, zt], [a, yt, zt], 'metal', MARCO);
    const m = 0.06, h = yt - yb;
    const zA = zb + (zt - zb) * (m / h) - 0.015;
    const zB = zt + (zb - zt) * (m / h) - 0.015;
    cuad([a + m, yb + m, zA], [b - m, yb + m, zA], [b - m, yt - m, zB], [a + m, yt - m, zB], 'vidrio', 0x9fb1bc);
  };
  abierta(1, 4, 0.32);
  abierta(1, 1, 0.16);
  abierta(3, 7, 0.14);

  // left side: long glazed grid with paler tall panes
  const LZ0 = 1.8, LZ1 = 17.2, NL = 14, dz = (LZ1 - LZ0) / NL;
  for (let j = 0; j < 8; j++) {
    const alta = filas[j] === T;
    for (let i = 0; i < NL; i++) {
      const col = alta ? (i % 3 === 1 ? 0xb4bfc1 : 0xc0c9c9) : (i % 4 === 2 ? 0x8d9ca4 : 0x7b8c96);
      ventana('izq', LZ0 + i * dz, LZ0 + (i + 1) * dz, ys[j], ys[j + 1], XI,
        {vidrio: col, marco: MARCO, grosor: 0.035, saliente: 0.05});
    }
  }
  caja(XI - 0.1, XI, Y0 - 0.07, Y0, LZ0 - 0.06, LZ1 + 0.06, 'liso', MARCO);

  // back: inferred, one pair of windows per storey
  for (let k = 0; k < 3; k++) {
    const y = 4.0 + k * 2.75;
    ventana('fondo', 1.5, 4.0, y, y + 1.5, ZF, {vidrio: 0x7b8c96, marco: MARCO, nx: 3, ny: 2});
    ventana('fondo', 5.0, 7.5, y, y + 1.5, ZF, {vidrio: 0x7b8c96, marco: MARCO, nx: 3, ny: 2});
  }
  caja(1.2, 2.2, 0, 2.2, ZF, ZF + 0.05, 'metal', 0x7d8284);

  // ---------- sign ----------
  caja(2.35, 6.4, 2.9, 3.55, -0.1, 0, 'liso', 0xe6eaed);
  aviso('frente', 2.42, 3.4, 2.95, 3.5, -0.115, 'Centro Médico', {fondo: 0xe6eaed, tinta: 0x3f86c6});
  aviso('frente', 4.12, 6.34, 2.95, 3.5, -0.115, 'EPS Sanitas', {fondo: 0xe6eaed, tinta: 0x2878be});
  // butterfly logo
  const zl = -0.125;
  cuad([3.76, 3.22, zl], [3.72, 3.44, zl], [3.5, 3.52, zl], [3.52, 3.3, zl], 'liso', 0x2a78d0);
  cuad([3.76, 3.22, zl], [3.82, 3.42, zl], [4.03, 3.5, zl], [4.0, 3.28, zl], 'liso', 0x3f9be6);
  cuad([3.76, 3.2, zl], [3.57, 3.2, zl], [3.56, 3.02, zl], [3.72, 3.0, zl], 'liso', 0x3f9be6);
  cuad([3.76, 3.2, zl], [3.98, 3.18, zl], [3.98, 3.0, zl], [3.82, 2.97, zl], 'liso', 0x2a78d0);

  // ---------- ground floor, front ----------
  caja(GX, 3.8, 0, YB - 0.02, GZ - 0.06, GZ, 'liso', AZUL);
  caja(3.3, 3.72, 2.3, 2.45, GZ - 0.09, GZ - 0.06, 'liso', 0x1c4684);
  // entrance
  pano('frente', 3.8, 5.15, 0, YB - 0.02, GZ - 0.01, 'liso', 0xd5d8d8);
  ventana('frente', 3.86, 4.46, 0.03, 2.3, GZ - 0.02, {vidrio: 0x3c4a50, marco: 0xdfe2e2});
  ventana('frente', 4.46, 5.08, 0.03, 2.3, GZ - 0.02, {vidrio: 0x4a5d68, marco: 0xdfe2e2, ny: 2});
  caja(4.5, 5.04, 1.65, 1.95, GZ - 0.1, GZ, 'liso', 0x2f7cc8);
  // louvred shutter
  pano('frente', 5.25, 8.35, 0.1, 2.72, GZ - 0.01, 'metal', OSCURO);
  const NS = 13, hs = 2.6 / NS;
  for (let k = 0; k < NS; k++) {
    const y = 0.12 + k * hs;
    inclinado(5.25, 8.35, y, GZ - 0.12, y + hs * 0.72, GZ - 0.02, 'metal', LAMA);
    caja(5.25, 8.35, y - 0.015, y + 0.015, GZ - 0.12, GZ, 'metal', LAMA);
  }
  caja(5.15, 5.25, 0, YB - 0.02, GZ - 0.14, GZ, 'metal', 0xc9cdcd);
  caja(8.35, 8.45, 0, YB - 0.02, GZ - 0.14, GZ, 'metal', 0xc9cdcd);

  // ---------- ground floor, left side ----------
  pano('izq', 1.5, 13.5, 0.7, 2.7, GX - 0.01, 'metal', OSCURO);
  for (let k = 0; k < 10; k++) {
    const y = 0.72 + k * 0.2;
    caja(GX - 0.09, GX, y, y + 0.11, 1.5, 13.5, 'metal', LAMA);
  }
  for (let k = 0; k <= 4; k++) {
    const z = 1.45 + k * 3;
    caja(GX - 0.12, GX, 0.65, 2.75, z, z + 0.1, 'metal', 0xc9cdcd);
  }
  ventana('izq', 14.6, 17.6, 1.1, 2.4, GX, {vidrio: 0x75858d, marco: MARCO, nx: 4, ny: 2});

  // ---------- floodlights ----------
  const foco = (x) => {
    inclinado(x - 0.025, x + 0.025, 13.4, -0.9, 12.97, 0.05, 'metal', 0x7b8083);
    cuad([x, 12.94, 0.05], [x, 13.0, 0.05], [x, 13.43, -0.9], [x, 13.37, -0.9], 'metal', 0x7b8083);
    caja(x - 0.17, x + 0.17, 13.35, 13.46, -1.2, -0.85, 'metal', 0x5d6265);
    cuad([x - 0.13, 13.345, -1.16], [x + 0.13, 13.345, -1.16], [x + 0.13, 13.345, -0.89], [x - 0.13, 13.345, -0.89], 'liso', 0xd8d8c8);
  };
  foco(0.75);
  foco(7.75);
  // left side lights, kept inside the lot
  for (let k = 0; k < 3; k++) {
    const z = 2.2 + k * 7;
    caja(0.2, 0.25, YT - 0.02, 13.4, z, z + 0.05, 'metal', 0x7b8083);
    caja(0.02, 0.34, 13.38, 13.48, z - 0.14, z + 0.19, 'metal', 0x5d6265);
  }
}
