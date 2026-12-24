export const medidas = { ancho: 22.5, fondo: 27.1, alto: 23.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb58b77, BR2 = 0xa8705a, BR3 = 0x9d6148, CAP = 0xa37763;
  const MARCO = 0x4a4541, VID = 0x59666d, CLARO = 0xbfc5c5, AZUL = 0x34365c, OSC = 0x2b2a2a;
  const MAD = 0x9a5530, MAD2 = 0x7c4124, GRIS = 0x8d8880, REJA = 0x9a8f72;
  const X0 = 5.15, X1 = 22.3, ZF = 1.6, ZB = 23, YB = 3.4, YT = 21, YP = 21.6;
  const PISOS = 6, H = 2.8, S0 = 4.9;

  // vertical quad on an oblique wall A->B (left to right), offset outwards
  function obl(A, B, a0, a1, y0, y1, off, mat, col){
    const dx = B[0] - A[0], dz = B[1] - A[1], L = Math.sqrt(dx * dx + dz * dz);
    const ux = dx / L, uz = dz / L, nx = uz * off, nz = -ux * off;
    const xa = A[0] + ux * a0 + nx, za = A[1] + uz * a0 + nz;
    const xb = A[0] + ux * a1 + nx, zb = A[1] + uz * a1 + nz;
    cuad([xa, y0, za], [xb, y0, zb], [xb, y1, zb], [xa, y1, za], mat, col);
  }
  function ventObl(A, B, a0, a1, y0, y1, vid, trans, mull){
    const g = 0.07;
    obl(A, B, a0, a1, y0, y1, 0.025, 'vidrio', vid);
    obl(A, B, a0, a0 + g, y0, y1, 0.05, 'metal', MARCO);
    obl(A, B, a1 - g, a1, y0, y1, 0.05, 'metal', MARCO);
    obl(A, B, a0, a1, y0, y0 + g, 0.05, 'metal', MARCO);
    obl(A, B, a0, a1, y1 - g, y1, 0.05, 'metal', MARCO);
    if (trans) obl(A, B, a0, a1, y0 + trans, y0 + trans + 0.05, 0.05, 'metal', MARCO);
    for (const m of mull) {
      const c = a0 + (a1 - a0) * m;
      obl(A, B, c - 0.025, c + 0.025, y0, y1, 0.05, 'metal', MARCO);
    }
  }

  // ---------- GROUND FLOOR ----------
  caja(X0, X1, 0, 3.6, 4.0, 27, 'ladrillo', BR2);
  caja(X0, 6.9, 0, 3.6, 2.3, 4.1, 'ladrillo', BR);
  // two narrow windows and the no-parking plate
  ventana('frente', 5.4, 5.8, 1.9, 3.15, 2.3, {vidrio: OSC, marco: 0x24211f, nx: 2});
  ventana('frente', 6.3, 6.7, 1.9, 3.15, 2.3, {vidrio: OSC, marco: 0x24211f, nx: 2});
  pano('frente', 5.89, 6.21, 2.6, 3.05, 2.27, 'liso', 0xe4e2dc);
  pano('frente', 5.95, 6.15, 2.77, 2.97, 2.25, 'liso', 0xb03a34);

  // garage
  caja(6.9, 11.1, 0, 3.6, 2.75, 4.1, 'liso', MAD2);
  caja(6.9, 11.1, 3.12, 3.4, 2.6, 2.8, 'metal', 0x5b5140);
  for (let k = 0; k < 2; k++) {
    const a = 6.98 + k * 2.06, n = 10, w = 1.98 / n;
    for (let i = 0; i < n; i++) {
      pano('frente', a + i * w + 0.012, a + (i + 1) * w - 0.012, 0.08, 3.12, 2.72, 'liso', i % 3 === 1 ? 0xa35c35 : MAD);
    }
  }
  caja(8.95, 9.05, 0, 3.15, 2.64, 2.78, 'metal', 0x7d7355);
  caja(6.9, 6.98, 0, 3.15, 2.64, 2.78, 'metal', 0x7d7355);
  caja(11.02, 11.1, 0, 3.15, 2.64, 2.78, 'metal', 0x7d7355);
  caja(11.1, 11.6, 0, 3.6, 2.3, 4.1, 'ladrillo', BR2);

  // steps, landing, ramp
  caja(11.6, X1, 0, 0.6, 2.7, 4.1, 'ladrillo', BR3);
  for (let i = 0; i < 3; i++) {
    caja(11.6, 20.9, 0, 0.15 * (i + 1), ZF + 0.36 * i, 2.75, 'ladrillo', BR3);
    pano('frente', 11.6, 20.9, 0.15 * (i + 1) - 0.04, 0.15 * (i + 1), ZF + 0.36 * i - 0.01, 'liso', 0xc09a86);
  }
  techo(11.6, X1, 2.7, 4.0, 0.61, 'liso', 0xa58476);
  inclinado(20.9, 22.05, 0.02, ZF, 0.61, 2.72, 'concreto', GRIS);
  caja(20.85, 20.95, 0, 0.62, ZF, 2.75, 'concreto', GRIS);
  caja(22.05, X1, 0, 3.6, ZF, 4.1, 'ladrillo', BR2);

  // slanted parapet beside the steps
  {
    const a = [11.25, 2.35], b = [12.35, 1.62], t = 0.22;
    cuad([a[0], 0, a[1]], [b[0], 0, b[1]], [b[0], 1.05, b[1]], [a[0], 1.75, a[1]], 'ladrillo', BR);
    cuad([a[0] + t, 0, a[1] + t], [b[0] + t, 0, b[1] + t], [b[0] + t, 1.05, b[1] + t], [a[0] + t, 1.75, a[1] + t], 'ladrillo', BR);
    cuad([a[0], 1.75, a[1]], [b[0], 1.05, b[1]], [b[0] + t, 1.05, b[1] + t], [a[0] + t, 1.75, a[1] + t], 'liso', 0xc09a86);
    cuad([b[0], 0, b[1]], [b[0] + t, 0, b[1] + t], [b[0] + t, 1.05, b[1] + t], [b[0], 1.05, b[1]], 'ladrillo', BR);
  }

  // brick pillars of the arcade
  caja(15.2, 15.8, 0.3, 3.6, 2.3, 4.1, 'ladrillo', BR2);
  caja(18.7, 19.2, 0.3, 3.6, 2.3, 4.1, 'ladrillo', BR2);

  // shop 1
  ventana('frente', 11.75, 14.0, 0.65, 3.2, 4.0, {vidrio: 0x3b4246, marco: 0x2c2927, nx: 2});
  pano('frente', 14.2, 15.05, 1.4, 3.1, 3.96, 'liso', 0x3a2c2a);
  pano('frente', 14.32, 14.93, 1.55, 2.95, 3.94, 'liso', 0x7c5b50);
  // shop 2: barber shop
  ventana('frente', 15.9, 17.6, 0.65, 2.75, 4.0, {vidrio: 0x333a40, marco: 0x1c1c1e});
  ventana('frente', 17.6, 18.6, 0.62, 2.75, 4.0, {vidrio: 0x22262a, marco: 0x1c1c1e});
  caja(15.85, 18.65, 2.75, 3.3, 3.85, 4.05, 'liso', 0x17181c);
  aviso('frente', 15.95, 18.55, 2.8, 3.25, 3.83, 'BARBERÍA', {fondo: 0x17181c, tinta: 0xf0f0ee});
  for (const px of [15.68, 18.82]) {
    caja(px - 0.09, px + 0.09, 2.0, 2.9, 2.16, 2.32, 'liso', 0xf0f0f0);
    for (let i = 0; i < 4; i++) {
      pano('frente', px - 0.09, px + 0.09, 2.05 + i * 0.21, 2.14 + i * 0.21, 2.15, 'liso', i % 2 ? 0xb8303a : 0x2b3da0);
    }
  }
  // shop 3: cafe
  ventana('frente', 19.3, 20.2, 0.62, 3.2, 4.0, {vidrio: 0x262a2a, marco: 0x2c2520});
  ventana('frente', 20.2, 21.95, 0.65, 3.2, 4.0, {vidrio: 0x4a4a42, marco: 0x2c2520, nx: 2});
  aviso('frente', 20.35, 21.8, 2.55, 3.0, 3.92, 'CAFÉ', {fondo: 0x2a2522, tinta: 0xe9dcc0});

  // ---------- UPPER VOLUMES ----------
  caja(X0, X1, 3.5, YT, 2.3, ZB, 'ladrillo', BR);
  caja(5.9, 9.9, YB, YT, ZF, 2.4, 'ladrillo', BR);
  caja(9.9, X1, YB, YT, ZF, 2.4, 'ladrillo', BR);
  // soffits
  cuad([5.9, YB, ZF], [X1, YB, ZF], [X1, YB, 4.05], [5.9, YB, 4.05], 'liso', 0x8f6b5b);

  // triangular prow
  const P = [9.9, ZF], Q = [12.1, 0.15], R = [14.5, ZF];
  const LA = Math.sqrt(2.2 * 2.2 + 1.45 * 1.45), LB = Math.sqrt(2.4 * 2.4 + 1.45 * 1.45);
  obl(P, Q, 0, LA, YB, YP, 0, 'ladrillo', BR);
  obl(Q, R, 0, LB, YB, YP, 0, 'ladrillo', BR);
  for (const y of [YB, YP]) {
    cuad([P[0], y, P[1]], [Q[0], y, Q[1]], [R[0], y, R[1]], [12.2, y, ZF], 'liso', y === YB ? 0x8f6b5b : CAP);
  }

  // darker soldier course along the bottom edge
  pano('frente', 5.9, 9.9, YB, YB + 0.16, ZF - 0.02, 'ladrillo', BR3);
  pano('frente', 14.5, X1, YB, YB + 0.16, ZF - 0.02, 'ladrillo', BR3);
  obl(P, Q, 0, LA, YB, YB + 0.16, 0.02, 'ladrillo', BR3);
  obl(Q, R, 0, LB, YB, YB + 0.16, 0.02, 'ladrillo', BR3);

  // left wing with chamfered corner
  const C = [1.7, 8.0], D = [2.9, 6.4];
  caja(1.7, 5.2, YB, YT, 8.0, ZB, 'ladrillo', BR);
  caja(2.9, 5.2, YB, YT, 6.4, 8.1, 'ladrillo', BR);
  obl(C, D, 0, 2, YB, YP, 0, 'ladrillo', BR);
  for (const y of [YB, YT]) {
    cuad([1.7, y, 8.0], [2.9, y, 6.4], [5.2, y, 6.4], [5.2, y, 8.0], 'concreto', GRIS);
  }
  cuad([1.7, YB, 8.0], [5.2, YB, 8.0], [5.2, YB, 9.6], [1.7, YB, 9.6], 'liso', 0x8f6b5b);

  // ---------- FRONT WINDOWS ----------
  const izqCol = [CLARO, VID, VID, CLARO, CLARO, VID];
  const medCol = [AZUL, CLARO, CLARO, CLARO, VID, CLARO];
  for (let k = 0; k < PISOS; k++) {
    const y = S0 + H * k, yt = y + 1.55;
    // wide window over the garage
    ventana('frente', 6.0, 7.55, y, yt, ZF, {vidrio: izqCol[k], marco: MARCO});
    ventana('frente', 7.55, 9.4, y, yt, ZF, {vidrio: medCol[k], marco: MARCO});
    ventana('frente', 9.4, 9.78, y, yt, ZF, {vidrio: CLARO, marco: MARCO, grosor: 0.05});
    caja(5.95, 9.82, y - 0.09, y, ZF - 0.07, ZF + 0.05, 'ladrillo', CAP);
    // prow windows with low transom
    ventObl(P, Q, 0.4, 2.45, y - 0.35, yt, k === 2 ? VID : (k % 2 ? 0x7d898e : 0xa9b1b2), 0.45, [0.2, 0.62]);
    ventObl(Q, R, 0.2, 2.35, y - 0.35, yt, k % 2 ? 0xa9b1b2 : 0x7d898e, 0.45, [0.38, 0.8]);
    // right section
    if (k < PISOS - 1) {
      ventana('frente', 15.1, 18.1, y - 0.35, yt, ZF, {vidrio: k % 2 ? VID : 0x929ca0, marco: MARCO, nx: 3});
      ventana('frente', 18.9, 21.9, y - 0.35, yt, ZF, {vidrio: k % 2 ? 0x929ca0 : VID, marco: MARCO, nx: 3});
    } else {
      ventana('frente', 14.9, 22.0, y - 0.35, yt, ZF, {vidrio: 0x7d8f99, marco: MARCO, nx: 6});
    }
    // left wing
    ventana('frente', 3.05, 4.75, y - 0.1, yt - 0.05, 6.4, {vidrio: k % 2 ? VID : 0xa9b1b2, marco: MARCO, nx: 2});
    ventObl(C, D, 0.15, 1.9, y - 0.1, yt - 0.05, VID, 0, [0.5]);
    // left side
    for (let i = 0; i < 4; i++) {
      const z = 9.0 + i * 3.5;
      ventana('izq', z, z + 2.0, y, yt, 1.7, {vidrio: (i + k) % 3 ? VID : 0x929ca0, marco: MARCO, nx: 2});
    }
    // right side: mostly blank wall, small service windows
    ventana('der', 9.5, 10.6, y + 0.3, yt, X1, {vidrio: VID, marco: MARCO});
    ventana('der', 15.5, 16.6, y + 0.3, yt, X1, {vidrio: VID, marco: MARCO});
    // back
    for (let i = 0; i < 5; i++) {
      const x = 2.8 + i * 3.9;
      ventana('fondo', x, x + 2.5, y, yt, ZB, {vidrio: (i + k) % 3 ? VID : 0x929ca0, marco: MARCO, nx: 2});
    }
  }

  // oval emblem and address lettering on the fascia
  {
    const cx = 8.15, cy = 4.32, n = 24, z = ZF - 0.04;
    const anillo = (a, b, g) => {
      for (let i = 0; i < n; i++) {
        const t0 = i * 2 * Math.PI / n, t1 = (i + 1) * 2 * Math.PI / n;
        const p = (r, s, t) => [cx + r * Math.cos(t), cy + s * Math.sin(t), z];
        cuad(p(a, b, t0), p(a, b, t1), p(a - g, b - g, t1), p(a - g, b - g, t0), 'liso', 0x7d5b4b);
      }
    };
    anillo(1.0, 0.36, 0.05);
    anillo(0.86, 0.25, 0.025);
    // relief strokes standing in for the worn script
    for (let i = 0; i < 7; i++) {
      const x = cx - 0.5 + i * 0.15, h = i % 3 === 0 ? 0.13 : 0.07;
      cuad([x, cy - h, z], [x + 0.035, cy - h, z], [x + 0.085, cy + h, z], [x + 0.05, cy + h, z], 'liso', 0x7d5b4b);
    }
    aviso('frente', 6.95, 9.35, 3.6, 3.86, ZF - 0.03, 'CARRERA 15', {fondo: BR, tinta: 0x5f4438});
  }

  // ---------- LOW LEFT VOLUME, RAMP ENTRANCE AND GATE ----------
  caja(0.05, 5.2, 0, 0.05, 6.4, 27, 'concreto', 0x77736c);
  caja(0.05, 5.2, 0, 4.2, 9.5, 27, 'ladrillo', BR2);
  pano('frente', 0.05, 5.15, 0.05, 3.4, 9.47, 'liso', 0x3a2f2a);
  caja(0.05, 3.1, 1.7, 4.2, 8.05, 9.6, 'ladrillo', BR);
  cuad([0.05, 1.7, 8.05], [3.1, 1.7, 8.05], [3.1, 1.7, 9.6], [0.05, 1.7, 9.6], 'liso', 0x5e463b);
  caja(0.05, 0.3, 0, 1.75, 8.05, 9.6, 'ladrillo', BR);
  caja(0.05, 1.72, 4.2, 4.32, 8.0, 27, 'ladrillo', CAP);
  techo(0.05, 1.7, 8.05, 27, 4.33, 'concreto', GRIS);
  // brick lattice
  pano('frente', 1.0, 2.5, 2.3, 3.1, 8.03, 'liso', 0x3a2a24);
  rejilla(1.0, 2.5, 2.3, 3.1, 7, 5, (a0, a1, y0, y1, i, j) => {
    const s = j % 2 ? 0.05 : 0;
    pano('frente', a0 + s, a0 + s + 0.13, y0 + 0.01, y1 - 0.02, 8.01, 'ladrillo', BR);
  }, {margenX: 0, margenY: 0});
  // gate
  caja(0.05, 0.5, 0, 2.9, 6.4, 6.9, 'ladrillo', BR3);
  caja(0.03, 0.52, 2.9, 3.0, 6.38, 6.92, 'ladrillo', CAP);
  for (const y of [0.25, 1.2, 2.1]) caja(0.5, 5.17, y, y + 0.07, 6.52, 6.58, 'metal', REJA);
  for (let i = 0; i < 24; i++) {
    const x = 0.56 + i * 0.193;
    caja(x, x + 0.08, 0.05, 2.4, 6.47, 6.53, 'metal', REJA);
  }
  caja(5.03, 5.17, 0, 2.5, 6.45, 6.62, 'metal', 0x82785e);

  // ---------- REAR PODIUM ----------
  techo(X0, X1, ZB, 27, 3.62, 'concreto', GRIS);
  rejilla(6, 21.5, 1.0, 2.8, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0 + 0.6, a1 - 0.6, y0, y1, 27, {vidrio: VID, marco: MARCO, nx: 2});
  }, {margenX: 0, margenY: 0});

  // ---------- ROOF ----------
  techo(X0, X1, 1.9, ZB, YT + 0.02, 'concreto', 0x86827b);
  techo(1.7, 5.2, 8.0, ZB, YT + 0.02, 'concreto', 0x86827b);
  const muro = (a, b, c, d) => {
    caja(a, b, YT - 0.05, YP - 0.08, c, d, 'ladrillo', BR);
    caja(a, b, YP - 0.08, YP, c, d, 'liso', CAP);
  };
  muro(5.9, X1, ZF, ZF + 0.25);
  muro(5.9, 6.15, ZF, 2.55);
  muro(X0, 6.15, 2.3, 2.55);
  muro(X0, X0 + 0.25, 2.3, 6.65);
  muro(2.9, 5.4, 6.4, 6.65);
  muro(1.7, 1.95, 8.0, ZB);
  muro(X1 - 0.25, X1, ZF, ZB);
  muro(1.7, X1, ZB - 0.25, ZB);
  // lift and stair housing, tank
  caja(10, 15, YT, 23.3, 11, 16, 'ladrillo', BR);
  caja(9.9, 15.1, 23.3, 23.5, 10.9, 16.1, 'concreto', GRIS);
  ventana('frente', 11, 12.6, 22.0, 22.9, 11, {vidrio: VID, marco: MARCO, nx: 2});
  pano('der', 12.5, 13.4, YT, 23.0, 15.02, 'metal', 0x6d6a66);
  caja(17, 18.6, YT, 22.1, 14, 15.6, 'metal', 0x9a9a98);
}
