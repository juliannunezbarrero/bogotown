export const medidas = { ancho: 8.0, fondo: 23.8, alto: 9.15 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 8.0, D = 23.8;
  const BLANCO = 0xe4e4e0, JUNTA = 0xb9b9b4, ESTUCO = 0xdcdcd8, LAD = 0xa9654a, LADOSC = 0x8c5a44;
  const LATERAL = 0xa08c7a, OSCURO = 0x17191b, CHAPA = 0x7d868a, CHAPA2 = 0x666f73;
  const VERDE = 0x2f5b3f, MARCO = 0x1f2947, GRIS = 0x4a4f52, AZUL = 0x3a5f94;
  const yL = 4.1, yB = 4.9, yP = 6.7, yT = 8.7, xU = 4.2, zU = 11, yR = 5.9;

  // ---------- Main volumes ----------
  caja(0, W, 0, yL, 0.45, D, 'ladrillo', LATERAL);
  caja(0, W, yL, yR, 0, D, 'ladrillo', LATERAL);
  caja(xU, W, yR, yT, 0, zU, 'ladrillo', LATERAL);
  // low roof parapets
  caja(0, xU, yR, yP, 0, 0.16, 'ladrillo', LATERAL);
  caja(0, 0.15, yR, 6.4, 0.16, D, 'ladrillo', LATERAL);
  caja(W - 0.15, W, yR, 6.4, zU, D, 'ladrillo', LATERAL);
  caja(0.15, W - 0.15, yR, 6.4, D - 0.15, D, 'ladrillo', LATERAL);

  // ---------- Roofs ----------
  techo(0.15, xU, 0.16, zU, yR + 0.02, 'concreto', 0x8d8a84);
  techo(0.15, W - 0.15, zU, D - 0.15, yR + 0.02, 'metal', 0x8b8f90);
  for (let i = 0; i < 25; i++) {
    const x = 0.3 + i * 0.3;
    caja(x, x + 0.07, yR, yR + 0.07, zU + 0.02, D - 0.15, 'metal', 0x7c8182);
  }
  techo(xU, W, 0, zU, yT + 0.01, 'metal', 0x858a8b);
  for (let i = 0; i < 12; i++) {
    const x = xU + 0.2 + i * 0.3;
    caja(x, x + 0.07, yT, yT + 0.06, 0.2, zU, 'metal', 0x767c7e);
  }

  // ---------- White painted block facade ----------
  pano('frente', 0, xU, yB, yP, -0.012, 'liso', BLANCO);
  pano('frente', xU, W, yB, yT, -0.012, 'liso', BLANCO);
  // broken, rising top edge of the upper wall
  const tope = [0.03, 0.10, 0.07, 0.15, 0.20, 0.17, 0.26, 0.30, 0.27, 0.36, 0.42, 0.45];
  const pw = (W - xU) / tope.length;
  for (let i = 0; i < tope.length; i++) {
    const a = xU + i * pw;
    caja(a, a + pw, yT, yT + tope[i], -0.012, 0.18, 'ladrillo', BLANCO);
    caja(a + 0.03, a + pw * 0.7, yT + tope[i] - 0.02, yT + tope[i] - 0.02 + 0.02 + (i % 3) * 0.01, 0, 0.17, 'concreto', 0x8b7464);
  }
  // thin weathered line on the low parapet
  caja(0, xU, yP, yP + 0.03, -0.015, 0.17, 'concreto', 0xb5b1a8);

  // block courses and staggered joints
  const vx0 = 5.17, vx1 = 7.92, vy0 = 6.42, vy1 = 8.4;
  const h = 0.3;
  for (let r = 0; r < 13; r++) {
    const y = yB + r * h;
    const ini = y >= yP - 0.05 ? xU : 0;
    const cruza = y > vy0 - 0.02 && y < vy1 + 0.02;
    if (r > 0) pano('frente', ini, cruza ? vx0 : W, y - 0.008, y + 0.008, -0.02, 'liso', JUNTA);
    for (let c = 0; c < 20; c++) {
      const x = 0.2 + c * 0.42 + (r % 2) * 0.21;
      if (x < ini + 0.05 || x > W - 0.05) continue;
      if (y + h > vy0 && y < vy1 && x > vx0 - 0.05) continue;
      if (y + h > yT + 0.02) continue;
      const osc = (r * 7 + c * 5) % 11 === 0;
      pano('frente', x - 0.007, x + (osc ? 0.022 : 0.007), y + 0.02, y + h - 0.02, -0.02, 'liso', osc ? 0x65594f : JUNTA);
    }
    // faint grooves of the hollow clay blocks
    for (let k = 1; k < 4; k++) {
      const yy = y + k * h / 4;
      if (yy > yT) continue;
      const cr = yy > vy0 - 0.02 && yy < vy1 + 0.02;
      pano('frente', yy > yP ? xU : 0, cr ? vx0 : W, yy - 0.004, yy + 0.004, -0.017, 'liso', 0xcfcfca);
    }
  }

  // peeled paint: exposed brick
  const parches = [
    [2.88, 3.36, 4.95, 5.24], [3.42, 3.90, 4.95, 5.24], [2.36, 2.82, 4.94, 5.08],
    [1.32, 1.80, 4.94, 5.02], [0.80, 1.08, 4.93, 5.01], [3.06, 3.30, 5.64, 5.84],
    [1.42, 1.62, 5.80, 5.89], [0.36, 0.50, 5.80, 5.90], [5.05, 5.22, 4.98, 5.20],
    [7.22, 7.42, 5.26, 5.36], [1.95, 2.1, 5.08, 5.14], [6.1, 6.24, 5.3, 5.35]
  ];
  for (const q of parches) pano('frente', q[0], q[1], q[2], q[3], -0.024, 'ladrillo', LAD);
  pano('frente', 2.97, 3.2, 5.03, 5.16, -0.028, 'liso', BLANCO);
  pano('frente', 3.55, 3.85, 4.97, 5.03, -0.028, 'liso', 0x4a2b20);

  // damp stains under the low parapet edge
  for (let i = 0; i < 9; i++) {
    const x = 0.2 + i * 0.46;
    pano('frente', x, x + 0.03 + (i % 3) * 0.015, yP - 0.18 - (i % 4) * 0.07, yP, -0.026, 'liso', 0xa19b90);
  }

  // open block ends at the joint between the two volumes
  const huecos = [[4.36, 4.95], [4.29, 5.70], [4.25, 6.42], [4.23, 7.82], [4.22, 8.42]];
  for (const q of huecos) {
    pano('frente', q[0], q[0] + 0.19, q[1], q[1] + 0.27, -0.024, 'liso', 0xd6d3cc);
    rejilla(q[0], q[0] + 0.19, q[1], q[1] + 0.27, 2, 3, (a0, a1, y0, y1) => {
      pano('frente', a0 + 0.015, a1 - 0.015, y0 + 0.012, y1 - 0.012, -0.029, 'liso', 0x2c2724);
    });
  }
  // chipped corner of the upper wall
  for (let i = 0; i < 6; i++) {
    pano('frente', xU, xU + 0.05 + (i % 3) * 0.04, 6.85 + i * 0.3, 6.93 + i * 0.3, -0.027, 'concreto', 0x7b6759);
  }

  // ---------- Small blue window ----------
  ventana('frente', 0.1, 0.48, 5.28, 5.64, -0.012, {vidrio: 0x6f93b8, marco: 0x55708c, grosor: 0.035, saliente: 0.03, nx: 2, ny: 1});
  pano('frente', 0.08, 0.5, 5.64, 5.70, -0.03, 'liso', 0x5b4a40);

  // ---------- Large upper window ----------
  ventana('frente', vx0, 7.0, vy0, vy1, -0.012, {vidrio: 0x7f98ab, marco: MARCO, grosor: 0.06, saliente: 0.06});
  ventana('frente', 7.0, vx1, vy0, 8.08, -0.012, {vidrio: 0x4d4a48, marco: MARCO, grosor: 0.07, saliente: 0.06});
  ventana('frente', 7.0, vx1, 8.08, vy1, -0.012, {vidrio: 0x8fa3b2, marco: MARCO, grosor: 0.05, saliente: 0.06});
  // casement ajar, hinged at the central mullion
  const cx0 = 5.98, cz0 = -0.42, cx1 = 7.0, cz1 = -0.07, cy0 = 6.5, cy1 = 8.02;
  const hoja = (t0, t1, y0, y1, dz, m, c) => {
    const X = t => cx0 + (cx1 - cx0) * t, Z = t => cz0 + (cz1 - cz0) * t + dz;
    cuad([X(t0), y0, Z(t0)], [X(t1), y0, Z(t1)], [X(t1), y1, Z(t1)], [X(t0), y1, Z(t0)], m, c);
  };
  hoja(0, 1, cy0, cy1, 0, 'vidrio', 0x93a6b3);
  hoja(0, 0.06, cy0, cy1, -0.01, 'metal', MARCO);
  hoja(0.94, 1, cy0, cy1, -0.01, 'metal', MARCO);
  hoja(0, 1, cy0, cy0 + 0.06, -0.01, 'metal', MARCO);
  hoja(0, 1, cy1 - 0.06, cy1, -0.01, 'metal', MARCO);
  // top-hung awning pane, open
  inclinado(7.03, 7.9, 8.12, -0.42, 8.36, -0.06, 'vidrio', 0xc3ccd2);
  cuad([7.03, 8.09, -0.43], [7.9, 8.09, -0.43], [7.9, 8.14, -0.42], [7.03, 8.14, -0.42], 'metal', MARCO);
  cuad([7.03, 8.09, -0.42], [7.07, 8.09, -0.42], [7.07, 8.37, -0.05], [7.03, 8.37, -0.05], 'metal', MARCO);
  cuad([7.86, 8.09, -0.42], [7.9, 8.09, -0.42], [7.9, 8.37, -0.05], [7.86, 8.37, -0.05], 'metal', MARCO);
  caja(vx0 - 0.03, vx1 + 0.03, vy0 - 0.05, vy0, -0.07, 0, 'concreto', 0xc4c2bb);

  // ---------- Rough stucco beam ----------
  caja(0, W, yL, yB, -0.13, 0, 'concreto', ESTUCO);
  caja(0, W, yL - 0.05, yL + 0.04, -0.10, 0.45, 'concreto', 0xc3bdae);
  for (let i = 0; i < 90; i++) {
    const x = 0.03 + ((i * 37) % 90) * 0.087;
    const y = yL + 0.08 + ((i * 23) % 17) * 0.042;
    const w = 0.06 + (i % 4) * 0.025;
    caja(x, Math.min(W, x + w), y, y + 0.025 + (i % 3) * 0.012, -0.155 - (i % 2) * 0.01, -0.12, 'concreto', i % 3 ? 0xe3e3df : 0xc9c9c4);
  }
  for (let i = 0; i < 20; i++) {
    caja(i * 0.4, i * 0.4 + 0.4, yB - 0.01, yB + 0.015 + ((i * 5) % 4) * 0.014, -0.11, 0, 'concreto', ESTUCO);
  }

  // ---------- Ground floor: recess and pillars ----------
  pano('frente', 0, W, 0, yL, 0.44, 'liso', OSCURO);
  caja(0, 0.04, 0, yL, 0, 0.45, 'concreto', 0x9a968e);
  caja(W - 0.05, W, 0, yL, 0, 0.45, 'concreto', 0xb5b2aa);
  caja(0.52, 0.95, 0, yL, -0.04, 0.45, 'concreto', 0xdad9d3);
  caja(4.3, 4.92, 0, yL, -0.04, 0.45, 'concreto', 0xe2e1dc);
  // chipped render on pillar edges
  for (let i = 0; i < 13; i++) {
    const y = 0.1 + i * 0.3, w = 0.03 + ((i * 5) % 4) * 0.018;
    pano('frente', 4.3, 4.3 + w, y, y + 0.24, -0.046, 'concreto', 0x6d655c);
    pano('frente', 4.92 - w * 0.7, 4.92, y + 0.08, y + 0.25, -0.046, 'concreto', 0x79716a);
    pano('frente', 0.52, 0.52 + w * 0.8, y, y + 0.2, -0.046, 'concreto', 0x7a7269);
  }
  pano('frente', 4.42, 4.8, 2.88, 2.98, -0.047, 'concreto', 0x837b72);
  pano('frente', 0.62, 0.82, 1.32, 1.46, -0.047, 'liso', 0x2a2725);
  pano('frente', 0.56, 0.9, 1.02, 1.3, -0.047, 'concreto', 0x99948c);

  // corrugated sheet helper: backing plus ribs
  const chapa = (x0, x1, y0, y1, z, paso, c1, c2) => {
    caja(x0, x1, y0, y1, z, 0.45, 'metal', c2);
    const n = Math.max(1, Math.round((x1 - x0) / paso));
    const s = (x1 - x0) / n;
    for (let i = 0; i < n; i++) caja(x0 + i * s, x0 + (i + 0.55) * s, y0, y1, z - 0.03, z, 'metal', c1);
  };

  // --- left strip gate ---
  chapa(0.04, 0.52, 0, 2.45, 0.22, 0.12, 0x747b7d, 0x596063);
  chapa(0.04, 0.52, 2.5, 3.5, 0.24, 0.12, 0x6d8378, 0x55685e);
  for (let i = 0; i < 3; i++) caja(0.08 + i * 0.17, 0.11 + i * 0.17, 2.45, yL - 0.05, 0.16, 0.45, 'metal', VERDE);
  caja(0.04, 0.52, 2.45, 2.51, 0.15, 0.45, 'metal', VERDE);
  caja(0.04, 0.52, 3.72, 3.76, 0.15, 0.45, 'metal', VERDE);
  caja(0.1, 0.13, 0, 2.1, 0.13, 0.22, 'metal', 0x9a9d9c);
  caja(0.33, 0.36, 0, 2.1, 0.13, 0.22, 'metal', 0x9a9d9c);
  for (let i = 0; i < 6; i++) caja(0.04, 0.45, 0.35 + i * 0.34, 0.38 + i * 0.34, 0.12, 0.22, 'metal', 0x9a9d9c);

  // --- central double gate, wire mesh in front ---
  const gx0 = 0.95, gx1 = 4.3, gm = 2.58;
  chapa(gx0 + 0.07, gm - 0.05, 0, 2.42, 0.25, 0.125, 0x858b8d, 0x666c6f);
  chapa(gm + 0.05, gx1 - 0.07, 0, 2.42, 0.25, 0.125, 0x80878a, 0x61686b);
  chapa(gx0 + 0.07, 2.42, 2.58, 3.55, 0.28, 0.3, 0x80888a, 0x747c7f);
  chapa(2.72, gx1 - 0.1, 2.58, 3.55, 0.28, 0.3, 0x868e90, 0x787f82);
  caja(gx0, gx0 + 0.07, 0, yL, 0.12, 0.45, 'metal', GRIS);
  caja(gx1 - 0.07, gx1, 0, yL, 0.12, 0.45, 'metal', GRIS);
  caja(gm - 0.05, gm + 0.05, 0, 2.5, 0.14, 0.45, 'metal', GRIS);
  caja(gx0, gx1, 2.44, 2.55, 0.12, 0.45, 'metal', 0x565c60);
  caja(gx0, gx1, 3.62, 3.69, 0.18, 0.45, 'metal', 0x6a6f70);
  caja(gx0, gx1, 0, 0.07, 0.14, 0.45, 'metal', GRIS);
  for (let i = 1; i < 28; i++) {
    const x = gx0 + i * (gx1 - gx0) / 28;
    caja(x - 0.004, x + 0.004, 0, yL - 0.05, 0.135, 0.145, 'metal', 0x6f7473);
  }
  for (let j = 1; j < 33; j++) {
    const y = j * 0.122;
    caja(gx0, gx1, y - 0.004, y + 0.004, 0.13, 0.14, 'metal', 0x6f7473);
  }

  // --- right green gate with corrugated sheets ---
  const rx0 = 4.92, rx1 = 7.5, ry = 3.48;
  chapa(rx0 + 0.04, rx1, 0.04, ry, 0.24, 0.19, CHAPA, CHAPA2);
  caja(rx0, rx1, ry, ry + 0.05, 0.14, 0.45, 'metal', VERDE);
  caja(rx0, rx1, 0, 0.06, 0.14, 0.45, 'metal', VERDE);
  const nb = 11, sb = (rx1 - rx0 - 0.04) / nb;
  for (let i = 0; i <= nb; i++) {
    const x = rx0 + i * sb;
    caja(x, x + 0.035, 0, ry, 0.15, 0.24, 'metal', VERDE);
    if (i < nb) {
      for (let k = 0; k < 4; k++) {
        const y = 0.5 + k * 0.85 + (i % 2) * 0.38;
        if (y < ry - 0.1 && (i + k) % 3 !== 2) caja(x, x + sb + 0.03, y, y + 0.035, 0.145, 0.24, 'metal', VERDE);
      }
    }
  }
  caja(rx1, rx1 + 0.06, 0, ry + 0.05, 0.13, 0.45, 'metal', 0x33383a);
  // loose sheets and blue grille at the right end
  chapa(rx1 + 0.06, W - 0.05, 0, 3.42, 0.2, 0.13, 0x9a9792, 0x77746f);
  cuad([7.52, 1.7, 0.12], [7.72, 1.7, 0.12], [7.62, 3.45, 0.16], [7.42, 3.45, 0.16], 'metal', 0xa19e98);
  for (let i = 0; i < 4; i++) caja(7.57 + i * 0.12, 7.595 + i * 0.12, 0, 1.75, 0.1, 0.2, 'metal', AZUL);
  for (let j = 0; j < 6; j++) caja(7.56, 7.95, 0.12 + j * 0.32, 0.145 + j * 0.32, 0.095, 0.2, 'metal', AZUL);
  // dark ceiling joists over the gate
  for (let i = 0; i < 4; i++) caja(5.2 + i * 0.75, 5.28 + i * 0.75, yL - 0.17, yL - 0.05, 0.1, 0.45, 'liso', 0x3a3530);

  // ---------- Party walls: concrete frame and weathered patches ----------
  for (let i = 0; i < 6; i++) {
    const z = i === 5 ? D - 0.32 : 0.5 + i * 4.6;
    pano('izq', z, z + 0.3, 0, yR, -0.0, 'concreto', 0x9c968c);
    pano('der', z, z + 0.3, 0, yR, W, 'concreto', 0x9c968c);
  }
  // upper left side wall, seen over the low parapet
  pano('izq', 0.18, zU, yR + 0.02, yT, xU - 0.01, 'ladrillo', 0xb0a08f);
  for (let r = 0; r < 9; r++) {
    const y = yR + 0.2 + r * 0.3;
    pano('izq', 0.18, zU, y, y + 0.015, xU - 0.016, 'liso', 0x85776a);
    for (let c = 0; c < 9; c++) {
      if ((r * 3 + c * 5) % 4 === 0 && y + 0.29 < yT) {
        const z = 0.5 + c * 1.1 + (r % 2) * 0.3;
        pano('izq', z, z + 0.6, y + 0.02, y + 0.28, xU - 0.014, 'ladrillo', c % 2 ? LADOSC : 0xc9c2b6);
      }
    }
  }
  caja(xU, xU + 0.15, yT, yT + 0.08, 0.18, zU, 'concreto', 0x8f8579);
  caja(W - 0.15, W, yT, yT + 0.2, 0.18, zU, 'ladrillo', LATERAL);

  // ---------- Back ----------
  pano('fondo', xU, W, yR + 0.02, yT, zU + 0.01, 'ladrillo', LADOSC);
  ventana('fondo', 4.8, 6.0, 6.9, 8.1, zU + 0.01, {vidrio: 0x6d8190, marco: MARCO, nx: 2});
  pano('fondo', 6.7, 7.5, yR + 0.02, 8.0, zU + 0.02, 'metal', 0x6a6f70);
  ventana('fondo', 1.0, 2.6, 3.6, 4.8, D - 0.06, {vidrio: 0x6d8190, marco: GRIS, nx: 2, saliente: 0.05, grosor: 0.06});
  ventana('fondo', 5.2, 6.8, 3.6, 4.8, D - 0.06, {vidrio: 0x6d8190, marco: GRIS, nx: 2, saliente: 0.05, grosor: 0.06});
  pano('fondo', 3.3, 4.4, 0, 2.3, D, 'metal', 0x5d6466);
}
