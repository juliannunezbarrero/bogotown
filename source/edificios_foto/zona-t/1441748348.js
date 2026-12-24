export const medidas = { ancho: 10, fondo: 31.5, alto: 9.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10, D = 31.5;
  const BLANCO = 0xdcdad4, SUCIO = 0xc4c1b9, AZUL = 0x2148a0, AZULOSC = 0x1c2f63;
  const PORTON = 0xe6e4df, AMAR = 0xe0aa32, GRIS = 0x8d8b86, NEGRO = 0x24262a;
  const VID = 0x46525c, MARCO = 0xb9bbb9;

  // ---------- Main volumes ----------
  caja(0, 5.9, 0, 2.95, 0, D, 'liso', BLANCO);
  caja(9.55, W, 0, 2.95, 0, D, 'liso', BLANCO);
  caja(5.9, 9.55, 0, 2.95, 6, D, 'liso', NEGRO);
  caja(0, W, 2.95, 6.1, 0, D, 'liso', BLANCO);
  techo(0, W, 0, D, 6.11, 'concreto', 0x99968e);

  // Garage recess: dark lining, floor and warning boards
  pano('der', 0.3, 6, 0, 2.9, 5.92, 'liso', 0x4a4b4d);
  pano('izq', 0.3, 6, 0, 2.9, 9.53, 'liso', 0x4a4b4d);
  caja(5.9, 9.55, 0, 0.03, 0, 6, 'concreto', 0x6c6a66);
  caja(6.1, 7.7, 0.9, 1.2, 5.9, 6, 'liso', 0xb8432f);
  caja(6.5, 6.8, 0.9, 1.2, 5.87, 5.92, 'liso', 0xe8e4dc);
  caja(7.2, 7.5, 0.9, 1.2, 5.87, 5.92, 'liso', 0xe8e4dc);
  caja(8.1, 9.2, 1.1, 2.0, 5.92, 6, 'liso', AZUL);

  // ---------- Ground floor: corrugated white gate ----------
  caja(0, 5.9, 0, 0.12, -0.05, 0, 'concreto', GRIS);
  caja(0.5, 5.75, 0.12, 2.65, -0.04, 0, 'metal', PORTON);
  for (let i = 0; i <= 35; i++) {
    const x = 0.52 + i * 0.147;
    caja(x, x + 0.055, 0.14, 2.62, -0.075, -0.04, 'metal', 0xf0eeea);
  }
  caja(0.42, 5.83, 2.62, 2.72, -0.1, 0, 'metal', 0xcfcdc8);
  caja(0.42, 0.5, 0.05, 2.65, -0.1, 0, 'metal', 0xcfcdc8);
  caja(5.75, 5.83, 0.05, 2.65, -0.1, 0, 'metal', 0xcfcdc8);
  caja(3.1, 3.13, 0.12, 2.62, -0.085, 0, 'metal', 0x8f8f8c);
  caja(3.55, 3.85, 1.2, 1.5, -0.1, 0, 'metal', 0xd2d0ca);
  caja(5.83, 5.98, 0, 2.95, -0.06, 0.3, 'liso', BLANCO);
  caja(9.5, W, 0, 2.95, -0.06, 0, 'liso', BLANCO);
  // small yellow notice and utility meter
  caja(0.13, 0.36, 2.2, 2.42, -0.04, 0, 'liso', 0xe2bd2c);
  caja(0.12, 0.36, 1.2, 1.6, -0.09, 0, 'metal', 0xa3a5a4);

  // ---------- Sign band ----------
  caja(0, W, 2.9, 3.02, -0.1, 0, 'liso', SUCIO);
  caja(1.25, 9.3, 3.05, 4.0, -0.16, 0, 'liso', 0xe9ebee);
  // multicoloured logo on the left
  caja(1.3, 1.65, 3.52, 3.97, -0.19, -0.16, 'liso', 0x4a8fc0);
  caja(1.65, 2.15, 3.52, 3.97, -0.19, -0.16, 'liso', 0xe07a30);
  caja(1.3, 1.75, 3.08, 3.52, -0.19, -0.16, 'liso', 0x55a05a);
  caja(1.75, 2.15, 3.08, 3.52, -0.19, -0.16, 'liso', 0x3b7fc4);
  caja(2.15, 2.75, 3.08, 3.97, -0.19, -0.16, 'liso', 0xc9403c);
  caja(2.35, 2.55, 3.45, 3.97, -0.2, -0.18, 'liso', 0xe9ebee);
  aviso('frente', 3.0, 9.2, 3.4, 3.95, -0.18, 'PARQUEADERO CLIENTES', {fondo: 0xe9ebee, tinta: 0x24479f});
  aviso('frente', 3.0, 9.25, 3.09, 3.36, -0.18, 'www.ortopedicosfuturo.com', {fondo: 0x2450b0, tinta: 0xffffff});
  // dark blue projecting sign at the right end
  caja(9.55, 9.65, 3.35, 3.95, -0.8, 0, 'liso', AZULOSC);
  aviso('izq', -0.78, -0.05, 3.4, 3.9, 9.54, 'P', {fondo: AZULOSC, tinta: 0xffffff});

  // ---------- Second floor: barred windows between piers ----------
  caja(0, W, 4.0, 4.14, -0.14, 0, 'liso', SUCIO);
  const vent = [[0.3, 2.15, 2], [2.55, 4.4, 2], [4.75, 6.6, 2], [7.0, 9.65, 3]];
  for (const [a, b, n] of vent) {
    ventana('frente', a, b, 4.18, 5.5, 0, {vidrio: VID, marco: MARCO, nx: n, ny: 1});
    const k = Math.round((b - a) / 0.17);
    for (let i = 1; i < k; i++) {
      const x = a + (b - a) * i / k;
      caja(x - 0.011, x + 0.011, 4.18, 5.5, -0.085, -0.055, 'metal', 0xd6d5cf);
    }
    for (const y of [4.5, 5.18]) caja(a, b, y, y + 0.025, -0.09, -0.055, 'metal', 0xd6d5cf);
  }
  for (const [a, b] of [[0, 0.2], [2.25, 2.45], [4.48, 4.67], [6.7, 6.9], [9.78, W]])
    caja(a, b, 4.14, 5.65, -0.16, 0, 'liso', SUCIO);
  caja(6.74, 6.86, 4.6, 4.78, -0.28, -0.16, 'metal', 0x9a7d5a);

  // ---------- Projecting eave and blue fascia ----------
  caja(0, W, 5.65, 5.95, -0.95, 0, 'liso', 0xd3d0c8);
  caja(0, W, 5.95, 6.6, -1.05, -0.85, 'liso', AZUL);
  caja(0, W, 5.95, 6.11, -0.85, 0, 'concreto', 0x99968e);
  caja(0, W, 6.6, 6.67, -1.1, -0.8, 'concreto', 0x77777a);
  // side and rear parapets
  caja(0, 0.15, 6.1, 6.6, -0.85, D, 'liso', AZUL);
  caja(W - 0.15, W, 6.1, 6.6, -0.85, D, 'liso', AZUL);
  caja(0.15, W - 0.15, 6.1, 6.6, D - 0.15, D, 'liso', BLANCO);

  // Blue terrace railing with diagonal braces
  const paso = 9.8 / 6;
  for (let i = 0; i <= 6; i++) {
    const x = 0.1 + i * paso;
    caja(x - 0.035, x + 0.035, 6.65, 7.65, -0.985, -0.915, 'metal', 0x29488c);
    if (i < 6 && i % 2 === 0)
      cuad([x, 6.7, -0.95], [x + paso, 7.58, -0.95], [x + paso, 7.63, -0.95], [x, 6.75, -0.95], 'metal', 0x29488c);
  }
  for (const y of [6.95, 7.27, 7.6])
    caja(0.07, 9.93, y, y + 0.05, -0.975, -0.925, 'metal', 0x29488c);
  baranda('izq', -0.8, 12, 6.6, 0.08, {alto: 1.0, color: 0x29488c, cada: 0.8});
  baranda('der', -0.8, 12, 6.6, W - 0.08, {alto: 1.0, color: 0x29488c, cada: 0.8});

  // ---------- Yellow steel structure on the terrace ----------
  const filas = [1.4, 5.2, 9.0];
  for (const z of filas) {
    for (const x of [3.2, 7.6]) {
      caja(x - 0.11, x + 0.11, 6.1, 9.1, z - 0.11, z + 0.11, 'metal', AMAR);
      caja(x - 0.22, x + 0.22, 6.1, 6.18, z - 0.22, z + 0.22, 'metal', AMAR);
      // knee braces
      for (const s of [-1, 1])
        cuad([x, 8.1, z], [x + s * 1.0, 9.1, z], [x + s * 1.0, 9.22, z], [x, 8.24, z], 'metal', AMAR);
    }
    caja(0.3, 9.7, 9.05, 9.17, z - 0.07, z + 0.07, 'metal', AMAR);
    caja(0.3, 9.7, 9.63, 9.75, z - 0.07, z + 0.07, 'metal', AMAR);
    const n = 10, d = 9.4 / n;
    for (let i = 0; i <= n; i++) {
      const x = 0.3 + i * d;
      const xa = Math.min(Math.max(x - 0.03, 0.3), 9.64);
      caja(xa, xa + 0.06, 9.15, 9.65, z - 0.035, z + 0.035, 'metal', AMAR);
      if (i < n) {
        const u = i % 2 === 0;
        const ya = u ? 9.12 : 9.62, yb = u ? 9.62 : 9.12;
        cuad([x, ya, z], [x + d, yb, z], [x + d, yb + 0.07, z], [x, ya + 0.07, z], 'metal', AMAR);
      }
    }
  }
  for (const x of [0.35, 3.2, 5.4, 7.6, 9.6])
    caja(x - 0.05, x + 0.05, 9.66, 9.8, 0.6, 9.8, 'metal', AMAR);
  for (const x of [3.2, 7.6])
    caja(x - 0.05, x + 0.05, 9.05, 9.16, 1.4, 9.0, 'metal', AMAR);
  for (let i = 0; i < 2; i++) {
    const z0 = filas[i], z1 = filas[i + 1];
    for (const [a, b] of [[0.35, 3.2], [3.2, 7.6], [7.6, 9.6]])
      cuad([a, 9.7, z0], [a + 0.1, 9.7, z0], [b, 9.7, z1], [b - 0.1, 9.7, z1], 'metal', AMAR);
  }

  // ---------- Rear roof: stair volume and low skylights ----------
  caja(0.6, 3.8, 6.1, 8.4, 14, 18, 'liso', BLANCO);
  caja(0.5, 3.9, 8.4, 8.55, 13.9, 18.1, 'concreto', GRIS);
  caja(1.6, 2.5, 6.12, 8.15, 13.94, 14, 'metal', 0x5b6068);
  ventana('der', 15, 16.8, 7.1, 8.0, 3.8, {vidrio: VID, marco: MARCO, nx: 2});
  for (const z of [20, 24]) {
    caja(5.4, 8.6, 6.1, 6.4, z, z + 2.4, 'liso', SUCIO);
    techo(5.5, 8.5, z + 0.1, z + 2.3, 6.42, 'vidrio', 0x687984);
  }

  // ---------- Back facade ----------
  rejilla(0.6, 9.4, 3.9, 5.4, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D, {vidrio: VID, marco: MARCO, nx: 2});
  }, {margenX: 0.3, margenY: 0.05});
  pano('fondo', 0, W, 2.9, 3.05, D, 'concreto', GRIS);
  pano('fondo', 4.4, 5.4, 0, 2.2, D, 'metal', 0x6a6f74);
  ventana('fondo', 1.2, 3.2, 1.1, 2.3, D, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 6.8, 8.8, 1.1, 2.3, D, {vidrio: VID, marco: MARCO, nx: 2});
}
