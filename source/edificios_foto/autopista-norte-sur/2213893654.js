export const medidas = { ancho: 10, fondo: 12.5, alto: 12 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x9a6248, BLANCO = 0xdcdcd8, CORN = 0xd2cec4, GRIS = 0x8b8c8b, ALU = 0xd3d5d2;
  const AZUL = 0x1d4791, AZULS = 0x2a628f, MORADO = 0x38368c, NEGRO = 0x2f3032;
  const VCORT = 0x8c9294, VOSC = 0x252a2f, PIPE = 0xa3a6a5;
  const F = 0.1, G = 0.6, B = 12, XR = 9.85, CX = 8.75, CZ = 1.2, R = 1.1, N = 8;
  const YB = 3.45, YR = 8.95, YP = 9.5;

  // point on the rounded corner: i=0 front, i=N right side
  const pt = (i, r, y) => {
    const a = (i / N) * Math.PI / 2;
    return [CX + r * Math.sin(a), y, CZ - r * Math.cos(a)];
  };
  const arco = (i0, i1, r, y0, y1, mat, col) => {
    for (let i = i0; i < i1; i++) cuad(pt(i, r, y0), pt(i + 1, r, y0), pt(i + 1, r, y1), pt(i, r, y1), mat, col);
  };
  const anillo = (i0, i1, r0, r1, y, mat, col) => {
    for (let i = i0; i < i1; i++) cuad(pt(i, r0, y), pt(i, r1, y), pt(i + 1, r1, y), pt(i + 1, r0, y), mat, col);
  };
  const abanico = (y, r, mat, col) => {
    for (let i = 0; i < N; i += 2) cuad([CX, y, CZ], pt(i, r, y), pt(i + 1, r, y), pt(i + 2, r, y), mat, col);
  };

  // ---------- GROUND FLOOR VOLUMES ----------
  caja(0, 1.55, 0, YB, G, B, 'concreto', 0x9a9b99);
  caja(1.55, 6.25, 0, YB, G, B, 'ladrillo', BLANCO);
  caja(6.25, 9.2, 0, YB, 1.9, B, 'ladrillo', BLANCO);
  caja(8.7, 9.2, 0, YB, G, 1.9, 'ladrillo', BLANCO);
  caja(6.25, 8.7, 2.5, YB, G, 1.9, 'liso', 0xc9cac6);
  cuad([6.25, 2.49, G], [8.7, 2.49, G], [8.7, 2.49, 1.9], [6.25, 2.49, 1.9], 'liso', 0x8a8b88);

  // ---------- UPPER VOLUMES ----------
  caja(0, 0.6, YB, YR, 0.25, B, 'ladrillo', LAD);
  caja(0.6, CX, YB, YR, F, B, 'ladrillo', LAD);
  caja(CX, XR, YB, YR, CZ, B, 'ladrillo', LAD);
  arco(0, N, R, YB, YP, 'ladrillo', LAD);
  // soffit of the overhang
  cuad([0, YB, F], [CX, YB, F], [CX, YB, G], [0, YB, G], 'concreto', 0xb5b3ac);
  cuad([CX, YB, CZ], [XR, YB, CZ], [XR, YB, B], [CX, YB, B], 'concreto', 0xb5b3ac);
  abanico(YB, R, 'concreto', 0xb5b3ac);

  // ---------- ROOF AND PARAPET ----------
  techo(0.15, CX, 0.4, B - 0.15, YR + 0.02, 'concreto', 0x85827b);
  techo(CX, XR - 0.15, CZ, B - 0.15, YR + 0.02, 'concreto', 0x85827b);
  abanico(YR + 0.02, R, 'concreto', 0x85827b);
  caja(0, 0.6, YR, YP, 0.25, 0.42, 'ladrillo', LAD);
  caja(0.6, CX, YR, YP, F, F + 0.17, 'ladrillo', LAD);
  caja(XR - 0.17, XR, YR, YP, CZ, B, 'ladrillo', LAD);
  caja(0, XR, YR, YP, B - 0.17, B, 'ladrillo', LAD);
  caja(0, 0.17, YR, YP, 0.25, B, 'ladrillo', LAD);
  arco(0, N, R - 0.17, YR, YP, 'ladrillo', LAD);
  anillo(0, N, R - 0.17, R, YP, 'ladrillo', LAD);
  // thin coping
  caja(0.6, CX, YP, YP + 0.05, F - 0.03, F + 0.2, 'ladrillo', 0x84503b);
  caja(XR - 0.2, XR + 0.03, YP, YP + 0.05, CZ, B, 'ladrillo', 0x84503b);
  arco(0, N, R + 0.03, YP, YP + 0.05, 'ladrillo', 0x84503b);
  anillo(0, N, R - 0.2, R + 0.03, YP + 0.05, 'ladrillo', 0x84503b);

  // ---------- WHITE LEDGES, wrapping the rounded corner ----------
  for (const [y0, y1] of [[6.17, 6.32], [8.55, 8.7]]) {
    caja(0, 0.6, y0, y1, 0.13, 0.25, 'concreto', CORN);
    caja(0.6, CX, y0, y1, F - 0.12, F, 'concreto', CORN);
    caja(XR, XR + 0.12, y0, y1, CZ, B, 'concreto', CORN);
    arco(0, N, R + 0.12, y0, y1, 'concreto', CORN);
    anillo(0, N, R, R + 0.12, y1, 'concreto', CORN);
    anillo(0, N, R, R + 0.12, y0, 'concreto', CORN);
    cuad([0.6, y0, F - 0.12], [CX, y0, F - 0.12], [CX, y0, F], [0.6, y0, F], 'concreto', CORN);
  }

  // ---------- FRONT WINDOWS ----------
  const vent = (a0, a1, y0, y1, col, cortes) => {
    ventana('frente', a0, a1, y0, y1, F, {vidrio: col, marco: ALU, grosor: 0.06, saliente: 0.06});
    for (const c of cortes) {
      const x = a0 + (a1 - a0) * c;
      caja(x - 0.03, x + 0.03, y0 + 0.05, y1 - 0.05, F - 0.05, F, 'metal', ALU);
    }
    caja(a0 - 0.05, a1 + 0.05, y0 - 0.07, y0, F - 0.09, F, 'concreto', 0xb08a75);
  };
  vent(0.82, 3.38, 7.28, 8.3, VCORT, [0.19, 0.81]);
  vent(4.72, 6.68, 7.32, 8.32, VCORT, [0.2, 0.79]);
  vent(0.82, 3.38, 4.78, 5.92, VOSC, [0.19, 0.8]);
  vent(4.75, 6.8, 4.8, 5.95, VOSC, [0.26, 0.72]);

  // curved corner windows
  const curva = (y0, y1, col) => {
    const a = 1, b = 7;
    arco(a, b, R + 0.02, y0, y1, 'vidrio', col);
    for (const [u, v] of [[y0 - 0.03, y0 + 0.05], [y1 - 0.05, y1 + 0.03]]) {
      arco(a, b, R + 0.06, u, v, 'metal', ALU);
      anillo(a, b, R, R + 0.06, u, 'metal', ALU);
      anillo(a, b, R, R + 0.06, v, 'metal', ALU);
    }
    for (const i of [1, 3, 5, 7]) {
      const q = pt(i, R + 0.025, 0);
      caja(q[0] - 0.035, q[0] + 0.035, y0, y1, q[2] - 0.035, q[2] + 0.035, 'metal', ALU);
    }
  };
  curva(7.3, 8.32, 0x959c9d);
  curva(4.82, 5.95, 0x5b6468);

  // downpipes
  caja(0.61, 0.73, 4.6, 8.55, F - 0.1, F, 'metal', PIPE);
  caja(8.58, 8.72, 6.32, 8.55, F - 0.1, F, 'metal', PIPE);

  // painted mural with an eye
  caja(7.35, 8.4, 4.82, 5.86, F - 0.04, F, 'liso', 0xc4ad7c);
  const ojo = (x0, x1, y0, y1, k, c) => pano('frente', x0, x1, y0, y1, F - 0.04 - k * 0.006, 'liso', c);
  cuad([7.5, 5.35, 0.05], [7.88, 5.07, 0.05], [8.32, 5.2, 0.05], [7.92, 5.6, 0.05], 'liso', 0xe4dccb);
  ojo(7.8, 8.05, 5.18, 5.46, 2, 0x4f7f94);
  ojo(7.88, 7.98, 5.26, 5.39, 3, 0x17191c);
  cuad([7.45, 5.45, 0.045], [7.92, 5.64, 0.045], [7.88, 5.76, 0.045], [7.43, 5.55, 0.045], 'liso', 0x6c5035);
  cuad([7.92, 5.64, 0.045], [8.32, 5.3, 0.045], [8.34, 5.4, 0.045], [7.88, 5.76, 0.045], 'liso', 0x6c5035);

  // ---------- SIGN BAND ----------
  const S = -0.15, SF = S - 0.012;
  caja(0.4, 3.8, 3.4, 4.65, S, 0.3, 'liso', MORADO);
  caja(3.8, 6.05, 3.4, 4.65, S, 0.3, 'liso', NEGRO);
  caja(6.05, 9.9, 3.4, 4.65, S, 0.3, 'liso', AZULS);
  cuad([0.4, 3.4, S], [9.9, 3.4, S], [9.9, 3.4, 0.3], [0.4, 3.4, 0.3], 'liso', 0x3a3c40);
  aviso('frente', 0.48, 3.72, 4.17, 4.6, SF, 'LABORATORIO', {fondo: MORADO, tinta: 0xffffff});
  aviso('frente', 1.0, 3.3, 3.76, 4.17, SF, 'CLÍNICO', {fondo: MORADO, tinta: 0xffffff});
  aviso('frente', 0.75, 3.5, 3.45, 3.75, SF, 'Cel.: 315 813 5590', {fondo: MORADO, tinta: 0xffffff});
  // left arrow
  pano('frente', 0.6, 0.88, 3.93, 3.98, SF, 'liso', 0xffffff);
  cuad([0.5, 3.955, SF], [0.64, 3.86, SF], [0.64, 3.955, SF], [0.64, 4.05, SF], 'liso', 0xffffff);
  // RX 170
  aviso('frente', 4.5, 5.45, 4.0, 4.58, SF, 'RX', {fondo: NEGRO, tinta: 0xffffff});
  aviso('frente', 4.35, 5.65, 3.7, 3.98, SF, '170', {fondo: NEGRO, tinta: 0xffffff});
  aviso('frente', 4.2, 5.6, 3.45, 3.66, SF, 'PANORAMICA', {fondo: NEGRO, tinta: 0xffffff});
  for (let i = 0; i < 3; i++) pano('frente', 3.95 + i * 0.1, 4.48, 4.42 - i * 0.13, 4.46 - i * 0.13, SF, 'liso', 0xffffff);
  pano('frente', 4.0, 5.75, 3.67, 3.695, SF, 'liso', 0xffffff);
  // Sauna & Spa with drop logo
  cuad([6.63, 4.5, SF], [6.43, 4.12, SF], [6.63, 3.94, SF], [6.83, 4.12, SF], 'liso', 0xf2f6f8);
  cuad([6.65, 4.27, SF - 0.008], [6.55, 4.12, SF - 0.008], [6.65, 4.03, SF - 0.008], [6.75, 4.12, SF - 0.008], 'liso', AZULS);
  aviso('frente', 6.92, 9.1, 3.9, 4.48, SF, 'SAUNA & SPA', {fondo: AZULS, tinta: 0xffffff});
  const serv = ['Jacuzzis', 'Tinas', 'Saunas', 'Turcos'];
  for (let i = 0; i < 4; i++) aviso('frente', 9.2, 9.82, 4.37 - i * 0.15, 4.51 - i * 0.15, SF, serv[i], {fondo: AZULS, tinta: 0xe6eef2});
  pano('frente', 6.05, 9.9, 3.4, 3.65, SF, 'liso', 0xe8ebec);
  aviso('frente', 6.7, 9.75, 3.43, 3.62, SF - 0.008, 'saunayspa01@gmail.com   302 514 2185', {fondo: 0xe8ebec, tinta: 0x2b3d4d});
  // return of the sign on the side street
  caja(9.84, 9.97, 3.4, 4.65, 0.1, 5.2, 'liso', AZULS);
  aviso('der', 0.6, 4.7, 3.75, 4.45, 9.982, 'SAUNA & SPA', {fondo: AZULS, tinta: 0xffffff});

  // ---------- FRONT GROUND FLOOR ----------
  // grey metal door
  caja(0.3, 1.4, 0, 2.95, G - 0.05, G, 'metal', 0x777a79);
  pano('frente', 0.38, 1.32, 0.05, 2.35, G - 0.06, 'metal', 0x929594);
  pano('frente', 0.38, 1.32, 2.42, 2.88, G - 0.06, 'metal', 0x9da09f);
  for (let i = 1; i < 6; i++) {
    const x = 0.38 + i * 0.157;
    caja(x - 0.012, x + 0.012, 0.08, 2.32, G - 0.08, G - 0.05, 'metal', 0x747776);
  }
  caja(1.18, 1.24, 1.05, 1.2, G - 0.1, G - 0.05, 'metal', 0x333333);

  // rolled shutter helper
  const persiana = (a0, a1, y0, y1, p) => {
    caja(a0, a1, y0, y1, p - 0.07, p, 'metal', 0xc3c5c2);
    const n = Math.round((y1 - y0) / 0.11);
    for (let i = 1; i < n; i++) {
      const y = y0 + (y1 - y0) * i / n;
      pano('frente', a0, a1, y - 0.012, y + 0.012, p - 0.076, 'metal', 0x949793);
    }
  };
  // two display windows with blue side vinyls
  const vitrina = (a0, a1, texto) => {
    ventana('frente', a0, a1, 0.95, 2.4, G, {vidrio: 0x59666d, marco: 0xe3e5e3, grosor: 0.06, saliente: 0.07});
    const w = 0.42, z = G - 0.045;
    for (const x of [a0 + w, a1 - w]) caja(x - 0.025, x + 0.025, 1.0, 2.35, G - 0.07, G, 'metal', 0xe3e5e3);
    for (const x of [a0 + 0.07, a1 - w + 0.035]) {
      pano('frente', x, x + w - 0.105, 1.02, 2.33, z, 'liso', 0x255680);
      const h = 1.2 / texto.length;
      for (let k = 0; k < texto.length; k++)
        aviso('frente', x + 0.07, x + 0.25, 2.28 - (k + 1) * h, 2.28 - k * h, z - 0.008, texto[k], {fondo: 0x255680, tinta: 0xdfe9f0});
    }
    aviso('frente', a0 + w + 0.06, a1 - w - 0.06, 1.62, 1.84, z, 'SAUNA & SPA', {fondo: 0x255680, tinta: 0xffffff});
    persiana(a0 - 0.03, a1 + 0.03, 2.45, 3.0, G);
    caja(a0 - 0.06, a1 + 0.06, 0.87, 0.95, G - 0.1, G, 'concreto', 0xd0d0cb);
  };
  vitrina(1.65, 3.5, 'JACUZZIS');
  vitrina(4.0, 5.8, 'TINAS');

  // blue pillars with vertical lettering
  const pilar = (x0, x1, z0, z1, texto, y0, y1) => {
    caja(x0, x1, 0, YB, z0, z1, 'liso', AZUL);
    const h = (y1 - y0) / texto.length;
    for (let k = 0; k < texto.length; k++)
      aviso('frente', x0 + 0.03, x1 - 0.03, y1 - (k + 1) * h, y1 - k * h, z0 - 0.012, texto[k], {fondo: AZUL, tinta: 0xffffff});
  };
  pilar(5.88, 6.25, 0.45, 0.62, 'SAUNA', 0.95, 2.65);
  pilar(9.42, 9.76, 0.42, 0.74, 'JACUZZIS', 0.7, 3.1);

  // open recessed shop
  persiana(6.28, 8.7, 2.5, 3.1, G);
  caja(6.25, 6.32, 0, 2.5, G - 0.03, G + 0.08, 'metal', 0xb9bcba);
  caja(8.63, 8.7, 0, 2.5, G - 0.03, G + 0.08, 'metal', 0xb9bcba);
  ventana('frente', 6.3, 8.65, 0.1, 2.45, 1.9, {vidrio: 0x1d2225, marco: 0x4a4d4e, nx: 3, ny: 1});
  techo(6.25, 8.7, G, 1.9, 0.03, 'liso', 0x6d6e6c);
  caja(6.6, 8.2, 0, 0.8, 1.45, 1.88, 'liso', 0x8a8178);
  caja(6.5, 8.3, 0.8, 0.9, 1.35, 1.88, 'liso', 0xcfcac0);
  caja(6.25, 8.7, 0, 0.06, G - 0.04, G + 0.1, 'concreto', 0xa5a39c);

  // ---------- SIDE STREET FACADE ----------
  const lat = [[2.5, 4.4], [5.8, 7.7], [9.1, 11.0]];
  for (const [z0, z1] of lat) {
    ventana('der', z0, z1, 7.3, 8.32, XR, {vidrio: VCORT, marco: ALU, grosor: 0.06, nx: 3});
    ventana('der', z0, z1, 4.85, 5.95, XR, {vidrio: 0x3a4247, marco: ALU, grosor: 0.06, nx: 3});
  }
  ventana('der', 2.3, 4.7, 0.6, 2.5, 9.2, {vidrio: 0x3f4c54, marco: 0xe3e5e3, nx: 3});
  caja(9.2, 9.27, 2.55, 3.05, 2.25, 4.75, 'metal', 0xc3c5c2);
  caja(9.2, 9.26, 0, 2.9, 5.6, 8.2, 'metal', 0xb4b7b4);
  for (let i = 1; i < 14; i++) pano('der', 5.6, 8.2, i * 0.207 - 0.012, i * 0.207 + 0.012, 9.268, 'metal', 0x8b8e8b);
  caja(9.2, 9.26, 0, 2.3, 9.4, 10.4, 'metal', 0x2c4f82);
  for (const z of [5.1, 8.7, 11.68]) caja(9.42, 9.74, 0, YB, z, z + 0.32, 'liso', AZUL);

  // ---------- BACK ----------
  for (const [a0, a1] of [[1.2, 2.8], [4.2, 5.8], [7.2, 8.8]]) {
    ventana('fondo', a0, a1, 7.3, 8.3, B, {vidrio: VCORT, marco: ALU, nx: 2});
    ventana('fondo', a0, a1, 4.8, 5.9, B, {vidrio: 0x3a4247, marco: ALU, nx: 2});
  }
  caja(1.5, 2.5, 0, 2.2, B, B + 0.05, 'metal', 0x777a79);
  ventana('fondo', 4.2, 5.8, 1.2, 2.3, B, {vidrio: 0x3a4247, marco: ALU, nx: 2});

  // ---------- ROOFTOP ----------
  // raised brick wall on the left
  caja(0, 0.7, YR, 10.7, 0.6, 5.2, 'ladrillo', 0x8f5a43);
  // dark terrace room with yellow corrugated roof
  caja(0.7, 3.8, YR, 10.45, 1.6, 5.2, 'liso', 0x39342f);
  ventana('frente', 0.8, 3.7, 9.55, 10.35, 1.6, {vidrio: 0x1b1d1e, marco: 0x55504a, nx: 3});
  pano('der', 1.6, 5.2, YR, 10.45, 3.81, 'liso', 0xc29a35);
  ventana('der', 2.6, 4.2, 9.5, 10.25, 3.81, {vidrio: 0x2b3033, marco: 0x55504a, nx: 2});
  caja(0.65, 3.95, 10.45, 10.53, 1.35, 5.3, 'metal', 0xa88f2c);
  inclinado(0.65, 3.95, 10.62, 1.35, 10.78, 5.3, 'metal', 0xb79b30);
  cuad([3.95, 10.53, 1.35], [3.95, 10.53, 5.3], [3.95, 10.78, 5.3], [3.95, 10.62, 1.35], 'metal', 0xa88f2c);
  cuad([0.65, 10.53, 1.35], [0.65, 10.53, 5.3], [0.65, 10.78, 5.3], [0.65, 10.62, 1.35], 'metal', 0xa88f2c);
  pano('fondo', 0.65, 3.95, 10.53, 10.78, 5.3, 'metal', 0xa88f2c);
  for (let i = 0; i < 17; i++) {
    const x = 0.65 + i * 0.194;
    caja(x, x + 0.1, 10.5, 10.66, 1.29, 1.36, 'metal', 0xc3a739);
  }
  pano('frente', 0.65, 3.95, 10.53, 10.62, 1.35, 'metal', 0x9a8228);

  // TV antenna beside the terrace room
  caja(3.8, 3.85, YR, 11.95, 1.52, 1.57, 'metal', 0x77797a);
  caja(2.95, 4.75, 11.6, 11.63, 1.53, 1.56, 'metal', 0x8b8d8e);
  for (let i = 0; i < 7; i++) {
    const x = 3.0 + i * 0.28, l = 0.28 + i * 0.05;
    caja(x, x + 0.025, 11.6, 11.625, 1.545 - l, 1.545 + l, 'metal', 0x8b8d8e);
  }
  // small mast near the rounded corner
  caja(9.1, 9.14, YR, 10.5, 1.5, 1.54, 'metal', 0x6f7172);
  caja(8.85, 9.4, 10.1, 10.13, 1.505, 1.535, 'metal', 0x6f7172);
  caja(8.95, 9.3, 10.3, 10.33, 1.505, 1.535, 'metal', 0x6f7172);
}
