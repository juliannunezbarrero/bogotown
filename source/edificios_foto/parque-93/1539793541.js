export const medidas = { ancho: 32.2, fondo: 18.1, alto: 18.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x94695a, LAD2 = 0x835b4c, LADC = 0xa67c68;
  const CON = 0xc6c5bf, BEI = 0xb5a995, OSC = 0x2c2a29;
  const VID = 0x55636b, MAR = 0x3a3633, SETO = 0x3d5a2b, SETO2 = 0x8c9a3a, ROOF = 0x8b8780;
  const PB = 3.0, H = 2.8, N = 4, TOP = PB + H * N, PAR = TOP + 0.7;
  const V = { vidrio: VID, marco: MAR };
  const vent = (c, a0, a1, y0, y1, p, nx, ny) =>
    ventana(c, a0, a1, y0, y1, p, { vidrio: VID, marco: MAR, nx: nx || 1, ny: ny || 1 });

  // ---------- main volumes ----------
  caja(0, 31.4, 0, PB, 2.0, 17.8, 'ladrillo', LAD2);
  caja(31.4, 32.2, 0, PB, 2.0, 14.1, 'ladrillo', LAD2);
  caja(6.5, 31.4, PB, TOP, 1.3, 17.8, 'ladrillo', LAD);
  caja(31.4, 32.2, PB, TOP, 1.3, 14.1, 'ladrillo', LAD);
  caja(0, 6.5, PB, TOP, 3.2, 17.8, 'ladrillo', LAD);
  // shallow rear stair projection
  caja(22, 27, 0, TOP + 0.7, 17.8, 18.0, 'ladrillo', LADC);

  // ---------- left base with railed terrace ----------
  caja(0, 6.5, 0, PB, 0.8, 2.0, 'ladrillo', LAD);
  caja(0, 6.5, PB, PB + 0.3, 0.8, 1.1, 'ladrillo', LAD2);
  caja(0, 0.3, PB, PB + 0.3, 1.1, 3.2, 'ladrillo', LAD2);
  baranda('frente', 0.05, 6.45, PB + 0.3, 0.95, { alto: 1.0, color: OSC, cada: 0.16 });
  baranda('izq', 0.95, 3.2, PB + 0.3, 0.12, { alto: 1.0, color: OSC, cada: 0.16 });
  caja(0.4, 6.4, PB, PB + 0.75, 1.15, 1.6, 'liso', SETO2);
  vent('frente', 0.9, 2.7, 1.5, 2.3, 0.8, 2);
  vent('frente', 3.7, 5.5, 1.5, 2.3, 0.8, 2);

  // ---------- left upper facade, set back ----------
  for (let j = 0; j < N; j++) {
    const y = PB + j * H;
    if (j === 0) {
      vent('frente', 0.8, 3.0, y + 0.1, y + 2.3, 3.2, 2);
      vent('frente', 3.7, 5.9, y + 0.1, y + 2.3, 3.2, 2);
    } else {
      caja(0.7, 6.0, y + 0.15, y + 0.9, 3.08, 3.2, 'concreto', CON);
      vent('frente', 0.7, 6.0, y + 0.9, y + 2.3, 3.2, 4);
    }
  }

  // ---------- front brick layer: deep window openings ----------
  const tramos = [
    { a: 6.5, b: 12.4, w: [[7.3, 9.3], [9.9, 11.8]] },
    { a: 14.8, b: 23.6, w: [[15.5, 18.4], [19.9, 22.9]] },
    { a: 25.8, b: 32.2, w: [[26.5, 28.7], [29.3, 31.5]] }
  ];
  for (const t of tramos) {
    // vertical brick piers
    let x = t.a;
    for (const w of t.w) {
      caja(x, w[0], PB, PAR, 0.8, 1.3, 'ladrillo', LAD);
      x = w[1];
    }
    caja(x, t.b, PB, PAR, 0.8, 1.3, 'ladrillo', LAD);
    // spandrels, lintels and glass
    for (const w of t.w) {
      for (let j = 0; j < N; j++) {
        const y = PB + j * H;
        caja(w[0], w[1], y, y + 0.25, 0.85, 1.3, 'ladrillo', LAD2);
        caja(w[0], w[1], y + 0.25, y + 0.9, 0.9, 1.3, 'concreto', CON);
        vent('frente', w[0], w[1], y + 0.9, y + 2.35, 1.3, w[1] - w[0] > 2.5 ? 3 : 2);
        caja(w[0], w[1], y + 2.35, y + H, 0.85, 1.3, 'ladrillo', LAD2);
      }
      caja(w[0], w[1], TOP, PAR, 0.85, 1.3, 'ladrillo', LAD);
    }
    caja(t.a, t.b, PAR, PAR + 0.1, 0.8, 1.35, 'concreto', CON);
  }

  // ---------- two projecting bays ----------
  const bays = [[12.4, 14.8, 0.1], [23.6, 25.8, 0.0]];
  for (const b of bays) {
    const m = (b[0] + b[1]) / 2;
    caja(b[0], b[1], 0, PB, b[2], 2.0, 'ladrillo', LAD);
    caja(b[0], b[1], PB, PAR, b[2], 1.3, 'ladrillo', LADC);
    caja(b[0], b[1], PAR, PAR + 0.1, b[2], 1.35, 'concreto', CON);
    vent('frente', m - 0.6, m + 0.6, 1.0, 2.4, b[2]);
    for (let j = 0; j < N; j++) {
      const y = PB + j * H;
      pano('frente', m - 0.8, m + 0.8, y + 0.15, y + 0.9, b[2] - 0.015, 'concreto', CON);
      vent('frente', m - 0.8, m + 0.8, y + 0.9, y + 2.35, b[2], 2);
      vent('izq', b[2] + 0.12, 0.72, y + 0.9, y + 2.35, b[0]);
      vent('der', b[2] + 0.12, 0.72, y + 0.9, y + 2.35, b[1]);
    }
  }

  // ---------- recessed ground floor ----------
  const jardinera = (a, b) => {
    caja(a, b, 0, 1.05, 0.8, 1.05, 'ladrillo', LADC);
    caja(a, b, 0, 0.95, 1.05, 1.5, 'liso', 0x4a3b2e);
    caja(a, b, 0.95, 1.35, 0.95, 1.55, 'liso', SETO);
  };
  jardinera(6.5, 12.4);
  jardinera(14.8, 17.0);
  jardinera(20.6, 23.6);
  jardinera(25.8, 31.6);
  caja(31.6, 32.2, 0, PB, 0.8, 2.0, 'ladrillo', LAD);
  caja(6.5, 7.0, 0, PB, 1.5, 2.0, 'ladrillo', LAD);
  vent('frente', 7.4, 9.0, 1.4, 2.6, 2.0, 2);
  pano('frente', 9.3, 10.3, 0.1, 2.85, 1.98, 'concreto', BEI);
  vent('frente', 10.6, 12.1, 1.4, 2.6, 2.0, 2);
  vent('frente', 15.1, 16.6, 1.4, 2.6, 2.0, 2);
  vent('frente', 21.2, 23.2, 1.4, 2.6, 2.0, 2);
  vent('frente', 26.2, 28.0, 1.4, 2.6, 2.0, 2);
  pano('frente', 28.3, 29.4, 0.1, 2.85, 1.98, 'concreto', CON);
  vent('frente', 29.7, 31.3, 1.4, 2.6, 2.0, 2);

  // entrance: steps, glazed door, side lights and canopy
  caja(17.0, 20.6, 0, 0.16, 0.85, 2.0, 'concreto', BEI);
  caja(17.0, 20.6, 0.16, 0.32, 1.2, 2.0, 'concreto', BEI);
  ventana('frente', 17.4, 18.1, 0.35, 2.6, 2.0, V);
  ventana('frente', 18.1, 19.5, 0.35, 2.6, 2.0, { vidrio: 0x3c474c, marco: OSC, grosor: 0.1, nx: 2 });
  ventana('frente', 19.5, 20.2, 0.35, 2.6, 2.0, V);
  caja(16.9, 20.7, 2.75, 3.0, 0.8, 2.0, 'concreto', CON);
  baranda('der', 0.85, 2.0, 0.16, 17.06, { alto: 0.95, color: OSC, cada: 0.2 });
  baranda('izq', 0.85, 2.0, 0.16, 20.54, { alto: 0.95, color: OSC, cada: 0.2 });

  // ---------- left side ----------
  for (let j = 0; j < N; j++) {
    const y = PB + j * H;
    vent('izq', 4.6, 6.0, y + 0.9, y + 2.3, 0, 2);
    vent('izq', 9.2, 10.2, y + 1.2, y + 2.3, 0);
    vent('izq', 13.4, 15.4, y + 0.9, y + 2.3, 0, 2);
  }
  vent('izq', 5.0, 6.4, 1.5, 2.3, 0, 2);
  vent('izq', 13.6, 15.2, 1.5, 2.3, 0, 2);

  // ---------- right side ----------
  for (let j = 0; j < N; j++) {
    const y = PB + j * H;
    vent('der', 3.6, 5.0, y + 0.9, y + 2.3, 32.2, 2);
    vent('der', 9.6, 10.8, y + 1.2, y + 2.3, 32.2);
    vent('der', 15.0, 16.6, y + 0.9, y + 2.3, 31.4, 2);
  }

  // ---------- back ----------
  const atras = [[1.2, 3.6], [5.0, 7.4], [8.8, 10.0], [11.4, 13.8], [15.2, 17.6], [18.8, 20.8], [28.0, 30.4]];
  for (let j = 0; j <= N; j++) {
    const y = j === 0 ? 0.2 : PB + (j - 1) * H;
    for (const w of atras) {
      vent('fondo', w[0], w[1], y + 0.9, y + 2.3, 17.8, w[1] - w[0] > 1.5 ? 2 : 1);
      if (j > 0) pano('fondo', w[0], w[1], y + 0.25, y + 0.85, 17.815, 'concreto', CON);
    }
    vent('fondo', 23.8, 25.2, y + 1.1, y + 2.3, 18.0);
  }

  // ---------- roof and parapets ----------
  techo(6.5, 31.4, 1.3, 17.8, TOP + 0.02, 'concreto', ROOF);
  techo(0, 6.5, 3.2, 17.8, TOP + 0.02, 'concreto', ROOF);
  const muro = (x0, x1, z0, z1) => {
    caja(x0, x1, TOP, PAR, z0, z1, 'ladrillo', LAD);
    caja(x0, x1, PAR, PAR + 0.1, z0, z1, 'concreto', CON);
  };
  muro(0, 6.5, 3.2, 3.5);
  muro(6.5, 6.8, 1.35, 3.5);
  muro(0, 0.3, 3.5, 17.5);
  muro(0, 31.4, 17.5, 17.8);
  muro(31.9, 32.2, 1.35, 13.8);
  muro(31.1, 32.2, 13.8, 14.1);
  muro(31.1, 31.4, 14.1, 17.5);

  // set-back brick penthouse with stepped top
  const P1 = 16.9;
  caja(3.5, 28.5, TOP, P1, 5.0, 15.5, 'ladrillo', LADC);
  caja(3.4, 28.6, P1, P1 + 0.15, 4.9, 15.6, 'concreto', CON);
  for (let i = 0; i < 6; i++) {
    const x = 4.5 + i * 4;
    vent('frente', x, x + 2.8, TOP + 0.3, TOP + 2.3, 5.0, 3);
    vent('fondo', x, x + 2.8, TOP + 0.9, TOP + 2.3, 15.5, 2);
  }
  vent('izq', 7, 9.4, TOP + 0.9, TOP + 2.3, 3.5, 2);
  vent('der', 7, 9.4, TOP + 0.9, TOP + 2.3, 28.5, 2);
  // lift and stair towers, chimneys
  caja(6.5, 11.5, P1 + 0.15, 18.2, 8, 13, 'ladrillo', LAD);
  caja(6.4, 11.6, 18.2, 18.3, 7.9, 13.1, 'concreto', CON);
  caja(20.5, 24, P1 + 0.15, 18.0, 9, 13, 'ladrillo', LAD);
  caja(20.4, 24.1, 18.0, 18.1, 8.9, 13.1, 'concreto', CON);
  caja(15, 16, P1 + 0.15, 17.9, 11, 11.8, 'ladrillo', LAD2);
  caja(26.4, 27.2, P1 + 0.15, 17.8, 7, 7.8, 'ladrillo', LAD2);
}
