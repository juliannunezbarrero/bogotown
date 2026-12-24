export const medidas = { ancho: 27.1, fondo: 23.7, alto: 21.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb07a52, LAD2 = 0xa06c47, GRIS = 0xb4b4b1, JUNTA = 0x8f908e, SOFITO = 0xc4c1b8;
  const CREMA = 0xcbc7bc, BLANCO = 0xdcdad3, NEGRO = 0x23262b, AMAR = 0xdfa03a, COBRE = 0x6b4032;
  const VID = 0x46525c, MAR = 0x1f2226;
  const FZ = 2.4, BACK = 23.2;

  // ---------- main masses ----------
  caja(0.3, 26.8, 0, 17.2, FZ, BACK, 'concreto', CREMA);
  caja(1.2, 21.6, 0, 3.95, 0.6, 2.6, 'liso', NEGRO);
  // left brick blade
  caja(0, 1.3, 0, 18.7, 0, 7.5, 'ladrillo', LAD);
  // right brick blade
  caja(25.8, 27.1, 0, 21.5, 0, 11, 'ladrillo', LAD);
  // inner brick tower, hanging above the gate
  caja(21.5, 25.1, 4.0, 21.5, 0, 9, 'ladrillo', LAD);
  // dark recess between both brick volumes
  caja(25.0, 25.9, 3.9, 21.0, 1.2, 9, 'liso', 0x3a2c27);
  // relief courses on the brick
  for (let i = 0; i < 14; i++) {
    const y = 4.5 + i * 1.22;
    pano('frente', 21.5, 25.1, y, y + 0.42, -0.02, 'ladrillo', LAD2);
  }

  // ---------- recessed facade windows ----------
  const pisos = [[4.5, 7.1], [7.7, 10.1], [10.9, 13.3], [13.9, 16.3]];
  const op = (nx, ny) => ({ vidrio: VID, marco: MAR, grosor: 0.08, saliente: 0.07, nx: nx, ny: ny });
  pisos.forEach((f, k) => {
    if (k > 0) ventana('frente', 1.5, 7.9, f[0], f[1], FZ, op(4, 1));
    ventana('frente', 8.2, 9.8, f[0], f[1], FZ, op(1, 1));
    ventana('frente', 10.8, 16.8, f[0], f[1], FZ, op(3, 1));
    ventana('frente', 17.8, 21.4, f[0], f[1], FZ, op(2, 1));
    // low transom bar on the right hand windows
    caja(17.8, 21.4, f[0] + 0.5, f[0] + 0.56, FZ - 0.08, FZ + 0.02, 'metal', MAR);
  });

  // ---------- stone balcony bands ----------
  const junta = (a0, a1, y, p) => pano('frente', a0, a1, y - 0.012, y + 0.012, p - 0.015, 'liso', JUNTA);
  const jv = (x, y0, y1, p) => pano('frente', x - 0.011, x + 0.011, y0, y1, p - 0.015, 'liso', JUNTA);

  // band 1, with its long horizontal slot
  const Z1 = -0.5;
  caja(1.3, 21.5, 3.9, 4.15, 0, 2.5, 'liso', SOFITO);
  caja(1.3, 19.2, 3.9, 4.15, Z1, 0.05, 'liso', SOFITO);
  caja(1.3, 19.2, 3.92, 6.5, Z1 - 0.01, -0.1, 'concreto', GRIS);
  caja(1.3, 19.2, 7.4, 8.1, Z1 - 0.01, -0.1, 'concreto', GRIS);
  caja(1.3, 4.5, 6.5, 7.4, Z1 - 0.01, -0.1, 'concreto', GRIS);
  caja(13.7, 19.2, 6.5, 7.4, Z1 - 0.01, -0.1, 'concreto', GRIS);
  caja(18.9, 19.2, 4.1, 8.1, -0.15, 2.45, 'concreto', GRIS);
  for (let r = 1; r < 8; r++) {
    const y = 3.92 + r * 0.522;
    if (y > 6.5 && y < 7.4) {
      junta(1.3, 4.5, y, Z1 - 0.01);
      junta(13.7, 19.2, y, Z1 - 0.01);
    } else junta(1.3, 19.2, y, Z1 - 0.01);
  }
  for (let r = 0; r < 8; r++) {
    const y0 = 3.92 + r * 0.522, y1 = y0 + 0.522;
    for (let x = 2.4 + (r * 0.83) % 2.2; x < 19; x += 2.2) {
      if (y1 > 6.45 && y0 < 7.45 && x > 4.4 && x < 13.8) continue;
      jv(x, y0, y1, Z1 - 0.01);
    }
  }
  // glass balustrade between band 1 and the tower
  baranda('frente', 19.2, 21.5, 4.15, 0.08, { alto: 1.15, color: 0x9aa3a6, vidrio: 0xa9bcc0 });

  // bands 2 and 3
  const banda = (x0, x1, y0, y1, z, cierraDer) => {
    caja(x0, x1, y0, y0 + 0.25, z + 0.02, 2.5, 'liso', SOFITO);
    caja(x0, x1, y0 + 0.02, y1, z, z + 0.3, 'concreto', GRIS);
    caja(x0, x0 + 0.3, y0 + 0.02, y1, z + 0.25, 2.45, 'concreto', GRIS);
    if (cierraDer) caja(x1 - 0.3, x1, y0 + 0.02, y1, z + 0.25, 2.45, 'concreto', GRIS);
    const h = (y1 - y0) / 4;
    for (let r = 0; r < 4; r++) {
      if (r) junta(x0, x1, y0 + r * h, z);
      for (let x = x0 + 0.9 + (r * 0.83) % 2.2; x < x1 - 0.2; x += 2.2) jv(x, y0 + 0.02 + r * h, y0 + (r + 1) * h, z);
    }
    for (let x = x0 + 1.6; x < x1 - 0.5; x += 4) caja(x, x + 0.16, y0 - 0.03, y0 + 0.02, 1.2, 1.36, 'liso', 0x333333);
  };
  banda(6.8, 21.5, 10.3, 12.4, 0.05, false);
  banda(1.3, 19.3, 13.5, 15.5, 0.05, true);

  // ---------- KAMBORA raised letters ----------
  const TINTA = 0x26282b, zf = -0.64, zb = -0.5;
  const trazo = (xa, ya, xb, yb) => {
    const dx = xb - xa, dy = yb - ya, L = Math.sqrt(dx * dx + dy * dy), t = 0.06;
    const nx = -dy / L * t, ny = dx / L * t;
    const p = [[xa + nx, ya + ny], [xb + nx, yb + ny], [xb - nx, yb - ny], [xa - nx, ya - ny]];
    cuad([p[0][0], p[0][1], zf], [p[1][0], p[1][1], zf], [p[2][0], p[2][1], zf], [p[3][0], p[3][1], zf], 'liso', TINTA);
    for (let i = 0; i < 4; i++) {
      const a = p[i], b = p[(i + 1) % 4];
      cuad([a[0], a[1], zf], [b[0], b[1], zf], [b[0], b[1], zb], [a[0], a[1], zb], 'liso', 0x17181a);
    }
  };
  const letras = {
    K: [[0, 0, 0, 1], [0, 0.42, 1, 1], [0.3, 0.6, 1, 0]],
    A: [[0, 0, 0.5, 1], [0.5, 1, 1, 0], [0.2, 0.3, 0.8, 0.3]],
    M: [[0, 0, 0, 1], [0, 1, 0.5, 0.4], [0.5, 0.4, 1, 1], [1, 1, 1, 0]],
    B: [[0, 0, 0, 1], [0, 1, 0.85, 1], [0, 0.52, 0.9, 0.52], [0, 0, 0.95, 0], [0.88, 1, 0.88, 0.52], [1, 0.52, 1, 0]],
    O: [[0, 0.1, 0, 0.9], [1, 0.1, 1, 0.9], [0.1, 1, 0.9, 1], [0.1, 0, 0.9, 0], [0, 0.9, 0.1, 1], [0.9, 1, 1, 0.9], [0, 0.1, 0.1, 0], [0.9, 0, 1, 0.1]],
    R: [[0, 0, 0, 1], [0, 1, 0.9, 1], [0, 0.48, 0.9, 0.48], [0.95, 1, 0.95, 0.48], [0.45, 0.48, 1, 0]]
  };
  'KAMBORA'.split('').forEach((c, i) => {
    const x = 3.1 + i * 0.57, w = 0.39, y = 4.8, h = 0.85;
    letras[c].forEach(s => trazo(x + s[0] * w, y + s[1] * h, x + s[2] * w, y + s[3] * h));
  });

  // ---------- ground floor: garage gate and louvred front ----------
  rejilla(1.7, 9.2, 1.5, 3.4, 8, 2, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, 0.57, 'vidrio', 0x30373e);
  }, { margenX: 0.07, margenY: 0.07 });
  for (let i = 0; i < 26; i++) {
    const y = 0.12 + i * 0.145;
    caja(1.3, 9.4, y, y + 0.055, 0.44, 0.61, 'metal', 0x30343a);
  }
  [1.3, 3.3, 5.3, 7.3, 9.3].forEach(x => caja(x, x + 0.1, 0, 3.9, 0.4, 0.62, 'metal', 0x292c31));
  [2.5, 4.9, 8.6].forEach(x => pano('frente', x, x + 0.38, 2.75, 2.92, 0.42, 'liso', 0xc9cccd));
  [[9.6, 13.4], [13.6, 17.4], [17.6, 21.3]].forEach(v => {
    ventana('frente', v[0], v[1], 0.5, 3.6, 0.6, { vidrio: 0x3b464e, marco: MAR, nx: 3, ny: 1 });
  });
  for (let i = 0; i < 18; i++) {
    const y = 0.15 + i * 0.21;
    caja(9.4, 21.5, y, y + 0.06, 0.3, 0.42, 'metal', 0x2a2d32);
  }
  [9.45, 13.45, 17.45, 21.35].forEach(x => caja(x, x + 0.12, 0, 3.9, 0.3, 0.62, 'metal', 0x25282c));
  // brick pier and metal service door below the tower
  caja(21.5, 22.0, 0, 4.05, 0.3, 2.5, 'ladrillo', LAD);
  caja(22.0, 25.85, 0, 4.05, 1.0, 2.5, 'metal', 0x3b3f46);
  [23.25, 24.55].forEach(x => pano('frente', x, x + 0.04, 0.05, 3.2, 0.98, 'liso', 0x1d2024));
  pano('frente', 22.0, 25.8, 3.2, 3.25, 0.98, 'liso', 0x1d2024);
  pano('frente', 22.15, 22.4, 2.7, 2.95, 0.98, 'liso', 0xc9a545);

  // ---------- white cornice and penthouse ----------
  caja(1.3, 21.5, 16.45, 17.25, 1.9, 2.6, 'liso', BLANCO);
  caja(10.5, 25.7, 17.1, 19.9, 3.4, 17, 'liso', CREMA);
  ventana('frente', 11.1, 21.4, 17.3, 19.75, 3.4, { vidrio: 0x5d707c, marco: 0x3a2f2b, grosor: 0.09, nx: 7, ny: 1 });
  caja(10.9, 21.5, 19.85, 20.12, 2.1, 17.3, 'metal', COBRE);
  caja(21.4, 25.8, 19.85, 20.05, 8.8, 17.3, 'metal', COBRE);
  [11.1, 14.5, 17.9, 21.3].forEach(x => caja(x, x + 0.09, 17.2, 19.9, 2.15, 2.24, 'metal', 0x3a2f2b));
  baranda('frente', 11.0, 21.5, 17.25, 2.1, { alto: 1.1, color: 0x4a4644, vidrio: 0x8fa3ad });

  // yellow cantilevered box: solid rear plus deep open frame
  caja(1.35, 10.9, 17.2, 20.8, 0.6, 10, 'liso', AMAR);
  caja(1.35, 10.9, 17.2, 17.65, -1.2, 0.62, 'liso', AMAR);
  caja(1.35, 10.9, 20.35, 20.8, -1.2, 0.62, 'liso', AMAR);
  caja(1.35, 1.8, 17.65, 20.35, -1.2, 0.62, 'liso', AMAR);
  caja(10.45, 10.9, 17.65, 20.35, -1.2, 0.62, 'liso', AMAR);
  ventana('frente', 3.0, 10.3, 17.9, 20.1, 0.6, { vidrio: VID, marco: MAR, nx: 4, ny: 1 });
  ventana('izq', 7.9, 8.9, 18.9, 20.2, 1.35, { vidrio: VID, marco: MAR, nx: 1, ny: 1 });

  // ---------- roof ----------
  techo(0.5, 26.6, 10, 23, 17.23, 'concreto', 0x8d8b85);
  caja(0.3, 0.55, 17.1, 17.9, 7.4, BACK, 'concreto', CREMA);
  caja(26.55, 26.8, 17.1, 17.9, 10.9, BACK, 'concreto', CREMA);
  caja(0.3, 26.8, 17.1, 17.9, BACK - 0.25, BACK, 'concreto', CREMA);
  techo(11, 21.4, 2.2, 17.2, 20.14, 'concreto', 0x77736d);
  caja(15, 19.5, 20.0, 21.2, 10, 14, 'concreto', 0xb9b5ab);
  caja(3, 5, 17.2, 18.3, 14, 16.5, 'metal', 0x9a9c9c);
  caja(6, 8, 17.2, 18.3, 14, 16.5, 'metal', 0x9a9c9c);
  ventana('fondo', 12, 24.5, 17.7, 19.6, 17, { vidrio: VID, marco: MAR, nx: 6, ny: 1 });

  // ---------- rear and side facades (inferred) ----------
  pisos.forEach(f => {
    rejilla(1.5, 25.6, f[0], f[1], 6, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0 + 0.3, y1, BACK, { vidrio: VID, marco: MAR, nx: 2, ny: 1 });
    }, { margenX: 0.45, margenY: 0 });
    pano('fondo', 0.3, 26.8, f[0] - 0.55, f[0] - 0.3, BACK + 0.02, 'liso', 0xaeaaa0);
    [13, 17, 21].forEach(z => {
      ventana('der', z - 0.7, z + 0.7, f[0] + 0.7, f[1] - 0.2, 26.8, { vidrio: VID, marco: MAR, nx: 2, ny: 1 });
    });
    [12, 18].forEach(z => {
      ventana('izq', z - 0.6, z + 0.6, f[0] + 0.7, f[1] - 0.2, 0.3, { vidrio: VID, marco: MAR, nx: 1, ny: 1 });
    });
  });
  ventana('fondo', 4, 10, 0.9, 3.2, BACK, { vidrio: VID, marco: MAR, nx: 4, ny: 1 });
  ventana('fondo', 16, 22, 0.9, 3.2, BACK, { vidrio: VID, marco: MAR, nx: 4, ny: 1 });
  caja(12.2, 13.8, 0, 2.5, BACK - 0.05, BACK + 0.06, 'metal', 0x3b3f46);
}
