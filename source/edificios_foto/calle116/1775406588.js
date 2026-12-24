export const medidas = { ancho: 14.1, fondo: 24.5, alto: 18 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa85c40, BR2 = 0x9a5239, BG = 0xb3a586, BGD = 0x9c9078, DK = 0x2b2826;
  const GL = 0xa3b1b6, GD = 0x6f7f88, MR = 0xd2d2cb, RF = 0x6d6a66, WH = 0xe4e2da;
  const L = 'ladrillo', C = 'concreto', S = 'liso', M = 'metal';
  const T = 13.9;

  // ---------- Main volumes ----------
  // recessed core of the lower floors
  caja(1.5, 10.6, 0, 7.3, 0.9, 20.0, L, BR);
  caja(1.5, 10.15, 0, 7.3, 20.0, 22.3, L, BR);
  // front body, projecting over the ground floor
  caja(0.55, 10.95, 4.1, T, 0.35, 4.3, L, BR);
  // long body along the side street
  caja(0.55, 10.6, 7.2, T, 4.3, 20.0, L, BR);
  caja(0.55, 10.15, 7.2, T, 20.0, 22.3, L, BR);
  // rear end, set back and lower
  caja(1.2, 10.0, 0, 13.1, 22.3, 23.9, L, BR2);
  // right wings either side of the light well
  caja(10.6, 13.75, 0, 13.6, 0.9, 7.15, L, BR);
  caja(10.6, 13.4, 0, 13.6, 13.15, 20.0, L, BR2);

  // ---------- Raised ground floor bands ----------
  caja(0.55, 10.95, 1.0, 2.5, 0.35, 0.9, L, BR);
  caja(0.55, 1.5, 1.0, 2.5, 0.9, 4.0, L, BR);
  pano('frente', 1.5, 10.9, 0, 1.0, 0.88, S, DK);
  pano('izq', 0.95, 4.0, 0, 1.0, 1.48, S, DK);
  caja(1.2, 1.5, 0, 0.75, 1.6, 2.8, C, WH);
  caja(6.4, 7.6, 0, 0.6, 0.6, 0.9, C, BGD);

  // ---------- First floor long balcony on the side street ----------
  caja(0.4, 1.5, 4.1, 5.5, 4.3, 22.05, L, BR);
  pano('izq', 4.45, 22.0, 4.1, 4.2, 0.38, C, BGD);
  pano('izq', 4.45, 22.0, 7.2, 7.32, 0.53, C, BGD);

  // ---------- Concrete pilasters ----------
  caja(4.2, 4.75, 0, T + 0.15, 0.0, 0.95, C, BG);
  caja(4.15, 4.95, 0, 4.1, -0.12, 0.95, C, BG);
  caja(10.95, 11.45, 0, T + 0.15, 0.05, 0.95, C, BG);
  caja(0.25, 1.55, 0, 7.2, 3.8, 4.35, C, BG);
  caja(0.25, 0.8, 7.2, T + 0.25, 3.8, 4.35, C, BG);
  caja(0.25, 1.55, 0, 7.2, 22.0, 22.45, C, BG);
  caja(0.25, 0.8, 7.2, T - 0.2, 22.0, 22.45, C, BG);
  // corner column
  caja(0.35, 0.85, 0, 4.1, 0.1, 0.65, C, BG);

  // ---------- Main facade windows ----------
  const floors = [[5.55, 7.2], [8.3, 10.0], [11.05, 12.75]];
  for (const [y0, y1] of floors) {
    ventana('frente', 0.65, 4.1, y0, y1, 0.35, {vidrio: GL, marco: MR, nx: 3, saliente: 0.1});
    ventana('frente', 5.2, 7.65, y0 + 0.1, y1 - 0.1, 0.35, {vidrio: GL, marco: MR, nx: 2});
    ventana('frente', 8.2, 10.55, y0 + 0.1, y1 - 0.1, 0.35, {vidrio: GL, marco: MR, nx: 2});
    ventana('frente', 12.0, 13.2, y0 + 0.2, y1 - 0.1, 0.9, {vidrio: GD, marco: MR});
    // side window of the corner room
    ventana('izq', 0.95, 3.4, y0 + 0.05, y1 - 0.05, 0.55, {vidrio: GL, marco: MR, nx: 3});
  }
  // ground floor windows with white security grilles
  const grille = (cara, a0, a1, y0, y1, p) => {
    ventana(cara, a0, a1, y0, y1, p, {vidrio: 0x87908f, marco: WH, nx: 2});
    const n = Math.max(3, Math.round((a1 - a0) / 0.28));
    for (let i = 1; i < n; i++) {
      const a = a0 + (a1 - a0) * i / n;
      pano(cara, a - 0.015, a + 0.015, y0, y1, p - 0.07, M, WH);
    }
    for (let j = 1; j < 4; j++) {
      const y = y0 + (y1 - y0) * j / 4;
      pano(cara, a0, a1, y - 0.012, y + 0.012, p - 0.075, M, WH);
    }
  };
  grille('frente', 1.65, 4.1, 2.5, 4.05, 0.9);
  grille('frente', 5.05, 7.75, 2.5, 4.05, 0.9);
  grille('frente', 8.05, 10.85, 2.5, 4.05, 0.9);
  grille('izq', 1.0, 3.7, 2.5, 4.05, 1.5);
  // small service door in the setback on the right
  pano('frente', 11.75, 12.65, 0, 2.3, 0.87, S, BG);
  ventana('frente', 12.8, 13.55, 1.0, 2.5, 0.9, {vidrio: GD, marco: WH, ny: 3});

  // ---------- Side street windows: four bays ----------
  const bays = [[4.7, 8.6], [9.15, 12.7], [13.5, 16.9], [17.5, 21.2]];
  bays.forEach(([a, b], i) => {
    for (const [y0, y1] of [[8.35, 9.95], [11.1, 12.7]]) {
      ventana('izq', a, b, y0, y1, 0.55, {vidrio: GL, marco: MR});
      // narrow opening leaf at one end of each window
      const m = i === 0 ? b - 0.8 : a + 0.8;
      pano('izq', m - 0.035, m + 0.035, y0, y1, 0.47, M, MR);
    }
    // recessed first floor strip behind the balcony
    ventana('izq', a, b - 0.3, 5.5, 7.1, 1.5, {vidrio: GL, marco: MR, nx: i % 2 ? 3 : 2});
  });

  // ---------- Side street ground floor and entrance ----------
  grille('izq', 4.7, 8.7, 2.45, 4.05, 1.5);
  pano('izq', 9.4, 12.6, 1.2, 4.1, 1.48, S, DK);
  caja(1.38, 1.5, 1.2, 3.7, 10.1, 11.9, S, 0x4a2f22);
  pano('izq', 10.97, 11.03, 1.2, 3.7, 1.36, M, 0x8a7a60);
  ventana('izq', 13.2, 16.4, 2.5, 4.05, 1.5, {vidrio: GL, marco: MR, nx: 3});
  ventana('izq', 17.2, 21.2, 2.5, 4.05, 1.5, {vidrio: GL, marco: MR, nx: 3});
  // brick wall in front of the first bay
  caja(0.6, 1.5, 0, 1.0, 4.35, 6.9, L, BR);
  caja(1.3, 1.5, 0, 2.4, 4.35, 9.2, L, BR);
  // entrance steps rising along the facade
  for (let i = 0; i < 7; i++) {
    const z = 7.0 + i * 0.36;
    caja(0.4, 1.35, 0, 0.17 * (i + 1), z, z + 0.36, L, i % 2 ? BR : BR2);
  }
  caja(0.4, 1.5, 0, 1.19, 9.52, 12.9, L, BR);
  // planter wall
  caja(0.27, 0.45, 0, 1.75, 9.9, 21.95, L, BR);
  caja(0.45, 1.5, 0, 1.6, 12.9, 21.95, L, BR2);
  for (let i = 0; i < 7; i++) {
    const z = 13.2 + i * 0.75;
    caja(0.42, 0.95, 1.6, 1.95 + (i % 3) * 0.08, z, z + 0.7, S, i % 2 ? 0x8f9a34 : 0x6f8230);
  }
  // building name in small metal letters
  for (let i = 0; i < 6; i++) {
    const z = 14.3 + i * 0.3;
    caja(1.44, 1.5, 2.12, 2.36, z, z + 0.19, M, 0x3a3431);
  }
  // handrail of the steps
  cuad([0.42, 0.95, 7.0], [0.42, 1.0, 7.0], [0.42, 2.2, 9.6], [0.42, 2.15, 9.6], M, 0xb8b8b4);
  caja(0.4, 0.44, 0.1, 1.0, 7.0, 7.04, M, 0xb8b8b4);
  caja(0.4, 0.44, 1.1, 2.2, 9.56, 9.6, M, 0xb8b8b4);

  // rear end: small windows to the side street
  for (const y of [2.5, 5.5, 8.3, 11.0]) {
    ventana('izq', 22.7, 23.6, y, y + 1.35, 1.2, {vidrio: GD, marco: MR});
  }

  // ---------- Back ----------
  for (const y of [1.6, 5.5, 8.3, 11.0]) {
    ventana('fondo', 2.0, 4.6, y, y + 1.5, 23.9, {vidrio: GL, marco: MR, nx: 2});
    ventana('fondo', 6.6, 9.2, y, y + 1.5, 23.9, {vidrio: GL, marco: MR, nx: 2});
    ventana('fondo', 11.2, 12.8, y, y + 1.4, 20.0, {vidrio: GD, marco: MR, nx: 2});
    // light well
    ventana('der', 8.3, 11.9, y, y + 1.4, 10.6, {vidrio: GD, marco: MR, nx: 3});
  }

  // ---------- Roof surfaces and parapets ----------
  techo(0.6, 10.55, 0.4, 19.95, T + 0.02, C, RF);
  techo(0.6, 10.1, 19.95, 22.25, T + 0.02, C, RF);
  techo(1.25, 9.95, 22.35, 23.85, 13.12, C, RF);
  techo(10.98, 13.7, 0.95, 7.1, 13.62, C, RF);
  techo(10.65, 13.35, 13.2, 19.95, 13.62, C, RF);
  caja(7.0, 10.95, T, T + 0.3, 0.35, 0.55, L, BR);
  caja(10.4, 10.6, T, T + 0.3, 4.3, 20.0, L, BR);
  caja(0.55, 10.15, T, T + 0.3, 22.1, 22.3, L, BR);
  caja(13.55, 13.75, 13.6, 13.9, 0.9, 7.15, L, BR);
  // beige coping along the side street
  caja(0.5, 0.75, T, T + 0.4, 11.0, 17.8, C, BG);
  caja(0.5, 0.7, T, T + 0.12, 0.35, 11.0, C, BG);

  // ---------- Attic with asymmetric gable ----------
  const z0 = 0.6, z1 = 11.0;
  cuad([1.0, T, z0], [1.0, 15.7, z0], [3.2, 16.3, z0], [7.0, T, z0], L, BR);
  cuad([1.0, T, z1], [1.0, 15.7, z1], [3.2, 16.3, z1], [7.0, T, z1], L, BR);
  // beige fascia and sloping glazing toward the side street
  caja(0.9, 1.05, 14.85, 15.7, z0, z1, C, BG);
  cuad([0.7, T, z0], [0.7, T, z1], [0.95, 14.9, z1], [0.95, 14.9, z0], 'vidrio', GL);
  for (let i = 0; i <= 8; i++) {
    const z = z0 + (z1 - z0 - 0.08) * i / 8;
    cuad([0.67, T, z], [0.67, T, z + 0.08], [0.92, 14.9, z + 0.08], [0.92, 14.9, z], M, MR);
  }
  // roof planes
  cuad([0.75, 15.66, 0.35], [0.75, 15.66, 11.2], [3.2, 16.33, 11.2], [3.2, 16.33, 0.35], C, RF);
  cuad([3.2, 16.33, 0.35], [3.2, 16.33, 11.2], [7.05, T, 11.2], [7.05, T, 0.35], C, 0x7b6a5e);
  caja(0.73, 0.9, 15.6, 15.72, 0.35, 11.2, M, 0x4c4a47);
  // concrete beams following the gable
  cuad([0.75, 15.25, 0.36], [0.75, 15.66, 0.36], [3.2, 16.32, 0.36], [3.2, 15.9, 0.36], C, BG);
  cuad([3.2, 15.9, 0.36], [3.2, 16.32, 0.36], [7.05, T, 0.36], [6.4, T, 0.36], C, BG);
  cuad([0.75, 15.25, 0.36], [3.2, 15.9, 0.36], [3.2, 15.9, 0.6], [0.75, 15.25, 0.6], C, BGD);
  cuad([3.2, 15.9, 0.36], [6.4, T, 0.36], [6.4, T, 0.6], [3.2, 15.9, 0.6], C, BGD);
  ventana('frente', 3.0, 3.7, 14.2, 15.5, z0, {vidrio: GD, marco: BG});
  ventana('frente', 1.3, 2.7, 14.2, 15.2, z0, {vidrio: GD, marco: BG, nx: 2});

  // ---------- Chimneys ----------
  caja(1.1, 2.0, T, 16.1, 11.0, 11.8, L, BR2);
  caja(7.6, 8.7, T, 16.6, 2.2, 3.6, L, BR);
  caja(8.7, 9.7, T, 16.1, 2.2, 3.6, L, BR2);
  caja(9.7, 10.5, T, 15.3, 2.2, 3.6, L, BR);
  caja(7.8, 8.5, 16.6, 16.75, 2.4, 3.4, C, BGD);

  // ---------- Glazed rooftop room at the rear ----------
  caja(0.6, 5.0, T, 14.45, 17.9, 22.0, L, BR);
  caja(0.7, 4.9, 14.45, 15.8, 18.0, 21.9, S, 0x4a4c4c);
  ventana('izq', 18.05, 21.85, 14.45, 15.75, 0.7, {vidrio: GD, marco: 0x3d3f40, nx: 4});
  ventana('frente', 0.75, 4.85, 14.45, 15.75, 18.0, {vidrio: GD, marco: 0x3d3f40, nx: 4});
  ventana('fondo', 0.75, 4.85, 14.45, 15.75, 21.9, {vidrio: GD, marco: 0x3d3f40, nx: 4});
  caja(0.35, 5.2, 15.8, 15.95, 17.65, 22.2, M, 0x454746);

  // ---------- TV antenna ----------
  caja(3.18, 3.22, 16.2, 18.0, 2.98, 3.02, M, 0x55585a);
  caja(2.4, 4.0, 17.7, 17.73, 2.98, 3.02, M, 0x55585a);
  caja(2.7, 3.7, 17.2, 17.23, 2.98, 3.02, M, 0x55585a);
  for (let i = 0; i < 5; i++) {
    const x = 2.45 + i * 0.36;
    caja(x, x + 0.025, 17.7, 17.73, 2.65, 3.35, M, 0x55585a);
  }
}
