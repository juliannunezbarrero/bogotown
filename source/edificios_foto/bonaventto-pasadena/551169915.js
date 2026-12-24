export const medidas = { ancho: 12.2, fondo: 19.2, alto: 7.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xe4e5e6, BL2 = 0xd3d5d7, MAD = 0x5f2b25, MAD2 = 0x4a201c, VER = 0x1d3b2c, VID = 0x2b3338, REJ = 0x1f4a33;
  const TEJ = [0x9a7f6c, 0x8a6f5e, 0xa88b76, 0x7d675a, 0x94755f];

  // barrel-tile roof slope: low edge (ya, za) to high edge (yb, zb)
  function tejas(x0, x1, ya, za, yb, zb, segs, paso) {
    const n = Math.max(1, Math.round((x1 - x0) / (paso || 0.26)));
    const w = (x1 - x0) / n, h = 0.075;
    cuad([x0, ya, za], [x1, ya, za], [x1, yb, zb], [x0, yb, zb], 'liso', 0x54443b);
    for (let i = 0; i < n; i++) {
      const a = x0 + i * w, b = a + w * 0.25, c = a + w * 0.75, d = a + w;
      for (let j = 0; j < segs; j++) {
        const t0 = j / segs, t1 = (j + 1) / segs;
        const y0 = ya + (yb - ya) * t0, y1 = ya + (yb - ya) * t1;
        const z0 = za + (zb - za) * t0, z1 = za + (zb - za) * t1;
        const col = TEJ[(i * 7 + j * 13 + (i * j) % 3) % 5];
        const l = 0.03;
        cuad([a, y0, z0], [b, y0 + h + l, z0], [b, y1 + h, z1], [a, y1, z1], 'liso', col);
        cuad([b, y0 + h + l, z0], [c, y0 + h + l, z0], [c, y1 + h, z1], [b, y1 + h, z1], 'liso', col);
        cuad([c, y0 + h + l, z0], [d, y0, z0], [d, y1, z1], [c, y1 + h, z1], 'liso', col);
      }
      cuad([a, ya, za], [d, ya, za], [c, ya + h + 0.02, za], [b, ya + h + 0.02, za], 'liso', 0x3b2d27);
    }
  }

  // ---------- main volumes ----------
  caja(0, 7.8, 0, 5.2, 1.2, 12, 'concreto', BL);
  caja(5.4, 7.8, 0, 5.2, 12, 13.5, 'concreto', BL2);
  caja(7.8, 12.2, 0, 5.4, 1.6, 13.5, 'concreto', BL);
  caja(0, 2.2, 0, 2.8, 12, 16.3, 'concreto', BL2);
  caja(0, 3.1, 0, 2.8, 16.3, 19.0, 'concreto', BL2);
  techo(5.4, 7.8, 12, 13.5, 5.22, 'concreto', 0x8d8780);
  techo(7.8, 12.2, 1.6, 13.5, 5.42, 'concreto', 0x8d8780);
  techo(0, 2.2, 12, 16.3, 2.82, 'concreto', 0x8d8780);
  techo(0, 3.1, 16.3, 19.0, 2.82, 'concreto', 0x8d8780);
  // side wing parapet
  caja(7.8, 12.2, 5.4, 5.55, 1.6, 1.8, 'concreto', BL);
  caja(12.0, 12.2, 5.4, 5.55, 1.8, 13.5, 'concreto', BL);
  caja(7.8, 12.0, 5.4, 5.55, 13.3, 13.5, 'concreto', BL);

  // ---------- main tiled roof ----------
  tejas(0, 7.8, 5.2, -0.35, 6.15, 3.2, 4);
  cuad([0, 6.1, 3.2], [7.8, 6.1, 3.2], [7.8, 6.38, 3.2], [0, 6.38, 3.2], 'liso', 0x8f857b);
  tejas(0, 7.8, 6.35, 3.08, 7.0, 5.6, 3);
  tejas(0, 7.8, 5.22, 12.15, 7.0, 5.6, 2);
  caja(0, 7.8, 6.95, 7.12, 5.48, 5.72, 'liso', 0x8a6f5e);
  for (const x of [0, 7.8]) {
    cuad([x, 5.18, -0.33], [x, 5.18, 1.2], [x, 5.6, 1.2], [x, 5.2, -0.33], 'liso', BL2);
    cuad([x, 5.18, 1.2], [x, 5.18, 3.2], [x, 6.15, 3.2], [x, 5.61, 1.2], 'concreto', BL);
    cuad([x, 5.18, 3.2], [x, 5.18, 5.6], [x, 7.0, 5.6], [x, 6.38, 3.2], 'concreto', BL);
    cuad([x, 5.18, 5.6], [x, 5.18, 12], [x, 5.26, 12], [x, 7.0, 5.6], 'concreto', BL);
  }
  // eave soffit and rafters
  cuad([0, 5.18, -0.33], [7.8, 5.18, -0.33], [7.8, 5.18, 1.2], [0, 5.18, 1.2], 'liso', 0xcfcac0);
  for (let i = 0; i < 11; i++) {
    const x = 0.05 + i * 0.76;
    caja(x, x + 0.09, 5.07, 5.19, -0.28, 1.2, 'liso', 0x8b7f74);
  }

  // black water tank
  {
    const cx = 2.0, cz = 4.6, q = [];
    for (let i = 0; i < 8; i++) q.push([Math.cos((i + 0.5) * Math.PI / 4), Math.sin((i + 0.5) * Math.PI / 4)]);
    const P = (i, r, y) => [cx + q[i % 8][0] * r, y, cz + q[i % 8][1] * r];
    for (let i = 0; i < 8; i++) {
      cuad(P(i, 0.42, 6.55), P(i + 1, 0.42, 6.55), P(i + 1, 0.5, 7.38), P(i, 0.5, 7.38), 'liso', 0x24272a);
      cuad(P(i, 0.55, 7.36), P(i + 1, 0.55, 7.36), P(i + 1, 0.55, 7.5), P(i, 0.55, 7.5), 'liso', 0x303438);
    }
    for (const y of [7.37, 7.5]) {
      cuad(P(0, 0.55, y), P(1, 0.55, y), P(2, 0.55, y), P(3, 0.55, y), 'liso', 0x2a2d30);
      cuad(P(0, 0.55, y), P(3, 0.55, y), P(4, 0.55, y), P(7, 0.55, y), 'liso', 0x2a2d30);
      cuad(P(4, 0.55, y), P(5, 0.55, y), P(6, 0.55, y), P(7, 0.55, y), 'liso', 0x2a2d30);
    }
  }

  // ---------- wooden balcony ----------
  caja(0, 7.8, 2.72, 2.95, 0.1, 1.2, 'liso', MAD2);
  const postes = [0.0, 1.55, 3.22, 4.85, 6.4, 7.66];
  for (const x of postes) caja(x, x + 0.14, 2.95, 5.0, 0.1, 0.24, 'liso', MAD);
  caja(0, 7.8, 4.96, 5.18, 0.08, 0.26, 'liso', MAD);
  for (let i = 0; i < 5; i++) {
    const a = postes[i] + 0.14, b = postes[i + 1];
    caja(a, b, 2.95, 3.38, 0.14, 0.2, 'liso', MAD);
    const m = (b - a) / 2;
    for (let k = 0; k < 2; k++)
      caja(a + k * m + 0.08, a + (k + 1) * m - 0.08, 3.03, 3.3, 0.115, 0.14, 'liso', 0x70352d);
    caja(a, b, 3.36, 3.42, 0.12, 0.22, 'liso', MAD2);
    caja(a, b, 3.86, 3.94, 0.11, 0.23, 'liso', MAD);
    const n = Math.round((b - a) / 0.17);
    for (let k = 1; k < n; k++) {
      const x = a + (b - a) * k / n;
      caja(x - 0.025, x + 0.025, 3.42, 3.86, 0.145, 0.195, 'liso', MAD);
    }
  }
  for (const x of [0.02, 7.7]) {
    caja(x, x + 0.06, 2.95, 3.4, 0.24, 1.2, 'liso', MAD);
    caja(x, x + 0.08, 3.86, 3.94, 0.24, 1.2, 'liso', MAD);
    for (let k = 1; k < 6; k++) caja(x + 0.01, x + 0.06, 3.4, 3.86, 0.22 + k * 0.16, 0.27 + k * 0.16, 'liso', MAD);
  }
  // French windows behind the balcony
  ventana('frente', 1.72, 3.2, 2.97, 4.85, 1.2, { vidrio: VID, marco: 0x3a2320, grosor: 0.09, nx: 4, ny: 3 });
  ventana('frente', 5.0, 6.75, 2.97, 4.85, 1.2, { vidrio: VID, marco: 0x3a2320, grosor: 0.09, nx: 4, ny: 3 });
  // wall planters and bell lamp
  for (const x of [0.85, 4.05, 7.15]) {
    caja(x - 0.11, x + 0.11, 4.2, 4.36, 1.04, 1.2, 'liso', 0x7a4a34);
    caja(x - 0.15, x + 0.15, 4.36, 4.52, 1.02, 1.2, 'liso', 0x6d6a45);
  }
  caja(3.88, 4.14, 4.68, 4.84, 0.98, 1.2, 'metal', 0xb09a6a);
  caja(3.95, 4.07, 4.84, 4.95, 1.04, 1.2, 'metal', 0x8d7a50);

  // small tiled eave under the balcony
  tejas(0.3, 7.8, 2.66, -0.65, 2.93, 0.1, 1);
  cuad([0.3, 2.66, -0.65], [7.8, 2.66, -0.65], [7.8, 2.72, 0.12], [0.3, 2.72, 0.12], 'liso', 0xc9c4ba);

  // ---------- ground floor ----------
  caja(1.35, 6.3, 0, 2.5, 1.12, 1.2, 'liso', 0x4d1c22);
  rejilla(1.4, 6.25, 0.08, 1.35, 8, 2, (a, b, c, d) => {
    caja(a, b, c, d, 1.09, 1.12, 'liso', 0x64252b);
  }, { margenX: 0.05, margenY: 0.05 });
  rejilla(1.4, 6.25, 1.42, 2.42, 4, 1, (a, b, c, d) => {
    ventana('frente', a, b, c, d, 1.12, { vidrio: 0x353b42, marco: 0x4d1c22, grosor: 0.06, saliente: 0.04, nx: 3, ny: 2 });
  }, { margenX: 0.03, margenY: 0.02 });
  caja(6.36, 6.64, 0, 2.72, 0.95, 1.2, 'concreto', BL);
  caja(6.68, 7.8, 0, 0.14, 0.7, 1.2, 'concreto', 0x9a958e);
  caja(6.75, 7.65, 0.14, 2.35, 1.12, 1.2, 'liso', 0x3e1d18);
  rejilla(6.8, 7.6, 0.2, 2.3, 2, 4, (a, b, c, d) => {
    caja(a, b, c, d, 1.08, 1.12, 'liso', 0x6b3427);
  }, { margenX: 0.04, margenY: 0.05 });
  ventana('frente', 8.9, 10.9, 0.9, 2.1, 1.6, { vidrio: VID, marco: VER, nx: 3, ny: 2 });

  // ---------- side wing, upper window ----------
  ventana('frente', 8.65, 9.2, 3.55, 4.7, 1.6, { vidrio: VID, marco: VER, grosor: 0.08, nx: 1, ny: 3 });
  ventana('frente', 9.2, 10.15, 3.55, 4.7, 1.6, { vidrio: 0x4a555c, marco: VER, grosor: 0.08 });
  ventana('frente', 10.15, 10.7, 3.55, 4.7, 1.6, { vidrio: VID, marco: VER, grosor: 0.08, nx: 1, ny: 3 });
  caja(8.55, 10.8, 3.46, 3.55, 1.48, 1.6, 'liso', VER);
  for (const x of [8.5, 10.8]) {
    caja(x, x + 0.09, 3.4, 4.95, 1.5, 1.6, 'liso', VER);
    cuad([x + 0.045, 4.5, 1.52], [x + 0.045, 4.62, 1.52], [x + 0.045, 4.98, 1.08], [x + 0.045, 4.86, 1.08], 'liso', VER);
  }
  caja(8.4, 11.0, 4.92, 5.02, 1.0, 1.6, 'liso', VER);
  tejas(8.35, 11.05, 5.02, 0.95, 5.35, 1.62, 2);
  for (const x of [8.4, 11.0])
    cuad([x, 5.0, 1.0], [x, 5.0, 1.6], [x, 5.34, 1.6], [x, 5.04, 1.0], 'liso', BL2);

  // ---------- front wall with arches, tiles and green gates ----------
  const F = -1.4, G = -1.1;
  caja(0, 0.2, 0, 2.5, G, 1.2, 'concreto', BL);
  caja(12.0, 12.2, 0, 2.2, G, 1.6, 'concreto', BL);
  caja(0, 0.25, 0, 2.6, F, G, 'concreto', BL);
  caja(1.7, 2.4, 0, 2.6, F, G, 'concreto', BL);
  caja(7.9, 8.6, 0, 2.6, F, G, 'concreto', BL);
  caja(11.9, 12.2, 0, 2.3, F, G, 'concreto', BL);

  function arco(a, b, ys, yc, yt, nb) {
    const f = x => {
      const t = (x - a) / (b - a) * 2 - 1;
      return ys + (yc - ys) * Math.sqrt(Math.max(0, 1 - t * t * 0.96)) - (yc - ys) * 0.2 * t * t * t * t;
    };
    const n = 12;
    for (let i = 0; i < n; i++) {
      const x0 = a + (b - a) * i / n, x1 = a + (b - a) * (i + 1) / n, y0 = f(x0), y1 = f(x1);
      cuad([x0, y0, F], [x1, y1, F], [x1, yt, F], [x0, yt, F], 'concreto', BL);
      cuad([x0, y0, G], [x1, y1, G], [x1, yt, G], [x0, yt, G], 'concreto', BL2);
      cuad([x0, y0, F], [x1, y1, F], [x1, y1, G], [x0, y0, G], 'concreto', BL2);
    }
    cuad([a, yt, F], [b, yt, F], [b, yt, G], [a, yt, G], 'concreto', BL2);
    // gate
    for (const y of [0.06, 0.62, 1.2, 1.44]) caja(a, b, y, y + 0.035, -1.265, -1.235, 'metal', REJ);
    const s = (b - a) / nb;
    for (let i = 0; i <= nb; i++) {
      const x = Math.min(b - 0.03, Math.max(a + 0.03, a + i * s));
      caja(x - 0.014, x + 0.014, 0, f(x) + 0.02, -1.264, -1.236, 'metal', REJ);
    }
    // scrollwork rings between the bars
    const r = 0.105;
    for (let i = 0; i < nb; i++) {
      const cx = a + (i + 0.5) * s, cy = 1.337;
      for (let k = 0; k < 6; k++) {
        const u = k * Math.PI / 3 + Math.PI / 6, v = u + Math.PI / 3, q = r + 0.022;
        cuad([cx + Math.cos(u) * r, cy + Math.sin(u) * r, -1.25], [cx + Math.cos(v) * r, cy + Math.sin(v) * r, -1.25],
          [cx + Math.cos(v) * q, cy + Math.sin(v) * q, -1.25], [cx + Math.cos(u) * q, cy + Math.sin(u) * q, -1.25], 'metal', REJ);
      }
    }
  }
  arco(0.25, 1.7, 1.85, 2.25, 2.6, 6);
  arco(2.4, 7.9, 1.85, 2.38, 2.6, 22);
  arco(8.6, 11.9, 1.6, 2.05, 2.3, 13);
  // gate centre post and lock boxes
  caja(5.12, 5.18, 0, 2.36, -1.28, -1.22, 'metal', REJ);
  caja(4.98, 5.48, 0.78, 1.26, -1.3, -1.2, 'metal', 0x17392a);
  caja(8.6, 9.1, 0.6, 1.0, -1.3, -1.2, 'metal', 0x17392a);

  // tiled coping, lower over the right-hand arch
  tejas(0, 8.65, 2.58, -1.5, 2.76, -1.25, 1);
  tejas(0, 8.65, 2.58, -0.98, 2.76, -1.25, 1);
  tejas(8.65, 12.2, 2.28, -1.5, 2.46, -1.25, 1);
  tejas(8.65, 12.2, 2.28, -0.98, 2.46, -1.25, 1);
  for (let i = 0; i < 18; i++) {
    const w = 8.65 / 18;
    caja(i * w, (i + 1) * w - 0.01, 2.74, 2.87, -1.32, -1.18, 'liso', i % 3 ? 0xb89a84 : 0xc9a48c);
  }
  for (let i = 0; i < 7; i++) {
    const w = 3.55 / 7;
    caja(8.65 + i * w, 8.65 + (i + 1) * w - 0.01, 2.44, 2.57, -1.32, -1.18, 'liso', i % 3 ? 0xc4a183 : 0xb48e76);
  }
  aviso('frente', 10.0, 10.5, 2.1, 2.25, -1.41, '45A 35', { fondo: 0x26302c, tinta: 0xf0f0ea });

  // ---------- rear and courtyard openings ----------
  ventana('fondo', 8.4, 9.8, 3.6, 4.8, 13.5, { vidrio: VID, marco: VER, nx: 3 });
  ventana('fondo', 10.4, 11.7, 3.6, 4.8, 13.5, { vidrio: VID, marco: VER, nx: 3 });
  ventana('fondo', 8.4, 10.4, 0.2, 2.3, 13.5, { vidrio: VID, marco: VER, nx: 3 });
  ventana('fondo', 5.9, 7.3, 3.6, 4.8, 13.5, { vidrio: VID, marco: MAD, nx: 2 });
  ventana('fondo', 5.9, 7.3, 0.9, 2.2, 13.5, { vidrio: VID, marco: MAD, nx: 2 });
  ventana('fondo', 2.7, 4.8, 3.6, 4.8, 12, { vidrio: VID, marco: MAD, nx: 3 });
  ventana('fondo', 2.7, 4.8, 0.2, 2.3, 12, { vidrio: VID, marco: MAD, nx: 3 });
  ventana('der', 13.0, 15.2, 0.9, 2.1, 2.2, { vidrio: VID, marco: MAD, nx: 3 });
  ventana('der', 17.0, 18.3, 0.9, 2.1, 3.1, { vidrio: VID, marco: MAD, nx: 2 });
}
