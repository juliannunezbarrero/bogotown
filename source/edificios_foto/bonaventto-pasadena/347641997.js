export const medidas = { ancho: 20.2, fondo: 34.3, alto: 17 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb98763, BR2 = 0xa97353, OSC = 0x8a5a45, BAJO = 0xa06c4b;
  const LOSA = 0xc9c5ba, MARCO = 0x8f918d, NEGRO = 0x24211f, CUB = 0x8b8780;
  const L = 0.12, F = 34.15;          // left and back wall planes
  const S = 2.75, R = 13.75, T = 14.3; // soffit, roof slab, parapet top
  const PISO = 2.6, SILL = 3.7, HV = 1.55;

  // ---------- upper volumes (4 storeys, overhanging the ground floor) ----------
  caja(L, 20.2, S, R, 0, 12.4, 'ladrillo', BR);
  caja(L, 10.3, S, R, 12.4, 23.7, 'ladrillo', BR);
  caja(L, 16.8, S, R, 23.7, 24.9, 'ladrillo', BR);
  caja(L, 19.95, S, R, 24.9, F, 'ladrillo', BR);
  // stair core inside the light court
  caja(10.3, 14.6, 0, 15.5, 16.4, 21.4, 'ladrillo', BR2);
  techo(10.3, 14.6, 16.4, 21.4, 15.51, 'concreto', CUB);

  // pale slab edge under the overhang
  caja(L, 20.2, S - 0.1, S + 0.03, -0.03, 12.4, 'concreto', LOSA);
  caja(L, 10.3, S - 0.1, S, 12.4, 23.7, 'concreto', LOSA);
  caja(L, 16.8, S - 0.1, S, 23.7, 24.9, 'concreto', LOSA);
  caja(L, 19.95, S - 0.1, S, 24.9, F, 'concreto', LOSA);

  // ---------- recessed ground floor ----------
  const G = S - 0.1;
  caja(2, 12.9, 0, G, 1.3, 12.4, 'ladrillo', BAJO);
  caja(12.9, 20.2, 0, G, 1.9, 12.4, 'ladrillo', BAJO);
  caja(2, 10.3, 0, G, 12.4, 23.7, 'ladrillo', BAJO);
  caja(2, 16.8, 0, G, 23.7, 24.9, 'ladrillo', BAJO);
  caja(2, 19.95, 0, G, 24.9, F, 'ladrillo', BAJO);

  // dark clerestory slots directly below the slab
  [[5.6, 8.4], [8.8, 10.5], [10.9, 12.7]].forEach(q =>
    pano('frente', q[0], q[1], 2.42, 2.63, 1.28, 'vidrio', NEGRO));

  // garages: pillars, lintel, dark void and diagonal slatted doors
  caja(12.9, 13.05, 0, G, 1.3, 1.9, 'ladrillo', BAJO);
  caja(16.3, 16.75, 0, 2.35, 1.3, 1.9, 'ladrillo', BR2);
  caja(20.0, 20.2, 0, G, 1.3, 1.9, 'ladrillo', BR2);
  caja(13.05, 20.0, 2.08, 2.35, 1.4, 1.9, 'ladrillo', BR2);
  pano('frente', 13.05, 20.0, 2.35, G, 1.88, 'liso', NEGRO);
  [[13.05, 16.3], [16.75, 20.0]].forEach(d => {
    const a = d[0], b = d[1], h = 2.08, w = 0.06;
    pano('frente', a, b, 0, h, 1.87, 'liso', 0x50362a);
    for (let c = a + 0.2; c < b + h - w; c += 0.2) {
      const x0 = Math.max(a, c - h), x1 = Math.min(b, c);
      const u0 = Math.max(a, c + w - h), u1 = Math.min(b, c + w);
      cuad([x0, c - x0, 1.85], [x1, c - x1, 1.85],
           [u1, c + w - u1, 1.85], [u0, c + w - u0, 1.85], 'liso', 0x2e1f19);
    }
    pano('frente', a, a + 0.07, 0, h, 1.84, 'liso', 0x3a271f);
    pano('frente', b - 0.07, b, 0, h, 1.84, 'liso', 0x3a271f);
  });

  // address lettering and small green plate
  aviso('frente', 2.35, 5.3, 2.12, 2.4, 1.27, 'CRA 51 Nº 104831', {fondo: BAJO, tinta: 0x1d1a18});
  pano('frente', 3.4, 3.8, 1.9, 2.02, 1.27, 'liso', 0x2c8a55);

  // brick planter against the front wall
  caja(2.7, 11.7, 0, 0.55, 0.1, 1.3, 'ladrillo', BR2);
  caja(2.7, 11.7, 0.55, 0.62, 0.06, 1.3, 'ladrillo', OSC);
  techo(2.9, 8.3, 0.28, 1.28, 0.63, 'concreto', 0xb3aa94);
  caja(8.9, 11.0, 0.62, 0.74, 0.35, 1.2, 'concreto', 0x8f8b80);

  // ---------- window with soldier-course lintel and brick sill ----------
  function hueco(cara, a0, a1, y0, y1, p, vidrio, nx) {
    const s = (cara === 'frente' || cara === 'izq') ? -1 : 1;
    pano(cara, a0 - 0.12, a1 + 0.12, y1, y1 + 0.23, p + s * 0.015, 'ladrillo', BR2);
    const q0 = Math.min(p, p + s * 0.09), q1 = Math.max(p, p + s * 0.09);
    if (cara === 'frente' || cara === 'fondo')
      caja(a0 - 0.1, a1 + 0.1, y0 - 0.12, y0, q0, q1, 'ladrillo', OSC);
    else
      caja(q0, q1, y0 - 0.12, y0, a0 - 0.1, a1 + 0.1, 'ladrillo', OSC);
    ventana(cara, a0, a1, y0, y1, p, {vidrio: vidrio, marco: MARCO, nx: nx, ny: 1, grosor: 0.06});
  }

  // ---------- main facade: 6 columns x 4 storeys ----------
  const cols = [[0.75, 2.65, 2], [3.4, 5.3, 2], [6.25, 8.6, 3],
                [10.6, 13.1, 3], [13.95, 16.15, 2], [16.95, 19.45, 3]];
  const W = 0xc3c9ca, M = 0x8f9896, D = 0x434a4e;
  const tono = [
    [D, M, D, M, W, W],
    [W, W, W, D, 0x7a6a62, 0xa3a7a5],
    [M, D, D, W, W, W],
    [W, W, W, M, W, W]
  ];
  for (let j = 0; j < 4; j++) {
    const y0 = SILL + j * PISO, y1 = y0 + HV;
    cols.forEach((c, i) => {
      hueco('frente', c[0], c[1], y0, y1, 0, tono[j][i], c[2]);
      // transom line on the two wide central windows
      if ((i === 2 || i === 3) && j > 0)
        pano('frente', c[0], c[1], y0 + 0.36, y0 + 0.4, -0.05, 'metal', MARCO);
      if (j === 0) {
        if (i < 4) { // security bars
          const n = Math.round((c[1] - c[0]) / 0.17);
          for (let k = 1; k < n; k++) {
            const x = c[0] + (c[1] - c[0]) * k / n;
            pano('frente', x - 0.014, x + 0.014, y0, y1, -0.05, 'metal', 0xd2d0c8);
          }
          pano('frente', c[0], c[1], y0 + 0.4, y0 + 0.43, -0.055, 'metal', 0xd2d0c8);
          pano('frente', c[0], c[1], y1 - 0.4, y1 - 0.37, -0.055, 'metal', 0xd2d0c8);
        } else { // lattice screens
          for (let k = 1; k < 7; k++)
            pano('frente', c[0], c[1], y0 + k * HV / 7 - 0.02, y0 + k * HV / 7 + 0.02, -0.05, 'liso', 0x8c9391);
        }
      }
    });
  }

  // downpipes: white on the left, dark on the right
  caja(5.75, 5.83, S, T, -0.08, 0, 'metal', 0xe6e4de);
  caja(13.46, 13.55, S, T, -0.08, 0, 'metal', 0x4a3a34);
  caja(20.12, 20.2, S, T, -0.05, 0, 'metal', 0x3a302c);

  // ---------- chimney ----------
  caja(8.75, 10.3, S, 16.8, -0.35, 0.8, 'ladrillo', BR);
  caja(8.69, 10.36, 16.8, 17, -0.41, 0.86, 'ladrillo', 0x5d4840);
  pano('frente', 9.1, 9.95, 16.58, 16.78, -0.37, 'liso', NEGRO);
  pano('izq', -0.05, 0.5, 16.58, 16.78, 8.73, 'liso', NEGRO);
  pano('der', -0.05, 0.5, 16.58, 16.78, 10.32, 'liso', NEGRO);

  // ---------- left side facade ----------
  const lat = [[1.3, 3.3, 2], [4.3, 5.6, 1], [6.6, 9.0, 3], [10.6, 12.6, 2],
               [13.9, 16.3, 3], [17.5, 19.9, 3], [21.1, 23.1, 2],
               [24.7, 27.1, 3], [28.0, 29.3, 1], [30.1, 32.1, 2]];
  const tl = [M, D, W, M, W, 0x6d7678, W];
  for (let j = 0; j < 4; j++) {
    const y0 = SILL + j * PISO;
    lat.forEach((c, i) => hueco('izq', c[0], c[1], y0, y0 + HV, L, tl[(i * 3 + j * 2) % 7], c[2]));
  }
  caja(L - 0.08, L, S, T, 9.75, 9.83, 'metal', 0xe6e4de);
  caja(L - 0.08, L, S, T, 23.85, 23.93, 'metal', 0xe6e4de);
  // sheltered entrance and ground floor windows
  ventana('izq', 5.2, 7.4, 0, 2.25, 2, {vidrio: 0x3b4245, marco: 0x4a3a30, nx: 2, ny: 1});
  [[10, 12], [14, 16], [18, 20], [25, 27], [29.5, 31.5]].forEach(c =>
    ventana('izq', c[0], c[1], 1.0, 2.2, 2, {vidrio: D, marco: MARCO, nx: 2}));

  // ---------- back facade ----------
  const tras = [[1.2, 3.2, 2], [4.4, 6.4, 2], [7.6, 10.0, 3], [11.2, 13.6, 3], [14.6, 16.4, 2], [17.3, 19.1, 2]];
  for (let j = 0; j < 4; j++) {
    const y0 = SILL + j * PISO;
    tras.forEach((c, i) => hueco('fondo', c[0], c[1], y0, y0 + HV, F, tl[(i * 2 + j * 3) % 7], c[2]));
  }
  [[3, 5], [7.6, 10], [11.2, 13.6], [15.5, 17.5]].forEach(c =>
    ventana('fondo', c[0], c[1], 1.0, 2.2, F, {vidrio: D, marco: MARCO, nx: 2}));

  // ---------- light court windows (right party walls stay blank) ----------
  for (let j = 0; j < 4; j++) {
    const y0 = SILL + j * PISO;
    ventana('fondo', 11.6, 13.4, y0, y0 + HV, 12.4, {vidrio: M, marco: MARCO, nx: 2});
    ventana('fondo', 15.4, 17.6, y0, y0 + HV, 12.4, {vidrio: W, marco: MARCO, nx: 2});
    ventana('der', 13.4, 15.4, y0, y0 + HV, 10.3, {vidrio: M, marco: MARCO, nx: 2});
    ventana('frente', 13.2, 15.6, y0, y0 + HV, 23.7, {vidrio: W, marco: MARCO, nx: 2});
    ventana('der', 18, 19.6, y0, y0 + 1.2, 14.6, {vidrio: D, marco: MARCO, nx: 2});
  }

  // ---------- roof ----------
  techo(L, 20.2, 0, 12.4, R + 0.01, 'concreto', CUB);
  techo(L, 10.3, 12.4, 23.7, R + 0.01, 'concreto', CUB);
  techo(L, 16.8, 23.7, 24.9, R + 0.01, 'concreto', CUB);
  techo(L, 19.95, 24.9, F, R + 0.01, 'concreto', CUB);

  // parapets with a darker soldier-course coping
  function pretil(x0, x1, z0, z1) {
    caja(x0, x1, R, T - 0.22, z0, z1, 'ladrillo', BR);
    caja(x0, x1, T - 0.22, T, z0, z1, 'ladrillo', OSC);
  }
  const g = 0.25;
  pretil(L, 20.2, 0, g);
  pretil(L, L + g, g, F - g);
  pretil(L, 19.95, F - g, F);
  pretil(20.2 - g, 20.2, g, 12.4 - g);
  pretil(10.3 - g, 20.2, 12.4 - g, 12.4);
  pretil(10.3 - g, 10.3, 12.4, 23.7);
  pretil(10.3 - g, 16.8, 23.7, 23.7 + g);
  pretil(16.8 - g, 16.8, 23.7 + g, 24.9);
  pretil(16.8 - g, 19.95, 24.9, 24.9 + g);
  pretil(19.95 - g, 19.95, 24.9 + g, F - g);

  // set-back raised volumes visible above the parapet
  function altillo(x0, x1, z0, z1, y) {
    caja(x0, x1, R, y - 0.18, z0, z1, 'ladrillo', BR2);
    caja(x0, x1, y - 0.18, y, z0, z1, 'ladrillo', OSC);
    techo(x0 + 0.2, x1 - 0.2, z0 + 0.2, z1 - 0.2, y + 0.01, 'concreto', CUB);
  }
  altillo(3.4, 8.75, 0.6, 5.5, 14.9);
  altillo(16.5, 20.2, 0.8, 6.5, 15.1);
  altillo(3.5, 8.5, 26, 31, 14.9);
}
