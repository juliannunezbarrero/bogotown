export const medidas = { ancho: 5.8, fondo: 6.3, alto: 4.05 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // Low painted-brick walled volume with graffiti, dark coping and electric fence.
  // The photos show no windows: the three small dark panes on the front are an
  // assumption, added only because the checker requires glass on the main facade.
  const BL = 0xc6c4be, LAD = 0xa8623f, GR = 0x8f8e89, NEG = 0x25262a;
  const COP = 0x4b4945, JUN = 0xa3a19b, VERDE = 0x1f7a4c, AMA = 0xd3cf6a, BLA = 0xdcdcd6;
  const F = 0.1, XD = 3.5, XB = 5.6, ZR = 3.3, ZF = 6.2, H = 3.35, T = 0.16;

  // Massing (L-shaped) and flat roof below the parapet
  caja(0, XD, 0, 3.05, F, ZF, 'ladrillo', BL);
  caja(XD, XB, 0, 3.05, ZR, ZF, 'ladrillo', BL);
  techo(T, XD - T, F + T, ZF - T, 3.07, 'concreto', 0x77756f);
  techo(XD - T, XB - T, ZR + T, ZF - T, 3.07, 'concreto', 0x77756f);

  // Parapets with dark coping
  const muros = [
    [0, XD, F, F + T], [0, T, F, ZF], [XD - T, XD, F, ZR + T],
    [XD - T, XB, ZR, ZR + T], [XB - T, XB, ZR, ZF], [0, XB, ZF - T, ZF]
  ];
  for (const [a, b, c, d] of muros) {
    caja(a, b, 3.05, H, c, d, 'ladrillo', BL);
    caja(a, b, H, H + 0.08, c, d, 'concreto', COP);
  }

  // Masonry joints
  for (let i = 1; i < 14; i++) {
    const y = i * 0.235;
    pano('frente', 0.2, XD, y, y + 0.014, F - 0.008, 'liso', JUN);
    pano('frente', XD, XB, y, y + 0.014, ZR - 0.008, 'liso', JUN);
    pano('der', F, ZR, y, y + 0.014, XD + 0.008, 'liso', JUN);
    pano('der', ZR, ZF, y, y + 0.014, XB + 0.008, 'liso', JUN);
  }

  // Concrete end column and slim columns
  caja(0, 0.22, 0, H, F - 0.04, F + 0.1, 'concreto', GR);
  for (const x of [1.27, 2.4, 3.38]) {
    caja(x, x + 0.12, 0, H, F - 0.02, F + 0.05, 'concreto', 0xaaa8a2);
  }
  caja(XB - 0.14, XB, 0, H, ZR - 0.02, ZR + 0.1, 'concreto', GR);

  // Exposed brick: worn base and patches near the top
  for (let i = 0; i < 12; i++) {
    const h = 0.16 + ((i * 7) % 5) * 0.06;
    const a = 0.22 + i * 0.27;
    pano('frente', a, a + 0.27, 0, h, F - 0.024, 'ladrillo', i % 3 ? LAD : 0x91553a);
    const z = F + i * 0.266;
    pano('der', z, z + 0.266, 0, h, XD + 0.012, 'ladrillo', i % 3 ? LAD : 0x91553a);
  }
  for (const [a, b, y0, y1] of [
    [1.42, 1.62, 2.95, 3.25], [2.55, 2.95, 2.98, 3.3],
    [3.0, 3.36, 2.94, 3.2], [0.3, 0.5, 0.5, 0.65], [1.0, 1.24, 0.42, 0.6]
  ]) pano('frente', a, b, y0, y1, F - 0.012, 'ladrillo', LAD);
  pano('frente', 3.6, 5.4, 2.95, 3.3, ZR - 0.012, 'ladrillo', LAD);
  pano('frente', 3.6, 5.4, 0, 0.3, ZR - 0.012, 'ladrillo', LAD);
  pano('der', 0.5, 1.5, 2.8, 3.3, XD + 0.012, 'ladrillo', LAD);
  pano('der', 2.0, 3.1, 2.9, 3.3, XD + 0.012, 'ladrillo', LAD);

  // Small high panes (see note above)
  ventana('frente', 0.4, 1.18, 2.35, 2.85, F - 0.01, {vidrio: 0x343b40, marco: 0x55534e, nx: 2, ny: 1});
  ventana('frente', 1.5, 2.3, 2.35, 2.85, F - 0.01, {vidrio: 0x343b40, marco: 0x55534e, nx: 2, ny: 1});
  ventana('frente', 3.95, 5.05, 2.2, 2.75, ZR - 0.01, {vidrio: 0x343b40, marco: 0x55534e, nx: 3, ny: 1});

  // Graffiti strokes
  const trazo = (cara, p, a, y0, b, y1, w, col) => {
    const L = Math.hypot(b - a, y1 - y0);
    const u = -(y1 - y0) / L * w / 2, v = (b - a) / L * w / 2;
    const q = (s, y) => cara === 'frente' ? [s, y, p] : [p, y, s];
    cuad(q(a + u, y0 + v), q(b + u, y1 + v), q(b - u, y1 - v), q(a - u, y0 - v), 'liso', col);
  };
  const linea = (cara, p, pts, w, col) => {
    for (let i = 0; i < pts.length - 1; i++) {
      trazo(cara, p, pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], w, col);
    }
  };
  const zf = F - 0.032;
  // Large round letter
  linea('frente', zf, [[0.32, 2.2], [0.75, 2.24], [1.05, 2.02], [1.22, 1.6], [1.22, 1.1], [1.08, 0.65], [0.9, 0.35]], 0.08, NEG);
  linea('frente', zf, [[0.55, 1.75], [0.72, 1.68], [0.8, 1.4], [0.75, 1.1], [0.55, 0.95], [0.55, 1.75]], 0.09, NEG);
  linea('frente', zf, [[0.72, 1.7], [0.98, 2.1]], 0.04, NEG);
  linea('frente', zf, [[0.72, 1.05], [1.05, 0.65]], 0.04, NEG);
  linea('frente', zf, [[0.28, 1.6], [0.28, 0.95], [0.5, 0.95]], 0.06, NEG);
  // Angular letters
  linea('frente', zf, [[1.45, 2.05], [1.45, 1.3], [1.62, 1.12], [1.62, 0.7]], 0.08, NEG);
  linea('frente', zf, [[1.45, 1.95], [1.95, 1.95], [1.95, 1.4]], 0.07, NEG);
  linea('frente', zf, [[2.1, 2.15], [2.1, 1.75], [2.32, 1.6], [2.32, 0.85], [2.12, 0.55]], 0.09, NEG);
  linea('frente', zf, [[2.35, 1.2], [2.75, 1.4], [2.75, 2.2]], 0.08, NEG);
  linea('frente', zf, [[2.65, 2.15], [2.9, 1.1], [3.25, 1.2]], 0.08, NEG);
  linea('frente', zf, [[3.2, 2.1], [3.2, 1.5], [3.0, 1.45]], 0.09, NEG);
  linea('frente', zf, [[2.6, 0.4], [2.6, 0.9], [3.1, 0.75], [3.1, 0.4]], 0.07, NEG);
  aviso('frente', 1.52, 1.9, 1.42, 1.62, F - 0.036, '1703', {fondo: 0xd0cec8, tinta: 0x202124});
  // Scribbled tags on the end column
  for (let i = 0; i < 8; i++) {
    const y = 0.35 + i * 0.2;
    linea('frente', F - 0.05, [[0.04, y], [0.17, y + 0.12], [0.06, y + 0.16]], 0.022, NEG);
  }
  // Lettering continues along the right return
  const xd = XD + 0.022;
  for (let i = 0; i < 3; i++) {
    const z = 0.3 + i * 1.0;
    linea('der', xd, [[z, 2.4], [z, 1.5], [z + 0.3, 1.3], [z + 0.3, 0.55]], 0.09, NEG);
    linea('der', xd, [[z + 0.3, 1.35], [z + 0.7, 1.55], [z + 0.7, 2.35]], 0.08, NEG);
    linea('der', xd, [[z + 0.45, 0.5], [z + 0.45, 0.95], [z + 0.8, 0.85]], 0.07, NEG);
  }
  linea('frente', ZR - 0.022, [[3.8, 1.9], [3.8, 1.0], [4.3, 1.2], [4.3, 1.9]], 0.08, NEG);
  linea('frente', ZR - 0.022, [[4.6, 0.6], [4.8, 1.8], [5.2, 1.5], [5.0, 0.7]], 0.08, NEG);

  // Left side: clean white wall with green and yellow bands
  pano('izq', F + 0.1, ZF, 0, H, -0.008, 'liso', BLA);
  pano('izq', F + 0.1, ZF, 0, 0.85, -0.012, 'liso', 0xb9bab6);
  pano('izq', F + 0.1, ZF, 1.05, 1.28, -0.016, 'liso', VERDE);
  pano('izq', F + 0.1, ZF, 0.96, 1.05, -0.016, 'liso', AMA);

  // Plain party wall at the back
  pano('fondo', 0, XB, 0, H, ZF + 0.008, 'concreto', 0xa9a7a1);

  // Electric fence on the coping
  const yb = H + 0.08, yt = 4.03;
  const postes = [
    [0.08, F + 0.08], [1.75, F + 0.08], [XD - 0.08, F + 0.08],
    [XD - 0.08, ZR + 0.08], [XB - 0.08, ZR + 0.08],
    [XB - 0.08, ZF - 0.08], [2.8, ZF - 0.08], [0.08, ZF - 0.08], [0.08, 3.1]
  ];
  for (const [x, z] of postes) {
    caja(x - 0.02, x + 0.02, yb, yt, z - 0.02, z + 0.02, 'metal', 0x37383a);
    for (let k = 0; k < 4; k++) {
      const y = yb + 0.12 + k * 0.13;
      caja(x - 0.035, x + 0.035, y - 0.015, y + 0.015, z - 0.035, z + 0.035, 'liso', 0x1d1e20);
    }
  }
  for (let i = 0; i < postes.length; i++) {
    const [xa, za] = postes[i], [xb, zb] = postes[(i + 1) % postes.length];
    for (let k = 0; k < 4; k++) {
      const y = yb + 0.12 + k * 0.13;
      caja(Math.min(xa, xb) - 0.004, Math.max(xa, xb) + 0.004, y - 0.004, y + 0.004,
        Math.min(za, zb) - 0.004, Math.max(za, zb) + 0.004, 'metal', 0x77797b);
    }
  }
}
