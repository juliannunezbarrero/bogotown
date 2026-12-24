export const medidas = { ancho: 80.6, fondo: 18.9, alto: 12.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x9c5641, BR2 = 0x874836, VERDE = 0x48594b, BEIGE = 0xb9ab97, GRIS = 0x8f8a80;
  const MARCO = 0xd8d4ca, OSC = 0x33363a, VID = 0x55636b, CORT = 0xaab2b3;
  const E = 8.3, R = 10.4, ZR = 11, ZB = 18.75, H = 2.8;
  const h = (z, zf) => E + (R - E) * (z - zf) / (ZR - zf);

  // Brick party wall rising above the roof; pts = [[z, y], ...]
  function muro(x0, x1, pts){
    for (let i = 0; i < pts.length - 1; i++){
      const [za, ya] = pts[i], [zb, yb] = pts[i + 1];
      for (const x of [x0, x1])
        cuad([x, E - 0.1, za], [x, E - 0.1, zb], [x, yb, zb], [x, ya, za], 'ladrillo', BR);
      cuad([x0, ya, za], [x1, ya, za], [x1, yb, zb], [x0, yb, zb], 'concreto', GRIS);
    }
    const a = pts[0], b = pts[pts.length - 1];
    pano('frente', x0, x1, E - 0.1, a[1], a[0], 'ladrillo', BR);
    pano('fondo', x0, x1, E - 0.1, b[1], b[0], 'ladrillo', BR);
    caja(x0, x1, 0, E, a[0], a[0] + 0.45, 'ladrillo', BR);
  }
  const perfil = zf => [[zf - 0.3, 9.0], [zf + 1.8, 9.9], [ZR, 10.85], [ZB, 8.75]];

  function chimenea(x, z, y0, top){
    caja(x, x + 1.2, y0, top - 0.3, z, z + 1.1, 'ladrillo', BR2);
    caja(x - 0.08, x + 1.28, top - 0.3, top - 0.15, z - 0.08, z + 1.18, 'concreto', 0x6d5248);
    caja(x + 0.15, x + 1.05, top - 0.15, top, z + 0.15, z + 0.95, 'ladrillo', BR2);
  }

  // Facade of one unit: wide windows plus a vertical strip with light spandrels
  function fachada(a, b, zf, puerta){
    const n = (b - a) < 9 ? 2 : 3;
    const s = (b - a - 0.7) / n, a0 = a + 0.35;
    caja(a, b, 0, 0.4, zf - 0.06, zf + 0.05, 'concreto', GRIS);
    caja(a, b, E - 0.18, E + 0.04, zf - 0.14, zf + 0.05, 'metal', 0x3d4a40);
    for (let i = 0; i < n; i++){
      const c = a0 + s * (i + 0.5);
      const tira = i === n - 1;
      const w = tira ? 0.95 : 1.15;
      if (tira) pano('frente', c - w, c + w, 0.95, 7.95, zf - 0.02, 'liso', BEIGE);
      for (let j = 0; j < 3; j++){
        const y = j * H;
        if (j === 0 && i === puerta){
          caja(c - 0.6, c + 0.6, 0, 2.25, zf - 0.08, zf + 0.05, 'liso', 0x4b3428);
          ventana('frente', c + 0.65, c + 1.1, 0.4, 2.25, zf, {vidrio: VID, marco: OSC});
          caja(c - 1, c + 1.3, 2.4, 2.56, zf - 0.28, zf + 0.05, 'concreto', GRIS);
          continue;
        }
        ventana('frente', c - w, c + w, y + 1.0, y + 2.35, zf - (tira ? 0.02 : 0), {
          vidrio: (i + j) % 2 || tira ? CORT : VID,
          marco: tira ? MARCO : OSC, nx: tira ? 2 : 3
        });
        if (!tira) caja(c - w - 0.1, c + w + 0.1, y + 0.86, y + 0.97, zf - 0.1, zf + 0.05, 'ladrillo', BR2);
      }
    }
  }

  function cubierta(a, b, zf){
    inclinado(a, b, E, zf, R, ZR, 'metal', VERDE);
    inclinado(a, b, R, ZR, E, ZB, 'metal', VERDE);
  }

  // Window on an oblique wall; s chooses the outward side
  function oblicua(p, q, t0, t1, y0, y1, s, color){
    const dx = q[0] - p[0], dz = q[1] - p[1], L = Math.sqrt(dx * dx + dz * dz);
    const nx = s * dz / L, nz = -s * dx / L;
    const pt = (t, y, o) => [p[0] + dx * t / L + nx * o, y, p[1] + dz * t / L + nz * o];
    const q4 = (a, b, c, d, o, m, col) => cuad(pt(a, c, o), pt(b, c, o), pt(b, d, o), pt(a, d, o), m, col);
    q4(t0 - 0.08, t1 + 0.08, y0 - 0.08, y1 + 0.08, 0.03, 'liso', MARCO);
    q4(t0, t1, y0, y1, 0.05, 'vidrio', color);
    const m = (t0 + t1) / 2;
    q4(m - 0.03, m + 0.03, y0, y1, 0.07, 'liso', MARCO);
  }

  // ---------- LEFT BLOCK ----------
  const izq = [[0.1, 7.1, 0.45], [7.1, 14.1, 0.75], [14.1, 21.2, 1.05]];
  izq.forEach(([a, b, zf], k) => {
    caja(a, b, 0, E, zf, ZB, 'ladrillo', BR);
    fachada(a, b, zf, k === 1 ? 0 : -1);
    cubierta(a, b, zf);
  });
  muro(0.1, 0.45, perfil(0.45));
  muro(6.95, 7.3, perfil(0.75));
  muro(13.95, 14.3, perfil(1.05));
  muro(20.85, 21.2, perfil(1.05));
  chimenea(5.4, 7.5, 9, 11.9);
  chimenea(15, 7.5, 9, 11.9);

  // Angled volume on the left of the courtyard
  const A = [21.2, 1.05], B = [24.4, 7.1], C = [21.2, 9.5];
  cuad([A[0], 0, A[1]], [B[0], 0, B[1]], [B[0], E, B[1]], [A[0], 9.0, A[1]], 'ladrillo', BR);
  cuad([B[0], 0, B[1]], [C[0], 0, C[1]], [C[0], 9.0, C[1]], [B[0], E, B[1]], 'ladrillo', BR);
  cuad([A[0], 9.0, A[1]], [B[0], E, B[1]], [C[0], 9.0, C[1]], [21.2, 9.0, 5.3], 'metal', VERDE);
  for (let j = 0; j < 3; j++){
    oblicua(A, B, 1.2, 2.9, j * H + 1, j * H + 2.35, 1, VID);
    oblicua(A, B, 4.4, 5.5, j * H + 1, j * H + 2.35, 1, CORT);
    oblicua(B, C, 1.2, 2.6, j * H + 1, j * H + 2.35, 1, VID);
  }

  // ---------- RECESSED CONNECTING WING ----------
  caja(21.2, 36, 0, E, ZR, ZB, 'ladrillo', BR);
  pano('frente', 21.2, 36, E, R, ZR, 'ladrillo', BR);
  inclinado(21.2, 36, R, ZR, E, ZB, 'metal', VERDE);
  caja(21.2, 36, R - 0.12, R + 0.05, ZR - 0.1, ZR + 0.08, 'metal', 0x3d4a40);
  caja(21.2, 36, 0, 0.4, ZR - 0.05, ZR + 0.05, 'concreto', GRIS);
  caja(27.1, 28.5, 0, 2.3, ZR - 0.07, ZR + 0.05, 'liso', 0x4b3428);
  caja(26.6, 29, 2.45, 2.62, ZR - 0.9, ZR + 0.05, 'concreto', GRIS);
  pano('frente', 27.1, 28.5, 3.2, 9.4, ZR - 0.02, 'liso', BEIGE);
  ventana('frente', 27.3, 28.3, 3.4, 9.2, ZR - 0.02, {vidrio: CORT, marco: MARCO, ny: 5});
  for (let j = 0; j < 3; j++){
    ventana('frente', 23.4, 25.2, j * H + 1, j * H + 2.35, ZR, {vidrio: VID, marco: OSC, nx: 2});
    ventana('frente', 30.4, 31.6, j * H + 1.3, j * H + 2.2, ZR, {vidrio: VID, marco: MARCO, nx: 2});
  }

  // ---------- RIGHT BLOCK ----------
  const z1 = 0.3;
  caja(31.5, 36, 0, E, z1, 7.1, 'ladrillo', BR);
  caja(36, 42, 0, E, z1, ZB, 'ladrillo', BR);
  const h7 = h(7.1, z1);
  cuad([31.5, 0, 7.1], [36, 0, ZR], [36, R, ZR], [31.5, h7, 7.1], 'ladrillo', BR);
  cuad([31.5, E, z1], [36, E, z1], [36, h7, 7.1], [31.5, h7, 7.1], 'metal', VERDE);
  cuad([31.5, h7, 7.1], [36, h7, 7.1], [36, R, ZR], [33.75, (h7 + R) / 2, 9.05], 'metal', VERDE);
  cubierta(36, 42, z1);
  fachada(31.5, 42, z1, 1);
  muro(31.5, 31.85, [[0.02, 9.0], [2.1, 9.9], [7.1, 10.3]]);
  for (let j = 0; j < 3; j++){
    ventana('izq', 1.6, 3.2, j * H + 1, j * H + 2.35, 31.5, {vidrio: VID, marco: OSC, nx: 2});
    ventana('izq', 4.7, 5.8, j * H + 1, j * H + 2.35, 31.5, {vidrio: CORT, marco: MARCO});
    oblicua([31.5, 7.1], [36, 11], 1.8, 3.4, j * H + 1, j * H + 2.35, -1, VID);
  }

  [[42, 53.5, 0.6, 0], [53.5, 65.4, 0.9, 1], [65.4, 72.4, 0.9, -1]].forEach(([a, b, zf, p]) => {
    caja(a, b, 0, E, zf, ZB, 'ladrillo', BR);
    fachada(a, b, zf, p);
    cubierta(a, b, zf);
  });
  muro(41.85, 42.2, perfil(0.6));
  muro(53.35, 53.7, perfil(0.9));
  muro(65.25, 65.6, perfil(0.9));
  chimenea(43, 7.5, 9, 11.9);
  chimenea(54.6, 7.5, 9, 11.9);
  chimenea(63.4, 7.5, 9, 11.9);

  // Chamfered right end with its gable
  const zf = 0.9, hc = h(3.4, zf), X = 75.3;
  caja(72.4, X, 0, E, 3.4, ZB, 'ladrillo', BR);
  cuad([72.4, 0, zf], [X, 0, 3.4], [X, hc, 3.4], [72.4, E, zf], 'ladrillo', BR);
  cuad([72.4, E, zf], [X, hc, 3.4], [X, R, ZR], [72.4, R, ZR], 'metal', VERDE);
  inclinado(72.4, X, R, ZR, E, ZB, 'metal', VERDE);
  cuad([X, E, 3.4], [X, E, ZR], [X, R, ZR], [X, hc, 3.4], 'ladrillo', BR);
  cuad([X, E, ZR], [X, E, ZB], [X, E + 0.01, ZB], [X, R, ZR], 'ladrillo', BR);
  for (let j = 0; j < 3; j++)
    oblicua([72.4, zf], [X, 3.4], 1.2, 2.6, j * H + 1, j * H + 2.35, 1, CORT);
  chimenea(74.02, 4.6, 8, 12.3);
  pano('der', 6.4, 7.6, 0.9, 8.1, X + 0.02, 'liso', BEIGE);
  for (let j = 0; j < 3; j++){
    ventana('der', 6.55, 7.45, j * H + 1, j * H + 2.35, X + 0.02, {vidrio: CORT, marco: MARCO});
    ventana('der', 9, 10.6, j * H + 1, j * H + 2.35, X, {vidrio: VID, marco: OSC, nx: 2});
  }

  // Lower rear annex at the right end
  const XA = 79.75;
  caja(X, XA, 0, 5.8, 11.85, ZB, 'ladrillo', BR);
  pano('frente', X, XA, 5.8, 7.0, 11.85, 'ladrillo', BR);
  inclinado(X, XA, 7.0, 11.85, 5.8, ZB, 'metal', VERDE);
  cuad([XA, 5.8, 11.85], [XA, 5.8, ZB], [XA, 5.81, ZB], [XA, 7.0, 11.85], 'ladrillo', BR);
  for (let j = 0; j < 2; j++){
    ventana('frente', 76.4, 78.6, j * H + 1, j * H + 2.35, 11.85, {vidrio: VID, marco: OSC, nx: 3});
    ventana('der', 14.3, 16.1, j * H + 1, j * H + 2.35, XA, {vidrio: VID, marco: OSC, nx: 2});
  }

  // ---------- REAR AND LEFT SIDE ----------
  rejilla(0.6, 75, 0, 8.4, 20, 3, (a0, a1, y0, y1, i, j) => {
    const c = (a0 + a1) / 2, w = i % 3 === 2 ? 0.55 : 0.95;
    if (j === 0 && i % 6 === 2)
      caja(c - 0.5, c + 0.5, 0, 2.2, ZB - 0.05, ZB + 0.06, 'liso', 0x4b3428);
    else
      ventana('fondo', c - w, c + w, y0 + 1, y0 + 2.35, ZB, {
        vidrio: (i + j) % 3 ? VID : CORT, marco: OSC, nx: w > 0.6 ? 2 : 1
      });
  }, {margenX: 0, margenY: 0});
  caja(0.1, X, E - 0.18, E + 0.03, ZB - 0.05, ZB + 0.12, 'metal', 0x3d4a40);
  for (let j = 0; j < 3; j++)
    for (const z of [5, 13])
      ventana('izq', z, z + 1.2, j * H + 1, j * H + 2.35, 0.1, {vidrio: VID, marco: OSC});
}
