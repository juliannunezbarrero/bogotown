export const medidas = { ancho: 11.3, fondo: 29.6, alto: 7.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10.9, ZF = 4.6, H = 7.65;
  const blanco = 0xc6c7c8, gris = 0x858a8e, grisOsc = 0x6d7277;
  const anexo = 0x727b86, anexoClaro = 0x89919a, anexoOsc = 0x59616b;

  // ---------- MAIN TWO-STOREY VOLUME ----------
  caja(0, W, 0, 7.05, ZF + 0.35, 22, 'concreto', 0xb0b1b0);
  // front skin with real window openings
  const wy0 = 3.0, wy1 = 4.4;
  const vanos = [[0.7, 3.2], [3.9, 6.2], [7.5, 9.9]];
  caja(0, W, 0, wy0, ZF, ZF + 0.35, 'concreto', blanco);
  caja(0, W, wy1, 5.75, ZF, ZF + 0.35, 'concreto', blanco);
  caja(0, W, 5.75, H, ZF, ZF + 0.35, 'concreto', gris);
  let px = 0;
  for (const v of vanos) {
    caja(px, v[0], wy0, wy1, ZF, ZF + 0.35, 'concreto', 0xd2d3d2);
    px = v[1];
  }
  caja(px, W, wy0, wy1, ZF, ZF + 0.35, 'concreto', 0xd2d3d2);

  // recessed windows, white frames
  vanos.forEach((v, i) => {
    const a = v[0], b = v[1], zp = ZF + 0.33;
    const vid = i === 2 ? 0x4a302f : 0x2b3136;
    const m = a + (b - a) * 0.55;
    ventana('frente', a, m, wy0, wy1, zp, {vidrio: vid, marco: 0xc4c7c7, grosor: 0.06, nx: 2, ny: 1});
    ventana('frente', m, b - 0.25, wy0, wy1 - 0.42, zp, {vidrio: vid, marco: 0xc4c7c7, grosor: 0.06, nx: 2, ny: 1});
    ventana('frente', m, b - 0.25, wy1 - 0.42, wy1, zp, {vidrio: 0x59636a, marco: 0xc4c7c7, grosor: 0.06, nx: 2, ny: 1});
    caja(b - 0.25, b, wy0, wy1, ZF + 0.2, ZF + 0.35, 'concreto', 0xaeb0b0);
    caja(a - 0.05, b + 0.05, wy0 - 0.08, wy0, ZF - 0.08, ZF + 0.35, 'concreto', 0xb7b8b7);
    caja(a, b, wy1 - 0.05, wy1, ZF - 0.03, ZF + 0.3, 'concreto', 0x777a7c);
  });

  // facade joints
  for (const x of [2.7, 5.45, 8.2]) {
    pano('frente', x - 0.012, x + 0.012, wy1, H, ZF - 0.012, 'liso', 0x7b7f82);
  }
  for (const y of [4.75, 5.75, 6.7]) {
    pano('frente', 0, W, y - 0.012, y + 0.012, ZF - 0.012, 'liso', 0x85898b);
  }
  // weathering: pale runs over the grey band, grey stains over the white
  for (let i = 0; i < 38; i++) {
    const x = 0.12 + i * 0.28;
    const r = ((i * 37 + 11) % 19) / 19, s = ((i * 23 + 5) % 17) / 17;
    const w = 0.05 + 0.15 * s;
    const top = 7.45 - 0.7 * s;
    pano('frente', x, x + w, top - 0.35 - 0.9 * r, top, ZF - 0.006, 'concreto', i % 3 ? 0xa9adaf : 0xbfc1c1);
    if (i % 2 === 0) {
      pano('frente', x, x + w * 0.8, 5.72 - 0.25 - 0.7 * s, 5.76, ZF - 0.007, 'concreto', 0xa3a7a9);
    }
  }
  for (let i = 0; i < 9; i++) {
    const x = 0.15 + i * 1.18, r = ((i * 7 + 3) % 9) / 9;
    pano('frente', x, x + 0.6 + 0.45 * r, 5.8 + 0.15 * r, 6.05 + 0.25 * r, ZF - 0.008, 'concreto', 0xb5b8b9);
    pano('frente', x, x + 0.4 + 0.5 * r, 5.2 + 0.1 * r, 5.42 + 0.12 * r, ZF - 0.008, 'concreto', 0xa1a5a8);
  }

  // framed old sign panel with purple graffiti
  const gx0 = 2.95, gx1 = 7.1, gy0 = 4.88, gy1 = 6.65;
  caja(gx0, gx1, gy0, gy1, ZF - 0.05, ZF, 'concreto', 0xb4b6b8);
  caja(gx0, gx1, gy1 - 0.05, gy1, ZF - 0.09, ZF, 'liso', 0x55595c);
  caja(gx0, gx1, gy0, gy0 + 0.05, ZF - 0.09, ZF, 'liso', 0x55595c);
  caja(gx0, gx0 + 0.05, gy0, gy1, ZF - 0.09, ZF, 'liso', 0x55595c);
  caja(gx1 - 0.05, gx1, gy0, gy1, ZF - 0.09, ZF, 'liso', 0x55595c);
  const oct = (cx, cy, rx, ry, z, col) => {
    const p = [];
    for (let k = 0; k < 8; k++) {
      const t = Math.PI / 8 + k * Math.PI / 4;
      p.push([cx + rx * Math.cos(t), cy + ry * Math.sin(t), z]);
    }
    cuad(p[0], p[1], p[2], p[3], 'liso', col);
    cuad(p[0], p[3], p[4], p[7], 'liso', col);
    cuad(p[4], p[5], p[6], p[7], 'liso', col);
  };
  const letras = [
    [2.75, 5.72, 0.24, 0.2], [3.35, 5.8, 0.42, 0.55], [3.95, 5.65, 0.42, 0.5],
    [4.55, 5.72, 0.42, 0.52], [5.15, 5.6, 0.42, 0.5], [5.75, 5.68, 0.42, 0.48],
    [6.35, 5.72, 0.42, 0.38], [4.3, 5.25, 0.6, 0.22], [5.4, 5.2, 0.65, 0.22]
  ];
  letras.forEach(l => oct(l[0], l[1], l[2], l[3], ZF - 0.06, 0x3d3c78));
  letras.forEach(l => oct(l[0], l[1], l[2] - 0.07, l[3] - 0.07, ZF - 0.068, 0x8584bd));
  const trazo = (x0, y0, x1, y1, g, z, col) => {
    const dx = x1 - x0, dy = y1 - y0, L = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / L * g / 2, ny = dx / L * g / 2;
    cuad([x0 + nx, y0 + ny, z], [x1 + nx, y1 + ny, z], [x1 - nx, y1 - ny, z], [x0 - nx, y0 - ny, z], 'liso', col);
  };
  [
    [3.15, 6.15, 3.2, 5.5], [3.2, 5.5, 3.5, 5.5], [3.5, 5.5, 3.55, 6.15],
    [3.8, 5.35, 3.95, 6.0], [3.95, 6.0, 4.15, 5.35], [3.85, 5.6, 4.1, 5.6],
    [4.4, 5.4, 4.45, 6.1], [4.45, 6.1, 4.75, 5.85], [4.75, 5.85, 4.45, 5.7], [4.45, 5.7, 4.8, 5.4],
    [5.0, 5.3, 5.0, 5.95], [5.0, 5.95, 5.35, 5.85], [5.0, 5.6, 5.3, 5.6], [5.0, 5.3, 5.35, 5.3],
    [5.55, 5.35, 5.95, 6.0], [5.55, 6.0, 5.95, 5.35],
    [6.15, 5.95, 6.6, 5.9], [6.6, 5.9, 6.2, 5.5], [6.2, 5.5, 6.65, 5.5]
  ].forEach(t => trazo(t[0], t[1], t[2], t[3], 0.07, ZF - 0.076, 0x36356e));

  // parapets and roof
  caja(0, W, H, 7.72, ZF - 0.03, ZF + 0.4, 'concreto', grisOsc);
  caja(0, 0.2, 7.05, 7.6, ZF + 0.35, 22, 'concreto', 0x9a9c9c);
  caja(W - 0.2, W, 7.05, 7.6, ZF + 0.35, 22, 'concreto', 0x9a9c9c);
  techo(0.2, W - 0.2, ZF + 0.35, 22, 7.07, 'concreto', 0x7d7f7e);
  for (let i = 0; i < 9; i++) {
    const z = 6.6 + i * 1.7;
    caja(0.2, W - 0.2, 7.05, 7.11, z, z + 0.07, 'metal', 0x6a6d6e);
  }
  rejilla(1.6, 9.3, 9, 19, 2, 2, (a0, a1, b0, b1) => {
    const cx = (a0 + a1) / 2, cz = (b0 + b1) / 2;
    caja(cx - 0.6, cx + 0.6, 7.05, 7.25, cz - 0.9, cz + 0.9, 'metal', 0x8d9294);
    techo(cx - 0.52, cx + 0.52, cz - 0.82, cz + 0.82, 7.265, 'vidrio', 0x8fa0a6);
  });

  // oblique rear portion, following the lot line
  const zl = 29.4, zr = 22.5, muro = 0xaaaba8;
  cuad([0, 0, 22], [0, 0, zl], [0, 7.6, zl], [0, 7.6, 22], 'concreto', muro);
  cuad([W, 0, 22], [W, 0, zr], [W, 7.6, zr], [W, 7.6, 22], 'concreto', muro);
  cuad([0, 0, zl], [W, 0, zr], [W, 7.6, zr], [0, 7.6, zl], 'concreto', muro);
  cuad([0, 7.05, 22], [W, 7.05, 22], [W, 7.05, zr], [0, 7.05, zl], 'concreto', 0x7d7f7e);
  const atras = (t0, t1, y0, y1, o, mat, col) => {
    const P = (t, y) => [W * t + 0.535 * o, y, zl + (zr - zl) * t + 0.845 * o];
    cuad(P(t0, y0), P(t1, y0), P(t1, y1), P(t0, y1), mat, col);
  };
  for (let i = 0; i < 3; i++) {
    const t = 0.1 + i * 0.29;
    atras(t - 0.007, t + 0.217, 4.13, 5.67, 0.02, 'liso', 0xc4c7c7);
    atras(t, t + 0.1, 4.2, 5.6, 0.04, 'vidrio', 0x2f373c);
    atras(t + 0.11, t + 0.21, 4.2, 5.6, 0.04, 'vidrio', 0x2f373c);
    if (i !== 1) {
      atras(t - 0.007, t + 0.217, 1.13, 2.47, 0.02, 'liso', 0xc4c7c7);
      atras(t, t + 0.1, 1.2, 2.4, 0.04, 'vidrio', 0x2f373c);
      atras(t + 0.11, t + 0.21, 1.2, 2.4, 0.04, 'vidrio', 0x2f373c);
    }
  }
  atras(0.44, 0.55, 0, 2.3, 0.03, 'metal', anexoOsc);

  // ---------- SINGLE-STOREY GREY FRONT ANNEX ----------
  const X0 = 0.1, Z0 = 0.15;
  caja(X0, W - 0.05, 0, 2.6, Z0, ZF, 'liso', anexo);
  // sheet roof, rusty along the left edge
  inclinado(X0, W - 0.05, 2.64, Z0 + 0.15, 2.84, ZF, 'metal', 0x92928e);
  caja(X0, X0 + 0.12, 2.6, 2.74, Z0, ZF, 'metal', anexoClaro);
  caja(W - 0.17, W - 0.05, 2.6, 2.86, Z0, ZF, 'metal', anexoClaro);
  for (let i = 0; i < 24; i++) {
    const x = 0.4 + i * 0.43;
    inclinado(x, x + 0.07, 2.665, Z0 + 0.15, 2.865, ZF, 'metal', i < 4 ? 0x8a5a40 : 0xa5a6a2);
  }
  inclinado(X0 + 0.12, 0.38, 2.67, Z0 + 0.15, 2.87, ZF, 'metal', 0x94664a);
  // tall front fascia
  caja(X0 - 0.05, W, 2.52, 3.04, 0.02, 0.32, 'liso', anexoClaro);
  caja(X0 - 0.05, W, 3.04, 3.08, 0, 0.34, 'metal', 0xa0a6ac);
  caja(X0 - 0.05, W, 2.46, 2.52, 0.05, 0.2, 'liso', anexoOsc);
  for (const x of [3.7, 7.3]) {
    pano('frente', x - 0.01, x + 0.01, 2.52, 3.04, 0.01, 'liso', 0x6b737c);
  }

  // front pilasters, plinth and panel seams
  for (const x of [X0, 4.2, 7.1, W - 0.3]) {
    caja(x, x + 0.22, 0, 2.46, 0.05, Z0, 'liso', 0x7c8590);
  }
  caja(X0, W - 0.08, 0, 0.14, 0.09, Z0, 'liso', anexoOsc);
  caja(X0, W - 0.08, 2.08, 2.12, 0.11, Z0, 'liso', 0x646d77);
  for (const x of [1.6, 2.95, 5.35, 8.4, 9.55]) {
    pano('frente', x - 0.012, x + 0.012, 0.14, 2.46, Z0 - 0.012, 'liso', anexoOsc);
  }
  // metal door in the second bay
  caja(5.65, 6.85, 0, 2.08, 0.08, Z0, 'metal', anexoOsc);
  caja(5.72, 6.78, 0.04, 2.02, 0.05, Z0, 'metal', 0x78818c);
  pano('frente', 6.24, 6.26, 0.04, 2.02, 0.04, 'liso', 0x4d555e);
  caja(6.32, 6.38, 0.95, 1.12, 0.01, 0.06, 'metal', 0x33383d);
  caja(6.05, 6.17, 1.35, 1.45, 0.03, 0.06, 'metal', 0x3d4349);

  // black FRANDO tag, drawn with strokes on the first bay
  const tag = [
    [0.55, 1.1, 0.68, 1.85], [0.5, 1.82, 1.05, 1.92], [0.6, 1.5, 0.95, 1.55],
    [1.1, 1.0, 1.17, 1.55], [1.17, 1.55, 1.42, 1.45], [1.42, 1.45, 1.14, 1.28], [1.14, 1.28, 1.48, 1.02],
    [1.55, 1.05, 1.77, 1.6], [1.77, 1.6, 1.94, 1.08], [1.6, 1.25, 1.92, 1.28],
    [2.05, 1.1, 2.1, 1.58], [2.1, 1.58, 2.36, 1.12], [2.36, 1.12, 2.42, 1.62],
    [2.55, 1.12, 2.58, 1.62], [2.58, 1.62, 2.88, 1.4], [2.88, 1.4, 2.55, 1.12],
    [3.0, 1.36, 3.18, 1.54], [3.18, 1.54, 3.36, 1.36], [3.36, 1.36, 3.18, 1.16], [3.18, 1.16, 3.0, 1.36],
    [0.5, 0.92, 1.5, 0.84],
    [3.35, 1.9, 3.5, 2.03], [3.5, 2.03, 3.6, 1.85], [3.6, 1.85, 3.8, 2.03], [3.8, 2.03, 4.0, 1.88]
  ];
  tag.forEach(t => trazo(t[0], t[1], t[2], t[3], 0.035, Z0 - 0.02, 0x25292e));

  // left side of the annex: posts, rail and plinth
  for (const z of [Z0, 1.65, 3.1, ZF - 0.12]) {
    caja(0.03, X0, 0, 2.6, z, z + 0.1, 'liso', 0x7f8893);
  }
  caja(0.04, X0, 2.02, 2.1, Z0, ZF, 'liso', 0x7f8893);
  caja(0.04, X0, 0, 0.16, Z0, ZF, 'liso', anexoOsc);
  caja(0.01, X0 + 0.05, 2.54, 2.68, Z0, ZF, 'metal', 0x9aa1a8);

  // diagonal white braces from upper wall to annex roof
  for (const x of [0.6, 3.7, 6.55, 10.35]) {
    const g = 0.07, yb = 2.74, zb = 3.1, yt = 4.35;
    cuad([x, yb, zb], [x + g, yb, zb], [x + g, yt, ZF], [x, yt, ZF], 'metal', 0xd5d8d8);
    cuad([x, yb, zb], [x, yb + 0.09, zb], [x, yt + 0.09, ZF], [x, yt, ZF], 'metal', 0xc2c6c7);
    cuad([x + g, yb, zb], [x + g, yb + 0.09, zb], [x + g, yt + 0.09, ZF], [x + g, yt, ZF], 'metal', 0xc2c6c7);
    cuad([x, yb + 0.09, zb], [x + g, yb + 0.09, zb], [x + g, yt + 0.09, ZF], [x, yt + 0.09, ZF], 'metal', 0xd5d8d8);
    caja(x - 0.05, x + g + 0.05, 2.6, 2.84, zb - 0.08, zb + 0.08, 'metal', 0x8f9599);
  }
}
