export const medidas = { ancho: 11.1, fondo: 19.8, alto: 9.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 11.1, BRICK = 0xb5714f, SOLD = 0xa56243, CONC = 0x9a9a8b, JOINT = 0x7c7d71;
  const BLACK = 0x1b1c1f, WHITE = 0xdcdad3, ROOF = 0x85827b, GLASS = 0x8996a0, SIDE = 0xa9a69c;
  const S = 2.35;            // underside of the overhanging upper floors
  const ZL = 0.2, ZR = 0.1;  // facade planes: left wing, right wing (concrete strip at 0)
  const ZB = 15;             // back of the main volume
  const G = 1.4;             // recessed ground floor plane

  // ---------- main volumes ----------
  caja(0, W, 0, S + 0.05, G, ZB, 'liso', WHITE);
  caja(0, 4.85, S, 7.9, ZL, ZB, 'ladrillo', BRICK);
  caja(6.2, W, S, 8.75, ZR, ZB, 'ladrillo', BRICK);
  caja(4.85, 6.2, S, 9.25, 0, 1.6, 'concreto', CONC);
  caja(4.85, 6.2, S, 8.75, 1.6, ZB, 'ladrillo', BRICK);
  // rear single-storey volume with terrace
  caja(0, W, 0, 2.9, ZB, 19.8, 'ladrillo', BRICK);
  techo(0.05, W - 0.05, ZB, 19.75, 2.92, 'concreto', ROOF);

  // soffits
  cuad([0, S, ZL], [4.85, S, ZL], [4.85, S, G], [0, S, G], 'liso', WHITE);
  cuad([4.85, S, 0], [6.2, S, 0], [6.2, S, G], [4.85, S, G], 'liso', WHITE);
  cuad([6.2, S, ZR], [W, S, ZR], [W, S, G], [6.2, S, G], 'liso', WHITE);

  // ---------- roofs and parapets ----------
  techo(0.15, 4.85, ZL + 0.15, ZB - 0.15, 7.92, 'concreto', ROOF);
  techo(4.85, W - 0.15, 1.6, ZB - 0.15, 8.77, 'concreto', ROOF);
  caja(0, 4.85, 7.9, 8.3, ZL, ZL + 0.15, 'ladrillo', BRICK);
  caja(0, 0.15, 7.9, 8.3, ZL + 0.15, ZB, 'ladrillo', BRICK);
  caja(0.15, 4.85, 7.9, 8.3, ZB - 0.15, ZB, 'ladrillo', BRICK);
  caja(6.2, W, 8.75, 9.2, ZR, ZR + 0.15, 'ladrillo', BRICK);
  caja(W - 0.15, W, 8.75, 9.2, ZR + 0.15, ZB, 'ladrillo', BRICK);
  caja(4.85, 5, 8.75, 9.2, 1.6, ZB, 'ladrillo', BRICK);
  caja(5, W - 0.15, 8.75, 9.2, ZB - 0.15, ZB, 'ladrillo', BRICK);
  // pale wall rising above the right edge
  caja(W - 0.2, W, 8.75, 9.8, 0.7, 4.2, 'liso', 0xb9b2aa);
  // skylight and chimney
  caja(1.6, 3.4, 7.9, 8.35, 7, 9.5, 'metal', 0x9a9c9c);
  techo(1.7, 3.3, 7.1, 9.4, 8.37, 'vidrio', GLASS);
  caja(7.4, 8.3, 8.75, 9.6, 9.5, 10.3, 'ladrillo', SOLD);

  // soldier courses along the parapets
  caja(0, 4.85, 8.08, 8.31, ZL - 0.02, ZL + 0.05, 'ladrillo', SOLD);
  caja(6.2, W, 8.98, 9.21, ZR - 0.02, ZR + 0.05, 'ladrillo', SOLD);

  // concrete strip joints
  for (let k = 1; k < 8; k++) {
    const y = S + k * 0.862;
    pano('frente', 4.85, 6.2, y, y + 0.025, -0.006, 'liso', JOINT);
  }

  // ---------- left wing windows ----------
  const zl = ZL;
  ventana('frente', 0.95, 4.2, 6.2, 7.3, zl, {vidrio: 0xaab6be, marco: BLACK, nx: 4, ny: 1});
  ventana('frente', 0.95, 4.2, 3.4, 4.6, zl, {vidrio: 0x7d8b96, marco: BLACK, nx: 4, ny: 1});
  pano('frente', 0.85, 4.3, 7.31, 7.53, zl - 0.012, 'ladrillo', SOLD);
  pano('frente', 0.85, 4.3, 4.61, 4.83, zl - 0.012, 'ladrillo', SOLD);

  // branch-like metalwork over the lower left window
  const bars = [
    [0.0, 0.15, 0.30, 0.95], [0.05, 0.85, 0.36, 0.05], [0.16, 0.05, 0.55, 0.70],
    [0.22, 0.95, 0.62, 0.35], [0.40, 0.05, 0.60, 0.95], [0.48, 0.55, 0.98, 0.10],
    [0.55, 0.15, 0.98, 0.80], [0.70, 0.95, 0.88, 0.05], [0.0, 0.50, 0.24, 0.62],
    [0.66, 0.05, 0.99, 0.50]
  ];
  for (const b of bars) {
    const xa = 1.0 + b[0] * 3.15, ya = 3.45 + b[1] * 1.1;
    const xb = 1.0 + b[2] * 3.15, yb = 3.45 + b[3] * 1.1;
    const dx = xb - xa, dy = yb - ya, L = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / L * 0.014, ny = dx / L * 0.014, z = zl - 0.055;
    cuad([xa - nx, ya - ny, z], [xb - nx, yb - ny, z], [xb + nx, yb + ny, z], [xa + nx, ya + ny, z], 'metal', BLACK);
  }

  // pale brick patch and ventilation grilles
  pano('frente', 0.3, 1.2, 5.35, 5.85, zl - 0.012, 'ladrillo', 0xd0a48c);
  for (const y of [5.4, 2.72]) {
    caja(3.8, 4.22, y, y + 0.24, zl - 0.03, zl + 0.02, 'metal', BLACK);
    for (let k = 0; k < 3; k++)
      pano('frente', 3.84, 4.18, y + 0.045 + k * 0.065, y + 0.065 + k * 0.065, zl - 0.036, 'metal', 0x4a4a4a);
  }

  // ---------- right wing windows, unequal panes with blinds ----------
  function wide(x0, x1, y0, y1) {
    const w = x1 - x0, c = [x0, x0 + w * 0.2, x0 + w * 0.77, x1];
    for (let i = 0; i < 3; i++)
      ventana('frente', c[i], c[i + 1], y0, y1, ZR, {vidrio: 0x99a3aa, marco: BLACK, grosor: 0.05, nx: 1, ny: 1});
    const n = 12, h = (y1 - y0 - 0.14) / n;
    for (let i = 0; i < 3; i++)
      for (let k = 0; k < n; k++) {
        const y = y0 + 0.07 + k * h;
        pano('frente', c[i] + 0.06, c[i + 1] - 0.06, y + h * 0.3, y + h * 0.75, ZR - 0.045, 'liso', 0xb4b9bc);
      }
    const m = x0 + w * 0.485;
    pano('frente', m - 0.012, m + 0.012, y0 + 0.05, y1 - 0.05, ZR - 0.052, 'metal', 0x55595c);
    pano('frente', x0, x1 + 0.1, y1 + 0.01, y1 + 0.23, ZR - 0.012, 'ladrillo', SOLD);
  }
  wide(6.25, 10.15, 6.3, 8.0);
  wide(6.25, 10.25, 3.2, 4.9);
  aviso('frente', 7.95, 8.5, 4.05, 4.45, ZR - 0.07, 'SE VENDE', {fondo: 0xf0eeea, tinta: 0x8a3a35});

  // house number
  aviso('frente', 4.95, 5.55, 2.6, 2.8, -0.02, '104 A 45', {fondo: 0x1f4a3c, tinta: 0xf0f0ea});

  // ---------- recessed ground floor ----------
  caja(0, 0.3, 0, S, ZL, G, 'liso', WHITE);
  caja(W - 0.3, W, 0, S, ZR, G, 'ladrillo', BRICK);
  pano('izq', ZR, G, 0, S, W - 0.31, 'liso', WHITE);

  // black panelled garage door
  caja(0.45, 4.9, 0, 2.25, G - 0.06, G + 0.02, 'metal', BLACK);
  rejilla(0.5, 4.85, 0.08, 2.2, 8, 4, (a0, a1, y0, y1) => {
    caja(a0, a1, y0, y1, G - 0.09, G - 0.05, 'metal', 0x2a2b2f);
  }, {margenX: 0.05, margenY: 0.05});

  // entrance door with side glass
  caja(8.85, 10.45, 0, 2.25, G - 0.06, G + 0.02, 'metal', BLACK);
  caja(8.95, 9.85, 0.05, 2.15, G - 0.09, G - 0.05, 'metal', 0x2a2b2f);
  ventana('frente', 9.9, 10.4, 0.1, 2.15, G - 0.06, {vidrio: 0x3d464d, marco: BLACK, grosor: 0.04, nx: 1, ny: 3});
  caja(9.7, 9.76, 0.9, 1.2, G - 0.13, G - 0.08, 'metal', 0xb0b0b0);

  // brick planter with shrubs
  caja(5.15, 8.6, 0, 0.32, 0.5, G, 'ladrillo', BRICK);
  for (let k = 0; k < 8; k++) {
    const x = 5.22 + k * 0.415, h = 0.72 + ((k * 3) % 4) * 0.06;
    caja(x, x + 0.4, 0.3, h, 0.6 + (k % 2) * 0.06, 1.3, 'liso', k === 0 || k === 7 ? 0xb0a63c : 0x7f8b72);
  }

  // ---------- sides: party walls with slab lines ----------
  pano('der', ZR + 0.02, ZB, S, 9.18, W - 0.0, 'liso', SIDE);
  for (const y of [2.75, 5.65]) {
    pano('izq', ZL, ZB, y, y + 0.22, 0, 'concreto', CONC);
  }

  // ---------- back ----------
  for (const y of [3.75, 6.3]) {
    ventana('fondo', 0.95, 4.2, y, y + 1.25, ZB, {vidrio: GLASS, marco: BLACK, nx: 4, ny: 1});
    ventana('fondo', 6.3, 10.1, y, y + 1.4, ZB, {vidrio: GLASS, marco: BLACK, nx: 3, ny: 1});
  }
  ventana('fondo', 1, 4.6, 0.3, 2.3, 19.74, {vidrio: GLASS, marco: BLACK, nx: 3, ny: 1, saliente: 0.05});
  caja(1, 4.6, 0.22, 0.3, 19.7, 19.8, 'concreto', CONC);
  pano('fondo', 1.05, 4.55, 0.35, 2.25, 19.8, 'vidrio', GLASS);
  pano('fondo', 6.6, 7.6, 0, 2.2, 19.8, 'metal', BLACK);
  baranda('fondo', 0.1, W - 0.1, 2.9, 19.7, {alto: 0.95, color: BLACK, cada: 0.25});
}
