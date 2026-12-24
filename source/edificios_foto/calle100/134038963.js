export const medidas = { ancho: 8.8, fondo: 21.0, alto: 9.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const VERDE = 0x2b7d4c, VERDE2 = 0x24693f, VERDE3 = 0x1f5a37;
  const AMAR = 0xdba73c, AMAR2 = 0xb98a2e, LETRA = 0xe8bd3c;
  const BLANCO = 0xc9ccce, GRIS = 0x9a9b98, CAFE = 0x3d302a, LAMA = 0x77604f;
  const VID = 0x40525a, OSC = 0x24292b;
  const K = 2.4 / 8.8, M = 0.0193;
  const Zf = (x, d) => K * x + d;      // oblique main facade
  const Xs = (z, e) => M * z + e;      // slightly oblique left side
  const XR = 8.78, ZB = 20.75, XS = 6.9;

  const fr = (x0, x1, y0, y1, d, mat, col) =>
    cuad([x0, y0, Zf(x0, d)], [x1, y0, Zf(x1, d)], [x1, y1, Zf(x1, d)], [x0, y1, Zf(x0, d)], mat, col);
  const la = (z0, z1, y0, y1, e, mat, col) =>
    cuad([Xs(z0, e), y0, z0], [Xs(z1, e), y0, z1], [Xs(z1, e), y1, z1], [Xs(z0, e), y1, z0], mat, col);
  // solid block parallel to the oblique facade
  const bloque = (x0, x1, y0, y1, d0, d1, mat, col, tapa) => {
    fr(x0, x1, y0, y1, d0, mat, col);
    for (const y of [y0, y1]) {
      cuad([x0, y, Zf(x0, d0)], [x1, y, Zf(x1, d0)], [x1, y, Zf(x1, d1)], [x0, y, Zf(x0, d1)], mat, y === y1 && tapa ? tapa : col);
    }
    for (const x of [x0, x1]) {
      cuad([x, y0, Zf(x, d0)], [x, y0, Zf(x, d1)], [x, y1, Zf(x, d1)], [x, y1, Zf(x, d0)], mat, col);
    }
    fr(x0, x1, y0, y1, d1, mat, col);
  };
  // solid block parallel to the left side
  const lado = (z0, z1, y0, y1, e0, e1, mat, col) => {
    la(z0, z1, y0, y1, e0, mat, col);
    la(z0, z1, y0, y1, e1, mat, col);
    for (const y of [y0, y1]) {
      cuad([Xs(z0, e0), y, z0], [Xs(z1, e0), y, z1], [Xs(z1, e1), y, z1], [Xs(z0, e1), y, z0], mat, col);
    }
    for (const z of [z0, z1]) {
      cuad([Xs(z, e0), y0, z], [Xs(z, e1), y0, z], [Xs(z, e1), y1, z], [Xs(z, e0), y1, z], mat, col);
    }
  };

  // ---------- core, party wall, back and roof ----------
  caja(0.95, XR, 0, 8.8, 3.4, 20.7, 'concreto', GRIS);
  pano('fondo', 0.5, XR, 0, 9.1, ZB, 'concreto', 0xb4b4af);
  cuad([0.117, 8.85, Zf(0.117, 0.5)], [XR, 8.85, Zf(XR, 0.5)], [XR, 8.85, ZB], [0.5, 8.85, ZB], 'concreto', 0x8b8d8c);
  caja(8.6, XR, 8.7, 9.1, 3.0, ZB, 'concreto', GRIS);
  caja(0.5, XR, 8.7, 9.1, 20.58, 20.74, 'concreto', GRIS);
  cuad([XR, 0, Zf(XR, 0.7)], [XR, 0, 3.42], [XR, 5.8, 3.42], [XR, 5.8, Zf(XR, 0.7)], 'concreto', GRIS);
  cuad([XR, 5.8, Zf(XR, 0.6)], [XR, 5.8, 3.42], [XR, 9.1, 3.42], [XR, 9.1, Zf(XR, 0.6)], 'concreto', GRIS);
  // low roof elements, hidden behind the parapet
  for (let i = 0; i < 3; i++) caja(3.0, 5.4, 8.8, 9.05, 6 + i * 4.5, 7.4 + i * 4.5, 'metal', 0xaab0b2);
  caja(6.6, 7.6, 8.8, 9.3, 16.5, 17.7, 'metal', 0x9aa0a2);
  // back openings
  ventana('fondo', 1.6, 3.2, 6.3, 7.5, ZB, { vidrio: VID, marco: 0x777777, nx: 2 });
  ventana('fondo', 5.6, 7.2, 6.3, 7.5, ZB, { vidrio: VID, marco: 0x777777, nx: 2 });
  pano('fondo', 3.8, 5.0, 0, 2.3, ZB + 0.03, 'metal', 0x6d7371);

  // ---------- upper volumes: green overhanging fascia ----------
  bloque(0.117, XS, 5.9, 9.4, 0.1, 0.8, 'liso', VERDE, 0x7f9488);
  bloque(XS, XR, 5.8, 9.1, 0.4, 0.75, 'liso', VERDE, 0x7f9488);
  fr(0.117, XS, 9.31, 9.4, 0.075, 'liso', VERDE3);
  fr(XS, XR, 9.02, 9.1, 0.375, 'liso', VERDE3);
  fr(0.117, XS, 5.9, 5.98, 0.075, 'liso', VERDE3);
  fr(XS, XR, 5.8, 5.88, 0.375, 'liso', VERDE3);
  for (const x of [1.15, 2.3, 3.45, 4.6, 5.75]) fr(x, x + 0.02, 5.98, 9.31, 0.085, 'liso', VERDE2);
  fr(0.117, XS, 6.6, 6.62, 0.085, 'liso', VERDE2);
  fr(7.2, 8.6, 6.6, 8.35, 0.37, 'liso', VERDE2);
  for (const x of [7.55, 7.9, 8.25]) fr(x, x + 0.02, 6.6, 8.35, 0.355, 'liso', VERDE3);

  // left side: white upper box
  lado(0.16, ZB, 5.9, 9.4, 0.1, 0.6, 'liso', BLANCO);
  la(0.16, ZB, 9.31, 9.4, 0.075, 'metal', 0x9ea3a5);
  la(0.16, 14, 5.9, 5.99, 0.075, 'metal', 0x9ea3a5);
  for (let z = 5.2; z < 20.5; z += 1.9) la(z, z + 0.025, 5.99, 9.31, 0.085, 'liso', 0xaeb2b4);
  la(5.2, ZB, 7.6, 7.625, 0.085, 'liso', 0xaeb2b4);
  // landscape billboard near the corner
  la(0.6, 4.7, 6.2, 8.8, 0.07, 'metal', 0xd8dcd6);
  la(0.7, 4.6, 6.3, 8.7, 0.055, 'liso', 0x9cba5a);
  const bill = (a, b, c, d, col, e) =>
    cuad([Xs(a[0], e), a[1], a[0]], [Xs(b[0], e), b[1], b[0]], [Xs(c[0], e), c[1], c[0]], [Xs(d[0], e), d[1], d[0]], 'liso', col);
  bill([0.7, 6.3], [4.6, 6.3], [4.6, 7.3], [0.7, 8.1], 0x5b9438, 0.043);
  bill([0.7, 6.3], [4.6, 6.3], [4.6, 6.6], [0.7, 7.3], 0x3f7a30, 0.031);
  bill([1.5, 6.9], [3.4, 6.6], [3.4, 7.0], [1.5, 7.4], 0xd9b640, 0.02);

  // ---------- louvre band ----------
  const xb = 0.516, zb = 0.842;
  fr(xb, XR, 4.7, 5.9, 0.75, 'liso', CAFE);
  la(zb, 14, 4.7, 5.9, 0.55, 'liso', CAFE);
  for (let i = 0; i < 6; i++) {
    const y = 4.74 + i * 0.19;
    bloque(xb, XR, y, y + 0.09, 0.66, 0.75, 'liso', LAMA);
    lado(zb, 14, y, y + 0.09, 0.46, 0.55, 'liso', LAMA);
  }
  for (let i = 0; i <= 10; i++) {
    const x = xb + 0.02 + i * 0.815;
    fr(x, x + 0.05, 4.7, 5.8, 0.645, 'metal', 0x54443a);
  }
  for (let i = 0; i <= 12; i++) {
    const z = zb + 0.02 + i * 1.08;
    la(z, z + 0.05, 4.7, 5.9, 0.445, 'metal', 0x54443a);
  }

  // ---------- main ground floor ----------
  const D = 0.7;
  fr(xb, 2.1, 0, 4.7, D, 'liso', VERDE2);
  fr(2.1, 3.2, 0, 4.7, D, 'liso', AMAR);
  fr(3.2, 5.9, 2.95, 4.7, D, 'liso', AMAR);
  fr(5.9, 6.1, 0, 4.7, D, 'liso', AMAR);
  bloque(6.1, 6.8, 0, 4.7, D - 0.05, D + 0.1, 'liso', VERDE2);
  fr(6.8, XR, 2.95, 4.7, D, 'liso', AMAR);
  // panel joints
  for (const x of [1.3]) fr(x, x + 0.02, 0, 4.7, D - 0.015, 'liso', VERDE3);
  fr(xb, 2.1, 2.3, 2.32, D - 0.015, 'liso', VERDE3);
  for (const x of [3.2, 4.1, 5.0, 7.45, 8.1]) fr(x, x + 0.02, 2.95, 4.7, D - 0.015, 'liso', AMAR2);
  fr(xb, 3.2, 0, 0.15, D - 0.02, 'concreto', 0x6f716d);

  // oblique shop windows
  const vitrina = (x0, x1, n) => {
    const y0 = 0.3, y1 = 2.95;
    bloque(x0, x1, 0, y0, D, D + 0.15, 'liso', VERDE3);
    fr(x0, x1, y0, y1, D + 0.08, 'vidrio', VID);
    fr(x0, x1, y1 - 0.42, y1 - 0.06, D + 0.06, 'liso', 0x7fae45);
    for (let i = 0; i < n * 3; i++) {
      const w = (x1 - x0) / (n * 3), a = x0 + i * w;
      fr(a + w * 0.15, a + w * 0.7, y1 - 0.42 + (i % 2) * 0.1, y1 - 0.2 + (i % 2) * 0.1, D + 0.05, 'liso', i % 2 ? 0xc6cf62 : 0x3f8040);
    }
    for (let i = 0; i <= n; i++) {
      const x = x0 + (x1 - x0 - 0.06) * i / n;
      bloque(x, x + 0.06, y0, y1, D, D + 0.1, 'metal', 0x3a4240);
    }
    bloque(x0, x1, y1 - 0.07, y1, D, D + 0.1, 'metal', 0x3a4240);
    bloque(x0, x1, y0, y0 + 0.06, D, D + 0.1, 'metal', 0x3a4240);
  };
  vitrina(3.2, 4.55, 2);
  vitrina(6.8, XR, 3);
  // posters on the glass and pillar
  fr(3.4, 3.7, 1.75, 2.3, D + 0.05, 'liso', 0xd8d84e);
  fr(4.05, 4.35, 1.7, 2.25, D + 0.05, 'liso', 0xe9ebe6);
  fr(7.0, 7.3, 1.6, 2.1, D + 0.05, 'liso', 0xe9ebe6);
  fr(7.62, 7.95, 1.75, 2.3, D + 0.05, 'liso', 0xe9ebe6);
  fr(8.25, 8.6, 1.65, 2.2, D + 0.05, 'liso', 0xdfe6e4);
  fr(6.28, 6.62, 1.7, 2.15, D - 0.07, 'liso', 0xe6e0a0);

  // recessed entrance with rolled shutter
  const xd0 = 4.55, xd1 = 5.9, zp = 2.45;
  pano('frente', xd0, xd1, 0, 2.95, zp + 0.02, 'liso', OSC);
  ventana('frente', xd0 + 0.02, xd1 - 0.02, 0.02, 2.35, zp, { vidrio: 0x2f3b40, marco: 0x59605f, nx: 2, saliente: 0.05 });
  caja(xd0, xd1, 2.38, 2.95, zp - 0.1, zp + 0.02, 'metal', 0x8f9593);
  for (let i = 0; i < 4; i++) pano('frente', xd0, xd1, 2.46 + i * 0.12, 2.49 + i * 0.12, zp - 0.115, 'metal', 0x686e6c);
  for (const x of [xd0, xd1]) {
    cuad([x, 0, Zf(x, D)], [x, 0, zp + 0.02], [x, 2.95, zp + 0.02], [x, 2.95, Zf(x, D)], 'liso', x === xd0 ? 0x3a4240 : AMAR2);
  }
  cuad([xd0, 2.95, Zf(xd0, D)], [xd1, 2.95, Zf(xd1, D)], [xd1, 2.95, zp + 0.02], [xd0, 2.95, zp + 0.02], 'liso', AMAR2);

  // ---------- left side ground floor ----------
  const E = 0.5;
  la(zb, 3.3, 0, 4.7, E, 'liso', AMAR);
  la(3.3, 6.0, 0, 4.7, E, 'liso', VERDE2);
  la(6.0, 8.8, 0, 4.7, E, 'liso', AMAR);
  la(8.8, 14, 0, 4.7, E, 'ladrillo', 0x9a5a3c);
  for (const z of [2.05, 7.4]) la(z, z + 0.02, 0, 4.7, E - 0.015, 'liso', AMAR2);
  la(4.65, 4.67, 0, 4.7, E - 0.015, 'liso', VERDE3);
  la(zb, 14, 0, 0.15, E - 0.025, 'concreto', 0x6f716d);
  // green side gate with yellow emblem
  lado(10.4, 12.8, 0, 3.1, E - 0.06, E + 0.05, 'liso', VERDE2);
  la(11.58, 11.61, 0, 3.1, E - 0.075, 'liso', VERDE3);
  const discoLado = (cz, cy, r, e, col) => {
    for (let i = 0; i < 6; i++) {
      const p = [[Xs(cz, e), cy, cz]];
      for (let j = 0; j < 3; j++) {
        const t = (i * 2 + j) * Math.PI / 6, z = cz + r * Math.cos(t);
        p.push([Xs(z, e), cy + r * Math.sin(t), z]);
      }
      cuad(p[0], p[1], p[2], p[3], 'liso', col);
    }
  };
  discoLado(11.6, 1.95, 0.6, E - 0.09, LETRA);
  discoLado(11.6, 1.95, 0.46, E - 0.105, VERDE2);
  la(11.35, 11.85, 1.8, 2.1, E - 0.12, 'liso', LETRA);
  // rear white section, flush with the upper box
  lado(14, ZB, 0, 5.9, 0.1, 0.6, 'liso', BLANCO);
  for (let z = 14.7; z < 20.5; z += 1.9) la(z, z + 0.025, 0, 5.9, 0.085, 'liso', 0xaeb2b4);
  la(14, ZB, 3.0, 3.025, 0.085, 'liso', 0xaeb2b4);
  la(14, ZB, 0, 0.3, 0.08, 'concreto', 0x858783);

  // ---------- raised sign, parallel to the oblique facade ----------
  const G = {
    Z: [[0, 1, 1, 1], [1, 1, 0, 0], [0, 0, 1, 0]],
    A: [[0, 0, 0.5, 1], [0.5, 1, 1, 0], [0.2, 0.3, 0.8, 0.3]],
    P: [[0, 0, 0, 1], [0, 1, 1, 1], [1, 1, 1, 0.45], [1, 0.45, 0, 0.45]],
    T: [[0, 1, 1, 1], [0.5, 1, 0.5, 0]],
    O: [[0, 0, 0, 1], [0, 1, 1, 1], [1, 1, 1, 0], [1, 0, 0, 0]],
    C: [[1, 1, 0, 1], [0, 1, 0, 0], [0, 0, 1, 0]],
    M: [[0, 0, 0, 1], [0, 1, 0.5, 0.35], [0.5, 0.35, 1, 1], [1, 1, 1, 0]],
    E: [[0, 0, 0, 1], [0, 1, 1, 1], [0, 0.5, 0.8, 0.5], [0, 0, 1, 0]],
    R: [[0, 0, 0, 1], [0, 1, 1, 1], [1, 1, 1, 0.5], [1, 0.5, 0, 0.5], [0.45, 0.5, 1, 0]],
    D: [[0, 0, 0, 1], [0, 1, 0.75, 1], [0.75, 1, 1, 0.7], [1, 0.7, 1, 0.3], [1, 0.3, 0.75, 0], [0.75, 0, 0, 0]]
  };
  const trazo = (ax, ay, bx, by, t, d, col) => {
    const L = Math.sqrt((bx - ax) * (bx - ax) + (by - ay) * (by - ay));
    const ux = (bx - ax) / L * t / 2, uy = (by - ay) / L * t / 2;
    const P = (x, y) => [x, y, Zf(x, d)];
    cuad(P(ax - ux - uy, ay - uy + ux), P(ax - ux + uy, ay - uy - ux),
         P(bx + ux + uy, by + uy - ux), P(bx + ux - uy, by + uy + ux), 'liso', col);
  };
  const texto = (s, x0, x1, y0, y1, t, hueco, d, col) => {
    const w = (x1 - x0 + hueco) / s.length;
    for (let i = 0; i < s.length; i++) {
      const a = x0 + i * w + t / 2, gw = w - hueco - t, b = y0 + t / 2, gh = y1 - y0 - t;
      for (const q of G[s[i]]) trazo(a + q[0] * gw, b + q[1] * gh, a + q[2] * gw, b + q[3] * gh, t, d, col);
    }
  };
  texto('ZAPATOCA', 2.29, 5.89, 6.71, 7.86, 0.13, 0.07, 0.065, 0x4b4a22);
  texto('ZAPATOCA', 2.25, 5.85, 6.75, 7.9, 0.13, 0.07, 0.04, LETRA);
  texto('MERCADO', 3.22, 5.12, 8.13, 8.53, 0.065, 0.06, 0.065, 0x4b4a22);
  texto('MERCADO', 3.2, 5.1, 8.15, 8.55, 0.065, 0.06, 0.04, LETRA);
  fr(2.6, 5.8, 7.98, 8.05, 0.04, 'liso', LETRA);

  // round logo
  const disco = (cx, cy, r, d, col) => {
    for (let i = 0; i < 10; i++) {
      const p = [[cx, cy, Zf(cx, d)]];
      for (let j = 0; j < 3; j++) {
        const t = (i * 2 + j) * Math.PI / 10, x = cx + r * Math.cos(t);
        p.push([x, cy + r * Math.sin(t), Zf(x, d)]);
      }
      cuad(p[0], p[1], p[2], p[3], 'liso', col);
    }
  };
  disco(1.67, 7.57, 0.46, 0.07, 0x4b4a22);
  disco(1.64, 7.6, 0.46, 0.055, LETRA);
  disco(1.64, 7.6, 0.37, 0.04, 0x5d7a3a);
  texto('M', 1.41, 1.87, 7.4, 7.8, 0.085, 0, 0.025, LETRA);
}
