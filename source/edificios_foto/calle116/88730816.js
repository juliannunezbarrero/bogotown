export const medidas = { ancho: 5.9, fondo: 15.1, alto: 6.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 5.9, D = 15.1, X = 2.6;
  const ZR = 0.14, ZL = 1.54;      // front planes: right volume / recessed left volume
  const H = 6.4, HP = 6.8;
  const BLANCO = 0xd9dadb, GRIS = 0xa9adb0, OSC = 0x34393e, AZUL = 0x173f86;
  const VID = 0x4d6070, ALU = 0xc9cdd0, LOSA = 0x85898b, ZOC = 0x5b5e60;

  // ---------- massing ----------
  caja(X, W, 0, H, ZR, D, 'liso', BLANCO);
  caja(0, X, 0, H, ZL, D, 'liso', BLANCO);

  // ---------- roof ----------
  techo(X, W, ZR, D, H + 0.01, 'concreto', LOSA);
  techo(0, X, ZL, D, H + 0.01, 'concreto', LOSA);
  const t = 0.16;
  caja(X, W, H, HP, ZR, ZR + t, 'liso', BLANCO);
  caja(0, X, H, HP, ZL, ZL + t, 'liso', BLANCO);
  caja(X, X + t, H, HP, ZR + t, ZL + t, 'liso', BLANCO);
  caja(0, t, H, HP, ZL + t, D - t, 'liso', BLANCO);
  caja(W - t, W, H, HP, ZR + t, D - t, 'liso', BLANCO);
  caja(0, W, H, HP, D - t, D, 'liso', BLANCO);
  // metal copings
  caja(X, W, HP, HP + 0.07, ZR - 0.05, ZR + t, 'metal', GRIS);
  caja(0, X, HP, HP + 0.07, ZL - 0.05, ZL + t, 'metal', GRIS);
  caja(X, X + t, HP, HP + 0.07, ZR + t, ZL + t, 'metal', GRIS);
  caja(0, t, HP, HP + 0.07, ZL + t, D, 'metal', GRIS);
  caja(W - t, W, HP, HP + 0.07, ZR + t, D, 'metal', GRIS);
  // skylight and vent
  caja(2.0, 3.9, H, H + 0.3, 6.2, 8.4, 'metal', GRIS);
  techo(2.1, 3.8, 6.3, 8.3, H + 0.31, 'vidrio', 0x708795);
  caja(4.4, 4.9, H, H + 0.45, 11, 11.5, 'metal', 0x92979a);

  // ---------- right volume, ground floor shopfront ----------
  caja(X, W, 0, 0.18, ZR - 0.05, ZR, 'concreto', ZOC);
  pano('frente', X + 0.12, W - 0.12, 0.18, 3.1, ZR - 0.015, 'liso', OSC);
  rejilla(X + 0.18, W - 0.18, 0.22, 2.4, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, ZR - 0.02, {vidrio: VID, marco: ALU, grosor: 0.05, saliente: 0.05});
  }, {margenX: 0.02, margenY: 0});
  rejilla(X + 0.18, W - 0.18, 2.44, 3.05, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, ZR - 0.02, {vidrio: VID, marco: ALU, grosor: 0.05, saliente: 0.05});
  }, {margenX: 0.02, margenY: 0});
  // door handle in the central bay
  caja(4.68, 4.72, 0.9, 1.5, ZR - 0.12, ZR, 'metal', 0xe0e2e3);

  // ---------- blue awning ----------
  const ax0 = X + 0.03, ax1 = W - 0.03, az = -1.05;
  const yb = 2.55, yv = 3.1, yt = 3.65;
  inclinado(ax0, ax1, yv, az, yt, ZR, 'liso', AZUL);
  caja(ax0, ax1, yb, yv, az, az + 0.05, 'liso', AZUL);
  for (const x of [ax0, ax1]) {
    cuad([x, yb, az], [x, yb, ZR], [x, yt, ZR], [x, yv, az], 'liso', 0x123470);
  }
  caja(ax0, ax1, yb, yb + 0.05, az - 0.015, az, 'liso', 0xe4e8ee);
  aviso('frente', ax0 + 0.1, 4.5, yb + 0.09, yv - 0.04, az - 0.02, 'Se Lavan Tapetes a Domicilio', {fondo: AZUL, tinta: 0xffffff});
  aviso('frente', 4.6, ax1 - 0.1, yb + 0.09, yv - 0.04, az - 0.02, 'Corona', {fondo: AZUL, tinta: 0xffffff});

  // ---------- right volume, upper floor ----------
  caja(X, W, 3.66, 3.8, ZR - 0.07, ZR, 'liso', GRIS);
  ventana('frente', 2.85, 4.0, 4.05, 5.9, ZR, {vidrio: VID, marco: 0xeceeef, nx: 2, ny: 2});
  ventana('frente', 4.2, 5.65, 4.05, 5.9, ZR, {vidrio: VID, marco: 0xeceeef, nx: 2, ny: 1});
  // white security bars
  for (const [a, b, n] of [[2.85, 4.0, 8], [4.2, 5.65, 10]]) {
    for (let i = 0; i <= n; i++) {
      const x = a + 0.02 + (b - a - 0.04) * i / n;
      caja(x - 0.012, x + 0.012, 4.0, 5.95, ZR - 0.12, ZR - 0.095, 'metal', 0xf0f1f1);
    }
    for (const y of [4.0, 4.95, 5.91]) {
      caja(a, b, y, y + 0.04, ZR - 0.13, ZR, 'metal', 0xf0f1f1);
    }
  }
  caja(X, W, 6.15, 6.27, ZR - 0.05, ZR, 'liso', GRIS);

  // ---------- recessed left volume ----------
  caja(0, X, 0, 0.18, ZL - 0.05, ZL, 'concreto', ZOC);
  pano('frente', 0.1, X - 0.05, 0.18, 2.95, ZL - 0.015, 'liso', OSC);
  ventana('frente', 0.15, 1.35, 0.22, 2.9, ZL - 0.02, {vidrio: VID, marco: OSC, nx: 2, ny: 2});
  ventana('frente', 1.42, 2.5, 0.18, 2.35, ZL - 0.02, {vidrio: 0x40515e, marco: ALU});
  ventana('frente', 1.42, 2.5, 2.4, 2.9, ZL - 0.02, {vidrio: VID, marco: OSC});
  caja(1.56, 1.6, 0.9, 1.5, ZL - 0.12, ZL, 'metal', 0xe0e2e3);
  // flat blue fascia
  caja(0.03, X, 3.0, 3.6, ZL - 0.14, ZL, 'liso', AZUL);
  caja(0, X, 3.66, 3.8, ZL - 0.07, ZL, 'liso', GRIS);
  // upper glazing
  ventana('frente', 0.2, 2.4, 4.05, 5.9, ZL, {vidrio: VID, marco: 0xeceeef, nx: 3, ny: 2});
  caja(0, X, 6.15, 6.27, ZL - 0.05, ZL, 'liso', GRIS);

  // ---------- return wall of the recess ----------
  ventana('izq', 0.35, 1.35, 0.3, 2.9, X, {vidrio: VID, marco: OSC, ny: 2});
  ventana('izq', 0.4, 1.3, 4.05, 5.9, X, {vidrio: VID, marco: 0xeceeef, ny: 2});

  // ---------- side party walls: plinth and floor joint ----------
  pano('der', ZR, D, 0, 0.4, W, 'concreto', ZOC);
  pano('izq', ZL, D, 0, 0.4, 0, 'concreto', ZOC);
  pano('der', ZR, D, 3.2, 3.3, W, 'liso', GRIS);
  pano('izq', ZL, D, 3.2, 3.3, 0, 'liso', GRIS);

  // ---------- back ----------
  // The rear plane is the lot limit, so details are kept almost flush.
  const B = {vidrio: VID, marco: ALU, saliente: 0.01};
  pano('fondo', 0, W, 0, 0.3, D, 'concreto', ZOC);
  pano('fondo', 0, W, 3.2, 3.3, D, 'liso', GRIS);
  pano('fondo', 0.5, 1.45, 0.05, 2.2, D, 'metal', 0x5d6468);
  ventana('fondo', 2.2, 3.6, 1.1, 2.4, D, {...B, nx: 2});
  ventana('fondo', 4.1, 5.4, 1.1, 2.4, D, {...B, nx: 2});
  rejilla(0.3, 5.6, 4.2, 5.7, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D, {...B, nx: 2});
  }, {margenX: 0.2, margenY: 0});
}
