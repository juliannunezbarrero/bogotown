export const medidas = { ancho: 9.0, fondo: 19.5, alto: 8.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 9, D = 19.5, H = 8.7, ZU = 15;
  const NEGRO = 0x2b2b30, NERV = 0x3a3a40, TEJA = 0x3f3f44, JUNTA = 0x2c2c30;
  const VERDE = 0x86a94f, MARRON = 0x874a3c, ROSA = 0xc79fa3, CREMA = 0xe9e2da;
  const MURO = 0x8b8780, OSC = 0x1c1c20;

  // ---------- Main volumes ----------
  caja(0, W, 0, 5.45, 0.3, D, 'concreto', MURO);
  caja(0.05, W - 0.05, 5.45, 8.35, 0.2, ZU, 'liso', NEGRO);

  // ---------- Ground floor: dark tiled piers ----------
  const piers = [[0, 0.4], [3.15, 3.65], [4.35, 4.75], [7.95, W]];
  for (const [a, b] of piers) {
    caja(a, b, 0, 2.45, 0, 0.3, 'liso', TEJA);
    for (let y = 0.4; y < 2.4; y += 0.4) pano('frente', a, b, y, y + 0.015, -0.006, 'liso', JUNTA);
  }
  pano('frente', 8.45, 8.465, 0, 2.45, -0.006, 'liso', JUNTA);
  caja(0, W, 2.45, 2.75, 0, 0.3, 'liso', 0x2a2a2d);

  // Roller shutter
  caja(0.4, 3.15, 0, 2.45, 0.17, 0.3, 'metal', 0x2d2d30);
  for (let i = 0; i < 27; i++) {
    const y = 0.05 + i * 0.088;
    caja(0.45, 3.1, y, y + 0.05, 0.14, 0.17, 'metal', 0x47474a);
  }
  caja(0.4, 0.47, 0, 2.45, 0.1, 0.17, 'metal', OSC);
  caja(3.08, 3.15, 0, 2.45, 0.1, 0.17, 'metal', OSC);

  // Glass door
  caja(3.65, 4.35, 0, 0.1, 0.05, 0.3, 'concreto', 0x77746f);
  ventana('frente', 3.65, 4.35, 0.1, 2.45, 0.2, {vidrio: 0x2e383c, marco: 0x17171a, grosor: 0.07});
  aviso('frente', 3.72, 4.28, 1.15, 1.35, 0.185, 'Bambudiseños', {fondo: 0x8f9896, tinta: 0x2b2f30});
  caja(4.2, 4.24, 0.85, 1.6, 0.11, 0.2, 'metal', 0xa5a5a5);

  // Shop window
  caja(4.75, 7.95, 0, 0.3, 0.02, 0.3, 'liso', 0x333337);
  ventana('frente', 4.75, 7.95, 0.3, 2.45, 0.2, {vidrio: 0x56645f, marco: 0x17171a, grosor: 0.08, nx: 2});
  aviso('frente', 4.83, 6.3, 1.15, 1.37, 0.185, 'Bambudiseños', {fondo: 0x8f9896, tinta: 0x2b2f30});
  aviso('frente', 6.4, 7.87, 1.15, 1.37, 0.185, 'Bambudiseños', {fondo: 0x8f9896, tinta: 0x2b2f30});

  // Small plates
  aviso('frente', 3.68, 4.7, 2.52, 2.72, -0.012, 'AV.(Kr.)68#68-43', {fondo: 0x55504c, tinta: 0xe6e2da});
  aviso('frente', 1.7, 1.95, 2.56, 2.68, -0.012, '68-43', {fondo: 0x24402f, tinta: 0xe8efe6});
  caja(1.5, 1.68, 2.24, 2.47, 0.1, 0.17, 'liso', 0xd8d8d4);
  aviso('frente', 1.51, 1.67, 2.3, 2.46, 0.09, 'P', {fondo: 0xe4e4e0, tinta: 0xa83232});
  aviso('frente', 3.2, 3.6, 1.62, 1.8, -0.012, 'TEKO', {fondo: TEJA, tinta: 0x6fb6cf});

  // ---------- Large projecting sign ----------
  const S = -0.3, T = -0.315;
  caja(0, W, 2.75, 4.1, S, 0.3, 'liso', MARRON);
  caja(0, W, 4.1, 4.85, S, 0.3, 'liso', VERDE);
  pano('frente', 0, W, 4.085, 4.12, S - 0.006, 'liso', 0x5d4a34);

  aviso('frente', 0.75, 6.7, 4.43, 4.83, T, 'Lavado con ULTRASONIDO', {fondo: VERDE, tinta: 0xeadfd6});
  aviso('frente', 1.8, 5.6, 4.15, 4.42, T, 'Cortinas, Persianas y Tapetes', {fondo: VERDE, tinta: 0xf4f4ea});

  // "Lavado ULTRASONIDO" badge with its pointer
  pano('frente', 7.0, 8.1, 4.13, 4.79, S - 0.01, 'liso', 0xdfe6cf);
  aviso('frente', 7.04, 8.06, 4.5, 4.76, T - 0.005, 'Lavado', {fondo: 0xdfe6cf, tinta: 0x6f9440});
  aviso('frente', 7.04, 8.06, 4.37, 4.49, T - 0.005, 'de Persianas y Cortinas', {fondo: 0xdfe6cf, tinta: 0x6f9440});
  aviso('frente', 7.04, 8.06, 4.16, 4.36, T - 0.005, 'ULTRASONIDO', {fondo: 0x6f9440, tinta: 0xf1f4e8});
  cuad([7.45, 4.13, T], [7.65, 4.13, T], [7.56, 4.0, T], [7.54, 4.0, T], 'liso', 0xdfe6cf);

  // Bamluz leaf logo
  const hoja = (pts, z, col) => {
    for (let i = 1; i < pts.length - 1; i += 2) {
      const a = pts[0], b = pts[i], c = pts[i + 1], d = pts[Math.min(i + 2, pts.length - 1)];
      cuad([a[0], a[1], z], [b[0], b[1], z], [c[0], c[1], z], [d[0], d[1], z], 'liso', col);
    }
  };
  hoja([[0.95, 3.27], [0.72, 3.3], [0.5, 3.42], [0.42, 3.58], [0.5, 3.66], [0.68, 3.58], [0.85, 3.42]], S - 0.008, 0xc98a3c);
  hoja([[0.9, 3.27], [0.72, 3.42], [0.64, 3.6], [0.68, 3.76], [0.84, 3.85], [1.0, 3.86], [1.05, 3.68], [1.02, 3.42]], S - 0.014, 0xe3bd62);
  hoja([[0.92, 3.29], [0.86, 3.5], [0.88, 3.72], [1.0, 3.86], [1.05, 3.68], [1.02, 3.42]], S - 0.02, 0xf0d995);

  aviso('frente', 1.15, 3.45, 3.25, 3.88, T, 'Bamluz', {fondo: MARRON, tinta: 0xffffff});
  aviso('frente', 3.46, 3.58, 3.76, 3.88, T, '®', {fondo: MARRON, tinta: 0xffffff});
  aviso('frente', 1.15, 3.45, 2.97, 3.22, T, 'Persianas, Cortinas & Pisos', {fondo: MARRON, tinta: 0xf3e9e2});
  aviso('frente', 4.2, 5.15, 3.7, 3.98, T, 'Cortinas', {fondo: MARRON, tinta: 0xf3e9e2});
  aviso('frente', 4.2, 5.3, 3.36, 3.64, T, 'Persianas', {fondo: MARRON, tinta: 0xf3e9e2});
  aviso('frente', 4.2, 4.85, 3.02, 3.3, T, 'Pisos', {fondo: MARRON, tinta: 0xf3e9e2});
  aviso('frente', 6.1, 8.65, 3.52, 3.93, T, 'Pbx.240 0075', {fondo: MARRON, tinta: 0xffffff});
  aviso('frente', 6.75, 8.65, 3.2, 3.48, T, '317 370 2643', {fondo: MARRON, tinta: 0xf3e9e2});
  aviso('frente', 6.1, 8.65, 2.86, 3.12, T, 'www.bamluz.com', {fondo: MARRON, tinta: 0xf3e9e2});

  // ---------- Recessed louvre band ----------
  pano('frente', 0, W, 4.85, 5.45, 0.29, 'liso', 0x161618);
  for (let i = 0; i < 6; i++) {
    const y = 4.88 + i * 0.095;
    caja(0, W, y, y + 0.045, 0.16, 0.3, 'metal', 0x39393c);
  }
  for (let i = 0; i <= 6; i++) {
    const x = i * (W - 0.06) / 6;
    caja(x, x + 0.06, 4.85, 5.45, 0.12, 0.3, 'metal', 0x2a2a2d);
  }
  // Small pink grille at the right end
  for (let i = 0; i < 4; i++) {
    const y = 4.95 + i * 0.13;
    caja(8.2, W, y, y + 0.035, -0.2, -0.16, 'metal', 0xa78085);
  }
  caja(8.2, 8.24, 4.85, 5.45, -0.2, -0.16, 'metal', 0xa78085);
  caja(8.96, W, 4.85, 5.45, -0.2, -0.16, 'metal', 0xa78085);

  // ---------- Pink tiled ledge ----------
  caja(0, W, 5.45, 5.75, -0.35, 0.2, 'liso', ROSA);
  caja(0, W, 5.42, 5.49, -0.37, 0.2, 'liso', CREMA);
  for (let i = 1; i < 45; i++) pano('frente', i * 0.2, i * 0.2 + 0.01, 5.49, 5.75, -0.356, 'liso', 0xac858a);
  pano('frente', 0, W, 5.615, 5.625, -0.357, 'liso', 0xac858a);

  // ---------- Black corrugated upper front ----------
  const ox0 = 7.85, ox1 = 8.5, oy0 = 5.85, oy1 = 7.75;
  caja(0, ox0, 5.75, H, 0, 0.2, 'metal', NEGRO);
  caja(ox1, W, 5.75, H, 0, 0.2, 'metal', NEGRO);
  caja(ox0, ox1, oy1, H, 0, 0.2, 'metal', NEGRO);
  caja(ox0, ox1, 5.75, oy0, 0, 0.2, 'metal', NEGRO);
  ventana('frente', ox0, ox1, oy0, oy1, 0.18, {vidrio: 0x121316, marco: 0x1b1b1e, grosor: 0.05, saliente: 0.04});
  const n = 30, paso = W / n;
  for (let i = 0; i < n; i++) {
    const a = i * paso + 0.08, b = a + 0.14;
    if (b > ox0 && a < ox1) caja(a, b, oy1 + 0.02, H - 0.04, -0.06, 0, 'metal', NERV);
    else caja(a, b, 5.75, H - 0.04, -0.06, 0, 'metal', NERV);
  }
  caja(0, W, H - 0.06, H, -0.07, 0.22, 'metal', 0x222226);
  // Horizontal sheet joint
  for (let i = 0; i < n; i++) {
    const a = i * paso + 0.22, b = Math.min(W, a + 0.16);
    if (b < ox0 || a > ox1) pano('frente', a, b, 7.2, 7.215, -0.006, 'metal', 0x1d1d20);
  }
  aviso('frente', 2.35, 2.6, 7.02, 7.14, -0.07, 'AVISO', {fondo: 0xb59a4a, tinta: 0x4a3c1c});

  // ---------- Floodlights on arms ----------
  for (const x of [1.8, 4.75, 7.7]) {
    const y0 = 5.72, z0 = -0.3, y1 = 6.5, z1 = -1.25, g = 0.025;
    cuad([x - g, y0, z0], [x + g, y0, z0], [x + g, y1, z1], [x - g, y1, z1], 'metal', 0x1a1a1c);
    cuad([x, y0 - g, z0], [x, y0 + g, z0], [x, y1 + g, z1], [x, y1 - g, z1], 'metal', 0x1a1a1c);
    caja(x - 0.05, x + 0.05, 5.7, 5.8, -0.35, -0.22, 'metal', 0x1a1a1c);
    caja(x - 0.17, x + 0.17, 6.44, 6.56, -1.4, -1.18, 'metal', 0x4b4c4e);
    pano('fondo', x - 0.14, x + 0.14, 6.46, 6.54, -1.17, 'liso', 0xb9bdbc);
  }

  // ---------- Upper sides: corrugated cladding ----------
  caja(0, 0.12, 5.45, H, 0.2, ZU, 'metal', NEGRO);
  caja(W - 0.12, W - 0.04, 5.45, H, 0.2, ZU, 'metal', NEGRO);
  for (let i = 0; i < 40; i++) {
    const z = 0.3 + i * 0.367;
    caja(W - 0.04, W, 5.45, H - 0.04, z, z + 0.15, 'metal', NERV);
  }
  caja(0, W, 5.45, H, ZU - 0.12, ZU, 'liso', 0x55534f);

  // ---------- Roofs ----------
  inclinado(0.12, W - 0.12, 8.6, 0.2, 8.4, ZU - 0.12, 'metal', 0x7d7f80);
  for (let i = 1; i < 14; i++) {
    const x = 0.12 + i * 0.626;
    inclinado(x, x + 0.05, 8.615, 0.2, 8.415, ZU - 0.12, 'metal', 0x696b6c);
  }
  // Rear terrace over the lower back volume
  techo(0, W, ZU, D, 5.46, 'concreto', 0x8f8c86);
  caja(0, 0.15, 5.45, 6.2, ZU, D, 'concreto', MURO);
  caja(W - 0.15, W, 5.45, 6.2, ZU, D, 'concreto', MURO);
  caja(0.15, W - 0.15, 5.45, 6.2, D - 0.15, D, 'concreto', MURO);
  ventana('fondo', 1.2, 3.4, 6.4, 7.7, ZU, {vidrio: 0x49575c, marco: 0x8d9092, nx: 3});
  ventana('fondo', 5.6, 7.8, 6.4, 7.7, ZU, {vidrio: 0x49575c, marco: 0x8d9092, nx: 3});
  caja(4.1, 4.95, 5.45, 7.55, ZU, ZU + 0.05, 'metal', 0x4a4b4d);

  // ---------- Back facade ----------
  // The lot limit is z = D, so the frames stay flush with it
  for (const [a, b] of [[0.9, 2.9], [3.5, 5.5], [6.1, 8.1]]) {
    ventana('fondo', a, b, 3.6, 4.8, D - 0.001, {vidrio: 0x49575c, marco: 0x8d9092, nx: 2, saliente: 0.001});
  }
  ventana('fondo', 0.9, 2.9, 1.0, 2.2, D - 0.001, {vidrio: 0x49575c, marco: 0x8d9092, nx: 2, saliente: 0.001});
  ventana('fondo', 6.1, 8.1, 1.0, 2.2, D - 0.001, {vidrio: 0x49575c, marco: 0x8d9092, nx: 2, saliente: 0.001});
  pano('fondo', 4.0, 5.0, 0, 2.15, D, 'metal', 0x4a4b4d);
}
