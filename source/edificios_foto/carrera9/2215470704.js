export const medidas = { ancho: 25.2, fondo: 25.1, alto: 37.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const N = 14, F = 2.45, B = 0.3;
  const H = B + N * F;      // roof slab
  const T = H + 0.5;        // parapet top
  const BRICK = 0xa9633f, CREAM = 0xc6ab88, GREY = 0x77797b;
  const LIGHT = 0x8d8e8b, DARK = 0x6d7075, FRAME = 0x596067, JOINT = 0xa3a4a1;
  const fy = i => B + i * F;

  // ---------- Volumes, banded grey storey by storey ----------
  const masses = [
    [0.1, 7.4, 2.0, 8.8],       // front slab, set-back left end
    [5.0, 7.4, 0.6, 2.05],      // grey bay stepping forward
    [7.3, 25.15, 0.4, 7.5],     // main front slab
    [4.6, 20.8, 7.4, 17.8],     // recessed core
    [0.05, 25.05, 17.7, 24.75]  // rear wing
  ];
  for (let i = 0; i < N; i++) {
    const y0 = i === 0 ? 0 : fy(i), y1 = fy(i + 1);
    const c = i % 2 ? DARK : LIGHT;
    for (const m of masses) caja(m[0], m[1], y0, y1, m[2], m[3], 'concreto', c);
    // panel joints on the blank side walls
    const yj = fy(i) + F * 0.5;
    pano('izq', 2.1, 8.8, yj, yj + 0.04, 0.08, 'liso', JOINT);
    pano('der', 0.45, 7.5, yj, yj + 0.04, 25.17, 'liso', JOINT);
    pano('izq', 17.7, 24.75, yj, yj + 0.04, 0.03, 'liso', JOINT);
    pano('der', 17.7, 24.75, yj, yj + 0.04, 25.07, 'liso', JOINT);
  }

  // ---------- Roof surfaces and parapets ----------
  for (const m of masses) techo(m[0], m[1], m[2], m[3], H + 0.03, 'concreto', 0x7d7c78);
  const par = (x0, x1, z0, z1) => caja(x0, x1, H - 0.02, T, z0, z1, 'concreto', DARK);
  par(0.1, 0.3, 2.0, 8.8);
  par(0.1, 5.0, 2.0, 2.2);
  par(5.0, 5.2, 0.6, 2.2);
  par(5.0, 7.4, 0.6, 0.8);
  par(7.3, 25.15, 0.4, 0.6);
  par(24.95, 25.15, 0.4, 7.5);
  par(20.8, 25.15, 7.3, 7.5);
  par(0.1, 4.6, 8.6, 8.8);
  par(4.6, 4.8, 8.6, 17.8);
  par(20.6, 20.8, 7.3, 17.8);
  par(0.05, 4.8, 17.7, 17.9);
  par(20.6, 25.05, 17.7, 17.9);
  par(0.05, 0.25, 17.7, 24.75);
  par(24.85, 25.05, 17.7, 24.75);
  par(0.05, 25.05, 24.55, 24.75);

  // ---------- Main facade: projecting brick bays ----------
  const bricks = [
    [0.0, 2.75, 1.6, 2.1],
    [7.3, 12.75, 0.0, 0.5],
    [15.05, 17.95, 0.0, 0.5],
    [22.3, 25.2, 0.0, 0.5]
  ];
  for (const b of bricks) {
    caja(b[0], b[1], 0, T, b[2], b[3], 'ladrillo', BRICK);
    caja(b[0], b[1], 0, 0.32, b[2] - 0.06, b[2] + 0.05, 'concreto', 0xb0a590);
    for (let i = 1; i <= N; i++) {
      const y = fy(i) - 0.02;
      caja(b[0], b[1], y, y + 0.14, b[2] - 0.04, b[2] + 0.05, 'concreto', CREAM);
    }
  }

  // plain grey recessed bays
  const greys = [
    [2.75, 5.0, 1.98],
    [5.0, 7.3, 0.58],
    [12.75, 15.05, 0.38],
    [17.95, 22.3, 0.38]
  ];
  for (const g of greys) {
    pano('frente', g[0], g[1], 0, T, g[2], 'concreto', GREY);
    caja(g[0], g[1], 0, 0.32, g[2] - 0.05, g[2] + 0.05, 'concreto', 0x9a958a);
    for (let i = 1; i < N; i++)
      pano('frente', g[0], g[1], fy(i), fy(i) + 0.05, g[2] - 0.015, 'liso', 0x606366);
  }
  // slim grey pier between the paired windows
  caja(20.08, 20.36, 0, T, 0.22, 0.45, 'concreto', 0x858789);

  // ---------- Main facade windows: 10 columns x 14 storeys ----------
  // [x0, x1, wall plane, in a grey bay]
  const cols = [
    [0.5, 2.4, 1.6, 0],
    [2.95, 4.8, 1.98, 1],
    [5.35, 7.15, 0.58, 1],
    [7.75, 9.65, 0.0, 0],
    [10.6, 12.45, 0.0, 0],
    [12.95, 14.8, 0.38, 1],
    [15.6, 17.6, 0.0, 0],
    [18.1, 20.0, 0.38, 1],
    [20.42, 22.22, 0.38, 1],
    [22.8, 24.8, 0.0, 0]
  ];
  const glass = [0xb8bfc3, 0x59626a, 0xa9b1b6, 0x7d878e, 0xc6c9c8, 0x68727a, 0x98a2a8];
  for (let i = 0; i < N; i++) {
    for (let j = 0; j < cols.length; j++) {
      const c = cols[j];
      const y0 = fy(i) + (i === 0 ? 0.35 : 0.46);
      const y1 = fy(i) + 2.2;
      let v = glass[(i * 3 + j * 5 + ((i * j) % 4)) % glass.length];
      if (i === 0) v = 0x3e464c;
      if (i === 5 && j === 4) v = 0x2f45a0;
      if (i === 7 && j === 0) v = 0x4b62a8;
      ventana('frente', c[0], c[1], y0, y1, c[2], {vidrio: v, marco: FRAME, nx: 2, ny: 1});
      if (i === 0) {
        // ground-floor horizontal louvres
        for (let k = 1; k < 8; k++) {
          const y = y0 + (y1 - y0) * k / 8;
          pano('frente', c[0] + 0.05, c[1] - 0.05, y - 0.045, y + 0.045, c[2] - 0.065, 'metal', 0x92999d);
        }
      } else {
        // low transom
        pano('frente', c[0] + 0.05, c[1] - 0.05, y0 + 0.36, y0 + 0.44, c[2] - 0.065, 'metal', FRAME);
        // small vent grille below the grey-bay windows
        if (c[3]) pano('frente', c[1] - 0.45, c[1] - 0.22, y0 - 0.3, y0 - 0.12, c[2] - 0.02, 'liso', 0xb5ab8c);
      }
    }
  }

  // ---------- Side courts ----------
  // left: brick strip with open landings
  caja(4.45, 4.7, 0, T, 15.0, 17.72, 'ladrillo', BRICK);
  for (let i = 0; i < N; i++) {
    const y = fy(i);
    pano('izq', 15.35, 17.3, y + 0.2, y + 2.15, 4.43, 'liso', 0x33373b);
    baranda('izq', 15.35, 17.3, y + 0.2, 4.42, {alto: 0.9, color: 0x4a4f54, cada: 0.5});
    pano('izq', 15.0, 17.7, y, y + 0.12, 4.42, 'concreto', CREAM);
    ventana('izq', 11.6, 13.4, y + 0.45, y + 2.15, 4.6, {vidrio: glass[(i * 2 + 1) % 7], marco: FRAME});
    // right: tall window at the inner end of the court
    if (i > 0 || N === 0)
      ventana('der', 15.7, 17.0, y + 0.4, y + 2.15, 20.8, {vidrio: 0x4d565d, marco: FRAME});
    // small bathroom windows on the rear wing, facing the street
    ventana('frente', 2.5, 3.3, y + 1.5, y + 1.95, 17.7, {vidrio: 0x3f474d, marco: 0x4c5257, grosor: 0.05});
    ventana('frente', 21.7, 22.5, y + 1.5, y + 1.95, 17.7, {vidrio: 0x3f474d, marco: 0x4c5257, grosor: 0.05});
  }
  // access door in the right-hand court
  pano('der', 10.4, 12.6, 0, 2.5, 20.82, 'metal', 0x3f4448);
  pano('der', 10.55, 11.45, 0.1, 2.35, 20.84, 'vidrio', 0x5d676e);
  pano('der', 11.55, 12.45, 0.1, 2.35, 20.84, 'vidrio', 0x5d676e);

  // ---------- Rear facade (inferred, same rhythm) ----------
  const backBricks = [[0.05, 2.9], [7.3, 10.2], [12.4, 17.9], [22.2, 25.05]];
  for (const b of backBricks) {
    caja(b[0], b[1], 0, T, 24.7, 25.0, 'ladrillo', BRICK);
    for (let i = 1; i <= N; i++)
      pano('fondo', b[0], b[1], fy(i), fy(i) + 0.14, 25.02, 'concreto', CREAM);
  }
  const backCols = [
    [0.5, 2.4, 25.0], [3.1, 4.9, 24.75], [5.3, 7.1, 24.75], [7.8, 9.7, 25.0],
    [10.4, 12.2, 24.75], [12.8, 14.7, 25.0], [15.6, 17.5, 25.0],
    [18.1, 19.9, 24.75], [20.3, 22.0, 24.75], [22.7, 24.6, 25.0]
  ];
  for (let i = 0; i < N; i++) {
    for (let j = 0; j < backCols.length; j++) {
      const c = backCols[j], y0 = fy(i) + 0.46, y1 = fy(i) + 2.2, m = (c[0] + c[1]) / 2;
      pano('fondo', c[0], c[1], y0, y1, c[2] + 0.02, 'metal', FRAME);
      pano('fondo', c[0] + 0.07, m - 0.03, y0 + 0.07, y1 - 0.07, c[2] + 0.04, 'vidrio', glass[(i * 2 + j * 3) % 7]);
      pano('fondo', m + 0.03, c[1] - 0.07, y0 + 0.07, y1 - 0.07, c[2] + 0.04, 'vidrio', glass[(i * 2 + j * 3) % 7]);
    }
  }

  // ---------- Yellow vertical banner on the left wall ----------
  const YEL = 0xd9d054;
  const bz0 = 3.6, bz1 = 6.0, bTop = 34.3, bBot = 17.2;
  caja(0.05, 0.12, bBot, bTop, bz0, bz1, 'liso', YEL);
  const letters = 'ÚLTIMOS APTOS';
  const step = (bTop - bBot - 0.6) / letters.length;
  for (let k = 0; k < letters.length; k++) {
    if (letters[k] === ' ') continue;
    const y1 = bTop - 0.3 - k * step;
    aviso('izq', bz0 + 0.2, bz1 - 0.2, y1 - step, y1, 0.03, letters[k], {fondo: YEL, tinta: 0x23241f});
  }

  // ---------- Rooftop: brick shafts, flues, antennas ----------
  const shaft = (x0, x1, z0, z1, top) => {
    caja(x0, x1, H, top, z0, z1, 'ladrillo', BRICK);
    caja(x0, x1, top, top + 0.1, z0, z1, 'concreto', 0x8a8780);
  };
  const flue = (x, z, y0, y1) => {
    caja(x - 0.14, x + 0.14, y0, y1, z - 0.14, z + 0.14, 'metal', 0x6f7579);
    caja(x - 0.24, x + 0.24, y1 - 0.3, y1 - 0.12, z - 0.24, z + 0.24, 'metal', 0x4f5559);
  };
  shaft(0.5, 1.7, 5.4, 7.2, 36.0);
  flue(1.1, 6.2, 36.05, 37.5);
  shaft(4.8, 6.4, 14.6, 17.4, 36.0);
  flue(5.4, 15.4, 36.05, 37.7);
  flue(5.4, 16.6, 36.05, 37.2);
  const antennas = [[0.2, 2.1], [12.0, 0.5], [18.2, 0.5], [25.0, 0.5], [20.7, 12.0], [25.0, 17.8], [0.15, 24.6], [4.7, 17.8]];
  for (const a of antennas)
    caja(a[0] - 0.025, a[0] + 0.025, T - 0.1, 37.9, a[1] - 0.025, a[1] + 0.025, 'metal', 0x8b9094);
}
