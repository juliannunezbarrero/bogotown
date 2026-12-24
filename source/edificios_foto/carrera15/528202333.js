export const medidas = { ancho: 19.1, fondo: 29.8, alto: 13.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BEIGE = 0xc2b99c, BEIGE2 = 0xaea588, FIN = 0xcfc6aa, BLANCO = 0xd9d9d5;
  const VID = 0x5d6b70, VID2 = 0x46535a, MARCO = 0x8b8676, OSC = 0x25262a;
  const AMAR = 0xe9c93c, TURQ = 0x5fc0bb, TOLDO = 0xd9b645, AZUL = 0x2f3e50, NEGRO = 0x23272d;
  const L = 0.1, R = 11.0, F = 0.35;

  // ---------- Volumes ----------
  caja(L, R, 0, 3.6, 0.5, 11.9, 'concreto', BEIGE);
  caja(L, R, 3.6, 12.0, F, 11.9, 'concreto', BEIGE);
  caja(7.75, 15.4, 0, 12.0, 11.9, 17.65, 'concreto', BLANCO);
  caja(0.2, 15.4, 0, 9.4, 17.65, 29.7, 'concreto', BLANCO);
  // low restaurant volume on the right, with white wall set back above it
  caja(R, 18.95, 0, 4.4, 0.5, 11.85, 'liso', AZUL);
  caja(R, 18.95, 4.4, 6.2, 4.0, 11.85, 'concreto', BLANCO);

  // white painted party wall, right side of the tall block
  pano('der', F + 0.05, 11.9, 4.4, 12.0, R + 0.015, 'concreto', BLANCO);

  // ---------- Roofs ----------
  techo(L, R, F, 11.9, 12.02, 'concreto', 0x77766f);
  techo(7.75, 15.4, 11.9, 17.65, 12.02, 'concreto', 0x77766f);
  techo(0.2, 15.4, 17.65, 29.7, 9.42, 'concreto', 0x7d7c75);
  techo(R, 18.95, 0.5, 4.0, 4.42, 'concreto', 0x6b6c6a);
  techo(R, 18.95, 4.0, 11.85, 6.22, 'metal', 0x8d9090);
  // parapets
  caja(L, R, 12.0, 12.4, 0.0, 0.25, 'concreto', BEIGE);
  caja(L, L + 0.2, 12.0, 12.4, 0.25, 11.9, 'concreto', BEIGE2);
  caja(R - 0.2, R, 12.0, 12.4, 0.25, 11.9, 'concreto', BLANCO);
  caja(L, 7.75, 12.0, 12.4, 11.7, 11.9, 'concreto', BEIGE2);
  caja(R, 15.4, 12.0, 12.4, 11.9, 12.1, 'concreto', BLANCO);
  caja(15.2, 15.4, 12.0, 12.4, 12.1, 17.65, 'concreto', BLANCO);
  caja(7.75, 15.2, 12.0, 12.4, 17.45, 17.65, 'concreto', BLANCO);
  caja(7.75, 7.95, 12.0, 12.4, 11.9, 17.45, 'concreto', BLANCO);
  caja(0.2, 0.4, 9.4, 9.8, 17.65, 29.7, 'concreto', BLANCO);
  caja(15.2, 15.4, 9.4, 9.8, 17.65, 29.7, 'concreto', BLANCO);
  caja(0.4, 15.2, 9.4, 9.8, 29.5, 29.7, 'concreto', BLANCO);
  caja(L, R, 12.4, 12.48, -0.06, 0.3, 'metal', 0x4b4f55);
  // stair head
  caja(7.9, 10.4, 12.0, 13.5, 8.6, 11.6, 'concreto', BEIGE2);
  techo(7.9, 10.4, 8.6, 11.6, 13.52, 'concreto', 0x6f6e68);
  pano('frente', 8.3, 9.1, 12.02, 13.3, 8.58, 'metal', 0x55585a);

  // ---------- Upper facade: fins and bands ----------
  const ejes = [0.1, 1.95, 2.96, 4.92, 5.93, 6.94, 9.77, 10.86];
  const ancha = [true, false, true, false, false, true, false];
  // top beam and floor bands
  caja(L, R, 11.35, 12.0, 0.0, F, 'concreto', BEIGE);
  caja(L, R, 8.85, 9.3, 0.12, F, 'concreto', BEIGE);
  caja(L, R, 6.3, 6.8, 0.12, F, 'concreto', BEIGE);
  caja(L, R, 3.6, 4.12, 0.0, F, 'concreto', BEIGE);
  for (let i = 0; i < ejes.length; i++) {
    const c = ejes[i];
    const a = i === 0 ? L : c - 0.075;
    const b = i === ejes.length - 1 ? R : c + 0.075;
    caja(a, b, 4.12, 11.35, -0.15, F, 'concreto', FIN);
  }
  // storeys: [lower pane y0, lower pane y1, window y0, window y1]
  const pisos = [
    [4.16, 4.68, 4.82, 6.26],
    [6.84, 7.3, 7.42, 8.81],
    [9.34, 9.8, 9.92, 11.31]
  ];
  for (let k = 0; k < 3; k++) {
    const q = pisos[k];
    for (let i = 0; i < 7; i++) {
      const a = (i === 0 ? L + 0.08 : ejes[i]) + 0.09;
      const b = ejes[i + 1] - 0.09;
      const rejas = k === 0 && i > 1;
      const op = { vidrio: (i + k) % 3 === 0 ? VID2 : VID, marco: MARCO, grosor: 0.05, ny: rejas ? 4 : 1 };
      // sill
      caja(a - 0.02, b + 0.02, q[1] + 0.02, q[2] - 0.02, 0.1, F, 'concreto', BEIGE2);
      if (ancha[i]) {
        const m = a + (b - a) * 0.7;
        ventana('frente', a, m, q[2], q[3], F - 0.01, op);
        ventana('frente', m, b, q[2], q[3], F - 0.01, op);
        // solid spandrel, weathered
        pano('frente', a, b, q[0], q[1], F - 0.02, 'concreto', k === 0 ? BEIGE2 : 0x8f8872);
      } else {
        ventana('frente', a, b, q[2], q[3], F - 0.01, op);
        ventana('frente', a, b, q[0], q[1], F - 0.01, { vidrio: VID2, marco: MARCO, grosor: 0.05 });
      }
    }
  }

  // ---------- Projecting concrete balcony ----------
  caja(6.98, 9.9, 3.55, 3.7, -0.85, 0.1, 'concreto', BEIGE2);
  caja(6.98, 9.9, 3.7, 4.55, -0.85, -0.73, 'concreto', BEIGE);
  caja(6.98, 7.1, 3.7, 4.55, -0.73, 0.1, 'concreto', BEIGE);
  caja(9.78, 9.9, 3.7, 4.55, -0.73, 0.1, 'concreto', BEIGE);

  // ---------- Ground floor: garage entrance ----------
  caja(6.1, R, 2.45, 3.6, 0.0, 0.5, 'concreto', BEIGE);
  caja(6.1, 6.25, 0, 2.45, 0.0, 0.5, 'concreto', BEIGE);
  caja(10.85, R, 0, 2.45, 0.0, 0.5, 'concreto', BEIGE);
  pano('frente', 6.25, 10.85, 0, 2.45, 0.47, 'metal', OSC);
  for (let i = 0; i <= 23; i++) {
    const x = 6.25 + i * 0.196;
    const g = i % 6 === 0 ? 0.045 : 0.018;
    caja(x, x + g, 0, 2.45, 0.4, 0.48, 'metal', 0x35363b);
  }
  caja(6.25, 10.85, 2.33, 2.45, 0.38, 0.48, 'metal', 0x303136);
  aviso('frente', 6.3, 7.25, 1.45, 2.25, 0.37, 'ARRIENDO', { fondo: 0xe9e6df, tinta: 0xb5302c });
  caja(6.35, 7.2, 1.5, 2.2, 0.38, 0.45, 'liso', 0xe9e6df);
  aviso('frente', 10.05, 10.5, 2.85, 3.1, -0.015, '54', { fondo: BEIGE, tinta: 0x2a2a2a });

  // ---------- Ground floor: Siletto shop ----------
  caja(L, 6.1, 3.25, 4.12, -0.15, 0.5, 'liso', AMAR);
  aviso('frente', L, 2.95, 3.27, 4.1, -0.17, 'Siletto.', { fondo: TURQ, tinta: 0xf6e27a });
  aviso('frente', 2.95, 6.1, 3.27, 4.1, -0.17, 'ROCK & CHEESE', { fondo: AMAR, tinta: 0xc9382f });
  // yellow awning
  cuad([L, 3.27, -0.14], [6.1, 3.27, -0.14], [6.1, 2.65, -1.4], [L, 2.65, -1.4], 'liso', TOLDO);
  cuad([L, 2.65, -1.4], [6.1, 2.65, -1.4], [6.1, 2.42, -1.4], [L, 2.42, -1.4], 'liso', 0xcda93b);
  cuad([L, 3.27, -0.14], [L, 2.65, -1.4], [L, 2.42, -1.4], [L, 2.42, -0.14], 'liso', TOLDO);
  cuad([6.1, 3.27, -0.14], [6.1, 2.65, -1.4], [6.1, 2.42, -1.4], [6.1, 2.42, -0.14], 'liso', TOLDO);
  caja(L, 6.1, 2.42, 3.25, -0.14, 0.5, 'liso', 0xc9a63a);
  // shopfront
  caja(L, 0.55, 0, 2.42, 0.1, 0.5, 'liso', 0x3b3d40);
  ventana('frente', 0.6, 2.65, 0.95, 2.4, 0.46, { vidrio: 0x6b5a44, marco: 0x2f3133, nx: 2 });
  caja(0.6, 2.0, 0, 0.95, 0.2, 0.5, 'liso', 0x2f9aa0);
  caja(0.6, 2.0, 0.85, 0.95, 0.12, 0.5, 'liso', 0xd8903a);
  ventana('frente', 2.05, 2.65, 0.03, 0.93, 0.46, { vidrio: 0x3b3a38, marco: 0x2f3133 });
  aviso('frente', 0.7, 1.4, 1.95, 2.3, 0.36, 'Siletto', { fondo: 0x3a342c, tinta: 0xfff2c4 });
  caja(2.65, 2.9, 0, 2.42, -0.05, 0.5, 'liso', 0x33302e);
  ventana('frente', 2.95, 4.5, 0.5, 2.4, 0.46, { vidrio: 0x6b5a44, marco: 0x2f3133, nx: 2 });
  aviso('frente', 3.05, 3.85, 1.65, 2.0, 0.36, 'cheese', { fondo: 0x4a4034, tinta: 0xffffff });
  caja(4.55, 6.1, 0, 2.42, 0.2, 0.5, 'liso', 0xe3b52f);
  // red painted splash on the yellow wall
  const n = 10, cx = 5.2, cy = 1.75;
  for (let i = 0; i < n; i++) {
    const t0 = i * Math.PI * 2 / n, t1 = (i + 1) * Math.PI * 2 / n;
    const r0 = i % 2 ? 0.36 : 0.27, r1 = (i + 1) % 2 ? 0.36 : 0.27;
    cuad([cx, cy, 0.18], [cx + r0 * Math.cos(t0), cy + r0 * Math.sin(t0), 0.18],
      [cx + r1 * Math.cos(t1), cy + r1 * Math.sin(t1), 0.18], [cx, cy, 0.18], 'liso', 0xb8322b);
  }
  // awning posts and terrace planters
  caja(6.0, 6.06, 0, 2.5, -1.38, -1.32, 'metal', 0x2c2c2c);
  caja(L + 0.02, L + 0.08, 0, 2.5, -1.38, -1.32, 'metal', 0x2c2c2c);
  caja(2.75, 2.85, 0, 1.4, -1.25, -0.05, 'liso', 0x33302e);
  caja(2.85, 5.75, 0, 0.6, -1.25, -0.9, 'liso', 0x35383a);
  caja(2.88, 5.72, 0.6, 1.15, -1.2, -0.95, 'liso', 0x4a5f36);

  // ---------- Restaurant (right) ----------
  caja(R, 11.85, 0, 2.6, 0.1, 0.5, 'ladrillo', 0x7a4a3c);
  caja(R, 18.95, 3.35, 4.45, -0.1, 0.5, 'liso', AZUL);
  caja(R, 18.95, 4.45, 4.53, -0.16, 0.5, 'metal', 0x232d39);
  aviso('frente', 13.6, 16.4, 3.55, 4.3, -0.12, 'MALY ST. AZUR', { fondo: AZUL, tinta: 0xd9bd78 });
  caja(R, 18.95, 2.6, 3.35, -0.05, 0.5, 'liso', 0x2a2f36);
  // black awning
  cuad([R + 0.1, 3.35, -0.05], [18.95, 3.35, -0.05], [18.95, 2.65, -1.45], [R + 0.1, 2.65, -1.45], 'liso', NEGRO);
  cuad([R + 0.1, 2.65, -1.45], [18.95, 2.65, -1.45], [18.95, 2.35, -1.45], [R + 0.1, 2.35, -1.45], 'liso', NEGRO);
  cuad([R + 0.1, 3.35, -0.05], [R + 0.1, 2.65, -1.45], [R + 0.1, 2.35, -1.45], [R + 0.1, 2.6, -0.05], 'liso', NEGRO);
  cuad([18.95, 3.35, -0.05], [18.95, 2.65, -1.45], [18.95, 2.35, -1.45], [18.95, 2.6, -0.05], 'liso', NEGRO);
  const textos = ['DESAYUNOS', 'CAFÉ', 'ESPECIALES', 'A LA CARTA'];
  const tx = [[12.0, 13.6], [14.4, 15.1], [15.8, 17.3], [17.5, 18.9]];
  for (let i = 0; i < 4; i++) {
    aviso('frente', tx[i][0], tx[i][1], 2.38, 2.63, -1.465, textos[i], { fondo: NEGRO, tinta: 0xe8e8e4 });
  }
  // shopfront glazing with timber frames, entrance in the middle
  ventana('frente', 11.95, 14.3, 0.8, 2.55, 0.46, { vidrio: 0x5e4c3a, marco: 0x5a4030, nx: 3 });
  ventana('frente', 14.45, 15.6, 0.03, 2.55, 0.46, { vidrio: 0x3f3831, marco: 0x5a4030, nx: 2 });
  ventana('frente', 15.75, 18.8, 0.8, 2.55, 0.46, { vidrio: 0x5e4c3a, marco: 0x5a4030, nx: 4 });
  // blue planters with hedges
  const jard = [[11.6, 14.3], [15.75, 18.9]];
  for (let i = 0; i < 2; i++) {
    const a = jard[i][0], b = jard[i][1];
    caja(a, b, 0, 0.7, -1.3, -0.85, 'liso', 0x35495e);
    caja(a + 0.04, b - 0.04, 0.7, 1.25, -1.26, -0.89, 'liso', 0x435a30);
    const s = i === 0 ? a : b - 0.3;
    caja(s, s + 0.3, 0, 0.7, -0.85, 0.5, 'liso', 0x35495e);
    for (let x = a + 0.6; x < b - 0.2; x += 0.65) {
      caja(x, x + 0.03, 0.08, 0.62, -1.32, -1.3, 'liso', 0x2a3b4d);
    }
  }
  for (let i = 0; i < 3; i++) {
    const x = [11.6, 15.0, 18.85][i];
    caja(x, x + 0.06, 0, 2.6, -1.42, -1.36, 'metal', 0x26292d);
  }
  // white setback wall: coping and security railing
  caja(R + 0.02, 18.95, 6.2, 6.3, 3.95, 4.15, 'concreto', 0xb9b9b4);
  baranda('frente', R + 0.05, 18.9, 6.3, 4.05, { alto: 0.8, color: 0xa9adae, cada: 0.3 });

  // ---------- Rear faces ----------
  // front face of the tall white rear volume seen above the restaurant
  ventana('frente', 13.2, 14.4, 9.6, 10.8, 11.88, { vidrio: VID2, marco: MARCO, nx: 2 });
  // courtyard windows of the main block
  for (let k = 0; k < 4; k++) {
    const y = [1.0, 4.7, 7.3, 9.8][k];
    rejilla(0.6, 7.3, y, y + 1.4, 3, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 11.91, { vidrio: VID, marco: MARCO, nx: 2 });
    }, { margenX: 0.25, margenY: 0 });
  }
  // back facade
  for (let k = 0; k < 3; k++) {
    const y = 1.1 + k * 3.0;
    rejilla(0.7, 14.9, y, y + 1.4, 6, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 29.71, { vidrio: VID, marco: MARCO, nx: 2, saliente: 0.05 });
    }, { margenX: 0.3, margenY: 0 });
  }
}
