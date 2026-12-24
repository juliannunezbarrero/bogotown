export const medidas = { ancho: 10, fondo: 15.6, alto: 37 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe2e2e4, MURO = 0xd3d4d7, MARCO = 0x2b2f35, VID = 0x8593a0;
  const NEGRO = 0x24262a, VOSC = 0x46525a;
  const G = 4.5, P = 3.3, N = 9, B = 0.6, REC = 0.35;
  const TOP = G + P * N; // underside of the last band

  // ---------- Volumes ----------
  caja(0.1, 9.9, 0, G, 0.6, 15.5, 'liso', MURO);
  caja(0.1, 9.9, G, TOP + B, REC, 15.5, 'liso', MURO);
  for (let i = 0; i <= N; i++) {
    const y = G + P * i;
    caja(0, 10, y, y + B, 0, 15.6, 'liso', BLANCO);
  }

  // ---------- Main facade: two alternating patterns ----------
  const pares = {
    piers: [[0, 0.12], [3.55, 4.45], [5.75, 6.6], [9.88, 10]],
    vent: [[0.12, 1.0, 1], [1.0, 3.55, 2], [4.45, 5.75, 1], [6.6, 9.4, 2], [9.4, 9.88, 1]],
    abre: [[1.05, 2.22], [8.05, 9.35]]
  };
  const impares = {
    piers: [[0, 0.12], [0.85, 1.75], [8.8, 10]],
    vent: [[0.12, 0.85, 1], [1.75, 8.8, 5]],
    abre: [[3.2, 4.53], [6.02, 7.35]]
  };
  for (let i = 0; i < N; i++) {
    const t = i % 2 === 0 ? pares : impares;
    const y0 = G + P * i + B, y1 = G + P * (i + 1), ym = y0 + 0.9;
    for (const [a, b] of t.piers) caja(a, b, y0, y1, 0, REC, 'liso', BLANCO);
    for (const [a, b, n] of t.vent) {
      ventana('frente', a, b, y0, ym, REC, { vidrio: VID, marco: MARCO, nx: n, ny: 1 });
      ventana('frente', a, b, ym, y1, REC, { vidrio: VID, marco: MARCO, nx: n, ny: 1 });
    }
    // Awning sashes, slightly open
    for (const [a, b] of t.abre) {
      const yt = ym - 0.05, yb = ym - 0.5, zt = REC - 0.05, zb = REC - 0.25;
      cuad([a, yt, zt], [b, yt, zt], [b, yb, zb], [a, yb, zb], 'vidrio', VID);
      cuad([a, yb + 0.07, zb + 0.02], [b, yb + 0.07, zb + 0.02], [b, yb, zb - 0.01], [a, yb, zb - 0.01], 'metal', MARCO);
      for (const s of [a, b - 0.06]) {
        cuad([s, yt, zt - 0.01], [s + 0.06, yt, zt - 0.01], [s + 0.06, yb, zb - 0.01], [s, yb, zb - 0.01], 'metal', MARCO);
      }
    }
  }

  // ---------- Ground floor ----------
  const ZG = 0.6;
  caja(9.2, 10, 0, G, 0, ZG, 'liso', BLANCO);
  caja(0.1, 9.2, 0, 0.1, 0.5, ZG, 'metal', MARCO);
  const gl = { vidrio: VOSC, marco: MARCO, grosor: 0.05 };
  ventana('frente', 0.1, 2.1, 0.1, 3.3, ZG, { ...gl, nx: 2, ny: 1 });
  ventana('frente', 7.6, 9.2, 0.1, 3.3, ZG, { ...gl, nx: 1, ny: 1 });
  ventana('frente', 0.1, 9.2, 3.3, G, ZG, { ...gl, nx: 7, ny: 1 });
  // Entrance
  ventana('frente', 2.1, 3.5, 0.1, 3.3, ZG, { ...gl, vidrio: 0x353e45 });
  ventana('frente', 3.5, 6.2, 0.1, 3.0, ZG, { ...gl, vidrio: 0x2c343b, nx: 2, ny: 1 });
  ventana('frente', 6.2, 7.6, 0.1, 3.3, ZG, { ...gl, vidrio: 0x353e45 });
  caja(2.1, 7.6, 3.0, 3.32, 0.42, ZG, 'metal', NEGRO);
  for (const x of [2.06, 7.56]) caja(x, x + 0.08, 0, 3.3, 0.45, ZG, 'metal', MARCO);
  for (const x of [4.72, 4.92]) caja(x, x + 0.04, 0.9, 2.1, 0.48, ZG, 'metal', 0xb8bcc0);
  // Frosted strips on the glass
  for (const [a, b] of [[0.18, 2.04], [2.18, 3.45], [6.25, 7.52], [7.68, 9.14]]) {
    pano('frente', a, b, 1.2, 1.5, 0.535, 'liso', 0xaeb7bb);
    pano('frente', a, b, 1.06, 1.13, 0.535, 'liso', 0xaeb7bb);
    pano('frente', a, b, 1.57, 1.61, 0.535, 'liso', 0xaeb7bb);
  }
  aviso('frente', 0.3, 1.05, 2.75, 2.93, 0.53, 'KRA-12 A', { fondo: 0x46525a, tinta: 0xe8e8e8 });
  // Soffit spotlights
  for (const x of [2.5, 5.2, 8.6]) caja(x, x + 0.26, G - 0.05, G, 0.12, 0.32, 'metal', NEGRO);

  // ---------- "wework" sign in solid letters ----------
  const LY = 3.4, XH = 0.86, ZF = 0.1, ZB = 0.34;
  caja(1.05, 8.2, 3.3, 3.42, 0.24, ZG, 'metal', NEGRO);
  const TIN = 0x2a2c30, CANTO = 0x17191c;
  const poli = (q) => {
    cuad(...q.map(([x, y]) => [x, y, ZF]), 'liso', TIN);
    for (let k = 0; k < 4; k++) {
      const a = q[k], b = q[(k + 1) % 4];
      cuad([a[0], a[1], ZF], [b[0], b[1], ZF], [b[0], b[1], ZB], [a[0], a[1], ZB], 'liso', CANTO);
    }
  };
  const trazo = (xa, ya, xb, yb, w) =>
    poli([[xa, LY + ya], [xa + w, LY + ya], [xb + w, LY + yb], [xb, LY + yb]]);
  const barra = (a, b, y0, y1) =>
    poli([[a, LY + y0], [b, LY + y0], [b, LY + y1], [a, LY + y1]]);
  const anillo = (cx, rx, ix, t0, t1, n) => {
    const cy = LY + XH / 2, ry = XH / 2, iy = ry - 0.1;
    for (let k = 0; k < n; k++) {
      const a = t0 + (t1 - t0) * k / n, b = t0 + (t1 - t0) * (k + 1) / n;
      poli([
        [cx + rx * Math.cos(a), cy + ry * Math.sin(a)],
        [cx + rx * Math.cos(b), cy + ry * Math.sin(b)],
        [cx + ix * Math.cos(b), cy + iy * Math.sin(b)],
        [cx + ix * Math.cos(a), cy + iy * Math.sin(a)]
      ]);
    }
  };
  const letraW = (x, w) => {
    trazo(x + 0.25 * w, 0, x + 0.05 * w, XH, 0.2 * w);
    trazo(x + 0.33 * w, 0, x + 0.47 * w, XH, 0.1 * w);
    trazo(x + 0.62 * w, 0, x + 0.42 * w, XH, 0.2 * w);
    trazo(x + 0.70 * w, 0, x + 0.85 * w, XH, 0.1 * w);
    barra(x, x + 0.31 * w, XH - 0.09, XH);
    barra(x + 0.37 * w, x + 0.68 * w, XH - 0.09, XH);
    barra(x + 0.76 * w, x + w, XH - 0.09, XH);
  };
  letraW(1.0, 1.4);
  anillo(2.88, 0.54, 0.28, 0, 5.5, 14);
  barra(2.55, 3.38, 0.38, 0.48);
  letraW(3.4, 1.5);
  anillo(5.5, 0.62, 0.33, 0, Math.PI * 2, 16);
  // r
  barra(6.32, 6.58, 0, XH);
  barra(6.2, 6.76, 0, 0.09);
  barra(6.2, 6.4, XH - 0.09, XH);
  trazo(6.52, 0.5, 6.72, XH, 0.2);
  barra(6.72, 7.0, 0.58, XH);
  // k
  barra(7.14, 7.4, 0, 1.1);
  barra(7.03, 7.52, 0, 0.09);
  barra(7.03, 7.2, 1.01, 1.1);
  trazo(7.36, 0.34, 7.82, XH, 0.13);
  trazo(7.82, 0, 7.5, 0.55, 0.28);
  barra(7.66, 8.12, XH - 0.09, XH);
  barra(7.7, 8.2, 0, 0.09);

  // ---------- Side and rear facades (inferred) ----------
  for (let i = 0; i < N; i++) {
    const y0 = G + P * i + B, y1 = G + P * (i + 1), d = i % 2 === 0 ? 0 : 1.2;
    const o = { vidrio: VID, marco: MARCO, ny: 1 };
    for (const cara of ['izq', 'der']) {
      const p = cara === 'izq' ? 0.1 : 9.9;
      ventana(cara, 2.4 + d, 5.1 + d, y0, y1, p, { ...o, nx: 2 });
      ventana(cara, 9.2 + d, 11.9 + d, y0, y1, p, { ...o, nx: 2 });
    }
    const tr = i % 2 === 0
      ? [[0.5, 3.5, 2], [4.4, 5.7, 1], [6.6, 9.5, 2]]
      : [[0.5, 1.7, 1], [2.6, 7.9, 4]];
    for (const [a, b, n] of tr) {
      ventana('fondo', a, b, y0, y0 + 0.9, 15.5, { ...o, nx: n });
      ventana('fondo', a, b, y0 + 0.9, y1, 15.5, { ...o, nx: n });
    }
  }
  pano('fondo', 1.2, 2.3, 0, 2.3, 15.52, 'metal', 0x555a60);
  ventana('fondo', 3.6, 8.8, 1.2, 3.4, 15.5, { vidrio: VID, marco: MARCO, nx: 4, ny: 1 });

  // ---------- Roof ----------
  const R = TOP + B;
  techo(0.2, 9.8, 0.2, 15.4, R + 0.02, 'concreto', 0xa3a4a4);
  caja(0, 10, R, R + 0.3, 0, 0.2, 'liso', BLANCO);
  caja(0, 10, R, R + 0.3, 15.4, 15.6, 'liso', BLANCO);
  caja(0, 0.2, R, R + 0.3, 0.2, 15.4, 'liso', BLANCO);
  caja(9.8, 10, R, R + 0.3, 0.2, 15.4, 'liso', BLANCO);
  const bo = { alto: 0.75, color: 0x7d858c, vidrio: 0xa9b8c2 };
  baranda('frente', 0.1, 9.9, R + 0.3, 0.1, bo);
  baranda('fondo', 0.1, 9.9, R + 0.3, 15.5, bo);
  baranda('izq', 0.1, 15.5, R + 0.3, 0.1, bo);
  baranda('der', 0.1, 15.5, R + 0.3, 9.9, bo);
  // Lift and stair housing, set back from the street
  caja(3.2, 6.8, R, 36.9, 8.5, 12.5, 'liso', MURO);
  caja(3.1, 6.9, 36.85, 37, 8.4, 12.6, 'concreto', 0xb5b6b7);
  pano('frente', 4.5, 5.4, R + 0.02, R + 2, 8.48, 'metal', 0x5a6066);
  caja(7.6, 8.9, R, R + 0.9, 9.5, 10.8, 'metal', 0x9a9fa3);
}
