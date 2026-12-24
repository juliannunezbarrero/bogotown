export const medidas = { ancho: 9.1, fondo: 24.2, alto: 7.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe8e9ec, W2 = 0xdcdde0, GR = 0xb9bbbf, MET = 0x9a9da1, FR = 0xd5d8da;
  const GL = 0x8fa3a6, DK = 0x2c3338, ROOF = 0x9b9a96, SIDE = 0xd3d2cd;
  const X0 = 0.06, X1 = 9.1, ZB = 15.8, H2 = 3.05, HR = 6.0, HP = 6.3;

  // ---------- Main volume: ground floor with recessed porch and garage ----------
  caja(X0, 4.05, 0, H2, 0, ZB, 'liso', W);
  caja(4.05, 5.9, 0, H2, 1.3, ZB, 'liso', W);
  caja(5.9, 6.05, 0, H2, 0, ZB, 'liso', W);
  caja(6.05, 8.85, 0, H2, 0.22, ZB, 'liso', W);
  caja(8.85, X1, 0, H2, 0, ZB, 'liso', W);
  // upper floor
  caja(X0, X1, H2, HR, 0, ZB, 'liso', W);
  // soffits above the recesses
  cuad([4.05, 3.04, 0], [5.9, 3.04, 0], [5.9, 3.04, 1.3], [4.05, 3.04, 1.3], 'liso', W2);
  cuad([6.05, 3.04, 0], [8.85, 3.04, 0], [8.85, 3.04, 0.22], [6.05, 3.04, 0.22], 'liso', W2);

  // ---------- Roof, parapets and cornice ----------
  techo(X0, X1, 0, ZB, HR + 0.01, 'concreto', ROOF);
  caja(X0, X1, HR, HP, 0, 0.2, 'liso', W);
  caja(X0, X1, HR, HP, ZB - 0.15, ZB, 'liso', SIDE);
  caja(X0, X0 + 0.15, HR, HP, 0.2, ZB - 0.15, 'liso', SIDE);
  caja(X1 - 0.15, X1, HR, HP, 0.2, ZB - 0.15, 'liso', SIDE);
  caja(X0, X1, 6.04, 6.34, -0.14, 0.24, 'liso', W2);
  caja(X0, X1, 5.98, 6.04, -0.07, 0, 'liso', GR);
  // skylight over the stairs
  caja(4.0, 5.6, HR, 6.3, 7.0, 9.0, 'liso', W2);
  techo(4.1, 5.5, 7.1, 8.9, 6.31, 'vidrio', GL);

  // ---------- Rear wing ----------
  caja(0.12, 3.78, 0, 5.7, ZB, 24.18, 'liso', SIDE);
  techo(0.12, 3.78, ZB, 24.18, 5.71, 'concreto', ROOF);
  caja(0.12, 3.78, 5.7, 5.9, 24.03, 24.18, 'liso', SIDE);
  caja(3.63, 3.78, 5.7, 5.9, ZB, 24.03, 'liso', SIDE);
  caja(0.12, 0.27, 5.7, 5.9, ZB, 24.03, 'liso', SIDE);

  // ---------- Fine horizontal joints in the render ----------
  const junta = (a0, a1, y) => pano('frente', a0, a1, y, y + 0.025, -0.008, 'liso', GR);
  junta(X0, X1, 3.72);
  [[X0, 0.9], [3.25, 4.0], [5.03, 5.8], [8.3, X1]].forEach(s => {
    junta(s[0], s[1], 4.72);
    junta(s[0], s[1], 5.38);
  });
  [0.7, 1.35].forEach(y => junta(X0, 4.05, y));
  [2.0, 2.68].forEach(y => { junta(X0, 0.8, y); junta(3.0, 4.05, y); });

  // ---------- Three-part windows: small-pane sides, large centre ----------
  const triple = (a0, a1, y0, y1, w) => {
    ventana('frente', a0, a0 + w, y0, y1, 0, {vidrio: GL, marco: FR, grosor: 0.05, nx: 2, ny: 4});
    ventana('frente', a0 + w, a1 - w, y0, y1, 0, {vidrio: GL, marco: FR, grosor: 0.05});
    ventana('frente', a1 - w, a1, y0, y1, 0, {vidrio: GL, marco: FR, grosor: 0.05, nx: 2, ny: 4});
  };
  // projecting metal guard at the foot of the upper windows
  const guarda = (a0, a1) => {
    const z0 = -0.27, z1 = -0.23;
    [4.1, 4.33, 4.56].forEach(y => {
      const t = y === 4.33 ? 0.02 : 0.04;
      caja(a0, a1, y, y + t, z0, z1, 'metal', MET);
      caja(a0, a0 + 0.04, y, y + t, z1, 0, 'metal', MET);
      caja(a1 - 0.04, a1, y, y + t, z1, 0, 'metal', MET);
    });
    for (let i = 0; i <= 3; i++) {
      const x = a0 + (a1 - a0 - 0.04) * i / 3;
      caja(x, x + 0.04, 4.0, 4.6, z0, z1, 'metal', MET);
      caja(x, x + 0.04, 4.06, 4.1, z1, 0, 'metal', MET);
    }
  };
  triple(0.9, 3.25, 4.12, 5.65, 0.5);
  guarda(0.75, 3.3);
  triple(5.8, 8.3, 4.12, 5.65, 0.52);
  guarda(5.7, 8.38);

  // pair of narrow windows in the middle
  [[4.0, 4.45], [4.58, 5.03]].forEach(v => {
    ventana('frente', v[0], v[1], 4.74, 5.65, 0, {vidrio: 0x7d8b8c, marco: FR, grosor: 0.05});
    caja(v[0] + 0.03, v[1] - 0.03, 5.4, 5.44, -0.07, 0, 'metal', FR);
    caja(v[0] - 0.03, v[1] + 0.03, 4.69, 4.74, -0.08, 0, 'liso', W2);
  });

  // ground floor left window
  triple(0.8, 3.0, 1.2, 2.65, 0.48);
  caja(0.74, 3.06, 1.13, 1.2, -0.09, 0, 'liso', W2);

  // ---------- Entrance porch ----------
  caja(4.05, 5.9, 0, 0.51, 0.25, 1.3, 'concreto', 0xb9b5ac);
  caja(4.1, 5.85, 0, 0.34, -0.05, 0.25, 'concreto', 0xb9b5ac);
  caja(4.1, 5.85, 0, 0.17, -0.35, -0.05, 'concreto', 0xb9b5ac);
  caja(4.8, 5.65, 0.51, 0.53, 0.65, 1.1, 'liso', 0x35332f);
  // sidelight
  ventana('frente', 4.2, 4.72, 0.55, 2.75, 1.3, {vidrio: GL, marco: 0xe2e4e5, grosor: 0.05, nx: 2, ny: 6});
  // door with glazed upper part
  caja(4.8, 5.72, 0.51, 2.75, 1.24, 1.3, 'liso', 0xe2e2e1);
  caja(4.86, 5.66, 0.55, 2.69, 1.21, 1.24, 'liso', 0xf0f0ef);
  ventana('frente', 4.93, 5.59, 1.75, 2.55, 1.21, {vidrio: DK, marco: 0xf0f0ef, grosor: 0.04, saliente: 0.03, nx: 3, ny: 2});
  pano('frente', 4.98, 5.54, 0.7, 1.55, 1.2, 'liso', 0xdcdddd);
  caja(4.91, 4.95, 1.25, 1.55, 1.15, 1.21, 'metal', 0x777a7d);

  // ---------- Garage door: white slats with rows of dark panes ----------
  caja(6.05, 8.85, 0.03, 2.95, 0.15, 0.22, 'liso', 0xe4e4e2);
  caja(6.05, 8.85, 2.95, 3.05, 0.08, 0.22, 'metal', 0x6d6a66);
  for (let r = 0; r < 5; r++) {
    const y = 0.25 + r * 0.55;
    const n = 9, m = 6.13, paso = 2.64 / n;
    for (let i = 0; i < n; i++) {
      const x = m + i * paso;
      pano('frente', x + 0.025, x + paso - 0.025, y, y + 0.32, 0.14, 'vidrio', DK);
    }
    pano('frente', 6.05, 8.85, y + 0.425, y + 0.44, 0.142, 'liso', GR);
  }
  [6.05, 7.43, 8.81].forEach(x => caja(x, x + 0.04, 0.03, 2.95, 0.12, 0.15, 'liso', 0xd8d9d8));

  // ---------- Small facade fittings ----------
  caja(8.5, 8.75, 5.68, 5.92, -0.2, 0, 'metal', 0xc9c7bf);
  caja(8.68, 8.8, 3.1, 3.35, -0.14, 0, 'metal', 0x2f3032);
  caja(0.3, 0.42, 3.45, 3.56, -0.16, 0, 'metal', 0xc4c6c8);

  // satellite dish on the roof
  caja(1.1, 1.15, HR, 6.75, 0.8, 0.85, 'metal', 0x55585b);
  {
    const cx = 1.12, cy = 6.75, cz = 0.79, R = 0.3, n = 8;
    for (let i = 0; i < n; i += 2) {
      const p = k => {
        const a = k * Math.PI * 2 / n;
        return [cx + R * Math.cos(a), cy + R * Math.sin(a), cz + 0.12 * Math.sin(a) - 0.04];
      };
      cuad([cx, cy, cz], p(i), p(i + 1), p(i + 2), 'metal', 0x6a6d70);
    }
    caja(1.1, 1.14, 6.72, 6.75, 0.45, 0.82, 'metal', 0x55585b);
  }

  // ---------- Back and patio facades (inferred) ----------
  const op = {vidrio: GL, marco: FR, nx: 3};
  ventana('fondo', 4.4, 6.2, 4.1, 5.4, ZB, op);
  ventana('fondo', 6.9, 8.5, 4.1, 5.4, ZB, op);
  ventana('fondo', 4.4, 6.6, 0.1, 2.4, ZB, {vidrio: GL, marco: FR, nx: 3});
  ventana('fondo', 7.2, 8.5, 1.0, 2.4, ZB, {vidrio: GL, marco: FR, nx: 2});
  ventana('fondo', 1.0, 2.9, 3.9, 5.1, 24.18, op);
  ventana('fondo', 1.0, 2.9, 1.0, 2.3, 24.18, op);
  [17.0, 20.6].forEach(z => {
    ventana('der', z, z + 1.8, 3.9, 5.1, 3.78, op);
    ventana('der', z, z + 1.8, 1.0, 2.3, 3.78, op);
  });
}
