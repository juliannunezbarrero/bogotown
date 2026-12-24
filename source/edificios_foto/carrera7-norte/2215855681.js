export const medidas = { ancho: 16.1, fondo: 47.4, alto: 46.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb0694a, DK = 0x40302f, OL = 0x6c6757, SL = 0x7d735e, WH = 0xd9dad6, RL = 0x3a2c28, GR = 0x85827b;
  const N = 16, B = 2.4, F = 2.45, H = B + N * F + 0.7;
  const glass = [0x6d7f8a, 0x7d8d96, 0xb9c0c2, 0x5b6c77, 0x8b9aa2, 0xc6c9c6, 0x65767f];
  const gc = (i, j) => glass[(i * 5 + j * 3 + ((i * j) % 4)) % 7];

  // ---------- central core (olive render), with the light well and left notch open ----------
  const HC = H - 0.6;
  const core = (x0, x1, z0, z1) => {
    caja(x0, x1, 0, HC, z0, z1, 'concreto', OL);
    techo(x0, x1, z0, z1, HC + 0.02, 'concreto', GR);
  };
  core(2, 13.5, 4, 20.4);
  core(2, 6.2, 20.4, 22.6);
  core(10, 13.5, 20.4, 27.9);
  core(2, 6.2, 26, 27.9);
  core(2, 13.5, 27.9, 44.7);

  // ---------- modules ----------
  const cap = (x0, x1, z0, z1) => techo(x0 + 0.22, x1 - 0.22, z0 + 0.22, z1 - 0.22, H + 0.02, 'concreto', GR);
  const mod = (x0, x1, z0, z1, olive) => {
    caja(x0, x1, 0, H, z0, z1, 'ladrillo', BR);
    cap(x0, x1, z0, z1);
    if (olive) {
      pano('frente', x0, x1, 0, H, z0 - 0.02, 'concreto', OL);
      pano('fondo', x0, x1, 0, H, z1 + 0.02, 'concreto', OL);
    }
  };
  // right side
  mod(12.6, 15.0, 3.3, 8.0, false);
  mod(11.5, 15.3, 12.4, 22.0, true);
  mod(11.5, 15.55, 24.6, 32.0, true);
  mod(11.5, 15.8, 33.2, 38.6, true);
  mod(11.5, 16.0, 39.8, 44.6, true);
  caja(12, 14.3, 0, H - 0.4, 22.6, 24.6, 'ladrillo', BR);
  pano('der', 22.0, 22.6, 0, HC, 13.53, 'liso', 0x191716);
  // left side
  mod(1.15, 3.7, 0.6, 4.8, false);
  mod(0.95, 4.5, 4.8, 10.3, true);
  mod(0.6, 4.5, 11.6, 22.6, true);
  mod(0.52, 4.5, 26.0, 32.5, true);
  mod(0.4, 4.5, 33.7, 38.9, true);
  mod(0.25, 4.5, 40.0, 44.8, true);

  // ---------- main facade: dark brown stepped front ----------
  pano('frente', 1.15, 3.7, 0, H, 0.57, 'ladrillo', DK);
  pano('der', 0.6, 2.6, 0, H, 3.72, 'ladrillo', DK);
  caja(3.7, 6.3, 0, H, 2.5, 4.5, 'ladrillo', DK);
  caja(6.2, 6.6, 0, H, 1.2, 4.5, 'ladrillo', DK);
  caja(6.6, 9.0, 0, H, 3.0, 4.5, 'ladrillo', DK);
  caja(9.0, 12.6, 0, H, 2.1, 4.5, 'ladrillo', DK);
  cap(3.7, 6.3, 2.5, 4.5);
  cap(6.6, 9.0, 3.0, 4.5);
  cap(9.0, 12.6, 2.1, 4.5);
  pano('frente', 12.6, 15.0, 0, H, 3.27, 'ladrillo', DK);
  // back: dark end facade
  caja(1.5, 14.9, 0, H, 44.6, 46.6, 'ladrillo', DK);
  cap(1.5, 14.9, 44.6, 46.6);
  pano('fondo', 14.9, 16.0, 0, H, 44.64, 'ladrillo', DK);

  // ---------- light window helper for the secondary faces ----------
  const win = (cara, a0, a1, y0, y1, p, c, solid) => {
    const s = (cara === 'der' || cara === 'fondo') ? 1 : -1;
    let g = p + s * 0.045;
    if (solid) {
      caja(p - 0.03, p + 0.06, y0, y1, a0, a1, 'liso', WH);
      g = p + 0.075;
    } else {
      pano(cara, a0, a1, y0, y1, p + s * 0.03, 'liso', WH);
    }
    const t = 0.07, m = y0 + (y1 - y0) * 0.32;
    pano(cara, a0 + t, a1 - t, y0 + t, m - 0.025, g, 'vidrio', c);
    if (a1 - a0 > 1.5) {
      const k = (a0 + a1) / 2;
      pano(cara, a0 + t, k - 0.03, m + 0.025, y1 - t, g, 'vidrio', c);
      pano(cara, k + 0.03, a1 - t, m + 0.025, y1 - t, g, 'vidrio', c);
    } else {
      pano(cara, a0 + t, a1 - t, m + 0.025, y1 - t, g, 'vidrio', c);
    }
  };

  // ---------- window columns: [z0, z1, wall plane] ----------
  const right = [
    [3.75, 5.05, 15.0],
    [13.2, 15.9, 15.3], [17.1, 18.8, 15.3], [19.3, 21.0, 15.3],
    [23.2, 24.2, 14.3],
    [25.5, 26.9, 15.55], [27.3, 28.7, 15.55], [29.4, 31.5, 15.55],
    [33.9, 35.7, 15.8], [36.1, 37.6, 15.8]
  ];
  const left = [
    [5.3, 7.2, 0.95], [7.7, 9.6, 0.95],
    [12.3, 14.4, 0.6], [15.3, 16.7, 0.6], [17.1, 18.5, 0.6], [19.7, 21.8, 0.6],
    [26.6, 28.6, 0.52], [29.3, 30.5, 0.52], [30.8, 32.0, 0.52],
    [34.3, 35.7, 0.4], [36.4, 38.3, 0.4],
    [40.8, 42.4, 0.25]
  ];
  const back = [[2.3, 3.5], [4.9, 6.7], [7.6, 9.4], [10.6, 12.6]];

  // balcony facing the street
  const balF = (x0, x1, zf, zb, y) => {
    caja(x0, x1, y - 0.16, y, zf, zb, 'concreto', SL);
    caja(x0, x1, y + 0.95, y + 1.0, zf, zf + 0.05, 'metal', RL);
    for (let k = 1; k <= 3; k++) pano('frente', x0, x1, y + k * 0.24, y + k * 0.24 + 0.03, zf + 0.02, 'metal', RL);
    for (let k = 0; k <= 4; k++) {
      const x = x0 + 0.02 + (x1 - x0 - 0.08) * k / 4;
      pano('frente', x, x + 0.04, y, y + 0.96, zf + 0.015, 'metal', RL);
    }
  };

  for (let j = 0; j < N; j++) {
    const y = B + j * F, y0 = y + 0.75, y1 = y + 2.1;

    // front windows
    ventana('frente', 1.85, 3.0, y0, y1, 0.57, {vidrio: gc(1, j), marco: WH, nx: 2});
    ventana('frente', 9.4, 10.7, y0, y1, 2.1, {vidrio: gc(2, j), marco: WH, nx: 2});
    ventana('frente', 10.85, 12.15, y0, y1, 2.1, {vidrio: gc(3, j), marco: WH, nx: 2});
    ventana('frente', 13.5, 14.2, y + 1.45, y + 1.95, 3.27, {vidrio: 0x9fb0ae, marco: WH, grosor: 0.05});

    // front balconies with tall glazed doors
    ventana('frente', 4.35, 6.1, y + 0.05, y + 2.15, 2.5, {vidrio: gc(4, j), marco: WH, nx: 2});
    ventana('frente', 7.15, 8.9, y + 0.05, y + 2.15, 3.0, {vidrio: gc(5, j), marco: WH, nx: 2});
    balF(3.7, 6.2, 1.15, 2.5, y);
    balF(6.6, 9.0, 1.7, 3.0, y);
    caja(3.78, 4.2, y, y + 0.8, 2.15, 2.5, 'liso', 0xc9c8c0);
    caja(6.68, 7.05, y, y + 0.8, 2.65, 3.0, 'liso', 0xc9c8c0);

    // right side
    for (let i = 0; i < right.length; i++) {
      const w = right[i];
      win('der', w[0], w[1], y0, y1, w[2], gc(i, j), true);
    }
    // small vents beside the downpipe lines
    pano('der', 16.4, 16.58, y + 0.3, y + 0.48, 15.32, 'liso', 0x4a2c22);
    pano('der', 35.82, 36.0, y + 0.3, y + 0.48, 15.82, 'liso', 0x4a2c22);

    // right side balcony column
    caja(13.5, 15.05, y - 0.16, y, 8.0, 12.4, 'concreto', SL);
    win('der', 8.9, 11.2, y + 0.05, y + 2.1, 13.55, gc(6, j), true);
    caja(15.0, 15.05, y + 0.95, y + 1.0, 8.0, 12.4, 'metal', RL);
    for (let k = 1; k <= 3; k++) pano('der', 8.0, 12.4, y + k * 0.24, y + k * 0.24 + 0.03, 15.03, 'metal', RL);
    for (let k = 0; k <= 5; k++) {
      const z = 8.03 + 4.28 * k / 5;
      pano('der', z, z + 0.04, y, y + 0.96, 15.035, 'metal', RL);
    }

    // left side
    for (let i = 0; i < left.length; i++) {
      const w = left[i];
      win('izq', w[0], w[1], y0, y1, w[2], gc(i + 2, j), false);
    }
    // back
    for (let i = 0; i < back.length; i++) {
      win('fondo', back[i][0], back[i][1], y0, y1, 46.6, gc(i + 1, j), false);
    }
  }

  // brick back wall of the side balcony column
  pano('der', 8.0, 12.4, 0, HC, 13.52, 'ladrillo', BR);
  // roof slabs over the balcony columns
  caja(3.7, 6.2, H - 0.75, H - 0.6, 1.3, 2.5, 'concreto', SL);
  caja(6.6, 9.0, H - 0.75, H - 0.6, 1.8, 3.0, 'concreto', SL);
  caja(13.5, 15.0, H - 0.75, H - 0.6, 8.0, 12.4, 'concreto', SL);

  // ---------- ground floor ----------
  ventana('frente', 1.85, 3.0, 0.8, 2.0, 0.57, {vidrio: 0x5b6c77, marco: WH, nx: 2});
  ventana('frente', 4.1, 6.1, 0.05, 2.15, 2.5, {vidrio: 0x5b6c77, marco: WH, nx: 2});
  ventana('frente', 6.9, 8.9, 0.05, 2.15, 3.0, {vidrio: 0x5b6c77, marco: WH, nx: 2});
  ventana('frente', 9.4, 12.15, 0.8, 2.0, 2.1, {vidrio: 0x5b6c77, marco: WH, nx: 4});
  pano('der', 13.0, 21.4, 0.1, 1.9, 15.33, 'liso', 0x2c2927);
  for (let k = 1; k < 4; k++) pano('der', 13.0 + k * 2.1 - 0.2, 13.0 + k * 2.1 + 0.2, 0, 1.95, 15.35, 'ladrillo', BR);
  pano('der', 28.9, 30.3, 0, 2.1, 15.58, 'metal', 0x2b2b2c);
  win('der', 25.5, 27.6, 0.8, 1.9, 15.55, 0x5b6c77, true);
  // light metal garage gates
  pano('der', 33.6, 38.2, 0, 2.2, 15.83, 'metal', 0xa3aaa8);
  for (let k = 0; k <= 6; k++) {
    const z = 33.6 + k * 0.755;
    pano('der', z, z + 0.06, 0, 2.2, 15.85, 'metal', 0x6f7775);
  }
  pano('izq', 12.3, 14.8, 0, 2.1, 0.57, 'metal', 0x4b4a48);
  pano('izq', 16.2, 21.6, 0.1, 2.0, 0.57, 'liso', 0x2c2927);
  pano('izq', 26.8, 31.8, 0.1, 2.0, 0.49, 'liso', 0x2c2927);
  pano('izq', 34.3, 38.3, 0.1, 2.0, 0.37, 'liso', 0x2c2927);
  win('izq', 5.3, 7.2, 0.8, 1.95, 0.95, 0x5b6c77, false);
  win('izq', 7.7, 9.6, 0.8, 1.95, 0.95, 0x5b6c77, false);
  pano('fondo', 7.4, 9.4, 0, 2.1, 46.63, 'metal', 0x4b4a48);

  // ---------- roof: machine rooms, chimneys, dish, antennas ----------
  const room = (x0, x1, z0, z1) => {
    caja(x0, x1, HC - 0.1, H + 2.2, z0, z1, 'concreto', 0x74725f);
    caja(x0 - 0.1, x1 + 0.1, H + 2.2, H + 2.35, z0 - 0.1, z1 + 0.1, 'concreto', 0x827f6e);
    pano('der', z0 + 0.6, z0 + 1.5, H + 0.7, H + 1.5, x1 + 0.02, 'metal', 0x4a4b45);
    caja(x1 - 0.5, x1 - 0.44, H + 2.3, H + 4.2, z1 - 0.5, z1 - 0.44, 'metal', 0x777777);
  };
  room(9.0, 13.4, 11.9, 15.6);
  room(9.0, 13.4, 29.4, 33.1);
  const chimney = (x0, x1, z0, z1) => {
    caja(x0, x1, H - 0.05, H + 1.1, z0, z1, 'ladrillo', BR);
    caja(x0 - 0.06, x1 + 0.06, H + 1.1, H + 1.22, z0 - 0.06, z1 + 0.06, 'concreto', 0x5b4a42);
  };
  chimney(2.85, 3.55, 0.8, 1.6);
  chimney(12.75, 13.5, 3.5, 4.3);
  chimney(12.6, 13.3, 20.6, 21.4);
  // satellite dish
  caja(13.9, 13.98, H - 0.05, H + 0.8, 7.2, 7.28, 'metal', 0x555555);
  cuad([13.55, H + 0.55, 7.1], [14.35, H + 0.55, 7.1], [14.35, H + 1.25, 7.45], [13.55, H + 1.25, 7.45], 'metal', 0x3d4249);
}
