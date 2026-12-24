export const medidas = { ancho: 10.0, fondo: 30.7, alto: 10.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10, D = 30.7, H = 8.5, HB = 7.9;
  const VERDE = 0x12403a, VERDE_OSC = 0x0b2d29, LIMA = 0x86ad2e;
  const GRIS = 0xa3a5a4, ACERO = 0x8d9596, BLANCO = 0xdde1e0;
  const VID = 0x4b595a, VID_OSC = 0x2f3b3d, ESMERIL = 0x89938f, AMAR = 0xe0ab25;
  const X0 = 1.05, X1 = 9.1, YT = 6.6, YM = 3.15, ZG = 0.6, ZB = 2.2, XG = 5.7;

  // ---------- Volumes ----------
  caja(0, W, 0, HB, ZB, D, 'concreto', GRIS);
  caja(0, X0, 0, H, 0, ZB, 'liso', VERDE);
  caja(X1, W, 0, H, 0, ZB, 'liso', VERDE);
  caja(X0, X1, YT, H, 0, ZB, 'liso', VERDE);
  caja(X0, X1, YM, YT, ZG, ZB, 'liso', 0x56615f);
  caja(X0, XG, 0, YM, ZG, ZB, 'liso', 0x4a5452);
  // undersides of the portal and of the garage recess
  cuad([X0, YT - 0.01, 0], [X1, YT - 0.01, 0], [X1, YT - 0.01, ZG], [X0, YT - 0.01, ZG], 'liso', VERDE_OSC);
  cuad([XG, YM - 0.01, ZG], [X1, YM - 0.01, ZG], [X1, YM - 0.01, ZB], [XG, YM - 0.01, ZB], 'liso', 0x6c7472);

  // metal coping
  caja(0, W, H, H + 0.05, 0, 0.3, 'metal', 0xa9b1ae);
  caja(0, 0.15, H, H + 0.05, 0.3, ZB, 'metal', 0xa9b1ae);
  caja(W - 0.15, W, H, H + 0.05, 0.3, ZB, 'metal', 0xa9b1ae);

  // cladding joints
  [7.08, 7.56, 8.04].forEach(y => pano('frente', 0, W, y, y + 0.02, -0.01, 'liso', VERDE_OSC));
  for (let y = 0.6; y < 6.6; y += 0.6) {
    pano('frente', 0, X0, y, y + 0.02, -0.01, 'liso', VERDE_OSC);
    pano('frente', X1, W, y, y + 0.02, -0.01, 'liso', VERDE_OSC);
  }
  [2.5, 5.0, 7.5].forEach((x, i) => {
    pano('frente', x, x + 0.02, 7.1, 7.56, -0.01, 'liso', VERDE_OSC);
    pano('frente', x - 1.1, x - 1.08, 7.58, 8.04, -0.01, 'liso', VERDE_OSC);
  });

  // lime green reveals
  caja(X0, X0 + 0.2, 0, YT, 0.06, ZG, 'liso', LIMA);
  caja(X1 - 0.12, X1, 0, YT, 0.06, ZG, 'liso', LIMA);

  // ---------- Upper curtain wall ----------
  const gx = [X0 + 0.2, 3.2, 4.45, 5.7, 7.4, X1 - 0.12];
  for (let i = 0; i < 5; i++) {
    const a = gx[i], b = gx[i + 1];
    pano('frente', a, b, 3.75, YT, ZG - 0.03, 'vidrio', i > 2 ? 0x66757a : VID);
    pano('frente', a, b, YM, 3.75, ZG - 0.03, 'liso', ESMERIL);
  }
  // frosted stripes on the right-hand panes
  for (let i = 3; i < 5; i++) {
    for (let k = 0; k < 6; k++) {
      const y = 3.95 + k * 0.42;
      pano('frente', gx[i] + 0.05, gx[i + 1] - 0.05, y, y + 0.11, ZG - 0.04, 'liso', 0x8d999a);
    }
  }
  for (let i = 1; i < 5; i++) {
    caja(gx[i] - 0.02, gx[i] + 0.02, YM, YT, ZG - 0.07, ZG, 'metal', ACERO);
    [3.8, 5.2, 6.45].forEach(y =>
      caja(gx[i] - 0.08, gx[i] + 0.08, y, y + 0.05, ZG - 0.09, ZG, 'metal', 0xb4bab9));
  }
  caja(gx[0], gx[5], 5.2, 5.225, ZG - 0.05, ZG, 'metal', 0x6d7777);
  caja(gx[0], gx[5], YT - 0.06, YT, ZG - 0.07, ZG, 'metal', 0x59625f);
  caja(gx[0], gx[5], YM - 0.06, YM + 0.04, ZG - 0.08, ZG + 0.02, 'metal', 0x9aa2a0);

  // ---------- Main sign ----------
  caja(3.07, 7.0, 3.76, 4.76, ZG - 0.16, ZG, 'liso', 0x55b030);
  const zs = ZG - 0.17;
  pano('frente', 3.07, 3.93, 3.76, 4.76, zs, 'liso', 0xe9eeea);
  // round emblem
  const disco = (cx, cy, r, z, col) => {
    const n = 12;
    for (let k = 0; k < n; k += 2) {
      const p = t => [cx + r * Math.cos(t * 2 * Math.PI / n), cy + r * Math.sin(t * 2 * Math.PI / n), z];
      cuad([cx, cy, z], p(k), p(k + 1), p(k + 2), 'liso', col);
    }
  };
  disco(3.5, 4.26, 0.38, zs - 0.01, 0x9fc3a0);
  disco(3.5, 4.26, 0.33, zs - 0.02, 0xf0f4f0);
  disco(3.5, 4.18, 0.14, zs - 0.03, 0x3f9a3a);
  disco(3.55, 4.4, 0.08, zs - 0.03, 0x1f6b3a);
  aviso('frente', 4.0, 6.95, 4.2, 4.5, zs, 'Junta Regional de Calificación', {fondo: 0x55b030, tinta: 0xffffff});
  aviso('frente', 4.0, 6.95, 3.88, 4.18, zs, 'de Invalidez de Bogotá y Cundinamarca', {fondo: 0x55b030, tinta: 0xffffff});
  aviso('frente', 6.35, 6.9, 4.54, 4.7, zs, 'Trabajo', {fondo: 0x55b030, tinta: 0xffffff});
  aviso('frente', 4.48, 5.6, 3.28, 3.72, ZG - 0.05, '2155', {fondo: ESMERIL, tinta: 0xf0f2f0});
  aviso('frente', 5.78, 7.35, 3.24, 3.5, ZG - 0.05, 'CALLE 116 #21-55', {fondo: ESMERIL, tinta: 0x14594b});

  // ---------- Ground floor glazing, left ----------
  const bx = [X0 + 0.2, 2.95, 4.3, XG];
  for (let i = 0; i < 3; i++) {
    ventana('frente', bx[i], bx[i + 1], 0.05, YM - 0.06, ZG, {vidrio: VID_OSC, marco: ACERO, grosor: 0.035, saliente: 0.05});
    pano('frente', bx[i] + 0.05, bx[i + 1] - 0.05, 0.85, 1.12, ZG - 0.06, 'liso', 0x98a3a2);
    pano('frente', bx[i] + 0.05, bx[i + 1] - 0.05, 0.62, 0.68, ZG - 0.06, 'liso', 0x7b8786);
    pano('frente', bx[i] + 0.05, bx[i + 1] - 0.05, 1.3, 1.36, ZG - 0.06, 'liso', 0x7b8786);
  }
  caja(2.95, XG, 2.62, 2.67, ZG - 0.07, ZG, 'metal', ACERO);
  caja(X0 + 0.2, XG, 0, 0.07, ZG - 0.07, ZG, 'metal', ACERO);
  // door handles
  [4.18, 4.4].forEach(x => caja(x, x + 0.04, 0.85, 1.75, ZG - 0.12, ZG, 'metal', 0xcfd4d3));
  // notices
  aviso('frente', 3.5, 4.2, 2.3, 2.58, ZG - 0.07, 'JUNTA REGIONAL', {fondo: 0xe3e8e4, tinta: 0x3c7f4a});
  pano('frente', 3.25, 3.5, 1.5, 1.85, ZG - 0.07, 'liso', 0xe8ebea);
  // free-standing banner against the glass
  caja(1.27, 2.1, 0, 2.3, ZG - 0.16, ZG - 0.02, 'liso', 0xe6ebe6);
  disco(1.68, 1.85, 0.32, ZG - 0.17, 0x8cba8c);
  disco(1.68, 1.85, 0.26, ZG - 0.18, 0xf0f4f0);
  disco(1.68, 1.82, 0.13, ZG - 0.19, 0x3f9a3a);
  aviso('frente', 1.31, 2.06, 1.12, 1.32, ZG - 0.17, 'JUNTA REGIONAL', {fondo: 0xe6ebe6, tinta: 0x2f7a3c});
  aviso('frente', 1.31, 2.06, 0.9, 1.1, ZG - 0.17, 'DE CALIFICACIÓN', {fondo: 0xe6ebe6, tinta: 0x2f7a3c});
  pano('frente', 1.27, 2.1, 0.1, 0.45, ZG - 0.17, 'liso', 0x55b030);

  // ---------- Recessed vehicle entrance, right ----------
  caja(XG, X1, 0, 0.06, 0.3, ZB, 'concreto', 0x8f9291);
  caja(XG, X1, 0, 0.065, 0.2, 0.3, 'liso', AMAR);
  caja(7.35, 7.45, 0.05, 0.07, 0.3, ZB, 'liso', AMAR);
  pano('frente', XG, X1, 0.06, YM, ZB - 0.01, 'liso', 0x596361);
  ventana('frente', 6.1, 7.4, 0.08, 2.75, ZB - 0.02, {vidrio: VID_OSC, marco: BLANCO, grosor: 0.09});
  ventana('frente', 7.4, 8.7, 0.08, 2.75, ZB - 0.02, {vidrio: VID_OSC, marco: BLANCO, grosor: 0.09});
  for (let k = 0; k < 5; k++) {
    const y = 0.5 + k * 0.45;
    pano('frente', 6.2, 7.3, y, y + 0.09, ZB - 0.09, 'liso', 0x7d8988);
    pano('frente', 7.5, 8.6, y, y + 0.09, ZB - 0.09, 'liso', 0x7d8988);
  }
  // steel posts, beam and yellow guards
  [XG, 5.98, 8.55, 8.88].forEach(x => {
    caja(x, x + 0.08, 0, YM, 0.75, 0.83, 'metal', 0x9aa2a2);
    caja(x, x + 0.08, 0, YM, 1.7, 1.78, 'metal', 0x7f8888);
  });
  caja(XG, X1, 2.72, 2.8, 0.75, 0.83, 'metal', 0x9aa2a2);
  [5.8, 8.75].forEach(x => {
    [0.5, 1.0].forEach(y => caja(x, x + 0.07, y, y + 0.07, 0.7, ZB, 'metal', AMAR));
    [0.7, 1.4].forEach(z => caja(x, x + 0.07, 0, 1.07, z, z + 0.07, 'metal', AMAR));
  });
  // hazard barrier
  for (let k = 0; k < 16; k++) {
    const a = 5.8 + k * 0.1888;
    caja(a, a + 0.1888, 1.0, 1.1, 0.64, 0.71, 'liso', k % 2 ? 0x25282a : AMAR);
  }

  // ---------- Floodlights on the parapet ----------
  [1.1, 2.4, 5.0, 7.75].forEach(x => {
    caja(x - 0.02, x + 0.02, H, H + 0.38, 0.1, 0.14, 'metal', 0x3c4344);
    caja(x - 0.17, x + 0.17, H + 0.34, H + 0.42, -0.12, 0.16, 'metal', 0x2d3334);
  });

  // ---------- Curved translucent roof canopy ----------
  const cx0 = 6.1, cx1 = 9.9, cz0 = 1.25, cz1 = 10.25, N = 8, M = 6;
  const arco = t => 10.05 + 0.42 * (1 - Math.pow(2 * t - 1, 2));
  const POLI = 0xd3dadc, MARCO = 0xb3babc;
  for (let i = 0; i < N; i++) {
    const t0 = i / N, t1 = (i + 1) / N;
    const xa = cx0 + (cx1 - cx0) * t0, xb = cx0 + (cx1 - cx0) * t1;
    const ya = arco(t0), yb = arco(t1);
    [cz0, cz1].forEach(z =>
      cuad([xa, HB, z], [xb, HB, z], [xb, yb, z], [xa, ya, z], 'liso', POLI));
    cuad([xa, ya, cz0 - 0.15], [xb, yb, cz0 - 0.15], [xb, yb, cz1 + 0.15], [xa, ya, cz1 + 0.15], 'liso', 0xdde3e4);
    // arched edge beam
    cuad([xa, ya - 0.1, cz0 - 0.15], [xb, yb - 0.1, cz0 - 0.15], [xb, yb + 0.02, cz0 - 0.15], [xa, ya + 0.02, cz0 - 0.15], 'metal', 0x8b9496);
    // roof ribs
    for (let m = 0; m <= M; m++) {
      const z = cz0 + (cz1 - cz0) * m / M;
      cuad([xa, ya + 0.02, z - 0.04], [xb, yb + 0.02, z - 0.04], [xb, yb + 0.02, z + 0.04], [xa, ya + 0.02, z + 0.04], 'metal', MARCO);
    }
  }
  [1, 2, 3].forEach(k => {
    const x = cx0 + (cx1 - cx0) * k / 4;
    caja(x - 0.025, x + 0.025, HB, arco(k / 4), cz0 - 0.05, cz0, 'metal', MARCO);
  });
  caja(cx0, cx1, 9.45, 9.5, cz0 - 0.05, cz0, 'metal', MARCO);
  pano('izq', cz0, cz1, HB, 10.05, cx0, 'vidrio', 0xb9c6c9);
  pano('der', cz0, cz1, HB, 10.05, cx1, 'vidrio', 0xb9c6c9);
  for (let m = 0; m <= M; m++) {
    const z = cz0 + (cz1 - cz0) * m / M;
    caja(cx0 - 0.05, cx0 + 0.04, HB, 10.06, z - 0.04, z + 0.04, 'metal', BLANCO);
    caja(cx1 - 0.04, cx1 + 0.05, HB, 10.06, z - 0.04, z + 0.04, 'metal', BLANCO);
  }
  [9.0, 9.98].forEach(y => {
    caja(cx0 - 0.05, cx0 + 0.03, y, y + 0.07, cz0 - 0.1, cz1 + 0.1, 'metal', BLANCO);
    caja(cx1 - 0.03, cx1 + 0.05, y, y + 0.07, cz0 - 0.1, cz1 + 0.1, 'metal', BLANCO);
  });

  // ---------- Rear roof ----------
  techo(0.15, W - 0.15, ZB, D - 0.15, HB + 0.01, 'concreto', 0x858988);
  caja(0, 0.15, HB, HB + 0.35, ZB, D, 'concreto', 0xb0b1ae);
  caja(W - 0.15, W, HB, HB + 0.35, ZB, D, 'concreto', 0xb0b1ae);
  caja(0.15, W - 0.15, HB, HB + 0.35, D - 0.15, D, 'concreto', 0xb0b1ae);
  for (let k = 0; k < 3; k++) {
    const z = 13 + k * 5;
    caja(3.4, 6.6, HB, HB + 0.25, z, z + 2.2, 'metal', 0x9ca4a5);
    techo(3.5, 6.5, z + 0.1, z + 2.1, HB + 0.26, 'vidrio', 0x9fb0b5);
  }
  caja(1.2, 2.4, HB, HB + 0.9, 6, 7.1, 'metal', 0xb5baba);

  // ---------- Party walls: structural joints ----------
  for (let z = 6; z < D - 1; z += 6) {
    pano('izq', z, z + 0.04, 0, HB, -0.0, 'liso', 0x8a8d8c);
    pano('der', z, z + 0.04, 0, HB, W, 'liso', 0x8a8d8c);
  }

  // ---------- Back facade ----------
  rejilla(0.8, 9.2, 4.4, 6.6, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D - 0.07, {vidrio: VID, marco: BLANCO, nx: 2, saliente: 0.06});
    pano('fondo', a0, a1, y0, y1, D, 'vidrio', VID);
  }, {margenX: 0.25, margenY: 0.2});
  pano('fondo', 1.0, 2.1, 0, 2.3, D, 'metal', 0x6f7877);
  pano('fondo', 3.4, 8.8, 1.0, 2.6, D, 'vidrio', VID);
}
