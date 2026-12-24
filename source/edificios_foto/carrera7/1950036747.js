// NOTE: the photos show no enclosed building on this lot. Between the marks there is a painted
// site hoarding about 3 m high, with a dark gate and tall framed sign panels standing behind it.
// The brick blocks and towers in view stand further back, on other lots, so they are not modelled.
// No windows are visible: the only 'vidrio' is the dark green half of the sign panels, whose real
// material is uncertain, so the "almost no glass" check may still flag this module.
// The gate position is a compromise (the marks disagree between photos). Sides and back are inferred.
export const medidas = { ancho: 10, fondo: 22.1, alto: 7.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10, D = 22.1, H = 3.0;
  const GRIS = 0x55585a, OSCURO = 0x26282b, NEGRO = 0x151618, CLARO = 0xb9bcbc;
  const MEDIO = 0x83878a, ROSA = 0xb98a90, ROJO = 0xc24a50, ACERO = 0x2b2e30;
  const G0 = 5.0, G1 = 9.7; // dark gate

  // ---------- open lot and perimeter hoarding ----------
  caja(0, W, 0, 0.08, 0.05, D, 'concreto', 0x77736a);
  caja(0, G0, 0, H, 0.05, 0.17, 'liso', GRIS);
  caja(G1, W, 0, H, 0.05, 0.17, 'liso', GRIS);
  caja(G0, G1, 0, H - 0.06, 0.10, 0.17, 'metal', OSCURO);
  caja(0, 0.12, 0, H, 0.17, D, 'liso', GRIS);
  caja(W - 0.12, W, 0, H, 0.17, D, 'liso', GRIS);
  caja(0.12, W - 0.12, 0, H, D - 0.12, D, 'liso', GRIS);

  // top capping
  caja(0, G0, H, H + 0.05, 0.03, 0.19, 'metal', ACERO);
  caja(G1, W, H, H + 0.05, 0.03, 0.19, 'metal', ACERO);
  caja(G0, G1, H - 0.06, H + 0.02, 0.05, 0.19, 'metal', NEGRO);
  caja(0, 0.12, H, H + 0.05, 0.19, D, 'metal', ACERO);
  caja(W - 0.12, W, H, H + 0.05, 0.19, D, 'metal', ACERO);
  caja(0.12, W - 0.12, H, H + 0.05, D - 0.12, D, 'metal', ACERO);

  // posts and rails on the inner side
  for (let i = 0; i <= 4; i++) {
    const x = 0.15 + i * 2.4;
    caja(x, x + 0.08, 0.08, H, 0.17, 0.25, 'metal', ACERO);
    caja(x, x + 0.08, 0.08, H, D - 0.20, D - 0.12, 'metal', ACERO);
  }
  for (let i = 1; i < 9; i++) {
    const z = i * 2.45;
    caja(0.12, 0.20, 0.08, H, z, z + 0.08, 'metal', ACERO);
    caja(W - 0.20, W - 0.12, 0.08, H, z, z + 0.08, 'metal', ACERO);
  }
  for (const y of [0.8, 2.2]) {
    caja(0.12, W - 0.12, y, y + 0.07, 0.17, 0.22, 'metal', ACERO);
  }

  // sheet joints
  for (let i = 1; i <= 4; i++) {
    const x = i * 1.22;
    pano('frente', x - 0.012, x + 0.012, 0, H, 0.045, 'liso', 0x3b3d40);
  }
  for (let i = 1; i < 18; i++) {
    const z = i * 1.22;
    pano('izq', z - 0.012, z + 0.012, 0, H, -0.004, 'liso', 0x3b3d40);
    pano('der', z - 0.012, z + 0.012, 0, H, W + 0.004 - 0.004, 'liso', 0x3b3d40);
  }

  // gate: jambs, leaves and ribs
  caja(G0 - 0.05, G0 + 0.05, 0, H, 0.04, 0.17, 'metal', NEGRO);
  caja(G1 - 0.05, G1 + 0.05, 0, H, 0.04, 0.17, 'metal', NEGRO);
  for (let i = 1; i < 12; i++) {
    const x = G0 + (G1 - G0) * i / 12;
    const w = i === 6 ? 0.025 : 0.01;
    pano('frente', x - w, x + w, 0.05, H - 0.08, 0.096, 'metal', NEGRO);
  }

  // ---------- mural helpers ----------
  const trazo = (pts, w, z, color) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const [ax, ay] = pts[i], [bx, by] = pts[i + 1];
      const L = Math.sqrt((bx - ax) * (bx - ax) + (by - ay) * (by - ay)) || 1;
      const ux = (bx - ax) / L * w / 2, uy = (by - ay) / L * w / 2;
      cuad([ax - ux - uy, ay - uy + ux, z], [bx + ux - uy, by + uy + ux, z],
           [bx + ux + uy, by + uy - ux, z], [ax - ux + uy, ay - uy - ux, z], 'liso', color);
    }
  };
  const mancha = (cx, cy, rx, ry, z, color) => {
    const n = 12;
    const p = (k) => [cx + rx * Math.cos(k * 2 * Math.PI / n), cy + ry * Math.sin(k * 2 * Math.PI / n), z];
    for (let k = 0; k < n; k += 2) cuad([cx, cy, z], p(k), p(k + 1), p(k + 2), 'liso', color);
  };
  const hoja = (x, y, dx, dy, a, z, color) => {
    const L = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / L * a, ny = dx / L * a;
    cuad([x, y, z], [x + dx * 0.45 + nx, y + dy * 0.45 + ny, z], [x + dx, y + dy, z],
         [x + dx * 0.45 - nx, y + dy * 0.45 - ny, z], 'liso', color);
    trazo([[x + dx * 0.08, y + dy * 0.08], [x + dx * 0.88, y + dy * 0.88]], 0.025, z - 0.003, OSCURO);
  };

  // large leaves in greys and black
  const hojas = [
    [0.15, 0.3, 0.7, 1.0, 0.22, MEDIO], [0.2, 1.7, 0.65, 0.95, 0.2, NEGRO],
    [1.0, 2.15, -0.75, 0.3, 0.17, CLARO], [1.1, 0.2, 0.8, 0.45, 0.16, NEGRO],
    [1.3, 2.35, 0.9, 0.35, 0.16, MEDIO], [2.6, 2.85, 0.85, -0.35, 0.15, NEGRO],
    [3.5, 2.45, 0.8, 0.35, 0.16, MEDIO], [4.05, 0.15, 0.75, 0.55, 0.17, MEDIO],
    [2.4, 0.15, 0.9, 0.25, 0.13, MEDIO], [4.35, 2.0, 0.45, 0.8, 0.17, CLARO],
    [4.3, 1.1, 0.55, 0.6, 0.15, NEGRO]
  ];
  for (const [x, y, dx, dy, a, c] of hojas) hoja(x, y, dx, dy, a, 0.040, c);

  // pale lettering with black outline
  const letras = [
    [[0.75, 0.75], [0.75, 2.05], [1.2, 1.9], [1.15, 1.5], [0.8, 1.4], [1.3, 0.7]],
    [[2.0, 2.0], [1.55, 1.95], [1.55, 0.8], [2.05, 0.75]],
    [[1.6, 1.4], [1.95, 1.42]],
    [[2.35, 0.75], [2.35, 2.05], [2.75, 1.85], [2.4, 1.45], [2.85, 1.1], [2.35, 0.75]],
    [[3.3, 2.0], [3.05, 1.4], [3.3, 0.8], [3.6, 1.4], [3.3, 2.0]],
    [[3.8, 0.75], [4.1, 2.05], [4.45, 0.75]],
    [[3.95, 1.2], [4.3, 1.2]]
  ];
  for (const l of letras) trazo(l, 0.34, 0.032, NEGRO);
  for (const l of letras) trazo(l, 0.21, 0.026, CLARO);
  for (const l of letras) trazo(l.map(([x, y]) => [x + 0.03, y - 0.03]), 0.035, 0.020, MEDIO);
  mancha(0.45, 1.45, 0.22, 0.24, 0.031, ROSA);
  mancha(0.45, 1.45, 0.14, 0.16, 0.025, GRIS);
  mancha(4.65, 0.85, 0.16, 0.18, 0.031, ROSA);

  // gate graffiti: small emblem and red-outlined bubble lettering
  const zg = 0.090;
  trazo([[5.45, 1.35], [5.75, 1.35], [5.75, 1.75], [5.45, 1.75], [5.45, 1.35]], 0.035, zg, 0x8b8f92);
  trazo([[5.42, 1.85], [5.5, 2.05], [5.6, 1.9], [5.7, 2.05], [5.78, 1.85]], 0.035, zg, 0xa08a50);
  trazo([[5.5, 1.2], [5.6, 1.05], [5.7, 1.2]], 0.03, zg, 0x8b8f92);

  const globos = [
    [6.65, 1.45, 0.50, 0.68], [7.35, 1.55, 0.46, 0.62],
    [8.05, 1.45, 0.48, 0.64], [8.75, 1.55, 0.48, 0.62]
  ];
  for (const [x, y, a, b] of globos) mancha(x, y, a, b, zg, ROJO);
  for (const [x, y, a, b] of globos) mancha(x, y, a - 0.08, b - 0.08, zg - 0.006, 0x7f8d90);
  const rojas = [
    [[6.9, 1.8], [6.6, 1.9], [6.4, 1.45], [6.6, 1.05], [6.9, 1.15]],
    [[7.15, 1.1], [7.15, 1.95], [7.5, 1.8], [7.2, 1.5], [7.55, 1.1]],
    [[8.3, 1.85], [7.85, 1.8], [7.85, 1.05], [8.3, 1.05]],
    [[7.9, 1.45], [8.2, 1.45]],
    [[8.5, 1.95], [8.75, 1.5], [9.0, 1.95]],
    [[8.75, 1.5], [8.7, 1.05]]
  ];
  for (const l of rojas) trazo(l, 0.075, zg - 0.012, ROJO);

  // ---------- tall framed sign panels behind the hoarding ----------
  const panel = (x0, z) => {
    const x1 = x0 + 1.4, y0 = 3.75, y1 = 7.2, xm = (x0 + x1) / 2;
    caja(xm - 0.07, xm + 0.07, 0.08, y0 + 0.1, z - 0.07, z + 0.07, 'metal', ACERO);
    caja(xm - 0.3, xm + 0.3, 0.08, 0.2, z - 0.3, z + 0.3, 'concreto', 0x8a8780);
    // outer frame
    caja(x0, x0 + 0.06, y0, y1, z - 0.05, z + 0.05, 'metal', ACERO);
    caja(x1 - 0.06, x1, y0, y1, z - 0.05, z + 0.05, 'metal', ACERO);
    caja(x0, x1, y0, y0 + 0.06, z - 0.05, z + 0.05, 'metal', ACERO);
    caja(x0, x1, y1 - 0.06, y1, z - 0.05, z + 0.05, 'metal', ACERO);
    // inner panel, held by stubs at top and bottom
    const a = x0 + 0.17, b = x1 - 0.17, c = y0 + 0.2, d = y1 - 0.32;
    caja(a, b, c, d, z - 0.03, z + 0.03, 'metal', ACERO);
    caja(xm - 0.05, xm + 0.05, d, y1 - 0.06, z - 0.03, z + 0.03, 'metal', ACERO);
    caja(xm - 0.05, xm + 0.05, y0 + 0.06, c, z - 0.03, z + 0.03, 'metal', ACERO);
    // diagonal split: dark green above, beige below
    for (const q of [z - 0.037, z + 0.037]) {
      cuad([a, d, q], [b, d, q], [a + 0.1, c, q], [a, c, q], 'vidrio', 0x24443c);
      cuad([b - 0.01, d, q], [b, d, q], [b, c, q], [a + 0.1, c, q], 'liso', 0xb39f86);
    }
  };
  panel(1.0, 1.2);
  panel(7.3, 1.2);
}
