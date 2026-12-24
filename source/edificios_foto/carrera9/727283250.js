export const medidas = { ancho: 22.5, fondo: 16.5, alto: 19.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x9a5a40, BR2 = 0x8a4e38, CON = 0xb9b3a6, ROOF = 0xc3c3bc, ROOF2 = 0xaeafa9;
  const G = 0x39444c, M = 0x25262a;
  const H = 3.0, X0 = 0.15, X1 = 16.5, EA = 15.0, ZB = 12.4, ZR = 6.2, YR = 18.5;
  const W0 = 16.5, W1 = 22.3, WZ0 = 6.0, WZ1 = 13.0, WH = 14.2, WR = 15.9, WZR = 9.5;
  const op = { vidrio: G, marco: M };
  const S = (YR - EA) / (ZR + 0.2);
  const yRoof = z => YR - Math.abs(z - ZR) * S;

  // window with a pale sill
  const win = (c, a0, a1, y0, y1, p, nx, ny) => {
    ventana(c, a0, a1, y0, y1, p, { vidrio: G, marco: M, nx: nx || 1, ny: ny || 1 });
    const s0 = a0 - 0.08, s1 = a1 + 0.08, b = y0 - 0.16;
    if (c === 'frente') caja(s0, s1, b, y0, p - 0.12, p + 0.02, 'concreto', CON);
    if (c === 'fondo') caja(s0, s1, b, y0, p - 0.02, p + 0.12, 'concreto', CON);
    if (c === 'der') caja(p - 0.02, p + 0.12, b, y0, s0, s1, 'concreto', CON);
    if (c === 'izq') caja(p - 0.12, p + 0.02, b, y0, s0, s1, 'concreto', CON);
  };

  // ---------- Main volume ----------
  caja(X0, X1, 0, EA, 1.2, ZB, 'ladrillo', BR);
  caja(X0, 5.2, 0, EA, 0, 1.2, 'ladrillo', BR);
  caja(13.7, X1, 0, EA, 0, 1.2, 'ladrillo', BR);
  // lintel closing the recessed bays under the eave
  caja(5.9, 9.1, 14.6, EA, 0, 1.2, 'ladrillo', BR2);
  caja(9.8, 13.0, 14.6, EA, 0, 1.2, 'ladrillo', BR2);
  // tall brick fins / chimneys rising through the roof
  for (const x of [5.2, 9.1, 13.0]) {
    caja(x, x + 0.7, 0, 18.0, -0.18, 1.4, 'ladrillo', BR2);
    caja(x - 0.06, x + 0.76, 18.0, 18.15, -0.24, 1.46, 'concreto', CON);
  }

  // ---------- Gable ends ----------
  for (const x of [X0, X1]) {
    cuad([x, EA, 0], [x, EA, ZR], [x, YR, ZR], [x, yRoof(0), 0], 'ladrillo', BR);
    cuad([x, EA, ZR], [x, EA, ZB], [x, yRoof(ZB), ZB], [x, YR, ZR], 'ladrillo', BR);
  }

  // ---------- Main ribbed roof ----------
  const n = 34, rx0 = X0, rx1 = X1 + 0.15, dw = (rx1 - rx0) / n;
  for (let i = 0; i < n; i++) {
    const a = rx0 + i * dw, b = a + dw, c = i % 2 ? ROOF : ROOF2;
    cuad([a, EA, -0.2], [b, EA, -0.2], [b, YR, ZR], [a, YR, ZR], 'liso', c);
    cuad([a, YR, ZR], [b, YR, ZR], [b, EA, 2 * ZR + 0.2], [a, EA, 2 * ZR + 0.2], 'liso', c);
  }
  caja(rx0, rx1, YR - 0.08, YR + 0.06, ZR - 0.15, ZR + 0.15, 'metal', 0xb5b5ae);
  caja(rx0, rx1, 14.86, 15.06, -0.22, 0.04, 'metal', 0x8c8a84);
  caja(rx0, rx1, 14.86, 15.06, ZB - 0.02, ZB + 0.2, 'metal', 0x8c8a84);
  // pale rake trim on the right gable
  const xr = X1 + 0.15;
  cuad([xr, EA - 0.2, -0.2], [xr, YR - 0.2, ZR], [xr, YR, ZR], [xr, EA, -0.2], 'liso', 0xd2d0c8);
  cuad([xr, YR - 0.2, ZR], [xr, EA - 0.2, 12.6], [xr, EA, 12.6], [xr, YR, ZR], 'liso', 0xd2d0c8);
  // raised brick parapet on the left gable
  for (const s of [[0, ZR], [ZR, ZB]]) {
    const z0 = s[0], z1 = s[1], a = yRoof(z0), b = yRoof(z1), u = 0.35;
    for (const x of [X0, X0 + 0.3])
      cuad([x, a - 0.1, z0], [x, b - 0.1, z1], [x, b + u, z1], [x, a + u, z0], 'ladrillo', BR);
    cuad([X0, a + u, z0], [X0 + 0.3, a + u, z0], [X0 + 0.3, b + u, z1], [X0, b + u, z1], 'concreto', CON);
  }
  pano('frente', X0, X0 + 0.3, EA, yRoof(0) + 0.35, 0, 'ladrillo', BR);
  pano('fondo', X0, X0 + 0.3, EA, yRoof(ZB) + 0.35, ZB, 'ladrillo', BR);
  // small chimney on the ridge
  caja(14.0, 14.9, 17.8, 18.95, 5.8, 6.6, 'ladrillo', BR2);
  caja(13.93, 14.97, 18.95, 19.08, 5.73, 6.67, 'concreto', CON);

  // ---------- Main facade ----------
  for (let f = 0; f < 5; f++) {
    const y = f * H;
    // wide windows set back between the fins
    win('frente', 6.05, 8.95, y + 0.75, y + 2.6, 1.2, 3, 1);
    if (f > 0) win('frente', 9.95, 12.85, y + 0.75, y + 2.6, 1.2, 3, 1);
    // left brick bay: the top storey is blank
    if (f < 4) {
      win('frente', 1.0, 2.5, y + 0.95, y + 2.4, 0, 2, 1);
      win('frente', 3.4, 4.3, y + 0.95, y + 2.4, 0);
    }
    // right bay, window beside the corner
    win('frente', 14.5, 16.25, y + 0.85, y + 2.5, 0, 2, 1);
  }
  // entrance
  ventana('frente', 10.5, 12.3, 0.05, 2.45, 1.2, { vidrio: G, marco: M, grosor: 0.1, nx: 2 });
  caja(9.8, 13.0, 2.7, 2.92, -0.5, 1.2, 'concreto', CON);
  caja(9.8, 13.0, 0, 0.05, 0, 1.2, 'concreto', 0x8f8a80);
  // concrete plinth
  caja(X0, 5.2, 0, 0.4, -0.05, 0.02, 'concreto', 0x8f8a80);
  caja(13.7, X1, 0, 0.4, -0.05, 0.02, 'concreto', 0x8f8a80);

  // ---------- Right gable side ----------
  for (let f = 0; f < 5; f++) {
    const y = f * H;
    win('der', 0.25, 2.2, y + 0.85, y + 2.5, X1, 2, 1);
    win('der', 2.9, 4.0, y + 1.0, y + 2.4, X1);
    win('der', 4.8, 5.45, y + 1.1, y + 2.4, X1);
  }
  win('der', 6.2, 8.2, 15.75, 16.95, X1, 2, 1);

  // ---------- Set-back right wing ----------
  caja(W0, W1, 0, WH, WZ0, WZ1, 'ladrillo', BR);
  const zf = WZ0 - 0.2, zb = 2 * WZR - zf, m = 12, ww = (W1 - W0) / m;
  for (let i = 0; i < m; i++) {
    const a = W0 + i * ww, b = a + ww, c = i % 2 ? ROOF : ROOF2;
    cuad([a, WH, zf], [b, WH, zf], [b, WR, WZR], [a, WR, WZR], 'liso', c);
    cuad([a, WR, WZR], [b, WR, WZR], [b, WH, zb], [a, WH, zb], 'liso', c);
  }
  const wy = WH + (WR - WH) * 0.2 / (WZR - zf);
  cuad([W1, WH, WZ0], [W1, WH, WZR], [W1, WR, WZR], [W1, wy, WZ0], 'ladrillo', BR);
  cuad([W1, WH, WZR], [W1, WH, WZ1], [W1, wy, WZ1], [W1, WR, WZR], 'ladrillo', BR);
  caja(W0, W1, WH - 0.14, WH + 0.06, zf - 0.02, WZ0 + 0.02, 'metal', 0x8c8a84);
  caja(W0, W1, WH - 0.14, WH + 0.06, WZ1 - 0.02, zb + 0.02, 'metal', 0x8c8a84);
  caja(W0, W1, WR - 0.08, WR + 0.05, WZR - 0.12, WZR + 0.12, 'metal', 0xb5b5ae);
  for (let f = 0; f < 5; f++) {
    const y = f * H, t = f === 4 ? 1.85 : 2.5;
    win('frente', 17.0, 19.4, y + 0.6, y + t, WZ0, 3, 1);
    win('frente', 20.2, 21.8, y + 0.6, y + t, WZ0, 2, 1);
    win('fondo', 17.2, 19.0, y + 0.6, y + t, WZ1, 2, 1);
    win('fondo', 20.0, 21.6, y + 0.6, y + t, WZ1, 2, 1);
    win('der', 8.8, 10.2, y + 0.6, y + t, W1, 2, 1);
  }

  // ---------- Rear stair volume ----------
  caja(6.0, 10.5, 0, 14.6, ZB, 16.25, 'ladrillo', BR2);
  caja(5.92, 10.58, 14.6, 14.78, ZB, 16.33, 'concreto', CON);
  for (let f = 0; f < 5; f++) {
    const y = f * H;
    win('fondo', 7.4, 9.1, y + 1.0, y + 2.3, 16.25, 2, 1);
    win('fondo', 1.2, 2.8, y + 0.9, y + 2.4, ZB, 2, 1);
    win('fondo', 3.8, 5.0, y + 0.9, y + 2.4, ZB);
    win('fondo', 11.5, 13.1, y + 0.9, y + 2.4, ZB, 2, 1);
    win('fondo', 14.2, 15.6, y + 0.9, y + 2.4, ZB, 2, 1);
  }

  // ---------- Left side: mostly blank brick, narrow windows ----------
  for (let f = 0; f < 5; f++) {
    const y = f * H;
    ventana('izq', 4.6, 5.4, y + 1.0, y + 2.4, X0, op);
    ventana('izq', 8.0, 8.8, y + 1.0, y + 2.4, X0, op);
  }
}
