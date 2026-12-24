export const medidas = { ancho: 63.7, fondo: 24.9, alto: 40 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PIEDRA = 0xb9b4a8, PIEDRA2 = 0xc1bcb0, OSC = 0xaaa599, JUNTA = 0xa19c91;
  const CORN = 0x9b978b, CORN2 = 0x858278, ZOC = 0xb3aea2, TECHO = 0x8f8d86;
  const VID = 0x9fb4b6, MARCO = 0x7f9a9a, AGUJA = 0x7b8480, ORO = 0xd9a32e;

  // --- helpers valid for the four faces ---
  const sg = c => (c === 'frente' || c === 'izq') ? -1 : 1;
  const enX = c => c === 'frente' || c === 'fondo';
  const P = (c, a, y, p, d) => enX(c) ? [a, y, p + sg(c) * d] : [p + sg(c) * d, y, a];
  function bloque(c, a0, a1, y0, y1, p, d, mat, col){
    const q0 = Math.min(p, p + sg(c) * d), q1 = Math.max(p, p + sg(c) * d);
    if (enX(c)) caja(a0, a1, y0, y1, q0, q1, mat, col);
    else caja(q0, q1, y0, y1, a0, a1, mat, col);
  }
  function abanico(c, a, y, r, p, d, ang, n, mat, col){
    const pt = k => P(c, a + r * Math.cos(ang * k / n), y + r * Math.sin(ang * k / n), p, d);
    for (let k = 0; k < n; k += 2) cuad(P(c, a, y, p, d), pt(k), pt(k + 1), pt(k + 2), mat, col);
  }
  function anillo(c, a, y, r0, r1, p, d, ang, n, mat, col){
    const pt = (r, k) => P(c, a + r * Math.cos(ang * k / n), y + r * Math.sin(ang * k / n), p, d);
    for (let k = 0; k < n; k++) cuad(pt(r0, k), pt(r1, k), pt(r1, k + 1), pt(r0, k + 1), mat, col);
  }
  // tall arched window with rosette
  function ventanal(c, a, w, y0, y1, p, tramos){
    const r = w / 2, ys = y1 - r, q = p + sg(c) * 0.03;
    ventana(c, a - r, a + r, y0, ys, q, {vidrio: VID, marco: MARCO, grosor: 0.09, saliente: 0.07, nx: w > 1.6 ? 4 : 3, ny: 1});
    for (let i = 1; i <= tramos; i++){
      const y = y0 + (ys - y0) * i / tramos;
      bloque(c, a - r, a + r, y - 0.13, y + 0.05, p, 0.13, 'metal', MARCO);
      if (i < tramos) bloque(c, a - r, a + r, y - 0.5, y - 0.43, p, 0.12, 'metal', MARCO);
    }
    abanico(c, a, ys, r, p, 0.05, Math.PI, 12, 'vidrio', VID);
    anillo(c, a, ys, r - 0.1, r, p, 0.09, Math.PI, 12, 'metal', MARCO);
    anillo(c, a, ys, r, r + 0.22, p, 0.06, Math.PI, 12, 'concreto', PIEDRA2);
    const yr = ys + r * 0.12;
    anillo(c, a, yr, r * 0.55, r * 0.68, p, 0.15, Math.PI * 2, 12, 'metal', MARCO);
    abanico(c, a, yr, r * 0.24, p, 0.15, Math.PI * 2, 8, 'metal', MARCO);
    for (let k = 0; k < 8; k++){
      const t = k * Math.PI / 4, cs = Math.cos(t), sn = Math.sin(t), h = 0.025;
      const r0 = r * 0.2, r1 = r * 0.6;
      cuad(P(c, a + r0 * cs - h * sn, yr + r0 * sn + h * cs, p, 0.14), P(c, a + r1 * cs - h * sn, yr + r1 * sn + h * cs, p, 0.14),
           P(c, a + r1 * cs + h * sn, yr + r1 * sn - h * cs, p, 0.14), P(c, a + r0 * cs + h * sn, yr + r0 * sn - h * cs, p, 0.14), 'metal', MARCO);
    }
    bloque(c, a - r - 0.22, a - r, y0 - 0.1, ys, p, 0.06, 'concreto', PIEDRA2);
    bloque(c, a + r, a + r + 0.22, y0 - 0.1, ys, p, 0.06, 'concreto', PIEDRA2);
    bloque(c, a - r - 0.25, a + r + 0.25, y0 - 0.25, y0, p, 0.16, 'concreto', PIEDRA2);
  }
  // fluted panel with medallions at top and bottom
  function estrias(c, a, p){
    const w = 1.3, y0 = 3.6, y1 = 14.7;
    pano(c, a - w / 2, a + w / 2, y0, y1, p + sg(c) * 0.025, 'concreto', 0x97938a);
    for (let i = 0; i < 6; i++){
      const m = a - w / 2 + (i + 0.5) * w / 6;
      bloque(c, m - 0.065, m + 0.065, y0, y1, p, 0.11, 'concreto', PIEDRA);
    }
    for (const y of [2.95, 15.4]){
      bloque(c, a - w / 2, a + w / 2, y - 0.6, y + 0.6, p, 0.05, 'concreto', OSC);
      anillo(c, a, y, 0.38, 0.52, p, 0.1, Math.PI * 2, 12, 'concreto', PIEDRA2);
      abanico(c, a, y, 0.38, p, 0.08, Math.PI * 2, 12, 'concreto', PIEDRA);
    }
  }
  // stone coursing with slight tone changes
  function sillares(c, a0, a1, y0, y1, p){
    const ny = Math.max(1, Math.round((y1 - y0) / 1.12)), nx = Math.max(1, Math.round((a1 - a0) / 1.7));
    const dy = (y1 - y0) / ny, dx = (a1 - a0) / nx, q = p + sg(c) * 0.014, q2 = p + sg(c) * 0.007;
    for (let j = 1; j < ny; j++) pano(c, a0, a1, y0 + j * dy - 0.015, y0 + j * dy + 0.015, q, 'concreto', JUNTA);
    for (let i = 1; i < nx; i++) pano(c, a0 + i * dx - 0.012, a0 + i * dx + 0.012, y0, y1, q, 'concreto', JUNTA);
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++){
      const k = (i * 7 + j * 11 + i * j * 3) % 6;
      if (k === 0 || k === 4) pano(c, a0 + i * dx, a0 + (i + 1) * dx, y0 + j * dy, y0 + (j + 1) * dy, q2, 'concreto', k ? 0xbfbaae : 0xb1aca0);
    }
  }
  function cornisa(x0, x1, z0, z1, y){
    const e = [[0.18, 0, 0.35, PIEDRA2], [0.38, 0.35, 0.7, CORN], [0.6, 0.7, 1.1, CORN2]];
    for (const [o, a, b, col] of e) caja(x0 - o, x1 + o, y + a, y + b, z0 - o, z1 + o, 'concreto', col);
  }
  function volumen(x0, x1, z0, z1, h, corn){
    caja(x0, x1, 0, h, z0, z1, 'concreto', PIEDRA);
    caja(x0 - 0.35, x1 + 0.35, 0, 1.75, z0 - 0.35, z1 + 0.35, 'concreto', ZOC);
    caja(x0 - 0.2, x1 + 0.2, 1.75, 2.0, z0 - 0.2, z1 + 0.2, 'concreto', PIEDRA2);
    if (corn){
      cornisa(x0, x1, z0, z1, h);
      techo(x0, x1, z0, z1, h + 1.12, 'concreto', TECHO);
    }
  }

  // --- main masses ---
  volumen(0.7, 61.2, 2, 22.9, 16.4, true);
  volumen(61.2, 63.1, 5, 19.9, 15.2, true);
  const grupos = [[2.9, 17.5, 10.2, 5.35], [42.3, 59, 50.65, 5.85]];
  for (const [x0, x1, cx, df] of grupos){
    volumen(x0, x1, 1, 23.9, 16.6, true);
    volumen(cx - 4.5, cx + 4.5, 0.5, 24.05, 16.6, false);
    volumen(cx - 3.6, cx + 3.6, 0, 24.2, 19.1, true);
    // dentils under the cornice
    for (let x = x0 + 0.2; x < x1 - 0.3; x += 0.55){
      if (x > cx - 4.8 && x < cx + 4.5) continue;
      bloque('frente', x, x + 0.25, 16.25, 16.6, 1, 0.16, 'concreto', CORN);
      bloque('fondo', x, x + 0.25, 16.25, 16.6, 23.9, 0.16, 'concreto', CORN);
    }
    for (const [c, pg, pb] of [['frente', 1, 0], ['fondo', 23.9, 24.2]]){
      sillares(c, cx - 3.6, cx + 3.6, 2, 19.1, pb);
      sillares(c, x0, cx - 4.5, 2, 16.2, pg);
      sillares(c, cx + 4.5, x1, 2, 16.2, pg);
      // slim corner strips of the central bay
      bloque(c, cx - 3.6, cx - 2.1, 2, 18.7, pb, 0.1, 'concreto', PIEDRA2);
      bloque(c, cx + 2.1, cx + 3.6, 2, 18.7, pb, 0.1, 'concreto', PIEDRA2);
      ventanal(c, cx, 2.1, 2.7, 17.9, pb, 5);
      estrias(c, cx - df, pg);
      estrias(c, cx + df, pg);
    }
  }

  // --- long walls between the two pavilions, and wall ends ---
  for (const [c, p] of [['frente', 2], ['fondo', 22.9]]){
    sillares(c, 17.5, 42.3, 2, 16.4, p);
    sillares(c, 0.7, 2.9, 2, 16.4, p);
    sillares(c, 59, 61.2, 2, 16.4, p);
    for (const x of [23.1, 29.9, 36.7]) ventanal(c, x, 1.25, 2.4, 15.1, p, 5);
  }

  // --- left side ---
  sillares('izq', 2, 22.9, 2, 16.4, 0.7);
  ventanal('izq', 12.45, 2.1, 2.7, 15.4, 0.7, 5);
  estrias('izq', 7, 0.7);
  estrias('izq', 17.9, 0.7);

  // --- right side: entrance end ---
  sillares('der', 5, 19.9, 2, 15.2, 63.1);
  sillares('der', 2, 5, 2, 16.4, 61.2);
  sillares('der', 19.9, 22.9, 2, 16.4, 61.2);
  ventanal('der', 12.45, 2.1, 5.2, 14.6, 63.1, 4);
  ventanal('der', 8, 1.25, 2.4, 14.2, 63.1, 5);
  ventanal('der', 16.9, 1.25, 2.4, 14.2, 63.1, 5);
  bloque('der', 10.8, 11.25, 0, 4.2, 63.1, 0.5, 'concreto', PIEDRA2);
  bloque('der', 13.65, 14.1, 0, 4.2, 63.1, 0.5, 'concreto', PIEDRA2);
  bloque('der', 10.7, 14.2, 4.2, 4.7, 63.1, 0.55, 'concreto', CORN);
  ventana('der', 11.25, 13.65, 0.05, 4.15, 63.47, {vidrio: 0x7f9698, marco: MARCO, grosor: 0.1, saliente: 0.06, nx: 2, ny: 3});

  // --- tower over the right pavilion ---
  const tx = 50.65, tz = 8;
  const cub = (h, y0, y1, col, mat) => caja(tx - h, tx + h, y0, y1, tz - h, tz + h, mat || 'concreto', col);
  cub(3.3, 20.1, 20.9, PIEDRA2);
  cub(2.7, 20.9, 27.0, PIEDRA);
  cub(2.85, 27.0, 27.25, CORN);
  cub(2.05, 27.25, 29.1, PIEDRA);
  cub(2.2, 29.1, 29.35, CORN);
  for (const [c, a, p] of [['frente', tx, tz - 2.7], ['fondo', tx, tz + 2.7], ['izq', tz, tx - 2.7], ['der', tz, tx + 2.7]]){
    const pf = p + sg(c) * 0.3;
    bloque(c, a - 1.45, a + 1.45, 20.9, 27.9, p - sg(c) * 0.7, 1.0, 'concreto', PIEDRA2);
    bloque(c, a - 1.55, a + 1.55, 27.9, 28.1, p - sg(c) * 0.7, 1.1, 'concreto', CORN);
    for (let y = 22; y < 27; y += 1){
      pano(c, a - 2.7, a - 1.45, y - 0.015, y + 0.015, p + sg(c) * 0.014, 'concreto', JUNTA);
      pano(c, a + 1.45, a + 2.7, y - 0.015, y + 0.015, p + sg(c) * 0.014, 'concreto', JUNTA);
    }
    ventanal(c, a, 1.25, 21.7, 27.3, pf, 3);
  }
  // four-sided tapering solids
  function tronco(h0, y0, h1, y1, mat, col){
    const q = (h, y) => [[tx - h, y, tz - h], [tx + h, y, tz - h], [tx + h, y, tz + h], [tx - h, y, tz + h]];
    const a = q(h0, y0), b = q(h1, y1);
    for (let i = 0; i < 4; i++){
      const j = (i + 1) % 4;
      cuad(a[i], a[j], b[j], b[i], mat, col);
    }
    cuad(b[0], b[1], b[2], b[3], mat, col);
  }
  tronco(2.1, 29.35, 0.8, 30.2, 'concreto', CORN2);
  cub(0.85, 29.9, 30.35, CORN);
  tronco(0.72, 30.35, 0.52, 35.5, 'concreto', AGUJA);
  for (let i = 1; i < 5; i++){
    const y = 30.35 + i * 1.03, h = 0.72 - 0.2 * i / 5 + 0.015;
    cub(h, y - 0.03, y + 0.03, 0x68716d);
  }
  cub(0.62, 35.5, 35.75, AGUJA);

  // --- gilded statue with trumpet ---
  cub(0.2, 35.75, 35.9, ORO, 'metal');
  cub(0.32, 35.9, 36.25, ORO, 'metal');
  tronco(0.36, 36.25, 0.22, 37.7, 'metal', ORO);
  tronco(0.22, 37.7, 0.3, 38.55, 'metal', ORO);
  cub(0.09, 38.5, 38.7, ORO, 'metal');
  cub(0.15, 38.65, 39.0, ORO, 'metal');
  caja(tx - 0.42, tx - 0.24, 37.6, 38.5, tz - 0.1, tz + 0.1, 'metal', ORO);
  cuad([tx + 0.2, 38.3, tz - 0.08], [tx + 0.2, 38.52, tz - 0.08], [tx + 0.72, 39.2, tz - 0.08], [tx + 0.78, 39.05, tz - 0.08], 'metal', ORO);
  cuad([tx + 0.1, 38.72, tz - 0.1], [tx + 0.1, 38.8, tz - 0.1], [tx + 1.4, 39.98, tz - 0.1], [tx + 1.52, 39.8, tz - 0.1], 'metal', ORO);
  cuad([tx + 0.1, 38.76, tz - 0.14], [tx + 0.1, 38.76, tz - 0.04], [tx + 1.46, 39.89, tz + 0.02], [tx + 1.46, 39.89, tz - 0.22], 'metal', ORO);
}
