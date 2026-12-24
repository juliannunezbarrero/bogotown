export const medidas = { ancho: 19.5, fondo: 32.2, alto: 9.25 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0x9f988c, LOSA = 0xa39e96, COL = 0x9ba1b0, FASCIA = 0xd2d2d0, SOFITO = 0xa8a296;
  const AZUL = 0x34509c, AZULC = 0x4a69b8, NAVY = 0x1d2446, NAVY2 = 0x25346e, PALIDO = 0xb8bcc6;
  const VID = 0x39434a, MARCO = 0xc3c6ca, BLANCO = 0xe8eaee, CHAPA = 0xb3b8bc, CHAPA2 = 0x8f959b;
  const YS = 5.1, YF = 5.45, YT = 5.95;

  // ---------- main volumes ----------
  caja(4.2, 13.4, 0, YT, 0.3, 8, 'liso', MURO);
  caja(0.9, 4.2, 0, YT, 4.4, 8, 'liso', MURO);
  caja(0.9, 13.4, 0, YT, 8, 25.4, 'liso', MURO);
  caja(13.4, 19, 0, 5.6, 8, 25.4, 'liso', PALIDO);
  caja(0.05, 19, 0, 7.2, 25.4, 32, 'metal', CHAPA);
  techo(4.2, 13.4, 0.3, 8, YT + 0.02, 'metal', 0x8d949c);
  techo(0.9, 13.4, 8, 25.4, YT + 0.02, 'metal', 0x8d949c);
  techo(13.4, 19, 8, 25.4, 5.62, 'metal', 0x9aa0a6);

  // ---------- flared eave ----------
  const E = [[0, 25.4], [0, 5.2], [1.1, 0.5], [4.8, -0.9], [14.1, -0.9], [14.1, 8]];
  const W = [[0.9, 25.4], [0.9, 4.4], [2.55, 2.35], [4.2, 0.3], [13.4, 0.3], [13.4, 8]];
  for (let i = 0; i < 5; i++) {
    const a = E[i], b = E[i + 1], c = W[i + 1], d = W[i];
    cuad([a[0], YF, a[1]], [b[0], YF, b[1]], [b[0], YT, b[1]], [a[0], YT, a[1]], 'liso', FASCIA);
    cuad([d[0], YS, d[1]], [c[0], YS, c[1]], [b[0], YF, b[1]], [a[0], YF, a[1]], 'liso', SOFITO);
    cuad([a[0], YT, a[1]], [b[0], YT, b[1]], [c[0], YT, c[1]], [d[0], YT, d[1]], 'liso', 0xbfc1c3);
  }

  // ---------- blue standing-seam pyramid over the corner entrance ----------
  const ap = [3.2, 9.2, 4.2];
  const B = [[0.05, 8.4], [0.05, 5.2], [1.13, 0.55], [4.75, -0.83], [8, 4], [5, 8.4]];
  for (let i = 0; i < B.length; i++) {
    const a = B[i], b = B[(i + 1) % B.length];
    const A3 = [a[0], YT, a[1]], B3 = [b[0], YT, b[1]];
    const mid = [(b[0] + ap[0]) / 2, (YT + ap[1]) / 2, (b[1] + ap[2]) / 2];
    cuad(A3, B3, mid, ap, 'metal', AZUL);
    const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.sqrt(dx * dx + dz * dz);
    const tf = ((ap[0] - a[0]) * dx + (ap[2] - a[1]) * dz) / (L * L);
    const fx = a[0] + dx * tf, fz = a[1] + dz * tf;
    const n = Math.max(3, Math.round(L / 0.42));
    const ux = dx / L * 0.03, uz = dz / L * 0.03;
    for (let k = 1; k < n; k++) {
      const t = k / n;
      const s = t < tf ? t / tf : (1 - t) / (1 - tf);
      if (!(s > 0.04 && s <= 1)) continue;
      const x = a[0] + dx * t, z = a[1] + dz * t;
      const X = x + (ap[0] - fx) * s, Z = z + (ap[2] - fz) * s, Y = YT + (ap[1] - YT) * s;
      cuad([x - ux, YT + 0.04, z - uz], [x + ux, YT + 0.04, z + uz],
           [X + ux, Y + 0.03, Z + uz], [X - ux, Y + 0.03, Z - uz], 'metal', AZULC);
    }
  }

  // ---------- blue roof edges / parapets ----------
  caja(5, 13.6, YT - 0.05, 6.55, -0.25, 0.1, 'metal', AZUL);
  caja(13.3, 13.6, YT - 0.05, 6.55, 0.1, 8, 'metal', AZUL);
  caja(0.95, 1.25, YT - 0.05, 6.6, 8.2, 25.4, 'metal', AZUL);
  cuad([0.12, YT + 0.02, 8.4], [0.12, YT + 0.02, 25.38], [0.96, 6.6, 25.38], [0.96, 6.6, 8.4], 'metal', AZUL);
  for (let z = 8.8; z < 25.3; z += 0.6)
    cuad([0.12, YT + 0.05, z], [0.12, YT + 0.05, z + 0.05], [0.96, 6.63, z + 0.05], [0.96, 6.63, z], 'metal', AZULC);
  caja(18.7, 19, 5.55, 6.1, 8, 25.4, 'metal', AZUL);
  caja(13.4, 18.7, 5.55, 6.1, 8, 8.3, 'metal', AZUL);

  // ---------- logo and lettering on any plane, m(u, v) => point ----------
  const logo = (m, u, v, s) => {
    const q = (a, b, c, d, col) => cuad(
      m(u + a[0] * s, v + a[1] * s), m(u + b[0] * s, v + b[1] * s),
      m(u + c[0] * s, v + c[1] * s), m(u + d[0] * s, v + d[1] * s), 'liso', col);
    const r = (x0, y0, x1, y1) => q([x0, y0], [x1, y0], [x1, y1], [x0, y1], BLANCO);
    r(0, 0, 1, 0.04); r(0, 0.96, 1, 1); r(0, 0.04, 0.04, 0.96); r(0.96, 0.04, 1, 0.96);
    q([0.5, 0.48], [0.29, 0.72], [0.35, 0.9], [0.5, 0.8], BLANCO);
    q([0.54, 0.48], [0.56, 0.82], [0.73, 0.92], [0.85, 0.74], BLANCO);
    q([0.46, 0.46], [0.27, 0.64], [0.1, 0.52], [0.2, 0.38], BLANCO);
    q([0.5, 0.44], [0.32, 0.27], [0.48, 0.09], [0.66, 0.24], BLANCO);
  };
  const G = {
    F: [[0, 0, .24, 1], [.24, .78, .95, 1], [.24, .4, .8, .6]],
    A: [[0, 0, .24, .85], [.76, 0, 1, .85], [.1, .8, .9, 1], [.24, .28, .76, .46]],
    R: [[0, 0, .24, 1], [.24, .8, .9, 1], [.72, .5, .96, .85], [.24, .38, .85, .56], [.66, 0, .92, .38]],
    M: [[0, 0, .2, .9], [.4, 0, .6, .9], [.8, 0, 1, .9], [.08, .8, .92, 1]],
    T: [[0, .78, 1, 1], [.38, 0, .62, .78]],
    O: [[0, .15, .24, .85], [.76, .15, 1, .85], [.12, .8, .88, 1], [.12, 0, .88, .2]],
    D: [[0, 0, .24, 1], [.24, .8, .85, 1], [.24, 0, .85, .2], [.76, .14, 1, .86]]
  };
  const letras = (m, txt, u0, v0, w, h, sep) => {
    for (let i = 0; i < txt.length; i++) {
      const u = u0 + i * (w + sep);
      for (const g of G[txt[i]])
        cuad(m(u + g[0] * w, v0 + g[1] * h), m(u + g[2] * w, v0 + g[1] * h),
             m(u + g[2] * w, v0 + g[3] * h), m(u + g[0] * w, v0 + g[3] * h), 'liso', BLANCO);
    }
  };

  // ---------- chamfered corner entrance ----------
  const LC = 5.263;
  const P = (s, y, o) => [0.9 + 0.627 * s - 0.779 * o, y, 4.4 - 0.779 * s - 0.627 * o];
  const och = (s0, s1, y0, y1, o, mat, col) =>
    cuad(P(s0, y0, o), P(s1, y0, o), P(s1, y1, o), P(s0, y1, o), mat, col);
  const obox = (s0, s1, y0, y1, o0, o1, mat, col) => {
    och(s0, s1, y0, y1, o1, mat, col);
    cuad(P(s0, y1, o0), P(s1, y1, o0), P(s1, y1, o1), P(s0, y1, o1), mat, col);
    cuad(P(s0, y0, o0), P(s1, y0, o0), P(s1, y0, o1), P(s0, y0, o1), mat, col);
    cuad(P(s0, y0, o0), P(s0, y0, o1), P(s0, y1, o1), P(s0, y1, o0), mat, col);
    cuad(P(s1, y0, o0), P(s1, y0, o1), P(s1, y1, o1), P(s1, y1, o0), mat, col);
  };
  och(0, LC, 0, YS, 0, 'vidrio', VID);
  obox(0.2, LC - 0.2, 4.98, YS, 0, 0.08, 'metal', MARCO);
  obox(0.2, LC - 0.2, 3.8, 3.9, 0, 0.08, 'metal', MARCO);
  obox(0.2, LC - 0.2, 0, 0.08, 0, 0.06, 'metal', MARCO);
  for (const s of [1.45, 2.63, 3.8]) obox(s - 0.035, s + 0.035, 0.05, 3.1, 0, 0.07, 'metal', MARCO);
  obox(LC / 2 - 0.03, LC / 2 + 0.03, 3.9, 5, 0, 0.06, 'metal', MARCO);
  obox(0.2, LC - 0.2, 3.05, 3.85, 0, 0.32, 'liso', NAVY);
  const mC = (u, v) => P(u, v, 0.34);
  logo(mC, 0.45, 3.14, 0.62);
  letras(mC, 'FARMATODO', 1.22, 3.24, 0.32, 0.42, 0.065);
  // promotional panels beside the doors
  for (const s of [0.32, 3.9]) {
    obox(s, s + 1.05, 0.08, 1.75, 0, 0.1, 'liso', 0xf5a81c);
    och(s + 0.12, s + 0.75, 1.2, 1.55, 0.115, 'liso', 0x3a3f9c);
    och(s + 0.15, s + 0.6, 0.5, 1.05, 0.115, 'liso', 0xe2572b);
    och(s + 0.65, s + 0.95, 0.45, 1.1, 0.115, 'liso', 0xd84f9a);
    och(s, s + 1.05, 0.08, 0.28, 0.115, 'liso', 0x24358c);
  }

  // ---------- main facade ----------
  caja(3.95, 4.42, 0, 5.3, 0.0, 0.5, 'liso', COL);
  caja(10.88, 11.25, 0, 5.3, 0.02, 0.4, 'liso', COL);
  caja(13.15, 13.55, 0, 5.3, 0.05, 0.5, 'liso', COL);
  const vf = { vidrio: VID, marco: MARCO, grosor: 0.07, saliente: 0.07 };
  for (let i = 0; i < 2; i++) {
    const a = 4.45 + i * 3.2;
    ventana('frente', a, a + 3.2, 1.5, 3.02, 0.3, vf);
    ventana('frente', a, a + 3.2, 3.02, 5.0, 0.3, vf);
  }
  caja(4.42, 10.88, 1.42, 1.5, 0.18, 0.32, 'metal', MARCO);
  pano('frente', 11.25, 13.15, 0, YS, 0.28, 'liso', LOSA);
  for (let y = 0.85; y < 5; y += 0.85) pano('frente', 11.25, 13.15, y, y + 0.015, 0.265, 'liso', 0x8a857d);
  for (const x of [11.88, 12.51]) pano('frente', x, x + 0.015, 0, YS, 0.265, 'liso', 0x8a857d);

  // roof sign, main facade
  caja(5, 9.9, YT - 0.05, 7.15, -0.65, -0.3, 'liso', NAVY);
  caja(9.9, 11.6, YT - 0.05, 7.15, -0.65, -0.3, 'liso', NAVY2);
  pano('frente', 5.02, 6.2, 5.98, 7.13, -0.665, 'liso', 0x24418f);
  logo((u, v) => [u, v, -0.685], 5.1, 6.05, 1.0);
  aviso('frente', 6.2, 9.88, 6.0, 7.1, -0.67, 'FARMATODO', { fondo: NAVY, tinta: 0xd5d8df });
  aviso('frente', 9.95, 11.55, 6.4, 7.05, -0.67, '24 horas', { fondo: NAVY2, tinta: 0xe0333c });
  aviso('frente', 10.6, 11.5, 6.05, 6.32, -0.67, 'Súper tienda', { fondo: NAVY2, tinta: 0xffffff });

  // ---------- left street facade ----------
  const zc = [4.4, 9.6, 14.8, 20, 25.15];
  for (const z of zc) caja(0.55, 1.0, 0, 5.3, z - 0.22, z + 0.22, 'liso', COL);
  ventana('izq', 4.66, 7.0, 0.25, 3.02, 0.9, vf);
  ventana('izq', 7.0, 9.34, 0.25, 3.02, 0.9, vf);
  ventana('izq', 4.66, 7.0, 3.02, 5.0, 0.9, vf);
  ventana('izq', 7.0, 9.34, 3.02, 5.0, 0.9, vf);
  for (let i = 1; i < 4; i++) {
    const a = zc[i] + 0.25, b = zc[i + 1] - 0.25;
    ventana('izq', a, b, 2.2, 5.0, 0.9, { vidrio: VID, marco: MARCO, grosor: 0.07, saliente: 0.07, nx: 2, ny: 1 });
    caja(0.78, 0.92, 2.12, 2.2, a, b, 'metal', MARCO);
  }
  // roof sign, left facade
  caja(0.25, 0.6, YT - 0.05, 7.15, 10.3, 15.6, 'liso', NAVY);
  caja(0.25, 0.6, YT - 0.05, 7.15, 8.6, 10.3, 'liso', NAVY2);
  pano('izq', 14.42, 15.58, 5.98, 7.13, 0.235, 'liso', 0x24418f);
  logo((u, v) => [0.215, v, 15.5 - u], 0, 6.05, 1.0);
  aviso('izq', 10.33, 14.42, 6.0, 7.1, 0.23, 'FARMATODO', { fondo: NAVY, tinta: 0xe2e4ea });
  aviso('izq', 8.65, 10.25, 6.4, 7.05, 0.23, '24 horas', { fondo: NAVY2, tinta: 0xe0333c });
  aviso('izq', 8.7, 9.6, 6.05, 6.32, 0.23, 'Súper tienda', { fondo: NAVY2, tinta: 0xffffff });

  // ---------- right side: parking entrance ----------
  pano('der', 0.5, 8, 0, YS, 13.42, 'liso', PALIDO);
  ventana('der', 2.0, 6.0, 0.05, 3.05, 13.42, { vidrio: VID, marco: MARCO, grosor: 0.08, saliente: 0.07, nx: 4, ny: 1 });
  ventana('der', 2.0, 6.0, 3.85, 5.0, 13.42, { vidrio: VID, marco: MARCO, nx: 2, ny: 1 });
  caja(13.4, 13.72, 3.05, 3.85, 1.9, 6.1, 'liso', NAVY);
  aviso('der', 2.1, 5.9, 3.12, 3.78, 13.74, 'FARMATODO', { fondo: NAVY, tinta: 0xffffff });
  caja(13.35, 13.75, 0, 5.3, 1.5, 1.88, 'liso', COL);
  caja(13.35, 13.75, 0, 5.3, 6.12, 6.5, 'liso', COL);

  // rear wing facing the parking lot
  pano('frente', 13.42, 19, 0, 0.25, 7.98, 'concreto', 0x8c8e92);
  pano('der', 8, 25.4, 0, 0.25, 19.02, 'concreto', 0x8c8e92);
  pano('der', 9.6, 11.4, 0.1, 2.7, 19.03, 'liso', 0x2563b8);
  ventana('der', 9.6, 13.0, 3.2, 5.0, 19, { vidrio: VID, marco: 0x7d848c, nx: 3, ny: 1 });
  pano('der', 14.4, 18.4, 0, 3.4, 19.03, 'metal', 0xc3c7ca);
  for (let y = 0.2; y < 3.4; y += 0.2) pano('der', 14.4, 18.4, y, y + 0.03, 19.045, 'metal', CHAPA2);
  pano('der', 14.2, 18.6, 3.4, 4.0, 19.045, 'liso', NAVY2);
  pano('der', 20.2, 21.3, 0, 2.3, 19.03, 'metal', 0x6e757d);

  // ---------- corrugated rear block ----------
  for (let y = 0.25; y < 7.1; y += 0.25) {
    pano('izq', 25.45, 32, y, y + 0.05, 0.025, 'metal', CHAPA2);
    pano('der', 25.45, 32, y, y + 0.05, 19.02, 'metal', CHAPA2);
    if (y > 6) pano('frente', 1.3, 18.65, y, y + 0.05, 25.38, 'metal', CHAPA2);
  }
  caja(0.05, 19, 7.15, 7.3, 25.4, 25.55, 'metal', 0xc6cacd);
  caja(0.05, 19, 7.15, 7.3, 31.85, 32, 'metal', 0xc6cacd);
  caja(0.05, 0.2, 7.15, 7.3, 25.55, 31.85, 'metal', 0xc6cacd);
  caja(18.85, 19, 7.15, 7.3, 25.55, 31.85, 'metal', 0xc6cacd);
  pano('fondo', 0.05, 19, 0, 1.2, 32.02, 'concreto', 0x96948f);
  pano('fondo', 8.5, 10.5, 0, 2.4, 32.04, 'metal', 0x6e757d);
  for (let i = 0; i < 3; i++) ventana('fondo', 2 + i * 6, 4 + i * 6, 4.6, 5.6, 32, { vidrio: VID, marco: 0x7d848c, nx: 2, ny: 1 });

  // ---------- rooftop equipment ----------
  for (let i = 0; i < 3; i++) {
    const z = 13 + i * 3.6;
    caja(7, 8.8, YT, 6.9, z, z + 1.6, 'metal', 0xb9bdc0);
    caja(7.3, 8.5, 6.9, 7.0, z + 0.2, z + 1.4, 'metal', 0x555b61);
  }
}
