export const medidas = { ancho: 8.8, fondo: 16.2, alto: 8.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xc9b88c, CONC = 0x8f897c, CONC2 = 0x77736a, OSC = 0x24211f, BASE = 0x35303a;
  const LAD = 0xb28c60, LADR = 0x8a4a35, NEGRO = 0x1b1a1c, MARCO = 0xb5ad98, VID = 0x39434a;
  const ROSA = 0xd9798c, ROJO = 0xa83546, AZUL = 0x4a86bd, BLANCO = 0xc9c9c4;
  const PIEDRA = [0xc8b78c, 0xb9a67b, 0xd3c6a0, 0xa99770, 0xc2b594, 0xb3a98c];
  const FG = 2.2, FU = 2.05, DG = 8.35, DU = 8.55, L = 0.3, B = 16.0;

  const h = (i, j) => { const v = Math.sin(i * 12.9898 + j * 78.233) * 43758.5453; return v - Math.floor(v); };
  const P = (cara, a, y, p) => (cara === 'frente' || cara === 'fondo') ? [a, y, p] : [p, y, a];
  // painted strokes on a wall
  const trazo = (cara, pts, p, w, color) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const [a, b] = pts[i], [c, d] = pts[i + 1];
      const len = Math.sqrt((c - a) * (c - a) + (d - b) * (d - b));
      if (len < 0.001) continue;
      const nx = -(d - b) / len * w / 2, ny = (c - a) / len * w / 2;
      cuad(P(cara, a + nx, b + ny, p), P(cara, c + nx, d + ny, p), P(cara, c - nx, d - ny, p), P(cara, a - nx, b - ny, p), 'liso', color);
    }
  };
  // looping graffiti lettering
  const firma = (cara, a0, a1, y0, y1, p, w, color, letras, semilla) => {
    const paso = (a1 - a0) / letras, cy = (y0 + y1) / 2, ry = (y1 - y0) / 2;
    for (let k = 0; k < letras; k++) {
      const cx = a0 + paso * (k + 0.5), pts = [];
      const giro = h(k, semilla) * 6.28;
      for (let i = 0; i <= 9; i++) {
        const t = giro + i * 0.62;
        const r = 0.68 + 0.3 * h(i, k + semilla);
        pts.push([cx + Math.cos(t) * paso * 0.52 * r, cy + Math.sin(t) * ry * r]);
      }
      trazo(cara, pts, p, w, color);
      trazo(cara, [[cx - paso * 0.3, y0 + ry * 0.3], [cx + paso * 0.05, cy + ry * 0.35], [cx + paso * 0.32, y0 + ry * 0.45]], p, w, color);
    }
  };
  // irregular stone cladding
  const lajas = (cara, a0, a1, y0, y1, p, s) => {
    const filas = Math.max(1, Math.round((y1 - y0) / 0.42)), dy = (y1 - y0) / filas;
    for (let j = 0; j < filas; j++) {
      let a = a0, i = 0;
      while (a < a1 - 0.01) {
        let b = a + 0.4 + 0.55 * h(i + s, j);
        if (b > a1 - 0.2) b = a1;
        pano(cara, a + 0.01, b - 0.01, y0 + j * dy + 0.01, y0 + (j + 1) * dy - 0.01, p, 'liso', PIEDRA[Math.floor(h(i + 3 * s, j + 7) * 6) % 6]);
        a = b; i++;
      }
    }
  };
  // hollow-block parapet with visible blocks
  const bloques = (cara, a0, a1, y0, y1, p) => {
    const n = Math.max(1, Math.round((y1 - y0) / 0.24)), dy = (y1 - y0) / n;
    for (let j = 0; j < n; j++) {
      let a = a0 + (j % 2) * 0.2, i = 0;
      while (a + 0.4 <= a1 + 0.001) {
        const c = [0xb48e60, 0xa87d52, 0xc09c6c, 0x9c7450][Math.floor(h(i, j + a0) * 4) % 4];
        pano(cara, a + 0.012, a + 0.388, y0 + j * dy + 0.012, y0 + (j + 1) * dy - 0.012, p, 'liso', c);
        a += 0.4; i++;
      }
    }
  };

  // ---------- GROUND FLOOR ----------
  caja(L, 8.1, 0, 2.9, 2.65, B, 'concreto', 0x9a8f78);
  caja(L, 1.65, 0, 2.9, FG, 2.7, 'concreto', CREMA);
  caja(3.2, 5.0, 0, 2.9, FG, 2.7, 'concreto', 0xa99b7c);
  caja(7.65, DG, 0, 2.9, FG, 2.7, 'liso', 0x6d3529);
  lajas('frente', L, 1.65, 0.2, 2.9, FG - 0.015, 1);
  lajas('frente', 3.2, 5.0, 0.2, 2.9, FG - 0.015, 5);
  firma('frente', 3.4, 4.8, 1.3, 1.9, FG - 0.03, 0.03, 0xa8483f, 5, 3);
  pano('frente', 7.9, 8.2, 2.2, 2.75, FG - 0.02, 'liso', 0xd8d6cc);
  firma('frente', 7.7, 8.3, 0.4, 1.9, FG - 0.02, 0.03, 0x2b1c1a, 2, 9);

  // main door
  caja(1.65, 3.2, 0, 0.18, 2.3, 2.7, 'concreto', CONC);
  pano('frente', 1.65, 3.2, 0.18, 2.9, 2.63, 'metal', OSC);
  for (let i = 0; i < 3; i++) {
    const a = 1.7 + i * 0.5;
    ventana('frente', a, a + 0.46, 0.9, 2.65, 2.62, {vidrio: 0x23282b, marco: 0x191716, grosor: 0.05, nx: 2, ny: 4});
    caja(a, a + 0.46, 0.2, 0.86, 2.57, 2.64, 'metal', 0x2b2522);
  }

  // shopfront with white security grille
  caja(5.0, 7.65, 2.72, 2.9, 2.35, 2.7, 'concreto', 0x40382f);
  caja(5.0, 7.65, 0, 0.14, 2.3, 2.7, 'concreto', BASE);
  rejilla(5.0, 7.65, 0.14, 2.72, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 2.63, {vidrio: 0x262d33, marco: 0x4d4b47, grosor: 0.05});
    for (let k = 0; k <= 8; k++) {
      const a = a0 + 0.02 + (a1 - a0 - 0.06) * k / 8;
      caja(a, a + 0.022, y0, y1, 2.42, 2.445, 'metal', 0x9b9990);
    }
    for (const y of [0.18, 0.95, 1.75, 2.62]) caja(a0, a1, y, y + 0.035, 2.41, 2.45, 'metal', 0x9b9990);
  });
  for (const a of [5.88, 6.76]) caja(a - 0.035, a + 0.035, 0.14, 2.72, 2.39, 2.46, 'metal', 0xc2c0b7);
  trazo('frente', [[5.15, 1.15], [5.3, 1.95], [5.5, 1.3], [5.7, 1.95], [5.8, 1.2]], 2.4, 0.11, 0x355f80);
  trazo('frente', [[6.0, 1.15], [6.0, 2.0]], 2.38, 0.17, AZUL);
  trazo('frente', [[6.0, 1.58], [6.5, 1.58]], 2.38, 0.15, AZUL);
  trazo('frente', [[6.5, 1.15], [6.5, 2.0]], 2.38, 0.17, AZUL);
  trazo('frente', [[7.45, 1.9], [7.15, 2.0], [6.92, 1.75], [6.92, 1.35], [7.15, 1.12], [7.45, 1.22], [7.45, 1.5], [7.22, 1.5]], 2.38, 0.15, AZUL);
  firma('frente', 6.9, 7.5, 0.45, 0.8, 2.38, 0.035, 0x6f9fbf, 3, 4);

  // side street ground floor: piers and recessed doors
  const vanos = [[5.4, 7.2], [8.2, 10.9], [12.2, 14.8]];
  const muros = [[2.7, 5.4], [7.2, 8.2], [10.9, 12.2], [14.8, B]];
  for (const [a, b] of muros) {
    caja(8.05, DG, 0, 2.9, a, b, 'concreto', 0xb3a587);
    caja(DG - 0.02, DG + 0.03, 0, 0.22, a, b, 'liso', BASE);
  }
  pano('der', FG, 2.7, 0, 2.9, DG + 0.01, 'liso', 0xb3a587);
  pano('der', FG, 2.7, 0, 0.22, DG + 0.02, 'liso', BASE);
  caja(7.65, DG, 0, 0.2, FG - 0.04, FG, 'liso', BASE);
  vanos.forEach(([a, b], v) => {
    caja(8.05, DG, 2.68, 2.9, a, b, 'concreto', 0xa39678);
    caja(8.05, DG, 0, 0.22, a, b, 'concreto', 0x6d675e);
    const n = v === 0 ? 2 : 3, w = (b - a) / n;
    for (let i = 0; i < n; i++) {
      ventana('der', a + i * w, a + (i + 1) * w, 0.95, 2.68, 8.12, {vidrio: 0x5d686b, marco: BLANCO, grosor: 0.06, ny: 2});
      caja(8.08, 8.16, 0.22, 0.95, a + i * w + 0.03, a + (i + 1) * w - 0.03, 'metal', 0xaaa9a2);
    }
    firma('der', a + 0.15, b - 0.15, 0.6, 2.2, 8.2, 0.075, NEGRO, n + 1, 11 + v);
    firma('der', a + 0.15, b - 0.15, 0.7, 2.1, 8.205, 0.03, 0xe6e6e2, n + 1, 21 + v);
  });
  firma('der', 2.55, 5.2, 0.6, 2.55, DG + 0.035, 0.06, NEGRO, 5, 2);
  firma('der', 2.7, 5.1, 0.85, 2.3, DG + 0.04, 0.03, 0xd9d8d2, 5, 6);

  // low graffitied wall closing the front yard
  caja(4.12, 4.34, 0, 0.75, 0.05, FG + 0.05, 'concreto', 0x5a5950);
  firma('der', 0.2, 2.05, 0.15, 0.65, 4.355, 0.05, 0x3f7a62, 5, 8);
  firma('der', 0.25, 2.0, 0.2, 0.6, 4.36, 0.025, NEGRO, 5, 15);

  // ---------- INTERMEDIATE SLAB ----------
  caja(0.08, 8.8, 2.9, 3.3, 1.8, 3.5, 'concreto', CONC);
  caja(L, 8.8, 2.9, 3.3, 3.5, B, 'concreto', CONC);
  firma('frente', 3.7, 5.0, 2.98, 3.24, 1.785, 0.03, 0x4c4a86, 7, 5);

  // ---------- UPPER FLOOR ----------
  caja(L, DU, 3.3, 6.0, 3.3, B, 'concreto', CREMA);
  caja(3.9, DU, 3.3, 6.0, FU, 3.3, 'liso', CREMA);
  caja(0.1, 0.42, 3.3, 6.0, FU, 3.3, 'concreto', CREMA);
  lajas('frente', 3.9, 4.55, 3.32, 5.98, FU - 0.015, 2);
  lajas('frente', 7.8, DU, 3.32, 5.98, FU - 0.015, 4);

  // recessed balcony, pierced parapet
  caja(0.42, 3.9, 3.3, 3.45, FU, 2.2, 'concreto', 0x81755f);
  caja(0.42, 3.9, 3.75, 4.25, FU, 2.2, 'concreto', 0x81755f);
  caja(0.36, 3.94, 4.25, 4.33, FU - 0.05, 2.25, 'concreto', CONC);
  for (const [a, b] of [[0.42, 0.65], [1.5, 1.75], [2.6, 2.85], [3.68, 3.9]]) caja(a, b, 3.45, 3.75, FU, 2.2, 'concreto', 0x9a8d73);
  pano('frente', 0.42, 3.9, 3.3, 6.0, 3.28, 'liso', 0x5b5044);
  rejilla(1.45, 3.8, 3.4, 5.75, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 3.26, {vidrio: 0x4b4a43, marco: 0x2f2b28, grosor: 0.05, ny: 3});
  });
  trazo('frente', [[1.65, 4.5], [1.6, 5.1], [1.95, 5.5], [2.7, 5.5], [3.45, 5.3], [3.6, 4.8], [3.2, 4.45], [2.6, 4.7], [2.0, 5.1]], 3.17, 0.07, 0xb9ad91);
  trazo('frente', [[0.7, 5.5], [0.6, 5.0], [0.9, 4.6], [1.25, 4.8], [1.15, 5.1], [0.8, 5.0]], 3.25, 0.09, 0xd2d0c8);

  // large front window
  ventana('frente', 4.6, 5.25, 4.45, 5.42, FU, {vidrio: VID, marco: MARCO});
  ventana('frente', 4.6, 5.25, 5.42, 5.88, FU, {vidrio: VID, marco: MARCO});
  ventana('frente', 5.25, 6.2, 4.45, 5.88, FU, {vidrio: VID, marco: MARCO});
  ventana('frente', 6.2, 7.15, 4.45, 5.88, FU, {vidrio: VID, marco: MARCO});
  ventana('frente', 7.15, 7.8, 4.45, 5.42, FU, {vidrio: 0x4a4650, marco: MARCO});
  ventana('frente', 7.15, 7.8, 5.42, 5.88, FU, {vidrio: VID, marco: MARCO});
  for (const [a, b] of [[4.68, 5.18], [5.33, 6.13], [6.28, 7.08]]) {
    const n = Math.round((b - a) / 0.26), w = (b - a) / n, alto = b - a < 0.6 ? 0.8 : 1.26, m = b - a < 0.6 ? 3 : 4, dy = alto / m;
    for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) {
      const x = a + i * w, y = 4.54 + j * dy;
      trazo('frente', [[x, y], [x + w, y + dy]], FU - 0.045, 0.012, 0x8d9291);
      trazo('frente', [[x, y + dy], [x + w, y]], FU - 0.045, 0.012, 0x8d9291);
    }
  }
  cuad([5.75, 5.3, FU - 0.05], [5.9, 5.38, FU - 0.05], [5.93, 5.58, FU - 0.05], [5.78, 5.54, FU - 0.05], 'liso', 0x0c0c0d);
  caja(4.55, 7.85, 4.36, 4.45, FU - 0.07, FU + 0.02, 'concreto', 0xb0a382);
  firma('frente', 5.9, 7.65, 3.42, 4.2, FU - 0.02, 0.075, NEGRO, 5, 1);
  firma('frente', 4.65, 5.5, 3.45, 4.25, FU - 0.02, 0.02, 0x4a4640, 3, 7);
  aviso('frente', 7.82, 8.48, 3.36, 3.7, FU - 0.04, 'AV CARRERA 68 - CALLE 67', {fondo: 0x1f5a48, tinta: 0xe8ece6});

  // side street upper floor
  lajas('der', FU, 6.5, 3.32, 5.98, DU + 0.012, 6);
  lajas('der', 8.8, 9.9, 3.32, 5.98, DU + 0.012, 8);
  lajas('der', 12.2, 13.2, 3.32, 5.98, DU + 0.012, 10);
  lajas('der', 15.0, B, 3.32, 5.98, DU + 0.012, 12);
  for (const [a, b] of [[6.6, 8.7], [10.0, 12.1], [13.3, 14.9]]) {
    const w = (b - a) / 3;
    for (let i = 0; i < 3; i++)
      ventana('der', a + i * w, a + (i + 1) * w, 4.45, 5.88, DU, {vidrio: i === 1 ? 0x7d878a : 0x505b60, marco: MARCO, grosor: 0.06, ny: i === 1 ? 1 : 2});
    caja(DU - 0.02, DU + 0.08, 4.37, 4.45, a - 0.05, b + 0.05, 'concreto', 0xb0a382);
  }

  // pink mural
  const M = DU + 0.025, M2 = DU + 0.035;
  const forma = (a, b, c, d, y0, y1, y2, y3) => {
    const q = [[a, y0], [b, y1], [c, y2], [d, y3]];
    cuad(P('der', a, y0, M), P('der', b, y1, M), P('der', c, y2, M), P('der', d, y3, M), 'liso', ROSA);
    trazo('der', q.concat([q[0]]), M2, 0.06, ROJO);
  };
  forma(2.2, 3.45, 3.3, 2.3, 3.4, 3.36, 5.0, 5.45);
  forma(3.4, 4.85, 4.7, 3.3, 3.36, 3.36, 5.35, 5.2);
  forma(4.8, 6.35, 6.0, 4.75, 3.36, 3.4, 5.2, 5.3);
  trazo('der', [[2.6, 5.2], [2.65, 3.8], [3.25, 3.8]], M2 + 0.005, 0.08, 0x8e2c3e);
  trazo('der', [[3.6, 3.6], [3.65, 5.0], [4.1, 4.2], [4.5, 5.05], [4.6, 3.6]], M2 + 0.005, 0.08, 0x8e2c3e);
  trazo('der', [[5.9, 4.9], [5.3, 5.0], [5.05, 4.4], [5.3, 3.75], [5.95, 3.8], [5.95, 4.3], [5.5, 4.3]], M2 + 0.005, 0.08, 0x8e2c3e);
  forma(6.6, 9.3, 9.2, 6.7, 3.36, 3.36, 4.15, 4.25);
  firma('der', 6.8, 9.2, 3.45, 4.1, M2 + 0.005, 0.05, 0x8e2c3e, 5, 13);
  firma('der', 9.6, 12.9, 3.42, 4.25, M2, 0.1, 0x2c3038, 6, 14);
  firma('der', 9.7, 12.8, 3.5, 4.15, M2 + 0.005, 0.04, 0x9fb0c4, 6, 17);
  firma('der', 5.95, 6.45, 4.5, 5.4, M2 + 0.01, 0.03, 0x3b352c, 2, 18);

  // ---------- EAVES AND ROOF ----------
  caja(0.08, 8.8, 6.0, 6.25, 1.8, 3.5, 'concreto', CONC2);
  caja(L, 8.8, 6.0, 6.25, 3.5, B, 'concreto', CONC2);
  techo(0.5, 8.3, 2.5, 15.8, 6.262, 'concreto', 0x7d786e);

  // unfinished block parapets, open at the corner
  const zp = 2.15, xp = 8.45;
  caja(3.5, 8.15, 6.25, 6.73, zp, zp + 0.15, 'ladrillo', LAD);
  caja(4.7, 8.15, 6.73, 6.97, zp, zp + 0.15, 'ladrillo', LAD);
  bloques('frente', 3.5, 8.15, 6.25, 6.73, zp - 0.012);
  bloques('frente', 4.7, 8.15, 6.73, 6.97, zp - 0.012);
  for (const [a, b, y] of [[2.35, 5.9, 6.97], [5.9, 8.0, 7.15], [8.0, 11.4, 6.73], [11.4, 13.0, 6.97], [13.0, B, 6.73]]) {
    caja(xp - 0.15, xp, 6.25, y, a, b, 'ladrillo', LAD);
    bloques('der', a, b, 6.25, y, xp + 0.012);
  }
  // old rendered walls on the left and back
  caja(L, 0.48, 6.25, 7.35, 2.15, 5.0, 'concreto', 0x6b645a);
  caja(L, 1.35, 6.25, 7.35, 2.7, 2.86, 'concreto', 0x6b645a);
  caja(L, 0.48, 6.25, 6.95, 5.0, B, 'ladrillo', LADR);
  caja(0.48, 8.3, 6.25, 6.85, B - 0.15, B, 'ladrillo', LAD);

  // ---------- ROOFTOP BRICK ROOM ----------
  const X0 = 1.0, X1 = 5.1, Z0 = 4.2, Z1 = 12.6;
  caja(X0, X1, 6.25, 8.55, Z0, Z1, 'ladrillo', LADR);
  caja(X0 - 0.2, X1 + 0.2, 8.55, 8.7, Z0 - 0.3, Z1 + 0.2, 'concreto', 0x4c4742);
  techo(X0 - 0.2, X1 + 0.2, Z0 - 0.3, Z1 + 0.2, 8.72, 'metal', 0x6c6862);
  rejilla(1.3, 4.6, 6.75, 8.1, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, Z0, {vidrio: 0x6f7a80, marco: 0x5b5752, grosor: 0.05, ny: 2});
  });
  firma('frente', 1.4, 4.0, 6.8, 7.9, Z0 - 0.08, 0.16, 0xc3c9cf, 4, 19);
  firma('frente', 1.4, 4.0, 6.8, 7.9, Z0 - 0.09, 0.05, 0x26282d, 4, 19);
  firma('der', 4.9, 7.6, 7.75, 8.25, X1 + 0.02, 0.04, 0xd8d3cc, 6, 20);
  ventana('der', 8.6, 9.5, 7.3, 8.1, X1, {vidrio: 0x24282a, marco: 0x5a4a40});
  ventana('der', 10.4, 11.2, 7.5, 8.1, X1, {vidrio: 0x24282a, marco: 0x5a4a40});

  // ---------- BACK (inferred) ----------
  for (const y of [0.95, 4.35]) {
    for (const a of [1.3, 3.9, 6.3])
      ventana('fondo', a, a + 1.3, y, y + 1.25, B, {vidrio: VID, marco: MARCO, nx: 2});
  }
}
