export const medidas = { ancho: 44.3, fondo: 22.5, alto: 8.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e2da, BLANCO2 = 0xd8d6ce, ROJO = 0x9c3f38, LADRILLO = 0x9a5f48;
  const TEJA = 0xa9aaa6, TEJA2 = 0x92948f, VID = 0x46545a, MARCO = 0x4a4d4c, CONC = 0xa9a69c;

  // Low gabled roof with fascias, soffits and end walls
  function cubierta(x0, x1, w0, w1, z0, z1, e0, e1, h, hr, paso){
    const zm = (e0 + e1) / 2, b = h + 0.22;
    const yEn = z => z < zm ? b + (hr - b) * (z - e0) / (zm - e0) : b + (hr - b) * (e1 - z) / (e1 - zm);
    cuad([x0, b, e0], [x1, b, e0], [x1, hr, zm], [x0, hr, zm], 'metal', TEJA);
    cuad([x0, b, e1], [x1, b, e1], [x1, hr, zm], [x0, hr, zm], 'metal', TEJA);
    // sheet joints
    for (let x = x0 + paso; x < x1 - 0.2; x += paso){
      cuad([x, b + 0.025, e0], [x + 0.09, b + 0.025, e0], [x + 0.09, hr + 0.025, zm], [x, hr + 0.025, zm], 'metal', TEJA2);
      cuad([x, b + 0.025, e1], [x + 0.09, b + 0.025, e1], [x + 0.09, hr + 0.025, zm], [x, hr + 0.025, zm], 'metal', TEJA2);
    }
    caja(x0, x1, hr - 0.06, hr + 0.08, zm - 0.18, zm + 0.18, 'metal', TEJA2);
    // eaves
    caja(x0, x1, h - 0.03, b, e0, e0 + 0.1, 'liso', ROJO);
    caja(x0, x1, h - 0.03, b, e1 - 0.1, e1, 'liso', ROJO);
    cuad([x0, h, e0], [x1, h, e0], [x1, h, z0], [x0, h, z0], 'liso', BLANCO2);
    cuad([x0, h, z1], [x1, h, z1], [x1, h, e1], [x0, h, e1], 'liso', BLANCO2);
    // gable walls and red verges
    for (const x of [w0, w1]){
      cuad([x, h, z0], [x, yEn(z0), z0], [x, hr, zm], [x, h, zm], 'liso', BLANCO);
      cuad([x, h, z1], [x, yEn(z1), z1], [x, hr, zm], [x, h, zm], 'liso', BLANCO);
    }
    for (const x of [x0, x1]){
      cuad([x, b - 0.24, e0], [x, b, e0], [x, hr, zm], [x, hr - 0.24, zm], 'liso', ROJO);
      cuad([x, b - 0.24, e1], [x, b, e1], [x, hr, zm], [x, hr - 0.24, zm], 'liso', ROJO);
    }
  }

  // ---------- Two-storey block (left) ----------
  const A0 = 1.4, A1 = 23, AZ = 17.5, AH = 6.5;
  caja(A0, A1, 0, AH, 0, AZ, 'liso', BLANCO);
  cubierta(1.0, 23.45, A0, A1, 0, AZ, -0.6, 18.05, AH, 8.25, 1.1);

  // red plinth
  caja(A0 - 0.04, A1 + 0.04, 0, 0.4, -0.05, AZ + 0.05, 'liso', ROJO);

  // full-height brick strips on the front, with stacked windows
  const tiras = [[5.3, 8.1], [14.4, 17.6]];
  for (const [a, b] of tiras){
    caja(a, b, 0, AH, -0.12, 0.05, 'ladrillo', LADRILLO);
    const m = (a + b) / 2;
    ventana('frente', m - 0.95, m + 0.95, 4.4, 5.75, -0.12, {vidrio: VID, marco: MARCO, nx: 3, ny: 2});
    caja(m - 1.05, m + 1.05, 4.28, 4.4, -0.22, -0.1, 'concreto', CONC);
  }
  ventana('frente', 5.75, 7.65, 1.1, 2.5, -0.12, {vidrio: VID, marco: MARCO, nx: 3, ny: 2});
  // entrance in the second strip
  ventana('frente', 14.75, 15.85, 0.05, 2.4, -0.12, {vidrio: 0x39434a, marco: MARCO, nx: 2, ny: 1});
  ventana('frente', 16.15, 17.3, 1.1, 2.4, -0.12, {vidrio: VID, marco: MARCO, nx: 2, ny: 2});
  caja(14.5, 16.1, 2.5, 2.62, -0.8, 0, 'concreto', CONC);

  // windows in the white bays, both floors
  for (const [a, b] of [[2.3, 4.3], [9.0, 10.9], [11.7, 13.6]]){
    for (const y of [1.1, 4.4]){
      ventana('frente', a, b, y, y + 1.35, 0, {vidrio: VID, marco: MARCO, nx: 3, ny: 2});
      caja(a - 0.1, b + 0.1, y - 0.12, y, -0.1, 0.02, 'concreto', CONC);
    }
  }
  // downpipes
  for (const x of [1.6, 14.15, 22.75]) caja(x, x + 0.1, 0, AH, -0.12, 0.02, 'metal', 0xc9c8c1);

  // right end: upper windows above the low wing roof
  for (let i = 0; i < 5; i++){
    const z = 1.6 + i * 3.1;
    ventana('der', z, z + 1.8, 4.95, 6.15, A1, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  }
  // left end
  for (const y of [1.1, 4.4]){
    ventana('izq', 3.2, 5.0, y, y + 1.35, A0, {vidrio: VID, marco: MARCO, nx: 2, ny: 2});
    ventana('izq', 12.2, 14.0, y, y + 1.35, A0, {vidrio: VID, marco: MARCO, nx: 2, ny: 2});
  }
  // back
  for (const [a, b] of tiras) caja(a, b, 0, AH, AZ - 0.05, AZ + 0.1, 'ladrillo', LADRILLO);
  for (const y of [1.1, 4.4]){
    for (const a of [2.4, 9.0, 11.7, 18.7])
      ventana('fondo', a, a + 1.9, y, y + 1.35, AZ, {vidrio: VID, marco: MARCO, nx: 3, ny: 2});
    for (const [a, b] of tiras){
      const m = (a + b) / 2;
      ventana('fondo', m - 0.95, m + 0.95, y, y + 1.35, AZ + 0.1, {vidrio: VID, marco: MARCO, nx: 3, ny: 2});
    }
  }

  // ---------- Single-storey wing (right) ----------
  const B0 = 23, B1 = 42.9, Z0 = 1, Z1 = 21.8, BH = 3.35;
  caja(B0, B1, 0, BH, Z0, Z1, 'liso', BLANCO);
  cubierta(23.02, 43.2, B0 + 0.03, B1, Z0, Z1, 0.4, 22.3, BH, 4.65, 1.1);
  caja(B0 + 0.02, B1 + 0.05, 0, 0.45, Z0 - 0.05, Z1 + 0.05, 'liso', ROJO);

  // wide classroom windows with close-set bars
  for (const [a, b] of [[24.0, 27.2], [30.0, 35.0], [36.8, 41.8]]){
    ventana('frente', a, b, 1.35, 2.8, Z0, {vidrio: VID, marco: MARCO, nx: Math.round((b - a) / 0.6), ny: 2});
    caja(a - 0.1, b + 0.1, 1.22, 1.35, Z0 - 0.12, Z0 + 0.02, 'concreto', CONC);
  }
  // door with brick surround
  caja(27.7, 29.6, 0, BH, Z0 - 0.1, Z0 + 0.05, 'ladrillo', LADRILLO);
  ventana('frente', 28.1, 29.2, 0.05, 2.5, Z0 - 0.1, {vidrio: 0x39434a, marco: MARCO, nx: 2, ny: 1});
  // slim piers between bays
  for (const x of [35.75, 42.55]) caja(x, x + 0.3, 0, BH, Z0 - 0.1, Z0 + 0.05, 'liso', BLANCO2);

  // right side and back of the wing
  for (let i = 0; i < 4; i++){
    const z = 2.6 + i * 4.8;
    ventana('der', z, z + 2.8, 1.35, 2.8, B1, {vidrio: VID, marco: MARCO, nx: 4, ny: 2});
  }
  for (let i = 0; i < 4; i++){
    const x = 24.2 + i * 4.7;
    ventana('fondo', x, x + 3.4, 1.35, 2.8, Z1, {vidrio: VID, marco: MARCO, nx: 5, ny: 2});
  }
}
