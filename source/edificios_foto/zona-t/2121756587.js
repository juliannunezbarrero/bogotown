export const medidas = { ancho: 18.1, fondo: 22.4, alto: 20.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb9714c, ST = 0xcfc3a3, ST2 = 0xc2b592, TR = 0xd6caa8, JO = 0xa79b7c;
  const DK = 0x25282a, GL = 0x5d6c74, ROOF = 0x8d8a83, WOOD = 0x3d2c23;
  const G = 3.8, F = 2.85, T = G + 4 * F, R = 18.1, P = 18.9;
  const ZB = 22.0;

  // box standing out a distance d from a wall plane
  const bx = (cara, a0, a1, y0, y1, p, d, m, c) => {
    if (cara === 'frente') caja(a0, a1, y0, y1, p - d, p, m, c);
    else if (cara === 'fondo') caja(a0, a1, y0, y1, p, p + d, m, c);
    else if (cara === 'der') caja(p, p + d, y0, y1, a0, a1, m, c);
    else caja(p - d, p, y0, y1, a0, a1, m, c);
  };
  const off = (cara, p, d) => (cara === 'frente' || cara === 'izq') ? p - d : p + d;

  // window with stone surround and stepped sill
  const win = (cara, a0, a1, y0, y1, p, nx) => {
    bx(cara, a0 - 0.15, a1 + 0.15, y0 - 0.05, y1 + 0.16, p, 0.07, 'concreto', TR);
    ventana(cara, a0, a1, y0, y1, off(cara, p, 0.075), {vidrio: GL, marco: DK, grosor: 0.07, saliente: 0.04, nx: nx || 2, ny: 1});
    bx(cara, a0 - 0.26, a1 + 0.26, y0 - 0.17, y0 - 0.04, p, 0.22, 'concreto', TR);
    bx(cara, a0 - 0.17, a1 + 0.17, y0 - 0.3, y0 - 0.17, p, 0.13, 'concreto', ST2);
  };

  // ---------- MASSING ----------
  // ground floor (stone)
  caja(0, 5.2, 0, G, 0.6, ZB, 'concreto', ST);
  caja(5.2, 12.8, 0, G, 0.4, ZB, 'concreto', ST);
  caja(12.8, 14.6, 0, G, 0.55, ZB, 'concreto', ST);
  // brick storeys
  caja(0, 15, G, T, 1.6, ZB, 'ladrillo', BR);
  caja(0, 5.2, G, T, 0.6, 1.6, 'ladrillo', BR);
  caja(6.6, 12.8, G, T, 0.3, 1.6, 'ladrillo', BR);
  // stone top storey
  caja(0, 15, T, R, 1.6, ZB, 'concreto', ST);
  caja(0, 5.2, T, R, 0.6, 1.6, 'concreto', ST);
  caja(6.6, 12.8, T, R, 0.3, 1.6, 'concreto', ST);
  // recessed stone strip between the two brick wings
  caja(5.2, 6.6, G, P, 1.5, 1.75, 'concreto', ST);
  // stone corner tower, higher than the rest
  caja(12.8, 14.6, G, 19.5, 0.55, 3.2, 'concreto', ST);
  caja(12.7, 14.72, 19.3, 19.62, 0.43, 3.3, 'concreto', TR);

  // stone joints
  for (let y = 0.45; y < 19.2; y += 0.45) {
    if (y > 3.1) pano('frente', 12.82, 14.58, y, y + 0.025, 0.54, 'liso', JO);
    pano('der', 0.57, 1.58, y, y + 0.025, 14.61, 'liso', JO);
    if (y > G) pano('frente', 5.22, 6.58, y, y + 0.025, 1.49, 'liso', JO);
  }
  for (let y = T + 0.7; y < R; y += 0.45) {
    pano('frente', 0.02, 5.18, y, y + 0.02, 0.592, 'liso', JO);
    pano('frente', 6.62, 12.78, y, y + 0.02, 0.292, 'liso', JO);
    pano('der', 1.62, 21.98, y, y + 0.02, 15.008, 'liso', JO);
  }

  // ---------- CORNICES ----------
  const band = (y0, y1, d, c, conDer) => {
    caja(0, 5.2 + d, y0, y1, 0.6 - d, 0.65, 'concreto', c);
    caja(5.2, 5.2 + d, y0, y1, 0.65, 1.5, 'concreto', c);
    caja(6.6 - d, 12.8 + d, y0, y1, 0.3 - d, 0.35, 'concreto', c);
    caja(6.6 - d, 6.6, y0, y1, 0.35, 1.5, 'concreto', c);
    caja(12.8, 12.8 + d, y0, y1, 0.35, 0.56, 'concreto', c);
    caja(0, 15, y0, y1, ZB, ZB + d, 'concreto', c);
    if (conDer) {
      caja(15, 15 + d, y0, y1, 1.6 - d, ZB + d, 'concreto', c);
      caja(14.6, 15, y0, y1, 1.6 - d, 1.6, 'concreto', c);
    }
  };
  band(G - 0.05, G + 0.17, 0.2, TR, true);
  band(G - 0.22, G - 0.05, 0.1, ST2, true);
  caja(14.6, 15, G - 0.22, G, 1.6, ZB, 'concreto', ST2);
  band(T + 0.02, T + 0.2, 0.2, TR, true);
  band(T - 0.18, T + 0.02, 0.1, ST2, true);

  // ---------- PARAPETS AND ROOF ----------
  techo(0.2, 14.7, 1.7, 21.8, R + 0.02, 'concreto', ROOF);
  caja(0, 5.2, R, P, 0.6, 0.8, 'concreto', ST);
  caja(5.0, 5.2, R, P, 0.8, 1.7, 'concreto', ST);
  caja(6.6, 12.8, R, P, 0.3, 0.5, 'concreto', ST);
  caja(6.6, 6.8, R, P, 0.5, 1.7, 'concreto', ST);
  caja(0, 0.2, R, P, 0.8, ZB, 'concreto', ST);
  caja(0.2, 15, R, P, 21.8, ZB, 'concreto', ST);
  caja(14.6, 15, R, P, 1.6, 1.8, 'concreto', ST);
  band(P - 0.25, P + 0.05, 0.16, TR, false);
  band(P - 0.42, P - 0.25, 0.08, ST2, false);
  caja(5.2, 6.6, P - 0.25, P + 0.05, 1.38, 1.5, 'concreto', TR);

  // right side parapet with its gentle central arch
  caja(14.75, 15, R, P - 0.3, 1.6, ZB, 'concreto', ST);
  const arch = z => {
    if (z < 5.5 || z > 18.5) return P;
    const s = Math.sin(Math.PI * (z - 5.5) / 13);
    return P + 0.85 * s * s;
  };
  const N = 28;
  for (let i = 0; i < N; i++) {
    const z0 = 1.6 + (ZB - 1.6) * i / N, z1 = 1.6 + (ZB - 1.6) * (i + 1) / N;
    const h0 = arch(z0), h1 = arch(z1), b = P - 0.3;
    cuad([15, b, z0], [15, b, z1], [15, h1, z1], [15, h0, z0], 'concreto', ST);
    cuad([14.75, b, z0], [14.75, b, z1], [14.75, h1, z1], [14.75, h0, z0], 'concreto', ST2);
    cuad([15.16, h0 - 0.26, z0], [15.16, h1 - 0.26, z1], [15.16, h1, z1], [15.16, h0, z0], 'concreto', TR);
    cuad([15, h0 - 0.26, z0], [15, h1 - 0.26, z1], [15.16, h1 - 0.26, z1], [15.16, h0 - 0.26, z0], 'concreto', ST2);
    cuad([14.75, h0, z0], [14.75, h1, z1], [15.16, h1, z1], [15.16, h0, z0], 'concreto', TR);
  }
  cuad([15, P - 0.26, 1.6], [15.16, P - 0.26, 1.6], [15.16, P, 1.6], [15, P, 1.6], 'concreto', TR);
  cuad([15, P - 0.26, ZB], [15.16, P - 0.26, ZB], [15.16, P, ZB], [15, P, ZB], 'concreto', TR);

  // rooftop stair / lift core, vents
  caja(5, 8.6, R, 20.35, 10, 14, 'concreto', ST2);
  caja(4.9, 8.7, 20.35, 20.5, 9.9, 14.1, 'concreto', ROOF);
  pano('frente', 6.2, 7.1, R + 0.05, 20.1, 9.98, 'metal', 0x55595a);
  caja(10.5, 12, R, 19.1, 15, 16.6, 'metal', 0x9a9d9c);
  caja(13.1, 13.35, 19.6, 20.05, 2.6, 2.85, 'metal', 0x3b3b3b);
  caja(13.02, 13.43, 20.05, 20.13, 2.52, 2.93, 'metal', 0x3b3b3b);

  // ---------- UPPER WINDOWS ----------
  for (let j = 0; j < 5; j++) {
    const y = G + j * F, y0 = y + 0.68, y1 = y + 2.3;
    // main facade
    win('frente', 1.0, 2.2, y0, y1, 0.6);
    win('frente', 3.2, 4.4, y0, y1, 0.6);
    win('frente', 7.05, 8.25, y0, y1, 0.3);
    win('frente', 8.85, 10.05, y0, y1, 0.3);
    // small paired slot windows
    bx('frente', 10.6, 11.9, y + 1.48, y + 1.98, 0.3, 0.05, 'concreto', TR);
    ventana('frente', 10.7, 11.2, y + 1.57, y + 1.9, 0.245, {vidrio: GL, marco: DK, grosor: 0.05, saliente: 0.03});
    ventana('frente', 11.3, 11.8, y + 1.57, y + 1.9, 0.245, {vidrio: GL, marco: DK, grosor: 0.05, saliente: 0.03});

    // right side: big corner window turning onto the front
    bx('der', 1.6, 4.55, y0 - 0.05, y1 + 0.18, 15, 0.07, 'concreto', TR);
    caja(14.6, 15.07, y0 - 0.05, y1 + 0.18, 1.53, 1.6, 'concreto', TR);
    ventana('der', 1.6, 4.35, y0, y1, 15.075, {vidrio: GL, marco: DK, grosor: 0.08, saliente: 0.04, nx: 3, ny: 1});
    ventana('frente', 14.64, 15.07, y0, y1, 1.525, {vidrio: GL, marco: DK, grosor: 0.06, saliente: 0.03});
    caja(14.6, 15.3, y0 - 0.18, y0 - 0.04, 1.32, 4.75, 'concreto', TR);
    caja(14.6, 15.18, y0 - 0.33, y0 - 0.18, 1.43, 4.63, 'concreto', ST2);
    // right side: regular columns
    const zs = [7.9, 12.2, 16.4, 20.4];
    for (let k = 0; k < 4; k++) win('der', zs[k] - 0.75, zs[k] + 0.75, y0, y1, 15);
    // back
    const xs = [2.2, 5.6, 9.2, 12.6];
    for (let k = 0; k < 4; k++) win('fondo', xs[k] - 0.6, xs[k] + 0.6, y0, y1, ZB);
  }

  // ---------- GROUND FLOOR, MAIN FACADE ----------
  // plinths
  caja(7.8, 12.8, 0, 0.5, 0.32, 0.4, 'concreto', ST2);
  // left wing: steps, door and brick planter
  caja(0.5, 3.1, 0, 0.18, -1.0, 0.6, 'ladrillo', 0x9c5a41);
  caja(0.5, 3.1, 0.18, 0.36, -0.6, 0.6, 'ladrillo', 0x9c5a41);
  caja(0.5, 3.1, 0.36, 0.54, -0.2, 0.6, 'ladrillo', 0x9c5a41);
  caja(3.1, 5.1, 0, 0.95, -0.8, 0.6, 'ladrillo', 0xa8644a);
  caja(3.25, 4.95, 0.95, 1.35, -0.65, 0.5, 'liso', 0x3f5a2c);
  bx('frente', 0.75, 2.85, 0.54, 3.15, 0.6, 0.07, 'concreto', TR);
  ventana('frente', 0.9, 2.7, 0.54, 3.0, 0.525, {vidrio: 0x36424a, marco: WOOD, grosor: 0.1, saliente: 0.04, nx: 2, ny: 1});
  win('frente', 3.4, 4.8, 1.75, 3.0, 0.6);

  // segmental arch helper on a front plane
  const arco = (x0, x1, y, h, z, m, c) => {
    const n = 8;
    for (let i = 0; i < n; i++) {
      const t0 = i / n, t1 = (i + 1) / n;
      const f = t => y + h * Math.sqrt(Math.max(0, 1 - (2 * t - 1) * (2 * t - 1)));
      const a = x0 + (x1 - x0) * t0, b = x0 + (x1 - x0) * t1;
      cuad([a, y, z], [b, y, z], [b, f(t1), z], [a, f(t0), z], m, c);
    }
  };
  // garage with arched glazing above
  pano('frente', 5.35, 7.65, 0, 2.05, 0.385, 'liso', WOOD);
  for (let i = 0; i <= 8; i++) {
    const x = 5.35 + i * 0.275;
    caja(x, x + 0.06, 0, 2.05, 0.34, 0.4, 'liso', 0x2b1f19);
  }
  caja(5.3, 7.7, 2.05, 2.17, 0.3, 0.4, 'concreto', TR);
  arco(5.28, 7.72, 2.85, 0.6, 0.388, 'concreto', TR);
  arco(5.4, 7.6, 2.85, 0.48, 0.375, 'vidrio', 0x8b9da3);
  ventana('frente', 5.4, 7.6, 2.2, 2.87, 0.385, {vidrio: 0x8b9da3, marco: DK, grosor: 0.05, saliente: 0.03, nx: 4, ny: 1});
  // restaurant windows
  win('frente', 8.3, 10.0, 1.0, 2.75, 0.4, 3);
  win('frente', 10.7, 12.4, 1.0, 2.75, 0.4, 3);

  // arched hotel entrance in the stone tower
  pano('frente', 13.0, 14.4, 0, 2.3, 0.535, 'concreto', TR);
  arco(13.0, 14.4, 2.3, 0.7, 0.535, 'concreto', TR);
  pano('frente', 13.15, 14.25, 0, 2.3, 0.52, 'liso', 0x2c2723);
  arco(13.15, 14.25, 2.3, 0.55, 0.52, 'vidrio', 0x3c474c);
  ventana('frente', 13.2, 14.2, 0.05, 2.25, 0.515, {vidrio: 0x38444a, marco: WOOD, grosor: 0.08, saliente: 0.04, nx: 2, ny: 1});

  // hotel emblem and name
  aviso('frente', 12.95, 14.45, 4.3, 4.56, 0.525, 'MORRISON HOTEL', {fondo: ST, tinta: 0x2e2b27});
  for (let i = 0; i < 3; i++) {
    const cx = 13.7 + (i - 1) * 0.12, cy = 4.92, z = 0.525 - i * 0.003;
    cuad([cx - 0.12, cy, z], [cx, cy - 0.24, z], [cx + 0.12, cy, z], [cx, cy + 0.24, z], 'liso', i === 1 ? 0x57524a : 0x2e2b27);
  }

  // ---------- GROUND FLOOR, RIGHT SIDE ----------
  caja(14.6, 14.68, 0, 0.5, 5.2, 14.9, 'concreto', ST2);
  // service openings under the corner windows
  bx('der', 1.9, 5.0, 0, 3.0, 14.6, 0.06, 'concreto', TR);
  pano('der', 2.05, 3.4, 0, 2.85, 14.67, 'liso', 0x4a4138);
  pano('der', 3.5, 4.85, 0, 2.85, 14.67, 'liso', 0x4a4138);
  // stone piers and windows
  for (let k = 0; k < 4; k++) {
    const z = 5.3 + k * 3.1;
    bx('der', z, z + 0.45, 0, G - 0.22, 14.6, 0.16, 'concreto', TR);
  }
  win('der', 6.4, 7.9, 1.0, 2.8, 14.6);
  win('der', 9.5, 11.0, 1.0, 2.8, 14.6);
  win('der', 12.4, 14.0, 1.0, 2.8, 14.6);

  // restaurant terrace
  caja(14.6, 18.0, 0, 0.36, 16.2, 20, 'ladrillo', 0x8f5a45);
  caja(14.6, 17.4, 0, 0.12, 15.0, 16.2, 'ladrillo', 0x8f5a45);
  caja(14.6, 17.4, 0.12, 0.24, 15.4, 16.2, 'ladrillo', 0x8f5a45);
  ventana('der', 15.1, 16.4, 0.24, 2.7, 14.62, {vidrio: 0x3a464b, marco: WOOD, grosor: 0.1, nx: 2, ny: 1});
  ventana('der', 16.7, 19.9, 0.4, 2.7, 14.62, {vidrio: 0x46545a, marco: WOOD, grosor: 0.08, nx: 4, ny: 2});
  ventana('der', 20.3, 21.6, 0.9, 2.7, 14.62, {vidrio: GL, marco: DK, nx: 2, ny: 1});
  // planters around the terrace
  caja(17.45, 18.0, 0.36, 0.8, 16.3, 20, 'concreto', 0x8e8b84);
  caja(17.5, 17.95, 0.8, 1.45, 16.4, 19.9, 'liso', 0x456330);
  baranda('frente', 16.4, 17.4, 0.36, 16.25, {alto: 0.9, color: 0xa3342b, cada: 0.2});

  // curved light-grey awning
  const AW = 0xc9cbca, pts = [[14.6, 3.5], [15.6, 3.42], [16.5, 3.22], [17.3, 2.92], [17.95, 2.5]];
  for (let i = 0; i < 4; i++) {
    const [xa, ya] = pts[i], [xb, yb] = pts[i + 1];
    cuad([xa, ya, 15], [xb, yb, 15], [xb, yb, 20], [xa, ya, 20], 'liso', AW);
    cuad([xa, 2.5, 15], [xb, 2.5, 15], [xb, yb, 15], [xa, ya, 15], 'liso', 0xb6b9b8);
    cuad([xa, 2.5, 20], [xb, 2.5, 20], [xb, yb, 20], [xa, ya, 20], 'liso', 0xb6b9b8);
  }
  caja(17.88, 17.98, 2.28, 2.52, 15, 20, 'liso', AW);
  caja(17.88, 17.97, 0, 2.3, 15.02, 15.11, 'metal', 0x4a4d4e);
  caja(17.88, 17.97, 0.36, 2.3, 17.45, 17.54, 'metal', 0x4a4d4e);
  caja(17.88, 17.97, 0.36, 2.3, 19.88, 19.97, 'metal', 0x4a4d4e);

  // projecting restaurant sign
  caja(15, 15.2, 4.4, 4.46, 14.18, 14.24, 'metal', DK);
  caja(15.15, 15.95, 4.1, 4.75, 14.16, 14.26, 'liso', 0xeeeae2);
  aviso('frente', 15.18, 15.92, 4.2, 4.65, 14.15, 'Cocina', {fondo: 0xeeeae2, tinta: 0x8c2f2a});
  aviso('fondo', 15.18, 15.92, 4.2, 4.65, 14.27, 'Cocina', {fondo: 0xeeeae2, tinta: 0x8c2f2a});

  // ---------- GROUND FLOOR, BACK ----------
  win('fondo', 1.5, 2.9, 1.1, 2.8, ZB);
  win('fondo', 8.5, 9.9, 1.1, 2.8, ZB);
  win('fondo', 11.9, 13.3, 1.1, 2.8, ZB);
  bx('fondo', 4.9, 6.3, 0, 2.5, ZB, 0.05, 'concreto', TR);
  pano('fondo', 5.05, 6.15, 0, 2.35, ZB + 0.06, 'metal', 0x4b4f50);
}
