export const medidas = { ancho: 15.1, fondo: 24.3, alto: 13.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa67e5b, LAD2 = 0x946b4b, LAD3 = 0xb08a66;
  const MAD = 0x7d4727, VID = 0x2b343a, NEG = 0x222325, VERDE = 0x5fae2e;
  const W = 15.0, H = 12.1, R = 11.6;

  // ---------- MASSING ----------
  // front block, ground floor set back behind the shopfront line
  caja(0, W, 0, 3.1, 0.35, 6, 'liso', 0x2c2a29);
  // upper floors, leaving the top-floor loggia open
  caja(0, W, 3.1, 8.8, 0.2, 6, 'ladrillo', LAD);
  caja(0, 5.1, 8.8, 10.4, 0.2, 1.7, 'ladrillo', LAD);
  caja(8.4, W, 8.8, 10.4, 0.2, 1.7, 'ladrillo', LAD);
  caja(0, W, 8.8, 10.4, 1.7, 6, 'ladrillo', LAD);
  caja(0, W, 10.4, R, 0.2, 6, 'ladrillo', LAD);
  // middle block beside the light court, and lower rear block
  caja(0, 12.3, 0, R, 6, 11.1, 'ladrillo', LAD);
  caja(0, 14.95, 0, 9.0, 11.1, 23.95, 'ladrillo', LAD);

  // ---------- FRONT BRICK SKIN WITH REAL WINDOW RECESSES ----------
  const cols = [[1.6, 2.9], [6.3, 7.6], [11.8, 13.2]];
  function franja(y0, y1, huecos){
    let x = 0;
    for (const h of huecos){
      caja(x, h[0], y0, y1, 0, 0.2, 'ladrillo', LAD);
      x = h[1];
    }
    caja(x, W, y0, y1, 0, 0.2, 'ladrillo', LAD);
  }
  franja(3.1, 4.2, []);
  franja(4.2, 5.4, cols);
  franja(5.4, 6.15, []);
  franja(6.15, 8.0, cols);
  franja(8.0, 8.8, []);
  franja(8.8, 9.0, [[5.1, 8.4]]);
  franja(9.0, 10.1, [cols[0], [5.1, 8.4], cols[2]]);
  franja(10.1, 10.4, [[5.1, 8.4]]);
  franja(10.4, H, []);

  const op = { vidrio: VID, marco: MAD, grosor: 0.11, saliente: 0.13 };
  for (let i = 0; i < 3; i++){
    const a = cols[i][0], b = cols[i][1];
    ventana('frente', a, b, 4.2, 5.4, 0.2, op);
    ventana('frente', a, b, 6.15, 8.0, 0.2, { ...op, ny: 2 });
    if (i !== 1) ventana('frente', a, b, 9.0, 10.1, 0.2, op);
    // wooden sills
    caja(a - 0.05, b + 0.05, 4.14, 4.2, -0.05, 0.2, 'liso', MAD);
    caja(a - 0.05, b + 0.05, 6.09, 6.15, -0.05, 0.2, 'liso', MAD);
    if (i !== 1) caja(a - 0.05, b + 0.05, 8.94, 9.0, -0.05, 0.2, 'liso', MAD);
  }
  // security grille on the lower left window
  for (let k = 1; k < 6; k++){
    const x = 1.6 + k * 1.3 / 6;
    caja(x - 0.012, x + 0.012, 4.2, 5.4, 0.04, 0.065, 'metal', 0xb5b5ae);
  }
  for (let k = 1; k < 5; k++){
    const y = 4.2 + k * 0.24;
    caja(1.6, 2.9, y - 0.012, y + 0.012, 0.04, 0.065, 'metal', 0xb5b5ae);
  }

  // soldier-course bands at the floor lines
  for (const y of [5.62, 8.3]){
    caja(0, W, y, y + 0.28, -0.025, 0, 'ladrillo', LAD3);
    for (let k = 0; k < 50; k++){
      const x = 0.1 + k * 0.3;
      pano('frente', x, x + 0.03, y, y + 0.28, -0.03, 'liso', LAD2);
    }
  }

  // ---------- TOP-FLOOR LOGGIA ----------
  ventana('frente', 5.2, 8.3, 8.85, 10.3, 1.7, { vidrio: VID, marco: 0x3a2a20, nx: 4 });
  pano('frente', 5.1, 8.4, 10.3, 10.4, 1.69, 'liso', 0x3a2a20);
  baranda('frente', 5.1, 8.4, 8.8, 0.1, { alto: 0.75, color: 0x1e1f20, cada: 0.15 });
  caja(5.1, 8.4, 8.76, 8.82, -0.04, 0.2, 'concreto', 0x8d8378);

  // ---------- CROWN AND ROOF ----------
  caja(0, W, 11.35, 11.45, -0.05, 0, 'ladrillo', LAD2);
  for (let k = 0; k < 50; k++){
    const x = 0.08 + k * 0.3;
    caja(x, x + 0.15, 11.45, 11.65, -0.07, 0, 'ladrillo', LAD2);
  }
  caja(0, W, 11.65, 11.77, -0.09, 0, 'ladrillo', LAD3);
  caja(0, W, H - 0.03, H + 0.05, -0.06, 0.24, 'concreto', 0x75685c);
  // parapets
  caja(0, 0.2, R, H, 0.2, 11.1, 'ladrillo', LAD);
  caja(W - 0.2, W, R, H, 0.2, 6, 'ladrillo', LAD);
  caja(12.3, W - 0.2, R, H, 5.8, 6, 'ladrillo', LAD);
  caja(12.1, 12.3, R, H, 5.8, 11.1, 'ladrillo', LAD);
  caja(0.2, 12.1, R, H, 10.9, 11.1, 'ladrillo', LAD);
  techo(0.2, W - 0.2, 0.2, 5.8, R + 0.02, 'concreto', 0x7d7871);
  techo(0.2, 12.1, 5.8, 10.9, R + 0.02, 'concreto', 0x7d7871);
  // stair head
  caja(3.5, 7.0, R, 12.9, 7.2, 10.4, 'ladrillo', LAD2);
  caja(3.4, 7.1, 12.9, 13.0, 7.1, 10.5, 'concreto', 0x77716a);
  pano('fondo', 4.6, 5.5, R + 0.02, 12.8, 10.41, 'metal', 0x55585a);
  // rear roof
  techo(0.2, 14.75, 11.1, 23.75, 9.02, 'concreto', 0x7d7871);
  caja(0, 0.2, 9, 9.5, 11.1, 23.95, 'ladrillo', LAD);
  caja(14.75, 14.95, 9, 9.5, 11.1, 23.95, 'ladrillo', LAD);
  caja(0.2, 14.75, 9, 9.5, 23.75, 23.95, 'ladrillo', LAD);
  caja(12.3, 14.75, 9, 9.5, 11.1, 11.3, 'ladrillo', LAD);
  for (let k = 0; k < 2; k++)
    caja(3 + k * 6, 5 + k * 6, 9, 9.35, 15, 18, 'vidrio', 0x6f858c);

  // ---------- GROUND FLOOR ----------
  // black fascia and canopy
  caja(0, W, 2.8, 3.1, 0, 0.35, 'liso', NEG);
  caja(0, W, 3.0, 3.2, -0.6, 0, 'metal', NEG);
  caja(0, W, 3.2, 3.24, -0.63, 0, 'metal', 0x4a4b4d);
  // posts and base
  for (const c of [[0, 0.3], [2.55, 2.7], [4.95, 5.15], [7.75, 8.0], [9.0, 9.12], [11.5, 11.62], [13.5, 13.7], [14.75, 15.0]])
    caja(c[0], c[1], 0, 2.8, 0, 0.35, 'liso', NEG);
  caja(0.3, 4.95, 0, 0.6, 0.05, 0.35, 'liso', 0x33302d);
  // Farandula windows with posters
  const gl = { vidrio: 0x303638, marco: 0x4a2c1d, grosor: 0.07, saliente: 0.08 };
  ventana('frente', 0.3, 2.55, 0.6, 2.8, 0.35, { ...gl, nx: 2 });
  ventana('frente', 2.7, 4.95, 0.6, 2.8, 0.35, { ...gl, nx: 2 });
  aviso('frente', 0.45, 1.75, 1.45, 2.35, 0.26, 'Farándula', { fondo: 0xb9481f, tinta: 0x2a1610 });
  pano('frente', 1.85, 2.45, 1.0, 2.0, 0.26, 'liso', 0xd2a042);
  pano('frente', 1.93, 2.37, 1.35, 1.7, 0.25, 'liso', 0x6b2b1c);
  pano('frente', 3.05, 4.4, 1.05, 1.85, 0.26, 'liso', 0x55717c);
  pano('frente', 3.2, 3.8, 1.15, 1.6, 0.25, 'liso', 0xb4552f);
  // wooden entrance
  caja(5.15, 7.75, 2.2, 2.32, 0.1, 0.35, 'liso', MAD);
  ventana('frente', 5.15, 7.75, 2.32, 2.8, 0.35, { vidrio: VID, marco: MAD, nx: 3, saliente: 0.15 });
  for (let k = 0; k < 3; k++){
    const a = 5.15 + k * 2.6 / 3, b = a + 2.6 / 3;
    caja(a, b, 0, 0.55, 0.2, 0.35, 'liso', MAD);
    ventana('frente', a, b, 0.55, 2.2, 0.35, { vidrio: VID, marco: MAD, grosor: 0.12, saliente: 0.15, ny: 2 });
  }
  caja(6.78, 6.82, 0.95, 1.35, 0.12, 0.2, 'metal', 0xb79a5a);
  // Mercolanta shopfront
  const tienda = { vidrio: 0x35443f, marco: 0x252729, grosor: 0.06, saliente: 0.08 };
  ventana('frente', 8.0, 9.0, 0.05, 2.8, 0.35, tienda);
  ventana('frente', 9.12, 11.5, 0.05, 2.8, 0.35, { ...tienda, nx: 2 });
  ventana('frente', 11.62, 13.5, 0.05, 2.8, 0.35, { ...tienda, nx: 2 });
  caja(8.0, 13.5, 0, 0.08, 0.1, 0.35, 'concreto', 0x55524d);
  pano('frente', 9.3, 10.15, 0.35, 1.9, 0.25, 'liso', VERDE);
  pano('frente', 9.36, 10.09, 0.42, 1.6, 0.24, 'liso', 0xdfe8d4);
  aviso('frente', 9.36, 10.09, 1.62, 1.86, 0.24, 'Colanta', { fondo: VERDE, tinta: 0xffffff });
  pano('frente', 12.75, 13.3, 1.5, 2.2, 0.25, 'liso', 0xe3e6d8);
  // reddish roller shutter at the right end
  pano('frente', 13.7, 14.75, 0, 2.8, 0.33, 'metal', 0x4d2b25);
  for (let k = 0; k < 14; k++)
    caja(13.7, 14.75, 0.08 + k * 0.195, 0.18 + k * 0.195, 0.27, 0.35, 'metal', 0x63372e);

  // planter in front of the restaurant
  caja(0.4, 4.9, 0, 0.5, -1.1, 0.05, 'concreto', 0x9b958a);
  for (let k = 0; k < 9; k++){
    const x = 0.5 + k * 0.48;
    caja(x, x + 0.46, 0.5, 0.78 + 0.07 * ((k * 2) % 3), -1.0, -0.15, 'liso', k % 2 ? 0x34502a : 0x3f5c30);
  }

  // ---------- SIGNS ----------
  // round Farandula sign
  function disco(cx, cy, r, z, color){
    const n = 24;
    for (let k = 0; k < n; k += 2){
      const p = [k, k + 1, k + 2].map(i => {
        const t = i * 2 * Math.PI / n;
        return [cx + r * Math.cos(t), cy + r * Math.sin(t), z];
      });
      cuad([cx, cy, z], p[0], p[1], p[2], 'liso', color);
    }
  }
  const cx = 3.75, cy = 3.98, rr = 0.64;
  for (let k = 0; k < 24; k++){
    const t = k * Math.PI / 12, u = (k + 1) * Math.PI / 12;
    const xa = cx + rr * Math.cos(t), ya = cy + rr * Math.sin(t);
    const xb = cx + rr * Math.cos(u), yb = cy + rr * Math.sin(u);
    cuad([xa, ya, 0], [xb, yb, 0], [xb, yb, -0.15], [xa, ya, -0.15], 'liso', 0x191a1b);
  }
  disco(cx, cy, rr, -0.15, 0x191a1b);
  disco(cx, cy, 0.57, -0.157, 0xc9c9c3);
  disco(cx, cy, 0.545, -0.164, 0x1b1c1d);
  aviso('frente', cx - 0.48, cx + 0.48, cy - 0.12, cy + 0.12, -0.172, 'FARÁNDULA', { fondo: 0x1b1c1d, tinta: 0xf0f0ea });
  pano('frente', cx - 0.25, cx + 0.25, cy + 0.2, cy + 0.22, -0.172, 'liso', 0xd8d8d0);
  pano('frente', cx - 0.25, cx + 0.25, cy - 0.24, cy - 0.22, -0.172, 'liso', 0xd8d8d0);

  // "Mer" letters, Colanta pill and cow emblem
  aviso('frente', 9.5, 11.3, 3.34, 4.08, -0.04, 'Mer', { fondo: LAD, tinta: 0x62b52c });
  const sy = 3.71, sr = 0.36;
  caja(11.4 + sr, 13.25 - sr, sy - sr, sy + sr, -0.12, 0, 'liso', VERDE);
  for (const s of [-1, 1]){
    const ex = s < 0 ? 11.4 + sr : 13.25 - sr;
    for (let k = 0; k < 8; k++){
      const t = -Math.PI / 2 + k * Math.PI / 8, u = t + Math.PI / 8;
      const xa = ex + s * sr * Math.cos(t), ya = sy + sr * Math.sin(t);
      const xb = ex + s * sr * Math.cos(u), yb = sy + sr * Math.sin(u);
      cuad([ex, ya, -0.12], [xa, ya, -0.12], [xb, yb, -0.12], [ex, yb, -0.12], 'liso', VERDE);
      cuad([xa, ya, 0], [xb, yb, 0], [xb, yb, -0.12], [xa, ya, -0.12], 'liso', 0x4b8f25);
    }
  }
  aviso('frente', 11.65, 13.0, 3.45, 3.97, -0.13, 'Colanta', { fondo: VERDE, tinta: 0xffffff });
  caja(13.35, 14.25, 3.32, 4.1, -0.12, 0, 'liso', VERDE);
  pano('frente', 13.42, 14.18, 3.39, 4.03, -0.127, 'liso', 0xf0f2ea);
  const vaca = (pts) => cuad(...pts.map(q => [q[0], q[1], -0.135]), 'liso', 0x151515);
  vaca([[13.63, 3.86], [13.97, 3.86], [13.91, 3.48], [13.69, 3.48]]);
  vaca([[13.47, 3.9], [13.66, 3.86], [13.66, 3.73], [13.53, 3.76]]);
  vaca([[14.13, 3.9], [13.94, 3.86], [13.94, 3.73], [14.07, 3.76]]);
  pano('frente', 13.77, 13.83, 3.6, 3.86, -0.142, 'liso', 0xf0f2ea);

  // downpipes and camera
  caja(14.86, 14.95, 3.24, 11.35, -0.09, 0, 'metal', 0x4b3228);
  caja(0.05, 0.13, 3.24, 11.35, -0.08, 0, 'metal', 0x6a4937);
  caja(0.5, 0.56, 4.55, 4.61, -0.25, 0, 'metal', 0xd8d8d4);
  caja(0.43, 0.63, 4.46, 4.56, -0.35, -0.12, 'metal', 0xe4e4e0);

  // ---------- LIGHT COURT AND BACK ----------
  for (const y of [1.2, 4.2, 6.6, 9.1]){
    ventana('der', 6.8, 8.1, y, y + 1.2, 12.3, { vidrio: VID, marco: MAD });
    ventana('der', 8.9, 10.2, y, y + 1.2, 12.3, { vidrio: VID, marco: MAD });
  }
  for (const y of [4.2, 6.6])
    rejilla(0.8, 14.2, y, y + 1.4, 4, 1, (a, b, c, d) => {
      ventana('fondo', a, b, c, d, 23.95, { vidrio: VID, marco: MAD, nx: 2 });
    }, { margenX: 0.8, margenY: 0 });
  ventana('fondo', 1.6, 4.6, 1.0, 2.5, 23.95, { vidrio: VID, marco: MAD, nx: 3 });
  ventana('fondo', 10.4, 13.4, 1.0, 2.5, 23.95, { vidrio: VID, marco: MAD, nx: 3 });
  pano('fondo', 6.9, 8.1, 0, 2.3, 23.97, 'metal', 0x4d4540);
  caja(0, 14.95, 3.1, 3.3, 23.95, 23.99, 'concreto', 0x8d8378);
  ventana('fondo', 2, 4.2, 9.75, 11.1, 11.1, { vidrio: VID, marco: MAD, nx: 2 });
  ventana('fondo', 7.8, 10, 9.75, 11.1, 11.1, { vidrio: VID, marco: MAD, nx: 2 });
}
