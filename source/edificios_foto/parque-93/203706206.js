export const medidas = { ancho: 23, fondo: 29.1, alto: 24.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const L = 0x9b6b50, L2 = 0x87593f, LB = 0xa27156, OSC = 0x5e3d2e;
  const VID = 0x6f7f84, VOSC = 0x2c3437, MARCO = 0x3a3733, VERDE = 0x3c4a3c, CON = 0x9a938a;
  const HOJA = 0x55703a, HOJA2 = 0x748a45;
  const H = 2.9, F = 1.7, T = 0.35, XD = 21.4, ZB = 29.0, TOP = 20.3;

  // box lying behind a facade plane p, with thickness t
  function piel(cara, a0, a1, y0, y1, p, t, col){
    if (a1 - a0 < 0.01 || y1 - y0 < 0.01) return;
    if (cara === 'frente') caja(a0, a1, y0, y1, p, p + t, 'ladrillo', col);
    else if (cara === 'fondo') caja(a0, a1, y0, y1, p - t, p, 'ladrillo', col);
    else if (cara === 'izq') caja(p, p + t, y0, y1, a0, a1, 'ladrillo', col);
    else caja(p - t, p, y0, y1, a0, a1, 'ladrillo', col);
  }
  // one storey of wall with truly recessed windows [a0, a1, y0, y1, nx, glass]
  function muro(cara, a0, a1, yb, yt, p, wins, col){
    const q = (cara === 'frente' || cara === 'izq') ? p + T : p - T;
    let c = a0;
    for (const w of wins){
      piel(cara, c, w[0], yb, yt, p, T, col);
      piel(cara, w[0], w[1], yb, yb + w[2], p, T, col);
      piel(cara, w[0], w[1], yb + w[3], yt, p, T, col);
      ventana(cara, w[0], w[1], yb + w[2], yb + w[3], q,
        {vidrio: w[5] || VID, marco: MARCO, nx: w[4] || 1, ny: 1});
      c = w[1];
    }
    piel(cara, c, a1, yb, yt, p, T, col);
  }
  function riel(cara, a0, a1, y, p, k){
    if (k === 3 || k === 4) baranda(cara, a0, a1, y, p, {alto: 0.32, color: 0xb5bdbd, vidrio: 0xb4c6cc});
    else baranda(cara, a0, a1, y, p, {alto: 0.35, color: VERDE, cada: 1.4});
  }

  // ---------- main mass ----------
  caja(T, XD - T, 0, TOP, F + T, ZB - T, 'ladrillo', L2);

  // ---------- front wall ----------
  muro('frente', 0, XD, 0, H, F, [
    [1.6, 3.1, 0.6, 2.5, 1, VOSC],
    [5.6, 6.4, 0.9, 2.3, 1, VOSC],
    [13.9, 18.9, 0.1, 2.75, 3, VOSC],
    [20.0, 21.1, 0.05, 2.5, 6, 0x1d1f1e]
  ], L);
  caja(13.9, 18.9, 0.62, 0.72, F + 0.22, F + T, 'metal', 0x9a9a94);
  for (let k = 1; k <= 6; k++){
    muro('frente', 0, XD, H * k, H * (k + 1), F, [
      [2.2, 3.6, 0.95, 2.45, 1],
      [5.6, 6.6, 1.0, 2.4, 1],
      [7.5, 9.9, 0.3, 2.5, 2],
      [13.5, 14.8, 0.25, 2.6, 1],
      [16.3, 18.2, 0.25, 2.6, 2]
    ], L);
  }

  // ---------- projecting shaft with the pairs of small windows ----------
  caja(10.4, 13.2, H, TOP, 0.7 + T, F, 'ladrillo', L2);
  for (let k = 1; k <= 6; k++){
    const y = H * k;
    muro('frente', 10.4, 13.2, y, y + H, 0.7, [
      [11.0, 11.8, 1.6, 2.4, 1],
      [12.0, 12.85, 1.6, 2.4, 1]
    ], L);
    if (k > 1){
      pano('frente', 12.4, 12.85, y + 0.12, y + 0.19, 0.69, 'liso', 0x2a201b);
      pano('frente', 12.4, 12.85, y + 0.88, y + 0.95, 0.69, 'liso', 0x2a201b);
    }
  }
  caja(10.4, 13.2, TOP, 21.2, 0.7, F, 'ladrillo', L);
  // stone plaque
  caja(11.2, 11.85, 3.5, 3.88, 0.66, 0.72, 'concreto', 0xb8aa98);

  // ---------- first floor continuous band, left part ----------
  caja(4.5, 10.4, H, H + 0.25, 0.7, F, 'ladrillo', L2);
  caja(4.5, 10.4, H + 0.25, H + 1.15, 0.7, 0.9, 'ladrillo', LB);
  caja(4.5, 4.7, H + 0.25, H + 1.15, 0.9, F, 'ladrillo', LB);
  riel('frente', 4.6, 10.4, H + 1.15, 0.8, 1);
  pano('frente', 4.5, 13.2, H, H + 0.2, 0.69, 'ladrillo', L2);

  // ---------- central bay balconies ----------
  for (let k = 2; k <= 6; k++){
    const y = H * k, f = 0.15;
    caja(7.0, 10.4, y, y + 0.25, f, F, 'ladrillo', L2);
    caja(7.0, 10.4, y + 0.25, y + 1.15, f, f + 0.2, 'ladrillo', LB);
    caja(7.0, 7.2, y + 0.25, y + 1.15, f + 0.2, F, 'ladrillo', LB);
    caja(10.2, 10.4, y + 0.25, y + 1.15, f + 0.2, F, 'ladrillo', LB);
    pano('frente', 7.0, 10.4, y, y + 0.2, f - 0.01, 'ladrillo', L2);
    riel('frente', 7.1, 10.3, y + 1.15, f + 0.1, k);
  }

  // ---------- large corner balconies wrapping to the right side ----------
  for (let k = 1; k <= 6; k++){
    const y = H * k, f = k === 1 ? 0.7 : 0.05;
    const ze = (k === 1 || k === 6) ? 28.4 : 10;
    caja(13.2, 23, y, y + 0.25, f, F, 'ladrillo', L2);
    caja(XD, 23, y, y + 0.25, F, ze, 'ladrillo', L2);
    caja(13.2, 23, y + 0.25, y + 1.15, f, f + 0.2, 'ladrillo', LB);
    caja(22.8, 23, y + 0.25, y + 1.15, f + 0.2, ze, 'ladrillo', LB);
    caja(XD, 22.8, y + 0.25, y + 1.15, ze - 0.2, ze, 'ladrillo', LB);
    if (k > 1) caja(13.2, 13.4, y + 0.25, y + 1.15, f + 0.2, F, 'ladrillo', LB);
    pano('frente', 13.2, 23, y, y + 0.2, f - 0.01, 'ladrillo', L2);
    riel('frente', 13.3, 22.9, y + 1.15, f + 0.1, k);
    riel('der', f + 0.1, k === 1 ? 10 : ze - 0.1, y + 1.15, 22.9, k);
    // rear balconies on the right side
    if (k >= 2 && k <= 5){
      caja(XD, 23, y, y + 0.25, 20, 26.5, 'ladrillo', L2);
      caja(22.8, 23, y + 0.25, y + 1.15, 20, 26.5, 'ladrillo', LB);
      caja(XD, 22.8, y + 0.25, y + 1.15, 20, 20.2, 'ladrillo', LB);
      caja(XD, 22.8, y + 0.25, y + 1.15, 26.3, 26.5, 'ladrillo', LB);
      riel('der', 20.1, 26.4, y + 1.15, 22.9, k);
    }
  }
  // planting on the balconies
  caja(16.2, 18.3, 2 * H + 0.25, 2 * H + 1.5, 0.25, 0.75, 'liso', HOJA);
  caja(22.2, 22.8, 2 * H + 0.25, 2 * H + 1.45, 1.2, 2.6, 'liso', HOJA);
  for (let i = 0; i < 9; i++){
    const z = 10.5 + i * 1.9;
    caja(22.25, 22.8, 6 * H + 0.25, 6 * H + 1.35 + 0.15 * (i % 3), z, z + 1.7, 'liso', i % 2 ? HOJA : HOJA2);
  }

  // ---------- ground floor on the right: brick garden wall / podium ----------
  caja(XD, 23, 0, H, 2.6, 28.4, 'ladrillo', L);

  // ---------- right side wall ----------
  piel('der', F + T, ZB - T, 0, H, XD, T, L);
  for (let k = 1; k <= 6; k++){
    muro('der', F + T, ZB - T, H * k, H * (k + 1), XD, [
      [2.7, 5.2, 0.25, 2.6, 2],
      [6.4, 8.4, 0.25, 2.6, 2],
      [11.4, 12.6, 1.1, 2.4, 1],
      [14.4, 15.5, 1.1, 2.4, 1],
      [17.4, 18.5, 1.1, 2.4, 1],
      [21.0, 23.0, 0.25, 2.6, 2],
      [24.2, 25.7, 0.25, 2.6, 1]
    ], L);
  }

  // ---------- left side wall ----------
  muro('izq', F + T, ZB - T, 0, H, 0, [
    [4.5, 5.7, 1.0, 2.4, 1, VOSC],
    [9.0, 10.2, 1.0, 2.4, 1, VOSC]
  ], L);
  for (let k = 1; k <= 6; k++){
    muro('izq', F + T, ZB - T, H * k, H * (k + 1), 0, [
      [3.6, 5.0, 0.95, 2.45, 1],
      [7.4, 8.5, 0.95, 2.45, 1],
      [11.0, 12.4, 0.95, 2.45, 1],
      [15.0, 16.1, 0.95, 2.45, 1],
      [18.8, 20.2, 0.95, 2.45, 1],
      [23.4, 24.8, 0.95, 2.45, 1]
    ], L);
  }

  // ---------- back wall ----------
  muro('fondo', 0, XD, 0, H, ZB, [
    [3.0, 4.6, 0.9, 2.4, 1, VOSC],
    [9.5, 11.9, 0.1, 2.5, 2, VOSC],
    [16.4, 18.0, 0.9, 2.4, 1, VOSC]
  ], L);
  for (let k = 1; k <= 6; k++){
    muro('fondo', 0, XD, H * k, H * (k + 1), ZB, [
      [1.8, 3.4, 0.9, 2.45, 1],
      [5.4, 6.5, 0.9, 2.45, 1],
      [8.8, 11.6, 0.5, 2.5, 2],
      [14.0, 15.1, 0.9, 2.45, 1],
      [17.4, 19.4, 0.9, 2.45, 2]
    ], L);
  }

  // ---------- roof ----------
  caja(0, XD, TOP, TOP + 0.2, F, ZB, 'concreto', CON);
  const P0 = TOP + 0.2, P1 = 21.2;
  caja(0, 10.4, P0, P1, F, F + 0.25, 'ladrillo', LB);
  caja(0, 0.25, P0, P1, F + 0.25, ZB, 'ladrillo', LB);
  caja(0.25, XD, P0, P1, ZB - 0.25, ZB, 'ladrillo', LB);
  // upper planted band at the right corner, stepped back from the balcony below
  caja(13.2, 22.2, TOP, P1, 0.9, F, 'ladrillo', LB);
  caja(XD, 22.2, TOP, P1, F, ZB - 0.6, 'ladrillo', LB);
  caja(XD - 0.25, XD, P0, P1, F, ZB - 0.25, 'ladrillo', LB);
  pano('frente', 13.2, 22.2, TOP, TOP + 0.2, 0.89, 'ladrillo', L2);
  for (let i = 0; i < 13; i++){
    const z = 2.0 + i * 2.0;
    caja(21.5, 22.1, P1 - 0.05, P1 + 0.3 + 0.12 * ((i * 2) % 3), z, z + 1.8, 'liso', i % 2 ? HOJA2 : HOJA);
  }
  for (let i = 0; i < 4; i++){
    const x = 13.6 + i * 1.95;
    caja(x, x + 1.7, P1 - 0.05, P1 + 0.25 + 0.12 * (i % 3), 1.05, 1.6, 'liso', i % 2 ? HOJA : HOJA2);
  }

  // set-back penthouse and lift housing
  caja(4, 17.5, P0, 23.2, 8, 23, 'ladrillo', L);
  caja(3.8, 17.7, 23.2, 23.4, 7.8, 23.2, 'concreto', CON);
  for (let i = 0; i < 4; i++){
    const x = 5 + i * 3.1;
    ventana('frente', x, x + 2.1, 20.9, 22.8, 8, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    ventana('fondo', x, x + 2.1, 20.9, 22.8, 23, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    ventana('der', 9 + i * 3.4, 11 + i * 3.4, 20.9, 22.8, 17.5, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    ventana('izq', 9 + i * 3.4, 10.4 + i * 3.4, 21.3, 22.7, 4, {vidrio: VID, marco: MARCO});
  }
  caja(8, 12.5, 23.4, 24.2, 13, 18, 'ladrillo', L2);
  caja(7.9, 12.6, 24.2, 24.3, 12.9, 18.1, 'concreto', CON);
}
