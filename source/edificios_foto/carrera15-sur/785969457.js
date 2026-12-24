export const medidas = { ancho: 12, fondo: 16.5, alto: 10 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x86503f, LAD2 = 0x6e4034, LAD3 = 0x98604c;
  const BLANCO = 0xc9c9c8, GRIS = 0x77736c, NEGRO = 0x1b1b1d;
  const F = 0.12;    // plane of the recessed infill
  const B = 16.38;   // back wall plane

  // ---------- Massing ----------
  caja(0, 12, 0, 9.4, F, B, 'ladrillo', LAD);
  techo(0.25, 11.75, 0.37, B - 0.25, 9.42, 'concreto', 0x6d6a65);
  // parapets
  caja(0, 12, 9.4, 9.88, 0, 0.3, 'ladrillo', LAD);
  caja(0, 12, 9.4, 9.88, B - 0.25, B, 'ladrillo', LAD);
  caja(0, 0.25, 9.4, 9.88, 0.3, B - 0.25, 'ladrillo', LAD);
  caja(11.75, 12, 9.4, 9.88, 0.3, B - 0.25, 'ladrillo', LAD);
  // copings
  caja(0, 12, 9.88, 10, -0.08, 0.34, 'ladrillo', LAD2);
  caja(0, 12, 9.88, 10, B - 0.28, B + 0.04, 'concreto', 0x6b625b);
  caja(0, 0.29, 9.88, 10, 0.34, B - 0.28, 'concreto', 0x6b625b);
  caja(11.71, 12, 9.88, 10, 0.34, B - 0.28, 'concreto', 0x6b625b);

  // ---------- Main facade: brick frame ----------
  caja(0, 0.85, 0, 6.8, 0, F, 'ladrillo', LAD3);
  caja(5.95, 6.4, 2.7, 6.8, 0, F, 'ladrillo', LAD);
  caja(11.45, 12, 0, 6.8, 0, F, 'ladrillo', LAD3);
  caja(0, 12, 6.8, 7.75, 0, F, 'ladrillo', LAD);
  caja(0, 12, 9.15, 9.4, 0, F, 'ladrillo', LAD);
  caja(0, 12, 6.8, 6.98, -0.05, 0, 'ladrillo', LAD2);
  caja(0, 12, 9.42, 9.54, -0.04, 0, 'ladrillo', LAD2);

  // ---------- Upper storey: four blanked windows ----------
  const vent = [[0.9, 3.1], [3.7, 5.9], [6.45, 8.65], [9.25, 11.45]];
  let prev = 0;
  for (const [a, b] of vent) {
    caja(prev, a, 7.75, 9.15, 0, F, 'ladrillo', LAD);
    ventana('frente', a, b, 7.75, 9.15, F - 0.01, {vidrio: 0xd6d5d4, marco: 0xb5b0aa, grosor: 0.06, saliente: 0.05});
    caja(a - 0.05, b + 0.05, 7.67, 7.75, -0.04, 0, 'ladrillo', LAD2);
    prev = b;
  }
  caja(prev, 12, 7.75, 9.15, 0, F, 'ladrillo', LAD);

  // ---------- Two large white panels ----------
  const paneles = [[0.85, 5.95], [6.4, 11.45]];
  for (const [a, b] of paneles) {
    caja(a, b, 2.7, 6.8, 0.05, F, 'liso', BLANCO);
    pano('frente', a, b, 6.62, 6.8, 0.04, 'liso', 0xa9a8a5);
    pano('frente', a, b, 2.7, 2.86, 0.04, 'liso', 0xa3a19d);
  }
  // paler repainted patches on the right panel
  pano('frente', 6.7, 8.1, 5.75, 6.4, 0.04, 'liso', 0xd3d2cf);
  pano('frente', 9.5, 11.2, 3.4, 4.6, 0.04, 'liso', 0xd2d0cc);
  pano('frente', 9.9, 11.2, 5.0, 6.1, 0.04, 'liso', 0xd1d0cd);

  // ---------- Painted lettering ----------
  function trazo(pts, w, z, color) {
    for (let i = 0; i < pts.length - 1; i++) {
      let [xa, ya] = pts[i], [xb, yb] = pts[i + 1];
      const dx = xb - xa, dy = yb - ya, L = Math.sqrt(dx * dx + dy * dy);
      const ux = dx / L, uy = dy / L, h = w / 2, e = w * 0.3;
      xa -= ux * e; ya -= uy * e; xb += ux * e; yb += uy * e;
      cuad([xa - uy * h, ya + ux * h, z], [xb - uy * h, yb + ux * h, z],
           [xb + uy * h, yb - ux * h, z], [xa + uy * h, ya - ux * h, z], 'liso', color);
    }
  }
  const P = (pts) => pts.map(([px, py]) => [(px - 180) / 41.7, 6.8 - (py - 460) / 46.3]);
  const letras = [
    [[287, 528], [264, 545], [262, 600], [276, 636]],
    [[292, 535], [290, 595], [305, 636], [324, 600], [321, 530], [292, 535]],
    [[358, 482], [352, 560], [343, 632], [366, 605], [374, 520]],
    [[395, 482], [389, 560], [378, 634], [402, 605], [412, 515]],
    [[414, 512], [414, 636]],
    [[416, 520], [440, 542], [420, 582], [454, 636]],
    [[521, 538], [496, 528], [483, 552], [505, 582], [525, 612], [505, 638], [484, 618], [505, 582], [526, 556], [521, 538]],
    [[546, 516], [543, 580], [592, 586]],
    [[586, 512], [580, 642]]
  ];
  for (const l of letras) trazo(P(l), 0.3, -0.012, NEGRO);
  // drips and dry-brush streaks
  const gotas = [[268, 634, 648], [300, 634, 649], [312, 632, 646], [348, 630, 648], [382, 632, 649], [394, 610, 640],
    [500, 636, 648], [512, 636, 649], [552, 582, 625], [566, 584, 640], [576, 640, 649],
    [354, 466, 486], [361, 470, 486], [392, 464, 486], [399, 470, 488], [320, 508, 532], [548, 500, 518], [584, 498, 514]];
  for (const [px, a, b] of gotas) trazo(P([[px, a], [px, b]]), 0.06, -0.012, 0x3a3a3c);

  // "MH" tag on the left pier
  const tags = [
    [[0.14, 5.6], [0.18, 6.2], [0.4, 5.85], [0.62, 6.2], [0.68, 5.6]],
    [[0.18, 5.45], [0.2, 4.85]],
    [[0.62, 5.45], [0.66, 4.85]],
    [[0.2, 5.15], [0.64, 5.15]]
  ];
  for (const t of tags) {
    trazo(t, 0.17, -0.01, NEGRO);
    trazo(t, 0.08, -0.018, 0xc4c1bb);
  }

  // ---------- Weathered band above the ground floor ----------
  caja(0.85, 11.45, 1.65, 2.7, 0.02, F, 'concreto', GRIS);
  caja(0.85, 11.45, 2.62, 2.7, -0.05, 0.02, 'concreto', 0x55514c);
  pano('frente', 0.9, 4.3, 1.66, 2.0, 0.005, 'liso', 0x6d8fae);
  // looping graffiti along the band
  for (let i = 0; i < 12; i++) {
    const x = 1.05 + i * 0.84, d = (i % 3) * 0.07;
    const t = [[x, 2.12], [x + 0.12, 2.45 + d * 0.5], [x + 0.4, 2.5 - d], [x + 0.5, 2.2], [x + 0.25, 2.08 + d], [x + 0.62, 2.12]];
    trazo(t, 0.12, -0.002, 0x34332f);
    trazo(t, 0.05, -0.01, i % 2 ? 0xb4b0a5 : 0x99978f);
  }
  // peeled plaster patches
  for (let i = 0; i < 7; i++) {
    const x = 5.0 + i * 0.9;
    pano('frente', x, x + 0.42, 1.72, 1.9 + (i % 3) * 0.05, 0.008, 'liso', i % 2 ? 0x9b9384 : 0x4d4842);
  }

  // ---------- Ground floor: closed shutters covered in posters ----------
  caja(0.85, 11.45, 0, 0.15, 0.02, F, 'concreto', 0x55524d);
  const nB = 6, wB = 10.6 / nB;
  for (let i = 0; i < nB; i++) {
    const a = 0.85 + i * wB, b = a + wB;
    pano('frente', a, b, 0.15, 1.65, 0.1, 'metal', 0x38343a);
    for (let k = 1; k < 7; k++) caja(a, b, 0.15 + k * 0.21, 0.17 + k * 0.21, 0.085, F, 'metal', 0x4a464b);
    caja(a - 0.05, a + 0.05, 0, 1.65, 0.0, F, 'metal', 0x2c2926);
  }
  caja(11.36, 11.45, 0, 1.65, 0.0, F, 'metal', 0x2c2926);
  const tonos = [0x2b2529, 0x5b2f3b, 0x322c33, 0x6b3a45];
  rejilla(0.95, 11.35, 0.25, 1.6, 18, 2, (a0, a1, y0, y1, i, j) => {
    if ((i * 5 + j * 3) % 11 === 0) return;
    const s = ((i + j) % 3) * 0.02;
    const x0 = a0 + 0.05, x1 = a1 - 0.05, b0 = y0 + 0.03 + s, b1 = y1 - 0.05 + s;
    pano('frente', x0, x1, b0, b1, 0.07, 'liso', tonos[(i + 2 * j) % 4]);
    pano('frente', x0 + 0.06, x1 - 0.06, b0 + 0.06, b0 + 0.16, 0.062, 'liso', 0xbab3b0);
    pano('frente', x0 + 0.13, x1 - 0.13, b0 + 0.23, b1 - 0.08, 0.062, 'liso', (i + j) % 2 ? 0xa77f7c : 0x8b858b);
  }, {margenX: 0, margenY: 0});
  // torn paper on the right end
  for (let i = 0; i < 8; i++) {
    const x = 9.0 + i * 0.29, y = 0.35 + (i * 3 % 5) * 0.2;
    pano('frente', x, x + 0.17, y, y + 0.28, 0.055, 'liso', i % 2 ? 0xb9b2a4 : 0x8d6670);
  }

  // ---------- Party walls ----------
  for (const [cara, p] of [['izq', 0], ['der', 12]]) {
    for (let k = 0; k < 4; k++) {
      const z = 0.4 + k * 3.95;
      // thin concrete frame showing in the brick, flush with the lot line
      const x0 = cara === 'izq' ? 0 : 11.998, x1 = cara === 'izq' ? 0.002 : 12;
      caja(x0, x1, 0, 9.4, z, z + 0.3, 'concreto', 0x7b746c);
    }
  }

  // ---------- Back ----------
  caja(0, 12, 6.8, 7.05, B, B + 0.05, 'concreto', 0x7b746c);
  caja(0, 12, 2.9, 3.15, B, B + 0.05, 'concreto', 0x7b746c);
  for (const [a, b] of vent) {
    ventana('fondo', a, b, 7.75, 9.05, B, {vidrio: 0x5d6a70, marco: 0x55524e, nx: 3});
    ventana('fondo', a, b, 4.2, 5.7, B, {vidrio: 0x5d6a70, marco: 0x55524e, nx: 3});
  }
  caja(1.2, 2.2, 0, 2.2, B, B + 0.05, 'metal', 0x4d4f50);
  caja(6.6, 9.6, 0, 2.6, B, B + 0.05, 'metal', 0x66686a);
  for (let k = 1; k < 9; k++) caja(6.6, 9.6, k * 0.28, k * 0.28 + 0.03, B + 0.05, B + 0.08, 'metal', 0x505254);

  // ---------- Roof details ----------
  caja(8.4, 10.6, 9.4, 9.8, 11.5, 14, 'concreto', 0x807b74);
  for (let k = 0; k < 2; k++) {
    caja(2.5, 4.5, 9.4, 9.62, 4 + k * 5, 5.6 + k * 5, 'concreto', 0x77736d);
    techo(2.6, 4.4, 4.1 + k * 5, 5.5 + k * 5, 9.63, 'vidrio', 0x7d8c92);
  }
}
