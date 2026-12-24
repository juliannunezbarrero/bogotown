export const medidas = { ancho: 4.4, fondo: 24.2, alto: 10.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 4.4;
  const CREMA = 0xd6c79c, CREMA2 = 0xc9b98d, VERDE = 0x2f5238, VERDE2 = 0x3f6146;
  const MADERA = 0x5c2a1c, MADERA2 = 0x7c3c28, BLANCO = 0xe4e4de, VID = 0x8d979b;
  const TEJA = 0x9c4b3d, TEJA2 = 0x7d382e, NEGRO = 0x2b2b2c;

  // ---------- Main volumes ----------
  caja(0, 3.45, 0, 5.3, 0.6, 14, 'liso', CREMA);
  caja(3.45, W, 0, 5.3, 2.3, 14, 'liso', CREMA);
  caja(4.32, W, 0, 5.3, 0.6, 2.3, 'liso', VERDE);
  caja(0, W, 5.3, 8.2, 0, 14, 'liso', CREMA);
  // eave and trim of the projecting upper floor
  caja(0, W, 8.02, 8.2, -0.14, 0, 'liso', CREMA2);
  caja(0, W, 8.2, 8.26, -0.16, 0.06, 'liso', VERDE2);
  caja(0, W, 5.3, 5.36, -0.03, 0, 'liso', CREMA2);

  // ---------- Tiled gable roof ----------
  const zr = 5.5, yr = 9.15, ye = 8.24;
  inclinado(0, W, ye, -0.12, yr, zr, 'ladrillo', TEJA);
  inclinado(0, W, yr, zr, ye - 0.04, 14, 'ladrillo', TEJA);
  for (let i = 0; i < 18; i++) {
    const x = 0.06 + i * 0.243;
    inclinado(x, x + 0.08, ye + 0.025, -0.12, yr + 0.025, zr, 'liso', TEJA2);
    inclinado(x, x + 0.08, yr + 0.025, zr, ye - 0.015, 14, 'liso', TEJA2);
  }
  caja(0, W, yr - 0.08, yr + 0.07, zr - 0.1, zr + 0.1, 'liso', TEJA2);
  for (const x of [0, W]) {
    cuad([x, 8.2, -0.1], [x, 8.2, 14], [x, yr, zr], [x, ye, -0.1], 'liso', CREMA);
  }

  // ---------- Set-back top floor (right side) ----------
  caja(3.4, W, 8.1, 10.36, 3, 11, 'liso', CREMA);
  caja(3.32, W, 10.36, 10.5, 2.88, 11.08, 'liso', CREMA2);
  caja(3.32, W, 10.3, 10.36, 2.9, 3, 'liso', VERDE2);
  ventana('frente', 3.8, 4.36, 8.95, 10.05, 3, {vidrio: VID, marco: VERDE2, nx: 2, ny: 1});
  ventana('fondo', 3.6, 4.25, 9.1, 10.0, 11, {vidrio: VID, marco: BLANCO});

  // ---------- Upper floor: wide window in green frame ----------
  ventana('frente', 0.55, 2.95, 6.25, 7.78, 0, {vidrio: 0xa3a9aa, marco: VERDE2, grosor: 0.09, saliente: 0.12});
  for (const x of [1.0, 2.5]) caja(x - 0.025, x + 0.025, 6.34, 7.69, -0.06, 0, 'metal', BLANCO);
  // pale vertical blinds seen behind the glass
  for (let i = 0; i < 14; i++) {
    const x = 0.72 + i * 0.155;
    pano('frente', x, x + 0.022, 6.35, 7.68, -0.055, 'liso', 0xbfc1bd);
  }
  caja(0.48, 3.02, 6.17, 6.26, -0.16, 0, 'liso', VERDE2);

  // ---------- Raised main floor: green panels, barred window ----------
  pano('frente', 0.25, 3.45, 3.6, 5.3, 0.59, 'liso', VERDE);
  ventana('frente', 0.75, 2.9, 3.7, 5.2, 0.59, {vidrio: 0x7e898e, marco: BLANCO, nx: 3, ny: 1});
  for (let i = 0; i < 13; i++) {
    const x = 0.88 + i * 0.158;
    caja(x - 0.01, x + 0.01, 3.72, 5.12, 0.48, 0.505, 'metal', BLANCO);
  }
  for (const y of [3.95, 4.45, 4.95]) caja(0.78, 2.87, y, y + 0.025, 0.47, 0.59, 'metal', BLANCO);
  pano('frente', 3.05, 3.32, 4.82, 4.94, 0.575, 'liso', BLANCO);
  // small lamp under the overhang
  caja(1.75, 1.95, 5.2, 5.3, 0.3, 0.45, 'liso', BLANCO);

  // planter / wall band above the garage
  caja(0, 3.45, 2.72, 3.6, 0.22, 0.6, 'liso', CREMA);
  caja(0, 3.45, 3.6, 3.66, 0.18, 0.6, 'liso', VERDE2);
  // window-box plants
  const verdes = [0x4c6b2e, 0x5d7d35, 0x3c5828];
  for (let i = 0; i < 17; i++) {
    const x = 0.25 + i * 0.175;
    const centro = i > 5 && i < 11;
    const h = (centro ? 0.4 : 0.18) + ((i * 7) % 5) * 0.03;
    const baja = centro ? 0.12 : 0;
    caja(x, x + 0.2, 3.62 - baja, 3.66 + h, 0.12 + (i % 3) * 0.03, 0.4, 'liso', verdes[i % 3]);
  }
  for (const x of [0.5, 2.7, 3.0]) caja(x, x + 0.07, 3.82, 3.89, 0.09, 0.2, 'liso', 0xb8434a);

  // ---------- Garage ----------
  caja(0, 0.12, 0, 2.72, 0.22, 0.6, 'liso', CREMA);
  caja(3.15, 3.45, 0, 2.72, 0.22, 0.6, 'liso', CREMA);
  caja(0.12, 3.15, 0, 2.6, 0.5, 0.6, 'liso', MADERA);
  caja(0.12, 3.15, 2.6, 2.72, 0.42, 0.6, 'liso', 0x43201a);
  rejilla(0.2, 3.07, 0.1, 2.55, 4, 10, (a0, a1, y0, y1, i, j) => {
    const d = (i + j) % 2 ? 0.05 : 0;
    caja(a0 + d, a1 - 0.05 + d * 0.6, y0, y1, 0.44, 0.5, 'liso', (i + j) % 2 ? MADERA2 : 0x6e3423);
  }, {margenX: 0.035, margenY: 0.035});
  for (let i = 1; i < 4; i++) {
    const x = 0.2 + i * 0.7175;
    caja(x - 0.025, x + 0.025, 0.05, 2.6, 0.45, 0.5, 'liso', MADERA);
  }

  // ---------- Garage apron, red and cream tiles ----------
  caja(0, 3.1, 0, 0.05, -1.5, 0.6, 'liso', 0x96594c);
  for (let i = 0; i < 10; i++) for (let j = 0; j < 7; j++) {
    if ((i + j) % 2) continue;
    techo(0.02 + i * 0.305, 0.31 + i * 0.305, -1.48 + j * 0.28, -1.22 + j * 0.28, 0.056, 'liso', 0xb59b85);
  }

  // ---------- Stone ramp and stairs to the door ----------
  const zR = 0.2, yR = 1.2;
  const rampa = z => 0.06 + (z + 1.5) / (zR + 1.5) * (yR - 0.06);
  // sloped solid with vertical sides
  const cuna = (x0, x1, z0, z1, y0, y1, mat, col) => {
    cuad([x0, 0, z0], [x0, 0, z1], [x0, y1, z1], [x0, y0, z0], mat, col);
    cuad([x1, 0, z0], [x1, 0, z1], [x1, y1, z1], [x1, y0, z0], mat, col);
    cuad([x0, 0, z0], [x1, 0, z0], [x1, y0, z0], [x0, y0, z0], mat, col);
    cuad([x0, 0, z1], [x1, 0, z1], [x1, y1, z1], [x0, y1, z1], mat, col);
    cuad([x0, y0, z0], [x1, y0, z0], [x1, y1, z1], [x0, y1, z1], mat, col);
  };
  cuna(3.35, W, -1.5, zR, 0.06, yR, 'concreto', 0xb9b5aa);
  const piedra = [0x8f8b83, 0xa39a88, 0x77787a, 0xb0a48e, 0x88919a];
  for (let i = 0; i < 4; i++) for (let j = 0; j < 7; j++) {
    const s = ((i * 3 + j * 5) % 4) * 0.012;
    const x0 = 3.41 + i * 0.235 + s, x1 = x0 + 0.185;
    const z0 = -1.46 + j * 0.235 + s, z1 = z0 + 0.185;
    cuad([x0 + s, rampa(z0) + 0.012, z0], [x1, rampa(z0 + s) + 0.012, z0 + s],
         [x1 - s, rampa(z1) + 0.012, z1], [x0, rampa(z1 - s) + 0.012, z1 - s],
         'liso', piedra[(i * 2 + j * 3) % 5]);
  }
  const N = 9, zP = 2.3, yP = 3.2;
  for (let k = 0; k < N; k++) {
    const z0 = zR + k * (zP - zR - 0.3) / N;
    const y0 = yR + k * (yP - yR) / N, y1 = yR + (k + 1) * (yP - yR) / N;
    caja(3.45, 4.32, 0, y1, z0, zP, 'concreto', 0xb4b0a6);
    for (let i = 0; i < 4; i++) {
      const x = 3.57 + i * 0.165 + (k % 2) * 0.03;
      pano('frente', x, x + 0.13, y0 + 0.04, y1 - 0.035, z0 - 0.008, 'liso', piedra[(i * 3 + k * 2) % 5]);
    }
  }
  // dark skirtings beside the stairs
  cuna(3.45, 3.53, zR, 2.0, yR + 0.25, yP + 0.12, 'liso', NEGRO);
  cuna(4.26, 4.34, zR, 2.0, yR + 0.25, yP + 0.12, 'liso', NEGRO);
  // centre divider capped with brick
  cuna(4.32, W, zR, 0.6, yR + 0.4, yR + 0.85, 'ladrillo', 0x74483a);

  // low sloped wall between apron and ramp, with brick coping
  cuna(3.12, 3.34, -1.42, 0.22, 0.5, 1.85, 'liso', CREMA);
  cuna(3.34, 3.41, -1.42, 0.22, 0.28, 1.4, 'liso', NEGRO);
  for (let i = 0; i < 9; i++) {
    const z0 = -1.42 + i * 0.182, z1 = z0 + 0.165;
    const h = z => 0.5 + (z + 1.42) / 1.64 * 1.35;
    cuad([3.09, h(z0) + 0.03, z0], [3.37, h(z0) + 0.03, z0], [3.37, h(z1) + 0.03, z1], [3.09, h(z1) + 0.03, z1],
         'ladrillo', i % 2 ? 0x8a5545 : 0x75483b);
  }
  caja(3.08, 3.38, 0, 0.62, -1.5, -1.36, 'ladrillo', 0x80503f);

  // ---------- Entrance door with white grille ----------
  pano('frente', 3.45, 4.32, 3.2, 5.3, 2.29, 'liso', VERDE);
  pano('der', 0.6, 2.3, 3.6, 5.3, 3.455, 'liso', VERDE);
  ventana('frente', 3.5, 4.29, 3.22, 5.2, 2.28, {vidrio: 0x5b625f, marco: BLANCO, grosor: 0.06});
  for (let i = 1; i < 6; i++) {
    const x = 3.5 + i * 0.79 / 6;
    caja(x - 0.012, x + 0.012, 3.24, 5.18, 2.19, 2.22, 'metal', BLANCO);
  }
  for (let j = 1; j < 7; j++) {
    const y = 3.22 + j * 1.98 / 7;
    caja(3.52, 4.27, y - 0.014, y + 0.014, 2.18, 2.28, 'metal', BLANCO);
  }
  caja(3.52, 4.27, 3.95, 4.1, 2.18, 2.28, 'metal', BLANCO);

  // ---------- Back ----------
  ventana('fondo', 0.5, 2.3, 6.2, 7.6, 14, {vidrio: VID, marco: BLANCO, nx: 3});
  ventana('fondo', 2.9, 3.9, 6.4, 7.6, 14, {vidrio: VID, marco: BLANCO, nx: 2});
  ventana('fondo', 0.5, 2.3, 3.8, 5.0, 14, {vidrio: VID, marco: BLANCO, nx: 3});
  ventana('fondo', 2.9, 3.9, 3.8, 5.0, 14, {vidrio: VID, marco: BLANCO, nx: 2});
  // single-storey rear annex and walled patio
  caja(0, W, 0, 2.8, 14, 18.5, 'liso', CREMA2);
  caja(0, W, 2.8, 2.92, 14, 18.58, 'concreto', 0x9b958a);
  ventana('fondo', 0.4, 2.4, 0.9, 2.3, 18.5, {vidrio: VID, marco: BLANCO, nx: 3});
  ventana('fondo', 2.9, 3.8, 0.05, 2.3, 18.5, {vidrio: VID, marco: BLANCO, ny: 2});
  caja(0, W, 0, 0.06, 18.5, 24.2, 'concreto', 0x9a968d);
  caja(0, 0.15, 0, 2.5, 18.5, 24.2, 'ladrillo', 0x9a6a52);
  caja(W - 0.15, W, 0, 2.5, 18.5, 24.2, 'ladrillo', 0x9a6a52);
  caja(0.15, W - 0.15, 0, 2.5, 24.05, 24.2, 'ladrillo', 0x9a6a52);
}
