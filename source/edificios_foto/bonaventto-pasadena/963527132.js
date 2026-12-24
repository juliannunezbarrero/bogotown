export const medidas = { ancho: 13.4, fondo: 19.1, alto: 7.98 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 13.4;
  const CREMA = 0xe0d8b6, CREMA2 = 0xd6cda9, TEJA = 0xb0624a, TEJA2 = 0x99503c, TEJA3 = 0xbd7058;
  const REMATE = 0x7a4a3c, ZOCALO = 0x7b4034, NEGRO = 0x24252a, MADERA = 0x4a2720, VID = 0x4d5a60;
  const HOJA = [0x2c3b22, 0x35472a, 0x24311c, 0x40522f, 0x2f4026];
  const azar = (n) => { const s = Math.sin(n * 127.1 + 11.7) * 43758.5453; return s - Math.floor(s); };

  // ---------- street wall ----------
  const zf = 0.1, zb = 0.36, ySill = 2.3, yDin = 3.38, yMuro = 3.6;
  caja(0, W, 0, ySill, zf, zb, 'liso', CREMA);
  caja(0, W, yDin, yMuro, zf, zb, 'liso', CREMA);
  caja(0, W, 0, 0.22, zf - 0.03, zf + 0.02, 'liso', ZOCALO);
  const pilares = [[1.43, 2.0], [6.35, 6.95], [11.7, 12.2]];
  for (const [a, b] of pilares) caja(a, b, ySill, yDin, zf, zb, 'liso', CREMA);
  const huecos = [[0, 1.43, 0], [2.0, 6.35, 1.75], [6.95, 11.7, 0], [12.2, W, 0]];

  // hedge filling the openings, and bars
  let s = 1;
  for (const [a, b, libre] of huecos) {
    const h0 = a + libre;
    caja(h0, b, ySill - 0.1, yDin, 0.24, 0.62, 'liso', HOJA[2]);
    if (libre) caja(a, h0, ySill - 0.1, ySill + 0.28, 0.24, 0.62, 'liso', HOJA[2]);
    const n = Math.round((b - a) * 17);
    for (let i = 0; i < n; i++) {
      const w = 0.12 + azar(s++) * 0.2, h = 0.09 + azar(s++) * 0.14;
      const x = a + azar(s++) * (b - a - w);
      const bajo = libre > 0 && x < h0 - 0.15;
      const y = bajo ? ySill + azar(s++) * 0.2 : ySill + azar(s++) * (yDin - ySill - h);
      const z = 0.05 + azar(s++) * 0.14;
      caja(x, x + w, y, y + h, z, 0.3, 'liso', HOJA[i % 5]);
    }
    // foliage spilling over the sill
    const m = Math.round((b - a) * 3.2);
    for (let i = 0; i < m; i++) {
      const w = 0.12 + azar(s++) * 0.18;
      const x = a + azar(s++) * (b - a - w);
      if (libre && x < h0) continue;
      caja(x, x + w, ySill - 0.03 - azar(s++) * 0.13, ySill + 0.12, 0.03, 0.2, 'liso', HOJA[i % 5]);
    }
    for (let x = a + 0.13; x < b - 0.05; x += 0.16)
      caja(x, x + 0.018, ySill, yDin, 0.2, 0.218, 'metal', NEGRO);
    caja(a, b, 2.82, 2.845, 0.2, 0.22, 'metal', NEGRO);
  }

  // ---------- clay tile coping ----------
  const zt0 = -0.3, zt1 = 0.42, yt0 = 3.56, yt1 = 3.98;
  inclinado(0, W, yt0, zt0, yt1, zt1, 'liso', TEJA2);
  cuad([0, yt1, zt1], [W, yt1, zt1], [W, yMuro, 0.75], [0, yMuro, 0.75], 'liso', TEJA2);
  cuad([0, yt0, zt0], [W, yt0, zt0], [W, yMuro - 0.05, zf], [0, yMuro - 0.05, zf], 'liso', 0x7d4535);
  for (const x of [0, W]) {
    cuad([x, yt0, zt0], [x, yt1, zt1], [x, yMuro, 0.75], [x, yMuro - 0.05, zf], 'liso', TEJA2);
  }
  const nT = 22, pT = W / nT;
  for (let i = 0; i < nT; i++) {
    const a = i * pT + 0.06, b = a + pT - 0.14, c = a + 0.12, d = b - 0.12, h = 0.12;
    const col = [TEJA, TEJA3, TEJA][i % 3];
    cuad([a, yt0, zt0], [c, yt0 + h, zt0], [c, yt1 + h, zt1], [a, yt1, zt1], 'liso', TEJA2);
    cuad([c, yt0 + h, zt0], [d, yt0 + h, zt0], [d, yt1 + h, zt1], [c, yt1 + h, zt1], 'liso', col);
    cuad([d, yt0 + h, zt0], [b, yt0, zt0], [b, yt1, zt1], [d, yt1 + h, zt1], 'liso', TEJA);
    cuad([a, yt0, zt0], [b, yt0, zt0], [d, yt0 + h, zt0], [c, yt0 + h, zt0], 'liso', TEJA2);
  }
  const nC = 14, pC = W / nC;
  for (let i = 0; i < nC; i++) {
    const up = (i % 2) * 0.03;
    caja(i * pC, (i + 1) * pC - 0.03, yt1 - 0.06, yt1 + 0.15 + up, zt1 - 0.13, zt1 + 0.13, 'liso', i % 2 ? TEJA : TEJA2);
  }

  // electric fence posts and wires on the wall
  for (const x of [1.72, 12.65]) {
    caja(x - 0.025, x + 0.025, 3.9, 5.75, 0.4, 0.45, 'metal', NEGRO);
    for (const y of [4.55, 5.0, 5.45]) caja(x - 0.05, x + 0.05, y, y + 0.09, 0.375, 0.475, 'liso', NEGRO);
  }
  for (const y of [4.59, 5.04, 5.49]) caja(1.72, 12.65, y, y + 0.01, 0.42, 0.43, 'metal', 0x777777);

  // ---------- front yard ----------
  caja(0, W, 0, 0.1, zb, 2.45, 'concreto', 0x9b958a);
  caja(0, 0.2, 0, 3.6, zb, 2.45, 'liso', CREMA2);
  caja(W - 0.2, W, 0, 3.6, zb, 2.45, 'liso', CREMA2);

  // ---------- house volumes (following the side courtyard) ----------
  const yR = 5.7, yP = 6.2, p = 2.4;
  caja(0.05, W, 0, yR, p, 7.6, 'liso', CREMA);
  caja(5.05, W, 0, yR, 7.6, 11.55, 'liso', CREMA2);
  caja(0.1, W, 0, yR, 11.55, 19.05, 'liso', CREMA2);
  techo(0.05, W, p, 7.6, yR + 0.02, 'concreto', 0x8d8a83);
  techo(5.05, W, 7.6, 11.55, yR + 0.02, 'concreto', 0x8d8a83);
  techo(0.1, W, 11.55, 19.05, yR + 0.02, 'concreto', 0x8d8a83);
  caja(0.1, 5.05, 0, 0.08, 7.6, 11.55, 'concreto', 0x9b958a);

  // front fascia / parapet overhanging the windows
  caja(0.05, W, 4.88, yP, 1.95, p + 0.02, 'liso', CREMA);
  caja(0.05, W, 5.52, 5.54, 1.94, 1.96, 'liso', 0xbdb491);
  caja(0.05, W, yP, yP + 0.07, 1.9, p + 0.06, 'liso', REMATE);
  const pret = (x0, x1, z0, z1) => {
    caja(x0, x1, yR, yP, z0, z1, 'liso', CREMA2);
    caja(x0, x1, yP, yP + 0.06, z0, z1, 'liso', REMATE);
  };
  pret(0.05, 0.23, p, 7.6);
  pret(W - 0.18, W, p, 19.05);
  pret(0.23, 5.05, 7.42, 7.6);
  pret(5.05, 5.23, 7.42, 11.73);
  pret(0.1, 5.05, 11.55, 11.73);
  pret(0.1, 0.28, 11.73, 19.05);
  pret(0.28, W - 0.18, 18.87, 19.05);

  // projecting piers between windows
  caja(6.75, 8.35, 0, 4.9, 2.0, p + 0.02, 'liso', CREMA);
  caja(12.1, 12.75, 0, 4.9, 2.1, p + 0.02, 'liso', CREMA);

  // front windows with diamond security lattice
  const celosia = (a0, a1, y0, y1, nx, ny, z, col) => {
    const t = 0.028;
    rejilla(a0, a1, y0, y1, nx, ny, (a, b, c, d) => {
      cuad([a, c, z], [a + t, c, z], [b, d, z], [b - t, d, z], 'metal', col);
      cuad([b - t, c, z], [b, c, z], [a + t, d, z], [a, d, z], 'metal', col);
    }, { margenX: 0, margenY: 0 });
  };
  ventana('frente', 0.3, 3.95, 2.2, 4.8, p, { vidrio: VID, marco: MADERA, grosor: 0.12, saliente: 0.09, nx: 3, ny: 2 });
  ventana('frente', 3.95, 6.45, 2.2, 4.8, p, { vidrio: VID, marco: MADERA, grosor: 0.12, saliente: 0.09, nx: 2, ny: 2 });
  celosia(0.42, 3.83, 2.32, 4.68, 9, 6, p - 0.06, 0xa49c90);
  celosia(4.07, 6.33, 2.32, 4.68, 6, 6, p - 0.06, 0xa49c90);
  ventana('frente', 8.5, 11.95, 2.2, 4.8, p, { vidrio: VID, marco: 0x55585a, grosor: 0.08, saliente: 0.09, nx: 3, ny: 2 });
  celosia(8.58, 11.87, 2.28, 4.72, 9, 6, p - 0.06, 0xb9bbb8);

  // floodlights: below the fascia and on the parapet
  for (const x of [2.6, 4.6, 11.2]) {
    caja(x - 0.03, x + 0.03, 4.95, 5.05, 1.85, 1.96, 'metal', NEGRO);
    caja(x - 0.11, x + 0.11, 4.9, 5.03, 1.74, 1.87, 'metal', NEGRO);
  }
  for (const x of [0.5, 4.4, 10.6]) {
    caja(x - 0.1, x + 0.1, 5.9, 6.03, 1.83, 1.96, 'metal', 0x4a4a48);
    pano('frente', x - 0.07, x + 0.07, 5.92, 6.01, 1.825, 'liso', 0xd8d6c8);
  }

  // ---------- roof: tank enclosure and satellite dish ----------
  caja(6.2, 8.6, yR, 7.9, 4.5, 7.0, 'liso', CREMA);
  caja(6.15, 8.65, 7.9, 7.98, 4.45, 7.05, 'liso', CREMA2);
  pano('fondo', 7.0, 7.8, yR + 0.05, 7.6, 7.01, 'metal', 0x6b6a66);
  const dx = 9.25, dy = 6.85, dz = 4.4, r = 0.55;
  caja(dx - 0.04, dx + 0.04, yR, dy, dz + 0.1, dz + 0.18, 'metal', 0x55585a);
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6, b = (i + 1) * Math.PI / 6, m = (a + b) / 2;
    const q = (t, k, z) => [dx + Math.cos(t) * k, dy + Math.sin(t) * k, z - Math.sin(t) * k * -0.3];
    cuad([dx, dy, dz + 0.12], q(a, r, dz - 0.04), q(m, r, dz - 0.04), q(b, r, dz - 0.04), 'metal', 0x5b5f63);
  }
  cuad([dx - 0.015, dy - 0.3, dz - 0.05], [dx + 0.015, dy - 0.3, dz - 0.05], [dx + 0.015, dy, dz - 0.45], [dx - 0.015, dy, dz - 0.45], 'metal', NEGRO);
  cuad([dx - 0.015, dy, dz + 0.12], [dx + 0.015, dy, dz + 0.12], [dx + 0.015, dy, dz - 0.45], [dx - 0.015, dy, dz - 0.45], 'metal', NEGRO);
  // skylight on the rear roof
  caja(8.2, 10.4, yR, 5.95, 13.5, 15.5, 'metal', 0x77797a);
  techo(8.3, 10.3, 13.6, 15.4, 5.96, 'vidrio', 0x7d929c);

  // ---------- courtyard and back (inferred) ----------
  const op = { vidrio: VID, marco: MADERA, nx: 2 };
  ventana('fondo', 0.8, 2.5, 1.0, 3.0, 7.6, op);
  ventana('fondo', 3.0, 4.6, 1.0, 3.0, 7.6, op);
  ventana('izq', 8.3, 10.8, 0.1, 3.0, 5.05, { vidrio: VID, marco: MADERA, nx: 3 });
  ventana('frente', 0.9, 4.3, 1.0, 3.0, 11.55, { vidrio: VID, marco: MADERA, nx: 3 });
  pano('fondo', 6.0, 7.0, 0, 2.3, 19.07, 'liso', MADERA);
  for (const [a, b] of [[1.2, 3.4], [8.2, 10.0], [10.8, 12.4]])
    ventana('fondo', a, b, 1.1, 2.9, 19.03, { vidrio: VID, marco: MADERA, nx: 2, saliente: 0.05 });
}
