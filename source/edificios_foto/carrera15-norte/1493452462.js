export const medidas = { ancho: 23.6, fondo: 23.9, alto: 22.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xaf6950, LAD2 = 0x9d5c46, LAD3 = 0x8b4f3d;
  const ROJO = 0x8e3f39, ROJO2 = 0x7f3833, MARCO = 0x3a2c26, VID = 0x56636d;
  const GRIS = 0x9b948a, NEGRO = 0x0d0d0f, PISO = 0x9c4f3c;
  const W = 23.55, ZF = 0.6, ZB = 16.6, YT = 19.9, YG = 5.3;
  const R = z => 23.55 - 0.0695 * z; // oblique right boundary

  // ---------- main masses ----------
  caja(0.03, 22.4, YG, YT, ZF, ZB, 'ladrillo', LAD);
  caja(0.03, 15.65, 0, YG, 2.2, ZB, 'ladrillo', LAD);
  caja(15.65, 22.4, 0, YG, 5.0, ZB, 'ladrillo', LAD);
  caja(22.4, 23.1, 0, YG, 5.0, 5.8, 'ladrillo', LAD);
  // party walls (painted red); the right one follows the oblique lot line
  cuad([0, 0, ZF], [0, 0, ZB], [0, YT, ZB], [0, YT, ZF], 'liso', ROJO);
  cuad([R(ZF), 0, ZF], [R(ZB), 0, ZB], [R(ZB), YT, ZB], [R(ZF), YT, ZF], 'liso', ROJO);
  cuad([0, 0, ZB], [0.05, 0, ZB], [0.05, YT, ZB], [0, YT, ZB], 'ladrillo', LAD);
  cuad([22.4, 0, ZB], [R(ZB), 0, ZB], [R(ZB), YT, ZB], [22.4, YT, ZB], 'ladrillo', LAD);

  // ---------- low rear volumes ----------
  caja(0.03, 6.5, 0, 5.4, ZB, 23.35, 'concreto', 0xa39a8e);
  caja(6.5, 12.0, 0, 5.4, ZB, 22.0, 'concreto', 0xa39a8e);
  caja(14.4, 18.4, 0, 5.4, ZB, 19.7, 'concreto', 0xa39a8e);
  caja(18.4, 22.05, 0, 5.4, ZB, 21.2, 'concreto', 0xa39a8e);
  for (const [a, b, p] of [[1.2, 2.8, 23.35], [3.8, 5.4, 23.35], [7.4, 9.0, 22.0], [9.7, 11.3, 22.0], [15.6, 17.2, 19.7], [19.4, 21.0, 21.2]]) {
    ventana('fondo', a, b, 1.0, 2.3, p, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('fondo', a, b, 3.5, 4.7, p, {vidrio: VID, marco: MARCO, nx: 2});
  }

  // ---------- main facade: brick grid with stepped recesses ----------
  const NC = 9, NR = 5, PX = 2.47, PY = 2.75, X0 = 1.895, S0 = 6.6;
  const capas = [
    {z0: 0,   z1: 0.2, h: 0.94, t: 1.80, c: LAD},
    {z0: 0.2, z1: 0.4, h: 0.84, t: 1.66, c: LAD2},
    {z0: 0.4, z1: 0.6, h: 0.74, t: 1.50, c: LAD3}
  ];
  for (const L of capas) {
    const xr = Math.min(W, R(L.z1));
    for (let j = 0; j <= NR; j++) {
      const y0 = j === 0 ? YG : S0 + (j - 1) * PY + L.t;
      const y1 = j === NR ? YT : S0 + j * PY;
      caja(0, xr, y0, y1, L.z0, L.z1, 'ladrillo', L.c);
    }
    for (let j = 0; j < NR; j++) {
      const y0 = S0 + j * PY, y1 = y0 + L.t;
      for (let i = 0; i <= NC; i++) {
        const a = i === 0 ? 0 : X0 + (i - 1) * PX + L.h;
        const b = i === NC ? xr : X0 + i * PX - L.h;
        caja(a, b, y0, y1, L.z0, L.z1, 'ladrillo', L.c);
      }
      for (let i = 0; i < NC; i++) {
        const c = X0 + i * PX, y = y1 - 0.004;
        cuad([c - L.h, y, L.z0], [c + L.h, y, L.z0], [c + L.h, y, L.z1], [c - L.h, y, L.z1], 'ladrillo', LAD3);
      }
    }
  }
  for (let j = 0; j < NR; j++) for (let i = 0; i < NC; i++) {
    const c = X0 + i * PX, y = S0 + j * PY;
    ventana('frente', c - 0.74, c + 0.74, y, y + 1.5, ZF, {vidrio: VID, marco: MARCO, grosor: 0.07});
    caja(c - 0.50, c - 0.45, y + 0.05, y + 1.45, 0.54, 0.6, 'metal', MARCO);
    caja(c + 0.45, c + 0.50, y + 0.05, y + 1.45, 0.54, 0.6, 'metal', MARCO);
  }
  // letting / sale posters on the second row of windows
  const y2 = S0 + PY;
  const cartel = (i, a, b, y0, y1, t, tinta) => {
    const c = X0 + i * PX;
    aviso('frente', c + a, c + b, y2 + y0, y2 + y1, 0.53, t, {fondo: 0xe9e7ea, tinta: tinta});
  };
  cartel(2, -0.44, 0.44, 1.05, 1.42, 'SE ARRIENDA', 0x7a4a86);
  cartel(2, -0.44, 0.44, 0.70, 1.05, '3182057777', 0x2c2c50);
  cartel(3, -0.30, 0.44, 0.75, 1.42, 'ARRIENDO', 0xb0405a);
  cartel(3, -0.30, 0.44, 0.10, 0.75, '3107730116', 0x2c2c50);
  cartel(6, -0.38, 0.38, 0.85, 1.42, 'SE VENDE', 0x9a4a6a);
  cartel(7, -0.44, 0.44, 1.05, 1.42, 'SE ARRIENDA', 0x7a4a86);
  cartel(7, -0.44, 0.44, 0.65, 1.05, '3182057777', 0x2c2c50);
  cartel(7, -0.32, 0.44, 0.10, 0.65, '600 M2', 0x2c2c50);

  // ---------- ground floor: piers, floor, soffits ----------
  caja(0, 0.95, 0, YG, 0, 2.2, 'ladrillo', LAD);
  caja(7.5, 8.55, 0, YG, 0, 2.2, 'ladrillo', LAD);
  caja(15.1, 16.2, 0, YG, 0, 5.0, 'ladrillo', LAD);
  caja(22.8, W, 0, YG, 0, 0.6, 'ladrillo', LAD);
  caja(22.8, 23.2, 0, YG, 0.6, 5.0, 'ladrillo', LAD2);
  caja(0.1, 15.2, 0, 0.06, 0.05, 2.25, 'liso', PISO);
  caja(16.1, 22.9, 0, 0.06, 0.05, 5.0, 'liso', PISO);
  const plafon = (a, b, z1) => cuad([a, YG - 0.01, 0], [b, YG - 0.01, 0], [b, YG - 0.01, z1], [a, YG - 0.01, z1], 'liso', 0x6f625a);
  plafon(0.95, 7.5, 2.2);
  plafon(8.55, 15.1, 2.2);
  plafon(16.2, 22.8, 5.0);
  // concrete lintels over the two shops
  for (const [a, b] of [[0.95, 7.5], [8.55, 15.1]]) {
    caja(a, b, 4.93, YG, 0.12, 0.7, 'concreto', GRIS);
    cuad([a, 4.93, 0.12], [b, 4.93, 0.12], [b, 4.93, 0.7], [a, 4.93, 0.7], 'concreto', 0x77716a);
  }
  // wall lamps and small sign on the piers
  for (const x of [0.48, 8.03, 15.65, 23.17]) caja(x - 0.13, x + 0.13, 3.95, 4.1, -0.22, 0, 'metal', 0x2b2b2b);
  aviso('frente', 7.86, 8.2, 2.5, 3.05, -0.02, 'NO PARQUEAR', {fondo: 0xe6e2e0, tinta: 0xb03030});

  // ---------- left shop ----------
  caja(0.95, 7.5, 4.4, YG, 2.08, 2.2, 'liso', 0x3b2f2a);
  ventana('frente', 0.95, 4.0, 2.45, 4.4, 2.2, {vidrio: 0x6a7376, marco: 0xb9bab8, nx: 2});
  ventana('frente', 4.0, 7.5, 2.45, 4.4, 2.2, {vidrio: 0x5a6265, marco: 0xb9bab8, nx: 3});
  ventana('frente', 0.95, 2.95, 0.6, 2.45, 2.2, {vidrio: 0x6a7376, marco: 0xb9bab8});
  ventana('frente', 4.0, 5.3, 0.06, 2.45, 2.2, {vidrio: 0x6a7376, marco: 0xd8d8d4, grosor: 0.1, nx: 2});
  ventana('frente', 5.3, 7.5, 0.6, 2.45, 2.2, {vidrio: 0x5a6265, marco: 0xd8d8d4, nx: 2});
  aviso('frente', 1.0, 1.88, 1.45, 2.2, 2.12, 'VENDE', {fondo: 0x2470b0, tinta: 0xffffff});
  aviso('frente', 1.94, 2.9, 1.45, 2.2, 2.12, 'SE VENDE', {fondo: 0xd8b7a4, tinta: 0xb4392c});
  caja(2.97, 4.0, 0.06, 2.4, 2.12, 2.2, 'liso', 0xa5282a);
  aviso('frente', 3.0, 3.97, 1.85, 2.3, 2.1, 'Propiedad en', {fondo: 0xa5282a, tinta: 0xffffff});
  aviso('frente', 3.0, 3.97, 1.4, 1.85, 2.1, 'Venta', {fondo: 0xa5282a, tinta: 0xffffff});
  aviso('frente', 3.0, 3.97, 1.0, 1.28, 2.1, '315 612 2769', {fondo: 0x1c1c1c, tinta: 0xffffff});
  aviso('frente', 5.45, 6.2, 1.45, 2.2, 2.12, 'VENDE', {fondo: 0x2470b0, tinta: 0xffffff});

  // ---------- centre shop: Alta Costura Nacional ----------
  caja(8.55, 15.1, 2.35, YG, 2.1, 2.2, 'liso', NEGRO);
  ventana('frente', 8.55, 10.65, 0.6, 2.35, 2.2, {vidrio: 0x8b979b, marco: 0x1a1a1a, nx: 2});
  ventana('frente', 10.65, 12.45, 0.06, 2.35, 2.2, {vidrio: 0x2a3034, marco: 0x141414, nx: 2});
  ventana('frente', 12.45, 15.1, 0.6, 2.35, 2.2, {vidrio: 0x8b979b, marco: 0x1a1a1a, nx: 2});
  const lx = 11.7, ly = 4.28, lr = 0.6;
  const pt = k => [lx + lr * Math.cos(k * Math.PI / 8), ly + lr * Math.sin(k * Math.PI / 8), 2.085];
  for (let k = 0; k < 16; k += 2) cuad([lx, ly, 2.085], pt(k), pt(k + 1), pt(k + 2), 'liso', 0xc9c9c7);
  const trazo = (xa, xb, w) => cuad([xa, ly - 0.38, 2.07], [xa + w, ly - 0.38, 2.07], [xb + w, ly + 0.38, 2.07], [xb, ly + 0.38, 2.07], 'liso', NEGRO);
  trazo(lx - 0.34, lx - 0.28, 0.14);
  trazo(lx + 0.02, lx - 0.24, 0.18);
  trazo(lx + 0.06, lx + 0.0, 0.12);
  trazo(lx + 0.28, lx + 0.06, 0.12);
  aviso('frente', 9.6, 13.8, 3.18, 3.62, 2.085, 'ALTA COSTURA', {fondo: NEGRO, tinta: 0xe4e4e2});
  aviso('frente', 10.2, 13.2, 2.75, 3.17, 2.085, 'NACIONAL', {fondo: NEGRO, tinta: 0xe4e4e2});
  aviso('frente', 11.1, 12.3, 2.42, 2.73, 2.085, '-1989-', {fondo: NEGRO, tinta: 0xe4e4e2});

  // ---------- right bay: sign, stairs and garage gate ----------
  caja(16.2, 22.8, 4.22, YG, 0.05, 0.3, 'liso', 0xe9e8e2);
  cuad([16.2, 4.22, 0.05], [22.8, 4.22, 0.05], [22.8, 4.22, 0.3], [16.2, 4.22, 0.3], 'liso', 0xb5b3ad);
  aviso('frente', 16.25, 21.65, 4.6, 5.22, 0.03, 'EDIFICIO COLPATRIA', {fondo: 0xe9e8e2, tinta: 0x85783f});
  const NS = 14, zs = 1.6, dz = (5.0 - zs) / NS;
  for (let i = 0; i < NS; i++) caja(16.2, 18.5, 0, (i + 1) * 0.2, zs + i * dz, zs + (i + 1) * dz, 'concreto', i % 2 ? 0xa8a198 : 0xb3aca2);
  for (const x of [18.5, 18.75]) cuad([x, 0, 1.4], [x, 0.95, 1.4], [x, 3.75, 5.0], [x, 0, 5.0], 'ladrillo', LAD2);
  cuad([18.5, 0.95, 1.4], [18.75, 0.95, 1.4], [18.75, 3.75, 5.0], [18.5, 3.75, 5.0], 'ladrillo', LAD);
  cuad([18.5, 0, 1.4], [18.75, 0, 1.4], [18.75, 0.95, 1.4], [18.5, 0.95, 1.4], 'ladrillo', LAD);
  ventana('frente', 16.4, 18.4, 2.8, 4.9, 5.0, {vidrio: 0x30373b, marco: MARCO, nx: 2});
  ventana('frente', 18.9, 22.0, 3.6, 4.9, 5.0, {vidrio: 0x30373b, marco: MARCO, nx: 3});
  caja(18.9, 22.7, 0, 2.55, 4.9, 5.0, 'metal', 0x1d1815);
  for (let i = 0; i < 22; i++) {
    const a = 18.98 + i * 0.167;
    pano('frente', a, a + 0.105, 0.14, 2.42, 4.88, 'liso', 0xb39562);
  }
  aviso('frente', 19.5, 22.0, 2.75, 3.1, 4.97, 'Av. 15 No 106 - 57', {fondo: LAD3, tinta: 0xd9cdb8});

  // ---------- rear facade ----------
  rejilla(0.6, 21.8, S0 - 0.4, S0 - 0.4 + NR * PY, 7, NR, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: VID, marco: MARCO, nx: 2});
  }, {margenX: 0.7, margenY: 0.6});

  // ---------- curved red roof with dormers ----------
  const perfil = [[0.3, 19.9], [0.55, 20.6], [1.05, 21.25], [1.9, 21.75], [3.1, 21.98],
    [13.6, 21.98], [14.8, 21.75], [15.7, 21.25], [16.3, 20.6], [16.58, 19.9]];
  for (let k = 0; k < perfil.length - 1; k++) {
    const [za, ya] = perfil[k], [zb, yb] = perfil[k + 1];
    cuad([0, ya, za], [R(za), ya, za], [R(zb), yb, zb], [0, yb, zb], 'metal', k === 4 ? ROJO2 : ROJO);
    cuad([0, YT, za], [0, YT, zb], [0, yb, zb], [0, ya, za], 'liso', ROJO);
    cuad([R(za), YT, za], [R(zb), YT, zb], [R(zb), yb, zb], [R(za), ya, za], 'liso', ROJO);
  }
  for (let i = 0; i < NC; i++) {
    const c = X0 + i * PX;
    caja(c - 0.62, c + 0.62, 20.35, 21.4, 0.42, 1.9, 'liso', ROJO2);
    ventana('frente', c - 0.52, c + 0.52, 20.47, 21.3, 0.42, {vidrio: 0x3c454c, marco: MARCO, nx: 2});
    caja(c - 0.68, c + 0.68, 21.4, 21.47, 0.32, 2.0, 'metal', ROJO);
  }
  // small high openings on the right party wall
  for (const z of [5.5, 10.5]) {
    const e = 0.03;
    cuad([R(z) + e, 20.3, z], [R(z + 0.9) + e, 20.3, z + 0.9], [R(z + 0.9) + e, 21.0, z + 0.9], [R(z) + e, 21.0, z], 'vidrio', 0x3c454c);
  }
}
