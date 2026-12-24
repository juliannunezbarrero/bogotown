export const medidas = { ancho: 32.5, fondo: 41.3, alto: 37.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x5f6164, GRIS2 = 0x686a6d, JUNTA = 0x4a4c4f, NEGRO = 0x17191c;
  const VID = [0x2c3644, 0x323d4c, 0x283240, 0x374353];
  const BANDA = 0x43565a, PERFIL = 0x20262d;
  const G = 4.6, F = 3.7, N = 8, T = G + F * N; // T = 34.2
  const R = 34.6, P = 35.2;

  // ---------- Main volumes ----------
  caja(0.3, 31.9, G, 34.4, 1.2, 26, 'liso', GRIS);
  // solid clad slab at the left corner, framing the glass
  caja(0.05, 2.6, G - 0.6, P, 0, 7, 'liso', GRIS);
  // rear left wall and rear wing
  caja(0.1, 2, 0, P, 13.2, 41.2, 'liso', GRIS2);
  caja(2, 16, 0, R, 26, 41.2, 'liso', GRIS2);
  // curtain wall, front and right side
  caja(3.4, 32.2, G, 34.4, 0.5, 1.2, 'vidrio', VID[0]);
  caja(31.9, 32.2, G, 34.4, 1.2, 23.5, 'vidrio', VID[0]);
  // dark vertical recess between slab and glass
  pano('frente', 2.6, 3.4, G, 34.3, 1.17, 'liso', NEGRO);
  // clad strip closing the right side at the back
  caja(31.9, 32.4, G - 0.3, P, 23.5, 26, 'liso', GRIS);

  // ---------- Cladding joints ----------
  for (let y = G + 0.6; y < P - 0.3; y += 1.2) {
    pano('izq', 0, 7, y, y + 0.035, 0.03, 'liso', JUNTA);
    pano('frente', 0.05, 2.6, y, y + 0.035, -0.02, 'liso', JUNTA);
    pano('izq', 15.4, 41.2, y, y + 0.035, 0.08, 'liso', JUNTA);
  }
  for (const z of [1.75, 3.5, 5.25]) pano('izq', z, z + 0.035, G - 0.6, P, 0.03, 'liso', JUNTA);
  for (let z = 17.5; z < 41; z += 2.4) pano('izq', z, z + 0.035, 0.2, P, 0.08, 'liso', JUNTA);
  pano('frente', 1.3, 1.335, G - 0.6, P, -0.02, 'liso', JUNTA);

  // ---------- Front curtain wall ----------
  const NM = 18, mx = (32.2 - 3.4) / NM;
  for (let j = 0; j < N; j++) {
    const y = G + j * F;
    caja(3.4, 32.2, y, y + 1.05, 0.44, 0.5, 'vidrio', BANDA);
    for (let i = 0; i < NM; i++) {
      const a = 3.4 + i * mx;
      pano('frente', a, a + mx, y + 1.05, y + F, 0.47, 'vidrio', VID[(i * 5 + j * 3 + ((i * j) % 3)) % 4]);
    }
    caja(3.4, 32.2, y + 1.03, y + 1.1, 0.4, 0.5, 'metal', PERFIL);
    caja(3.4, 32.2, y + 2.7, y + 2.75, 0.41, 0.5, 'metal', PERFIL);
    caja(3.4, 32.2, y - 0.03, y + 0.04, 0.4, 0.5, 'metal', PERFIL);
  }
  for (let i = 0; i <= NM; i++) {
    const a = Math.min(3.4 + i * mx, 32.15);
    caja(a, a + 0.05, G, 34.3, 0.4, 0.5, 'metal', PERFIL);
  }
  // open tilting vents
  for (const [i, j] of [[7, 7], [6, 6], [7, 6], [6, 5], [11, 5], [12, 5], [4, 3], [5, 3], [13, 3], [9, 2]]) {
    const a = 3.4 + i * mx + 0.06, b = a + mx - 0.1, y1 = G + j * F + 2.7, y0 = y1 - 0.75;
    pano('frente', a, b, y0, y1, 0.43, 'liso', 0x0e1013);
    cuad([a, y0 + 0.1, 0.02], [b, y0 + 0.1, 0.02], [b, y1, 0.42], [a, y1, 0.42], 'vidrio', 0x6d7a84);
    caja(a, b, y1 - 0.04, y1 + 0.04, 0.34, 0.46, 'metal', 0x8d9397);
  }

  // ---------- Right curtain wall ----------
  const ND = 14, mz = (23.5 - 0.5) / ND;
  for (let j = 0; j < N; j++) {
    const y = G + j * F;
    caja(32.2, 32.26, y, y + 1.05, 0.5, 23.5, 'vidrio', 0x65777c);
    for (let i = 0; i < ND; i++) {
      const a = 0.5 + i * mz;
      pano('der', a, a + mz, y + 1.05, y + F, 32.23, 'vidrio', VID[(i * 3 + j * 5) % 4]);
    }
    caja(32.2, 32.3, y + 1.03, y + 1.1, 0.5, 23.5, 'metal', PERFIL);
    caja(32.2, 32.29, y + 2.7, y + 2.75, 0.5, 23.5, 'metal', PERFIL);
    // small projecting elements seen at the right edge
    caja(32.2, 32.48, y + 2.68, y + 2.76, 0.55, 2.1, 'metal', 0x8d9397);
    caja(32.2, 32.48, y + 1.5, y + 1.58, 0.55, 2.1, 'metal', 0x8d9397);
  }
  for (let i = 0; i <= ND; i++) {
    const a = Math.min(0.5 + i * mz, 23.45);
    caja(32.2, 32.3, G, 34.3, a, a + 0.05, 'metal', PERFIL);
  }

  // ---------- Left side: strip windows and louvred slots ----------
  for (let j = 0; j < N; j++) {
    const y = G + j * F;
    ventana('izq', 7.5, 12.8, y + 1.2, y + 2.75, 0.3, {vidrio: 0x20262e, marco: 0x2b2e32, nx: 4, ny: 1});
    // louvred vertical slot
    pano('izq', 13.6, 15.2, y + 0.5, y + 3.2, 0.07, 'metal', 0x4b5054);
    for (let k = 0; k < 6; k++)
      pano('izq', 13.7, 15.1, y + 0.65 + k * 0.42, y + 0.87 + k * 0.42, 0.05, 'metal', 0x7d8286);
    ventana('izq', 37.8, 39.2, y + 1.0, y + 2.8, 0.1, {vidrio: 0x20262e, marco: 0x2b2e32, saliente: 0.05, nx: 1, ny: 1});
  }

  // ---------- Rear faces ----------
  rejilla(2, 15.4, G, T, 4, N, (a0, a1, y0, y1) => {
    ventana('fondo', a0 + 0.35, a1 - 0.35, y0 + 1.1, y0 + 2.8, 41.2, {vidrio: 0x2a323c, marco: 0x2b2e32, nx: 2, ny: 1});
  });
  rejilla(16.4, 31.4, G, T, 4, N, (a0, a1, y0, y1) => {
    ventana('fondo', a0 + 0.35, a1 - 0.35, y0 + 1.1, y0 + 2.8, 26, {vidrio: 0x2a323c, marco: 0x2b2e32, nx: 2, ny: 1});
  });
  rejilla(26.6, 40.8, G, T, 4, N, (a0, a1, y0, y1) => {
    ventana('der', a0 + 0.35, a1 - 0.35, y0 + 1.1, y0 + 2.8, 16, {vidrio: 0x2a323c, marco: 0x2b2e32, nx: 2, ny: 1});
  });

  // ---------- Recessed ground floor ----------
  caja(1.2, 31, 0, G, 2.8, 26, 'liso', 0x34373a);
  caja(0.3, 31.9, G - 0.3, G, 0.5, 26, 'liso', 0x3b3e41);
  rejilla(3.4, 30.8, 0.15, 4.2, 9, 1, (a0, a1, y0, y1, i) => {
    if (i === 4) return;
    ventana('frente', a0 + 0.05, a1 - 0.05, y0, y1, 2.8, {vidrio: 0x26303a, marco: 0x24282c, nx: 2, ny: 2});
  });
  // entrance
  const e0 = 3.4 + 4 * 27.4 / 9, e1 = e0 + 27.4 / 9;
  ventana('frente', e0 + 0.1, e1 - 0.1, 0.05, 2.7, 2.8, {vidrio: 0x3a4854, marco: 0x9a9fa3, nx: 2, ny: 1});
  ventana('frente', e0 + 0.1, e1 - 0.1, 3.0, 4.2, 2.8, {vidrio: 0x26303a, marco: 0x24282c, nx: 2, ny: 1});
  caja(e0 - 0.3, e1 + 0.3, 2.75, 2.93, 1.2, 2.8, 'metal', 0x8d9296);
  rejilla(3.2, 23, 0.15, 4.2, 6, 1, (a0, a1, y0, y1) => {
    ventana('der', a0 + 0.05, a1 - 0.05, y0, y1, 31, {vidrio: 0x26303a, marco: 0x24282c, nx: 2, ny: 2});
  });
  // columns
  for (const x of [0.5, 6.7, 12.9, 19.1, 25.3, 31.1])
    caja(x, x + 0.7, 0, G - 0.2, 0.9, 1.6, 'concreto', 0x77797b);
  for (const z of [7.5, 13.5, 19.5, 25])
    caja(31.2, 31.85, 0, G - 0.2, z, z + 0.7, 'concreto', 0x77797b);
  // service openings on the left and at the back
  ventana('izq', 7.6, 12.6, 1.2, 2.8, 1.2, {vidrio: 0x20262e, marco: 0x2b2e32, nx: 4, ny: 1});
  pano('fondo', 4, 9, 0, 3.2, 41.23, 'metal', 0x4a4e52);
  for (let k = 1; k < 8; k++) pano('fondo', 4, 9, k * 0.4, k * 0.4 + 0.04, 41.25, 'metal', 0x2f3235);
  pano('fondo', 11, 12.2, 0, 2.3, 41.23, 'metal', 0x3a3e42);

  // ---------- Crown and roof ----------
  caja(2.6, 32.4, 34.3, P, 0.1, 1.2, 'liso', GRIS);
  caja(31.9, 32.4, 34.3, P, 1.2, 23.5, 'liso', GRIS);
  caja(16, 31.9, 34.4, P, 25.7, 26, 'liso', GRIS);
  caja(0.3, 31.9, 34.4, R, 1.2, 25.7, 'concreto', 0x85868a);
  caja(2, 16, R, P, 40.9, 41.2, 'liso', GRIS2);
  caja(15.7, 16, R, P, 26, 40.9, 'liso', GRIS2);
  techo(2, 15.7, 26, 40.9, R + 0.02, 'concreto', 0x7d7f82);
  baranda('izq', 7, 13.2, R, 0.4, {alto: 1.1, color: 0x9ba1a5, vidrio: 0xa9b8c0});
  baranda('frente', 0.2, 32.2, P, 0.8, {alto: 1.0, color: 0xa5abaf, vidrio: 0xb4c2ca});
  baranda('der', 0.8, 23.5, P, 32.1, {alto: 1.0, color: 0xa5abaf, vidrio: 0xb4c2ca});
  // plant room and equipment
  caja(9, 17, R, 37.2, 13, 20, 'liso', 0x6b6d70);
  pano('frente', 12, 13, R, 36.7, 12.97, 'metal', 0x3a3e42);
  for (let k = 0; k < 6; k++)
    pano('der', 14, 19, 35 + k * 0.32, 35.16 + k * 0.32, 17.03, 'metal', 0x3d4144);
  for (const x of [20, 23, 26]) {
    caja(x, x + 1.9, R, 35.9, 15, 17, 'metal', 0x9a9d9f);
    caja(x + 0.4, x + 1.5, 35.9, 36.05, 15.4, 16.6, 'metal', 0x45494c);
  }
  caja(5, 8, R, 35.8, 30, 33, 'metal', 0x8d9092);
  // metal frame above the roof edge
  caja(17, 17.1, P, 36.9, 1, 1.1, 'metal', 0xb0b4b6);
  caja(21.4, 21.5, P, 36.9, 1, 1.1, 'metal', 0xb0b4b6);
  caja(17, 21.5, 36.8, 36.9, 1, 1.1, 'metal', 0xb0b4b6);

  // ---------- Rental banner ----------
  caja(2.6, 30.2, P, 36.4, 0.15, 0.25, 'liso', 0x2f62b5);
  aviso('frente', 2.6, 17.2, P + 0.02, 36.38, 0.12, 'OFICINAS EN ARRIENDO', {fondo: 0x2f62b5, tinta: 0xffffff});
  aviso('frente', 17.2, 21.8, P + 0.02, 36.38, 0.12, 'Desde', {fondo: 0x2f62b5, tinta: 0xdfe9f7});
  aviso('frente', 21.8, 30.2, P + 0.02, 36.38, 0.12, '1.422 m²', {fondo: 0x2f62b5, tinta: 0xffffff});

  // ---------- Concentrix logo ----------
  caja(16.4, 28.2, 33.0, 34.3, 0.2, 0.5, 'liso', 0x2a313b);
  aviso('frente', 16.4, 28.2, 33.0, 34.3, 0.17, 'CONCENTRIX', {fondo: 0x2a313b, tinta: 0xf0f0ee});
  const arco = (cx, cy, rx, ry, g, t0, t1, col) => {
    const n = 10;
    for (let k = 0; k < n; k++) {
      const a = t0 + (t1 - t0) * k / n, b = t0 + (t1 - t0) * (k + 1) / n;
      const q = (t, d) => [cx + (rx - d) * Math.cos(t), cy + (ry - d * 0.6) * Math.sin(t), 0.07];
      cuad(q(a, 0), q(b, 0), q(b, g), q(a, g), 'liso', col);
    }
  };
  arco(18.6, 34.35, 2.1, 0.8, 0.35, 0.1, Math.PI * 1.05, 0xd5d6d4);
  arco(18.9, 34.35, 1.4, 0.52, 0.3, 0, Math.PI, 0xb7a878);
  arco(19.1, 34.35, 0.75, 0.28, 0.4, 0, Math.PI, 0xe4e4e0);
}
