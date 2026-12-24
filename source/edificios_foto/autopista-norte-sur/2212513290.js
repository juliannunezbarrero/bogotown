export const medidas = { ancho: 32.3, fondo: 9.5, alto: 10.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb5785a, BR2 = 0xa66a4e, TEJA = 0xa04a3c, TEJA2 = 0x86392f;
  const CON = 0xb9ada0, MARCO = 0xe4dfd6, VID = 0x46545c, PUERTA = 0x5a3a28;
  const ZR = 5, YR = 9.9, S = 0.52, ZB = 9.3;
  const yF = z => YR - (ZR - z) * S;
  const yB = z => YR - (z - ZR) * S;

  // Main volume and projecting house fronts
  caja(0.8, 32.2, 0, 7.4, 1.7, ZB, 'ladrillo', BR);
  const casas = [[0.8, 7.5], [9.3, 16.1], [16.1, 22.9], [24.6, 31.1]];
  for (const [a, b] of casas) caja(a, b, 0, 7.4, 0.25, 1.7, 'ladrillo', BR);
  caja(31.1, 32.2, 0, 7.4, 1.1, 1.7, 'ladrillo', BR);
  // Recessed walls rise to meet the roof slope
  caja(7.5, 9.3, 7.4, 8.1, 1.7, 2.1, 'ladrillo', BR);
  caja(22.9, 24.6, 7.4, 8.1, 1.7, 2.1, 'ladrillo', BR);
  caja(31.1, 32.2, 7.4, 7.82, 1.1, 1.5, 'ladrillo', BR);

  // Clay tile roof
  const tramos = [[0.8, 7.5, 0.05], [7.5, 9.3, 1.65], [9.3, 22.9, 0.05],
    [22.9, 24.6, 1.65], [24.6, 31.1, 0.05], [31.1, 32.2, 1.05]];
  for (const [a, b, z] of tramos) {
    cuad([a, yF(z), z], [b, yF(z), z], [b, YR, ZR], [a, YR, ZR], 'liso', TEJA);
    cuad([b, yB(9.48), 9.48], [a, yB(9.48), 9.48], [a, YR, ZR], [b, YR, ZR], 'liso', TEJA);
    caja(a, b, yF(z) - 0.2, yF(z), z, z + 0.22, 'liso', TEJA2);
    const n = Math.max(2, Math.round((b - a) / 0.45));
    const w = (b - a) / n;
    for (let i = 0; i < n; i++) {
      const x = a + (i + 0.35) * w, x2 = x + w * 0.3;
      cuad([x, yF(z) + 0.04, z], [x2, yF(z) + 0.04, z], [x2, YR + 0.04, ZR], [x, YR + 0.04, ZR], 'liso', TEJA2);
      cuad([x2, yB(9.48) + 0.04, 9.48], [x, yB(9.48) + 0.04, 9.48], [x, YR + 0.04, ZR], [x2, YR + 0.04, ZR], 'liso', TEJA2);
    }
  }
  caja(0.8, 32.2, 7.35, 7.7, 9.2, 9.45, 'liso', TEJA2);
  caja(0.8, 32.2, YR - 0.1, YR + 0.12, ZR - 0.14, ZR + 0.14, 'liso', TEJA2);

  // Sloping brick gable walls that rise above the tiles
  function hastial(x0, x1, z0) {
    const h = 0.3, yb = 7.2, ya = yF(z0) + h, yc = yB(9.45) + h, yt = YR + h;
    for (const x of [x0, x1]) {
      cuad([x, yb, z0], [x, yb, ZR], [x, yt, ZR], [x, ya, z0], 'ladrillo', BR);
      cuad([x, yb, ZR], [x, yb, 9.45], [x, yc, 9.45], [x, yt, ZR], 'ladrillo', BR);
    }
    cuad([x0, ya, z0], [x1, ya, z0], [x1, yt, ZR], [x0, yt, ZR], 'concreto', CON);
    cuad([x0, yt, ZR], [x1, yt, ZR], [x1, yc, 9.45], [x0, yc, 9.45], 'concreto', CON);
    pano('frente', x0, x1, yb, ya, z0, 'ladrillo', BR);
    pano('fondo', x0, x1, yb, yc, 9.45, 'ladrillo', BR);
  }
  hastial(0.8, 1.05, 0.22);
  hastial(7.25, 7.5, 0.22);
  hastial(9.3, 9.55, 0.22);
  hastial(15.97, 16.23, 0.22);
  hastial(22.65, 22.9, 0.22);
  hastial(24.6, 24.85, 0.22);
  hastial(30.85, 31.1, 0.22);
  hastial(31.95, 32.2, 1.08);

  // Chimneys
  for (const x of [6.2, 14.6, 17.0, 25.4]) {
    caja(x, x + 0.8, 9, 10.75, 5.3, 6.0, 'ladrillo', BR2);
    caja(x - 0.08, x + 0.88, 10.75, 10.9, 5.22, 6.08, 'concreto', CON);
  }

  function hueco(cara, a, b, y0, y1, p, nx, ny) {
    ventana(cara, a, b, y0, y1, p, {vidrio: VID, marco: MARCO, nx, ny});
    const s = cara === 'frente' ? -1 : 1;
    const z0 = Math.min(p, p + s * 0.12), z1 = Math.max(p, p + s * 0.12);
    caja(a - 0.1, b + 0.1, y0 - 0.12, y0, z0, z1, 'concreto', CON);
    caja(a - 0.1, b + 0.1, y1, y1 + 0.16, z0, z1, 'concreto', CON);
  }

  // Street fronts: three storeys, mirrored houses
  casas.forEach(([a, b], k) => {
    const m = k % 2 === 1, W = b - a, p = 0.25;
    const X = (u, v) => m ? [b - v, b - u] : [a + u, a + v];
    for (const y of [2.5, 4.95]) caja(a, b, y - 0.1, y + 0.08, 0.17, 0.27, 'concreto', CON);
    caja(a, b, 0, 0.3, 0.17, 0.27, 'concreto', 0x8f867c);
    let q = X(0.7, 1.7);
    caja(q[0], q[1], 0, 2.1, 0.17, 0.27, 'liso', PUERTA);
    caja(q[0] - 0.2, q[1] + 0.2, 2.15, 2.3, -0.45, 0.27, 'concreto', CON);
    q = X(2.7, W - 0.8);
    hueco('frente', q[0], q[1], 0.8, 2.1, p, 4, 1);
    for (let i = 1; i < 14; i++) {
      const x = q[0] + (q[1] - q[0]) * i / 14;
      caja(x - 0.015, x + 0.015, 0.75, 2.15, 0.13, 0.17, 'metal', 0x3a3532);
    }
    for (let f = 1; f < 3; f++) {
      const y = f * 2.45;
      q = X(0.7, 2.1);
      hueco('frente', q[0], q[1], y + 0.9, y + 2.1, p, 2, 1);
      q = X(3.3, W - 0.8);
      hueco('frente', q[0], q[1], y + 0.7, y + 2.1, p, 3, 1);
    }
  });

  // Narrow stair windows in the recesses
  for (const [a, b] of [[7.5, 9.3], [22.9, 24.6]]) {
    const c = (a + b) / 2;
    for (let f = 0; f < 3; f++)
      ventana('frente', c - 0.4, c + 0.4, f * 2.45 + 0.9, f * 2.45 + 2.1, 1.7, {vidrio: VID, marco: MARCO, ny: 2});
  }

  // Rear elevation
  for (const y of [2.5, 4.95]) caja(0.8, 32.2, y - 0.1, y + 0.08, 9.28, 9.38, 'concreto', CON);
  for (const [a, b] of casas) {
    for (let f = 0; f < 3; f++) {
      const y = f * 2.45;
      hueco('fondo', a + 0.8, a + 2.4, y + 0.9, y + 2.1, ZB, 2, 1);
      if (f > 0) hueco('fondo', b - 2.5, b - 0.9, y + 0.9, y + 2.1, ZB, 2, 1);
    }
    caja(b - 2.1, b - 1.2, 0, 2.1, 9.28, 9.37, 'liso', PUERTA);
  }

  // Side elevations: mostly blank brick with small windows
  for (let f = 1; f < 3; f++) {
    const y = f * 2.45;
    ventana('izq', 4.5, 5.5, y + 0.9, y + 2.0, 0.8, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('der', 4.5, 5.5, y + 0.9, y + 2.0, 32.2, {vidrio: VID, marco: MARCO, nx: 2});
  }
}
