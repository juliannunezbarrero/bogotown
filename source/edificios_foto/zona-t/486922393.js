export const medidas = { ancho: 15.3, fondo: 41.2, alto: 17.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe4e5e8, W2 = 0xd3d5d9, LINE = 0xa9acb1, FR = 0x25272a, DARK = 0x1d1c1c;
  const BRICK = 0x8f5340, BEIGE = 0xaaa294, BROWN = 0x5e4a3d, ROOF = 0x8d8d8a, STEEL = 0x9a8f7c;
  const TOP = 14.45;

  // ---------- MAIN VOLUMES ----------
  // upper floors, front block (three bays stepping forward to the right)
  caja(0, 15, 4.9, 14.2, 1.35, 15.4, 'liso', W);
  caja(5.2, 9.6, 4.9, 14.2, 0.75, 1.35, 'liso', W);
  caja(9.6, 15, 4.9, 14.2, 0.15, 1.35, 'liso', W);
  // first floor, recessed below the overhang
  caja(0, 12.7, 2.1, 4.9, 1.5, 15.4, 'liso', W);
  caja(4.7, 12.7, 2.1, 4.9, 1.2, 1.5, 'liso', W);
  caja(8.9, 12.7, 2.1, 4.9, 0.8, 1.2, 'liso', W);
  // semi-basement
  caja(0, 0.9, 0, 2.1, 1.5, 6, 'liso', W);
  caja(6.3, 12.7, 0, 2.1, 1.5, 6, 'liso', W);
  caja(0, 15, 0, 4.9, 6, 15.4, 'liso', W);
  caja(12.7, 15, 0, 4.9, 5, 6, 'liso', W);
  caja(14.7, 15, 0, 4.9, 0.3, 5, 'liso', W);
  // link beside the light well, and rear block
  caja(0, 10.4, 0, 14.2, 15.4, 21.6, 'liso', W2);
  caja(0, 15.1, 0, 14.2, 21.6, 40.4, 'liso', W2);

  // ---------- FACADE BANDS WITH CHAMFERED STEPS ----------
  function chaflan(xa, za, xb, zb, y0, y1) {
    cuad([xa, y0, za], [xb, y0, zb], [xb, y1, zb], [xa, y1, za], 'liso', W);
    for (const y of [y0, y1]) {
      cuad([xa, y, za], [xb, y, zb], [xb, y, za + 0.15], [xa, y, za + 0.15], 'liso', W);
    }
  }
  function banda(y0, y1, xFin) {
    caja(0, 4.6, y0, y1, 1.2, 1.55, 'liso', W);
    caja(4.6, 5.1, y0, y1, 1.2, 1.55, 'liso', W);
    caja(5.1, 9.5, y0, y1, 0.6, 1.55, 'liso', W);
    caja(9.5, xFin, y0, y1, 0, 1.55, 'liso', W);
    chaflan(4.6, 1.2, 5.1, 0.6, y0, y1);
    chaflan(8.8, 0.6, 9.5, 0, y0, y1);
    // horizontal groove
    const g = y0 + (y1 - y0) * 0.62, h = g + 0.035;
    pano('frente', 0, 4.6, g, h, 1.19, 'liso', LINE);
    pano('frente', 5.1, 8.8, g, h, 0.59, 'liso', LINE);
    pano('frente', 9.5, xFin, g, h, -0.01, 'liso', LINE);
    cuad([4.6, g, 1.19], [5.1, g, 0.59], [5.1, h, 0.59], [4.6, h, 1.19], 'liso', LINE);
    cuad([8.8, g, 0.59], [9.5, g, -0.01], [9.5, h, -0.01], [8.8, h, 0.59], 'liso', LINE);
  }
  banda(2.1, 3.2, 12.7);
  banda(4.9, 6.0, 15);
  banda(7.6, 8.7, 15);
  banda(10.3, 11.4, 15);
  banda(13.0, TOP, 15);

  // ---------- UPPER WINDOWS ----------
  const L = [0.35, 0.75, 2.35, 3.95, 4.4];
  const M = [5.2, 5.65, 6.1, 7.95, 8.55];
  const R = [9.6, 10.15, 11.35, 11.85, 12.9, 13.35, 14.3, 14.65];
  const tonos = [
    [0xb5b0a2, 0xaaa594, 0xb5b0a2, 0x9d998b],
    [0xa3a9aa, 0x8e989c, 0xb4b5b1, 0x9ba1a1],
    [0x8fa1ab, 0x7f97a5, 0xa9afb0, 0x8b979c]
  ];
  function chaflanVidrio(xa, za, xb, zb, y0, y1, col) {
    cuad([xa, y0, za], [xb, y0, zb], [xb, y1, zb], [xa, y1, za], 'vidrio', col);
    const q = 0.02;
    const tira = (t0, t1, a, b) => {
      const x0 = xa + (xb - xa) * t0, x1 = xa + (xb - xa) * t1;
      const z0 = za + (zb - za) * t0 - q, z1 = za + (zb - za) * t1 - q;
      cuad([x0, a, z0], [x1, a, z1], [x1, b, z1], [x0, b, z0], 'metal', FR);
    };
    tira(0, 1, y0, y0 + 0.07);
    tira(0, 1, y1 - 0.07, y1);
    tira(0, 0.09, y0, y1);
    tira(0.91, 1, y0, y1);
  }
  for (let f = 0; f < 3; f++) {
    const y0 = 6.0 + 2.7 * f, y1 = y0 + 1.6, T = tonos[f];
    // white piers, flush with the bands
    caja(0, 0.35, y0, y1, 1.2, 1.35, 'liso', W);
    caja(4.4, 4.7, y0, y1, 1.2, 1.35, 'liso', W);
    caja(8.55, 8.9, y0, y1, 0.6, 0.75, 'liso', W);
    caja(14.65, 15, y0, y1, 0, 0.15, 'liso', W);
    const grupos = [[L, 1.35], [M, 0.75], [R, 0.15]];
    for (let b = 0; b < 3; b++) {
      const s = grupos[b][0], p = grupos[b][1];
      for (let i = 0; i < s.length - 1; i++) {
        let col = T[(i + b) % 4];
        if (b === 2 && i === 3 - 0 && f === 0) col = 0x343b3e;
        if (b === 2 && i === 2 && f === 0) col = 0x3b4346;
        if (b === 2 && i === 3 && f === 2) col = 0x59656c;
        ventana('frente', s[i], s[i + 1], y0, y1, p, {vidrio: col, marco: FR, grosor: 0.05});
        // blinds of the second floor
        if (f === 0 && !(b === 2 && (i === 2 || i === 3))) {
          for (let k = 1; k < 8; k++) {
            pano('frente', s[i] + 0.06, s[i + 1] - 0.06, y0 + k * 0.195, y0 + k * 0.195 + 0.025, p - 0.035, 'liso', 0x827d70);
          }
        }
      }
      // sill
      caja(s[0], s[s.length - 1], y0, y0 + 0.04, p - 0.19, p, 'liso', LINE);
    }
    chaflanVidrio(4.7, 1.35, 5.2, 0.75, y0, y1, T[1]);
    chaflanVidrio(8.9, 0.75, 9.6, 0.15, y0, y1, T[2]);
  }

  // ---------- FIRST FLOOR WINDOWS (dark, with security bars) ----------
  const bajos = [
    [[0.35, 0.8, 2.4, 4.0, 4.5], 1.5],
    [[4.85, 5.3, 5.8, 7.8, 8.6], 1.2],
    [[9.05, 9.5, 10.6, 11.1, 12.1, 12.55], 0.8]
  ];
  for (const g of bajos) {
    const s = g[0], p = g[1];
    for (let i = 0; i < s.length - 1; i++) {
      ventana('frente', s[i], s[i + 1], 3.2, 4.85, p, {vidrio: i % 2 ? 0x45433f : 0x55524c, marco: FR, grosor: 0.06});
    }
    for (let x = s[0] + 0.15; x < s[s.length - 1] - 0.05; x += 0.17) {
      pano('frente', x, x + 0.02, 3.25, 4.8, p - 0.05, 'metal', 0x77736b);
    }
  }

  // ---------- GARAGE AND SEMI-BASEMENT ----------
  pano('frente', 0.9, 6.3, 0, 2.1, 5.97, 'liso', DARK);
  pano('der', 1.5, 6, 0, 2.1, 0.92, 'liso', 0x37322e);
  pano('izq', 1.5, 6, 0, 2.1, 6.28, 'ladrillo', 0x6f4333);
  techo(0.9, 6.3, 1.5, 6, 0.02, 'concreto', 0x4c4641);
  rejilla(1.0, 6.2, 0.05, 2.05, 13, 1, (a0, a1, y0, y1) => {
    pano('frente', a0, a0 + 0.05, y0, y1, 5.94, 'metal', 0x45413d);
  });
  ventana('frente', 6.6, 8.75, 1.0, 1.95, 1.5, {vidrio: 0x3a4143, marco: FR, nx: 3});
  pano('frente', 9.05, 9.5, 0.7, 1.4, 1.48, 'metal', 0x4a4c4e);
  for (let i = 0; i < 5; i++) pano('frente', 9.08 + i * 0.09, 9.11 + i * 0.09, 0.72, 1.38, 1.46, 'metal', 0xb5b5b2);
  ventana('frente', 10.3, 11.8, 1.0, 1.95, 1.5, {vidrio: 0x3a4143, marco: FR, nx: 2});
  pano('frente', 6.3, 12.7, 0, 0.55, 1.48, 'ladrillo', BRICK);
  caja(0.12, 0.27, 3.5, 3.85, 1.42, 1.5, 'metal', 0x2b2b2b);

  // ---------- RECESSED ENTRANCE, RIGHT END ----------
  pano('der', 1.55, 5, 0, 4.9, 12.72, 'liso', BROWN);
  pano('izq', 0.32, 5, 1.9, 4.9, 14.68, 'liso', 0x75604f);
  pano('frente', 14.7, 15, 0, 4.9, 0.28, 'liso', 0xb9ab98);
  pano('frente', 12.7, 14.7, 0, 4.9, 4.98, 'liso', BROWN);
  caja(13.55, 14.7, 0, 1.9, 0.6, 5, 'liso', W);
  ventana('frente', 13.85, 14.4, 0.95, 1.55, 0.6, {vidrio: 0x5a5f60, marco: 0xd8d8d5, nx: 4, ny: 3});
  for (let i = 0; i < 9; i++) {
    caja(12.7, 13.55, 0, 0.21 * (i + 1), 1.6 + i * 0.3, 5, 'concreto', 0x8a7468);
  }
  baranda('frente', 12.7, 13.55, 0, 0.7, {alto: 1.7, color: 0xe8e8e6, cada: 0.12});
  ventana('frente', 12.95, 14.5, 1.92, 4.2, 4.98, {vidrio: 0x2e3130, marco: 0x4a3a2f, nx: 2});

  // ---------- RIGHT SIDE: WHITE STRIP, THEN BRICK IN A CONCRETE GRID ----------
  pano('der', 3.6, 15.4, 0, 14.2, 15.02, 'concreto', BEIGE);
  for (let f = 0; f < 5; f++) {
    const y0 = f === 0 ? 0.2 : 2.45 + (f - 1) * 2.7 + 0.35;
    const y1 = f === 0 ? 2.4 : Math.min(y0 + 2.3, 14.0);
    for (let k = 0; k < 3; k++) {
      const a = 3.95 + k * 3.85;
      pano('der', a, a + 3.5, y0, y1, 15.04, 'ladrillo', BRICK);
    }
  }
  ventana('der', 2.2, 2.95, 11.5, 12.9, 15, {vidrio: 0x4c5558, marco: FR, nx: 2});
  // rear block side
  pano('der', 21.6, 40.4, 0, 14.2, 15.12, 'concreto', BEIGE);
  for (let f = 0; f < 5; f++) {
    const y0 = f === 0 ? 0.2 : 2.8 + (f - 1) * 2.7;
    const y1 = f === 0 ? 2.4 : Math.min(y0 + 2.3, 14.0);
    for (let k = 0; k < 4; k++) {
      const a = 21.95 + k * 4.62;
      pano('der', a, a + 4.25, y0, y1, 15.14, 'ladrillo', BRICK);
    }
  }

  // ---------- LIGHT WELL AND BACK WINDOWS ----------
  for (let f = 0; f < 4; f++) {
    const y0 = 3.3 + 2.7 * f, y1 = y0 + 1.5;
    ventana('der', 16.2, 18.2, y0, y1, 10.4, {vidrio: 0x7e898c, marco: FR, nx: 3});
    ventana('der', 18.9, 20.9, y0, y1, 10.4, {vidrio: 0x7e898c, marco: FR, nx: 3});
    ventana('fondo', 11.4, 14.2, y0, y1, 15.4, {vidrio: 0x7e898c, marco: FR, nx: 3});
    ventana('frente', 11.6, 14.4, y0, y1, 21.6, {vidrio: 0x7e898c, marco: FR, nx: 3});
    ventana('fondo', 0.6, 4.6, y0, y1, 40.4, {vidrio: 0x8b979c, marco: FR, nx: 4});
    ventana('fondo', 5.4, 9.4, y0, y1, 40.4, {vidrio: 0x8b979c, marco: FR, nx: 4});
    ventana('fondo', 10.3, 14.5, y0, y1, 40.4, {vidrio: 0x8b979c, marco: FR, nx: 4});
    pano('fondo', 0, 15.1, y0 - 0.5, y0 - 0.46, 40.42, 'liso', LINE);
  }
  ventana('fondo', 1, 5, 0.1, 2.2, 40.4, {vidrio: 0x6e7a7d, marco: FR, nx: 4});
  ventana('fondo', 9.5, 14, 0.1, 2.2, 40.4, {vidrio: 0x6e7a7d, marco: FR, nx: 4});

  // ---------- ROOF AND PARAPETS ----------
  techo(0, 15, 1.55, 15.4, 14.22, 'concreto', ROOF);
  techo(0, 10.4, 15.4, 21.6, 14.22, 'concreto', ROOF);
  techo(0, 15.1, 21.6, 40.4, 14.22, 'concreto', ROOF);
  caja(0, 0.15, 14.2, TOP, 1.55, 40.4, 'liso', W);
  caja(14.85, 15, 14.2, TOP, 1.55, 15.4, 'liso', W);
  caja(10.4, 15, 14.2, TOP, 15.25, 15.4, 'liso', W);
  caja(10.25, 10.4, 14.2, TOP, 15.4, 21.6, 'liso', W);
  caja(10.4, 15.1, 14.2, TOP, 21.6, 21.75, 'liso', W);
  caja(14.95, 15.1, 14.2, TOP, 21.75, 40.4, 'liso', W);
  caja(0.15, 14.95, 14.2, TOP, 40.25, 40.4, 'liso', W);
  caja(4, 8, 14.2, 16.6, 24, 29, 'liso', W2);
  ventana('fondo', 5.5, 6.5, 14.25, 16.2, 29, {vidrio: 0x596164, marco: FR});

  // ---------- ROOF TERRACE: GLAZED PENTHOUSE AND GLASS CANOPIES ----------
  caja(0.5, 9.0, 14.2, 16.45, 3.3, 13, 'liso', W2);
  caja(9.0, 14.4, 14.2, 16.8, 3.3, 13, 'liso', W2);
  ventana('frente', 0.7, 4.6, 14.3, 16.3, 3.3, {vidrio: 0x7d8a8f, marco: STEEL, nx: 4});
  ventana('frente', 5.2, 8.7, 14.3, 16.3, 3.3, {vidrio: 0x7d8a8f, marco: STEEL, nx: 4});
  ventana('frente', 9.3, 14.2, 14.3, 16.6, 3.3, {vidrio: 0x7d8a8f, marco: STEEL, nx: 5});
  ventana('der', 4, 8, 14.6, 16.4, 14.4, {vidrio: 0x7d8a8f, marco: STEEL, nx: 4});

  // glass balustrades following the stepped front
  const VB = 0xa9b6ba;
  baranda('frente', 0.05, 4.6, TOP, 1.26, {alto: 1.0, color: STEEL, vidrio: VB});
  baranda('frente', 5.1, 8.8, TOP, 0.66, {alto: 1.0, color: STEEL, vidrio: VB});
  baranda('frente', 9.5, 14.95, TOP, 0.06, {alto: 1.0, color: STEEL, vidrio: VB});
  cuad([4.6, TOP, 1.26], [5.1, TOP, 0.66], [5.1, TOP + 1, 0.66], [4.6, TOP + 1, 1.26], 'vidrio', VB);
  cuad([8.8, TOP, 0.66], [9.5, TOP, 0.06], [9.5, TOP + 1, 0.06], [8.8, TOP + 1, 0.66], 'vidrio', VB);
  baranda('der', 0.06, 6, TOP, 14.93, {alto: 1.0, color: STEEL, vidrio: VB});
  baranda('izq', 1.26, 6, TOP, 0.07, {alto: 1.0, color: STEEL, vidrio: VB});

  function marquesina(x0, x1, zf, zPoste, y, n, px0, px1) {
    // translucent panes and steel frame, tied to the penthouse
    cuad([x0, y + 0.08, zf], [x1, y + 0.08, zf], [x1, y + 0.08, 3.4], [x0, y + 0.08, 3.4], 'vidrio', 0xdce3e3);
    for (let i = 0; i <= n; i++) {
      const x = x0 + (x1 - x0 - 0.06) * i / n;
      caja(x, x + 0.06, y, y + 0.1, zf, 3.4, 'metal', STEEL);
    }
    caja(x0, x1, y, y + 0.1, zf, zf + 0.06, 'metal', STEEL);
    caja(x0, x1, y, y + 0.1, zPoste, zPoste + 0.06, 'metal', STEEL);
    const m = 4;
    for (let i = 0; i <= m; i++) {
      const x = px0 + (px1 - px0 - 0.07) * i / m;
      caja(x, x + 0.07, TOP - 0.02, y + 0.02, zPoste, zPoste + 0.07, 'metal', STEEL);
    }
  }
  marquesina(0.05, 4.75, 1.22, 1.3, 16.3, 7, 0.05, 4.6);
  marquesina(4.95, 8.9, 0.62, 0.7, 16.35, 6, 5.1, 8.8);
  marquesina(9.0, 15.2, -0.35, 0.1, 16.68, 9, 9.5, 14.95);

  // dark chimney between the left and middle bays
  caja(4.76, 5.14, 14.2, 17.0, 2.2, 2.6, 'metal', 0x4a4341);
  caja(4.7, 5.2, 17.0, 17.12, 2.14, 2.66, 'metal', 0x3a3533);
}
