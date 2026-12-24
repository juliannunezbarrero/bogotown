export const medidas = { ancho: 8.9, fondo: 13.3, alto: 6.15 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 8.9, B = 11.8;
  const CREMA = 0xe4d9ba, CREMA2 = 0xd8ccac, CORNISA = 0xeee6d2, BLANCO = 0xeeeeea;
  const MARCO = 0xd9d8d0, VIDRIO = 0x5f7f80, VIDRIO2 = 0x4c5a5c, TEJA = 0xa79a82;
  const PISO = 0xa5604c, OCRE = 0x7a6242;

  // ---------- Massing ----------
  caja(0, W, 0, 5.6, 0.3, B, 'concreto', CREMA);
  // front skin, leaving the garage and entrance recessed
  caja(0, W, 2.55, 5.6, 0, 0.3, 'concreto', CREMA);
  caja(0, 0.35, 0, 2.55, 0, 0.3, 'concreto', CREMA);
  caja(3.0, 3.35, 0, 2.55, 0, 0.3, 'concreto', CREMA);
  caja(4.65, W, 0, 2.55, 0, 0.3, 'concreto', CREMA);

  // ---------- Roof slab, eave and low parapets ----------
  caja(0, W, 5.6, 5.88, -0.55, B, 'liso', CORNISA);
  caja(0, W, 5.88, 5.95, -0.6, -0.42, 'liso', 0xcfc6b2);
  caja(0, 0.15, 5.88, 6.02, -0.42, B, 'concreto', CREMA2);
  caja(W - 0.15, W, 5.88, 6.02, -0.42, B, 'concreto', CREMA2);
  caja(0.15, W - 0.15, 5.88, 6.02, B - 0.15, B, 'concreto', CREMA2);
  techo(0.15, W - 0.15, -0.42, B - 0.15, 5.9, 'concreto', 0x99958b);
  caja(3.7, 5.2, 5.88, 6.1, 5.6, 7.1, 'concreto', CREMA2);
  techo(3.8, 5.1, 5.7, 7.0, 6.13, 'vidrio', 0x8fa5aa);
  caja(3.75, 5.15, 6.1, 6.12, 5.65, 7.05, 'metal', MARCO);

  // ---------- Upper floor windows: narrow / wide / narrow ----------
  const triple = (a, b) => {
    const y0 = 3.75, y1 = 5.15, s = 0.6;
    ventana('frente', a, a + s, y0, y1, 0, {vidrio: VIDRIO, marco: MARCO, grosor: 0.06});
    ventana('frente', a + s, b - s, y0, y1, 0, {vidrio: VIDRIO, marco: MARCO, grosor: 0.06});
    ventana('frente', b - s, b, y0, y1, 0, {vidrio: VIDRIO, marco: MARCO, grosor: 0.06});
    caja(a - 0.2, b + 0.15, y0 - 0.1, y0, -0.13, 0, 'liso', CORNISA);
    // security bars
    const n = 13;
    for (let i = 1; i < n; i++) {
      const x = a + (b - a) * i / n;
      caja(x - 0.009, x + 0.009, y0 + 0.03, y1 - 0.03, -0.045, -0.025, 'metal', 0xc3cbc4);
    }
    caja(a + s, b - s, y0 + 0.95, y0 + 0.97, -0.045, -0.025, 'metal', 0xc3cbc4);
  };
  triple(0.6, 3.4);
  triple(5.4, 8.2);

  // ---------- Garage door with small square panes ----------
  pano('frente', 0.35, 3.0, 0, 2.55, 0.29, 'liso', 0xe6e6e1);
  for (let i = 0; i <= 12; i++) {
    const x = 0.37 + i * 2.61 / 12;
    caja(x - 0.02, x + 0.02, 0.1, 1.85, 0.25, 0.3, 'metal', 0xd2d2cd);
  }
  rejilla(0.42, 2.93, 1.92, 2.47, 10, 2, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, 0.275, 'vidrio', 0x4a5355);
  }, {margenX: 0.035, margenY: 0.03});
  caja(1.65, 1.7, 0.1, 2.5, 0.23, 0.3, 'metal', 0xc4c4bf);

  // ---------- Entrance door ----------
  ventana('frente', 3.35, 4.65, 0.12, 2.55, 0.3, {vidrio: 0x5b5c58, marco: BLANCO, grosor: 0.08, nx: 2, ny: 1});
  pano('frente', 3.45, 3.97, 0.2, 1.05, 0.27, 'liso', 0xd6d4cc);
  pano('frente', 4.03, 4.55, 0.2, 1.05, 0.27, 'liso', 0xd6d4cc);
  for (let i = 1; i < 8; i++) {
    const x = 3.35 + 1.3 * i / 8;
    caja(x - 0.01, x + 0.01, 0.15, 2.5, 0.25, 0.27, 'metal', BLANCO);
  }
  for (let j = 0; j < 4; j++) {
    caja(3.4, 4.6, 0.6 + j * 0.5, 0.625 + j * 0.5, 0.25, 0.27, 'metal', BLANCO);
  }
  caja(3.35, 4.65, 0, 0.2, 0, 0.3, 'concreto', 0xb08a78);

  // ---------- Ground floor windows ----------
  ventana('frente', 5.1, 6.45, 0.9, 2.65, 0, {vidrio: VIDRIO2, marco: BLANCO, grosor: 0.08, nx: 2});
  ventana('frente', 6.45, 8.25, 0.9, 2.65, 0, {vidrio: VIDRIO2, marco: BLANCO, grosor: 0.08, nx: 2});
  pano('frente', 6.55, 8.15, 2.32, 2.56, -0.03, 'liso', 0xc9cbc8);
  caja(5.0, 8.35, 0.8, 0.9, -0.12, 0, 'liso', CORNISA);
  for (let i = 1; i < 20; i++) {
    const x = 5.1 + 3.15 * i / 20;
    caja(x - 0.009, x + 0.009, 0.93, 2.62, -0.05, -0.03, 'metal', BLANCO);
  }
  caja(5.1, 8.25, 1.75, 1.775, -0.05, -0.03, 'metal', BLANCO);

  // number plate, meter box and cable
  caja(4.78, 4.96, 2.5, 2.62, -0.025, 0, 'liso', 0xf4f4f0);
  caja(4.78, 4.96, 2.34, 2.46, -0.025, 0, 'liso', 0x8a4a3c);
  caja(8.5, 8.68, 3.1, 3.32, -0.08, 0, 'liso', 0xe9e9e4);
  caja(8.6, 8.625, 3.3, 5.6, -0.025, 0, 'liso', 0x55524c);

  // ---------- Front yard ----------
  caja(0, W, 0, 0.1, -1.42, 0.05, 'ladrillo', PISO);
  caja(W - 0.14, W, 0, 0.65, -1.36, 0, 'concreto', 0xe6e2d6);

  // ---------- Fence ----------
  const Z = -1.38, H = 2.75, H2 = 2.15, XC = 2.6, XG = 5.5;
  const bar = (x, z, y1, r) => caja(x - r, x + r, 0.05, y1, z - r, z + r, 'metal', BLANCO);
  const ax = 0.1, az = -0.08;

  // tall left stretch, running obliquely from the facade out to the corner
  for (let i = 0; i <= 18; i++) {
    const t = i / 18;
    bar(ax + (XC - ax) * t, az + (Z - az) * t, H, i === 0 || i === 18 ? 0.04 : 0.02);
  }
  for (const y of [0.15, 1.35, H - 0.1]) {
    cuad([ax, y, az], [XC, y, Z], [XC, y + 0.08, Z], [ax, y + 0.08, az], 'metal', BLANCO);
  }
  // tall front stretch
  for (let i = 1; i < 20; i++) bar(XC + (XG - XC) * i / 20, Z, H, 0.02);
  bar(XG, Z, H, 0.045);
  for (const y of [0.15, 1.35, H - 0.1]) {
    caja(XC, XG, y, y + 0.07, Z - 0.025, Z + 0.025, 'metal', BLANCO);
  }
  // return to the house
  caja(XG - 0.03, XG + 0.03, H - 0.1, H, Z, 0, 'metal', BLANCO);

  // corrugated tile capping, serrated along its edge
  cuad([ax, H, az], [XC, H, Z], [XC, H + 0.06, Z + 0.3], [ax + 0.1, H + 0.06, 0], 'liso', TEJA);
  inclinado(XC, XG + 0.05, H, Z - 0.04, H + 0.06, Z + 0.3, 'liso', TEJA);
  for (let i = 0; i <= 20; i++) {
    const t = i / 20, x = ax + (XC - ax) * t, z = az + (Z - az) * t;
    caja(x - 0.035, x + 0.035, H - 0.03, H + 0.07, z - 0.04, z + 0.07, 'liso', TEJA);
  }
  for (let i = 1; i <= 24; i++) {
    const x = XC + (XG - XC) * i / 24;
    caja(x - 0.035, x + 0.035, H - 0.03, H + 0.07, Z - 0.05, Z + 0.25, 'liso', TEJA);
  }

  // lower right stretch
  const XR = W - 0.05;
  for (let i = 1; i <= 20; i++) bar(XG + (XR - XG) * i / 20, Z, H2 + (i % 2 ? 0.12 : 0), 0.013);
  bar(XR, Z, H2, 0.04);
  bar(7.2, Z, H2, 0.035);
  caja(XG, XR, H2 - 0.1, H2, Z - 0.035, Z + 0.035, 'metal', 0xd5d5cf);
  caja(XG, XR, 0.13, 0.19, Z - 0.02, Z + 0.02, 'metal', BLANCO);
  caja(XG, XR, 1.1, 1.14, Z - 0.02, Z + 0.02, 'metal', BLANCO);

  // wrought-iron curls
  const aro = (cx, cy, r, g, z, color, n, tramos) => {
    for (let k = 0; k < tramos; k++) {
      const a = k * 2 * Math.PI / n, b = (k + 1) * 2 * Math.PI / n, q = r - g;
      cuad([cx + r * Math.cos(a), cy + r * Math.sin(a), z],
           [cx + r * Math.cos(b), cy + r * Math.sin(b), z],
           [cx + q * Math.cos(b), cy + q * Math.sin(b), z],
           [cx + q * Math.cos(a), cy + q * Math.sin(a), z], 'metal', color);
    }
  };
  for (let i = 0; i < 10; i++) {
    for (let j = 0; j < 6; j++) {
      const cx = XG + (XR - XG) * (i + 0.5) / 10;
      aro(cx, 0.36 + j * 0.31, 0.09, 0.02, Z - 0.016, BLANCO, 8, 7);
    }
  }
  // scroll ornaments on the tall fence
  for (const cx of [3.3, 4.75]) {
    for (const sx of [-1, 1]) {
      for (const sy of [-1, 1]) {
        aro(cx + sx * 0.13, 0.95 + sy * 0.14, 0.13, 0.028, Z - 0.024, OCRE, 10, 10);
        aro(cx + sx * 0.15, 0.95 + sy * 0.16, 0.065, 0.025, Z - 0.026, OCRE, 8, 8);
      }
    }
    caja(cx - 0.27, cx + 0.27, 0.935, 0.965, Z - 0.03, Z + 0.01, 'metal', OCRE);
    caja(cx - 0.015, cx + 0.015, 0.67, 1.23, Z - 0.03, Z + 0.01, 'metal', OCRE);
  }

  // ---------- Back facade (inferred) ----------
  for (const a of [0.9, 5.6]) {
    ventana('fondo', a, a + 2.3, 3.8, 5.1, B, {vidrio: VIDRIO, marco: MARCO, nx: 3});
  }
  ventana('fondo', 4.0, 4.8, 4.3, 5.1, B, {vidrio: VIDRIO, marco: MARCO});
  ventana('fondo', 0.9, 3.2, 1.0, 2.5, B, {vidrio: VIDRIO2, marco: MARCO, nx: 3});
  ventana('fondo', 5.6, 7.9, 0.1, 2.5, B, {vidrio: VIDRIO2, marco: MARCO, nx: 3});
}
