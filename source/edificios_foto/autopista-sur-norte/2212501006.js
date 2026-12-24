export const medidas = { ancho: 29.6, fondo: 52.3, alto: 13 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AM = 0xdcb51e, AM2 = 0xd2aa1b, JUNTA = 0xa98a1c, MANCHA = 0xbb981d;
  const BANDA = 0xb99b2b, OCRE = 0xcf9a22, BLANCO = 0xd3d4ce, GRIS = 0x8b8d8a;
  const V1 = 0x4a5452, V2 = 0x5c686a, V3 = 0x6d797c, ACERO = 0xb4b8b8;
  const X = 28.9;      // right-hand plane of upper floors
  const XG = 28.4;     // right-hand plane of ground floor
  const ZG = 0.5;      // ground floor glass plane (recessed)
  const ZV = 22;       // end of the glazed part of the side
  const ZM = 38;       // end of the main volume
  const ZF = 52.1;     // back wall
  const Y1 = 3.0, Y2 = 6.2, Y3 = 8.7, YR = 9.3, YT = 12.95;

  // ---------- Massing ----------
  caja(0.2, XG - 0.05, 0, Y1, ZG + 0.05, ZV, 'liso', 0x55574f);
  caja(0.2, X - 0.05, Y1, Y3, 0.05, ZV, 'liso', 0x6a6c66);
  caja(0.2, X, Y3, YR, 0.3, ZV, 'liso', AM);
  caja(0.2, X, 0, YR, ZV, ZM, 'liso', AM);
  caja(0, 0.2, 0, Y1, ZG, ZM, 'concreto', 0xc9c8c0);
  caja(0, 0.2, Y1, YR, 0.05, ZM, 'concreto', 0xc9c8c0);
  caja(0, X, 0, 9.6, ZM, ZF, 'liso', AM2);
  // rear box cantilevered over the side street
  caja(X, 29.6, 3.2, 9.8, 40, ZF, 'liso', AM);
  cuad([X, 3.2, 40], [29.6, 3.2, 40], [29.6, 3.2, ZF], [X, 3.2, ZF], 'liso', MANCHA);
  // soffits under the upper floors
  cuad([0, 2.99, 0], [X, 2.99, 0], [X, 2.99, 0.6], [0, 2.99, 0.6], 'liso', OCRE);
  cuad([XG - 0.1, 2.99, 0.6], [X, 2.99, 0.6], [X, 2.99, ZV], [XG - 0.1, 2.99, ZV], 'liso', OCRE);

  // ---------- Upper glass, front and right ----------
  const NF = 16, NS = 12, pf = X / NF, ps = ZV / NS;
  const pisos = [[Y1 + 0.3, Y2, V2], [Y2 + 0.3, Y3, V3]];
  const colF = [0.15, 7.2, 14.4, 21.9, 28.3];
  const colS = [0.6, 5.5, 11, 16.5, 21.6];
  for (const [a, b, col] of pisos) {
    pano('frente', 0, X, a, b, 0, 'vidrio', col);
    pano('der', 0, ZV, a, b, X, 'vidrio', col);
    // pale structural columns showing right behind the frameless glass
    for (const c of colF) pano('frente', c, c + 0.38, a, b, -0.012, 'liso', BLANCO);
    for (const c of colS) pano('der', c - 0.19, c + 0.19, a, b, X + 0.012, 'liso', BLANCO);
    const m = (a + b) / 2;
    for (let i = 0; i <= NF; i++) {
      const x = Math.min(X - 0.03, Math.max(0.03, i * pf));
      pano('frente', x - 0.015, x + 0.015, a, b, -0.02, 'metal', 0x9aa3a3);
      if (i > 0 && i < NF) for (const y of [a + 0.12, m, b - 0.12])
        caja(x - 0.1, x + 0.1, y - 0.035, y + 0.035, -0.06, 0.02, 'metal', ACERO);
    }
    for (let i = 1; i <= NS; i++) {
      const z = Math.min(ZV - 0.03, i * ps);
      pano('der', z - 0.015, z + 0.015, a, b, X + 0.02, 'metal', 0x9aa3a3);
      if (i < NS) for (const y of [a + 0.12, m, b - 0.12])
        caja(X - 0.02, X + 0.06, y - 0.035, y + 0.035, z - 0.1, z + 0.1, 'metal', ACERO);
    }
  }
  // yellow slab bands
  for (const y of [Y1, Y2]) {
    caja(0, X + 0.1, y, y + 0.3, -0.1, 0.1, 'liso', BANDA);
    caja(X - 0.1, X + 0.1, y, y + 0.3, 0.1, ZV, 'liso', BANDA);
    pano('frente', 0, X + 0.1, y, y + 0.06, -0.11, 'liso', 0x8d7a2c);
    pano('der', -0.1, ZV, y, y + 0.06, X + 0.11, 'liso', 0x8d7a2c);
    for (let i = 1; i < NF; i++)
      caja(i * pf - 0.09, i * pf + 0.09, y + 0.12, y + 0.2, -0.15, -0.1, 'metal', ACERO);
  }

  // ---------- Ground floor, front ----------
  const cols = [0, 7.1, 14.5, 18.4, 22.8, XG - 0.35];
  caja(0, XG, 2.72, Y1, ZG - 0.1, ZG + 0.1, 'liso', OCRE);
  for (const c of cols) caja(c, c + 0.35, 0, 2.75, ZG - 0.12, ZG + 0.1, 'liso', OCRE);
  for (let i = 0; i < 5; i++) {
    const a = cols[i] + 0.35, b = cols[i + 1];
    if (i === 2) continue;
    caja(a, b, 0, 0.2, ZG - 0.1, ZG + 0.1, 'liso', OCRE);
    ventana('frente', a, b, 0.2, 2.72, ZG, {
      vidrio: V1, marco: 0xb98d25, grosor: 0.05, saliente: 0.04, nx: 1, ny: 1
    });
    const n = Math.max(2, Math.round((b - a) / 1.8));
    for (let k = 1; k < n; k++) {
      const x = a + (b - a) * k / n;
      pano('frente', x - 0.012, x + 0.012, 0.25, 2.67, ZG - 0.045, 'metal', 0x8f9797);
      for (const y of [0.35, 1.45, 2.57])
        caja(x - 0.09, x + 0.09, y - 0.03, y + 0.03, ZG - 0.08, ZG + 0.02, 'metal', ACERO);
    }
  }
  // white column faces beside two of the yellow posts
  pano('frente', 7.45, 7.65, 0.2, 2.72, ZG - 0.05, 'liso', BLANCO);
  pano('frente', 22.6, 22.8, 0.2, 2.72, ZG - 0.05, 'liso', BLANCO);

  // entrance: frameless double door with side lights
  const d0 = 14.85, d1 = 18.4;
  caja(d0, d1, 0, 0.06, ZG - 0.1, ZG + 0.1, 'metal', 0x77797a);
  ventana('frente', d0, d1, 0.06, 2.72, ZG, {
    vidrio: 0x3f4846, marco: 0x77756a, grosor: 0.05, saliente: 0.04, nx: 1, ny: 1
  });
  const dc = (d0 + d1) / 2;
  for (const x of [d0 + 0.3, dc, d1 - 0.3]) {
    pano('frente', x - 0.015, x + 0.015, 0.08, 2.68, ZG - 0.045, 'metal', 0x9aa0a0);
    for (const y of [0.2, 2.5])
      caja(x - 0.1, x + 0.1, y - 0.04, y + 0.04, ZG - 0.08, ZG + 0.02, 'metal', ACERO);
  }
  // round emblem on the door
  const R0 = 0.33, R1 = 0.4, cy = 1.35, ze = ZG - 0.06;
  for (let i = 0; i < 16; i++) {
    const t = i * Math.PI / 8, u = (i + 1) * Math.PI / 8;
    cuad([dc + R0 * Math.cos(t), cy + R0 * Math.sin(t), ze],
         [dc + R1 * Math.cos(t), cy + R1 * Math.sin(t), ze],
         [dc + R1 * Math.cos(u), cy + R1 * Math.sin(u), ze],
         [dc + R0 * Math.cos(u), cy + R0 * Math.sin(u), ze], 'liso', 0xe2e2da);
  }
  for (const s of [-1, 1]) {
    pano('frente', dc + s * 0.11 - 0.07, dc + s * 0.11 + 0.07, cy - 0.08, cy + 0.12, ze, 'liso', 0xe2e2da);
    caja(dc + s * 0.52 - 0.02, dc + s * 0.52 + 0.02, 0.9, 1.8, ZG - 0.1, ZG, 'metal', 0xc4c7c7);
  }
  pano('frente', dc - 0.08, dc + 0.08, cy + 0.36, cy + 0.5, ze, 'liso', 0xe2e2da);
  caja(dc - 0.2, dc + 0.2, 2.8, 2.95, ZG - 0.16, ZG - 0.08, 'metal', 0x3c3a32);

  // ---------- Ground floor, right side ----------
  caja(XG - 0.1, XG + 0.1, 2.72, Y1, ZG, ZV, 'liso', OCRE);
  caja(XG - 0.1, XG + 0.1, 0, 0.2, ZG, ZV, 'liso', OCRE);
  caja(XG - 0.1, XG + 0.12, 0, 2.75, ZG - 0.12, ZG + 0.3, 'liso', OCRE);
  const zs = [0.8, 5.5, 11, 16.5, ZV];
  for (let i = 0; i < 4; i++) {
    const a = zs[i] + (i ? 0.18 : 0), b = zs[i + 1] - (i < 3 ? 0.18 : 0);
    ventana('der', a, b, 0.2, 2.72, XG, {
      vidrio: V1, marco: 0xb98d25, grosor: 0.05, saliente: 0.04, nx: 1, ny: 1
    });
    if (i < 3) caja(XG - 0.1, XG + 0.06, 0.2, 2.72, b, b + 0.36, 'liso', BLANCO);
    for (let k = 1; k < 3; k++) {
      const z = a + (b - a) * k / 3;
      pano('der', z - 0.012, z + 0.012, 0.25, 2.67, XG + 0.045, 'metal', 0x8f9797);
      for (const y of [0.35, 1.45, 2.57])
        caja(XG - 0.02, XG + 0.08, y - 0.03, y + 0.03, z - 0.09, z + 0.09, 'metal', ACERO);
    }
  }

  // ---------- Tall yellow panelled crown ----------
  const YJ = 10.85;
  const jit = [0, 0.03, 0.01, 0.05, 0.02, 0, 0.04, 0.02, 0.05, 0.01];
  const NP = 24, w = X / NP;
  for (let i = 0; i < NP; i++) {
    const a = i * w, b = a + w;
    caja(a, b, Y3, YT + jit[i % 10], 0, 0.3, 'liso', i % 5 === 2 ? AM2 : AM);
    if (i) pano('frente', a - 0.014, a + 0.014, Y3, YT, -0.012, 'liso', JUNTA);
  }
  pano('frente', 0, X, YJ - 0.14, YJ, -0.008, 'liso', MANCHA);
  pano('frente', 0, X, YJ - 0.02, YJ + 0.02, -0.016, 'liso', JUNTA);
  pano('frente', 0, X, Y3, Y3 + 0.08, -0.016, 'liso', 0x8d7a2c);
  // small holes and chipped panels
  for (const [x, y, s] of [[7.9, 12.1, 0.07], [9.75, 12.55, 0.1], [12.2, 11.5, 0.05],
    [15.6, 12.0, 0.06], [16.1, 12.3, 0.05], [16.1, 11.85, 0.07], [15.9, 11.45, 0.05], [24, 11.1, 0.05]])
    pano('frente', x - s, x + s, y - s, y + s, -0.02, 'liso', 0xe6e7e4);

  // right side crown, with its missing upper panel
  const ZS = 31, NL = 25, wl = (ZS - 0.3) / NL, HUECO = 11;
  for (let i = 0; i < NL; i++) {
    const a = 0.3 + i * wl, b = a + wl;
    caja(X - 0.25, X, Y3, i === HUECO ? YJ : YT + jit[(i * 3) % 10], a, b, 'liso', i % 6 === 4 ? AM2 : AM);
    if (i) pano('der', a - 0.014, a + 0.014, Y3, i === HUECO || i === HUECO + 1 ? YJ : YT, X + 0.012, 'liso', JUNTA);
    if (i === HUECO) {
      for (const z of [a, b - 0.08]) caja(X - 0.2, X - 0.1, YJ, YT, z, z + 0.08, 'metal', 0x4a4c4c);
      for (const y of [YJ + 0.65, YJ + 1.35, YT - 0.08])
        caja(X - 0.2, X - 0.1, y, y + 0.07, a, b, 'metal', 0x4a4c4c);
    }
  }
  pano('der', 0, ZS, YJ - 0.14, YJ, X + 0.008, 'liso', MANCHA);
  pano('der', 0, ZV, Y3, Y3 + 0.08, X + 0.016, 'liso', 0x8d7a2c);
  // left party-wall parapet
  caja(0, 0.25, YR, YT, 0.3, ZS, 'liso', AM2);
  // sloping ends of both parapets
  const YE = 10.3;
  for (const [a, b] of [[0, 0.25], [X - 0.25, X]]) {
    for (const x of [a, b])
      cuad([x, YR, ZS], [x, YR, ZM], [x, YE, ZM], [x, YT, ZS], 'liso', AM);
    inclinado(a, b, YT, ZS, YE, ZM, 'liso', AM2);
  }
  caja(0, X, YR, YE, ZM - 0.25, ZM, 'liso', AM2);

  // ---------- Blind side wall towards the back ----------
  caja(X, X + 0.15, 0, 8.6, ZV, ZV + 0.45, 'liso', AM);
  caja(X, X + 0.15, 0, 8.6, 25.6, 26, 'liso', AM2);
  for (let z = 28; z < ZM; z += 2.5)
    pano('der', z - 0.012, z + 0.012, 0, YR, X + 0.012, 'liso', JUNTA);
  // blocked opening outlined on the wall
  caja(X, X + 0.08, 0, 3.6, 29.2, 29.35, 'liso', MANCHA);
  caja(X, X + 0.08, 0, 3.6, 32, 32.15, 'liso', MANCHA);
  caja(X, X + 0.08, 3.6, 3.75, 29.2, 32.15, 'liso', MANCHA);
  pano('der', 0.0 + ZV + 0.45, ZF, 0, 0.35, X + 0.02, 'concreto', 0xa58a35);
  // service gate below the rear box
  pano('der', 43, 46.2, 0, 2.8, X + 0.03, 'metal', 0xa88b2a);
  for (let y = 0.4; y < 2.8; y += 0.4)
    pano('der', 43, 46.2, y, y + 0.03, X + 0.04, 'metal', 0x7d6a26);
  for (let z = 42.4; z < ZF - 1; z += 2.4)
    pano('der', z - 0.012, z + 0.012, 3.2, 9.8, 29.59 + 0.005, 'liso', JUNTA);

  // ---------- Roofs ----------
  techo(0.25, X - 0.25, 0.3, ZM - 0.25, YR + 0.03, 'concreto', GRIS);
  const ra = 1.5, rb = 27.4, z0 = 2.5, zm = 16.5, z1 = 30.5, ye = 9.7, yc = 11.2;
  inclinado(ra, rb, ye, z0, yc, zm, 'metal', 0xa3a7a6);
  inclinado(ra, rb, yc, zm, ye, z1, 'metal', 0x9a9e9d);
  pano('frente', ra, rb, YR, ye, z0, 'metal', 0x8c908f);
  pano('fondo', ra, rb, YR, ye, z1, 'metal', 0x8c908f);
  for (const x of [ra, rb]) {
    cuad([x, YR, z0], [x, YR, zm], [x, yc, zm], [x, ye, z0], 'metal', 0x8c908f);
    cuad([x, YR, zm], [x, YR, z1], [x, ye, z1], [x, yc, zm], 'metal', 0x8c908f);
  }
  techo(0.1, X - 0.1, ZM + 0.05, ZF - 0.1, 9.63, 'concreto', GRIS);
  caja(6, 8.2, 9.6, 10.7, 43, 45, 'metal', 0xa9adab);
  caja(10, 12.2, 9.6, 10.7, 43, 45, 'metal', 0xa9adab);

  // ---------- Back wall (inferred) ----------
  rejilla(2, 27, 4.4, 8.4, 6, 2, (a, b, c, d) => {
    ventana('fondo', a, b, c, d, ZF, { vidrio: V2, marco: 0x777a78, nx: 2, ny: 1 });
  }, { margenX: 0.9, margenY: 0.45 });
  pano('fondo', 4, 8, 0, 3.2, ZF + 0.02, 'metal', 0x858987);
  for (let y = 0.4; y < 3.2; y += 0.4)
    pano('fondo', 4, 8, y, y + 0.03, ZF + 0.03, 'metal', 0x666a69);
  pano('fondo', 12, 13.1, 0, 2.2, ZF + 0.02, 'metal', 0x6d716f);
}
