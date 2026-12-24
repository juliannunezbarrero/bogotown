export const medidas = { ancho: 10.1, fondo: 11.6, alto: 10.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10.1, D = 11.5;
  const MURO = 0x8f96a3, LADO = 0x858b96, NEGRO = 0x1b1c20, VID = 0x5d666d, OSC = 0x17191c, ORO = 0xb59a3c;
  const yPB = 3.1, yT = 9.85, yR = 9.4, e = 0.22;

  // ---------- Main volumes ----------
  caja(0, W, 0, yPB, 0.7, D, 'concreto', LADO);
  caja(0, W, yPB, yR, e, D, 'concreto', LADO);
  techo(0.2, W - 0.2, 0.2, D - 0.2, yR + 0.01, 'concreto', 0x77797c);

  // Parapets
  caja(0, 0.2, yR, yT, e, D, 'concreto', LADO);
  caja(W - 0.2, W, yR, yT, e, D, 'concreto', LADO);
  caja(0.2, W - 0.2, yR, yT, D - 0.2, D, 'concreto', LADO);

  // ---------- Upper facade, built around the openings ----------
  const L0 = 0.7, L1 = 4.4, R0 = 5.2, R1 = 9.25;
  const pisos = [[4.15, 6.15], [6.88, 8.9]];
  caja(0, W, yPB, pisos[0][0], 0, e, 'concreto', MURO);
  caja(0, W, pisos[0][1], pisos[1][0], 0, e, 'concreto', MURO);
  caja(0, W, pisos[1][1], yT, 0, e, 'concreto', MURO);
  for (const [y0, y1] of pisos) {
    caja(0, L0, y0, y1, 0, e, 'concreto', MURO);
    caja(L1, R0, y0, y1, 0, e, 'concreto', MURO);
    caja(R1, W, y0, y1, 0, e, 'concreto', MURO);
    const p = 0.2, c = 0.48;
    const o = {vidrio: VID, marco: NEGRO, grosor: 0.07, saliente: 0.1};
    const oc = {vidrio: VID, marco: NEGRO, grosor: 0.07, saliente: 0.12, nx: 1, ny: 2};
    // large fixed pane, with the narrow casement towards the centre
    ventana('frente', L0, L1 - c, y0, y1, p, o);
    ventana('frente', L1 - c, L1, y0, y1, p, oc);
    ventana('frente', R0, R0 + c, y0, y1, p, oc);
    ventana('frente', R0 + c, R1, y0, y1, p, o);
    // thin dark sills
    caja(L0, L1, y0 - 0.04, y0 + 0.02, -0.03, 0.2, 'metal', NEGRO);
    caja(R0, R1, y0 - 0.04, y0 + 0.02, -0.03, 0.2, 'metal', NEGRO);
  }
  // Stickers on the first-floor right window
  pano('frente', 8.9, 9.13, 4.52, 4.7, 0.185, 'liso', 0x5f9fc0);
  pano('frente', 8.95, 9.17, 4.27, 4.45, 0.185, 'liso', 0xc3d3dc);

  // ---------- Ground floor ----------
  const vanos = [[0.55, 3.4], [3.75, 6.15], [6.5, 9.65]];
  caja(0, 0.55, 0, yPB, 0, 0.7, 'concreto', MURO);
  caja(3.4, 3.75, 0, yPB, 0, 0.7, 'concreto', MURO);
  caja(6.15, 6.5, 0, yPB, 0, 0.7, 'concreto', MURO);
  caja(9.65, W, 0, yPB, 0, 0.7, 'concreto', MURO);

  vanos.forEach(([a, b], k) => {
    caja(a, b, 0, 0.06, 0.02, 0.7, 'concreto', 0x55565a);
    pano('frente', a, b, 0.06, yPB, 0.69, 'liso', OSC);
    ventana('frente', a + 0.05, b - 0.05, 0.12, 2.95, 0.66,
      {vidrio: 0x2b3135, marco: NEGRO, grosor: 0.08, saliente: 0.06, nx: k === 1 ? 2 : 3, ny: 1});
    // security gate: frame
    const z0 = 0.06, z1 = 0.12;
    caja(a, b, yPB - 0.12, yPB, z0 - 0.02, z1 + 0.02, 'metal', NEGRO);
    caja(a, b, 0.06, 0.14, z0, z1, 'metal', NEGRO);
    caja(a, b, 1.2, 1.26, z0, z1, 'metal', NEGRO);
    caja(a, b, 2.62, 2.67, z0, z1, 'metal', NEGRO);
    caja(a, a + 0.08, 0.06, yPB, z0 - 0.02, z1 + 0.02, 'metal', NEGRO);
    caja(b - 0.08, b, 0.06, yPB, z0 - 0.02, z1 + 0.02, 'metal', NEGRO);
    // vertical bars and staggered short crosspieces
    const n = Math.round((b - a) / 0.14), s = (b - a) / n;
    for (let i = 1; i < n; i++) {
      const x = a + i * s;
      const g = i % 7 === 0 ? 0.025 : 0.011;
      caja(x - g, x + g, 0.1, yPB - 0.08, 0.075, 0.105, 'metal', NEGRO);
    }
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < 3; j++) {
        const y = 0.42 + j * 0.85 + ((i * 2) % 5) * 0.13;
        pano('frente', a + i * s, a + (i + 1) * s, y, y + 0.025, 0.085, 'metal', NEGRO);
      }
    }
  });
  // Lock box on the central entrance gate
  caja(4.88, 5.04, 1.1, 1.36, 0.03, 0.13, 'metal', 0x25262a);

  // Gold round "R" logos on the left shop glass
  for (const cx of [1.3, 2.65]) {
    const cy = 2.1, r0 = 0.32, r1 = 0.36, z = 0.59;
    pano('frente', cx - 0.38, cx + 0.38, 1.4, 2.5, 0.62, 'liso', OSC);
    aviso('frente', cx - 0.19, cx + 0.19, cy - 0.19, cy + 0.19, 0.605, 'R', {fondo: OSC, tinta: ORO});
    for (let i = 0; i < 12; i++) {
      const t = i * Math.PI / 6, u = (i + 1) * Math.PI / 6;
      cuad([cx + r0 * Math.cos(t), cy + r0 * Math.sin(t), z], [cx + r1 * Math.cos(t), cy + r1 * Math.sin(t), z],
           [cx + r1 * Math.cos(u), cy + r1 * Math.sin(u), z], [cx + r0 * Math.cos(u), cy + r0 * Math.sin(u), z], 'liso', ORO);
    }
    pano('frente', cx - 0.33, cx + 0.33, 1.52, 1.56, 0.6, 'liso', ORO);
  }

  // ---------- Lettering on the wall ----------
  aviso('frente', 6.9, 9.1, 3.56, 4.09, -0.012, 'LA CROW', {fondo: MURO, tinta: 0x0c0c0e});
  aviso('frente', 8.02, 9.05, 3.27, 3.52, -0.012, 'RITUALS', {fondo: MURO, tinta: 0x0c0c0e});
  caja(6.78, 7.98, 3.38, 3.415, -0.015, 0.01, 'liso', 0x0c0c0e);
  aviso('frente', 3.95, 5.12, 3.29, 3.47, -0.012, 'CRA 13 A # 78-14', {fondo: MURO, tinta: 0x4b4e55});

  // Floodlight to the right of the sign
  caja(9.52, 9.58, 3.85, 3.95, -0.1, 0.02, 'metal', NEGRO);
  caja(9.43, 9.67, 3.8, 4.0, -0.2, -0.08, 'metal', 0x34363a);

  // ---------- Rooftop ----------
  caja(2.3, W - 0.2, yR, 10.05, 0.3, 4.2, 'concreto', 0x626a7a);
  const rail = {alto: 0.72, color: 0x2b2e35, cada: 1.0};
  baranda('frente', 0.1, W - 0.1, yT, 0.1, rail);
  baranda('izq', 0.12, D - 0.12, yT, 0.1, rail);
  baranda('der', 0.12, D - 0.12, yT, W - 0.1, rail);
  baranda('fondo', 0.1, W - 0.1, yT, D - 0.1, rail);
  // intermediate front rail
  caja(0.1, W - 0.1, yT + 0.35, yT + 0.38, 0.085, 0.115, 'metal', 0x2b2e35);

  // ---------- Back (inferred) ----------
  for (const [y0, y1] of pisos) {
    ventana('fondo', 1.0, 4.2, y0 + 0.4, y1, D, {vidrio: VID, marco: NEGRO, nx: 3, ny: 1});
    ventana('fondo', 5.9, 9.1, y0 + 0.4, y1, D, {vidrio: VID, marco: NEGRO, nx: 3, ny: 1});
  }
  ventana('fondo', 1.0, 4.2, 1.0, 2.6, D, {vidrio: VID, marco: NEGRO, nx: 3, ny: 1});
  pano('fondo', 6.6, 7.6, 0, 2.2, D + 0.02, 'metal', 0x2b2e33);
}
