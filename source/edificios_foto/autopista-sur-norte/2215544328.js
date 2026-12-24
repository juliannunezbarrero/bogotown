export const medidas = { ancho: 16.5, fondo: 23.6, alto: 9.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 16.5, D = 23.6;
  const TEAL = 0x45b9b3, JUNTA = 0x36a09b, AZUL = 0x1f3f7c, AZULOSC = 0x18305f;
  const BLANCO = 0xd9dde0, VID = 0x1b232c, GRIS = 0x9b9a94, COPING = 0x2f7f7c;
  const yB = 2.78, yR = 6.1, yP = 6.9, yT = 8.7, xT = 3.5, zT = 5;

  // ---- Main volumes ----
  caja(0, W, 0, yR, 0.3, D, 'concreto', GRIS);
  // Blue base, leaving the entrances recessed
  [[0, 4.4], [6.05, 6.3], [9.85, 10.25], [11.8, W]].forEach(([a, b]) =>
    caja(a, b, 0, yB, 0, 0.3, 'liso', AZUL));
  // Teal upper facade
  caja(0, W, yB, yP, 0, 0.3, 'liso', TEAL);
  // Side and rear parapets
  caja(0, 0.2, yR, yP, 0.3, D, 'concreto', GRIS);
  caja(W - 0.2, W, yR, yP, 0.3, D, 'concreto', GRIS);
  caja(0.2, W - 0.2, yR, yP, D - 0.2, D, 'concreto', GRIS);
  // Raised left volume
  caja(0, xT, yP, yT, 0, zT, 'liso', TEAL);
  caja(0.2, xT, yR, yP, 0.3, zT, 'liso', TEAL);

  // Copings
  caja(xT, W, yP, yP + 0.06, -0.04, 0.34, 'metal', COPING);
  caja(0, xT + 0.04, yT, yT + 0.06, -0.04, zT + 0.04, 'metal', COPING);

  // ---- Low metal roof behind the parapets ----
  const zm = D / 2;
  inclinado(0.2, W - 0.2, yR + 0.04, 0.3, yR + 0.65, zm, 'metal', 0x8d9294);
  inclinado(0.2, W - 0.2, yR + 0.65, zm, yR + 0.04, D - 0.2, 'metal', 0x8d9294);
  for (let i = 0; i < 4; i++) {
    const x = 4.6 + i * 3;
    inclinado(x, x + 0.9, yR + 0.27, 4, yR + 0.61, 10.5, 'liso', 0xc9d3d3);
    inclinado(x, x + 0.9, yR + 0.61, 13.1, yR + 0.27, 19.6, 'liso', 0xc9d3d3);
  }

  // ---- Facade panel joints ----
  [3.45, 4.12, 4.79, 5.75, 6.35].forEach(y => {
    // the lowest joints stop either side of the sign
    if (y < 4) {
      pano('frente', 0, 5.6, y, y + 0.025, -0.006, 'liso', JUNTA);
      pano('frente', 10.5, W, y, y + 0.025, -0.006, 'liso', JUNTA);
    } else pano('frente', 0, W, y, y + 0.025, -0.006, 'liso', JUNTA);
  });
  [7.0, 7.65, 8.25].forEach(y => {
    pano('frente', 0, xT, y, y + 0.025, -0.006, 'liso', JUNTA);
    pano('der', 0, zT, y, y + 0.025, xT + 0.006, 'liso', JUNTA);
  });
  [0.7, 1.4, 2.1].forEach(y => {
    pano('frente', 2.05, 4.4, y, y + 0.02, -0.006, 'liso', AZULOSC);
    pano('frente', 11.8, W, y, y + 0.02, -0.006, 'liso', AZULOSC);
  });

  // ---- Louvred service door on the left ----
  caja(0.22, 2.02, 0.04, 2.7, -0.03, 0, 'metal', AZULOSC);
  rejilla(0.26, 1.34, 0.08, 2.66, 2, 1, (a, b, c, d) => {
    pano('frente', a, b, c, d, -0.036, 'metal', AZUL);
    for (let k = 0; k < 17; k++) {
      const y = c + 0.1 + k * 0.142;
      pano('frente', a + 0.07, b - 0.07, y, y + 0.055, -0.042, 'metal', 0x12264d);
    }
  }, { margenX: 0.02, margenY: 0 });
  pano('frente', 1.38, 1.98, 0.08, 2.66, -0.036, 'metal', AZUL);
  caja(0.84, 0.88, 1.15, 1.35, -0.08, -0.03, 'metal', 0x9aa0a6);

  // ---- Entrances: glazing behind white horizontal bars ----
  function reja(a, b, hojas) {
    const y0 = 0.3, y1 = yB, w = (b - a) / hojas;
    ventana('frente', a, b, y0, y1, 0.3, { vidrio: VID, marco: BLANCO, grosor: 0.08, saliente: 0.14 });
    for (let i = 0; i < hojas; i++) {
      const l = a + i * w, r = l + w;
      caja(l, l + 0.07, y0, y1, 0.12, 0.3, 'metal', BLANCO);
      caja(r - 0.07, r, y0, y1, 0.12, 0.3, 'metal', BLANCO);
      caja(l + 0.07, r - 0.07, y0, y0 + 0.14, 0.14, 0.3, 'metal', BLANCO);
      for (let k = 1; k < 11; k++) {
        const y = y0 + 0.1 + k * 0.212;
        caja(l + 0.07, r - 0.07, y, y + 0.055, 0.17, 0.3, 'metal', BLANCO);
      }
    }
  }
  reja(4.4, 6.05, 1);
  reja(6.3, 9.85, 4);
  reja(10.25, 11.8, 1);

  // ---- Plinth, steps and handrails ----
  caja(4.4, 11.8, 0, 0.3, 0.02, 0.3, 'concreto', 0xa5a19a);
  caja(3.7, 12.2, 0, 0.3, -0.9, 0, 'concreto', 0xa5a19a);
  caja(9.95, 11.85, 0, 0.15, -1.25, -0.9, 'concreto', 0xb0aca4);
  [10.02, 11.76].forEach(x => {
    baranda('der', -0.88, -0.03, 0.3, x, { alto: 0.9, color: 0xaeb4b8, cada: 0.42 });
    caja(x - 0.025, x + 0.025, 0.15, 1.05, -1.2, -1.15, 'metal', 0xaeb4b8);
    cuad([x, 1.0, -1.2], [x, 1.05, -1.2], [x, 1.2, -0.86], [x, 1.15, -0.86], 'metal', 0xaeb4b8);
  });

  // ---- Strip windows with small white-framed end panes ----
  function franja(a, b, c, d, izq) {
    ventana('frente', a, b, c, d, 0, { vidrio: 0x4a545b, marco: BLANCO, grosor: 0.05, saliente: 0.05 });
    if (izq) caja(a + 0.24, a + 0.29, c, d, -0.05, 0, 'metal', BLANCO);
    caja(b - 0.29, b - 0.24, c, d, -0.05, 0, 'metal', BLANCO);
  }
  franja(0.22, 2.35, 5.05, 5.56, true);
  franja(12.95, 15.4, 2.22, 2.76, true);

  // ---- Logo: four pale petals and a blue cross ----
  const cx = 6.27, cy = 3.42;
  function petalo(px, py, r, z, col) {
    const p = [];
    for (let i = 0; i < 12; i++) {
      const t = i * Math.PI / 6;
      p.push([px + r * Math.cos(t), py + r * Math.sin(t), z]);
    }
    for (let i = 1; i < 11; i += 2) cuad(p[0], p[i], p[i + 1], p[(i + 2) % 12], 'liso', col);
  }
  caja(cx - 0.3, cx + 0.3, cy - 0.3, cy + 0.3, -0.05, 0, 'liso', 0xa9d8ec);
  [[-0.24, 0.24], [0.24, 0.24], [-0.24, -0.24], [0.24, -0.24]].forEach(([dx, dy], i) =>
    petalo(cx + dx, cy + dy, 0.29, -0.052 - i * 0.003, i % 2 ? 0xb9e0f0 : 0x9fd0e8));
  caja(cx - 0.35, cx + 0.35, cy - 0.115, cy + 0.115, -0.1, 0, 'liso', 0x1c4696);
  caja(cx - 0.115, cx + 0.115, cy - 0.35, cy + 0.35, -0.104, 0, 'liso', 0x1c4696);

  // ---- Lettering ----
  aviso('frente', 7.2, 9.75, 3.24, 4.08, -0.02, 'c.m.t.', { fondo: TEAL, tinta: 0x1b3f8c });
  aviso('frente', 7.2, 10.0, 2.92, 3.2, -0.02, 'Centro de especialistas', { fondo: TEAL, tinta: 0x1b3f8c });
  caja(9.8, 10.22, 3.3, 3.46, -0.05, 0, 'liso', 0xa9b83a);

  // ---- Service mast on the left corner ----
  caja(0.1, 0.16, 7.6, 9.5, -0.06, 0, 'metal', 0x8b9190);
  caja(0.16, 0.42, 9.44, 9.5, -0.06, 0, 'metal', 0x8b9190);

  // ---- Rear facade (inferred) ----
  rejilla(1.2, 15.3, 3.6, 5.0, 5, 1, (a, b, c, d) =>
    ventana('fondo', a, b, c, d, D, { vidrio: 0x35424c, marco: BLANCO, nx: 3 }),
    { margenX: 0.45, margenY: 0 });
  caja(7.3, 9.2, 0, 2.4, D - 0.1, D - 0.001, 'metal', AZULOSC);
  pano('fondo', 7.3, 9.2, 0.02, 2.4, D, 'metal', AZULOSC);
}
