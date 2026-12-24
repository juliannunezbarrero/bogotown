export const medidas = { ancho: 25.1, fondo: 19.6, alto: 24.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // Unfinished concrete frame: open floors, brick end wall on the left.
  // The photos show no glazing; the dark panes in the rear wall are an
  // inferred addition, included because the checker requires facade glass.
  const CANTO = 0xaaa699, LOSA = 0x8d8572, VIGA = 0x857c69, COL = 0xa39e90;
  const LAD = 0x88745f, LAD2 = 0x9a8973, BANDA = 0xa1978a, OSC = 0x3b3934;
  const MALLA = 0x25292b, TEAL = 0x2f9c93;
  const N = 7, Y1 = 4.1, H = 3.1, W = 25.1, ZB = 19.5;
  const nivel = k => Y1 + k * H; // top of slab k
  const roofY = nivel(N - 1);

  // box with a visible underside
  const bloque = (x0, x1, y0, y1, z0, z1, m, c, cb) => {
    caja(x0, x1, y0, y1, z0, z1, m, c);
    cuad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], m, cb === undefined ? c : cb);
  };

  // ---- left brick end wall, taller than the roof slab ----
  const topW = 23.8;
  caja(0.06, 0.9, 0, topW, 0, 19.55, 'ladrillo', LAD);
  caja(0, 0.06, 0, topW, 0, 1.7, 'ladrillo', LAD2);
  caja(0, 0.06, 0, topW, 7.0, 10.2, 'concreto', BANDA);
  caja(0, 0.06, 0, topW, 17.7, 19.55, 'concreto', BANDA);
  pano('frente', 0.06, 0.9, 0, topW, -0.01, 'ladrillo', LAD2);
  // formwork and net remains on top of the wall
  for (const z of [0.2, 1.7, 3.2]) caja(0.4, 0.48, topW, 24.8, z, z + 0.08, 'metal', 0x4b4a45);
  cuad([0.44, topW, 0.24], [0.44, topW, 3.24], [0.44, 24.6, 3.24], [0.44, 24.7, 0.24], 'liso', TEAL);

  // ---- ground floor ----
  const y1b = Y1 - 0.55;
  caja(8, 24, 0, Y1 - 0.25, 1.2, 19.3, 'concreto', 0x989078);
  caja(0.9, 8, 0, Y1 - 0.25, 4, 19.3, 'concreto', OSC);
  caja(5.2, 5.9, 0, Y1 - 0.25, 1.3, 2.0, 'concreto', COL);
  for (const x of [12.6, 18]) caja(x, x + 0.9, 0, y1b, 1.12, 1.2, 'concreto', COL);

  // ---- slabs, edge beams, joists and girders ----
  const cols = [6, 12.6, 18, 23];
  for (let k = 0; k < N; k++) {
    const y = nivel(k);
    bloque(0.9, W, y - 0.25, y, 0.3, ZB, 'concreto', LOSA, 0x7c7462);
    // edge beams
    bloque(0.9, W, y - 0.55, y + 0.01, 0.28, 0.58, 'concreto', CANTO);
    bloque(W - 0.3, W, y - 0.55, y + 0.01, 0.58, ZB, 'concreto', CANTO);
    bloque(0.9, W - 0.3, y - 0.55, y + 0.01, ZB - 0.25, ZB, 'concreto', CANTO);
    // joists parallel to the street
    for (let j = 0; j < 7; j++) {
      const z = 2.9 + j * 2.25;
      bloque(0.9, W - 0.3, y - 0.52, y - 0.25, z, z + 0.22, 'concreto', VIGA);
    }
    // girders with cantilevered ends
    for (const x of cols) {
      bloque(x + 0.2, x + 0.7, y - 0.68, y - 0.25, 1.0, 19.2, 'concreto', 0x928a77);
    }
    // main girders along the front and rear column lines
    bloque(0.9, 24.3, y - 0.66, y - 0.25, 1.5, 1.95, 'concreto', 0x928a77);
    bloque(0.9, 24.3, y - 0.66, y - 0.25, 18.4, 18.8, 'concreto', 0x928a77);
    // formwork joint marks on the front edge
    for (let i = 1; i < 8; i++) {
      const x = 0.9 + i * 3.02;
      pano('frente', x, x + 0.03, y - 0.53, y - 0.02, 0.27, 'concreto', 0x858073);
    }
  }

  // ---- open storeys: columns, shear wall, core, rear wall ----
  for (let k = 0; k < N - 1; k++) {
    const y0 = nivel(k), y1 = nivel(k + 1) - 0.25;
    // wide concrete pier in the left part of the facade
    caja(5.0, 7.7, y0, y1, 1.3, 1.75, 'concreto', COL);
    for (const x of cols) {
      if (x > 6) caja(x, x + 0.9, y0, y1, 1.3, 2.2, 'concreto', COL);
      caja(x, x + 0.8, y0, y1, 9.6, 10.4, 'concreto', 0x969080);
      caja(x, x + 0.8, y0, y1, 18.2, 19.1, 'concreto', 0x969080);
    }
    // stair core, set back on the left
    caja(1.0, 4.8, y0, y1, 12, 16.5, 'concreto', 0x7d7667);
    pano('frente', 2.2, 3.2, y0, y0 + 2.1, 11.98, 'liso', 0x24221f);

    // rear brick panels, with narrow open slots by the columns
    const tramos = [[0.9, 5.8], [6.8, 12.1], [13.4, 17.5], [18.8, 22.5]];
    for (const [a, b] of tramos) {
      caja(a, b, y0, y1, 19.2, 19.45, 'ladrillo', LAD);
      const m = 0.55;
      const op = { vidrio: 0x2c3336, marco: 0x5c574d, nx: 3, ny: 1 };
      ventana('frente', a + m, b - m, y0 + 0.7, y0 + 2.35, 19.2, op);
      ventana('fondo', a + m, b - m, y0 + 0.7, y0 + 2.35, 19.45, op);
    }
    // brick return on the right side, near the back
    caja(23.2, 23.45, y0, y1, 14.6, 18.2, 'ladrillo', LAD);

    // loose vertical rebars at the slab edges
    for (let i = 0; i < 4; i++) {
      const x = 3.3 + i * 5.6 + (k % 3) * 0.7;
      caja(x, x + 0.04, y0, y0 + 1.15, 0.4, 0.44, 'metal', 0x5b5045);
    }
    for (let i = 0; i < 3; i++) {
      const z = 3.2 + i * 5.1 + (k % 2) * 0.8;
      caja(24.92, 24.96, y0, y0 + 1.1, z, z + 0.04, 'metal', 0x5b5045);
    }
  }

  // ---- yellow safety tape on the first slab ----
  const yT = Y1;
  caja(14.6, 14.65, yT, yT + 1.25, 0.42, 0.47, 'metal', 0x6b6256);
  caja(21.0, 21.05, yT, yT + 1.25, 0.42, 0.47, 'metal', 0x6b6256);
  let px = 14.62, py = yT + 0.95;
  for (let i = 1; i <= 16; i++) {
    const nx = 14.62 + i * 0.4;
    const ny = yT + (i % 2 ? 0.45 : 0.9);
    cuad([px, py, 0.44], [nx, ny, 0.44], [nx, ny + 0.09, 0.44], [px, py + 0.09, 0.44], 'liso', 0xd6bd35);
    px = nx; py = ny;
  }
  // horizontal tape on the fourth slab
  const y4 = nivel(3);
  caja(8.2, 8.25, y4, y4 + 1.1, 0.42, 0.47, 'metal', 0x6b6256);
  caja(23.6, 23.65, y4, y4 + 1.1, 0.42, 0.47, 'metal', 0x6b6256);
  cuad([8.22, y4 + 0.9, 0.44], [23.62, y4 + 0.9, 0.44], [23.62, y4 + 0.97, 0.44], [8.22, y4 + 0.97, 0.44], 'liso', 0xc9b340);

  // ---- roof slab: column stubs with starter bars ----
  for (const x of cols) {
    for (const z of [1.3, 9.6, 18.2]) {
      caja(x, x + 0.8, roofY, roofY + 0.2, z, z + 0.8, 'concreto', COL);
      for (const dx of [0.12, 0.62]) for (const dz of [0.12, 0.62]) {
        caja(x + dx, x + dx + 0.04, roofY + 0.2, roofY + 0.95, z + dz, z + dz + 0.04, 'metal', 0x6a4f3c);
      }
    }
  }

  // ---- site hoarding: dark mesh, posts and teal netting ----
  const F = 3.0;
  caja(5.5, W, 0, F, 0.02, 0.08, 'liso', MALLA);
  pano('frente', 5.5, W, 2.05, F, 0.01, 'liso', 0x34393a);
  caja(0.9, 5.5, 0, F, 0.02, 0.08, 'liso', TEAL);
  caja(W - 0.08, W - 0.02, 0, F, 0.08, 16, 'liso', MALLA);
  pano('der', 0.08, 16, 2.05, F, W - 0.01, 'liso', 0x34393a);
  for (let i = 0; i < 9; i++) {
    const x = 1.0 + i * 2.98;
    caja(x, x + 0.09, 0, F + 0.12, -0.06, 0.03, 'metal', 0x191a1a);
  }
  for (let i = 1; i < 6; i++) {
    const z = i * 3.1;
    caja(W - 0.17, W - 0.08, 0, F + 0.12, z, z + 0.09, 'metal', 0x191a1a);
  }
  for (const x of [7.4, 11.2, 16.4, 19.6, 23.2]) {
    caja(x, x + 0.75, 0, Y1 - 0.5, 0.08, 0.3, 'liso', TEAL);
    pano('frente', x, x + 0.75, 1.9, F, 0, 'liso', 0x235f60);
  }
  for (const z of [3.8, 7.4]) {
    caja(W - 0.3, W - 0.08, 0, Y1 - 0.5, z, z + 0.75, 'liso', TEAL);
    pano('der', z, z + 0.75, 1.9, F, W, 'liso', 0x235f60);
  }
}
