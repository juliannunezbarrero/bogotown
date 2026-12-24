export const medidas = { ancho: 16.5, fondo: 15.1, alto: 11 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xecedec, W2 = 0xd9dbdc, G = 0xb9bdc0, NEGRO = 0x1f2124, ROJO = 0xc4202f;
  const TEJ = [0x9a6a50, 0x8a5c46, 0xa67a5e, 0x7d5443, 0x94705a];
  const XM = 3.6, XR = 16.5, EAVE = 7.05, ZE = -0.6, ZR = 4.5, YR = 9.9, ZB = 9.6;

  // ---------- main volumes ----------
  caja(XM, XR, 0, EAVE, 0.6, 9, 'liso', W);
  caja(XM, XR, 2.8, EAVE, 0, 0.6, 'liso', W);
  caja(XM, 4.9, 0, 2.8, 0, 0.6, 'liso', W);
  caja(8.35, 9.75, 0, 2.8, 0, 0.6, 'liso', W);
  caja(12.4, 13.9, 0, 2.8, 0, 0.6, 'liso', W);
  caja(16.25, XR, 0, 2.8, 0, 0.6, 'liso', W);
  // rear volumes
  caja(XM, XR, 0, 6.6, 9, 15.1, 'liso', W2);
  techo(XM, XR, 9, 15.1, 6.62, 'concreto', 0x9a9a96);
  caja(0, XM, 0, 9.2, 8.5, 15.1, 'liso', W);
  caja(0, XM + 0.08, 9.2, 9.34, 8.4, 15.1, 'liso', W2);
  ventana('frente', 0.6, 2.95, 7.65, 8.5, 8.5, {vidrio: 0x46525c, marco: 0xf2f2f0, nx: 6, ny: 2});
  // courtyard behind the gate
  caja(0, XM, 0, 0.06, 0.3, 8.5, 'concreto', 0x8d8a84);
  caja(0, 0.2, 0, 4.6, 0.3, 8.5, 'liso', W2);
  inclinado(0, XM, 5.9, 6.3, 6.9, 8.5, 'metal', 0x8b9094);
  caja(0, XM, 5.75, 5.9, 6.3, 6.42, 'metal', 0xc8cbcc);
  caja(0.2, 0.35, 0, 5.8, 6.3, 6.45, 'metal', 0x6a6d70);
  ventana('frente', 0.7, 2.9, 1, 2.3, 8.5, {vidrio: 0x3c464e, marco: 0xf2f2f0, nx: 4});

  // ---------- tiled gable roof ----------
  const yF = z => EAVE + (z - ZE) * (YR - EAVE) / (ZR - ZE);
  const yB = z => EAVE + (ZB - z) * (YR - EAVE) / (ZB - ZR);
  inclinado(XM - 0.15, XR, EAVE, ZE, YR, ZR, 'liso', 0x65463a);
  inclinado(XM - 0.15, XR, EAVE, ZB, YR, ZR, 'liso', 0x65463a);
  const nr = 42, x0 = 3.72, paso = (16.2 - x0) / nr;
  const fila = (n, za, zb, fy) => {
    for (let i = 0; i < nr; i++) for (let j = 0; j < n; j++) {
      const a = x0 + i * paso + 0.03, b = a + paso - 0.06, m = (a + b) / 2;
      const z0 = za + (zb - za) * j / n, z1 = za + (zb - za) * (j + 1) / n;
      const c = TEJ[(i * 7 + j * 3 + ((i * j) % 4)) % 5];
      const p = [m, fy(z0) + 0.13, z0], q = [m, fy(z1) + 0.09, z1];
      cuad([a, fy(z0) + 0.02, z0], p, q, [a, fy(z1) + 0.01, z1], 'liso', c);
      cuad(p, [b, fy(z0) + 0.02, z0], [b, fy(z1) + 0.01, z1], q, 'liso', c);
    }
  };
  fila(7, ZE, ZR, yF);
  fila(3, ZB, ZR, yB);
  for (let i = 0; i < 25; i++) {
    const a = 3.7 + i * 0.5;
    caja(a, a + 0.48, YR - 0.05, YR + 0.13 + (i % 2) * 0.03, ZR - 0.13, ZR + 0.13, 'liso', TEJ[(i * 2) % 5]);
  }
  // gable walls and their raised white edges
  for (const x of [XM, XR - 0.02])
    cuad([x, EAVE, ZE], [x, EAVE, ZR], [x, EAVE, ZB], [x, YR, ZR], 'liso', W);
  for (const [a, b] of [[3.42, 3.72], [16.2, 16.5]]) {
    for (const ze of [ZE, ZB]) {
      const h = 0.2;
      cuad([a, EAVE + h, ze], [b, EAVE + h, ze], [b, YR + h, ZR], [a, YR + h, ZR], 'liso', 0xd2d4d4);
      for (const x of [a, b])
        cuad([x, EAVE - 0.05, ze], [x, EAVE + h, ze], [x, YR + h, ZR], [x, YR - 0.05, ZR], 'liso', 0xc3c6c7);
      cuad([a, EAVE - 0.05, ze], [b, EAVE - 0.05, ze], [b, EAVE + h, ze], [a, EAVE + h, ze], 'liso', 0xc3c6c7);
    }
  }
  // eaves, gutters
  caja(3.0, XR, 6.93, 7.04, -0.55, 0, 'liso', W2);
  caja(3.0, XR, 6.88, 7.07, -0.68, -0.55, 'metal', 0xd5d9db);
  caja(XM, XR, 6.75, 6.93, -0.08, 0, 'liso', W2);
  caja(XM, XR, 6.93, 7.04, 9, ZB, 'liso', W2);
  caja(3.0, XM, 6.93, 7.04, 0, 6.3, 'liso', 0xa9adaf);
  // roof vent and antenna
  caja(13.2, 13.8, 9.6, 10.35, 4.3, 4.9, 'metal', 0xc4c6c4);
  caja(13.1, 13.9, 10.35, 10.5, 4.2, 5.0, 'metal', 0xdadcda);
  caja(11.7, 11.74, 9.8, 11, 4.48, 4.52, 'metal', 0x6b6e70);
  caja(11.3, 12.15, 10.78, 10.82, 4.48, 4.52, 'metal', 0x6b6e70);
  for (let i = 0; i < 4; i++) caja(11.36 + i * 0.23, 11.39 + i * 0.23, 10.78, 10.82, 4.25, 4.75, 'metal', 0x6b6e70);

  // ---------- upper floor: 6 + 2 arched windows ----------
  const arco = (cx, y, r, g, z) => {
    const n = 10;
    for (let i = 0; i < n; i++) {
      const t0 = Math.PI * i / n, t1 = Math.PI * (i + 1) / n;
      const P = (t, R, zz) => [cx + R * Math.cos(t), y + R * Math.sin(t), zz];
      cuad(P(t0, r, z), P(t0, r + g, z), P(t1, r + g, z), P(t1, r, z), 'liso', 0xf3f4f3);
      cuad(P(t0, r, z), P(t1, r, z), P(t1, r, 0), P(t0, r, 0), 'liso', 0xb4b8bb);
      cuad(P(t0, r + g, z), P(t1, r + g, z), P(t1, r + g, 0), P(t0, r + g, 0), 'liso', 0xd5d8d9);
      cuad([cx, y, -0.01], P(t0, r, -0.01), P((t0 + t1) / 2, r, -0.01), P(t1, r, -0.01), 'liso', 0xd6d9db);
    }
  };
  for (const cx of [5.06, 6.37, 7.67, 8.98, 10.29, 11.59, 13.8, 15.12]) {
    ventana('frente', cx - 0.43, cx + 0.43, 4.7, 5.72, 0, {vidrio: 0x3d4850, marco: 0xf4f4f2, grosor: 0.06, saliente: 0.06, nx: 4, ny: 2});
    caja(cx - 0.02, cx + 0.02, 4.7, 5.72, -0.08, 0, 'liso', 0xf4f4f2);
    arco(cx, 5.74, 0.46, 0.07, -0.07);
    for (const s of [-1, 1]) {
      const a = cx + s * 0.495;
      caja(a - 0.035, a + 0.035, 4.7, 5.74, -0.07, 0, 'liso', 0xf3f4f3);
    }
  }
  caja(4.5, 12.15, 4.58, 4.7, -0.13, 0, 'liso', 0xf3f4f3);
  caja(13.2, 15.72, 4.58, 4.7, -0.13, 0, 'liso', 0xf3f4f3);
  // vent, lamp, cables and pipes
  caja(14.15, 14.6, 3.98, 4.38, -0.03, 0, 'metal', 0x55585a);
  for (let i = 0; i < 4; i++) caja(14.17, 14.58, 4.03 + i * 0.09, 4.06 + i * 0.09, -0.05, 0, 'metal', 0x8b8e90);
  caja(8.45, 8.52, 6.6, 6.93, -0.4, -0.33, 'metal', 0x9a9d9f);
  caja(8.25, 8.75, 6.52, 6.62, -0.52, -0.25, 'metal', 0xb5b19f);
  caja(3.95, 12.9, 6.42, 6.445, -0.025, 0, 'liso', 0x85898b);
  caja(4.02, 4.06, 3.6, 6.9, -0.05, 0, 'metal', 0x6e7274);
  caja(3.93, 4.12, 3.45, 3.95, -0.12, 0, 'metal', 0xaeb2b4);
  caja(4.02, 4.05, 2.8, 3.45, -0.04, 0, 'metal', 0x6e7274);
  caja(16.3, 16.42, 0, 6.93, -0.13, 0, 'metal', 0xd8dbdc);
  caja(4.0, 8.8, 3.62, 3.7, -0.06, 0, 'liso', W2);

  // ---------- ground floor: roller shutter ----------
  caja(4.9, 8.35, 0, 2.8, 0.2, 0.6, 'metal', 0x303337);
  for (let i = 0; i < 22; i++)
    caja(4.95, 8.3, 0.06 + i * 0.123, 0.145 + i * 0.123, 0.16, 0.2, 'metal', 0x494d52);
  caja(4.9, 4.97, 0, 2.8, 0.08, 0.2, 'metal', 0x7d8184);
  caja(8.28, 8.35, 0, 2.8, 0.08, 0.2, 'metal', 0x7d8184);
  caja(6.45, 6.8, 0.08, 0.16, 0.13, 0.2, 'metal', 0xa5a8aa);
  // rental notice and number plate
  aviso('frente', 4.88, 5.85, 3.2, 3.48, -0.02, 'ARRIENDO', {fondo: 0xf1f1ef, tinta: 0xc8323a});
  aviso('frente', 4.88, 5.85, 2.96, 3.2, -0.02, '310-291-7599', {fondo: 0xf1f1ef, tinta: 0xc8323a});
  caja(4.35, 4.65, 2.52, 2.68, -0.03, 0, 'liso', 0x2f6b4d);

  // ---------- envia shop ----------
  caja(9.75, 12.4, 0, 0.08, 0.05, 0.6, 'concreto', 0x9b9a96);
  ventana('frente', 9.8, 11.05, 0.08, 2.78, 0.3, {vidrio: 0x59666c, marco: 0xb9bdbf, grosor: 0.06});
  ventana('frente', 11.05, 12.35, 0.08, 2.78, 0.3, {vidrio: 0x4b575d, marco: 0xb9bdbf, grosor: 0.06});
  caja(9.75, 12.4, 0.08, 2.8, 0.32, 0.6, 'liso', 0x6d7577);
  caja(11.16, 11.2, 0.95, 1.55, 0.18, 0.3, 'metal', 0xd5d8d9);
  pano('frente', 9.9, 10.95, 1.45, 1.55, 0.27, 'liso', ROJO);
  caja(8.8, 13.05, 2.8, 3.68, -0.18, 0, 'liso', ROJO);
  aviso('frente', 10.65, 12.6, 3.08, 3.62, -0.19, 'envía', {fondo: ROJO, tinta: 0xffffff});
  aviso('frente', 10.8, 12.6, 2.88, 3.07, -0.19, 'pasión por lo que hacemos', {fondo: ROJO, tinta: 0xffffff});
  const disco = (cx, cy, rx, ry, z, c) => {
    for (let i = 0; i < 8; i++) {
      const P = t => [cx + rx * Math.cos(t), cy + ry * Math.sin(t), z];
      const t = i * Math.PI / 4;
      cuad([cx, cy, z], P(t), P(t + Math.PI / 8), P(t + Math.PI / 4), 'liso', c);
    }
  };
  disco(9.8, 3.25, 0.36, 0.3, -0.19, 0xffffff);
  disco(9.82, 3.3, 0.19, 0.13, -0.2, ROJO);
  cuad([9.62, 3.2, -0.21], [9.62, 3.27, -0.21], [10.05, 3.35, -0.21], [10.05, 3.28, -0.21], 'liso', 0xffffff);
  cuad([9.98, 3.12, -0.2], [10.2, 3.05, -0.2], [10.2, 3.13, -0.2], [9.98, 3.22, -0.2], 'liso', ROJO);
  cuad([9.85, 2.95, -0.21], [10.15, 3.02, -0.21], [10.62, 3.42, -0.21], [10.1, 3.12, -0.21], 'liso', 0xffffff);

  // ---------- corner shop with awning ----------
  pano('frente', 13.9, 16.25, 0, 2.8, 0.58, 'liso', 0x2a2422);
  ventana('frente', 13.95, 14.9, 0.05, 2.6, 0.5, {vidrio: 0x353a3c, marco: 0x4a3a32, grosor: 0.06, nx: 1, ny: 2});
  caja(13.95, 14.9, 0.05, 2.6, 0.52, 0.6, 'liso', 0x3a2c28);
  ventana('frente', 14.9, 16.2, 0.05, 2.6, 0.5, {vidrio: 0x2b2f31, marco: 0x4a3a32, grosor: 0.06, nx: 2, ny: 1});
  caja(14.9, 16.2, 0.05, 2.6, 0.52, 0.6, 'liso', 0x3a2c28);
  for (let i = 0; i < 3; i++) pano('frente', 14.1 + i * 0.25, 14.28 + i * 0.25, 1.55, 1.95, 0.42, 'liso', 0x8d2b2b);
  const TO = 0xbdbcb2, a0 = 13.4, a1 = 16.4;
  inclinado(a0, a1, 2.98, -1.1, 3.85, 0, 'liso', TO);
  caja(a0, a1, 2.76, 2.98, -1.12, -1.08, 'liso', 0xb0afa5);
  for (const x of [a0, a1]) {
    cuad([x, 2.76, -1.1], [x, 2.98, -1.1], [x, 3.85, 0], [x, 2.76, 0], 'liso', 0xa9a89e);
  }
  // awning emblem, following its slope
  const T = (x, y) => [x, y + 0.012, -1.1 + (y - 2.98) * 1.1 / 0.87 - 0.012];
  for (let i = 0; i < 12; i++) {
    const p = (k, r) => T(14.55 + 0.3 * r * Math.cos(k * Math.PI / 7), 3.42 + 0.17 * r * Math.sin(k * Math.PI / 7));
    cuad(p(i, 0.78), p(i, 1), p(i + 1, 1), p(i + 1, 0.78), 'liso', 0x55554f);
  }
  cuad(T(14.8, 3.32), T(15.9, 3.32), T(15.9, 3.35), T(14.8, 3.35), 'liso', 0x55554f);

  // ---------- gate wall with arched iron gate ----------
  const g0 = 0.35, g1 = 3.45, gc = 1.9, gr = 1.55, ys = 2.35, rise = 1.05, top = 5.1;
  const yArc = x => ys + rise * Math.sqrt(Math.max(0, 1 - ((x - gc) / gr) * ((x - gc) / gr)));
  caja(0, g0, 0, top, 0, 0.3, 'liso', W);
  caja(g1, XM, 0, top, 0, 0.3, 'liso', W);
  caja(g0, g1, 3.4, top, 0, 0.3, 'liso', W);
  caja(g0, g1, 0, 3.4, 0.18, 0.3, 'metal', NEGRO);
  const ns = 18;
  for (let i = 0; i < ns; i++) {
    const xa = gc - gr * Math.cos(Math.PI * i / ns), xb = gc - gr * Math.cos(Math.PI * (i + 1) / ns);
    const ya = yArc(xa), yb = yArc(xb);
    cuad([xa, ya, 0], [xb, yb, 0], [xb, 3.4, 0], [xa, 3.4, 0], 'liso', W);
    cuad([xa, ya, 0], [xb, yb, 0], [xb, yb, 0.18], [xa, ya, 0.18], 'liso', 0xc5c9cb);
    cuad([xa, ya - 0.09, 0.13], [xb, yb - 0.09, 0.13], [xb, yb, 0.13], [xa, ya, 0.13], 'metal', 0x3b3e42);
  }
  for (let i = 1; i < 16; i++) {
    const x = g0 + (g1 - g0) * i / 16;
    caja(x - 0.012, x + 0.012, 0.05, yArc(x) - 0.03, 0.14, 0.18, 'metal', 0x3d4044);
  }
  caja(gc - 0.05, gc + 0.05, 0, 3.36, 0.1, 0.18, 'metal', 0x33363a);
  for (const y of [0.08, 0.85, 1.65, 2.35]) caja(g0, g1, y, y + 0.05, 0.12, 0.18, 'metal', 0x33363a);
  for (const cx of [1.12, 2.68]) {
    for (let k = 1; k <= 3; k++) {
      const r = 0.2 * k, w = 0.035, cy = 1.27, z = 0.125;
      const V = [[1, 0], [0, 1], [-1, 0], [0, -1]];
      for (let i = 0; i < 4; i++) {
        const A = V[i], B = V[(i + 1) % 4];
        const p = (v, R) => [cx + v[0] * R, cy + v[1] * R, z];
        cuad(p(A, r - w), p(A, r), p(B, r), p(B, r - w), 'metal', 0x53575c);
      }
    }
  }
  caja(gc - 0.2, gc + 0.2, 1.25, 1.45, 0.08, 0.18, 'metal', 0x4a4d51);
  // cornice, pilaster and security wire
  caja(0, XM, top, top + 0.14, -0.08, 0.38, 'liso', 0xd9dcdd);
  caja(3.5, 3.95, 0, 2.55, -0.07, 0, 'liso', 0xe2e4e5);
  caja(3.45, 4.0, 2.55, 2.63, -0.12, 0, 'liso', G);
  caja(3.48, 3.97, 2.63, 2.7, -0.09, 0, 'liso', W2);
  baranda('frente', 0.05, 3.55, top + 0.14, 0.2, {alto: 0.35, color: 0x6f7376, cada: 0.25});

  // ---------- left side, back and party wall ----------
  for (const z of [1.6, 3.6]) {
    ventana('izq', z, z + 1.1, 5.3, 6.4, XM, {vidrio: 0x46525c, marco: 0xf2f2f0, nx: 3, ny: 2});
    ventana('izq', z, z + 1.1, 1.2, 2.4, XM, {vidrio: 0x46525c, marco: 0xf2f2f0, nx: 2, ny: 2});
  }
  ventana('izq', 4, 5, 7.6, 8.4, XM, {vidrio: 0x46525c, marco: 0xf2f2f0, nx: 3, ny: 2});
  rejilla(4, 16.1, 4.1, 5.6, 5, 1, (a, b, c, d) => {
    ventana('fondo', a, b, c, d, 15.1 - 0.07, {vidrio: 0x46525c, marco: 0xf2f2f0, nx: 3, ny: 2});
  }, {margenX: 0.5, margenY: 0.1});
  rejilla(6.4, 16.1, 1, 2.5, 4, 1, (a, b, c, d) => {
    ventana('fondo', a, b, c, d, 15.1 - 0.07, {vidrio: 0x46525c, marco: 0xf2f2f0, nx: 3, ny: 2});
  }, {margenX: 0.5, margenY: 0.1});
  ventana('fondo', 0.9, 2.7, 7.4, 8.5, 15.1 - 0.07, {vidrio: 0x46525c, marco: 0xf2f2f0, nx: 4, ny: 2});
  ventana('fondo', 0.9, 2.7, 4.2, 5.5, 15.1 - 0.07, {vidrio: 0x46525c, marco: 0xf2f2f0, nx: 4, ny: 2});
  pano('fondo', 4.6, 5.6, 0, 2.2, 15.1, 'metal', 0x54585b);
}
