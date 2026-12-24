export const medidas = { ancho: 28.2, fondo: 21.0, alto: 6.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xd8cdae, ZOCALO = 0x8b8272, BLANCO = 0xe8e5da, MADERA = 0x4a3528;
  const TEJA = [0x9a5a42, 0x8a4e3a, 0xa3654b, 0x7d4836], CABALLETE = 0x84493a;
  const VID = 0x2b3336, MARCO = 0x3b2c22;

  // point on a wall plane, 'o' metres outwards
  const pt = (cara, a, y, p, o) =>
    cara === 'frente' ? [a, y, p - o] :
    cara === 'fondo' ? [a, y, p + o] :
    cara === 'izq' ? [p - o, y, a] : [p + o, y, a];

  // hipped clay-tile roof, ridge parallel to the street
  function tejado(x0, x1, z0, z1, y0, y1, paso) {
    const h = (z1 - z0) / 2, zm = (z0 + z1) / 2, k = (y1 - y0) / h, e = 0.02;
    // flat underlay
    cuad([x0, y0, z0], [x1, y0, z0], [x1 - h, y1, zm], [x0 + h, y1, zm], 'liso', TEJA[1]);
    cuad([x0, y0, z1], [x1, y0, z1], [x1 - h, y1, zm], [x0 + h, y1, zm], 'liso', TEJA[1]);
    cuad([x0, y0, z0], [x0, y0, z1], [x0 + h, y1, zm + e], [x0 + h, y1, zm - e], 'liso', TEJA[1]);
    cuad([x1, y0, z0], [x1, y0, z1], [x1 - h, y1, zm + e], [x1 - h, y1, zm - e], 'liso', TEJA[1]);
    // raised rows of barrel tiles
    const filas = (u0, u1, P) => {
      const n = Math.round((u1 - u0) / paso), w = (u1 - u0) / n;
      const largo = u => Math.max(0.03, Math.min(u - u0, u1 - u, h));
      for (let i = 0; i < n; i++) {
        const a = u0 + i * w, b = a + w / 2, c = a + w;
        const col = TEJA[(i * 7 + (i % 3)) % 4];
        cuad(P(a, 0, 0.01), P(b, 0, 0.08), P(b, largo(b), 0.08), P(a, largo(a), 0.01), 'liso', col);
        cuad(P(b, 0, 0.08), P(c, 0, 0.01), P(c, largo(c), 0.01), P(b, largo(b), 0.08), 'liso', col);
      }
    };
    filas(x0, x1, (u, t, l) => [u, y0 + k * t + l, z0 + t]);
    filas(x0, x1, (u, t, l) => [u, y0 + k * t + l, z1 - t]);
    filas(z0, z1, (u, t, l) => [x0 + t, y0 + k * t + l, u]);
    filas(z0, z1, (u, t, l) => [x1 - t, y0 + k * t + l, u]);
    // ridge and hip caps
    caja(x0 + h - 0.1, x1 - h + 0.1, y1 - 0.08, y1 + 0.13, zm - 0.13, zm + 0.13, 'liso', CABALLETE);
    for (const [cx, sx] of [[x0, 1], [x1, -1]]) {
      for (const [cz, sz] of [[z0, 1], [z1, -1]]) {
        const A = [cx, y0 + 0.14, cz], B = [cx + sx * h, y1 + 0.13, zm];
        cuad(A, B, [B[0] + sx * 0.2, y1 + 0.05, zm], [cx + sx * 0.2, y0 + 0.06, cz], 'liso', CABALLETE);
        cuad(A, B, [B[0], y1 + 0.05, zm + sz * 0.2], [cx, y0 + 0.06, cz + sz * 0.2], 'liso', CABALLETE);
      }
    }
  }

  // opening with a low arch: rectangular window + curved glazed head + surround
  function arco(cara, c, w, y0, ys, sube, p, puerta) {
    const a0 = c - w / 2, a1 = c + w / 2, N = 8;
    ventana(cara, a0, a1, y0, ys, p, { vidrio: VID, marco: MARCO, nx: puerta ? 2 : 3, ny: puerta ? 4 : 3 });
    const yy = i => { const t = 2 * i / N - 1; return ys + sube * (1 - t * t); };
    for (let i = 0; i < N; i++) {
      const a = a0 + w * i / N, b = a0 + w * (i + 1) / N;
      const ya = yy(i), yb = yy(i + 1);
      cuad(pt(cara, a, ys, p, 0.025), pt(cara, b, ys, p, 0.025),
           pt(cara, b, yb + 0.01, p, 0.025), pt(cara, a, ya + 0.01, p, 0.025), 'vidrio', VID);
      cuad(pt(cara, a, ya, p, 0.045), pt(cara, b, yb, p, 0.045),
           pt(cara, b, yb + 0.16, p, 0.045), pt(cara, a, ya + 0.16, p, 0.045), 'liso', BLANCO);
    }
    const bloque = (u0, u1, v0, v1, o, col) => {
      if (cara === 'frente') caja(u0, u1, v0, v1, p - o, p + 0.02, 'liso', col);
      else if (cara === 'fondo') caja(u0, u1, v0, v1, p - 0.02, p + o, 'liso', col);
      else if (cara === 'izq') caja(p - o, p + 0.02, v0, v1, u0, u1, 'liso', col);
      else caja(p - 0.02, p + o, v0, v1, u0, u1, 'liso', col);
    };
    bloque(a0 - 0.15, a0, y0, ys + 0.12, 0.07, BLANCO);
    bloque(a1, a1 + 0.15, y0, ys + 0.12, 0.07, BLANCO);
    bloque(c - 0.03, c + 0.03, ys, ys + sube, 0.06, MARCO);
    if (puerta) {
      bloque(a0 + 0.06, c - 0.04, y0, y0 + 0.85, 0.06, MADERA);
      bloque(c + 0.04, a1 - 0.06, y0, y0 + 0.85, 0.06, MADERA);
    } else {
      bloque(a0 - 0.2, a1 + 0.2, y0 - 0.12, y0, 0.14, BLANCO);
    }
  }

  // ---------- main single-storey house ----------
  const X0 = 0.6, X1 = 18.2, Z0 = 0, Z1 = 20.2, H = 3.2;
  caja(X0, X1, 0, H, Z0, Z1, 'liso', CREMA);
  caja(X0 - 0.06, X1 + 0.06, 0, 0.45, Z0 - 0.06, Z1 + 0.06, 'concreto', ZOCALO);
  caja(X0 - 0.08, X1 + 0.08, 2.92, H, Z0 - 0.08, Z1 + 0.08, 'liso', BLANCO);

  // eaves board and exposed rafter tails
  caja(0.22, 18.58, H, 3.3, -0.48, 20.58, 'liso', 0xcfc6b0);
  for (let i = 0; i < 25; i++) {
    const x = 0.7 + i * 0.725;
    caja(x - 0.05, x + 0.05, 3.08, H, -0.44, 0.02, 'liso', MADERA);
  }
  for (let i = 0; i < 24; i++) {
    const z = 0.5 + i * 0.835;
    caja(0.24, 0.62, 3.08, H, z - 0.05, z + 0.05, 'liso', MADERA);
    if (z < 8.2 || z > 14.6) caja(18.18, 18.56, 3.08, H, z - 0.05, z + 0.05, 'liso', MADERA);
  }

  // two parallel tiled roofs with a valley gutter
  tejado(0.2, 18.6, -0.5, 10.0, 3.3, 5.95, 0.36);
  tejado(0.2, 18.6, 10.0, 20.6, 3.3, 5.95, 0.36);
  caja(0.25, 18.55, 3.25, 3.42, 9.88, 10.12, 'metal', 0x6d6a64);

  // main facade
  for (const c of [2.3, 5.7, 13.1, 16.5]) arco('frente', c, 1.65, 0.85, 2.15, 0.42, Z0, false);
  arco('frente', 9.4, 1.7, 0.16, 2.2, 0.45, Z0, true);
  caja(8.2, 10.6, 0, 0.15, -0.75, 0, 'concreto', 0x9a9488);

  // sides and back
  for (const c of [2.4, 6.2, 10.1, 14.0, 17.8]) arco('izq', c, 1.5, 0.85, 2.15, 0.4, X0, false);
  for (const c of [2.2, 5.0, 17.4]) arco('der', c, 1.5, 0.85, 2.15, 0.4, X1, false);
  for (const c of [2.6, 6.0, 12.8, 16.2]) arco('fondo', c, 1.5, 0.85, 2.15, 0.4, Z1, false);
  arco('fondo', 9.4, 1.5, 0.12, 2.15, 0.4, Z1, true);

  // ---------- right wing ----------
  const wy = 2.95;
  caja(18.1, 27.65, 0, wy, 8.9, 14.1, 'liso', CREMA);
  caja(18.1, 27.71, 0, 0.45, 8.84, 14.16, 'concreto', ZOCALO);
  caja(17.6, 27.98, wy, 3.03, 8.52, 14.38, 'liso', 0xcfc6b0);
  tejado(17.0, 28.0, 8.5, 14.4, 3.03, 4.5, 0.36);
  for (const c of [20.3, 23.0, 25.7]) arco('fondo', c, 1.4, 0.85, 2.05, 0.35, 14.1, false);
  arco('der', 11.5, 1.5, 0.85, 2.05, 0.35, 27.65, false);

  // ---------- white-framed glazed gable in front of the wing ----------
  const g0 = 19.2, g1 = 27.2, gm = 23.2, gz = 6.98, gb = 8.92, ye = 1.65, yr = 2.82;
  const alt = x => yr - (yr - ye) * Math.abs(x - gm) / (gm - g0);
  const VC = 0x9fb0ac, FB = 0xe3e4df;
  caja(g0, g1, 0, 0.6, gz, gb, 'liso', BLANCO);
  const n = 10, w = (g1 - g0) / n;
  for (let i = 0; i < n; i++) {
    const a = g0 + i * w, b = a + w;
    cuad([a, 0.58, gz + 0.04], [b, 0.58, gz + 0.04], [b, alt(b), gz + 0.04], [a, alt(a), gz + 0.04], 'vidrio', VC);
    cuad([a, alt(a) - 0.12, gz], [b, alt(b) - 0.12, gz], [b, alt(b) + 0.02, gz], [a, alt(a) + 0.02, gz], 'metal', FB);
  }
  for (let i = 0; i <= n; i++) {
    const x = Math.min(g1 - 0.03, Math.max(g0 + 0.03, g0 + i * w));
    caja(x - 0.03, x + 0.03, 0.58, alt(x) - 0.01, gz, gz + 0.07, 'metal', FB);
    cuad([x - 0.03, alt(x - 0.03) + 0.025, gz], [x + 0.03, alt(x + 0.03) + 0.025, gz],
         [x + 0.03, alt(x + 0.03) + 0.025, gb], [x - 0.03, alt(x - 0.03) + 0.025, gb], 'metal', FB);
  }
  caja(g0, g1, ye - 0.07, ye, gz - 0.01, gz + 0.07, 'metal', FB);
  cuad([g0, ye, gz], [gm, yr, gz], [gm, yr, gb], [g0, ye, gb], 'vidrio', VC);
  cuad([gm, yr, gz], [g1, ye, gz], [g1, ye, gb], [gm, yr, gb], 'vidrio', VC);
  ventana('izq', gz + 0.02, gb - 0.04, 0.58, ye, g0 + 0.03, { vidrio: VC, marco: FB, nx: 2 });
  ventana('der', gz + 0.02, gb - 0.04, 0.58, ye, g1 - 0.03, { vidrio: VC, marco: FB, nx: 2 });
}
