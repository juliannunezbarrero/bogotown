export const medidas = { ancho: 34.3, fondo: 15, alto: 6.85 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xe6dfcd, CREMA2 = 0xd8d0bc, MARRON = 0x3b2826, MADERA = 0x6b3522;
  const REJA = 0x2c2524, HIERRO = 0x4a4542, VID = 0x20262a, PISO = 0x9a8c78;

  // ---------- Paved yard joining fence and building ----------
  caja(0, 34.3, 0, 0.12, 0, 15, 'concreto', PISO);

  // ---------- Ground floor masses ----------
  caja(3.1, 6.0, 0, 2.95, 3.6, 15, 'liso', CREMA);
  caja(6.0, 7.8, 0, 2.95, 5.6, 15, 'liso', CREMA2);
  caja(7.8, 12.0, 0, 2.95, 4.9, 15, 'liso', CREMA);
  caja(12.0, 21.2, 0, 2.95, 4.5, 15, 'liso', CREMA);

  // corner window
  ventana('frente', 4.35, 5.35, 1.25, 2.6, 3.6, {vidrio: VID, marco: MADERA, nx: 2, ny: 3});

  // entrance steps and wooden door
  caja(6.0, 8.5, 0, 0.33, 3.7, 5.6, 'concreto', 0x8d8272);
  caja(6.0, 8.5, 0.33, 0.54, 4.05, 5.6, 'concreto', 0x8d8272);
  caja(6.0, 8.5, 0.54, 0.75, 4.4, 5.6, 'concreto', 0x8d8272);
  caja(7.85, 9.0, 0.75, 2.8, 4.84, 4.92, 'liso', MADERA);
  pano('frente', 7.98, 8.39, 0.9, 2.65, 4.83, 'liso', 0x55281a);
  pano('frente', 8.46, 8.87, 0.9, 2.65, 4.83, 'liso', 0x55281a);
  ventana('frente', 6.3, 7.5, 0.8, 2.75, 5.6, {vidrio: VID, marco: MADERA, nx: 2});

  // large wood framed window over its projecting planter
  ventana('frente', 9.0, 11.95, 1.55, 2.82, 4.9, {vidrio: VID, marco: MADERA, nx: 3});
  caja(8.5, 12.0, 0.95, 1.6, 3.3, 4.92, 'liso', CREMA);
  techo(8.62, 11.95, 3.42, 4.8, 1.61, 'liso', 0x4c4a2c);
  caja(8.7, 11.9, 1.6, 1.68, 4.7, 4.9, 'liso', MADERA);

  // curved bay, raised above the ground
  const N = 12;
  for (let i = 0; i < N; i++) {
    const t0 = i / N * Math.PI / 2, t1 = (i + 1) / N * Math.PI / 2;
    const xa = 12 + 2.4 * Math.sin(t0), za = 4.5 - 1.2 * Math.cos(t0);
    const xb = 12 + 2.4 * Math.sin(t1), zb = 4.5 - 1.2 * Math.cos(t1);
    cuad([xa, 0.95, za], [xb, 0.95, zb], [xb, 2.95, zb], [xa, 2.95, za], 'liso', CREMA);
    cuad([xa, 0.95, za], [xb, 0.95, zb], [xb, 0.95, 4.55], [xa, 0.95, 4.55], 'liso', CREMA2);
  }
  cuad([12, 0.95, 3.3], [12, 0.95, 4.92], [12, 2.95, 4.92], [12, 2.95, 3.3], 'liso', CREMA);

  // narrow dark barred window
  ventana('frente', 14.45, 15.15, 1.45, 2.88, 4.5, {vidrio: 0x15191c, marco: REJA, nx: 3, ny: 5});

  // faceted bay, raised above the ground
  const fac = [[15.2, 3.95], [17.3, 3.25], [19.6, 3.85]];
  for (let i = 0; i < 2; i++) {
    const [xa, za] = fac[i], [xb, zb] = fac[i + 1];
    cuad([xa, 0.95, za], [xb, 0.95, zb], [xb, 2.95, zb], [xa, 2.95, za], 'liso', i ? CREMA : 0xe0d8c5);
    cuad([xa, 0.95, za], [xb, 0.95, zb], [xb, 0.95, 4.55], [xa, 0.95, 4.55], 'liso', CREMA2);
  }
  cuad([15.2, 0.95, 3.95], [15.2, 0.95, 4.55], [15.2, 2.95, 4.55], [15.2, 2.95, 3.95], 'liso', CREMA2);
  cuad([19.6, 0.95, 3.85], [19.6, 0.95, 4.55], [19.6, 2.95, 4.55], [19.6, 2.95, 3.85], 'liso', CREMA2);

  // basement vents
  for (const x of [12.3, 13.2, 15.0, 17.5]) {
    const z = 4.49;
    pano('frente', x, x + 0.6, 0.35, 0.62, z, 'liso', 0x1d1a19);
    for (let k = 1; k < 4; k++) pano('frente', x + k * 0.15 - 0.012, x + k * 0.15 + 0.012, 0.35, 0.62, z - 0.01, 'liso', CREMA2);
    pano('frente', x, x + 0.6, 0.475, 0.495, z - 0.01, 'liso', CREMA2);
  }
  caja(19.7, 21.2, 0.12, 0.5, 4.1, 4.5, 'liso', CREMA2);

  // ---------- Upper floor ----------
  caja(2.5, 21.2, 2.95, 3.2, 2.6, 15, 'liso', CREMA);          // projecting slab
  caja(4.2, 21.2, 3.2, 5.75, 4.2, 15, 'liso', 0xb5ac99);       // recessed core
  caja(2.5, 6.7, 3.2, 5.75, 2.6, 5.6, 'liso', CREMA);          // blank corner block
  caja(20.6, 21.2, 3.2, 5.75, 2.6, 4.2, 'liso', CREMA);        // right end wall
  caja(2.5, 4.2, 3.2, 5.75, 14.5, 15, 'liso', CREMA);          // back end wall
  caja(21.2, 21.23, 3.2, 5.75, 4.2, 15, 'liso', CREMA);
  caja(6.7, 20.6, 3.2, 3.75, 2.6, 2.82, 'liso', CREMA);        // front parapet
  caja(2.5, 2.72, 3.2, 3.75, 5.6, 14.5, 'liso', CREMA);        // left parapet
  pano('frente', 2.5, 6.7, 4.42, 4.44, 2.595, 'liso', 0xc9c1ae);
  pano('izq', 2.6, 5.6, 4.42, 4.44, 2.495, 'liso', 0xc9c1ae);

  // ornamental ring grille
  const grilla = (cara, a0, a1, y0, y1, p, nc, nf) => {
    const P = (a, y) => cara === 'frente' ? [a, y, p] : [p, y, a];
    const da = (a1 - a0) / nc, dy = (y1 - y0) / nf, w = 0.024;
    for (let i = 0; i <= nc; i++) {
      const a = Math.min(a1 - w, Math.max(a0, a0 + i * da - w / 2));
      pano(cara, a, a + w, y0, y1, p, 'liso', HIERRO);
    }
    for (let j = 0; j <= nf; j++) {
      const y = Math.min(y1 - w, Math.max(y0, y0 + j * dy - w / 2));
      pano(cara, a0, a1, y, y + w, p, 'liso', HIERRO);
    }
    for (let i = 0; i < nc; i++) for (let j = 0; j < nf; j++) {
      const ca = a0 + (i + 0.5) * da, cy = y0 + (j + 0.5) * dy;
      for (let k = 0; k < 6; k++) {
        const t = k * Math.PI / 3, u = (k + 1) * Math.PI / 3;
        const ra = da / 2, ry = dy / 2, f = 0.86;
        cuad(
          P(ca + ra * Math.cos(t), cy + ry * Math.sin(t)),
          P(ca + ra * Math.cos(u), cy + ry * Math.sin(u)),
          P(ca + ra * f * Math.cos(u), cy + ry * f * Math.sin(u)),
          P(ca + ra * f * Math.cos(t), cy + ry * f * Math.sin(t)),
          'liso', HIERRO);
      }
    }
  };

  // front: three bays
  const ejes = [6.7, 11.3, 15.9, 20.6];
  for (let b = 0; b < 3; b++) {
    const a0 = ejes[b] + (b ? 0.22 : 0), a1 = ejes[b + 1] - (b < 2 ? 0.22 : 0);
    grilla('frente', a0, a1, 3.75, 5.75, 2.74, 10, 5);
    caja(a0, a1, 3.93, 4.2, 2.55, 2.71, 'liso', MARRON);
    ventana('frente', ejes[b] + 0.35, ejes[b + 1] - 0.35, 3.25, 5.35, 4.2, {vidrio: VID, marco: REJA, nx: 4});
    if (b) {
      caja(ejes[b] - 0.22, ejes[b] + 0.22, 3.75, 4.25, 2.55, 2.82, 'liso', CREMA);
      caja(ejes[b] - 0.03, ejes[b] + 0.03, 4.25, 5.75, 2.7, 2.78, 'metal', HIERRO);
      caja(ejes[b] - 0.17, ejes[b] + 0.17, 3.2, 5.75, 3.85, 4.2, 'liso', 0xa89f8c);
    }
  }
  caja(20.4, 20.6, 3.75, 4.0, 2.58, 2.82, 'liso', CREMA);

  // left side: two bays
  const ejz = [5.6, 10.05, 14.5];
  for (let b = 0; b < 2; b++) {
    const a0 = ejz[b] + (b ? 0.22 : 0), a1 = ejz[b + 1] - (b ? 0 : 0.22);
    grilla('izq', a0, a1, 3.75, 5.75, 2.64, 10, 5);
    caja(2.45, 2.61, 3.93, 4.2, a0, a1, 'liso', MARRON);
    ventana('izq', ejz[b] + 0.4, ejz[b + 1] - 0.4, 3.25, 5.35, 4.2, {vidrio: VID, marco: MADERA, nx: 4});
  }
  caja(2.45, 2.72, 3.75, 4.25, 9.83, 10.27, 'liso', CREMA);
  caja(2.6, 2.68, 4.25, 5.75, 10.02, 10.08, 'metal', HIERRO);
  caja(3.85, 4.2, 3.2, 5.75, 9.88, 10.22, 'liso', 0xa89f8c);

  // ---------- Left side, ground floor ----------
  ventana('izq', 4.1, 10.1, 1.2, 2.78, 3.1, {vidrio: 0x4a4a46, marco: MADERA, grosor: 0.1, nx: 6});
  caja(2.9, 3.1, 0.12, 2.95, 10.25, 10.6, 'liso', CREMA);
  ventana('izq', 10.75, 14.1, 1.25, 2.78, 3.1, {vidrio: 0x57483a, marco: MADERA, grosor: 0.12, nx: 5, ny: 3});
  caja(3.04, 3.1, 0.35, 1.25, 10.75, 14.1, 'liso', MADERA);
  for (let k = 0; k < 4; k++) pano('izq', 10.87 + k * 0.82, 11.55 + k * 0.82, 0.48, 1.12, 3.03, 'liso', 0x55281a);
  caja(3.06, 3.1, 0.12, 0.35, 3.6, 15, 'liso', MARRON);
  // corner street plate
  pano('izq', 2.75, 3.05, 3.3, 3.5, 2.49, 'liso', 0x3d6675);

  // ---------- Roof with deep eaves ----------
  caja(1.95, 21.85, 5.75, 5.95, 2.05, 15, 'liso', 0xd9d4c8);
  caja(1.85, 21.95, 5.95, 6.42, 1.95, 15, 'liso', MARRON);
  pano('frente', 1.85, 21.95, 6.37, 6.42, 1.94, 'metal', 0x2a1d1c);
  pano('izq', 1.95, 15, 6.37, 6.42, 1.84, 'metal', 0x2a1d1c);
  const TEJA = 0x5b423a, zc = 8.475, h = 6.85;
  inclinado(8.4, 15.4, 6.42, 1.95, h, zc, 'liso', TEJA);
  inclinado(8.4, 15.4, h, zc, 6.42, 15, 'liso', TEJA);
  // hip ends, each split at the ridge into planar pieces
  const cadera = (xe, xr) => {
    const m = (xe + xr) / 2;
    const tri = (a, b, c) => {
      const mid = [(b[0] + c[0]) / 2, (b[1] + c[1]) / 2, (b[2] + c[2]) / 2];
      cuad(a, b, mid, c, 'liso', TEJA);
    };
    const R = [xr, h, zc], F = [xe, 6.42, 1.95], B = [xe, 6.42, 15];
    tri(R, F, B);
    tri(R, F, [xr, 6.42, 1.95]);
    tri(R, B, [xr, 6.42, 15]);
    return m;
  };
  cadera(1.85, 8.4);
  cadera(21.95, 15.4);

  // ---------- Blank single-storey block ----------
  caja(21.2, 27.3, 0, 4.7, 4.0, 15, 'concreto', 0xe2dbc8);
  caja(21.2, 27.35, 4.7, 4.77, 3.95, 15, 'liso', 0x5a5049);
  pano('frente', 21.2, 27.3, 3.38, 3.4, 3.99, 'liso', 0xb8b09c);
  pano('frente', 24.9, 24.915, 3.4, 4.7, 3.99, 'liso', 0xcac2ae);
  pano('frente', 21.2, 27.3, 0.12, 0.3, 3.99, 'concreto', 0xb9ae98);

  // ---------- Garage ----------
  caja(27.3, 34.3, 0, 4.5, 5.2, 15, 'liso', CREMA);
  caja(27.3, 34.3, 3.45, 4.5, 4.2, 5.2, 'liso', CREMA);
  caja(27.3, 34.3, 3.0, 3.45, 4.15, 5.2, 'liso', MARRON);
  caja(27.3, 34.3, 2.75, 3.0, 4.3, 5.2, 'liso', CREMA);
  caja(33.95, 34.3, 0, 2.75, 4.3, 5.2, 'liso', CREMA);
  caja(27.3, 34.3, 4.5, 4.56, 4.15, 15, 'liso', 0x8a8278);
  caja(27.35, 33.95, 0.12, 2.75, 5.08, 5.2, 'liso', 0x7a3a22);
  for (let k = 0; k < 27; k++) {
    const x = 27.5 + k * 0.24;
    pano('frente', x, x + 0.035, 0.14, 2.73, 5.07, 'liso', 0x42200f);
  }
  for (const x of [29.5, 31.7]) caja(x, x + 0.1, 0.12, 2.75, 5.03, 5.1, 'liso', MARRON);
  aviso('frente', 28.6, 29.4, 2.78, 2.97, 4.29, '92 39', {fondo: CREMA, tinta: 0x2a2220});

  // ---------- Hidden right side and back ----------
  ventana('der', 7.0, 8.4, 5.0, 5.6, 21.23, {vidrio: VID, marco: REJA, nx: 2});
  ventana('der', 10.5, 11.9, 5.0, 5.6, 21.23, {vidrio: VID, marco: REJA, nx: 2});
  // back plane is on the lot line: flush glass panes set within the wall thickness
  rejilla(4.5, 20.5, 3.9, 5.3, 5, 1, (a0, a1, y0, y1) => {
    pano('fondo', a0, a1, y0, y1, 15, 'vidrio', VID);
  }, {margenX: 0.8, margenY: 0.05});

  // ---------- Perimeter wall and iron fence ----------
  const murete = 0.68, alto = 1.5;
  caja(0, 5.2, 0, murete, 0, 0.2, 'liso', MARRON);
  caja(7.0, 28.0, 0, murete, 0, 0.2, 'liso', MARRON);
  caja(0, 0.2, 0, murete, 0.2, 15, 'liso', MARRON);
  caja(27.8, 28.0, 0, murete, 0.2, 4.4, 'liso', MARRON);
  baranda('frente', 0.1, 5.2, murete, 0.1, {alto: alto, color: REJA, cada: 0.2});
  baranda('frente', 7.0, 27.9, murete, 0.1, {alto: alto, color: REJA, cada: 0.2});
  baranda('frente', 5.2, 7.0, 0.12, 0.1, {alto: alto + murete - 0.12, color: REJA, cada: 0.18});
  baranda('izq', 0.2, 14.9, murete, 0.1, {alto: alto, color: REJA, cada: 0.22});
  baranda('der', 0.2, 4.2, murete, 27.9, {alto: alto, color: REJA, cada: 0.22});
  // intermediate rail
  caja(0.1, 5.2, 1.72, 1.76, 0.08, 0.12, 'metal', REJA);
  caja(7.0, 27.9, 1.72, 1.76, 0.08, 0.12, 'metal', REJA);
  caja(0.08, 0.12, 1.72, 1.76, 0.1, 14.9, 'metal', REJA);
  // posts
  for (const x of [0.05, 5.12, 6.95, 10.9, 14.9, 18.9, 22.9, 27.8]) {
    caja(x, x + 0.11, 0.1, 2.12, 0.04, 0.16, 'metal', REJA);
  }
  for (const z of [3.7, 7.4, 11.1, 14.8]) {
    caja(0.04, 0.16, 0.1, 2.12, z, z + 0.11, 'metal', REJA);
  }
}
