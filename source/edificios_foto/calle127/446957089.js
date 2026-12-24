export const medidas = { ancho: 13.0, fondo: 18.2, alto: 8.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe9e8e3, BLANCO2 = 0xdedcd5, PIEDRA = 0x8d8474, PIEDRA2 = 0x9d9482;
  const HIERRO = 0x25221f, MADERA = 0x4b2f20, VIDRIO = 0x3c4448, CESPED = 0x64823a;
  const TEJAS = [0xa9694a, 0x9a5c40, 0xb67a58, 0x8f573f, 0xad7253];

  // Clay tile surface: raised ribs running from the eave to the ridge
  function teja(u0, u1, n, abajo, arriba){
    const d = (u1 - u0) / n;
    const alza = (p) => [p[0], p[1] + 0.06, p[2]];
    for (let i = 0; i < n; i++){
      const a = u0 + i * d, b = a + d, m = (a + b) / 2;
      const c = TEJAS[(i * 7 + (i % 3)) % 5];
      cuad(abajo(a), alza(abajo(m)), alza(arriba(m)), arriba(a), 'liso', c);
      cuad(alza(abajo(m)), abajo(b), arriba(b), alza(arriba(m)), 'liso', c);
    }
  }

  // ---------- VOLUMES ----------
  // Low front wing, with its right part set back
  caja(0, 9.0, 0, 3.1, 0, 3.4, 'liso', BLANCO);
  caja(8.9, 12.7, 0, 3.1, 0.6, 4.3, 'liso', BLANCO);
  // Two-storey main volume
  caja(0, 8.75, 0, 5.95, 3.3, 18.0, 'liso', BLANCO);
  for (const z of [3.3, 18.0]){
    cuad([0, 5.95, z], [8.75, 5.95, z], [2, 7.55, z], [0, 7.07, z], 'liso', BLANCO);
  }
  pano('izq', 3.3, 18.0, 5.95, 7.08, 0, 'liso', BLANCO2);
  // Two-storey garage block towards the side street
  caja(8.7, 12.7, 0, 5.0, 8.75, 13.85, 'liso', BLANCO);
  for (const z of [8.75, 13.85]){
    cuad([8.75, 5.0, z], [12.7, 5.0, z], [12.7, 5.12, z], [8.75, 6.0, z], 'liso', BLANCO);
  }

  // ---------- RAISED FRONT GARDEN ----------
  caja(0, 13, 0, 0.6, -1.4, -1.12, 'concreto', PIEDRA);
  caja(0, 13, 0, 0.55, -1.12, 0.02, 'concreto', PIEDRA);
  caja(9.0, 12.95, 0, 0.55, 0.02, 0.62, 'concreto', PIEDRA);
  techo(0, 13, -1.12, 0, 0.57, 'liso', CESPED);
  techo(9.0, 12.95, 0, 0.6, 0.57, 'liso', CESPED);
  for (let i = 1; i < 12; i++){
    const x = i * 13 / 12;
    pano('frente', x - 0.015, x + 0.015, 0, 0.6, -1.41, 'concreto', 0x6d6559);
  }

  // ---------- LOW ROOF ----------
  caja(0, 12.95, 3.05, 3.23, -0.44, 4.54, 'liso', BLANCO);
  const EY = 3.25, SUBE = 1.15;
  teja(0, 13, 54,
    (x) => [x, EY, -0.5],
    (x) => { const t = Math.min(1, (13 - x) / 2.6); return [x, EY + SUBE * t, -0.5 + 3.8 * t]; });
  teja(-0.5, 4.6, 22,
    (z) => [13, EY, z],
    (z) => { const t = z < 3.3 ? (z + 0.5) / 3.8 : (4.6 - z) / 1.3; return [13 - 2.6 * t, EY + SUBE * t, z]; });
  teja(8.75, 13, 18,
    (x) => [x, EY, 4.6],
    (x) => { const t = Math.min(1, (13 - x) / 2.6); return [x, EY + SUBE * t, 4.6 - 1.3 * t]; });

  // ---------- HIGH ROOFS ----------
  teja(3.1, 18.2, 60, (z) => [9, 6.0, z], (z) => [2, 7.6, z]);
  teja(3.1, 18.2, 60, (z) => [0, 7.1, z], (z) => [2, 7.6, z]);
  teja(8.62, 13.98, 22, (z) => [13, 5.1, z], (z) => [9, 6.0, z]);
  // Ridge
  caja(1.88, 2.12, 7.52, 7.7, 3.1, 18.2, 'liso', 0x96593f);
  // Verge boards and eaves
  for (const z of [3.12, 18.18]){
    cuad([9, 5.84, z], [2, 7.44, z], [2, 7.6, z], [9, 6.0, z], 'liso', BLANCO2);
    cuad([0, 6.94, z], [2, 7.44, z], [2, 7.6, z], [0, 7.1, z], 'liso', BLANCO2);
  }
  for (const z of [8.64, 13.96]){
    cuad([13, 4.94, z], [9, 5.84, z], [9, 6.0, z], [13, 5.1, z], 'liso', BLANCO2);
  }
  caja(8.7, 8.98, 5.84, 5.99, 3.12, 8.64, 'liso', BLANCO2);
  caja(8.7, 8.98, 5.84, 5.99, 13.96, 18.18, 'liso', BLANCO2);
  caja(12.65, 12.98, 4.93, 5.09, 8.64, 13.96, 'liso', BLANCO2);

  // ---------- CHIMNEYS ----------
  function chimenea(x, z, y0, y1){
    caja(x - 0.32, x + 0.32, y0, y1, z - 0.28, z + 0.28, 'liso', BLANCO);
    caja(x - 0.4, x + 0.4, y1, y1 + 0.08, z - 0.36, z + 0.36, 'liso', BLANCO2);
    for (const dx of [-0.24, 0.24]) for (const dz of [-0.2, 0.2]){
      caja(x + dx - 0.07, x + dx + 0.07, y1 + 0.08, y1 + 0.3, z + dz - 0.07, z + dz + 0.07, 'liso', BLANCO);
    }
    const t = y1 + 0.3, c = y1 + 0.52;
    caja(x - 0.4, x + 0.4, t - 0.03, t, z - 0.36, z + 0.36, 'liso', TEJAS[1]);
    cuad([x - 0.4, t, z - 0.36], [x + 0.4, t, z - 0.36], [x + 0.4, c, z], [x - 0.4, c, z], 'liso', TEJAS[0]);
    cuad([x - 0.4, t, z + 0.36], [x + 0.4, t, z + 0.36], [x + 0.4, c, z], [x - 0.4, c, z], 'liso', TEJAS[0]);
    cuad([x - 0.4, t, z - 0.36], [x - 0.4, t, z + 0.36], [x - 0.4, c, z], [x - 0.4, c, z - 0.01], 'liso', BLANCO);
    cuad([x + 0.4, t, z - 0.36], [x + 0.4, t, z + 0.36], [x + 0.4, c, z], [x + 0.4, c, z - 0.01], 'liso', BLANCO);
  }
  chimenea(4.6, 5.2, 6.7, 7.95);
  chimenea(11.0, 10.2, 5.3, 6.5);

  // ---------- MAIN FACADE ----------
  // Projecting wrought-iron grille
  function reja(a0, a1, y0, y1, p){
    const f = p - 0.17;
    for (const y of [y0, y0 + (y1 - y0) * 0.33, y0 + (y1 - y0) * 0.67, y1]){
      caja(a0, a1, y - 0.015, y + 0.015, f, f + 0.03, 'metal', HIERRO);
      caja(a0, a0 + 0.03, y - 0.015, y + 0.015, f, p + 0.01, 'metal', HIERRO);
      caja(a1 - 0.03, a1, y - 0.015, y + 0.015, f, p + 0.01, 'metal', HIERRO);
    }
    const n = Math.round((a1 - a0) / 0.17);
    for (let i = 0; i <= n; i++){
      const x = a0 + 0.012 + (a1 - a0 - 0.024) * i / n;
      caja(x - 0.012, x + 0.012, y0 - 0.06, y1 + 0.06, f, f + 0.025, 'metal', HIERRO);
    }
  }
  // Row of tile ends above each opening
  function alero(a0, a1, p){
    caja(a0, a1, 2.93, 2.99, p - 0.24, p, 'liso', BLANCO);
    const n = Math.round((a1 - a0) / 0.2), d = (a1 - a0) / n;
    for (let i = 0; i < n; i++){
      const x = a0 + i * d;
      caja(x + 0.03, x + d - 0.03, 2.86, 2.94, p - 0.28, p, 'liso', TEJAS[i % 5]);
    }
  }
  ventana('frente', 2.55, 5.0, 1.3, 2.74, 0, {vidrio: 0x59636a, marco: MADERA, nx: 4, ny: 1});
  reja(2.48, 5.07, 1.24, 2.76, 0);
  alero(2.45, 5.1, 0);
  ventana('frente', 6.1, 7.65, 1.22, 2.74, 0, {vidrio: 0x5a3b28, marco: MADERA, nx: 3, ny: 2});
  reja(6.0, 7.75, 1.16, 2.76, 0);
  alero(5.95, 7.8, 0);
  ventana('frente', 9.3, 10.85, 1.1, 2.74, 0.6, {vidrio: 0x3f2b20, marco: MADERA, nx: 3, ny: 2});
  reja(9.23, 10.92, 1.06, 2.76, 0.6);
  alero(9.15, 11.0, 0.6);
  // Shallow pilasters
  caja(0, 0.38, 0.5, 3.08, -0.12, 0.02, 'liso', BLANCO);
  caja(5.35, 5.65, 0.5, 3.08, -0.06, 0.02, 'liso', BLANCO);
  caja(8.7, 9.0, 0.5, 3.08, -0.06, 0.02, 'liso', BLANCO);
  // Wall lantern
  caja(1.42, 1.48, 2.4, 2.46, -0.2, 0.01, 'metal', HIERRO);
  caja(1.36, 1.54, 2.1, 2.41, -0.27, -0.09, 'metal', HIERRO);
  // Plaques next to the right corner
  caja(12.0, 12.45, 2.3, 2.65, 0.56, 0.61, 'liso', 0xb9a27c);
  caja(12.69, 12.74, 2.4, 2.65, 0.85, 1.25, 'liso', 0xb9a27c);
  caja(12.69, 12.74, 2.05, 2.3, 0.85, 1.25, 'liso', 0x77736a);
  // Dark wreath
  caja(11.35, 11.65, 2.05, 2.55, 0.54, 0.61, 'liso', 0x35402b);
  caja(11.25, 11.75, 2.17, 2.43, 0.55, 0.61, 'liso', 0x35402b);

  // Upper window looking over the low roof
  ventana('frente', 6.7, 7.95, 4.6, 5.55, 3.3, {vidrio: VIDRIO, marco: MADERA, nx: 3, ny: 1});

  // ---------- RIGHT SIDE: patio and garage block ----------
  caja(8.74, 8.8, 0, 2.25, 5.3, 6.3, 'liso', MADERA);
  ventana('der', 6.8, 8.1, 1.0, 2.25, 8.75, {vidrio: VIDRIO, marco: MADERA, nx: 2});
  ventana('der', 5.7, 7.3, 3.6, 4.8, 8.75, {vidrio: VIDRIO, marco: MADERA, nx: 3});
  // Stone plinth
  caja(8.75, 12.76, 0, 1.15, 8.66, 8.76, 'concreto', PIEDRA2);
  caja(12.69, 12.77, 0, 1.15, 8.66, 9.3, 'concreto', PIEDRA2);
  // Lantern on the garage block
  caja(10.3, 10.48, 2.6, 2.95, 8.62, 8.76, 'metal', HIERRO);
  // Wooden garage door
  caja(12.69, 12.75, 0, 2.35, 9.6, 13.2, 'liso', 0x3b241b);
  for (let i = 0; i < 18; i++){
    const z = 9.63 + i * 0.198;
    caja(12.74, 12.79, 0.04, 1.85, z, z + 0.16, 'liso', 0x55342a);
  }
  rejilla(9.6, 13.2, 1.9, 2.3, 6, 1, (a0, a1, y0, y1) => {
    pano('der', a0, a1, y0, y1, 12.78, 'vidrio', 0x2c2d2e);
    caja(12.74, 12.79, 1.86, 2.34, a0 - 0.02, a0 + 0.02, 'liso', 0x55342a);
  }, {margenX: 0.06, margenY: 0.04});
  caja(12.69, 12.82, 2.35, 2.45, 9.5, 13.3, 'liso', BLANCO2);
  // Upper window with bars
  ventana('der', 10.2, 12.6, 3.3, 4.6, 12.7, {vidrio: VIDRIO, marco: MADERA, nx: 4, ny: 1});
  for (let i = 0; i <= 14; i++){
    const z = 10.2 + i * 2.4 / 14;
    caja(12.82, 12.845, 3.24, 4.66, z - 0.012, z + 0.012, 'metal', HIERRO);
  }
  for (const y of [3.27, 3.95, 4.63]){
    caja(12.69, 12.84, y - 0.015, y + 0.015, 10.18, 12.62, 'metal', HIERRO);
  }
  // Rear stretch of the main volume
  ventana('der', 15.0, 16.8, 3.6, 4.8, 8.75, {vidrio: VIDRIO, marco: MADERA, nx: 3});
  ventana('der', 15.0, 16.8, 1.0, 2.3, 8.75, {vidrio: VIDRIO, marco: MADERA, nx: 3});

  // ---------- BACK ----------
  for (const y of [1.0, 3.7]){
    ventana('fondo', 1.2, 3.0, y, y + 1.25, 18.0, {vidrio: VIDRIO, marco: MADERA, nx: 3});
    ventana('fondo', 5.6, 7.4, y, y + 1.25, 18.0, {vidrio: VIDRIO, marco: MADERA, nx: 3});
  }
  caja(3.8, 4.8, 0, 2.2, 17.99, 18.06, 'liso', MADERA);
  ventana('fondo', 10.2, 11.6, 3.4, 4.5, 13.85, {vidrio: VIDRIO, marco: MADERA, nx: 2});
}
