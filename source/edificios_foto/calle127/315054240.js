export const medidas = { ancho: 76.3, fondo: 15.2, alto: 16.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb98a64, BR2 = 0xa87a56, PAN = 0x5b4e3d, MAR = 0x2f2b28, VID = 0xa3b2ba;
  const LAM = 0xa9aaa4, OSC = 0x2a2724, COP = 0x6b4a38, TEC = 0x84827d;
  const YR = 16.1, YP = 16.8, YT = 16.88;
  const X0 = 0.15, X1 = 76.15, FX0 = 5, FX1 = 71.3, ZN = 7, ZM = 12, ZB = 15.05;

  // ---- volumes ----
  const vols = [
    [FX0, FX1, 0, ZN],
    [X0, X1, ZN, ZM],
    [1.15, 20, ZM, ZB],
    [30, 46, ZM, ZB],
    [56, 75.15, ZM, ZB]
  ];
  for (const v of vols) {
    caja(v[0], v[1], 0, YR, v[2], v[3], 'ladrillo', BR);
    techo(v[0], v[1], v[2], v[3], YR + 0.02, 'concreto', TEC);
  }

  // box attached to a wall, projecting d outwards
  function bloque(cara, a0, a1, y0, y1, p, d, mat, col) {
    if (cara === 'frente') caja(a0, a1, y0, y1, p - d, p + 0.02, mat, col);
    else if (cara === 'fondo') caja(a0, a1, y0, y1, p - 0.02, p + d, mat, col);
    else if (cara === 'izq') caja(p - d, p + 0.02, y0, y1, a0, a1, mat, col);
    else caja(p - 0.02, p + d, y0, y1, a0, a1, mat, col);
  }
  function fuera(cara, p, d) {
    return (cara === 'frente' || cara === 'izq') ? p - d : p + d;
  }

  // ---- parapets with dark coping ----
  const T = 0.22;
  function parX(x0, x1, z, dir) {
    const za = dir > 0 ? z : z - T, zb = dir > 0 ? z + T : z;
    caja(x0, x1, YR, YP, za, zb, 'ladrillo', BR);
    caja(x0 - 0.03, x1 + 0.03, YP, YT, za - 0.04, zb + 0.04, 'concreto', COP);
  }
  function parZ(z0, z1, x, dir) {
    const xa = dir > 0 ? x : x - T, xb = dir > 0 ? x + T : x;
    caja(xa, xb, YR, YP, z0, z1, 'ladrillo', BR);
    caja(xa - 0.04, xb + 0.04, YP, YT, z0, z1, 'concreto', COP);
  }
  parX(FX0, FX1, 0, 1);
  parZ(T, ZN, FX0, 1);
  parZ(T, ZN, FX1, -1);
  parX(X0, FX0 + T, ZN, 1);
  parX(FX1 - T, X1, ZN, 1);
  parZ(ZN + T, ZM, X0, 1);
  parZ(ZN + T, ZM, X1, -1);
  parX(X0, 1.15 + T, ZM, -1);
  parX(75.15 - T, X1, ZM, -1);
  parX(20 - T, 30 + T, ZM, -1);
  parX(46 - T, 56 + T, ZM, -1);
  for (const r of [[1.15, 20], [30, 46], [56, 75.15]]) {
    parZ(ZM, ZB - T, r[0], 1);
    parZ(ZM, ZB - T, r[1], -1);
    parX(r[0], r[1], ZB, -1);
  }

  // ---- storeys: 6 floors grouped in three pairs ----
  const H = 2.5, sill = f => 1.2 + H * f + 0.8, AV = 1.4;

  function vent(cara, a0, a1, f, p, nx) {
    ventana(cara, a0, a1, sill(f), sill(f) + AV, p,
      { vidrio: VID, marco: MAR, grosor: 0.07, saliente: 0.06, nx: nx, ny: 1 });
  }
  function rejas(cara, a0, a1, p) {
    const y0 = sill(0) - 0.05, y1 = sill(0) + AV + 0.05;
    bloque(cara, a0, a1, y0 + 0.12, y0 + 0.16, p, 0.11, 'metal', 0xd2d2cc);
    bloque(cara, a0, a1, y1 - 0.2, y1 - 0.16, p, 0.11, 'metal', 0xd2d2cc);
    const n = Math.max(4, Math.round((a1 - a0) / 0.17));
    for (let i = 0; i <= n; i++) {
      const c = a0 + 0.02 + (a1 - a0 - 0.04) * i / n;
      pano(cara, c - 0.013, c + 0.013, y0, y1, fuera(cara, p, 0.112), 'metal', 0xd2d2cc);
    }
  }
  function lamas(cara, a0, a1, f, p, n) {
    const y0 = sill(f) + 0.1, y1 = sill(f) + AV - 0.05;
    bloque(cara, a0, a1, y0, y1, p, 0.02, 'liso', OSC);
    const paso = (a1 - a0) / n;
    for (let i = 0; i < n; i++) {
      const c = a0 + paso * (i + 0.5);
      // slanted concrete fin: angled face, plus a thin solid edge except on the unseen back
      if (cara !== 'fondo')
        bloque(cara, c + paso * 0.18, c + paso * 0.36, y0 - 0.04, y1 + 0.04, p, 0.2, 'concreto', LAM);
      const q0 = fuera(cara, p, 0.02), q1 = fuera(cara, p, cara === 'fondo' ? 0.13 : 0.2);
      const a = c - paso * 0.4, b = c + paso * 0.2;
      if (cara === 'frente' || cara === 'fondo')
        cuad([a, y0, q0], [b, y0, q1], [b, y1, q1], [a, y1, q0], 'concreto', LAM);
      else
        cuad([q0, y0, a], [q1, y0, b], [q1, y1, b], [q0, y1, a], 'concreto', LAM);
    }
  }

  // wide window above; brown panel + half window below on one side, louvres on the other
  function modulo(cara, x, w, der, p, extremo) {
    const m = w * 0.52;
    const h0 = der ? x + w - m : x, h1 = der ? x + w : x + m;
    const l0 = der ? x + 0.05 : x + w - w * 0.38 - 0.05, l1 = l0 + w * 0.38;
    const atras = cara === 'fondo';
    const nAncha = atras ? 4 : (extremo ? 6 : 8);
    const nMedia = atras ? 2 : (extremo ? 3 : 4);
    for (let k = 0; k < 3; k++) {
      const fb = 2 * k, fa = fb + 1;
      vent(cara, x, x + w, fa, p, nAncha);
      bloque(cara, h0, h1, sill(fb) + AV, sill(fa), p, 0.025, 'liso', PAN);
      vent(cara, h0, h1, fb, p, nMedia);
      if (extremo && k !== 1) {
        vent(cara, l0, l1, fb, p, 2);
        if (k === 0) rejas(cara, l0, l1, p);
      } else {
        lamas(cara, l0, l1, fb, p, 8);
      }
    }
    if (cara === 'frente') {
      rejas(cara, h0, h1, p);
      // low basement ventilation slot and brown vent box
      bloque(cara, h0 + 0.1, h1 - 0.1, 0.75, 1.02, p, 0.02, 'liso', OSC);
      const c = (l0 + l1) / 2;
      bloque(cara, c - 0.55, c + 0.55, 0.62, 1.3, p, 0.3, 'metal', 0x5a4034);
      for (let i = 0; i < 4; i++)
        pano(cara, c - 0.45, c + 0.45, 0.74 + i * 0.13, 0.8 + i * 0.13, p - 0.31, 'liso', OSC);
    }
  }

  // ---- main facade ----
  const P = 14.7, W = 5.2, X = FX0 + 0.8;
  for (let i = 0; i < 4; i++) {
    const a = X + i * P;
    modulo('frente', a, W, false, 0, false);
    const b = a + W + 2.1;
    modulo('frente', b, W, true, 0, false);
    // small windows between flats, on the lower floor of each pair
    const s = b + W + 0.55;
    for (let k = 0; k < 3; k++) vent('frente', s, s + 1.1, 2 * k, 0, 2);
    rejas('frente', s, s + 1.1, 0);
    // downpipe and construction joint
    const t = a + W + 0.7;
    caja(t - 0.05, t + 0.05, 0, 14.2, -0.1, 0.02, 'metal', 0x8d7461);
    pano('frente', t + 0.75, t + 0.79, 0, YP, -0.012, 'liso', 0x75543f);
    // small roof-edge step at the joint
    caja(t + 0.55, t + 0.95, YP - 0.4, YT, -0.06, 0.22, 'ladrillo', BR2);
  }
  modulo('frente', X + 4 * P + 0.95, 4.35, true, 0, true);
  // reddish pipe by the left corner
  caja(FX0 + 0.35, FX0 + 0.43, 0, YP - 0.3, -0.08, 0.02, 'metal', 0xb0705a);
  // roof drain spouts
  for (let i = 0; i < 17; i++) {
    const c = FX0 + 2 + i * 3.9;
    caja(c - 0.07, c + 0.07, 16.32, 16.46, -0.2, 0.02, 'metal', 0x3a302a);
  }

  // ---- stepped ends ----
  for (let k = 0; k < 3; k++) {
    const f = 2 * k;
    // side walls of the front volume
    vent('izq', 3.4, 5.6, f, FX0, 3);
    vent('der', 3.4, 5.6, f, FX1, 3);
    // narrow windows on the set-back wings
    vent('frente', 2.1, 3.0, f, ZN, 2);
    vent('frente', 72.1, 73.0, f, ZN, 2);
    // end walls
    vent('izq', 8.9, 11.5, f + 1, X0, 4);
    vent('der', 8.9, 11.5, f + 1, X1, 4);
  }
  rejas('izq', 3.4, 5.6, FX0);
  rejas('der', 3.4, 5.6, FX1);
  rejas('frente', 2.1, 3.0, ZN);
  rejas('frente', 72.1, 73.0, ZN);
  // louvres on the end walls (kept shallow to stay inside the lot)
  for (let k = 0; k < 3; k++) {
    const y0 = sill(2 * k) + 0.1, y1 = y0 + 1.25;
    for (const c of ['izq', 'der']) {
      const p = c === 'izq' ? X0 : X1;
      bloque(c, 9.1, 11.3, y0, y1, p, 0.02, 'liso', OSC);
      for (let i = 0; i < 8; i++) {
        const z = 9.12 + i * 0.275;
        bloque(c, z, z + 0.15, y0 - 0.04, y1 + 0.04, p, 0.12, 'concreto', LAM);
      }
    }
  }
  for (let f = 0; f < 6; f++) {
    vent('izq', 13, 14.1, f, 1.15, 2);
    vent('der', 13, 14.1, f, 75.15, 2);
  }

  // ---- back facade (simplified: not seen from the street) ----
  modulo('fondo', 2.4, W, false, ZB, false);
  modulo('fondo', 13.2, W, true, ZB, false);
  modulo('fondo', 31.4, W, false, ZB, false);
  modulo('fondo', 39.4, W, true, ZB, false);
  modulo('fondo', 57.4, W, false, ZB, false);
  modulo('fondo', 68.6, W, true, ZB, false);
  for (let k = 0; k < 3; k++) {
    vent('fondo', 9.8, 10.9, 2 * k, ZB, 1);
    vent('fondo', 65.0, 66.1, 2 * k, ZB, 1);
  }
  // recessed stair bays with entrances
  for (const c of [25, 51]) {
    for (let f = 1; f < 6; f++) {
      vent('fondo', c - 1.1, c + 1.1, f, ZM, 2);
      vent('fondo', c - 4, c - 2.6, f, ZM, 1);
      vent('fondo', c + 2.6, c + 4, f, ZM, 1);
    }
    ventana('fondo', c - 1.2, c + 1.2, 0.35, 2.9, ZM, { vidrio: VID, marco: MAR, nx: 2, ny: 1 });
    caja(c - 1.9, c + 1.9, 0, 0.32, ZM - 0.02, ZM + 1.5, 'concreto', 0x9a958c);
    caja(c - 1.9, c + 1.9, 3.05, 3.25, ZM - 0.02, ZM + 1.5, 'concreto', 0x8d887f);
  }

  // ---- roof: low stair / tank housings, set back from the street ----
  for (const c of [25, 51]) {
    caja(c - 1.8, c + 1.8, YR, YT, 8.4, 11.4, 'ladrillo', BR2);
    techo(c - 1.8, c + 1.8, 8.4, 11.4, YT + 0.01, 'concreto', 0x77746e);
  }
}
