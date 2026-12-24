export const medidas = { ancho: 11.6, fondo: 7.0, alto: 8.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 11.6, F = 7.0, D = 0.3;
  const BLANCO = 0xe4e4e0, VERDE = 0x2f8a4e, NARIZ = 0x1f6e45, ZOCALO = 0x2c6b47;
  const GRIS = 0x8b9198, ALU = 0xc6cacc, CORT = 0xa3a7aa, VID = 0x4a5256, OSC = 0x22272a, BL = 0xf4f5f3;

  // ---------- Massing ----------
  caja(0, W, 0, 5.9, D, F, 'liso', BLANCO);
  const muro = (x0, x1, y0, y1) => caja(x0, x1, y0, y1, 0, D, 'liso', BLANCO);
  muro(0, 0.6, 0, 3.0);
  muro(0.6, 3.45, 0, 0.7);
  muro(3.45, 4.85, 0, 3.0);
  muro(6.05, 7.7, 0, 3.0);
  muro(10.4, W, 0, 3.0);
  muro(0, W, 3.0, 4.15);
  muro(0, 4.2, 4.15, 5.5);
  muro(6.3, W, 4.15, 5.5);
  muro(0, W, 5.5, 6.5);

  // green plinth
  const zoc = [[0, 3.45], [3.45, 4.85], [6.05, 7.7], [10.4, W]];
  for (const [a, b] of zoc) caja(a, b, 0, 0.68, -0.03, 0, 'liso', ZOCALO);

  // ---------- Roof and rear gable wall ----------
  inclinado(0, W, 6.0, D, 7.4, 6.75, 'metal', 0x8d9191);
  for (const x of [0.01, W - 0.01])
    cuad([x, 5.9, D], [x, 5.9, 6.75], [x, 7.4, 6.75], [x, 6.0, D], 'concreto', 0xc9c8c2);
  for (let i = 1; i < 12; i++) {
    const x = i * W / 12;
    inclinado(x - 0.03, x + 0.03, 6.03, D, 7.43, 6.75, 'metal', 0x747979);
  }
  caja(0, W, 5.9, 7.6, 6.75, F, 'concreto', 0xc4c4be);
  for (const z of [6.75, F]) {
    cuad([0, 7.6, z], [5.8, 7.6, z], [5.8, 8.1, z], [0, 7.75, z], 'concreto', 0xc4c4be);
    cuad([5.8, 7.6, z], [W, 7.6, z], [W, 7.75, z], [5.8, 8.1, z], 'concreto', 0xc4c4be);
  }
  cuad([0, 7.75, 6.75], [5.8, 8.1, 6.75], [5.8, 8.1, F], [0, 7.75, F], 'concreto', 0x85867f);
  cuad([5.8, 8.1, 6.75], [W, 7.75, 6.75], [W, 7.75, F], [5.8, 8.1, F], 'concreto', 0x85867f);
  for (const x of [0, W])
    cuad([x, 7.6, 6.75], [x, 7.6, F], [x, 7.75, F], [x, 7.75, 6.75], 'concreto', 0xc4c4be);

  // ---------- Fascia sign ----------
  caja(0, W, 5.5, 6.56, -0.14, 0.02, 'liso', VERDE);
  caja(0, W, 6.56, 6.61, -0.16, 0.06, 'metal', 0xd5d9d6);
  caja(0, W, 5.45, 5.5, -0.14, 0, 'metal', 0x9da39f);
  aviso('frente', 3.2, 8.0, 5.58, 6.42, -0.15, 'servientrega', {fondo: VERDE, tinta: 0xf6f8f5});
  caja(2.2, 2.23, 6.5, 7.3, 0.08, 0.11, 'metal', 0x4a4d4f);

  // polyline strokes on a front plane
  const trazo = (pts, g, z, col) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const [x0, y0] = pts[i], [x1, y1] = pts[i + 1];
      const l = Math.hypot(x1 - x0, y1 - y0);
      const nx = -(y1 - y0) / l * g / 2, ny = (x1 - x0) / l * g / 2;
      cuad([x0 - nx, y0 - ny, z], [x1 - nx, y1 - ny, z], [x1 + nx, y1 + ny, z], [x0 + nx, y0 + ny, z], 'liso', col);
    }
  };
  // leaf-shaped logo with the S
  {
    const cx = 2.5, cy = 6.02, h = 0.42, r = 0.36, z = -0.155;
    const hoja = [[cx - h, cy - h]];
    for (let i = 0; i <= 6; i++) {
      const t = Math.PI - i * Math.PI / 12;
      hoja.push([cx - h + r + r * Math.cos(t), cy + h - r + r * Math.sin(t)]);
    }
    hoja.push([cx + h, cy + h]);
    for (let i = 0; i <= 6; i++) {
      const t = -i * Math.PI / 12;
      hoja.push([cx + h - r + r * Math.cos(t), cy - h + r + r * Math.sin(t)]);
    }
    hoja.push([cx - h, cy - h]);
    trazo(hoja, 0.035, z, BL);
    trazo([[cx + 0.27, cy + 0.13], [cx + 0.17, cy + 0.23], [cx, cy + 0.26], [cx - 0.17, cy + 0.23],
      [cx - 0.26, cy + 0.13], [cx - 0.17, cy + 0.03], [cx, cy], [cx + 0.17, cy - 0.03],
      [cx + 0.26, cy - 0.13], [cx + 0.17, cy - 0.23], [cx, cy - 0.26], [cx - 0.17, cy - 0.23],
      [cx - 0.27, cy - 0.13]], 0.075, z, BL);
  }

  // ---------- Upper floor windows ----------
  for (const [a, b] of [[1.0, 1.5], [1.5, 3.6], [3.6, 4.15], [6.35, 6.95], [6.95, 9.1], [9.1, 9.6]])
    ventana('frente', a, b, 4.22, 5.42, 0, {vidrio: 0x666b6b, marco: ALU, grosor: 0.05, saliente: 0.05});
  caja(0.95, 4.2, 4.16, 4.22, -0.09, 0, 'metal', ALU);
  caja(6.3, 9.65, 4.16, 4.22, -0.09, 0, 'metal', ALU);

  // dark opening the aircraft comes out of
  pano('frente', 4.2, 6.3, 4.15, 5.5, D - 0.01, 'liso', 0x25292a);
  caja(4.2, 6.3, 5.38, 5.46, 0.02, 0.1, 'metal', 0x3a3d3c);

  // ---------- Aircraft nose ----------
  const cx = 5.25, N = 32;
  // z, half width, bottom, widest height, top
  const est = [
    [0.28, 1.0, 2.95, 3.95, 5.15],
    [-0.35, 1.0, 2.95, 3.95, 5.15],
    [-0.6, 0.98, 3.0, 3.95, 5.05],
    [-0.85, 0.93, 3.08, 3.95, 4.62],
    [-1.0, 0.86, 3.14, 3.94, 4.52],
    [-1.15, 0.76, 3.24, 3.93, 4.42],
    [-1.28, 0.62, 3.37, 3.92, 4.30],
    [-1.38, 0.46, 3.51, 3.90, 4.18],
    [-1.45, 0.29, 3.66, 3.89, 4.06],
    [-1.49, 0.12, 3.79, 3.88, 3.95]
  ];
  const pt = (e, i, s) => {
    const a = i / N * Math.PI * 2, c = Math.cos(a), sn = Math.sin(a);
    const ry = sn >= 0 ? e[4] - e[3] : e[3] - e[2];
    return [cx + (e[1] + s) * c, e[3] + (ry + s) * sn, e[0]];
  };
  for (let k = 0; k < est.length - 1; k++) {
    for (let i = 0; i < N; i++) {
      const vid = (k === 2 && i >= 3 && i <= 12) ||
                  (k === 1 && (i === 3 || i === 4 || i === 11 || i === 12));
      cuad(pt(est[k], i, 0), pt(est[k], i + 1, 0), pt(est[k + 1], i + 1, 0), pt(est[k + 1], i, 0),
        vid ? 'vidrio' : 'liso', vid ? 0x2b3835 : NARIZ);
    }
  }
  pano('frente', cx - 0.1, cx + 0.1, 3.81, 3.94, -1.488, 'liso', NARIZ);
  // windshield posts
  for (const i of [3, 5, 8, 11, 13])
    cuad(pt(est[2], i - 0.17, 0.012), pt(est[2], i + 0.17, 0.012),
      pt(est[3], i + 0.17, 0.012), pt(est[3], i - 0.17, 0.012), 'liso', 0x2b7d51);
  // logo on both cheeks
  aviso('izq', -0.72, -0.42, 3.72, 4.1, cx - 1.01, 'S', {fondo: NARIZ, tinta: BL});
  aviso('der', -0.72, -0.42, 3.72, 4.1, cx + 1.01, 'S', {fondo: NARIZ, tinta: BL});

  // ---------- Wings and propellers ----------
  for (const s of [-1, 1]) {
    const r = cx + s * 0.9, t = cx + s * 5.15;
    const zr = -0.38, zt = -0.16;
    cuad([r, 4.14, 0], [t, 4.07, 0], [t, 4.07, zt], [r, 4.14, zr], 'liso', 0x2b7d51);
    cuad([r, 3.92, 0], [t, 4.0, 0], [t, 4.0, zt], [r, 3.92, zr], 'liso', NARIZ);
    cuad([r, 3.92, zr], [t, 4.0, zt], [t, 4.07, zt], [r, 4.14, zr], 'liso', NARIZ);
    cuad([t, 4.0, 0], [t, 4.07, 0], [t, 4.07, zt], [t, 4.0, zt], 'liso', NARIZ);
    for (const d of [1.95, 3.6]) {
      const hx = cx + s * d, hy = 3.86;
      caja(hx - 0.15, hx + 0.15, hy - 0.1, hy + 0.1, -0.44, 0, 'metal', 0x34393a);
      caja(hx - 0.1, hx + 0.1, hy - 0.15, hy + 0.15, -0.44, 0, 'metal', 0x34393a);
      caja(hx - 0.055, hx + 0.055, hy - 0.055, hy + 0.055, -0.54, -0.44, 'liso', BL);
      for (let b = 0; b < 3; b++) {
        const a = 1.95 + b * Math.PI * 2 / 3 + d * 0.15;
        const c = Math.cos(a), n = Math.sin(a);
        const q = (u, v, z) => [hx + c * u - n * v, hy + n * u + c * v, z];
        cuad(q(0.02, -0.03, -0.51), q(0.36, -0.06, -0.52), q(0.36, 0.05, -0.48), q(0.02, 0.03, -0.49), 'liso', BL);
      }
    }
  }

  // ---------- Ground floor ----------
  const persiana = (x0, x1, y0, y1) => {
    caja(x0, x1, y0, y1, 0.08, D, 'metal', CORT);
    const n = Math.round((y1 - y0) / 0.09);
    for (let i = 0; i < n; i++) {
      const y = y0 + (i + 0.15) * (y1 - y0) / n;
      caja(x0, x1, y, y + 0.05, 0.055, 0.08, 'metal', 0xb4b8ba);
    }
  };
  const portada = (x0, x1, y0, yt) => {
    caja(x0, x1, yt, 3.0, -0.05, D, 'metal', GRIS);
    caja(x0, x0 + 0.1, y0, yt, -0.05, D, 'metal', GRIS);
    caja(x1 - 0.1, x1, y0, yt, -0.05, D, 'metal', GRIS);
  };

  // left shop window
  portada(0.6, 3.45, 0.7, 2.72);
  persiana(0.7, 3.35, 2.24, 2.72);
  {
    const o = {vidrio: VID, marco: ALU, grosor: 0.05, saliente: 0.05};
    const xs = [0.7, 1.58, 2.47, 3.35];
    for (let i = 0; i < 3; i++) {
      if (i === 1) ventana('frente', xs[i], xs[i + 1], 0.74, 2.24, D, o);
      else {
        ventana('frente', xs[i], xs[i + 1], 0.74, 1.85, D, o);
        ventana('frente', xs[i], xs[i + 1], 1.85, 2.24, D, o);
      }
    }
    caja(0.6, 3.45, 0.68, 0.74, -0.07, D, 'metal', ALU);
  }

  // door under the nose
  portada(4.85, 6.05, 0, 2.72);
  persiana(4.95, 5.95, 2.36, 2.72);
  caja(4.95, 5.95, 0.03, 2.36, 0.2, D, 'metal', 0xc9ccd0);
  caja(4.95, 5.95, 1.0, 1.04, 0.17, 0.2, 'metal', 0x878c90);
  caja(5.83, 5.88, 1.08, 1.24, 0.15, 0.2, 'metal', 0x4b4f52);
  caja(4.95, 5.95, 0, 0.03, 0.02, D, 'concreto', 0x8c8a84);

  // customer entrance on the right
  portada(7.7, 10.4, 0, 2.78);
  persiana(7.8, 10.3, 2.42, 2.78);
  ventana('frente', 7.8, 8.65, 0.04, 2.42, D, {vidrio: OSC, marco: 0x6f757a, grosor: 0.05, saliente: 0.04});
  ventana('frente', 8.65, 10.3, 0.04, 2.42, D, {vidrio: 0x39403f, marco: 0x6f757a, grosor: 0.05, saliente: 0.04, nx: 2});
  caja(7.8, 10.3, 0, 0.04, 0.02, D, 'concreto', 0x8c8a84);

  // small details: number plate, round yellow sign, camera
  caja(4.42, 4.76, 2.7, 2.82, -0.02, 0, 'metal', 0x2c332f);
  {
    const x = 10.85, y = 2.85, r = 0.15, z = -0.03;
    caja(x - 0.08, x + 0.08, y - 0.08, y + 0.08, -0.03, 0, 'metal', 0x3b3420);
    const p = (i, q) => [x + q * Math.cos(i * Math.PI / 6), y + q * Math.sin(i * Math.PI / 6), z];
    for (let i = 0; i < 12; i++)
      cuad(p(i, 0.075), p(i + 1, 0.075), p(i + 1, r), p(i, r), 'liso', 0xc08a2c);
  }
  caja(11.05, 11.13, 3.55, 3.63, -0.16, 0, 'metal', 0xd8dad8);
  caja(11.07, 11.11, 3.57, 3.61, -0.17, -0.16, 'liso', 0x1c1e1f);

  // ---------- Back (inferred): plain wall with modest windows ----------
  for (const [a, b] of [[1.4, 3.0], [5.0, 6.6], [8.6, 10.2]])
    ventana('fondo', a, b, 4.2, 5.2, F, {vidrio: VID, marco: ALU, grosor: 0.05, saliente: 0, nx: 2});
}
