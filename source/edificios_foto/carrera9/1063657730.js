export const medidas = { ancho: 16.6, fondo: 9.7, alto: 8.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe6e6e8, NEGRO = 0x1d1d20, MARCO = 0x2a2523, VID = 0x343b42;
  const TEJA = 0x8e3c2c, LAD = 0x96503b, GRIS = 0x34383d, ALF = 0x7b5145;
  const X0 = 0.3, X1 = 11.0, ZF = 9.4, H = 6.35, R = 0.2;

  // ---------- main volume (core) ----------
  caja(X0 + R, X1, 0, H, R, ZF, 'liso', BLANCO);

  // outer wall skin, leaving real recesses at the openings
  function piel(cara, a0, a1, y0, y1, huecos){
    const b = (s0, s1, h0, h1) => {
      if (s1 - s0 < 0.01 || h1 - h0 < 0.01) return;
      if (cara === 'frente') caja(s0, s1, h0, h1, 0, R, 'liso', BLANCO);
      else caja(X0, X0 + R, h0, h1, s0, s1, 'liso', BLANCO);
    };
    let c = a0;
    for (const [h0, h1, v0, v1] of huecos){
      b(c, h0, y0, y1);
      b(h0, h1, y0, v0);
      b(h0, h1, v1, y1);
      c = h1;
    }
    b(c, a1, y0, y1);
  }

  const bajos = [[0.85, 2.8, 1.5, 2.85], [3.2, 4.1, 1.5, 2.85], [4.55, 5.5, 0.4, 2.9], [5.6, 6.8, 1.6, 2.85], [7.35, 10.3, 0.05, 2.9]];
  const altos = [[0.75, 3.85, 4.2, 5.65], [4.6, 6.7, 4.2, 5.65], [7.5, 10.2, 4.2, 5.65]];
  piel('frente', X0, X1, 0, 3.5, bajos);
  piel('frente', X0, X1, 3.5, H, altos);

  const ladoBajo = [[0.95, 3.6, 1.3, 2.6], [4.9, 7.5, 1.3, 2.6]];
  const ladoAlto = [[3.35, 4.4, 4.2, 5.65], [4.8, 5.95, 4.2, 5.65], [6.25, 8.6, 4.2, 5.65]];
  piel('izq', R, ZF, 0, 3.5, ladoBajo);
  piel('izq', R, ZF, 3.5, H, ladoAlto);

  // ---------- upper front windows ----------
  altos.forEach(([a, b, y0, y1], i) => {
    ventana('frente', a, b, y0, y1, R, {vidrio: VID, marco: MARCO, grosor: 0.08, saliente: 0.06, nx: i === 0 ? 5 : 4, ny: 1});
    // dark sliding-frame posts near the ends
    caja(b - 0.36, b - 0.26, y0, y1, R - 0.08, R, 'metal', MARCO);
    if (i < 2) caja(a + 0.26, a + 0.35, y0, y1, R - 0.08, R, 'metal', MARCO);
    // thin horizontal security bars
    for (let k = 1; k < 8; k++){
      const y = y0 + (y1 - y0) * k / 8;
      pano('frente', a + 0.08, b - 0.08, y - 0.007, y + 0.007, R - 0.065, 'metal', 0x858789);
    }
    caja(a - 0.04, b + 0.04, y0 - 0.06, y0, -0.05, R, 'liso', ALF);
  });

  // ---------- diamond grilles ----------
  function rombos(a0, a1, y0, y1, z){
    const w = a1 - a0, h = y1 - y0, m = 1.35, paso = 0.27, t = 0.011;
    for (let c = -h / m + paso / 2; c < w; c += paso){
      const s0 = Math.max(0, c), s1 = Math.min(w, c + h / m);
      if (s1 - s0 < 0.04) continue;
      const v0 = (s0 - c) * m, v1 = (s1 - c) * m;
      cuad([a0 + s0 - t, y0 + v0, z], [a0 + s0 + t, y0 + v0, z], [a0 + s1 + t, y0 + v1, z], [a0 + s1 - t, y0 + v1, z], 'metal', 0x57504b);
      cuad([a1 - s0 - t, y0 + v0, z], [a1 - s0 + t, y0 + v0, z], [a1 - s1 + t, y0 + v1, z], [a1 - s1 - t, y0 + v1, z], 'metal', 0x57504b);
    }
  }
  [bajos[0], bajos[1], bajos[3]].forEach(([a, b, y0, y1], i) => {
    ventana('frente', a, b, y0, y1, R, {vidrio: 0x23282a, marco: NEGRO, grosor: 0.06, saliente: 0.06, nx: i === 0 ? 2 : 1, ny: 1});
    rombos(a + 0.05, b - 0.05, y0 + 0.05, y1 - 0.05, R - 0.07);
    caja(a - 0.05, b + 0.05, y0 - 0.07, y0, -0.05, R, 'ladrillo', 0x87503f);
  });

  // ---------- entrance door and tiled steps ----------
  caja(4.55, 5.5, 0.4, 2.9, R - 0.06, R, 'metal', NEGRO);
  caja(4.66, 5.39, 0.55, 1.45, R - 0.09, R - 0.06, 'metal', 0x28282b);
  caja(4.66, 5.39, 1.6, 2.75, R - 0.09, R - 0.06, 'metal', 0x28282b);
  caja(5.32, 5.37, 1.35, 1.6, R - 0.14, R - 0.09, 'metal', 0x9a9a9a);
  caja(4.3, 6.4, 0, 0.4, -0.75, 0, 'liso', TEJA);
  caja(4.3, 6.85, 0, 0.2, -1.1, 0, 'liso', 0x9a4534);
  for (let i = 1; i < 7; i++){
    pano('frente', 4.3 + i * 0.3 - 0.008, 4.3 + i * 0.3 + 0.008, 0.2, 0.4, -0.755, 'liso', 0x5e2c23);
  }
  caja(4.27, 4.38, 1.72, 1.9, -0.04, 0, 'metal', 0x37393c);
  aviso('frente', 4.68, 5.35, 3.0, 3.14, -0.012, 'AV 9 120', {fondo: BLANCO, tinta: 0x222222});

  // ---------- garage ----------
  caja(7.35, 10.3, 0.05, 2.9, R - 0.06, R, 'metal', NEGRO);
  for (const [a, b] of [[7.43, 8.78], [8.87, 10.22]]){
    caja(a, b, 0.12, 1.85, R - 0.09, R - 0.06, 'metal', 0x252528);
    caja(a, b, 1.92, 2.82, R - 0.09, R - 0.06, 'metal', 0x252528);
    for (let k = 1; k < 4; k++){
      const x = a + (b - a) * k / 4;
      pano('frente', x - 0.012, x + 0.012, 0.12, 2.82, R - 0.095, 'metal', 0x111113);
    }
  }
  caja(8.68, 8.96, 1.15, 1.35, R - 0.13, R - 0.06, 'metal', 0x4b4b4e);
  caja(7.3, 10.35, 0, 0.05, -0.15, R, 'concreto', 0x8c8b84);

  // ---------- red tile plinth ----------
  for (const [a, b] of [[X0, 4.3], [6.4, 7.12]]){
    caja(a, b, 0, 0.32, -0.05, 0, 'liso', TEJA);
    for (let x = a + 0.3; x < b - 0.05; x += 0.3)
      pano('frente', x - 0.008, x + 0.008, 0, 0.32, -0.055, 'liso', 0x5e2c23);
  }

  // ---------- left side windows ----------
  ladoAlto.forEach(([a, b, y0, y1], i) => {
    ventana('izq', a, b, y0, y1, X0 + R, {vidrio: VID, marco: MARCO, grosor: 0.08, saliente: 0.06, nx: i === 2 ? 4 : 2, ny: 1});
    for (let k = 1; k < 7; k++){
      const y = y0 + (y1 - y0) * k / 7;
      pano('izq', a + 0.08, b - 0.08, y - 0.007, y + 0.007, X0 + R - 0.065, 'metal', 0x77797b);
    }
    caja(X0 - 0.05, X0 + R, y0 - 0.06, y0, a - 0.04, b + 0.04, 'liso', ALF);
  });
  ladoBajo.forEach(([a, b, y0, y1]) => {
    ventana('izq', a, b, y0, y1, X0 + R, {vidrio: 0x23282a, marco: NEGRO, grosor: 0.06, saliente: 0.06, nx: 3, ny: 1});
    for (let z = a + 0.15; z < b - 0.05; z += 0.15)
      caja(X0 + 0.02, X0 + 0.04, y0, y1, z - 0.01, z + 0.01, 'metal', NEGRO);
    for (const y of [y0 + 0.1, y1 - 0.1])
      caja(X0 + 0.01, X0 + 0.04, y - 0.015, y + 0.015, a, b, 'metal', NEGRO);
    caja(X0 - 0.05, X0 + R, y0 - 0.06, y0, a - 0.04, b + 0.04, 'liso', ALF);
  });

  // ---------- back (inferred) ----------
  for (const [a, b] of [[1.2, 3.2], [4.6, 5.8], [7.4, 9.6]]){
    ventana('fondo', a, b, 4.2, 5.6, ZF, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
    caja(a - 0.05, b + 0.05, 4.13, 4.2, ZF, ZF + 0.08, 'liso', ALF);
  }
  ventana('fondo', 1.2, 3.2, 1.4, 2.7, ZF, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  ventana('fondo', 7.4, 9.6, 1.4, 2.7, ZF, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  caja(4.7, 5.7, 0, 2.4, ZF, ZF + 0.05, 'metal', NEGRO);

  // ---------- eaves, gutter and low hipped roof ----------
  const E0 = 0.0, E1 = 11.35, EZ0 = -0.5, EZ1 = 9.7;
  caja(E0 + 0.06, E1 - 0.06, 6.27, 6.37, EZ0 + 0.08, EZ1 - 0.02, 'liso', 0xd6d7da);
  caja(E0, E1, 6.37, 6.53, EZ0, EZ1, 'metal', GRIS);
  caja(E0, E1, 6.31, 6.45, EZ0 - 0.06, EZ0 + 0.08, 'metal', 0x292d32);
  const yR = 7.1, yE = 6.54, zM = 4.6, r0 = 3.6, r1 = 7.8, CT = 0x4a4c4f;
  cuad([E0, yE, EZ0], [E1, yE, EZ0], [r1, yR, zM], [r0, yR, zM], 'concreto', CT);
  cuad([E1, yE, EZ1], [E0, yE, EZ1], [r0, yR, zM], [r1, yR, zM], 'concreto', CT);
  cuad([E0, yE, EZ1], [E0, yE, EZ0], [r0, yR, zM], [r0, yR, zM - 0.01], 'concreto', CT);
  cuad([E1, yE, EZ0], [E1, yE, EZ1], [r1, yR, zM], [r1, yR, zM - 0.01], 'concreto', CT);

  // black water tanks on plinths
  function tanque(cx, cz){
    caja(cx - 0.5, cx + 0.5, 6.4, 7.05, cz - 0.5, cz + 0.5, 'concreto', 0x9a9a96);
    const n = 12, y0 = 7.05, y1 = 7.85, y2 = 8.02, r = 0.5, q = 0.2;
    for (let i = 0; i < n; i++){
      const a = i * 2 * Math.PI / n, b = (i + 1) * 2 * Math.PI / n;
      const p = (t, rr, y) => [cx + Math.cos(t) * rr, y, cz + Math.sin(t) * rr];
      cuad(p(a, r, y0), p(b, r, y0), p(b, r * 0.94, y1), p(a, r * 0.94, y1), 'liso', 0x1c1d20);
      cuad(p(a, r * 0.94, y1), p(b, r * 0.94, y1), p(b, q, y2), p(a, q, y2), 'liso', 0x28292c);
    }
    caja(cx - 0.2, cx + 0.2, 7.95, 8.07, cz - 0.2, cz + 0.2, 'liso', 0x1c1d20);
  }
  tanque(1.9, 6.6);
  tanque(1.9, 3.0);
  // small roof hatch and antenna
  caja(3.0, 3.5, 6.5, 6.95, 0.7, 1.2, 'metal', 0x4b5054);
  caja(7.6, 7.64, 6.5, 7.75, 1.4, 1.44, 'metal', 0x2c2c2e);
  caja(7.35, 7.89, 7.2, 7.23, 1.4, 1.44, 'metal', 0x2c2c2e);

  // ---------- downpipes ----------
  for (const x of [0.42, 7.12]){
    caja(x - 0.045, x + 0.045, 0.05, 6.05, -0.1, 0, 'liso', 0xd4d5d9);
    caja(x - 0.045, x + 0.045, 5.98, 6.32, -0.4, 0, 'liso', 0xd4d5d9);
    for (const y of [1.2, 3.3, 5.2]) caja(x - 0.07, x + 0.07, y, y + 0.04, -0.11, 0, 'metal', 0xb9babd);
  }
  for (const z of [4.6, 9.15]){
    caja(X0 - 0.1, X0, 0, 6.3, z - 0.045, z + 0.045, 'liso', 0xd4d5d9);
  }

  // ---------- street signs, corner camera ----------
  aviso('frente', 0.5, 1.15, 3.3, 3.64, -0.02, 'AV CARRERA 9 CALLE 120', {fondo: 0x24513f, tinta: 0xf0f0ea});
  aviso('izq', 0.25, 0.95, 3.35, 3.67, X0 - 0.02, 'CALLE 120 AV CARRERA 9', {fondo: 0x24513f, tinta: 0xf0f0ea});
  caja(0.12, X0, 5.5, 5.8, 0.15, 0.4, 'metal', 0x34373a);
  caja(0.1, X0, 5.32, 5.48, 0.12, 0.42, 'liso', 0xeeeeee);
  caja(X0 - 0.03, X0, 5.3, 6.3, 0.26, 0.29, 'liso', 0x222222);

  // ---------- low brick annex on the right ----------
  const ZB = 0.7, TB = 4.45, W = 16.6;
  caja(X1, W, 0, TB, ZB, ZF, 'ladrillo', LAD);
  caja(X1, W, TB, TB + 0.08, ZB - 0.03, ZB + 0.22, 'ladrillo', 0x7d4231);
  techo(X1, W, ZB + 0.22, ZF, TB + 0.02, 'concreto', 0x8a8984);
  caja(X1, W, 0, 0.12, ZB - 0.08, ZB, 'concreto', 0x77756e);

  // green metal door with painted face
  const zp = ZB - 0.05;
  caja(13.75, 15.95, 0.3, 3.0, zp, ZB, 'metal', 0x3a4a36);
  caja(13.7, 13.77, 0.3, 3.06, zp - 0.03, ZB, 'metal', 0x283226);
  caja(15.93, 16.0, 0.3, 3.06, zp - 0.03, ZB, 'metal', 0x283226);
  caja(13.7, 16.0, 3.0, 3.07, zp - 0.03, ZB, 'metal', 0x283226);
  function elipse(cx, cy, rx, ry, z, col){
    const n = 12;
    for (let i = 0; i < n; i += 2){
      const p = k => [cx + Math.cos(k * 2 * Math.PI / n) * rx, cy + Math.sin(k * 2 * Math.PI / n) * ry, z];
      cuad([cx, cy, z], p(i), p(i + 1), p(i + 2), 'liso', col);
    }
  }
  elipse(14.85, 1.8, 0.72, 1.05, zp - 0.008, 0x1c1a1c);
  elipse(14.85, 1.82, 0.65, 0.97, zp - 0.014, 0xa98d86);
  elipse(14.85, 2.4, 0.45, 0.3, zp - 0.02, 0x8b5f62);
  for (const s of [-1, 1]){
    elipse(14.85 + s * 0.27, 1.98, 0.2, 0.13, zp - 0.026, 0x1c1a1c);
    elipse(14.85 + s * 0.27, 1.98, 0.13, 0.08, zp - 0.032, 0xe4ded6);
  }
  elipse(14.85, 1.65, 0.13, 0.18, zp - 0.026, 0x7a4543);
  elipse(14.85, 1.22, 0.34, 0.17, zp - 0.026, 0x1c1a1c);
  pano('frente', 14.62, 15.08, 1.18, 1.27, zp - 0.032, 'liso', 0xe8dfca);

  // graffiti: thick outlined slanted letters
  function letra(x, y, w, h, inc, trazos){
    const capa = (g, z, col) => {
      for (const [u0, v0, u1, v1] of trazos){
        const a = x + u0 * w - g, b = x + u1 * w + g, c = y + v0 * h - g, d = y + v1 * h + g;
        const k = v => inc * (v - y);
        cuad([a + k(c), c, z], [b + k(c), c, z], [b + k(d), d, z], [a + k(d), d, z], 'liso', col);
      }
    };
    capa(0.085, ZB - 0.012, 0x18171a);
    capa(0, ZB - 0.02, 0xb4b2b5);
  }
  const E = [[0, 0, 0.35, 1], [0.35, 0, 1, 0.24], [0.35, 0.4, 0.85, 0.62], [0.35, 0.78, 1, 1]];
  const K = [[0, 0, 0.35, 1], [0.35, 0.36, 0.65, 0.64], [0.62, 0, 1, 0.42], [0.62, 0.58, 1, 1]];
  const S = [[0, 0, 1, 0.24], [0.65, 0.24, 1, 0.5], [0, 0.4, 1, 0.62], [0, 0.6, 0.35, 0.8], [0, 0.77, 1, 1]];
  const O = [[0, 0, 0.33, 1], [0.67, 0, 1, 1], [0.33, 0, 0.67, 0.25], [0.33, 0.75, 0.67, 1]];
  const I = [[0.15, 0, 0.75, 1]];
  const B = [[0, 0, 0.35, 1], [0.35, 0, 1, 0.22], [0.35, 0.42, 0.9, 0.6], [0.35, 0.8, 1, 1], [0.7, 0.2, 1, 0.45], [0.7, 0.58, 0.95, 0.82]];
  // upper row
  letra(11.3, 2.95, 0.5, 1.15, 0.1, E);
  letra(11.98, 2.85, 0.32, 1.25, 0.1, I);
  letra(12.45, 2.9, 0.52, 1.2, 0.08, K);
  letra(13.12, 2.95, 0.48, 1.05, 0.08, S);
  elipse(14.35, 3.65, 0.42, 0.55, ZB - 0.012, 0x2a272c);
  elipse(14.35, 3.65, 0.33, 0.46, ZB - 0.02, 0x8f8488);
  // lower row
  letra(11.95, 1.0, 0.42, 1.35, 0.05, B);
  letra(12.52, 0.95, 0.36, 1.3, 0.05, E);
  letra(13.02, 1.05, 0.42, 1.2, 0.05, O);
  // black and white character beside the house
  elipse(11.42, 1.55, 0.36, 0.8, ZB - 0.012, 0x18171a);
  elipse(11.42, 1.45, 0.27, 0.55, ZB - 0.02, 0xc9c7c8);
  elipse(11.32, 1.6, 0.1, 0.12, ZB - 0.028, 0x18171a);
  elipse(11.54, 1.6, 0.09, 0.12, ZB - 0.028, 0x18171a);
  pano('frente', 11.27, 11.58, 1.12, 1.24, ZB - 0.028, 'liso', 0x18171a);
  // small tag on the far right
  letra(16.15, 1.6, 0.25, 0.7, 0, S);
}
