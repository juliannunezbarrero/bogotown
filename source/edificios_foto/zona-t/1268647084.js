export const medidas = { ancho: 13.5, fondo: 10.6, alto: 4.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 13.5, D = 10.6, H = 4.6;
  const NEGRO = 0x29282d, FASCIA = 0x35343b, MARCO = 0x17191c, BASE = 0x222226;
  const PAPEL = 0xa8946f, PAPEL2 = 0x9c8763, PAPEL3 = 0xb3a07c, CINTA = 0xd9d0bb;
  const VID = 0x4a5257, VID2 = 0x66757f, MURO = 0x77746f;

  // --- Main volume, flat roof and parapets ---
  caja(0, W, 0, 4.2, 0, D, 'concreto', MURO);
  techo(0.2, W - 0.2, 0.2, D - 0.2, 4.215, 'concreto', 0x68676a);
  caja(0, 0.2, 4.2, H - 0.05, 0.2, D, 'concreto', MURO);
  caja(W - 0.2, W, 4.2, H - 0.05, 0.2, D, 'concreto', MURO);
  caja(0.2, W - 0.2, 4.2, H - 0.05, D - 0.2, D, 'concreto', MURO);

  // --- Projecting black fascia ---
  caja(0, W, 3.75, H, -0.5, 0.2, 'liso', FASCIA);
  caja(0, W, 3.7, 3.75, -0.46, 0, 'liso', 0x19191c);
  for (const x of [1.35, 3.75, 6.15, 8.55, 12.35]) {
    pano('frente', x - 0.008, x + 0.008, 3.76, H - 0.01, -0.505, 'liso', 0x222126);
  }
  pano('frente', 0, W, H - 0.035, H, -0.506, 'metal', 0x48474d);

  // --- Base, lintel and columns ---
  pano('frente', 0, W, 0.3, 3.75, -0.005, 'liso', NEGRO);
  caja(0, W, 0, 0.35, -0.1, 0, 'liso', BASE);
  caja(0, W, 3.6, 3.7, -0.1, 0, 'liso', MARCO);
  caja(4.15, 4.7, 0, 3.75, -0.28, 0, 'liso', NEGRO);
  caja(8.85, 9.4, 0, 3.75, -0.28, 0, 'liso', NEGRO);

  // --- Glazing: wide + narrow panes between columns ---
  const Y0 = 0.35, YT = 2.45, Y1 = 3.6;
  const panes = [
    [0.04, 1.66], [1.66, 4.15],
    [4.7, 7.17], [7.17, 8.85],
    [9.4, 11.8], [11.8, 13.46]
  ];
  const zp = -0.045;
  const papel = (a, b, c, d, col, dz = 0) => pano('frente', a, b, c, d, zp - dz, 'liso', col);

  panes.forEach(([a, b], i) => {
    const v = (i === 2 || i === 3) ? VID2 : VID;
    ventana('frente', a, b, Y0, YT, -0.01, {vidrio: v, marco: MARCO, grosor: 0.05, saliente: 0.08});
    ventana('frente', a, b, YT, Y1, -0.01, {vidrio: v, marco: MARCO, grosor: 0.05, saliente: 0.08});
    // Kraft paper over the lower panes
    const l = a + 0.05, r = b - 0.05, w = r - l;
    papel(l, r, Y0 + 0.06, YT - 0.06, PAPEL);
    papel(l, l + w * 0.56, 1.5, YT - 0.09, PAPEL3, 0.004);
    papel(l + w * 0.56, r, 1.42, YT - 0.14, PAPEL2, 0.004);
    papel(l, r, 1.395, 1.41, 0x857252, 0.008);
    papel(l + w * 0.56, l + w * 0.56 + 0.012, 1.42, YT - 0.14, 0x857252, 0.008);
  });

  // --- Paper over the upper panes, with bare glass where it is missing ---
  papel(0.09, 1.3, 2.53, 3.55, PAPEL);
  papel(1.3, 1.61, 2.58, 3.53, PAPEL2);
  papel(0.45, 0.462, 2.53, 3.55, 0x857252, 0.004);
  papel(1.71, 2.4, 2.51, 3.55, PAPEL);
  papel(2.4, 3.2, 2.5, 2.6, PAPEL3);
  cuad([2.75, 2.6, zp], [3.2, 2.6, zp], [3.2, 2.69, zp], [2.8, 2.62, zp], 'liso', PAPEL2);
  papel(4.75, 5.15, 2.5, 3.0, 0x969d9d);
  papel(9.5, 11.75, 2.78, 3.55, PAPEL);
  papel(9.45, 11.75, 2.5, 2.78, PAPEL2);
  papel(9.5, 11.75, 2.775, 2.79, 0x857252, 0.004);
  papel(11.85, 12.9, 2.78, 3.55, PAPEL);
  cuad([11.85, 2.5, zp], [12.25, 2.5, zp], [12.4, 2.78, zp], [11.85, 2.78, zp], 'liso', PAPEL3);
  cuad([12.55, 2.5, zp], [12.9, 2.5, zp], [12.9, 2.78, zp], [12.4, 2.78, zp], 'liso', PAPEL2);
  // Slim glass joint in the wide upper pane
  pano('frente', 3.2, 3.22, 2.5, 3.55, -0.04, 'liso', MARCO);

  // --- Torn paper patches ---
  const rasgon = (pts, col) => {
    const z = zp - 0.01;
    cuad([pts[0], pts[1], z], [pts[2], pts[3], z], [pts[4], pts[5], z], [pts[6], pts[7], z], 'liso', col);
  };
  rasgon([9.45, 2.12, 9.72, 1.98, 9.8, 2.2, 9.68, 2.39], 0x20242b);
  rasgon([9.45, 2.2, 9.68, 2.2, 9.68, 2.39, 9.45, 2.39], 0x20242b);
  rasgon([11.86, 0.45, 12.85, 0.45, 12.82, 0.85, 11.86, 0.9], 0x8d7958);
  rasgon([11.86, 0.9, 12.82, 0.85, 12.55, 1.04, 12.1, 1.08], 0x8d7958);
  rasgon([6.55, 1.45, 6.82, 1.42, 6.85, 1.58, 6.6, 1.62], 0x2a2929);

  // --- Masking-tape crosses ---
  const tira = (x0, y0, x1, y1, z) => {
    const dx = x1 - x0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * 0.02, ny = dx / l * 0.02;
    cuad([x0 - nx, y0 - ny, z], [x1 - nx, y1 - ny, z], [x1 + nx, y1 + ny, z], [x0 + nx, y0 + ny, z], 'liso', CINTA);
  };
  const equis = (cx, cy, w, h) => {
    tira(cx - w / 2, cy + h / 2, cx + w / 2, cy - h / 2, -0.062);
    tira(cx - w / 2, cy - h / 2, cx + w * 0.45, cy + h * 0.45, -0.065);
  };
  equis(0.78, 1.32, 0.75, 0.9);
  equis(2.45, 1.38, 0.9, 0.9);
  equis(3.52, 1.42, 0.75, 0.75);
  equis(5.4, 1.4, 0.75, 0.85);
  equis(6.5, 1.42, 0.65, 0.8);
  equis(8.0, 1.4, 0.65, 0.95);
  equis(10.1, 1.42, 0.65, 0.9);
  equis(11.05, 1.42, 0.6, 0.75);
  equis(12.75, 1.45, 0.95, 0.95);

  // --- Mullions and transom in front of the frames ---
  for (const x of [1.66, 7.17, 11.8]) caja(x - 0.04, x + 0.04, Y0, Y1, -0.12, 0, 'metal', MARCO);
  caja(0, 0.06, Y0, Y1, -0.12, 0, 'metal', MARCO);
  caja(W - 0.06, W, Y0, Y1, -0.12, 0, 'metal', MARCO);
  for (const [a, b] of [[0, 4.15], [4.7, 8.85], [9.4, W]]) {
    caja(a, b, YT - 0.035, YT + 0.035, -0.11, 0, 'metal', MARCO);
    caja(a, b, Y0 - 0.02, Y0 + 0.04, -0.13, 0, 'metal', MARCO);
  }

  // --- Plain rear facade (inferred); side walls are blank party walls ---
  for (const x of [1.2, 4.2, 9.6]) {
    ventana('fondo', x, x + 1.8, 1.4, 2.8, D - 0.06, {vidrio: VID, marco: MARCO, nx: 2, saliente: 0.05});
    pano('fondo', x + 0.07, x + 0.87, 1.47, 2.73, D - 0.001 + 0.001, 'vidrio', VID);
    pano('fondo', x + 0.93, x + 1.73, 1.47, 2.73, D, 'vidrio', VID);
  }
  pano('fondo', 7.3, 8.3, 0, 2.2, D, 'metal', 0x3b3c40);
}
