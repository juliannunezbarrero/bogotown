export const medidas = { ancho: 223.7, fondo: 129.4, alto: 20.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const H = 17.6, R = 16.9, FH = H / 27, GT = FH * 21;
  const X0 = 0.5, X1 = 222.3;
  const GRIS = 0x5b5a5b, CLARO = 0x7f7d79, OSC = 0x4d4c4e, JUNTA = 0x363638;
  const ROJO = 0xb5181e, ROJO2 = 0x8c1217, NEGRO = 0x232427, PLATA = 0xa9adb0;
  const VID = 0x2c333b, VID2 = 0x46525a;

  // ---------- main volumes ----------
  caja(X0, X1, 0, R, 4, 68.5, 'liso', GRIS);
  caja(5.4, X1, 0, R, 68.5, 75.6, 'liso', GRIS);
  caja(9.5, X1, 0, R, 75.6, 108.5, 'liso', GRIS);
  caja(9.5, 214.2, 0, R, 108.5, 128.7, 'liso', GRIS);
  caja(6.1, 9.5, 0, R, 91.6, 128.7, 'liso', GRIS);

  // front strip, with openings between the two solid ends
  caja(X0, 39, 0, R, 0, 4, 'liso', GRIS);
  caja(189, X1, 0, R, 0, 4, 'liso', GRIS);
  caja(39, 189, GT, R, 0, 4, 'liso', GRIS);

  // parapets
  const par = (a, b, c, d) => caja(a, b, R, H, c, d, 'liso', GRIS);
  par(X0, X1, 0, 0.35);
  par(X0, X0 + 0.35, 0.35, 68.5);
  par(X1 - 0.35, X1, 0.35, 108.5);
  par(X0, 5.75, 68.15, 68.5);
  par(5.4, 5.75, 68.5, 75.6);
  par(5.4, 9.85, 75.25, 75.6);
  par(9.5, 9.85, 75.6, 91.6);
  par(6.1, 9.85, 91.6, 91.95);
  par(6.1, 6.45, 91.95, 128.7);
  par(6.1, 214.2, 128.35, 128.7);
  par(213.85, 214.2, 108.5, 128.35);
  par(213.85, X1, 108.15, 108.5);
  caja(X0, X1, H, H + 0.06, -0.04, 0.4, 'metal', 0x77787a);

  // ---------- panelled cladding ----------
  const azar = (i, j, s) => {
    let n = Math.imul(i + 11, 374761393) + Math.imul(j + 7, 668265263) + Math.imul(s, 982451653);
    n = Math.imul(n ^ (n >>> 13), 1274126177);
    return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
  };
  const fachada = (cara, a0, a1, j0, j1, p, paso, dens, seed, huecos) => {
    const s = (cara === 'frente' || cara === 'izq') ? -1 : 1;
    const n = Math.max(1, Math.round((a1 - a0) / paso)), w = (a1 - a0) / n;
    for (let i = 0; i < n; i++) for (let j = j0; j < j1; j++) {
      const r = azar(i, j, seed);
      if (r > dens && r < 1 - dens * 0.35) continue;
      const u0 = a0 + i * w, u1 = u0 + w, v0 = j * FH, v1 = v0 + FH;
      let tapa = false;
      for (const h of huecos) if (u0 >= h[0] - 0.1 && u1 <= h[1] + 0.1 && v0 >= h[2] - 0.1 && v1 <= h[3] + 0.1) tapa = true;
      if (!tapa) pano(cara, u0, u1, v0, v1, p + s * 0.012, 'liso', r <= dens ? CLARO : OSC);
    }
    for (let j = Math.max(1, j0); j < j1; j++) pano(cara, a0, a1, j * FH - 0.018, j * FH + 0.018, p + s * 0.024, 'liso', JUNTA);
    for (let i = 1; i < n; i++) pano(cara, a0 + i * w - 0.015, a0 + i * w + 0.015, j0 * FH, j1 * FH, p + s * 0.024, 'liso', JUNTA);
  };
  fachada('frente', X0, 39, 0, 27, 0, 1.2, 0.24, 1, [[2.6, 12.6, 5, 14.4], [15.2, 22.2, 6.8, 14.1]]);
  fachada('frente', 39, 189, 21, 27, 0, 1.2, 0.22, 2, []);
  fachada('frente', 189, X1, 0, 27, 0, 1.2, 0.24, 3, [[212, 221, 5.5, 13.1], [196, 209, 5.4, 13]]);
  fachada('izq', 0, 68.5, 0, 27, X0, 1.5, 0.18, 4, []);
  fachada('der', 0, 46, 0, 6, X1, 1.5, 0.2, 5, []);
  fachada('der', 46, 108.5, 0, 27, X1, 1.6, 0.17, 6, [[50, 64, 0, 13]]);
  fachada('fondo', 6.1, 214.2, 0, 27, 128.7, 3, 0.12, 7, []);
  fachada('izq', 91.6, 128.7, 0, 27, 6.1, 2, 0.13, 8, []);
  // dark groove over the base course
  pano('frente', X0, 39, 1.24, 1.33, -0.035, 'liso', 0x242426);
  pano('frente', 189, X1, 0.02, 0.14, -0.035, 'liso', 0x242426);

  // ---------- windows in the solid ends ----------
  const ventanal = (a0, a1, ys, nx, claras) => {
    const y0 = ys[0], y1 = ys[ys.length - 1];
    caja(a0, a1, y0, y1, -0.06, 0.1, 'metal', NEGRO);
    for (let k = 0; k < ys.length - 1; k++)
      ventana('frente', a0, a1, ys[k], ys[k + 1], -0.07, {
        vidrio: claras.indexOf(k) >= 0 ? VID2 : VID, marco: PLATA, grosor: 0.06, saliente: 0.05, nx: 1, ny: 1 });
    for (let i = 1; i < nx; i++) {
      const x = a0 + (a1 - a0) * i / nx;
      caja(x - 0.02, x + 0.02, y0, y1, -0.1, -0.05, 'metal', 0x1c1f23);
    }
  };
  ventanal(15.2, 22.2, [6.8, 8.7, 10.6, 11.35, 12, 12.25, 14.1], 6, [2, 3]);
  ventanal(196, 209, [5.4, 7.6, 9.6, 10.9, 11.25, 13], 11, [2, 3]);
  caja(197.6, 199.2, 13.25, 13.75, -0.06, 0.1, 'metal', 0x26282b);
  pano('frente', 198.6, 199.1, 13.3, 13.7, -0.075, 'liso', 0xc9c9c5);

  // service door, left end
  caja(5.8, 7.6, 0, 2.4, -0.06, 0.1, 'metal', 0x4b4f55);
  pano('frente', 5.9, 6.68, 0.05, 2.3, -0.075, 'metal', 0x7d838b);
  pano('frente', 6.72, 7.5, 0.05, 2.3, -0.075, 'metal', 0x7d838b);

  // ---------- long glazed centre ----------
  const YB = 5.8;
  caja(39, 165.5, YB, GT, 0.45, 4, 'liso', NEGRO);
  for (let i = 0; i < 11; i++) {
    const w = 126.5 / 11;
    ventana('frente', 39 + i * w, 39 + (i + 1) * w, YB + 0.1, GT, 0.42, { vidrio: VID, marco: 0x1d2126, grosor: 0.05, saliente: 0.04, nx: 9, ny: 1 });
  }
  for (const y of [8.4, 10.2, 11.9]) caja(39, 165.5, y - 0.04, y + 0.04, 0.3, 0.46, 'metal', PLATA);
  caja(39, 165.5, GT - 0.12, GT, 0.2, 0.46, 'metal', 0x3a3c40);
  caja(38.94, 39.06, YB, GT, -0.04, 0.45, 'metal', PLATA);
  // ledge between the base and the upper glass
  caja(39, 165.5, YB - 0.08, YB + 0.06, -0.1, 0.5, 'metal', PLATA);
  caja(39, 165.5, YB + 0.3, YB + 0.36, 0.1, 0.46, 'metal', PLATA);

  // red base
  caja(45, 136, 0, YB - 0.08, 0.1, 4, 'liso', ROJO);
  caja(39, 45, 4.4, YB - 0.08, 0.1, 4, 'liso', ROJO);
  caja(45, 136, 0, 0.5, -0.02, 0.12, 'concreto', 0x7b7a78);
  for (let x = 46.5; x < 136; x += 1.5) pano('frente', x - 0.015, x + 0.015, 0.5, YB - 0.1, 0.08, 'liso', ROJO2);
  for (const y of [2.1, 3.9]) pano('frente', 45, 136, y - 0.025, y + 0.025, 0.075, 'metal', 0xc9898a);
  pano('frente', 39, 45, 4.4, 4.5, 0.08, 'metal', 0x2b2b2d);
  aviso('frente', 48.5, 64.5, 2.35, 5.05, 0.03, 'METRÓPOLIS +', { fondo: ROJO, tinta: 0xf2f2f2 });
  aviso('frente', 88, 104, 2.35, 5.05, 0.03, 'METRÓPOLIS +', { fondo: ROJO, tinta: 0xf2f2f2 });
  caja(45.6, 46.4, 0.7, 2.1, 0.02, 0.12, 'liso', 0xe0b84a);

  // left entrance, recessed
  caja(39, 45, 2.9, 4.4, 1.6, 4, 'liso', ROJO);
  aviso('frente', 39.2, 44.8, 2.95, 4.25, 1.57, 'ESPECIAL EN FAMILIA', { fondo: 0xd63a2c, tinta: 0xffffff });
  ventana('frente', 39, 45, 0, 2.9, 3.95, { vidrio: 0x3b444b, marco: PLATA, nx: 4, ny: 1 });
  caja(40.3, 41.5, 0, 2.9, 1.65, 1.8, 'liso', ROJO);
  caja(41.6, 42.8, 0, 2.9, 1.65, 1.8, 'liso', ROJO);
  caja(41.5, 41.6, 0, 2.9, 1.55, 1.85, 'metal', PLATA);
  caja(44, 45, 0, 2.9, 1.65, 1.8, 'liso', ROJO);

  // glazed ground floor beside the red portal
  caja(136, 165.5, 0, YB - 0.08, 0.45, 4, 'liso', NEGRO);
  for (let i = 0; i < 4; i++) {
    const w = 29.5 / 4;
    ventana('frente', 136 + i * w, 136 + (i + 1) * w, 0.15, YB - 0.1, 0.42, { vidrio: 0x272e34, marco: 0x1d2126, grosor: 0.06, saliente: 0.05, nx: 5, ny: 1 });
  }
  for (const y of [2.4, 4.2]) caja(136, 165.5, y - 0.03, y + 0.03, 0.3, 0.46, 'metal', PLATA);
  aviso('frente', 137, 141, 2.7, 4.1, 0.28, 'METRÓPOLIS', { fondo: 0xe8a23a, tinta: 0xffffff });
  caja(137, 141, 2.7, 4.1, 0.3, 0.46, 'liso', 0xe8a23a);

  // red portal, full height
  caja(165.5, 178, 0, GT - 0.02, -0.25, 4, 'liso', ROJO);
  for (const y of [2.3, 4.1, 5.9, 7.9, 9.9, 11.8]) pano('frente', 165.5, 178, y - 0.025, y + 0.025, -0.27, 'metal', 0xc98a8a);
  for (let i = 1; i < 9; i++) pano('frente', 165.5 + i * 12.5 / 9 - 0.015, 165.5 + i * 12.5 / 9 + 0.015, 0, GT - 0.03, -0.265, 'liso', ROJO2);

  // recessed glass and main entrance on the right
  caja(178, 189, 3.8, GT, 1.8, 4, 'liso', NEGRO);
  ventana('frente', 178, 189, 5.4, GT, 1.77, { vidrio: VID, marco: 0x1d2126, grosor: 0.07, saliente: 0.05, nx: 8, ny: 1 });
  for (const y of [5.4, 5.75, 7.9, 9.9, 11.8]) caja(178, 189, y - 0.04, y + 0.04, 1.62, 1.81, 'metal', PLATA);
  pano('frente', 178, 189, 3.8, 5.35, 1.77, 'vidrio', 0x20262b);
  ventana('frente', 178, 189, 0, 3.8, 3.95, { vidrio: 0x333c43, marco: PLATA, nx: 7, ny: 2 });
  caja(178, 180.6, 0, 3.8, 1.8, 4, 'liso', ROJO);
  caja(181.4, 184.8, 2.3, 3.8, 1.7, 1.85, 'liso', 0xd8642a);
  aviso('frente', 181.5, 184.7, 2.4, 3.7, 1.68, 'METRÓPOLIS', { fondo: 0xd8642a, tinta: 0xffffff });

  // ---------- sign walls ----------
  const cartel = (x0, x1, y0, y1, lista) => {
    caja(x0 - 0.1, x1 + 0.1, y0 - 0.1, y1 + 0.1, -0.28, 0.1, 'metal', 0x17181a);
    const w = x1 - x0, h = y1 - y0, m = 0.04;
    for (const [a, b, c, d, t, f, k] of lista)
      aviso('frente', x0 + a * w + m, x0 + b * w - m, y0 + c * h + m, y0 + d * h - m, -0.31, t, { fondo: f, tinta: k });
  };
  const BL = 0xf0f0ee;
  // right end
  cartel(212, 221, 5.5, 13.1, [
    [0, 0.66, 0.75, 1, 'OLIMPICA', 0xd8232f, 0xffffff],
    [0.66, 1, 0.75, 1, 'Bowlopolis', 0x202226, 0xf0a050],
    [0, 0.32, 0.5, 0.75, 'smartfit', 0x1b1b1d, 0xf5b22a],
    [0.32, 0.66, 0.5, 0.75, 'METE GOL', 0x7fae8c, 0xf4e04a],
    [0.66, 1, 0.5, 0.75, 'DAVIVIENDA', BL, 0xd2342c],
    [0, 0.32, 0.25, 0.5, 'COLMÉDICA', 0x24386f, 0xffffff],
    [0.32, 0.66, 0.25, 0.5, 'Dollarcity', 0x17382a, 0xf6d72c],
    [0.66, 1, 0.25, 0.5, 'CITY PARK', BL, 0x7a3f97],
    [0, 0.33, 0, 0.25, 'MINISO', BL, 0xd8232f]
  ]);
  // left end
  cartel(2.6, 12.6, 5, 14.4, [
    [0, 1, 0.62, 1, ' ', 0x242222, 0xffffff],
    [0, 0.25, 0.42, 0.62, 'Santana', 0xb8433f, 0xf3e6dc],
    [0.25, 0.73, 0.42, 0.62, 'CCO credibanco', 0x2c2d35, 0xffffff],
    [0, 0.25, 0.21, 0.42, 'Recio', 0x25332f, 0xf0f0ea],
    [0.73, 0.865, 0.52, 0.62, 'LEÑOS', BL, 0x8a9a3a],
    [0.865, 1, 0.52, 0.62, 'Presto', BL, 0xd8342f],
    [0.73, 0.865, 0.42, 0.52, 'AVENA', BL, 0x2c55a5],
    [0.865, 1, 0.42, 0.52, 'Carnes', 0xe9b13c, 0x7a2a1c],
    [0.84, 1, 0.315, 0.42, 'EL CORRAL', BL, 0xb5652a],
    [0.84, 1, 0.21, 0.315, 'LUNCH trio', BL, 0x3a3a34],
    [0.25, 0.37, 0.315, 0.42, 'CHALLENGER', 0x2a3f9a, 0xffffff],
    [0.37, 0.49, 0.315, 0.42, 'droguerías', 0x5a3a86, 0xffffff],
    [0.49, 0.61, 0.315, 0.42, 'OZEKI', 0x3a3438, 0xffffff],
    [0.61, 0.73, 0.315, 0.42, 'Frisby', 0xe9b93c, 0xc0282a],
    [0.73, 0.84, 0.315, 0.42, 'KARRO', 0x4a3a3c, 0xe8e0dc],
    [0.25, 0.37, 0.21, 0.315, 'IMUSA', 0xc93a3c, 0xffffff],
    [0.37, 0.49, 0.21, 0.315, '+', 0xe6c640, 0x2f8a4a],
    [0.49, 0.61, 0.21, 0.315, 'D1', 0xc8383a, 0xffffff],
    [0.61, 0.73, 0.21, 0.315, "KEVIN'S", 0x5e2c40, 0xffffff],
    [0.73, 0.84, 0.21, 0.315, 'KFC', 0xc8303a, 0xffffff],
    [0, 0.11, 0.105, 0.21, 'natura', 0x3f9a7c, 0xffffff],
    [0.11, 0.22, 0.105, 0.21, 'KAVAK', 0x2c50b0, 0xffffff],
    [0, 0.11, 0, 0.105, 'Amway', 0x24408c, 0xffffff],
    [0.11, 0.22, 0, 0.105, 'Claro', 0xd0342f, 0xffffff],
    [0.22, 0.48, 0, 0.21, 'SALUD BOLÍVAR', BL, 0x2f7a48]
  ]);
  aviso('frente', 5.6, 9.6, 12.05, 14.0, -0.335, 'CC', { fondo: 0x242222, tinta: 0xe2e2e0 });
  aviso('frente', 4.0, 11.2, 10.95, 12.05, -0.335, 'CINE COLOMBIA', { fondo: 0x242222, tinta: 0xe2e2e0 });
  // orange Panamericana panels with their rounded cream label
  const panamericana = (x0, x1, y0, y1) => {
    const h = y1 - y0, w = x1 - x0, cy = (y0 + y1) / 2, r = h * 0.21;
    pano('frente', x0, x1, y0, y1, -0.31, 'liso', 0xe2552f);
    const capsula = (rr, z, col) => {
      const a = x0 + w * 0.1 + r, b = x1 - w * 0.1 - r;
      pano('frente', a, b, cy - rr, cy + rr, z, 'liso', col);
      for (const [cx, s] of [[a, -1], [b, 1]]) for (let k = 0; k < 6; k++) {
        const t0 = -Math.PI / 2 + k * Math.PI / 6, t1 = t0 + Math.PI / 6;
        cuad([cx, cy, z], [cx + s * rr * Math.cos(t0), cy + rr * Math.sin(t0), z],
          [cx + s * rr * Math.cos(t1), cy + rr * Math.sin(t1), z], [cx, cy + rr * 0.01, z], 'liso', col);
      }
    };
    capsula(r + 0.06, -0.325, 0x1c1a18);
    capsula(r, -0.34, 0xe9ddbd);
    aviso('frente', x0 + w * 0.1 + r, x1 - w * 0.1 - r, cy - r * 0.8, cy + r * 0.8, -0.355, 'PANAMERICANA', { fondo: 0xe9ddbd, tinta: 0x1c1a18 });
  };
  panamericana(215.01, 220.96, 5.54, 7.36);
  panamericana(7.44, 12.56, 5.04, 6.93);

  // ---------- right side: pale projecting volume ----------
  caja(X1, 223.12, 4.2, 16, 0.5, 46, 'liso', 0xbab7ae);
  for (let y = 5.2; y < 15.9; y += 1.08) pano('der', 0.5, 46, y - 0.02, y + 0.02, 223.135, 'liso', 0x8b8982);
  for (let z = 3.5; z < 45; z += 3) pano('der', z - 0.02, z + 0.02, 4.2, 16, 223.135, 'liso', 0x8b8982);
  for (let i = 0; i < 6; i++) ventana('der', 5 + i * 6.8, 10 + i * 6.8, 0.2, 3.6, X1 + 0.03, { vidrio: VID, marco: PLATA, nx: 3, ny: 1 });
  caja(X1, X1 + 0.05, 0, 13, 50, 64, 'metal', NEGRO);
  ventana('der', 50, 64, 4.4, 13, X1 + 0.06, { vidrio: VID, marco: PLATA, nx: 10, ny: 4 });
  ventana('der', 50, 64, 0, 3.4, X1 + 0.06, { vidrio: 0x333c43, marco: PLATA, nx: 8, ny: 1 });
  pano('der', 50, 64, 3.4, 4.4, X1 + 0.08, 'liso', ROJO);

  // ---------- left side ----------
  for (const z of [24, 44]) {
    ventana('izq', z, z + 9, 6.8, 13.7, X0 - 0.03, { vidrio: VID, marco: PLATA, nx: 7, ny: 4 });
  }
  caja(X0 - 0.05, X0 + 0.1, 0, 2.4, 14, 16, 'metal', 0x7d838b);

  // ---------- back: loading docks and service windows ----------
  for (let i = 0; i < 9; i++) {
    const x = 24 + i * 7;
    caja(x, x + 4.4, 0, 4.4, 128.6, 128.78, 'metal', 0x8b9094);
    for (let k = 1; k < 5; k++) pano('fondo', x, x + 4.4, k * 0.88 - 0.02, k * 0.88 + 0.02, 128.795, 'metal', 0x5f6468);
  }
  caja(22, 87, 4.7, 4.95, 128.6, 129.05, 'metal', 0x55585c);
  for (let i = 0; i < 12; i++) ventana('fondo', 100 + i * 9, 105 + i * 9, 8.2, 10.6, 128.73, { vidrio: VID, marco: PLATA, nx: 4, ny: 1 });
  for (const x of [112, 150, 190]) caja(x, x + 2, 0, 2.4, 128.6, 128.76, 'metal', 0x7d838b);

  // ---------- roof ----------
  techo(X0 + 0.35, X1 - 0.35, 0.35, 68.1, R + 0.02, 'concreto', 0x8d8c88);
  techo(9.9, 213.8, 68.1, 128.3, R + 0.02, 'concreto', 0x858480);
  // skylights along the mall
  for (let i = 0; i < 5; i++) {
    const x = 50 + i * 25;
    caja(x, x + 17, R, 18, 32, 40, 'metal', 0xa5a8aa);
    inclinado(x, x + 17, 18, 32, 19.4, 36, 'vidrio', 0x5d6d78);
    inclinado(x, x + 17, 19.4, 36, 18, 40, 'vidrio', 0x5d6d78);
    for (const u of [x, x + 17]) cuad([u, 18, 32], [u, 19.4, 36], [u, 18, 40], [u, 18, 36], 'metal', 0x9a9da0);
  }
  // cinema and plant volumes
  caja(12, 40, R, 20, 78, 104, 'liso', 0x77777a);
  caja(150, 176, R, 19.6, 84, 100, 'liso', 0x77777a);
  caja(196, 204, R, 20.4, 60, 68, 'concreto', 0x8b8a87);
  rejilla(52, 142, 80, 116, 6, 3, (a0, a1, b0, b1) => {
    caja(a0, a0 + 5, R, 18.7, b0, b0 + 3, 'metal', 0xb4b7b8);
    caja(a0 + 1.2, a0 + 3.8, 18.7, 19, b0 + 0.5, b0 + 2.5, 'metal', 0x4c5054);
  }, { margenX: 0.1, margenY: 0.1 });
  // rooftop sports area at the right end: fence, white canopy, dark panel
  baranda('frente', 189, 221.8, H + 0.06, 0.2, { alto: 0.75, color: 0x4a4d50, cada: 1.6 });
  techo(192, 216, 16, 48, R + 0.05, 'liso', 0x4f7f4c);
  caja(209, 220, R, 17.4, 3, 11, 'liso', 0xd9d8d2);
  inclinado(209, 220, 17.4, 3, 18.8, 7, 'liso', 0xe6e5df);
  inclinado(209, 220, 18.8, 7, 17.4, 11, 'liso', 0xe6e5df);
  for (const u of [209, 220]) cuad([u, 17.4, 3], [u, 18.8, 7], [u, 17.4, 11], [u, 17.4, 7], 'liso', 0xd2d1cb);
  caja(214.6, 214.75, R, 18, 1.4, 1.55, 'metal', 0x3a3c3f);
  caja(215.5, 215.65, R, 18, 1.4, 1.55, 'metal', 0x3a3c3f);
  caja(214.4, 215.9, 17.9, 18.9, 1.2, 1.8, 'metal', 0x2b2c2f);
  caja(218, 221.4, R, 18.1, 1.2, 2.6, 'concreto', 0x8f8c84);
}
