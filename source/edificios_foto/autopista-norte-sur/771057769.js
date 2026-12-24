export const medidas = { ancho: 10.1, fondo: 19.8, alto: 21 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10.1, D = 19.8, R = 0.3;
  const blanco = 0xe6e7e8, junta = 0xcfd1d3, marco = 0xf1f2f2, persiana = 0xd0d2d3;
  const vid = 0x3c474f, gris = 0xb4b2ab, sucio = 0x8f8d87, oscuro = 0x34383b;

  // ---------- Main volumes ----------
  caja(0, W, 3.2, 19.6, R, D, 'concreto', blanco);
  caja(0, W, 0, 3.2, 3, D, 'concreto', blanco);
  cuad([0, 3.19, 0], [W, 3.19, 0], [W, 3.19, 3], [0, 3.19, 3], 'liso', 0xd9dadb);

  // ---------- Front skin: bands ----------
  const banda = (y0, y1) => caja(0, W, y0, y1, 0, R, 'concreto', blanco);
  banda(3.2, 5.5);
  banda(6.8, 8.4);
  banda(10.1, 11.5);
  banda(13.2, 14.6);
  banda(16.3, 17.5);
  banda(18.9, 19.6);

  // Piers between openings, then the recessed windows
  const fila = (huecos, y0, y1) => {
    let x = 0;
    for (const h of huecos) {
      if (h[0] - x > 0.01) caja(x, h[0], y0, y1, 0, R, 'concreto', blanco);
      x = h[1];
    }
    if (W - x > 0.01) caja(x, W, y0, y1, 0, R, 'concreto', blanco);
  };
  const hueco = (a0, a1, y0, y1, cierre) => {
    ventana('frente', a0 + 0.03, a1 - 0.03, y0 + 0.03, y1 - 0.03, R, {vidrio: vid, marco: marco, grosor: 0.08, saliente: 0.07});
    const alto = y1 - y0 - 0.22;
    const c = Math.max(0.1, cierre) * alto;
    caja(a0 + 0.11, a1 - 0.11, y1 - 0.11 - c, y1 - 0.11, R - 0.05, R, 'liso', persiana);
    if (cierre > 0.3) {
      const n = Math.floor(c / 0.17);
      for (let k = 1; k <= n; k++) {
        const y = y1 - 0.11 - k * 0.17;
        if (y > y1 - 0.11 - c + 0.02) pano('frente', a0 + 0.11, a1 - 0.11, y, y + 0.015, R - 0.056, 'liso', 0xb5b8ba);
      }
    }
  };

  // Floors 3, 4 and 5: six large windows and a blank pier on the right
  const pisos = [
    [8.4, 10.1, [1, 0.12, 0.2, 0.42, 0.3, 0.14]],
    [11.5, 13.2, [0.12, 0.12, 0.14, 0.6, 0.15, 0.22]],
    [14.6, 16.3, [1, 1, 1, 0.68, 0.12, 0.3]]
  ];
  const col = [];
  for (let i = 0; i < 6; i++) col.push([0.2 + 1.53 * i, 1.33 + 1.53 * i]);
  for (const p of pisos) {
    fila(col, p[0], p[1]);
    for (let i = 0; i < 6; i++) hueco(col[i][0], col[i][1], p[0], p[1], p[2][i]);
  }

  // Top floor: eight narrower windows
  const alta = [];
  for (let i = 0; i < 8; i++) alta.push([0.2 + 1.24 * i, 1.06 + 1.24 * i]);
  fila(alta, 17.5, 18.9);
  const cAlta = [0.5, 0.1, 0.1, 1, 0.12, 1, 0.35, 1];
  for (let i = 0; i < 8; i++) {
    hueco(alta[i][0], alta[i][1], 17.5, 18.9, cAlta[i]);
    if (cAlta[i] < 1) caja(alta[i][0] + 0.1, alta[i][1] - 0.1, 17.93, 17.99, R - 0.06, R, 'liso', marco);
  }

  // Second floor: small windows
  const chicas = [[0.2, 0.75], [1.3, 1.85], [2.1, 2.65]];
  fila(chicas, 5.5, 6.8);
  for (const c of chicas)
    ventana('frente', c[0] + 0.03, c[1] - 0.03, 5.53, 6.77, R, {vidrio: 0x5d6b70, marco: marco, grosor: 0.08});

  // Scored joints in the render
  for (let i = 0; i < 6; i++) {
    const x = i < 5 ? 1.53 + 1.53 * i : 9.25;
    for (const b of [[6.8, 8.4], [10.1, 11.5], [13.2, 14.6], [16.3, 17.5]]) {
      const y0 = b[0] === 6.8 && x > 3.1 ? 7.2 : b[0];
      pano('frente', x - 0.012, x + 0.012, y0, b[1], -0.006, 'liso', junta);
    }
  }
  pano('frente', 1.0, 1.024, 3.2, 6.8, -0.006, 'liso', junta);
  pano('frente', 0, 3.1, 4.1, 4.124, -0.006, 'liso', junta);
  for (const y of [7.3, 10.8, 13.9, 16.9]) pano('frente', 0, W, y, y + 0.02, -0.006, 'liso', junta);
  pano('frente', 9.25, 9.274, 3.2, 7.2, -0.006, 'liso', junta);

  // ---------- Large metal louvre ----------
  const lx0 = 3.15, lx1 = 9.1, ly0 = 3.25, ly1 = 7.1;
  caja(lx0, lx1, ly0, ly1, -0.1, 0, 'metal', 0x4b4f52);
  const nl = 30, paso = (ly1 - ly0) / nl;
  for (let i = 0; i < nl; i++) {
    const y = ly0 + i * paso;
    caja(lx0, lx1, y + 0.03, y + 0.09, -0.2, -0.1, 'metal', 0xc3c7ca);
  }
  caja(lx0 - 0.04, lx0, ly0, ly1, -0.2, 0, 'metal', 0xb3b7ba);
  caja(lx1, lx1 + 0.04, ly0, ly1, -0.2, 0, 'metal', 0xb3b7ba);
  caja(6.11, 6.14, ly0, ly1, -0.21, -0.1, 'metal', 0x9da1a4);

  // ---------- Ground floor ----------
  // Left shopfront
  caja(0, 1.3, 0, 3.2, 0.5, 3, 'concreto', blanco);
  ventana('frente', 0.14, 1.14, 0.35, 2.95, 0.5, {vidrio: 0x4a3f3b, marco: marco, grosor: 0.08});
  caja(0.2, 1.08, 2.25, 2.33, 0.43, 0.5, 'liso', marco);
  pano('frente', 0.24, 1.04, 1.25, 2.1, 0.44, 'liso', 0xcdbf9d);
  pano('frente', 0.36, 0.92, 1.5, 1.85, 0.43, 'liso', 0x8a3a30);
  pano('frente', 0.42, 0.86, 1.56, 1.79, 0.42, 'liso', 0xd9c06a);

  // Curved white wall
  const P = [[1.3, 1.0], [2.2, 0.75], [3.1, 0.62], [4.0, 0.65], [4.7, 0.85], [5.3, 1.25], [5.65, 1.8], [5.8, 2.4], [5.8, 3]];
  for (let i = 0; i < P.length - 1; i++) {
    const a = P[i], b = P[i + 1];
    cuad([a[0], 0, a[1]], [b[0], 0, b[1]], [b[0], 3.2, b[1]], [a[0], 3.2, a[1]], 'concreto', blanco);
  }
  const zc = x => {
    for (let i = 0; i < 6; i++) {
      const a = P[i], b = P[i + 1];
      if (x <= b[0]) return a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]);
    }
    return P[6][1];
  };
  const parche = (x0, x1, y0, y1, d, mat, c) =>
    cuad([x0, y0, zc(x0) - d], [x1, y0, zc(x1) - d], [x1, y1, zc(x1) - d], [x0, y1, zc(x0) - d], mat, c);
  for (let i = 0; i < 7; i++) {
    const x = 2.25 + i * 0.42;
    parche(x - 0.03, x + 0.26, 0.62, 1.43, 0.025, 'liso', 0xf3f3f3);
    parche(x, x + 0.23, 0.65, 1.4, 0.04, 'liso', oscuro);
  }
  parche(1.5, 1.9, 1.35, 1.95, 0.025, 'metal', 0x8f9496);
  for (let k = 0; k < 5; k++) parche(1.53, 1.87, 1.4 + k * 0.11, 1.45 + k * 0.11, 0.04, 'metal', 0x4a4e50);

  // Louvred metal doors on the side of the recess
  pano('der', 2.42, 2.96, 0.45, 2.6, 5.82, 'metal', 0xa3a5a3);
  for (let k = 0; k < 14; k++) pano('der', 2.46, 2.92, 0.55 + k * 0.145, 0.6 + k * 0.145, 5.835, 'metal', 0x6d706f);

  // Recessed entrance
  caja(9.4, W, 0, 3.2, 0, 3, 'concreto', blanco);
  caja(5.3, 9.4, 0, 0.45, 1.25, 3, 'concreto', 0x9a5f50);
  caja(5.8, 9.4, 0, 0.45, 0, 1.25, 'concreto', 0x9a5f50);
  caja(6.0, 9.3, 0, 0.3, -0.4, 0, 'concreto', 0xa0665a);
  caja(6.0, 9.3, 0, 0.15, -0.8, -0.4, 'concreto', 0xa86d60);
  ventana('frente', 5.9, 6.95, 0.6, 2.5, 3, {vidrio: 0x55605f, marco: marco, grosor: 0.08});
  caja(5.98, 6.87, 1.98, 2.05, 2.93, 3, 'liso', marco);
  ventana('frente', 7.15, 8.35, 0.45, 2.6, 3, {vidrio: 0x2f3638, marco: 0x4a4d4e, grosor: 0.07, nx: 2});
  ventana('frente', 8.5, 9.32, 0.6, 2.5, 3, {vidrio: 0x55605f, marco: marco, grosor: 0.08});
  caja(8.58, 9.24, 1.98, 2.05, 2.93, 3, 'liso', marco);
  caja(5.8, 9.4, 2.68, 3.18, 2.85, 3, 'liso', blanco);
  aviso('frente', 6.6, 8.6, 2.76, 3.08, 2.83, 'CAFETERIA', {fondo: 0xdcdddd, tinta: 0x4a4a4a});
  // Low wall on the right of the steps
  caja(9.3, 9.5, 0, 0.75, -1.0, 0, 'concreto', 0xdfe0df);

  // Planter
  caja(0, 6.0, 0, 0.6, -1.2, -1.02, 'concreto', 0xdcdcd8);
  caja(5.82, 6.0, 0, 0.6, -1.02, 0.1, 'concreto', 0xdcdcd8);
  caja(0, 0.18, 0, 0.6, -1.02, 0.5, 'concreto', 0xdcdcd8);
  caja(0.18, 5.82, 0, 0.45, -1.02, 0.5, 'concreto', 0x6f6248);

  // ---------- Cornice, weathered parapet and roof ----------
  caja(0, W, 19.5, 19.68, -0.15, 0.3, 'concreto', 0xd2d1cc);
  caja(0, W, 19.68, 20.15, -0.08, 0.2, 'concreto', gris);
  for (let i = 0; i < 14; i++) {
    const x = 0.3 + i * 0.7;
    const h = 0.18 + ((i * 7) % 5) * 0.05;
    pano('frente', x, x + 0.1 + ((i * 3) % 4) * 0.05, 20.15 - h, 20.15, -0.09, 'concreto', sucio);
  }
  for (const x of [1.4, 4.0, 6.6, 9.0]) caja(x, x + 0.14, 19.72, 19.84, -0.3, -0.08, 'concreto', 0x77756f);
  techo(0, W, 0.2, D, 19.62, 'concreto', 0x96958f);

  // Raised central concrete panel with corrugated roof
  inclinado(2.7, 7.0, 20.15, 0, 20.65, 0.45, 'concreto', 0xa9a7a0);
  caja(2.7, 7.0, 19.6, 20.65, 0.45, 3.4, 'concreto', gris);
  cuad([2.7, 20.15, 0], [2.7, 20.65, 0.45], [2.7, 20.15, 0.45], [2.7, 20.15, 0.2], 'concreto', gris);
  cuad([7.0, 20.15, 0], [7.0, 20.65, 0.45], [7.0, 20.15, 0.45], [7.0, 20.15, 0.2], 'concreto', gris);
  caja(2.6, 7.3, 20.65, 20.71, 0.35, 3.5, 'metal', 0x6b6965);
  for (let i = 0; i < 23; i++) caja(2.65 + i * 0.2, 2.74 + i * 0.2, 20.71, 20.75, 0.35, 3.5, 'metal', 0x7d7a75);

  // Lower side strips with long horizontal openings
  for (const s of [[0, 2.7], [7.0, W]]) {
    caja(s[0], s[1], 19.6, 20.4, 0.5, 3.4, 'concreto', 0xbdbbb4);
    pano('frente', s[0] + 0.15, s[1] - 0.1, 20.17, 20.34, 0.485, 'vidrio', 0x4d5557);
    caja(s[0], s[1], 20.4, 20.47, 0.35, 3.5, 'concreto', 0xcac8c1);
  }

  // Side and rear parapets, set-back stair and tank housing
  caja(0, 0.18, 19.6, 20.1, 3.4, D, 'concreto', 0xd2d2ce);
  caja(W - 0.18, W, 19.6, 20.1, 3.4, D, 'concreto', 0xd2d2ce);
  caja(0.18, W - 0.18, 19.6, 20.1, D - 0.18, D, 'concreto', 0xd2d2ce);
  caja(3.4, 6.6, 19.6, 20.9, 11, 14.5, 'concreto', 0xcfcfca);
  caja(3.3, 6.7, 20.9, 21, 10.9, 14.6, 'concreto', 0xa9a8a2);
  pano('frente', 4.5, 5.3, 19.62, 20.8, 10.985, 'metal', 0x7f8486);

  // ---------- Rear facade (inferred) ----------
  const yFondo = [[5.0, 6.6], [8.4, 10.1], [11.5, 13.2], [14.6, 16.3], [17.5, 18.9]];
  for (const y of yFondo)
    for (let i = 0; i < 5; i++)
      ventana('fondo', 0.7 + i * 1.9, 1.8 + i * 1.9, y[0], y[1], D - 0.06, {vidrio: vid, marco: marco, saliente: 0.06, ny: 2});
  for (const y of [3.2, 7.2, 10.8, 13.9, 16.9]) {
    pano('izq', R, D, y, y + 0.03, 0, 'liso', junta);
    pano('der', R, D, y, y + 0.03, W, 'liso', junta);
  }
  pano('fondo', 4.4, 5.5, 0, 2.3, D, 'metal', 0x7f8486);
}
