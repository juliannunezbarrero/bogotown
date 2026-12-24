export const medidas = { ancho: 72.7, fondo: 90.2, alto: 20.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb9775a, BR2 = 0xa9674c, LINT = 0xa05f45, COP = 0x96583f;
  const NEG = 0x2b2a2b, TUBO = 0x37353a, BAJ = 0x7b3a2a, GRIS = 0x8a857e;
  const VID = 0x8fa3ad, VID2 = 0x55626b, CORT = 0xb9c2c4;
  const H = 17.7, PAR = 18.35, FL = 2.6, B0 = 2.1;
  const X0 = 0.5, X1 = 72.2, FX0 = 9.5, FX1 = 62.2, ZS = 5.5, ZB = 14, ZE = 90;
  const IL = 14, IR = 58.7;
  const sg = { frente: -1, izq: -1, fondo: 1, der: 1 };

  // ---------- volumes ----------
  const vols = [
    [FX0, FX1, 0, ZB],
    [X0, FX0, ZS, ZB],
    [FX1, X1, ZS, ZB],
    [X0, IL, ZB, ZE],
    [IR, X1, ZB, ZE]
  ];
  for (const v of vols) {
    caja(v[0], v[1], 0, H, v[2], v[3], 'ladrillo', BR);
    techo(v[0], v[1], v[2], v[3], H + 0.03, 'concreto', GRIS);
  }

  // ---------- parapets with coping ----------
  const T = 0.3;
  function parapeto(x0, x1, z0, z1) {
    caja(x0, x1, H, PAR - 0.12, z0, z1, 'ladrillo', BR);
    caja(x0, x1, PAR - 0.12, PAR, z0, z1, 'ladrillo', COP);
  }
  parapeto(FX0, FX1, 0, T);
  parapeto(FX0, FX0 + T, T, ZS);
  parapeto(FX1 - T, FX1, T, ZS);
  parapeto(X0, FX0 + T, ZS, ZS + T);
  parapeto(FX1 - T, X1, ZS, ZS + T);
  parapeto(X0, X0 + T, ZS + T, ZE);
  parapeto(X1 - T, X1, ZS + T, ZE);
  parapeto(X0 + T, IL, ZE - T, ZE);
  parapeto(IR, X1 - T, ZE - T, ZE);
  parapeto(IL - T, IL, ZB, ZE - T);
  parapeto(IR, IR + T, ZB, ZE - T);
  parapeto(IL - T, IR + T, ZB - T, ZB);

  // ---------- windows ----------
  function vidrioDe(i, k) {
    const n = (i * 5 + k * 3 + 14) % 7;
    return n < 3 ? VID : (n < 5 ? CORT : VID2);
  }
  // detailed window; nf = narrow casement at the low (0) or high (1) end
  function rica(cara, a0, a1, y0, y1, p, tipo, nf, col) {
    const s = sg[cara], q = p + s * 0.08;
    ventana(cara, a0, a1, y0, y1, p, { vidrio: col, marco: NEG, grosor: 0.07, saliente: 0.06 });
    if (tipo === 's') return;
    pano(cara, a0 - 0.1, a1 + 0.1, y1, y1 + 0.2, p + s * 0.02, 'ladrillo', LINT);
    const w = a1 - a0;
    const m = nf ? a1 - w * 0.2 : a0 + w * 0.2;
    const yb = tipo === 'B' ? y0 + 0.4 : y0;
    pano(cara, m - 0.03, m + 0.03, yb, y1, q, 'metal', NEG);
    if (tipo === 'K') {
      const m2 = nf ? a0 + w * 0.17 : a1 - w * 0.17;
      pano(cara, m2 - 0.03, m2 + 0.03, y0, y1, q, 'metal', NEG);
    }
    if (tipo === 'B') {
      pano(cara, a0, a1, y0 + 0.37, y0 + 0.43, q, 'metal', NEG);
      for (let b = 1; b <= 4; b++) {
        const x = a0 + w * b / 5;
        pano(cara, x - 0.02, x + 0.02, y0, y0 + 0.4, q, 'metal', NEG);
      }
    }
  }
  // economical window for the side and courtyard facades
  function simple(cara, a0, a1, y0, y1, p, tipo, nf, col) {
    const s = sg[cara], g = 0.07;
    pano(cara, a0, a1, y0, y1, p + s * 0.03, 'metal', NEG);
    if (tipo === 's') {
      pano(cara, a0 + g, a1 - g, y0 + g, y1 - g, p + s * 0.06, 'vidrio', col);
      return;
    }
    const w = a1 - a0;
    const m = nf ? a1 - w * 0.22 : a0 + w * 0.22;
    pano(cara, a0 + g, m - 0.03, y0 + g, y1 - g, p + s * 0.06, 'vidrio', col);
    pano(cara, m + 0.03, a1 - g, y0 + g, y1 - g, p + s * 0.06, 'vidrio', col);
  }

  // half module, measured from its living-room end toward the stair tower
  const piezas = [
    ['M', 0.4, 3.0, 1.0, 2.3],
    ['s', 3.9, 4.75, 1.8, 2.3],
    ['B', 5.55, 8.15, 0.7, 2.3],
    ['K', 8.55, 11.1, 1.35, 2.3]
  ];
  function medio(cara, o, dir, p, fn, conM, detalle) {
    const s = sg[cara];
    for (let i = -1; i < 6; i++) {
      const yb = B0 + i * FL;
      for (let k = conM ? 0 : 1; k < 4; k++) {
        const w = piezas[k];
        const a = o + dir * w[1], b = o + dir * w[2];
        fn(cara, Math.min(a, b), Math.max(a, b), yb + w[3], yb + w[4], p, w[0],
          dir > 0 ? 0 : 1, vidrioDe(i, k + (dir > 0 ? 0 : 4)));
      }
      if (detalle && i >= 0) {
        const v1 = o + dir * 9.6, v2 = o + dir * 10.4;
        pano(cara, v1 - 0.14, v1 + 0.14, yb + 0.7, yb + 0.98, p + s * 0.03, 'metal', NEG);
        pano(cara, v2 - 0.14, v2 + 0.14, yb + 0.12, yb + 0.4, p + s * 0.03, 'metal', NEG);
      }
    }
  }

  // ---------- main facade ----------
  const torres = [[21.5, 26.1], [49.1, 53.7]];
  medio('frente', 10.0, 1, 0, rica, true, true);
  medio('frente', 37.6, -1, 0, rica, true, true);
  medio('frente', 37.6, 1, 0, rica, true, true);
  medio('frente', 65.2, -1, 0, rica, false, true);

  // reddish rainwater pipes
  for (const x of [9.75, 34.25, 40.95]) {
    caja(x - 0.07, x + 0.07, 0, H + 0.1, -0.14, 0, 'metal', BAJ);
  }

  // stair towers, tall slot windows and black flues
  for (const t of torres) {
    caja(t[0], t[1], 0, 19.75, -0.25, 5, 'ladrillo', BR);
    caja(t[0], t[1], 19.75, 19.9, -0.25, 5, 'ladrillo', COP);
    techo(t[0] + 0.3, t[1] - 0.3, 0.05, 4.7, 19.93, 'concreto', GRIS);
    const c = (t[0] + t[1]) / 2 + 0.45;
    for (let i = -1; i < 6; i++) {
      const y = B0 + i * FL;
      ventana('frente', c - 0.38, c + 0.38, y + 0.65, y + 2.25, -0.25, { vidrio: VID2, marco: NEG });
      pano('frente', c - 0.38, c + 0.38, y + 0.95, y + 1.0, -0.33, 'metal', NEG);
    }
    for (const x of [t[0] - 0.05, t[1] + 0.05]) {
      caja(x - 0.18, x + 0.18, 0, 20.2, -0.64, -0.24, 'metal', TUBO);
      caja(x - 0.23, x + 0.23, 20.2, 20.35, -0.69, -0.19, 'metal', NEG);
      for (let i = 0; i < 6; i++) {
        const y = B0 + i * FL + 0.35;
        caja(x - 0.24, x + 0.24, y, y + 0.12, -0.7, 0, 'metal', NEG);
      }
    }
  }

  // ---------- recessed end walls facing the street ----------
  for (let i = -1; i < 6; i++) {
    const y = B0 + i * FL;
    ventana('frente', 5.2, 5.95, y + 1.8, y + 2.3, ZS, { vidrio: VID2, marco: NEG });
    ventana('frente', 6.7, 7.6, y + 1.0, y + 2.3, ZS, { vidrio: VID, marco: NEG });
    ventana('frente', 8.35, 9.2, y + 1.0, y + 2.3, ZS, { vidrio: VID2, marco: NEG });
    ventana('frente', 63.0, 63.8, y + 1.0, y + 2.3, ZS, { vidrio: VID2, marco: NEG });
    ventana('frente', 65.3, 66.0, y + 1.6, y + 2.3, ZS, { vidrio: VID2, marco: NEG });
  }

  // ---------- long side facades ----------
  const torresLado = [[17.5, 22.1], [45.1, 49.7], [72.7, 77.3]];
  for (const cara of ['izq', 'der']) {
    const p = cara === 'izq' ? X0 : X1, s = sg[cara];
    medio(cara, 6.0, 1, p, simple, true, false);
    medio(cara, 33.6, -1, p, simple, true, false);
    medio(cara, 33.6, 1, p, simple, true, false);
    medio(cara, 61.2, -1, p, simple, true, false);
    medio(cara, 61.2, 1, p, simple, true, false);
    medio(cara, 88.8, -1, p, simple, true, false);
    for (const t of torresLado) {
      const xa = cara === 'izq' ? X0 : X1 - 5, xb = xa + 5;
      caja(xa, xb, H, 19.75, t[0], t[1], 'ladrillo', BR);
      caja(xa, xb, 19.75, 19.9, t[0], t[1], 'ladrillo', COP);
      techo(xa + 0.3, xb - 0.3, t[0] + 0.3, t[1] - 0.3, 19.93, 'concreto', GRIS);
      const c = (t[0] + t[1]) / 2;
      for (let i = -1; i < 6; i++) {
        const y = B0 + i * FL;
        simple(cara, c - 0.38, c + 0.38, y + 0.65, y + 2.25, p, 's', 0, VID2);
      }
      for (const z of [t[0] + 0.1, t[1] - 0.1]) {
        const q = p + s * 0.4;
        caja(Math.min(p, q), Math.max(p, q), 0, 20.2, z - 0.18, z + 0.18, 'metal', TUBO);
      }
    }
  }

  // ---------- courtyard facades ----------
  for (let i = -1; i < 6; i++) {
    const y = B0 + i * FL;
    for (let k = 0; k < 9; k++) {
      const z = 18 + k * 8.1;
      const w = k % 3 === 1 ? 0.6 : 1.35;
      const h0 = k % 3 === 1 ? 1.5 : 0.95;
      simple('der', z - w, z + w, y + h0, y + 2.3, IL, 's', 0, vidrioDe(i, k));
      simple('izq', z - w, z + w, y + h0, y + 2.3, IR, 's', 0, vidrioDe(i, k + 2));
    }
    for (let k = 0; k < 8; k++) {
      if (i < 1 && (k === 3 || k === 4)) continue; // lobby
      const x = 17.4 + k * 5.4;
      const w = k % 2 ? 0.8 : 1.35;
      simple('fondo', x - w, x + w, y + 0.95, y + 2.3, ZB, 's', 0, vidrioDe(i, k));
    }
    // back ends of both wings
    for (const o of [X0, IR]) {
      for (let k = 0; k < 3; k++) {
        const x = o + 2.6 + k * 4.2;
        const w = k === 1 ? 0.45 : 1.3;
        simple('fondo', x - w, x + w, y + (k === 1 ? 1.6 : 0.95), y + 2.3, ZE, 's', 0, vidrioDe(i, k));
      }
    }
  }

  // glazed entrance lobby on the courtyard side
  caja(32, 41, 0, 3.4, ZB, 18, 'ladrillo', BR2);
  caja(31.7, 41.3, 3.4, 3.65, ZB, 18.4, 'concreto', 0x9a958c);
  ventana('fondo', 32.4, 40.6, 0.1, 3.2, 18, { vidrio: VID, marco: NEG, nx: 6, ny: 2 });
  ventana('izq', 14.4, 17.6, 0.6, 3.2, 32, { vidrio: VID, marco: NEG, nx: 3 });
  ventana('der', 14.4, 17.6, 0.6, 3.2, 41, { vidrio: VID, marco: NEG, nx: 3 });

  // ---------- small rooftop volumes ----------
  for (const x of [15.5, 31, 43.5, 57]) {
    caja(x - 0.6, x + 0.6, H, H + 1.1, 8, 9.2, 'ladrillo', BR2);
    caja(x - 0.7, x + 0.7, H + 1.1, H + 1.22, 7.9, 9.3, 'concreto', GRIS);
  }
}
