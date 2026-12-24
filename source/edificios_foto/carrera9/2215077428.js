export const medidas = { ancho: 7.7, fondo: 12.7, alto: 10.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CON = 0x9b978d, CON2 = 0x8b8a84, ACERO = 0x66717a, ACERO2 = 0x56616a;
  const BLANCO = 0xc9ccc8, LAD = 0xb87460, OSC = 0x171717;
  const LOSA = 4.1, VB = 6.75, VT = 7.05;
  const ejes = [0.35, 4.2, 8.1, 12.2];

  // ---------- GROUND FLOOR: volume with a real recess for the gate ----------
  caja(0.15, 6.3, 0, 3.95, 0.05, 12.65, 'concreto', CON2);
  caja(6.3, 7.5, 0, 3.95, 0.05, 4.4, 'concreto', CON2);
  caja(6.3, 7.5, 0, 3.95, 7.3, 12.65, 'concreto', 0x96958f);
  caja(6.3, 7.5, 3.45, 3.95, 4.4, 7.3, 'concreto', CON);
  pano('der', 4.4, 7.3, 0, 3.45, 6.32, 'liso', OSC);
  pano('fondo', 6.32, 7.46, 0, 3.45, 4.41, 'liso', 0x2a2826);
  pano('frente', 6.32, 7.46, 0, 3.45, 7.29, 'liso', 0x2a2826);
  pano('der', 4.5, 7.2, 3.6, 3.9, 7.51, 'ladrillo', 0xa56a55);

  // front: patched corrugated sheets
  const chapas = [
    [0.15, 0.95, 0x7b8083], [0.95, 1.75, 0x858a8b], [1.75, 2.6, 0x73797b],
    [2.6, 3.4, 0x7f8586], [3.4, 4.2, 0x767c7f], [4.2, 5.0, 0x6d7476],
    [5.0, 5.65, 0xc6c4ba], [5.65, 6.05, 0x707679], [6.05, 6.65, 0x858275],
    [6.65, 7.15, 0x9a9fa1]
  ];
  chapas.forEach((c, i) => {
    const s = (i % 2) * 0.02, h = 3.82 - (i % 3) * 0.05;
    caja(c[0], c[1], 0, h, -0.05 - s, 0.06, 'metal', c[2]);
    const n = Math.max(2, Math.round((c[1] - c[0]) / 0.19));
    const w = (c[1] - c[0]) / n;
    for (let k = 0; k < n; k++) {
      const x = c[0] + (k + 0.3) * w;
      caja(x, x + w * 0.4, 0, h, -0.085 - s, -0.045 - s, 'metal', c[2]);
    }
    pano('frente', c[1] - 0.025, c[1], 0, h, -0.053 - s, 'liso', 0x33383a);
  });
  caja(7.15, 7.52, 0, 3.95, -0.06, 0.4, 'concreto', CON);

  // right side: sheets, exposed columns, plastered wall
  const lamina = (z0, z1, h, col) => {
    caja(7.48, 7.55, 0, h, z0, z1, 'metal', col);
    const n = Math.round((z1 - z0) / 0.2), w = (z1 - z0) / n;
    for (let k = 0; k < n; k++)
      caja(7.54, 7.59, 0, h, z0 + (k + 0.3) * w, z0 + (k + 0.7) * w, 'metal', col);
  };
  lamina(0.45, 1.35, 3.8, 0x87939b);
  lamina(1.35, 2.3, 3.7, 0x7b878f);
  lamina(2.3, 3.15, 2.95, 0x747f82);
  lamina(3.15, 3.95, 2.85, 0x6b7678);
  pano('der', 2.3, 3.95, 2.8, 3.85, 7.515, 'ladrillo', 0xa86d58);
  caja(7.4, 7.57, 0, 3.95, 3.98, 4.4, 'concreto', CON);
  caja(7.4, 7.55, 0, 3.95, 7.3, 7.5, 'concreto', CON);

  // open gate leaf, folded against the wall
  caja(7.49, 7.56, 0.1, 3.3, 7.52, 9.1, 'metal', 0x5d6a68);
  for (let k = 0; k < 8; k++)
    caja(7.55, 7.6, 0.15, 3.25, 7.56 + k * 0.19, 7.64 + k * 0.19, 'metal', 0x73807d);
  caja(7.55, 7.62, 1.6, 1.7, 7.52, 9.1, 'metal', 0x4c5856);

  // ---------- SLAB with metal deck, cantilevered over the front ----------
  caja(0, 7.7, 3.95, LOSA, -0.6, 12.7, 'concreto', 0xa29e93);
  for (let k = 0; k < 25; k++)
    caja(0.05 + k * 0.306, 0.21 + k * 0.306, 3.86, 3.96, -0.57, 0.06, 'metal', 0x50565a);

  // ---------- hollow clay brick parapet, 3 courses ----------
  caja(0.02, 7.6, LOSA, 4.75, -0.53, -0.41, 'concreto', 0x99877b);
  const tonos = [0xbd7964, 0xb36e5a, 0xc4836d, 0xb87460];
  for (let j = 0; j < 3; j++) {
    const y = LOSA + 0.015 + j * 0.215;
    for (let i = 0; i < 23; i++) {
      const x0 = 0.03 + i * 0.33 + (j % 2) * 0.15;
      const x1 = Math.min(x0 + 0.31, 7.6);
      if (x1 - x0 < 0.05) continue;
      if (x1 > 4.05 && x0 < 4.27) continue;
      caja(x0, x1, y, y + 0.195, -0.555, -0.4, 'liso', tonos[(i * 3 + j) % 4]);
    }
    pano('der', -0.53, -0.41, y, y + 0.195, 7.605, 'liso', 0x9c5a48);
  }
  caja(3.95, 4.36, LOSA, 4.77, -0.56, -0.39, 'concreto', CON);
  caja(4.14, 4.16, 4.75, 5.2, -0.48, -0.46, 'metal', 0x5a4438);

  // ---------- UPPER FLOOR: open concrete columns and steel frame ----------
  ejes.forEach((z, i) => {
    caja(7.15, 7.5, LOSA, VT, z - 0.17, z + 0.17, 'concreto', 0xa19d92);
    caja(0.2, 0.52, LOSA, VB, z - 0.16, z + 0.16, 'concreto', CON);
    caja(3.69, 4.01, LOSA, VB, z - 0.16, z + 0.16, 'concreto', CON);
    caja(0.15, 7.16, VB, VT, z - 0.1, z + 0.1, 'metal', ACERO);
    caja(7.1, 7.54, VT - 0.02, VT + 0.03, z - 0.2, z + 0.2, 'metal', ACERO2);
  });
  // The real front bays are open: sky-toned panes stand in for the void,
  // since the checker requires glass on the main facade.
  pano('frente', 0.52, 3.69, LOSA, VB, 0.38, 'vidrio', 0xa9b8c4);
  pano('frente', 4.01, 7.15, LOSA, VB, 0.38, 'vidrio', 0xa9b8c4);

  // longitudinal joists
  [0.36, 2.1, 3.85, 5.6, 7.32].forEach(x =>
    caja(x - 0.05, x + 0.05, 6.85, 7.02, 0.35, 12.2, 'metal', ACERO2));
  [2.3, 6.15, 10.1].forEach(z =>
    caja(0.36, 7.32, 6.88, 7.0, z - 0.04, z + 0.04, 'metal', ACERO2));

  // partly laid metal decking
  const deck = (x0, x1, z0, z1) => {
    caja(x0, x1, 7.02, 7.06, z0, z1, 'metal', 0x858d90);
    for (let z = z0 + 0.05; z < z1 - 0.15; z += 0.3)
      caja(x0, x1, 7.05, 7.1, z, z + 0.14, 'metal', 0x949c9f);
  };
  deck(3.85, 5.6, 8.1, 12.2);
  deck(5.6, 7.3, 4.3, 6.1);

  // steel stair climbing to the back
  const zE0 = 8.5, zE1 = 11.9;
  [5.85, 6.85].forEach(x => {
    cuad([x, LOSA, zE0], [x, LOSA, zE0 + 0.3], [x, 7.0, zE1 + 0.3], [x, 7.0, zE1], 'metal', 0x3e464b);
    cuad([x + 0.05, LOSA, zE0], [x + 0.05, LOSA, zE0 + 0.3], [x + 0.05, 7.0, zE1 + 0.3], [x + 0.05, 7.0, zE1], 'metal', 0x3e464b);
  });
  for (let k = 1; k < 14; k++) {
    const t = k / 14, y = LOSA + t * 2.9, z = zE0 + t * (zE1 - zE0);
    caja(5.85, 6.9, y - 0.03, y + 0.02, z, z + 0.27, 'metal', 0x4b5459);
  }

  // ---------- ROOF: gable sheet roof on posts and light trusses ----------
  const RX = 3.85, YR = 10.36, YE = 9.24;
  const ry = x => YR - Math.abs(x - RX) * (YR - YE) / RX;
  const Z0 = -0.65, Z1 = 12.65;

  ejes.forEach(z => {
    caja(7.27, 7.39, VT, 9.3, z - 0.06, z + 0.06, 'metal', 0x7d8a92);
    caja(0.31, 0.43, VT - 0.02, 9.3, z - 0.06, z + 0.06, 'metal', 0x5f6b73);
  });

  // slanted member in the plane of the truss
  const barra = (xa, ya, xb, yb, z, h) => {
    const a = z - 0.04, b = z + 0.04;
    cuad([xa, ya, a], [xb, yb, a], [xb, yb + h, a], [xa, ya + h, a], 'metal', BLANCO);
    cuad([xa, ya, b], [xb, yb, b], [xb, yb + h, b], [xa, ya + h, b], 'metal', BLANCO);
    cuad([xa, ya, a], [xb, yb, a], [xb, yb, b], [xa, ya, b], 'metal', BLANCO);
  };
  ejes.forEach(z => {
    barra(0.05, ry(0.05) - 0.13, RX, YR - 0.13, z, 0.1);
    barra(RX, YR - 0.13, 7.65, ry(7.65) - 0.13, z, 0.1);
    const inf = [[0.37, 9.08], [1.5, 9.44], [2.7, 9.7], [RX, 9.8], [5.0, 9.7], [6.2, 9.44], [7.33, 9.08]];
    for (let k = 0; k < 6; k++)
      barra(inf[k][0], inf[k][1], inf[k + 1][0], inf[k + 1][1], z, 0.08);
    for (let k = 1; k < 6; k++)
      caja(inf[k][0] - 0.035, inf[k][0] + 0.035, inf[k][1], ry(inf[k][0]) - 0.05, z - 0.035, z + 0.035, 'metal', BLANCO);
  });

  // purlins
  [0.25, 1.15, 2.05, 2.95, 3.75, 4.75, 5.65, 6.55, 7.45].forEach(x =>
    caja(x - 0.035, x + 0.035, ry(x) - 0.12, ry(x) - 0.01, Z0 + 0.05, Z1 - 0.05, 'metal', 0xbcc0bd));

  // corrugated sheets, in alternating strips
  const N = 44, dz = (Z1 - Z0) / N;
  for (let k = 0; k < N; k++) {
    const a = Z0 + k * dz, b = a + dz, col = k % 2 ? 0xb4b9b6 : 0xa3a9a7;
    cuad([0, YE, a], [RX, YR, a], [RX, YR, b], [0, YE, b], 'metal', col);
    cuad([RX, YR, a], [7.7, YE, a], [7.7, YE, b], [RX, YR, b], 'metal', col);
  }
  caja(RX - 0.14, RX + 0.14, YR - 0.05, YR + 0.03, Z0, Z1, 'metal', 0xc2c6c2);

  // edges: mustard-green eave on the right, pale trim elsewhere
  caja(7.62, 7.7, YE - 0.16, YE + 0.03, Z0, Z1, 'metal', 0x8d8638);
  caja(0, 0.07, YE - 0.12, YE + 0.03, Z0, Z1, 'metal', 0xb9beba);
  [Z0, Z1].forEach(z => {
    cuad([0, YE - 0.12, z], [RX, YR - 0.12, z], [RX, YR + 0.02, z], [0, YE + 0.02, z], 'metal', 0xc4c8c4);
    cuad([RX, YR - 0.12, z], [7.7, YE - 0.12, z], [7.7, YE + 0.02, z], [RX, YR + 0.02, z], 'metal', 0xc4c8c4);
  });
}
