export const medidas = { ancho: 9.0, fondo: 23.6, alto: 7.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 9, F = 3.3, B = 19.6;
  const CON = 0xa39d92, CON2 = 0x8f897f, WHITE = 0xe4e5e2, GLASS = 0x59605f, FRAME = 0xd3d8d6;
  const DARK = 0x292b2c, TILE = 0x964c39;
  const greens = [0x2f4a22, 0x3d5c2a, 0x4b6d31, 0x263d1d, 0x587a3a];
  const ivy = [0x243b1e, 0x304b25, 0x3b592c, 0x1d3018];
  const h = (i, j) => {
    const v = Math.sin(i * 127.1 + j * 311.7) * 43758.5453;
    return v - Math.floor(v);
  };

  // ---------- Main volume ----------
  caja(0, W, 0, 7.0, F, B, 'concreto', CON);
  // roof parapets
  caja(0, W, 7.0, 7.25, F, F + 0.2, 'concreto', CON);
  caja(0, W, 7.0, 7.25, B - 0.2, B, 'concreto', CON);
  caja(0, 0.2, 7.0, 7.25, F + 0.2, B - 0.2, 'concreto', CON);
  caja(W - 0.2, W, 7.0, 7.25, F + 0.2, B - 0.2, 'concreto', CON);
  techo(0.2, W - 0.2, F + 0.2, B - 0.2, 7.02, 'concreto', 0x77756f);
  // skylight and rear roof box
  caja(3.4, 5.6, 7.0, 7.3, 9.5, 11.7, 'liso', WHITE);
  techo(3.5, 5.5, 9.6, 11.6, 7.32, 'vidrio', 0x71858c);
  caja(6.2, 8.0, 7.0, 7.9, 15.8, 17.8, 'concreto', CON2);

  // ---------- Upper facade: board-marked concrete band ----------
  caja(0, W, 5.75, 7.25, F - 0.4, F, 'concreto', CON);
  for (let k = 1; k < 6; k++) {
    const y = 5.75 + k * 0.25;
    pano('frente', 0, W, y, y + 0.018, F - 0.412, 'concreto', CON2);
  }
  for (let k = 0; k < 5; k++) {
    for (let i = 0; i < 4; i++) {
      const x = 0.7 + i * 2.2 + h(i, k) * 1.4;
      pano('frente', x, x + 0.015, 5.77 + k * 0.25, 5.99 + k * 0.25, F - 0.413, 'concreto', CON2);
    }
  }
  caja(0, W, 5.67, 5.77, F - 0.43, F, 'liso', 0xc8cac6);
  // white pillars
  caja(0, 0.24, 2.75, 5.7, F - 0.33, F, 'liso', WHITE);
  caja(4.35, 4.65, 2.75, 5.7, F - 0.33, F, 'liso', WHITE);
  caja(W - 0.24, W, 2.75, 5.7, F - 0.33, F, 'liso', WHITE);
  // window sill wall
  caja(0.24, W - 0.24, 2.75, 3.2, F - 0.12, F, 'liso', WHITE);
  // two bays: large fixed pane over a row of small panes
  const bays = [[0.24, 4.35], [4.65, W - 0.24]];
  for (const [a, b] of bays) {
    ventana('frente', a, b, 4.1, 5.67, F - 0.03, {vidrio: GLASS, marco: FRAME, grosor: 0.07, saliente: 0.07});
    ventana('frente', a, b, 3.2, 4.1, F - 0.03, {vidrio: GLASS, marco: FRAME, grosor: 0.08, saliente: 0.09, nx: 4, ny: 2});
  }
  aviso('frente', 1.9, 3.1, 4.65, 5.25, F - 0.08, 'VENDE', {fondo: 0xe9e6df, tinta: 0xc3282b});

  // ---------- Ground floor behind the street wall ----------
  ventana('frente', 3.6, 7.8, 0.9, 2.3, F - 0.02, {vidrio: 0x424b4c, marco: FRAME, nx: 4});
  caja(0.75, 1.75, 0, 2.2, F - 0.07, F, 'liso', 0x4e3426);
  // entrance slab / planter terrace
  caja(0, W, 2.5, 2.75, 0.2, F, 'liso', WHITE);
  // side walls of the front court
  caja(0, 0.2, 0, 2.5, 0.2, F, 'liso', WHITE);
  caja(W - 0.2, W, 0, 2.5, 0.2, F, 'liso', WHITE);

  // ---------- Street wall ----------
  caja(0, 0.25, 0, 2.6, 0, 0.25, 'liso', WHITE);
  caja(2.25, W, 0, 2.6, 0.06, 0.25, 'liso', WHITE);
  caja(0, W, 2.3, 2.6, 0, 0.25, 'liso', WHITE);
  caja(2.25, W, 0, 0.5, -0.03, 0.1, 'liso', 0xdedfdb);
  caja(8.7, W, 0.5, 2.3, 0, 0.1, 'liso', WHITE);
  // ivy panel
  pano('frente', 2.9, 8.7, 0.5, 2.3, 0.045, 'liso', 0x22381c);
  rejilla(2.9, 8.7, 0.5, 2.3, 34, 11, (a0, a1, y0, y1, i, j) => {
    const r = h(i + 3, j + 9), d = 0.005 + r * 0.045;
    const m = (a0 + a1) / 2, c = ivy[Math.floor(h(i, j) * 4)];
    cuad([a0, (y0 + y1) / 2, 0.04], [m, y0, 0.04 - d], [a1, (y0 + y1) / 2 + 0.02, 0.035], [m, y1, 0.04 - d * 0.5], 'liso', c);
  });
  // white pier with its slanted edge
  cuad([2.25, 0.5, -0.02], [2.85, 0.5, -0.02], [3.3, 2.3, -0.02], [2.25, 2.3, -0.02], 'liso', WHITE);
  cuad([2.85, 0.5, -0.02], [2.85, 0.5, 0.06], [3.3, 2.3, 0.06], [3.3, 2.3, -0.02], 'liso', 0xc9cbc8);
  cuad([2.25, 0, -0.02], [2.25, 0, 0.06], [2.25, 2.3, 0.06], [2.25, 2.3, -0.02], 'liso', 0xd4d6d3);

  // entrance gate, dark bars with red lintel
  caja(0.25, 2.25, 2.12, 2.3, 0.03, 0.2, 'liso', 0xa83432);
  caja(0.25, 2.25, 0.05, 0.13, 0.09, 0.15, 'metal', DARK);
  caja(0.25, 2.25, 1.05, 1.12, 0.09, 0.15, 'metal', DARK);
  for (let i = 0; i <= 16; i++) {
    const x = 0.26 + i * 0.1215;
    caja(x, x + 0.03, 0, 2.13, 0.1, 0.14, 'metal', DARK);
  }
  caja(1.2, 1.28, 0, 2.13, 0.08, 0.16, 'metal', DARK);

  // ---------- Clay tile coping ----------
  caja(0, W, 2.55, 2.63, -0.3, 0.3, 'liso', 0xd8d6cf);
  cuad([0, 2.62, -0.38], [W, 2.62, -0.38], [W, 2.92, 0.36], [0, 2.92, 0.36], 'liso', 0x71382c);
  caja(0, W, 2.6, 2.9, 0.3, 0.38, 'liso', TILE);
  const nt = 40, tw = W / nt;
  for (let i = 0; i < nt; i++) {
    const a = i * tw + 0.02, b = (i + 1) * tw - 0.02, m = (a + b) / 2;
    const c = [TILE, 0xa65a43, 0x87412f][Math.floor(h(i, 5) * 3)];
    cuad([a, 2.62, -0.4], [m, 2.70, -0.4], [m, 3.0, 0.36], [a, 2.92, 0.36], 'liso', c);
    cuad([m, 2.70, -0.4], [b, 2.62, -0.4], [b, 2.92, 0.36], [m, 3.0, 0.36], 'liso', c);
    cuad([a, 2.62, -0.4], [b, 2.62, -0.4], [m, 2.70, -0.4], [m, 2.70, -0.4], 'liso', 0x6a3025);
  }

  // ---------- Planter hedge above the wall ----------
  caja(0.7, W - 0.05, 2.74, 3.0, 0.38, 1.4, 'liso', 0x2a3f20);
  const nh = 22, x0 = 0.7, hw = (W - 0.05 - x0) / nh;
  for (let i = 0; i < nh; i++) {
    const top = 3.75 + h(i, 2) * 0.28 - (i === 0 ? 0.35 : 0);
    const zf = 0.3 + h(i, 7) * 0.12;
    caja(x0 + i * hw, x0 + (i + 1) * hw, 2.95, top, zf, 1.35 + h(i, 4) * 0.15, 'liso', greens[i % 2 ? 0 : 3]);
    // leaf clusters on the front
    for (let k = 0; k < 24; k++) {
      const x = x0 + i * hw + 0.1 + h(i * 5 + k, 13) * (hw - 0.2);
      const y = 3.0 + h(i * 7 + k, 21) * (top - 3.05);
      const s = 0.07 + h(k, i) * 0.06, t = (h(k + 4, i + 8) - 0.5) * 0.1;
      cuad([x - s, y + t, zf + 0.01], [x, y - s, zf - 0.07], [x + s, y - t, zf + 0.01], [x, y + s, zf - 0.03],
        'liso', greens[Math.floor(h(i + 11, k + 17) * 5)]);
    }
    // leaves breaking the top outline
    for (let k = 0; k < 7; k++) {
      const x = x0 + (i + 0.15 + h(i, k + 31) * 0.7) * hw;
      const z = zf + 0.08 + k * 0.14, s = 0.09;
      cuad([x - s, top - 0.03, z], [x, top - 0.06, z - 0.05], [x + s, top - 0.03, z], [x, top + 0.13, z + 0.04],
        'liso', greens[1 + Math.floor(h(i + 2, k + 41) * 4)]);
    }
    // yellow hibiscus flowers
    if (i % 3 === 1) {
      const x = x0 + (i + 0.5) * hw, y = 3.2 + h(i, 51) * 0.45, s = 0.065;
      caja(x - s, x + s, y - s, y + s, zf - 0.08, zf + 0.02, 'liso', 0xe3b04b);
    }
  }

  // ---------- Party walls: slab line and shallow joints ----------
  for (const cara of ['izq', 'der']) {
    const p = cara === 'izq' ? 0.0 : W;
    // kept flush with the lot, using inset-coloured strips on the wall
    const q = cara === 'izq' ? p - 0.004 : p + 0.004;
    pano(cara, F, B, 2.75, 2.95, Math.min(W, Math.max(0, q)), 'concreto', CON2);
  }

  // ---------- Back facade ----------
  caja(0, W, 2.75, 2.95, B, B + 0.08, 'liso', WHITE);
  rejilla(0.5, W - 0.5, 3.8, 5.5, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, B, {vidrio: GLASS, marco: FRAME, nx: 3});
    caja(a0 - 0.05, a1 + 0.05, y0 - 0.1, y0, B, B + 0.12, 'liso', WHITE);
  }, {margenX: 0.35, margenY: 0});
  ventana('fondo', 0.8, 4.4, 0.08, 2.35, B, {vidrio: 0x465052, marco: FRAME, nx: 4});
  ventana('fondo', 5.4, 8.1, 1.0, 2.35, B, {vidrio: 0x465052, marco: FRAME, nx: 3});

  // rear patio enclosed by low walls
  caja(0, W, 0, 0.06, B, 23.6, 'concreto', 0x918e86);
  caja(0, 0.18, 0, 2.6, B, 23.6, 'ladrillo', 0x94604a);
  caja(W - 0.18, W, 0, 2.6, B, 23.6, 'ladrillo', 0x94604a);
  caja(0.18, W - 0.18, 0, 2.6, 23.42, 23.6, 'ladrillo', 0x94604a);
}
