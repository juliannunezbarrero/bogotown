export const medidas = { ancho: 8, fondo: 15.2, alto: 8.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const X0 = 0.25, X1 = 7.95, ZF = 5, ZB = 15.12;
  const EAVE = 7.2, RISE = 0.8, XC = (X0 + X1) / 2, HALF = (X1 - X0) / 2;
  const arco = x => EAVE + RISE * Math.max(0, 1 - Math.pow((x - XC) / HALF, 2));
  const BLANCO = 0xc9cac4, CREMA = 0xb3a677, LADR = 0x8a4b3a, CONC = 0x8d8a82, OSC = 0x4a4b49;

  // ---------- Yard slab, joins the street fence to the warehouse ----------
  caja(0, 8, 0, 0.06, 0.02, 15.15, 'concreto', 0x8f8c85);

  // ---------- Warehouse body ----------
  caja(X0, X1, 0, EAVE, ZF, ZB, 'concreto', 0xa19e95);

  // Front: vertical cladding panels up to the arched roof line
  const cortes = [0.25, 1.44, 2.0, 2.66, 3.26, 3.92, 4.51, 5.21, 5.77, 6.5, 7.06, 7.95];
  for (let i = 0; i < cortes.length - 1; i++) {
    const a = cortes[i], b = cortes[i + 1], translucido = i % 2 === 1;
    for (let k = 0; k < 4; k++) {
      const xa = a + (b - a) * k / 4, xb = a + (b - a) * (k + 1) / 4;
      cuad([xa, 5.65, 4.96], [xb, 5.65, 4.96], [xb, arco(xb), 4.96], [xa, arco(xa), 4.96],
        translucido ? 'vidrio' : 'metal', translucido ? CREMA : BLANCO);
      cuad([xb, 5.6, 15.16], [xa, 5.6, 15.16], [xa, arco(xa), 15.16], [xb, arco(xb), 15.16],
        'metal', translucido ? CREMA : BLANCO);
    }
    if (i > 0) caja(a - 0.012, a + 0.012, 5.65, arco(a) - 0.05, 4.94, 4.97, 'metal', 0x9a9a92);
  }
  // Greyed lower band of the cladding
  for (let i = 3; i < 10; i++) {
    pano('frente', cortes[i], cortes[i + 1], 5.65, 6.15, 4.945,
      i % 2 ? 'vidrio' : 'metal', i % 2 ? 0x8f8a74 : 0xa9aba8);
  }

  // Brick band framed in concrete
  caja(0.5, 7.7, 4.4, 5.52, 4.93, 5.02, 'ladrillo', LADR);
  caja(0.25, 7.95, 5.52, 5.66, 4.85, 5.02, 'concreto', 0x65625c);
  caja(0.25, 7.95, 4.12, 4.4, 4.87, 5.02, 'concreto', CONC);
  caja(0.25, 0.5, 0, 5.52, 4.87, 5.02, 'concreto', CONC);
  caja(7.7, 7.95, 0, 5.52, 4.87, 5.02, 'concreto', CONC);
  caja(0.2, 0.3, 4.1, 7.25, 4.88, 5.02, 'metal', OSC);
  caja(7.9, 8, 4.1, 7.25, 4.88, 5.02, 'metal', OSC);

  // Ground level behind the fence: windows and roller gate (inferred)
  ventana('frente', 0.8, 2.4, 1.2, 3.4, ZF, {vidrio: 0x55636a, marco: 0x4b4e50, nx: 3, ny: 2});
  ventana('frente', 5.8, 7.4, 1.2, 3.4, ZF, {vidrio: 0x55636a, marco: 0x4b4e50, nx: 3, ny: 2});
  caja(2.7, 5.5, 0, 3.6, 4.95, 5.02, 'metal', 0x747a7c);
  for (let y = 0.3; y < 3.6; y += 0.3) caja(2.7, 5.5, y, y + 0.03, 4.93, 4.96, 'metal', 0x565b5d);

  // ---------- Vaulted roof ----------
  const N = 20, R0 = 0.15, R1 = 8;
  for (let i = 0; i < N; i++) {
    const a = R0 + (R1 - R0) * i / N, b = R0 + (R1 - R0) * (i + 1) / N;
    const ya = arco(a) + 0.04, yb = arco(b) + 0.04;
    cuad([a, ya, 4.8], [b, yb, 4.8], [b, yb, 15.2], [a, ya, 15.2], 'metal', i % 2 ? 0xa9aca9 : 0xb2b5b1);
    cuad([a, ya - 0.12, 4.8], [b, yb - 0.12, 4.8], [b, yb, 4.8], [a, ya, 4.8], 'metal', OSC);
    cuad([a, ya - 0.12, 4.8], [b, yb - 0.12, 4.8], [b, yb - 0.12, 4.98], [a, ya - 0.12, 4.98], 'metal', OSC);
    cuad([a, ya - 0.12, 15.2], [b, yb - 0.12, 15.2], [b, yb, 15.2], [a, ya, 15.2], 'metal', OSC);
    // Translucent roof sheets
    if (i % 5 === 2) {
      for (let k = 0; k < 3; k++) {
        const z = 6.2 + k * 3;
        cuad([a, ya + 0.015, z], [b, yb + 0.015, z], [b, yb + 0.015, z + 1.8], [a, ya + 0.015, z + 1.8], 'vidrio', 0xb9b28e);
      }
    }
  }
  // Eave gutters
  caja(0.13, 0.27, 7.08, 7.23, 4.8, 15.2, 'metal', 0x6b6d6b);
  caja(7.93, 8, 7.08, 7.23, 4.8, 15.2, 'metal', 0x6b6d6b);

  // Rods and small lamp on the roof edge
  for (const x of [0.28, 2.96, 5.64, 7.85]) {
    caja(x - 0.02, x + 0.02, arco(x) - 0.05, arco(x) + 0.48, 4.86, 4.9, 'metal', 0x3c3d3d);
  }
  caja(3.8, 3.83, arco(3.8) - 0.05, 8.22, 4.86, 4.9, 'metal', 0x77736c);
  caja(3.74, 3.89, 8.2, 8.34, 4.82, 4.94, 'metal', 0xa39a8e);

  // ---------- Side and back walls ----------
  for (let i = 0; i < 5; i++) {
    const z = ZF + i * 2.48;
    caja(0.18, 0.27, 0, 7.1, z, z + 0.2, 'concreto', CONC);
    caja(7.93, 8, 0, 7.1, z, z + 0.2, 'concreto', CONC);
  }
  for (let i = 0; i < 4; i++) {
    const a = 5.2 + i * 2.48, b = a + 2.28;
    pano('izq', a, b, 0.1, 5.5, 0.235, 'ladrillo', LADR);
    pano('izq', a, b, 5.6, 7.1, 0.235, 'metal', BLANCO);
    pano('der', a, b, 0.1, 5.5, 7.965, 'ladrillo', LADR);
    pano('der', a, b, 5.6, 7.1, 7.965, 'metal', BLANCO);
  }
  pano('fondo', 0.45, 7.75, 0.1, 5.5, 15.14, 'ladrillo', LADR);
  caja(X0, X1, 5.48, 5.62, 15.05, 15.19, 'concreto', CONC);

  // ---------- Low walls of the front yard ----------
  caja(0, 0.12, 0, 3, 0.05, 5.05, 'ladrillo', 0x81503f);
  caja(7.88, 8, 0, 3, 0.05, 5.05, 'ladrillo', 0x81503f);
  caja(0, 0.14, 3, 3.08, 0.05, 5.05, 'concreto', CONC);
  caja(7.86, 8, 3, 3.08, 0.05, 5.05, 'concreto', CONC);

  // ---------- Black corrugated street fence ----------
  const HV = 3.72;
  caja(0, 8, 0, HV, 0.02, 0.08, 'metal', 0x292a2c);
  for (let i = 0; i < 32; i++) {
    const x = i * 0.25 + 0.06;
    caja(x, x + 0.12, 0.02, HV, -0.02, 0.03, 'metal', i % 4 === 0 ? 0x1c1d1f : (i % 3 ? 0x303133 : 0x393a3c));
  }
  for (const y of [0.5, 1.9, 3.4]) caja(0, 8, y, y + 0.08, 0.07, 0.13, 'metal', 0x55504a);
  for (const x of [0.12, 2, 4, 6, 7.78]) caja(x, x + 0.1, 0, HV - 0.05, 0.07, 0.17, 'metal', 0x55504a);

  // Graffiti, traced from the frontal photo (pixels to metres)
  const P = (px, py, z) => [
    (Math.min(397.5, Math.max(110.5, px)) - 110) / 36,
    (805 - Math.min(804, Math.max(672, py))) / 36, z];
  const q = (v, z, c) => cuad(P(v[0], v[1], z), P(v[2], v[3], z), P(v[4], v[5], z), P(v[6], v[7], z), 'liso', c);
  const trazo = (pts, w, z, c) => {
    for (let i = 0; i + 3 < pts.length; i += 2) {
      let ax = pts[i], ay = pts[i + 1], bx = pts[i + 2], by = pts[i + 3];
      const l = Math.sqrt((bx - ax) * (bx - ax) + (by - ay) * (by - ay));
      const ux = (bx - ax) / l, uy = (by - ay) / l, h = w / 2, e = h * 0.7;
      ax -= ux * e; ay -= uy * e; bx += ux * e; by += uy * e;
      q([ax - uy * h, ay + ux * h, bx - uy * h, by + ux * h, bx + uy * h, by - ux * h, ax + uy * h, ay - ux * h], z, c);
    }
  };

  // Weathered paint streaks
  const vetas = [
    [174, 180, 672, 712, 0xb9bbc0], [260, 264, 672, 700, 0xa6a8aa],
    [365, 371, 672, 708, 0x9b8f83], [372, 377, 672, 800, 0x8a5236],
    [378, 387, 672, 712, 0xb4b3ae], [388, 392, 672, 802, 0x75808a],
    [340, 344, 760, 800, 0xaaa8a4], [350, 353, 765, 796, 0x9c3340]
  ];
  for (const v of vetas) q([v[0], v[3], v[1], v[3], v[1], v[2], v[0], v[2]], -0.026, v[4]);

  // Green piece
  const V = 0x6f9130, V2 = 0x5b7c29, N0 = 0x11150f, HALO = 0x2f7a49, W = 0xd5dccb;
  trazo([110, 694, 138, 697, 150, 722], 8, -0.028, HALO);
  trazo([150, 708, 243, 686, 256, 708, 268, 765, 262, 803], 8, -0.028, HALO);
  q([110, 695, 138, 699, 150, 742, 110, 744], -0.032, V);
  q([110, 744, 150, 740, 170, 804, 110, 804], -0.032, V);
  q([150, 756, 262, 752, 264, 804, 150, 804], -0.034, V);
  q([152, 710, 243, 689, 250, 712, 158, 748], -0.036, V);
  q([216, 700, 250, 692, 263, 768, 205, 772], -0.036, V);
  q([110, 784, 263, 784, 262, 804, 110, 804], -0.039, V2);
  trazo([110, 695, 138, 699, 149, 722, 140, 742], 4, -0.043, N0);
  trazo([152, 744, 150, 711, 243, 689, 251, 712, 247, 752, 263, 768, 260, 803], 4, -0.043, N0);
  q([110, 724, 126, 727, 122, 737, 110, 738], -0.043, N0);
  q([110, 748, 134, 750, 134, 763, 110, 754], -0.043, N0);
  q([164, 764, 222, 717, 220, 768, 201, 771], -0.043, N0);
  q([184, 763, 213, 739, 211, 760, 200, 764], -0.047, V);
  trazo([158, 745, 172, 726, 224, 708], 2, -0.048, W);
  trazo([224, 720, 222, 768, 203, 771], 2, -0.048, W);
  trazo([113, 750, 134, 752, 132, 764], 2, -0.048, W);
  for (const x of [146, 167, 192, 226, 247]) trazo([x, 776, x, 801], 1.6, -0.045, 0x486523);
  q([252, 738, 262, 735, 268, 750, 258, 756], -0.03, HALO);

  // Red and silver piece
  const letras = [
    [282, 708, 298, 716, 314, 700, 313, 768, 293, 773],
    [330, 714, 348, 706, 356, 732, 343, 764, 326, 748, 330, 714],
    [388, 708, 367, 714, 369, 772, 390, 769],
    [369, 742, 387, 739]
  ];
  for (const l of letras) trazo(l, 19, -0.032, 0x9d2d3b);
  for (const l of letras) trazo(l, 12, -0.038, 0xaaa8a5);
  for (const l of letras) trazo(l, 2, -0.044, 0x77777a);
  trazo([278, 690, 290, 722], 3, -0.044, 0xb5323f);
  trazo([318, 690, 324, 778], 3, -0.044, 0xb5323f);
  trazo([360, 698, 358, 776], 3, -0.044, 0xb5323f);
  trazo([328, 760, 346, 757], 6, -0.046, 0x202123);
  trazo([286, 780, 318, 778], 3, -0.044, 0xc4c2be);
}
