export const medidas = { ancho: 13, fondo: 25, alto: 8.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e4e1, BLANCO2 = 0xd6d6d2, AZUL = 0x2c3a78, AZUL2 = 0x222e63;
  const ROJO = 0xe8434f, TINTA = 0xf2f3f7, VID = 0x3a4448, MARCO = 0xd3d5d4;
  const REJA = 0xc9cdcc, OSC = 0x15181a, GRIS = 0x8b8f90;
  const XA = 4.4, XB = 9.8, ZR = 0.6, ZF = 24.8;

  // ---------- main massing ----------
  caja(0, 13, 0, 7.4, ZR, ZF, 'concreto', BLANCO);

  // projecting bay with really recessed openings: h = [x0, x1, y0, y1]
  const cuerpo = (x0, x1, bajo, alto) => {
    const tramo = (y0, y1, h) => {
      if (!h) { caja(x0, x1, y0, y1, 0, ZR, 'liso', BLANCO); return; }
      caja(x0, h[0], y0, y1, 0, ZR, 'liso', BLANCO);
      caja(h[1], x1, y0, y1, 0, ZR, 'liso', BLANCO);
      if (h[2] > y0) caja(h[0], h[1], y0, h[2], 0, ZR, 'liso', BLANCO);
      if (h[3] < y1) caja(h[0], h[1], h[3], y1, 0, ZR, 'liso', BLANCO);
      caja(h[0], h[1], h[2], h[3], 0.25, ZR, 'liso', BLANCO2);
    };
    tramo(0, 3.4, bajo);
    tramo(3.4, 6.8, alto);
  };
  cuerpo(0, XA, [1.0, 4.0, 0, 3.05], [0.9, 3.8, 4.25, 5.55]);
  cuerpo(XB, 13, [10.45, 11.4, 0, 2.5], [10.55, 12.0, 4.0, 5.4]);

  // ---------- upper windows ----------
  ventana('frente', 0.9, 1.25, 4.25, 5.55, 0.25, {vidrio: VID, marco: MARCO, grosor: 0.05});
  ventana('frente', 1.25, 3.8, 4.25, 5.55, 0.25, {vidrio: VID, marco: MARCO, grosor: 0.05});
  caja(0.82, 3.88, 4.18, 4.25, -0.05, 0.25, 'liso', BLANCO2);
  ventana('frente', 10.55, 12.0, 4.0, 5.4, 0.25, {vidrio: VID, marco: 0x8d9192, grosor: 0.05});
  pano('frente', 11.62, 11.67, 4.03, 5.37, 0.22, 'metal', 0x8d9192);
  caja(10.48, 12.07, 3.93, 4.0, -0.05, 0.25, 'liso', BLANCO2);
  // recessed central strip
  const vc = [[4.42, 4.72], [4.72, 7.02], [7.22, 9.38], [9.38, 9.78]];
  for (const v of vc) ventana('frente', v[0], v[1], 4.3, 5.6, ZR, {vidrio: VID, marco: MARCO, grosor: 0.05});
  caja(7.02, 7.22, 4.25, 5.65, 0.48, ZR, 'liso', BLANCO);
  caja(XA, XB, 5.6, 5.68, 0.48, ZR, 'liso', BLANCO2);
  caja(XA, XB, 6.4, 6.5, 0.5, ZR, 'liso', BLANCO2);

  // ---------- large top sign and parapet ----------
  caja(0, 13, 6.8, 8.2, 0, 0.8, 'concreto', BLANCO2);
  caja(0, 13, 6.8, 8.3, -0.15, 0.02, 'liso', AZUL);
  pano('frente', 0, 13, 6.8, 6.85, -0.165, 'liso', AZUL2);
  pano('frente', 0, 13, 8.25, 8.3, -0.165, 'liso', 0x55608f);

  // ---------- lower sign ----------
  caja(XA, XB, 3.08, 4.25, 0.12, ZR, 'liso', AZUL);

  // ---------- "nueva" logo built from strokes ----------
  const logo = (ox, oy, s, z) => {
    const t = 0.23;
    const q = (a, b, c, d, col) => cuad(
      [ox + a[0] * s, oy + a[1] * s, z], [ox + b[0] * s, oy + b[1] * s, z],
      [ox + c[0] * s, oy + c[1] * s, z], [ox + d[0] * s, oy + d[1] * s, z], 'liso', col);
    const r = (x0, x1, y0, y1) => q([x0, y0], [x1, y0], [x1, y1], [x0, y1], TINTA);
    const arco = (cx, cy, rx, ry, g, a0, a1, n, col) => {
      for (let i = 0; i < n; i++) {
        const a = a0 + (a1 - a0) * i / n, b = a0 + (a1 - a0) * (i + 1) / n;
        const ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
        q([cx + rx * ca, cy + ry * sa], [cx + rx * cb, cy + ry * sb],
          [cx + (rx - g) * cb, cy + (ry - g) * sb], [cx + (rx - g) * ca, cy + (ry - g) * sa], col);
      }
    };
    const P = Math.PI;
    // n
    r(0, t, 0, 1);
    arco(0.425, 0.575, 0.425, 0.425, t, 0, P, 10, TINTA);
    r(0.85 - t, 0.85, 0, 0.575);
    // u
    let x = 1.06;
    r(x, x + t, 0.425, 1);
    arco(x + 0.425, 0.425, 0.425, 0.425, t, P, 2 * P, 10, TINTA);
    r(x + 0.85 - t, x + 0.85, 0, 1);
    // e
    x = 2.08;
    arco(x + 0.46, 0.5, 0.46, 0.5, t * 0.9, 0, 1.75 * P, 16, TINTA);
    r(x + 0.15, x + 0.9, 0.41, 0.58);
    // red v with its dot
    x = 3.06;
    q([x, 1], [x + 0.26, 1], [x + 0.58, 0], [x + 0.34, 0], ROJO);
    q([x + 0.66, 1], [x + 0.92, 1], [x + 0.58, 0], [x + 0.34, 0], ROJO);
    arco(x + 0.46, 0.98, 0.15, 0.15, 0.15, 0, 2 * P, 8, ROJO);
    // a
    x = 4.08;
    arco(x + 0.46, 0.5, 0.46, 0.5, t, 0, 2 * P, 16, TINTA);
    r(x + 0.92 - t, x + 0.92, 0, 1);
  };
  const txt = {fondo: AZUL, tinta: TINTA};

  logo(4.75, 7.36, 0.62, -0.175);
  aviso('frente', 7.2, 7.9, 6.98, 7.27, -0.17, 'eps', txt);
  pano('frente', 1.5, 1.53, 7.1, 8.0, -0.17, 'liso', TINTA);
  aviso('frente', 1.65, 2.95, 7.53, 7.86, -0.17, 'Atención', txt);
  aviso('frente', 1.65, 3.3, 7.18, 7.51, -0.17, 'al Afiliado', txt);
  aviso('frente', 9.2, 12.6, 7.3, 7.72, -0.17, 'gente cuidando gente', txt);

  logo(7.2, 3.6, 0.43, 0.095);
  aviso('frente', 8.9, 9.4, 3.26, 3.5, 0.1, 'eps', txt);
  pano('frente', 4.9, 4.925, 3.3, 4.05, 0.1, 'liso', TINTA);
  aviso('frente', 5.02, 6.05, 3.68, 3.95, 0.1, 'Atención', txt);
  aviso('frente', 5.02, 6.3, 3.39, 3.66, 0.1, 'al Afiliado', txt);

  // ---------- ground floor grilles ----------
  const reja = (x0, x1, y0, y1, p, paso, filas) => {
    const n = Math.max(2, Math.round((x1 - x0) / paso));
    for (let i = 1; i < n; i++) {
      const x = x0 + (x1 - x0) * i / n;
      caja(x - 0.011, x + 0.011, y0, y1, p - 0.05, p, 'metal', REJA);
    }
    for (let j = 1; j < filas; j++) {
      const y = y0 + (y1 - y0) * j / filas;
      caja(x0, x1, y - 0.012, y + 0.012, p - 0.055, p, 'metal', REJA);
    }
  };
  // left shopfront
  const izq = [[1.0, 1.4], [1.4, 3.2], [3.2, 4.0]];
  for (const v of izq) {
    ventana('frente', v[0], v[1], 0.05, 2.42, 0.25, {vidrio: 0x4a5557, marco: MARCO, grosor: 0.05});
    ventana('frente', v[0], v[1], 2.42, 3.05, 0.25, {vidrio: 0x2b3235, marco: MARCO, grosor: 0.05});
    reja(v[0], v[1], 0.05, 2.42, 0.25, 0.15, 6);
    reja(v[0], v[1], 2.42, 3.05, 0.25, 0.15, 3);
  }
  caja(1.0, 4.0, 0, 0.05, 0.1, 0.25, 'metal', GRIS);
  aviso('frente', 1.9, 2.75, 2.6, 2.86, 0.17, 'No 130 61', {fondo: 0x22282b, tinta: 0xffffff});

  // central entrance: grille / open door / grille
  const cen = [[4.42, 6.0], [6.0, 7.75], [7.75, 9.78]];
  for (let k = 0; k < 3; k++) {
    const a = cen[k][0], b = cen[k][1];
    ventana('frente', a, b, 2.4, 3.06, ZR, {vidrio: 0x2b3235, marco: MARCO, grosor: 0.05});
    reja(a, b, 2.4, 3.06, ZR, 0.16, 3);
    if (k !== 1) {
      ventana('frente', a, b, 0.05, 2.4, ZR, {vidrio: 0x465154, marco: MARCO, grosor: 0.05});
      reja(a, b, 0.05, 2.4, ZR, 0.15, 6);
    }
  }
  pano('frente', 6.0, 7.75, 0, 2.4, 0.58, 'liso', OSC);
  ventana('frente', 6.05, 6.8, 0.03, 2.38, 0.57, {vidrio: 0x20282b, marco: 0x9a9fa0, grosor: 0.05});
  caja(XA, XB, 0, 0.05, 0.4, ZR, 'metal', GRIS);
  pano('frente', 6.45, 6.85, 2.58, 2.86, 0.53, 'liso', 0xd8dccb);
  pano('frente', 5.35, 5.8, 1.55, 1.9, 0.53, 'liso', 0xf0f0ec);

  // right side door
  pano('frente', 10.45, 11.4, 0, 2.5, 0.24, 'liso', 0x3b3029);
  caja(10.45, 10.52, 0, 2.5, 0.17, 0.25, 'metal', 0x5a4a40);
  caja(11.33, 11.4, 0, 2.5, 0.17, 0.25, 'metal', 0x5a4a40);
  caja(10.45, 11.4, 2.43, 2.5, 0.17, 0.25, 'metal', 0x5a4a40);
  caja(11.2, 11.25, 1.0, 1.2, 0.18, 0.25, 'metal', 0xb0b0ac);
  pano('frente', 11.6, 11.9, 1.75, 1.95, -0.015, 'liso', 0x2f7d50);

  // meter cabinet, lamps and small wall fixtures
  caja(0.38, 0.75, 1.45, 2.2, -0.06, 0, 'metal', 0xbfc1bd);
  rejilla(0.42, 0.71, 1.8, 2.14, 2, 2, (a, b, c, d) =>
    pano('frente', a + 0.02, b - 0.02, c + 0.02, d - 0.02, -0.07, 'liso', 0x6c7170));
  pano('frente', 0.8, 0.95, 2.3, 2.5, -0.015, 'liso', 0x3f6fb0);
  caja(0.42, 0.48, 5.92, 5.98, -0.25, 0, 'metal', 0x4a4d4f);
  caja(0.33, 0.57, 5.82, 5.98, -0.38, -0.22, 'metal', 0x3c3f41);
  caja(0.95, 1.07, 3.86, 3.98, -0.16, 0, 'liso', 0xc8c8c4);
  caja(10.18, 10.34, 5.62, 5.74, -0.18, 0, 'metal', 0x3c3f41);

  // ---------- roof: perimeter parapets and shallow metal sheets ----------
  caja(0, 0.2, 7.4, 7.95, 0.8, ZF, 'concreto', BLANCO2);
  caja(12.8, 13, 7.4, 7.95, 0.8, ZF, 'concreto', BLANCO2);
  caja(0.2, 12.8, 7.4, 7.95, ZF - 0.2, ZF, 'concreto', BLANCO2);
  techo(0.2, 12.8, 0.8, ZF - 0.2, 7.42, 'concreto', 0x85878a);
  inclinado(0.2, 12.8, 7.85, 0.8, 7.45, 24.2, 'metal', 0x9a9ea0);
  for (let i = 1; i < 21; i++) {
    const x = 0.2 + 12.6 * i / 21;
    cuad([x, 7.44, 0.8], [x, 7.44, 24.2], [x, 7.5, 24.2], [x, 7.9, 0.8], 'metal', 0x858a8c);
  }

  // ---------- plausible rear facade ----------
  rejilla(0.7, 12.3, 4.2, 5.6, 4, 1, (a, b, c, d) =>
    ventana('fondo', a + 0.5, b - 0.5, c, d, ZF, {vidrio: VID, marco: MARCO, nx: 2}));
  rejilla(0.7, 9.4, 1.2, 2.5, 3, 1, (a, b, c, d) =>
    ventana('fondo', a + 0.5, b - 0.5, c, d, ZF, {vidrio: VID, marco: MARCO, nx: 2}));
  caja(10.4, 11.4, 0, 2.3, ZF - 0.02, ZF + 0.05, 'metal', 0x6a6e70);
  caja(0, 13, 3.4, 3.52, ZF - 0.02, ZF + 0.06, 'liso', BLANCO2);
}
