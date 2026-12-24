export const medidas = { ancho: 13.9, fondo: 21.2, alto: 8.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xcdbd98, JUNTA = 0xa3936f, AZUL = 0x2f4a86, GRIS = 0x85888a;
  const MARCO = 0x8d8c84, VID = 0x4a5254, BLANCO = 0xd8d5ca, CUB = 0x8b8982;
  const XL = 0.3, XR = 13.75, XN = 9.55, ZF = 0.1, ZN = 16.45, ZB = 20.95, ZR = 10.4;
  const EZ0 = -0.2, EZ1 = 21.05, EX0 = 0.04, EX1 = 13.79;
  const yR = z => z < ZR ? 6.35 + 1.05 * (z - EZ0) / (ZR - EZ0) : 7.4 - 1.05 * (z - ZR) / (EZ1 - ZR);

  // ---------- Main volumes ----------
  caja(XL, XN, 0, 6.05, 0.6, ZB, 'liso', MURO);
  caja(XN, XR, 0, 6.05, 0.6, ZN, 'liso', MURO);
  // front wall layer, leaving the entrance recessed
  caja(XL, 5.3, 0, 2.45, ZF, 0.6, 'liso', MURO);
  caja(6.5, XR, 0, 2.45, ZF, 0.6, 'liso', MURO);
  caja(XL, XR, 2.45, 6.05, ZF, 0.6, 'liso', MURO);

  // ---------- Gable walls under the sloped roof ----------
  const gable = (x, za, zb) => cuad([x, 6.0, za], [x, 6.0, zb], [x, yR(zb) - 0.02, zb], [x, yR(za) - 0.02, za], 'liso', MURO);
  gable(XL, ZF, ZR); gable(XL, ZR, ZB);
  gable(XR, ZF, ZR); gable(XR, ZR, ZN);
  gable(XN, ZN, ZB);
  pano('fondo', XL, XN, 6.0, yR(ZB), ZB, 'liso', MURO);
  pano('fondo', XN, XR, 6.0, yR(ZN), ZN, 'liso', MURO);

  // ---------- Roof ----------
  inclinado(EX0, EX1, yR(EZ0), EZ0, 7.4, ZR, 'concreto', CUB);
  inclinado(EX0, XN + 0.08, 7.4, ZR, yR(EZ1), EZ1, 'concreto', CUB);
  inclinado(XN + 0.08, EX1, 7.4, ZR, yR(ZN + 0.08), ZN + 0.08, 'concreto', CUB);
  caja(EX0, EX1, 7.34, 7.44, ZR - 0.13, ZR + 0.13, 'liso', 0x77756f);
  // blue fascias
  caja(EX0, EX1, 6.02, 6.36, EZ0, ZF + 0.02, 'liso', AZUL);
  caja(EX0, XN + 0.08, 6.02, 6.36, ZB - 0.02, EZ1, 'liso', AZUL);
  caja(XN, EX1, yR(ZN) - 0.32, yR(ZN), ZN - 0.02, ZN + 0.08, 'liso', AZUL);
  const alero = (xo, xi, za, zb) => {
    const a = yR(za), b = yR(zb);
    cuad([xo, a - 0.32, za], [xo, b - 0.32, zb], [xo, b, zb], [xo, a, za], 'liso', AZUL);
    cuad([xo, a - 0.32, za], [xo, b - 0.32, zb], [xi, b - 0.32, zb], [xi, a - 0.32, za], 'liso', 0x263c6d);
  };
  alero(EX0, XL, EZ0, ZR); alero(EX0, XL, ZR, EZ1);
  alero(EX1, XR, EZ0, ZR); alero(EX1, XR, ZR, ZN + 0.08);
  alero(XN + 0.08, XN, ZN, EZ1);
  // pale strip under the sloped eave on the side street
  for (const [za, zb] of [[ZF, ZR], [ZR, ZB]]) {
    const x = XL - 0.03;
    cuad([x, yR(za) - 0.5, za], [x, yR(zb) - 0.5, zb], [x, yR(zb) - 0.3, zb], [x, yR(za) - 0.3, za], 'liso', 0xddd3b8);
  }

  // ---------- Helpers for the two street faces ----------
  const bx = (c, a0, a1, y0, y1, d0, d1, m, col) => {
    if (c === 'frente') caja(a0, a1, y0, y1, ZF - d1, ZF - d0, m, col);
    else caja(XL - d1, XL - d0, y0, y1, a0, a1, m, col);
  };
  const plano = c => c === 'frente' ? ZF : XL;

  // blue band between storeys
  caja(XL - 0.06, XR, 2.9, 3.22, ZF - 0.06, ZF + 0.02, 'liso', AZUL);
  caja(XL - 0.06, XL + 0.02, 2.9, 3.22, ZF, ZB, 'liso', AZUL);

  // ---------- Square stone panel joints, interrupted by openings ----------
  const juntas = (c, A0, A1, n, huecos) => {
    const p = plano(c) - 0.008, g = 0.012;
    const cortar = (lo, hi, cortes, fn) => {
      let s = lo;
      cortes.sort((u, v) => u[0] - v[0]);
      for (const [q0, q1] of cortes) {
        if (q0 > s + 0.05) fn(s, Math.min(q0, hi));
        s = Math.max(s, q1);
      }
      if (hi > s + 0.05) fn(s, hi);
    };
    for (const y of [0.95, 1.95, 3.95, 4.7, 5.45]) {
      cortar(A0, A1, huecos.filter(h => y > h[2] && y < h[3]).map(h => [h[0], h[1]]),
        (s, e) => pano(c, s, e, y - g, y + g, p, 'liso', JUNTA));
    }
    for (let i = 1; i < n; i++) {
      const a = A0 + (A1 - A0) * i / n;
      for (const [lo, hi] of [[0, 2.9], [3.22, 6.02]]) {
        cortar(lo, hi, huecos.filter(h => a > h[0] && a < h[1]).map(h => [h[2], h[3]]),
          (s, e) => pano(c, a - g, a + g, s, e, p, 'liso', JUNTA));
      }
    }
  };
  juntas('frente', XL, XR, 12, [
    [1.35, 4.35, 0.95, 2.85], [5.1, 6.7, 0, 2.9], [8.1, 10.6, 0.95, 2.85], [10.9, 13.5, 0.95, 2.85],
    [1.35, 3.95, 4.2, 5.8], [5.5, 7.2, 3.28, 5.9], [9.1, 11.8, 4.2, 5.8]
  ]);
  juntas('izq', ZF, ZB, 19, [
    [0.95, 4.75, 0.95, 2.85], [7.0, 9.5, 0.95, 2.85], [11.8, 15.1, 0, 2.85], [15.7, 18.1, 0, 2.6],
    [1.0, 1.8, 4.0, 5.7], [7.5, 10.3, 4.2, 5.6], [12.2, 15.0, 4.2, 5.6], [16.3, 19.4, 4.2, 5.6]
  ]);

  // ---------- Windows ----------
  const rejas = (c, a0, a1, y0, y1, n) => {
    for (let i = 1; i < n; i++) {
      const y = y0 + (y1 - y0) * i / n;
      bx(c, a0 + 0.03, a1 - 0.03, y - 0.013, y + 0.013, 0.0, 0.085, 'metal', 0xa5a59e);
    }
  };
  const baja = (c, a0, a1, nx) => {
    ventana(c, a0, a1, 1.0, 2.42, plano(c), { vidrio: VID, marco: 0x77776f, nx: nx, ny: 1 });
    rejas(c, a0, a1, 1.0, 2.42, 11);
    bx(c, a0 - 0.12, a1 + 0.12, 2.42, 2.8, 0, 0.27, 'concreto', GRIS);
    bx(c, a0 - 0.05, a1 + 0.05, 0.93, 1.0, 0, 0.1, 'concreto', 0xb7aa8b);
  };
  const alta = (c, a0, a1, y0, y1, nx, ny) => {
    ventana(c, a0, a1, y0, y1, plano(c), { vidrio: 0x5b6364, marco: MARCO, nx: nx, ny: ny });
    rejas(c, a0, a1, y0, y1, 8);
    bx(c, a0 - 0.05, a1 + 0.05, y0 - 0.07, y0, 0, 0.1, 'concreto', 0xb7aa8b);
  };
  // main facade
  baja('frente', 1.5, 4.2, 4);
  baja('frente', 8.25, 10.4, 3);
  baja('frente', 11.05, 13.35, 3);
  alta('frente', 1.35, 3.95, 4.25, 5.8, 4, 2);
  alta('frente', 9.1, 11.8, 4.25, 5.8, 4, 2);
  // side street facade
  baja('izq', 1.1, 4.6, 4);
  baja('izq', 7.15, 9.35, 3);
  alta('izq', 1.0, 1.8, 4.0, 5.7, 1, 3);
  alta('izq', 7.5, 10.3, 4.25, 5.55, 4, 2);
  alta('izq', 12.2, 15.0, 4.25, 5.55, 4, 2);
  alta('izq', 16.3, 19.4, 4.25, 5.55, 4, 2);

  // open casements on the main facade
  const hoja = (xa, xb) => {
    const za = ZF - 0.02, zb = -0.55, y0 = 4.3, y1 = 5.45;
    const q = (s, e, b, t, m, col) => {
      const X = u => xa + (xb - xa) * u, Z = u => za + (zb - za) * u;
      cuad([X(s), b, Z(s)], [X(e), b, Z(e)], [X(e), t, Z(e)], [X(s), t, Z(s)], m, col);
    };
    q(0.07, 0.93, y0 + 0.05, y1 - 0.05, 'vidrio', 0x7d8482);
    q(0, 1, y0, y0 + 0.05, 'metal', BLANCO);
    q(0, 1, y1 - 0.05, y1, 'metal', BLANCO);
    q(0, 0.07, y0, y1, 'metal', BLANCO);
    q(0.93, 1, y0, y1, 'metal', BLANCO);
  };
  hoja(3.95, 4.5);
  hoja(9.1, 8.55);

  // ---------- Recessed main entrance ----------
  ventana('frente', 5.32, 6.48, 0.05, 2.43, 0.6, { vidrio: 0x23282a, marco: 0x55585a, nx: 2, ny: 1 });
  caja(5.3, 6.5, 0, 0.06, 0.02, 0.6, 'concreto', 0x99958b);
  caja(5.22, 5.32, 0, 2.45, ZF - 0.05, 0.6, 'metal', 0x6f7375);
  caja(6.48, 6.58, 0, 2.45, ZF - 0.05, 0.6, 'metal', 0x6f7375);
  caja(5.12, 6.68, 2.42, 2.86, ZF - 0.35, ZF, 'concreto', GRIS);
  bx('frente', 4.8, 5.0, 2.45, 2.65, 0, 0.04, 'liso', 0x3e5a45);
  bx('frente', 6.8, 7.0, 2.45, 2.65, 0, 0.04, 'liso', 0xd9d6cc);

  // ---------- Curador Urbano sign ----------
  caja(5.5, 7.2, 3.28, 5.88, ZF - 0.12, ZF, 'liso', 0x17171a);
  const zs = ZF - 0.13;
  aviso('frente', 5.54, 7.16, 5.46, 5.84, zs, 'Curador Urbano', { fondo: 0x17171a, tinta: 0xf2f2ee });
  aviso('frente', 5.54, 7.16, 3.33, 3.6, zs, 'WWW.CURADURIA4.COM.CO', { fondo: 0x17171a, tinta: 0xd9b26a });
  const cx = 6.35, cy = 4.55, R = 0.74, N = 24;
  for (let i = 0; i < N; i += 2) {
    const pt = k => {
      const a = Math.PI * 2 * k / N;
      return [cx + R * Math.cos(a), cy + R * Math.sin(a), zs - 0.005];
    };
    cuad([cx, cy, zs - 0.005], pt(i), pt(i + 1), pt(i + 2), 'liso', 0xe8cf9b);
  }
  const mapa = (pts, col) => cuad(...pts.map(q => [cx + q[0], cy + q[1], zs - 0.015]), 'liso', col);
  mapa([[-0.24, 0.28], [0.02, 0.62], [0.16, 0.5], [0.0, 0.2]], 0x6e2f1c);
  mapa([[-0.36, -0.08], [-0.24, 0.3], [0.1, 0.24], [0.08, -0.12]], 0x8d3b20);
  mapa([[0.0, 0.24], [0.34, 0.18], [0.36, -0.1], [0.04, -0.14]], 0x5b2718);
  mapa([[-0.32, -0.06], [0.24, -0.08], [0.2, -0.36], [-0.06, -0.3]], 0x74301c);
  mapa([[0.0, -0.28], [0.2, -0.3], [0.12, -0.62], [0.04, -0.6]], 0x4a2116);

  // ---------- Corner details ----------
  caja(0.36, 1.08, 2.9, 3.18, ZF - 0.1, ZF - 0.05, 'liso', 0x2c6a4b);
  pano('frente', 0.42, 0.86, 3.07, 3.1, ZF - 0.105, 'liso', 0xe6ebe4);
  pano('frente', 0.42, 0.76, 2.97, 3.0, ZF - 0.105, 'liso', 0xe6ebe4);
  caja(0.36, 0.62, 5.42, 5.5, ZF - 0.22, ZF, 'metal', 0xc9c7bd);
  caja(0.34, 0.46, 5.32, 5.44, ZF - 0.3, ZF - 0.08, 'metal', 0xe0ded6);
  caja(0.54, 0.66, 5.32, 5.44, ZF - 0.3, ZF - 0.08, 'metal', 0xe0ded6);

  // ---------- Side street doors ----------
  bx('izq', 11.9, 15.0, 0, 2.42, 0, 0.04, 'metal', 0x7f8c99);
  for (let i = 1; i < 12; i++) bx('izq', 11.95, 14.95, i * 0.2 - 0.012, i * 0.2 + 0.012, 0.03, 0.06, 'metal', 0x5f6b77);
  bx('izq', 11.8, 15.1, 2.42, 2.8, 0, 0.27, 'concreto', GRIS);
  bx('izq', 15.8, 18.0, 0, 2.5, 0, 0.05, 'metal', 0xc9ccca);
  for (let i = 1; i < 4; i++) bx('izq', 15.8 + i * 0.55 - 0.015, 15.8 + i * 0.55 + 0.015, 0.05, 2.45, 0.04, 0.07, 'metal', 0x969b9b);

  // ---------- Rear faces (inferred) ----------
  for (const a of [1.4, 5.6]) {
    ventana('fondo', a, a + 2.2, 4.25, 5.55, ZB, { vidrio: VID, marco: MARCO, nx: 3, ny: 1 });
    ventana('fondo', a, a + 2.2, 1.0, 2.4, ZB, { vidrio: VID, marco: MARCO, nx: 3, ny: 1 });
  }
  ventana('fondo', 10.7, 12.6, 4.25, 5.55, ZN, { vidrio: VID, marco: MARCO, nx: 2, ny: 1 });
  ventana('fondo', 10.7, 11.7, 0.05, 2.3, ZN, { vidrio: VID, marco: MARCO, nx: 1, ny: 2 });

  // ---------- Water tank on its plinth ----------
  caja(2.1, 4.3, 6.9, 7.65, 11.0, 12.8, 'liso', BLANCO);
  const tx = 3.2, tz = 11.9, T = 14;
  const aro = (r0, y0, r1, y1, col) => {
    for (let i = 0; i < T; i++) {
      const a = Math.PI * 2 * i / T, b = Math.PI * 2 * (i + 1) / T;
      cuad([tx + r0 * Math.cos(a), y0, tz + r0 * Math.sin(a)], [tx + r0 * Math.cos(b), y0, tz + r0 * Math.sin(b)],
           [tx + r1 * Math.cos(b), y1, tz + r1 * Math.sin(b)], [tx + r1 * Math.cos(a), y1, tz + r1 * Math.sin(a)], 'liso', col);
    }
  };
  aro(0.58, 7.65, 0.72, 8.3, 0x24262a);
  aro(0.78, 8.3, 0.78, 8.4, 0x303338);
  aro(0.72, 8.3, 0.78, 8.3, 0x303338);
  aro(0.78, 8.4, 0.3, 8.55, 0x2a2d31);
  caja(tx - 0.3, tx + 0.3, 8.48, 8.6, tz - 0.3, tz + 0.3, 'liso', 0x24262a);

  // ---------- Razor wire coil above the front eave ----------
  const vueltas = 15, seg = 10, r = 0.27, w = 0.018;
  const hel = k => {
    const a = Math.PI * 2 * k / seg;
    return [0.5 + 4.6 * k / (vueltas * seg), 6.61 + r * Math.sin(a), 0.02 + r * 0.7 * Math.cos(a)];
  };
  for (let k = 0; k < vueltas * seg; k++) {
    const a = hel(k), b = hel(k + 1);
    cuad(a, b, [b[0] + w, b[1] + w, b[2]], [a[0] + w, a[1] + w, a[2]], 'metal', 0xa9acad);
  }
  for (const x of [0.5, 2.0, 3.5, 5.1]) caja(x - 0.02, x + 0.02, 6.3, 6.9, 0.0, 0.04, 'metal', 0x8a8d8e);
  caja(0.5, 5.1, 6.6, 6.615, 0.01, 0.03, 'metal', 0x9a9d9e);
}
