export const medidas = { ancho: 26.0, fondo: 59.9, alto: 7.68 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 25.8, ZB = 31.7, WX = 12.95, WZ = 59.1;
  const CORR = 0xb3b7b9, CORR_D = 0x8f9496, PANEL = 0xc6cbcf, SEAM = 0x9aa0a5;
  const WALL = 0xc9c7c0, ROOF = 0x9ba1a3, SKY = 0xc9d6d8, DARK = 0x3a3e41;
  const YO = 2.62, Y1 = 3.8, Y2 = 4.4, Y3 = 6.7, YT = 7.6, R = 0.9;

  // ---------- Main volume ----------
  caja(0, W, 0, 6.6, R, ZB, 'concreto', WALL);
  caja(0, W, YO, YT, 0, R, 'metal', CORR_D);
  // side and rear parapets hide the low gable roof
  caja(0, 0.25, 6.6, 7.5, R, ZB, 'concreto', WALL);
  caja(W - 0.25, W, 6.6, 7.5, R, ZB, 'concreto', WALL);
  caja(0.25, W - 0.25, 6.6, 6.85, ZB - 0.25, ZB, 'concreto', WALL);
  caja(0, 0.3, 7.5, 7.56, R, ZB, 'metal', 0x9fa8a4);
  caja(W - 0.3, W, 7.5, 7.56, R, ZB, 'metal', 0x9fa8a4);

  // low pitched metal roof with skylight strips
  const zm = 16.3;
  inclinado(0.25, W - 0.25, 6.62, R, 7.42, zm, 'metal', ROOF);
  inclinado(0.25, W - 0.25, 7.42, zm, 6.62, ZB - 0.25, 'metal', ROOF);
  caja(0.25, W - 0.25, 7.36, 7.47, zm - 0.2, zm + 0.2, 'metal', 0x868c8e);
  for (let i = 0; i < 5; i++) {
    const x = 2.7 + i * 4.9;
    inclinado(x, x + 0.9, 6.75, 2.9, 7.4, 15.3, 'liso', SKY);
    inclinado(x, x + 0.9, 7.41, 17.2, 6.77, 29.4, 'liso', SKY);
  }

  // ---------- Rear wing ----------
  caja(0, WX, 0, 5.6, ZB, WZ, 'concreto', WALL);
  const xm = WX / 2;
  cuad([0, 5.62, ZB], [xm, 6.5, ZB], [xm, 6.5, WZ], [0, 5.62, WZ], 'metal', ROOF);
  cuad([WX, 5.62, ZB], [xm, 6.5, ZB], [xm, 6.5, WZ], [WX, 5.62, WZ], 'metal', ROOF);
  cuad([0, 5.6, WZ], [WX, 5.6, WZ], [xm, 6.5, WZ], [xm, 6.5, WZ - 0.01], 'concreto', WALL);
  caja(xm - 0.2, xm + 0.2, 6.4, 6.55, ZB, WZ, 'metal', 0x868c8e);
  for (let i = 0; i < 4; i++) {
    const z = 34.5 + i * 6.2;
    cuad([1.5, 5.86, z], [5, 6.33, z], [5, 6.33, z + 0.9], [1.5, 5.86, z + 0.9], 'liso', SKY);
    cuad([WX - 1.5, 5.86, z], [WX - 5, 6.33, z], [WX - 5, 6.33, z + 0.9], [WX - 1.5, 5.86, z + 0.9], 'liso', SKY);
  }

  // ---------- Front ground floor: six recessed bays ----------
  const bays = [[0.35, 3.9], [4.4, 8.15], [8.6, 12.5], [13.2, 16.8], [17.6, 20.9], [21.8, 24.8]];
  const piers = [];
  let prev = 0;
  for (const b of bays) { piers.push([prev, b[0]]); prev = b[1]; }
  piers.push([prev, W]);

  // horizontal corrugated cladding
  const ribs = (x0, x1, y0, y1, z) => {
    const n = Math.max(1, Math.round((y1 - y0) / 0.125));
    const h = (y1 - y0) / n;
    for (let i = 0; i < n; i++) {
      caja(x0, x1, y0 + i * h + h * 0.2, y0 + i * h + h * 0.85, z - 0.045, z + 0.01, 'metal', CORR);
    }
  };
  for (const p of piers) {
    caja(p[0], p[1], 0, YO, 0, R, 'metal', CORR_D);
    ribs(p[0], p[1], 0.05, YO, 0);
  }

  bays.forEach((b, i) => {
    const a0 = b[0], a1 = b[1];
    // dark glazed back of the recess
    pano('frente', a0, a1, 0, YO, R - 0.01, 'liso', DARK);
    ventana('frente', a0 + 0.04, a1 - 0.04, 0.1, 2.5, R - 0.02,
      { vidrio: 0x20282d, marco: 0x555b5f, grosor: 0.06, saliente: 0.05, nx: 3, ny: 1 });
    caja(a0, a1, 0, 0.06, 0, R, 'concreto', 0x9c978d);
    // rolled-up shutter, guides and lintel trim
    caja(a0, a1, 2.42, YO, 0.12, 0.42, 'metal', 0x7d8285);
    caja(a0, a0 + 0.07, 0, YO, 0.08, 0.2, 'metal', 0x6d7275);
    caja(a1 - 0.07, a1, 0, YO, 0.08, 0.2, 'metal', 0x6d7275);
    caja(a0, a1, YO - 0.06, YO + 0.03, -0.06, 0.03, 'metal', 0xd0d3d4);
    // yellow and black hazard threshold
    if (i > 0 && i < 5) {
      caja(a0, a1, 0, 0.12, -0.12, 0.06, 'liso', 0xd9b13a);
      const n = 11, s = (a1 - a0) / n;
      for (let k = 0; k < n; k++) {
        const x = a0 + k * s;
        cuad([x, 0.01, -0.13], [x + s * 0.5, 0.01, -0.13], [x + s * 0.95, 0.12, -0.13], [x + s * 0.45, 0.12, -0.13], 'liso', 0x2b2b2a);
        cuad([x + s * 0.45, 0.128, -0.12], [x + s * 0.95, 0.128, -0.12], [x + s * 0.95, 0.128, 0.05], [x + s * 0.45, 0.128, 0.05], 'liso', 0x2b2b2a);
      }
    }
  });

  // ---------- Front upper facade ----------
  const XS = 17.65; // the lower smooth band stops here
  ribs(0, W, YO + 0.04, Y1, 0);
  ribs(XS, W, Y1, Y2 - 0.03, 0);
  caja(0, XS, Y1, Y2, -0.06, 0.01, 'metal', PANEL);
  caja(0, XS, Y1 - 0.03, Y1 + 0.02, -0.09, 0.01, 'metal', 0xa5aaad);
  caja(XS - 0.04, XS + 0.03, Y1 - 0.03, Y2, -0.09, 0.01, 'metal', 0x858b8f);
  // large smooth panel, slightly proud, with bottom ledge
  caja(0, W, Y2, Y3, -0.12, 0.01, 'metal', PANEL);
  caja(0, W, Y2 - 0.05, Y2 + 0.02, -0.17, 0.01, 'metal', 0x878d91);
  for (let i = 1; i < 11; i++) {
    const x = i * W / 11;
    pano('frente', x - 0.012, x + 0.012, Y2 + 0.02, Y3, -0.128, 'liso', SEAM);
  }
  for (let i = 1; i < 8; i++) {
    const x = i * XS / 8;
    pano('frente', x - 0.012, x + 0.012, Y1 + 0.02, Y2 - 0.05, -0.068, 'liso', SEAM);
  }
  // corrugated crown and greenish metal coping
  ribs(0, W, Y3, YT - 0.03, -0.03);
  caja(0, W, YT - 0.03, YT + 0.06, -0.14, 0.95, 'metal', 0xa3b3aa);

  // ---------- Volkswagen signs ----------
  const disc = (cx, cy, r, z, color) => {
    const n = 28;
    const pt = (k) => [cx + r * Math.cos(k * 2 * Math.PI / n), cy + r * Math.sin(k * 2 * Math.PI / n), z];
    for (let k = 0; k < n; k += 2) cuad([cx, cy, z], pt(k), pt(k + 1), pt(k + 2), 'liso', color);
  };
  const stroke = (cx, cy, a, b, w, z) => {
    const h = w / 2;
    cuad([cx + a[0] - h, cy + a[1], z], [cx + a[0] + h, cy + a[1], z],
         [cx + b[0] + h, cy + b[1], z], [cx + b[0] - h, cy + b[1], z], 'liso', 0xf4f6f8);
  };
  const vw = (x0, texto) => {
    const x1 = x0 + 1.32, cx = (x0 + x1) / 2, cy = 5.74;
    caja(x0, x1, 4.92, 6.25, -0.3, -0.1, 'liso', 0xe9ecee);
    caja(x1 - 0.03, x1 + 0.02, 4.9, 6.25, -0.29, -0.1, 'metal', 0x6f757a);
    caja(x0, x1, 4.89, 4.94, -0.31, -0.1, 'metal', 0x7e8488);
    pano('frente', x0, x1, 5.215, 5.23, -0.306, 'liso', 0x8d9398);
    aviso('frente', x0 + 0.08, x1 - 0.08, 4.95, 5.2, -0.308, texto, { fondo: 0xe9ecee, tinta: 0x2d3440 });
    disc(cx, cy, 0.46, -0.31, 0x23386f);
    disc(cx, cy, 0.43, -0.318, 0xf4f6f8);
    disc(cx, cy, 0.39, -0.326, 0x2b4585);
    const z = -0.335;
    stroke(cx, cy, [-0.14, 0.35], [0, 0.04], 0.075, z);
    stroke(cx, cy, [0.14, 0.35], [0, 0.04], 0.075, z);
    stroke(cx, cy, [-0.3, 0.23], [-0.13, -0.34], 0.075, z);
    stroke(cx, cy, [-0.13, -0.34], [0, -0.03], 0.075, z);
    stroke(cx, cy, [0, -0.03], [0.13, -0.34], 0.075, z);
    stroke(cx, cy, [0.13, -0.34], [0.3, 0.23], 0.075, z);
  };
  vw(4.0, 'Servicio');
  vw(6.05, 'Vehículos Comerciales');

  // ---------- Autonal sign ----------
  caja(16.7, 22.2, 4.78, 5.95, -0.32, -0.1, 'liso', 0xf3f4f5);
  caja(16.7, 22.2, 4.75, 4.79, -0.33, -0.1, 'metal', 0x8a9094);
  aviso('frente', 17.6, 21.6, 4.86, 5.87, -0.33, 'Autonal', { fondo: 0xf3f4f5, tinta: 0x2f3742 });

  // small plates, floodlight and camera
  caja(16.92, 17.5, 2.3, 2.85, -0.09, 0.01, 'liso', 0x3f57a5);
  pano('frente', 16.95, 17.47, 2.33, 2.52, -0.098, 'liso', 0x9fd0e8);
  caja(14.8, 15.12, 2.92, 3.06, -0.08, 0.01, 'liso', 0xb9cbe4);
  caja(19.6, 19.92, 2.92, 3.04, -0.08, 0.01, 'liso', 0xeeeeea);
  caja(2.42, 2.56, 2.72, 3.02, -0.2, 0.01, 'metal', 0x75797c);
  caja(0.2, 0.32, 5.0, 5.12, -0.35, -0.1, 'liso', 0xe4e4e2);
  caja(W - 0.3, W - 0.18, 4.6, 4.72, -0.35, -0.1, 'liso', 0xe4e4e2);

  // ---------- Side party walls: blank, with structural joints ----------
  for (let i = 1; i < 6; i++) {
    const z = R + i * (ZB - R) / 6;
    pano('izq', z - 0.03, z + 0.03, 0, 7.5, -0.008, 'liso', 0xaaa89f);
    pano('der', z - 0.03, z + 0.03, 0, 7.5, W + 0.008, 'liso', 0xaaa89f);
  }
  for (let i = 0; i < 5; i++) {
    const z = ZB + i * (WZ - ZB) / 5;
    pano('izq', z - 0.03, z + 0.03, 0, 5.6, -0.008, 'liso', 0xaaa89f);
  }

  // ---------- Courtyard and rear elevations ----------
  const glass = { vidrio: 0x4c5b63, marco: 0x6d7376, nx: 3, ny: 1 };
  const shutter = (cara, a0, a1, h, p, s) => {
    pano(cara, a0, a1, 0, h, p + s * 0.015, 'metal', 0x969c9f);
    for (let y = 0.25; y < h; y += 0.25) pano(cara, a0, a1, y - 0.015, y + 0.015, p + s * 0.025, 'metal', 0x74797c);
  };
  shutter('fondo', 14.2, 18.0, 3.2, ZB, 1);
  shutter('fondo', 19.4, 23.2, 3.2, ZB, 1);
  rejilla(13.6, 25.4, 4.3, 5.5, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, glass);
  }, { margenX: 0.35, margenY: 0.05 });

  shutter('der', 34.0, 38.0, 3.2, WX, 1);
  rejilla(33, 58.5, 3.9, 5.0, 6, 1, (a0, a1, y0, y1) => {
    ventana('der', a0, a1, y0, y1, WX, glass);
  }, { margenX: 0.6, margenY: 0.05 });
  rejilla(39.5, 58.5, 1.1, 2.5, 4, 1, (a0, a1, y0, y1) => {
    ventana('der', a0, a1, y0, y1, WX, glass);
  }, { margenX: 0.9, margenY: 0.05 });

  rejilla(0.6, WX - 0.6, 3.9, 5.0, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, WZ, glass);
  }, { margenX: 0.5, margenY: 0.05 });
  shutter('fondo', 4.6, 8.4, 3.2, WZ, 1);
}
