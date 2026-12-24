export const medidas = { ancho: 12.1, fondo: 25.1, alto: 14.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 12.1, XB = 7.6, ZB = 19, ZF = 25.1;
  const BANDA = 0xbab7ad, PANEL = 0xc6c5bf, COL = 0xb0aea3, LAD = 0x8c5140, NEGRO = 0x1d1f21;
  const CAP = 0x55564f, MURO = 0xa7a398, BEIGE = 0x8b857a, MACETA = 0x34383c, MADERA = 0x4b2a20;

  // ---------- Massing ----------
  caja(0, XB, 0, 10.9, 0.15, ZB, 'concreto', MURO);
  caja(XB, W, 0, 10.9, 1.5, ZB, 'concreto', MURO);
  caja(XB, W, 0, 3.0, 0.3, 1.5, 'concreto', BEIGE);
  caja(0, W, 0, 3.2, ZB, ZF, 'concreto', MURO);
  techo(0.2, W - 0.2, 0.3, ZB - 0.2, 10.92, 'concreto', 0x77746c);
  techo(0.2, W - 0.2, ZB, ZF - 0.2, 3.22, 'concreto', 0x77746c);

  // ---------- Left bay: slab bands ----------
  caja(0, XB, 5.45, 5.8, -0.2, 0.15, 'concreto', BANDA);
  caja(0, XB, 8.1, 8.45, -0.2, 0.15, 'concreto', BANDA);
  caja(0, XB, 10.65, 11.02, -0.2, 0.15, 'concreto', BANDA);
  caja(0, XB, 11.02, 11.22, -0.27, 0.2, 'concreto', CAP);

  // brick sill bottom, window bottom, window top
  const pisos = [[3.1, 4.0, 5.45], [5.8, 6.55, 8.1], [8.45, 9.2, 10.65]];
  const vanos = [[0.3, 3.15], [4.7, 7.25]];
  pisos.forEach((f, n) => {
    const b = f[0], v = f[1], t = f[2];
    caja(0, 0.3, b, t, -0.03, 0.15, 'concreto', COL);
    caja(3.15, 4.7, b, t, -0.03, 0.15, 'concreto', PANEL);
    caja(7.25, XB, b, t, -0.03, 0.15, 'concreto', COL);
    vanos.forEach((h, k) => {
      const a = h[0], c = h[1], m = a + (c - a) * 0.34;
      caja(a, c, b, v, 0.04, 0.15, 'ladrillo', LAD);
      caja(a, c, v - 0.05, v, 0.0, 0.15, 'concreto', 0x6d5a50);
      const claro = n === 0 ? (k === 0 ? 0xb9bdbd : 0x4a4f52) : (k === 0 ? 0x65727c : 0xa9b0b4);
      const chico = n === 0 ? claro : (n === 1 ? (k === 0 ? 0xb4b8b8 : 0x566c8c) : 0x7d8890);
      ventana('frente', a, m, v, t, 0.15, {vidrio: chico, marco: NEGRO, grosor: 0.08});
      ventana('frente', m, c, v, t, 0.15, {vidrio: claro, marco: NEGRO, grosor: 0.08});
      if (n === 0) {
        // blinds / horizontal security bars
        for (let i = 1; i < 9; i++) {
          const y = v + i * (t - v) / 9;
          caja(a + 0.05, c - 0.05, y - 0.012, y + 0.012, 0.08, 0.15, 'metal', k === 0 ? 0x8e9292 : 0xc9cbca);
        }
      }
      // window planters
      if (n > 0 || k === 1) {
        const p0 = k === 0 ? 0.4 : 5.75, p1 = k === 0 ? 1.95 : 7.2;
        const y0 = n === 0 ? 3.1 : b;
        caja(p0, p1, y0, y0 + 0.33, -0.18, 0.06, 'liso', MACETA);
        for (let i = 0; i < 7; i++) {
          const x = p0 + 0.06 + i * (p1 - p0 - 0.12) / 7;
          const alto = (k === 0 ? 0.28 : 0.12) + ((i * 3) % 4) * 0.045;
          caja(x, x + 0.15, y0 + 0.33, y0 + 0.33 + alto, -0.13, 0.01, 'liso',
            k === 0 ? (i % 2 ? 0x8d8a45 : 0x6e7a3a) : (i % 2 ? 0x3f5a30 : 0x4d6637));
        }
      }
    });
  });

  // ---------- Right bay: projecting balconies with chamfered corner ----------
  const losa = (y0, y1, s, mat, color) => {
    const zf = -0.9 - s, zi = -0.2 - s, xc = 8.3;
    caja(XB, W, y0, y1, zi, 1.5, mat, color);
    caja(xc, W, y0, y1, zf, zi, mat, color);
    cuad([XB, y0, zi], [xc, y0, zf], [xc, y1, zf], [XB, y1, zi], mat, color);
    [y0, y1].forEach(y => {
      cuad([xc, y, zi], [XB, y, zi], [(XB + xc) / 2, y, (zi + zf) / 2], [xc, y, zf], mat, color);
    });
  };
  losa(3.0, 3.3, 0, 'concreto', BANDA);
  losa(5.5, 5.85, 0, 'concreto', BANDA);
  losa(8.15, 8.5, 0, 'concreto', BANDA);
  losa(10.8, 11.22, 0, 'concreto', BANDA);
  losa(11.22, 11.42, 0.06, 'concreto', CAP);

  [[3.3, 5.5], [5.85, 8.15], [8.5, 10.8]].forEach((f, n) => {
    const y = f[0], t = f[1];
    caja(11.9, W, y, t, -0.72, 1.5, 'concreto', PANEL);
    ventana('frente', 7.8, 11.8, y + 0.08, t - 0.2, 1.5,
      {vidrio: n === 0 ? 0x474c4e : 0x59646b, marco: NEGRO, grosor: 0.09, nx: 4, ny: 1});
    if (n === 0) {
      for (let i = 1; i < 11; i++) {
        const yy = y + 0.1 + i * 0.17;
        caja(7.9, 11.7, yy, yy + 0.025, 1.42, 1.5, 'metal', 0xb9bbb9);
      }
    }
    // black planter wrapping the chamfered corner
    cuad([7.66, y, -0.16], [8.34, y, -0.84], [8.34, y + 0.85, -0.84], [7.66, y + 0.85, -0.16], 'liso', 0x24272a);
    caja(8.34, 9.4, y, y + 0.85, -0.84, -0.45, 'liso', 0x24272a);
    for (let i = 0; i < 4; i++) {
      caja(8.42 + i * 0.24, 8.62 + i * 0.24, y + 0.85, y + 1.0 + (i % 3) * 0.1, -0.76, -0.53, 'liso', i % 2 ? 0x4b6b35 : 0x3b562c);
    }
    baranda('frente', 9.4, 12.0, y, -0.8, {alto: 0.88, color: 0x1b1c1d, cada: 0.13});
    // low pots behind the railing
    for (let i = 0; i < 3; i++) {
      const x = 9.9 + i * 0.7;
      caja(x, x + 0.28, y, y + 0.3, -0.6, -0.32, 'liso', 0x6b4a3a);
      caja(x - 0.05, x + 0.33, y + 0.3, y + 0.75 + (i % 2) * 0.2, -0.63, -0.29, 'liso', 0x46632f);
    }
  });

  // ---------- Ground floor: AIMA shop ----------
  caja(0, 0.5, 0, 3.1, -0.05, 0.15, 'liso', 0xb3b6b9);
  pano('frente', 0.5, 3.2, 0, 2.75, 0.13, 'metal', 0x25272b);
  for (let i = 0; i < 22; i++) {
    const y = 0.06 + i * 0.12;
    pano('frente', 0.55, 3.15, y, y + 0.075, 0.115, 'metal', 0x34373c);
  }
  aviso('frente', 0.95, 2.0, 0.45, 1.05, 0.1, 'KAIZE', {fondo: 0x34373c, tinta: 0xd5d7d8});
  // graffiti figure
  cuad([1.45, 1.55, 0.1], [2.35, 1.35, 0.1], [2.5, 1.7, 0.1], [1.7, 1.85, 0.1], 'liso', 0x9b9da0);
  cuad([1.9, 1.8, 0.1], [2.45, 1.7, 0.1], [2.75, 2.1, 0.1], [2.1, 2.1, 0.1], 'liso', 0xc3c5c6);
  // poster
  caja(3.2, 4.7, 0, 2.75, 0.0, 0.15, 'liso', 0x232640);
  cuad([3.35, 0.45, -0.01], [4.6, 0.3, -0.01], [4.6, 1.25, -0.01], [3.7, 1.6, -0.01], 'liso', 0x6b2436);
  cuad([3.5, 0.6, -0.02], [4.3, 0.5, -0.02], [4.2, 1.0, -0.02], [3.8, 1.25, -0.02], 'liso', 0x15161f);
  aviso('frente', 3.4, 4.45, 2.2, 2.5, -0.015, 'AIMA', {fondo: 0x232640, tinta: 0xffffff});

  // AIMA sign box with round logo
  caja(0.05, 4.75, 2.7, 3.88, -0.3, 0.15, 'liso', 0xd9d9d9);
  const disco = (cx, cy, r, z, color) => {
    const N = 8;
    for (let i = 0; i < N; i++) {
      const a = -Math.PI / 2 + Math.PI * (i + 0.15) / (N + 0.3);
      const b = -Math.PI / 2 + Math.PI * (i + 1.15) / (N + 0.3);
      const ca = r * Math.cos(a), sa = r * Math.sin(a), cb = r * Math.cos(b), sb = r * Math.sin(b);
      cuad([cx - ca, cy + sa, z], [cx + ca, cy + sa, z], [cx + cb, cy + sb, z], [cx - cb, cy + sb, z], 'liso', color);
    }
  };
  disco(1.4, 3.32, 0.34, -0.315, 0xb98591);
  aviso('frente', 1.19, 1.61, 3.17, 3.47, -0.33, 'AA', {fondo: 0xb98591, tinta: 0xffffff});
  aviso('frente', 1.85, 3.85, 3.2, 3.72, -0.315, 'AIMA', {fondo: 0xd9d9d9, tinta: 0x17181a});
  aviso('frente', 1.85, 3.6, 2.94, 3.12, -0.315, 'Style Technology E-mobility', {fondo: 0xd9d9d9, tinta: 0x2a2b2d});

  // ---------- Ground floor: residential entrance ----------
  caja(4.75, XB, 2.65, 3.1, -0.2, 0.15, 'concreto', 0x6f6b62);
  aviso('frente', 5.05, 7.25, 2.74, 3.0, -0.215, 'CARRERA 15 # 86 B - 31', {fondo: 0x6f6b62, tinta: 0x161616});
  caja(4.7, 4.85, 0, 2.65, -0.05, 0.15, 'concreto', BEIGE);
  pano('frente', 4.85, 5.95, 0, 2.65, 0.13, 'metal', 0x6d7072);
  for (let i = 0; i < 18; i++) {
    const y = 0.08 + i * 0.142;
    pano('frente', 4.92, 5.88, y, y + 0.1, 0.11, 'metal', 0xc3c6c6);
  }
  caja(5.95, 6.35, 0, 2.65, -0.05, 0.15, 'concreto', BEIGE);
  ventana('frente', 6.35, 7.25, 0.02, 2.62, 0.15, {vidrio: 0x7d8387, marco: 0x18191a, grosor: 0.12});
  aviso('frente', 6.6, 7.0, 2.1, 2.35, 0.08, '86 B - 31', {fondo: 0x7d8387, tinta: 0x202224});
  caja(7.25, 7.75, 0, 3.0, -0.05, 0.3, 'concreto', BEIGE);
  caja(7.42, 7.58, 1.35, 1.6, -0.09, -0.05, 'metal', 0x2a2b2c);

  // ---------- Ground floor: NORDICO ----------
  caja(7.75, 8.3, 0, 3.0, 0.1, 0.3, 'ladrillo', 0x6d5341);
  aviso('frente', 7.85, 8.2, 1.4, 1.85, 0.085, '86B', {fondo: 0x1c1c1c, tinta: 0xc9a878});
  caja(8.3, W, 0, 3.0, 0.15, 0.3, 'liso', MADERA);
  caja(8.4, 9.12, 0.03, 2.35, 0.1, 0.15, 'liso', 0x5a3226);
  caja(9.15, 9.87, 0.03, 2.35, 0.1, 0.15, 'liso', 0x5a3226);
  caja(9.04, 9.08, 0.9, 1.3, 0.05, 0.1, 'metal', 0xa8a39a);
  aviso('frente', 8.75, 9.5, 1.6, 1.82, 0.085, 'NÓRDICO', {fondo: 0x5a3226, tinta: 0xd8cfc6});
  ventana('frente', 10.0, 11.8, 0.75, 2.4, 0.15, {vidrio: 0x39443f, marco: 0x3a2018, grosor: 0.09, nx: 2, ny: 1});
  // sign hung from the balcony edge
  caja(7.95, W, 2.68, 3.36, -1.0, -0.9, 'liso', 0xdfe5e8);
  aviso('frente', 8.02, 9.25, 2.93, 3.3, -1.015, 'NÓRDICO', {fondo: 0xdfe5e8, tinta: 0x14181b});
  aviso('frente', 8.02, 9.25, 2.74, 2.9, -1.015, 'Tu lugar para volver al PRESENTE', {fondo: 0xdfe5e8, tinta: 0x2c3438});
  aviso('frente', 9.4, 12.0, 3.06, 3.26, -1.015, 'INMERSIÓN EN HIELO  ·  YOGA  ·  SAUNA', {fondo: 0xdfe5e8, tinta: 0x35505e});
  aviso('frente', 9.4, 12.0, 2.77, 2.97, -1.015, 'TERAPIA DE CONTRASTE  ·  MEDITACIÓN', {fondo: 0xdfe5e8, tinta: 0x35505e});

  // ---------- Party walls: slab lines ----------
  [5.45, 8.1].forEach(y => {
    pano('izq', 0.15, ZB, y, y + 0.3, 0.0, 'concreto', 0x989489);
    pano('der', 1.5, ZB, y, y + 0.3, W, 'concreto', 0x989489);
  });

  // ---------- Back facade ----------
  [3.3, 5.8, 8.45].forEach((b, n) => {
    rejilla(0.5, W - 0.5, b + 0.85, b + 2.1, 4, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: 0x66727a, marco: NEGRO, nx: 2, ny: 1});
    }, {margenX: 0.4, margenY: 0});
    if (n > 0) caja(0, W, b - 0.3, b, ZB, ZB + 0.12, 'concreto', BANDA);
  });
  ventana('fondo', 1.2, 4.2, 1.0, 2.4, ZF - 0.07, {vidrio: 0x66727a, marco: NEGRO, nx: 3, ny: 1, saliente: 0.06});

  // ---------- Roof: parapets, stair head, antenna ----------
  caja(0, 0.2, 10.9, 11.22, 0.15, ZB, 'concreto', CAP);
  caja(W - 0.2, W, 10.9, 11.22, 1.5, ZB, 'concreto', CAP);
  caja(0, W, 10.9, 11.22, ZB - 0.2, ZB, 'concreto', CAP);
  caja(4.4, 7.4, 10.9, 12.9, 11, 15, 'concreto', MURO);
  caja(4.3, 7.5, 12.9, 13.05, 10.9, 15.1, 'concreto', CAP);
  pano('frente', 5.4, 6.3, 10.92, 12.75, 10.98, 'metal', 0x54585a);
  // lattice mast with guy wires
  caja(4.55, 4.63, 10.9, 14.2, 4.0, 4.08, 'metal', 0xb5b8b8);
  caja(4.35, 4.83, 13.7, 13.74, 4.02, 4.06, 'metal', 0xb5b8b8);
  caja(4.45, 4.73, 13.95, 13.98, 4.02, 4.06, 'metal', 0xb5b8b8);
  cuad([3.2, 10.92, 4.04], [3.23, 10.92, 4.04], [4.59, 13.4, 4.04], [4.56, 13.4, 4.04], 'metal', 0x808484);
  cuad([5.98, 10.92, 4.04], [6.01, 10.92, 4.04], [4.62, 13.4, 4.04], [4.59, 13.4, 4.04], 'metal', 0x808484);
  // small TV aerial
  caja(3.0, 3.04, 10.9, 12.0, 2.5, 2.54, 'metal', 0x8a8d8d);
  caja(2.7, 3.35, 11.9, 11.93, 2.5, 2.54, 'metal', 0x8a8d8d);
}
