export const medidas = { ancho: 13.8, fondo: 16.2, alto: 8.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xf0f1f2, W2 = 0xe2e4e6, CAP = 0xc9ccd0, DARK = 0x24282c, GL = 0x39444d;
  const STONE = 0xa8987a, ROOF = 0x9a9c9c, FR = 0xe9eaea;

  // Parapet ring with a thin coping
  function pretil(x0, x1, z0, z1, y0, y1){
    const t = 0.16;
    const r = [[x0, x1, z0, z0 + t], [x0, x1, z1 - t, z1], [x0, x0 + t, z0 + t, z1 - t], [x1 - t, x1, z0 + t, z1 - t]];
    for (const [a, b, c, d] of r){
      caja(a, b, y0, y1 - 0.06, c, d, 'liso', W);
      caja(a, b, y1 - 0.06, y1, c, d, 'liso', CAP);
    }
  }
  // Front-facing barred window
  function rejas(a0, a1, y0, y1, p, n){
    for (let i = 1; i < n; i++){
      const x = a0 + (a1 - a0) * i / n;
      caja(x - 0.012, x + 0.012, y0, y1, p - 0.05, p + 0.01, 'metal', DARK);
    }
    for (let j = 1; j < 3; j++){
      const y = y0 + (y1 - y0) * j / 3;
      caja(a0, a1, y - 0.012, y + 0.012, p - 0.045, p + 0.01, 'metal', DARK);
    }
  }

  // ---------- MASSING ----------
  // Recessed central body
  caja(5.2, 8.9, 0, 6.3, 1.5, 15.5, 'liso', W);
  caja(5.7, 8.9, 6.3, 6.85, 1.5, 15.5, 'liso', W);
  // Right volume, reaching the main facade plane
  caja(8.9, 13.7, 0, 6.85, 0.1, 15.5, 'liso', W);
  // Low left wing, set back
  caja(0.3, 5.2, 0, 5.7, 5.5, 13, 'liso', W);

  // Roofs and parapets
  techo(5.75, 8.95, 1.6, 15.4, 6.87, 'concreto', ROOF);
  techo(8.95, 13.6, 0.2, 15.4, 6.87, 'concreto', ROOF);
  techo(0.4, 5.1, 5.6, 12.9, 5.72, 'concreto', ROOF);
  caja(5.7, 8.9, 6.85, 7.19, 1.5, 1.66, 'liso', W);
  caja(5.7, 8.9, 7.19, 7.25, 1.5, 1.66, 'liso', CAP);
  caja(5.7, 5.86, 6.85, 7.19, 1.66, 15.34, 'liso', W);
  caja(5.7, 5.86, 7.19, 7.25, 1.66, 15.34, 'liso', CAP);
  caja(5.7, 8.9, 6.85, 7.19, 15.34, 15.5, 'liso', W);
  caja(5.7, 8.9, 7.19, 7.25, 15.34, 15.5, 'liso', CAP);
  pretil(8.9, 13.7, 0.1, 15.5, 6.85, 7.25);
  pretil(0.3, 5.2, 5.5, 13, 5.7, 6.0);

  // Chimney / pier at the right end
  caja(12.95, 13.65, 6.85, 7.85, 0.5, 1.3, 'liso', W);
  caja(12.88, 13.7, 7.85, 8.0, 0.43, 1.37, 'liso', W2);
  caja(13.3, 13.7, 3.3, 7.25, 0.02, 0.12, 'liso', W);

  // ---------- PROJECTING LOGGIA AND PERGOLA ----------
  caja(5.0, 8.9, 3.2, 3.4, 0.3, 1.5, 'liso', W2);        // floor slab
  caja(5.0, 8.9, 3.4, 4.45, 0.3, 0.48, 'liso', W);       // solid front balustrade
  caja(5.0, 5.18, 3.4, 4.45, 0.48, 1.5, 'liso', W);      // side balustrade
  caja(4.94, 8.9, 4.45, 4.52, 0.24, 0.54, 'liso', CAP);
  caja(4.94, 5.2, 4.45, 4.52, 0.54, 5.5, 'liso', CAP);
  caja(5.0, 5.2, 3.2, 4.45, 1.5, 5.5, 'liso', W);        // side band
  caja(5.0, 8.9, 6.08, 6.36, 0.3, 0.5, 'liso', W);       // front fascia
  caja(5.0, 5.2, 6.08, 6.36, 0.5, 5.5, 'liso', W);       // side fascia
  caja(4.94, 8.9, 6.36, 6.42, 0.24, 0.52, 'liso', CAP);
  caja(4.94, 5.22, 6.36, 6.42, 0.52, 5.5, 'liso', CAP);
  for (let i = 0; i < 6; i++){
    const x = 5.65 + i * 0.56;
    caja(x, x + 0.12, 6.12, 6.32, 0.5, 1.5, 'liso', W);
  }

  // Loggia windows: tarp-covered one and two narrow barred ones
  ventana('frente', 5.5, 6.25, 4.5, 5.5, 1.5, {vidrio: 0x7d8589, marco: DARK, grosor: 0.05});
  cuad([5.55, 4.55, 1.42], [6.2, 4.55, 1.42], [6.2, 5.15, 1.42], [5.55, 5.42, 1.42], 'liso', 0x8f979a);
  for (const x of [6.65, 7.32]){
    ventana('frente', x, x + 0.52, 4.72, 5.86, 1.5, {vidrio: GL, marco: DARK, grosor: 0.05});
    rejas(x, x + 0.52, 4.72, 5.86, 1.5, 4);
  }
  // Wide window on the left side
  ventana('izq', 2.0, 4.7, 4.55, 5.95, 5.2, {vidrio: 0x56626a, marco: DARK, grosor: 0.05, nx: 6, ny: 2});

  // ---------- RECESSED GROUND FLOOR, CENTRE ----------
  // Entrance: white lattice door with glass
  caja(6.32, 7.38, 0, 0.12, 1.2, 1.5, 'concreto', 0xb9b7b0);
  ventana('frente', 6.4, 7.3, 0.12, 2.75, 1.5, {vidrio: 0x9aa5aa, marco: FR, grosor: 0.09, nx: 2, ny: 5});
  // Horizontal slot openings
  for (const [a, b] of [[5.4, 6.05], [7.65, 8.4]]){
    for (let j = 0; j < 3; j++){
      const y = 1.35 + j * 0.45;
      ventana('frente', a, b, y, y + 0.27, 1.5, {vidrio: 0x20262b, marco: W2, grosor: 0.04, saliente: 0.04});
    }
  }

  // ---------- RIGHT VOLUME ----------
  // Ground floor clad in stone
  caja(8.86, 13.7, 0, 3.2, 0.04, 0.12, 'concreto', STONE);
  pano('izq', 0.04, 1.5, 0, 3.2, 8.85, 'concreto', STONE);
  const tonos = [0x94845f, 0xb7a684, 0x9d9078, 0xb09a6c, 0x887c66];
  for (let j = 0; j < 7; j++){
    for (let i = 0; i < 9; i++){
      const y0 = 0.06 + j * 0.45, sh = (j % 2) * 0.22;
      const x0 = 8.92 + i * 0.52 + sh, x1 = Math.min(13.66, x0 + 0.47);
      if (x1 - x0 < 0.1) continue;
      if (y0 + 0.4 > 0.92 && y0 < 2.9 && x1 > 9.78 && x0 < 13.45) continue;
      const k = (i * 3 + j * 7 + i * j) % 5, d = (i + j) % 3 * 0.04;
      cuad([x0, y0 + d, 0.03], [x1, y0, 0.03], [x1 - d, y0 + 0.4, 0.03], [x0 + d, y0 + 0.38, 0.03], 'concreto', tonos[k]);
    }
  }
  // White frame with five barred windows
  caja(9.78, 13.45, 0.92, 1.02, -0.06, 0.06, 'liso', FR);
  caja(9.78, 13.45, 2.82, 2.92, -0.02, 0.06, 'liso', FR);
  rejilla(9.8, 13.43, 1.02, 2.82, 5, 1, (a0, a1, y0, y1, i) => {
    ventana('frente', a0, a1, y0, y1, 0.04, {vidrio: i > 2 ? 0x4c4038 : GL, marco: FR, grosor: 0.08, ny: 2});
    rejas(a0 + 0.08, a1 - 0.08, y0 + 0.08, y1 - 0.08, 0.0, 6);
  }, {margenX: 0.03, margenY: 0});
  aviso('frente', 9.08, 9.66, 1.75, 2.45, 0.0, 'VENDE', {fondo: 0xe8ebef, tinta: 0xc8323a});

  // Upper floor: overhang line, ribbon window and row of small beams
  caja(8.86, 13.7, 3.2, 3.32, -0.04, 0.12, 'liso', W2);
  caja(9.5, 12.8, 4.36, 4.45, -0.04, 0.12, 'liso', W2);
  rejilla(9.55, 12.75, 4.45, 6.0, 5, 1, (a0, a1, y0, y1, i) => {
    ventana('frente', a0, a1, y0, y1, 0.1, {vidrio: i % 2 ? 0x4d5054 : 0x5d6a72, marco: FR, grosor: 0.06, ny: 2});
    rejas(a0 + 0.06, a1 - 0.06, y0 + 0.06, y1 - 0.06, 0.07, 4);
  }, {margenX: 0.02, margenY: 0});
  for (let i = 0; i < 10; i++){
    const x = 9.5 + i * 0.355;
    caja(x, x + 0.1, 6.2, 6.36, -0.2, 0.12, 'liso', W);
  }

  // ---------- LEFT WING ----------
  for (const [a, b] of [[2.05, 2.95], [3.2, 4.1]]){
    ventana('frente', a, b, 3.95, 4.9, 5.5, {vidrio: 0x7a4d3b, marco: FR, grosor: 0.06, nx: 3, ny: 2});
    caja(a - 0.05, b + 0.05, 3.87, 3.95, 5.4, 5.5, 'liso', W2);
  }
  // Garage door
  caja(1.1, 4.7, 2.42, 2.54, 5.38, 5.5, 'liso', CAP);
  caja(1.15, 4.65, 0, 2.42, 5.44, 5.5, 'metal', 0xe4e6e7);
  for (let j = 1; j < 5; j++){
    caja(1.15, 4.65, j * 0.48, j * 0.48 + 0.03, 5.42, 5.45, 'metal', 0xb9bdc0);
  }
  caja(2.88, 2.92, 0, 2.42, 5.42, 5.45, 'metal', 0xb9bdc0);

  // ---------- BACK (inferred) AND LEFT REAR ----------
  for (const y of [1.0, 4.4]){
    for (const x of [6.0, 8.6, 11.2]){
      ventana('fondo', x, x + 1.5, y, y + 1.3, 15.5, {vidrio: GL, marco: FR, nx: 2});
    }
  }
  ventana('fondo', 1.8, 3.4, 3.9, 4.9, 13, {vidrio: GL, marco: FR, nx: 2});
  caja(2.1, 3.0, 0, 2.15, 13, 13.06, 'metal', 0x6d7275);
  ventana('izq', 13.6, 14.8, 4.4, 5.6, 5.2, {vidrio: GL, marco: FR, nx: 2});
}
