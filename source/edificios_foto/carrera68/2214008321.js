export const medidas = { ancho: 15.1, fondo: 38.1, alto: 13.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xbfc0bb, MURO2 = 0xd2d2cc, OCRE = 0xb79d70, MADERA = 0x7b6049;
  const VERDE = 0x3c5444, VERDE2 = 0x2c3d33, BLANCO = 0xe4e4de, OSCURO = 0x3a3e40;
  const VID = 0x54626a, ZOC = 0x565c64;
  const H = 2.45, YM = 9.8, YT = 12.6;
  const X0 = 0.12, X1 = 12.0, Z0 = 0, Z1 = 37.8;
  const TX0 = 1.0, TX1 = 11.3, TZ0 = 0.9, TZ1 = 37.0;

  // ---------- main volume ----------
  caja(X0, X1, 0, YM, Z0, Z1, 'ladrillo', MURO);
  pano('frente', X0, X1, 0, 0.18, -0.02, 'liso', ZOC);
  pano('izq', Z0, Z1, 0, 0.18, X0 - 0.02, 'liso', ZOC);
  pano('fondo', X0, X1, 0, 0.18, Z1 + 0.02, 'liso', ZOC);

  // ---------- mansard roof ----------
  caja(0.02, 12.08, YM - 0.14, YM + 0.02, -0.1, 37.9, 'liso', VERDE2);
  cuad([X0, YM, Z0], [X1, YM, Z0], [TX1, YT, TZ0], [TX0, YT, TZ0], 'ladrillo', VERDE);
  cuad([X1, YM, Z1], [X0, YM, Z1], [TX0, YT, TZ1], [TX1, YT, TZ1], 'ladrillo', VERDE);
  cuad([X0, YM, Z1], [X0, YM, Z0], [TX0, YT, TZ0], [TX0, YT, TZ1], 'ladrillo', VERDE);
  cuad([X1, YM, Z0], [X1, YM, Z1], [TX1, YT, TZ1], [TX1, YT, TZ0], 'ladrillo', VERDE);
  techo(TX0, TX1, TZ0, TZ1, YT, 'concreto', 0x6d716c);
  caja(4.8, 7.4, YT - 0.05, 13.1, 17.5, 20.5, 'concreto', 0x8c8f8a);

  // ---------- front projecting ochre bay ----------
  const B0 = 3.9, B1 = 8.4, BZ = -0.9;
  caja(B0, B1, 2.9, YM, BZ, 0.05, 'ladrillo', OCRE);
  caja(B0 - 0.12, B1 + 0.12, 2.5, 2.95, BZ - 0.12, 0.05, 'liso', MADERA);
  pano('frente', B0 - 0.12, B1 + 0.12, 2.86, 2.95, BZ - 0.135, 'liso', 0x9a8060);
  // roof of the bay, pushed forward from the main mansard
  caja(B0 - 0.08, B1 + 0.08, YM - 0.14, YM + 0.02, BZ - 0.1, 0, 'liso', VERDE2);
  cuad([B0, YM, BZ], [B1, YM, BZ], [B1 - 0.2, YT, -0.1], [B0 + 0.2, YT, -0.1], 'ladrillo', VERDE);
  cuad([B0, YM, BZ], [B0, YM, 0], [B0 + 0.2, YT, TZ0], [B0 + 0.2, YT, -0.1], 'ladrillo', VERDE);
  cuad([B1, YM, BZ], [B1, YM, 0], [B1 - 0.2, YT, TZ0], [B1 - 0.2, YT, -0.1], 'ladrillo', VERDE);
  techo(B0 + 0.2, B1 - 0.2, -0.1, TZ0, YT, 'concreto', 0x6d716c);

  // ---------- front windows ----------
  const persiana = { vidrio: 0x465058, marco: OSCURO, grosor: 0.05, ny: 5 };
  ventana('frente', 3.1, 3.65, 1.0, 2.15, 0, persiana);
  for (let f = 0; f < 4; f++) {
    const y = f * H;
    ventana('frente', 9.5, 10.05, y + 1.0, y + 2.15, 0, persiana);
    if (f > 0) {
      ventana('frente', 4.4, 4.9, y + 1.0, y + 2.1, BZ, persiana);
      ventana('frente', 6.0, 7.6, y + 0.8, y + 2.15, BZ, { vidrio: VID, marco: BLANCO, nx: 2 });
    }
  }
  // service pipes on the front wall
  caja(X0, B0 - 0.12, 2.55, 2.61, -0.06, 0.02, 'metal', 0x4c5b52);
  caja(B1 + 0.12, X1, 2.55, 2.61, -0.06, 0.02, 'metal', 0x4c5b52);

  // front dormers
  caja(2.85, 3.6, 10.7, 12.05, 0.25, 0.95, 'liso', VERDE2);
  ventana('frente', 2.95, 3.5, 10.8, 11.95, 0.25, { vidrio: VID, marco: OSCURO, grosor: 0.06 });
  caja(5.8, 7.0, 10.7, 12.05, -0.65, 0.2, 'liso', VERDE2);
  ventana('frente', 5.9, 6.9, 10.8, 11.95, -0.65, { vidrio: VID, marco: OSCURO, grosor: 0.06, nx: 2 });
  caja(9.4, 10.15, 10.7, 12.05, 0.25, 0.95, 'liso', VERDE2);
  ventana('frente', 9.5, 10.05, 10.8, 11.95, 0.25, { vidrio: VID, marco: OSCURO, grosor: 0.06 });

  // ---------- left side: mirrored apartment modules ----------
  const izq = [
    [1.3, 1.9, 0], [3.4, 4.9, 1], [6.3, 7.8, 1], [9.4, 10.0, 0],
    [11.4, 12.9, 1], [14.3, 15.8, 1], [17.3, 17.9, 0], [20.0, 20.6, 0],
    [22.1, 23.6, 1], [25.0, 26.5, 1], [27.9, 28.5, 0],
    [30.1, 31.6, 1], [33.0, 34.5, 1], [36.0, 36.6, 0]
  ];
  for (let f = 0; f < 4; f++) {
    const y = f * H;
    for (const w of izq) {
      if (w[2]) ventana('izq', w[0], w[1], y + 0.85, y + 2.15, X0, { vidrio: VID, marco: BLANCO, grosor: 0.06, nx: 2 });
      else ventana('izq', w[0], w[1], y + 1.05, y + 2.15, X0, { vidrio: 0x465058, marco: OSCURO, grosor: 0.05 });
    }
  }
  // dormers on the left slope
  for (const w of izq) {
    if (!w[2]) continue;
    caja(0.38, 1.05, 10.65, 12.05, w[0] - 0.1, w[1] + 0.1, 'liso', VERDE2);
    ventana('izq', w[0], w[1], 10.75, 11.95, 0.38, { vidrio: VID, marco: BLANCO, grosor: 0.06, nx: 2 });
  }

  // ---------- right side: oblique sawtooth bays ----------
  // point on an oblique wall a->b (z increasing), moved outward by "o"
  const punto = (a, b, t, y, o) => {
    const dx = b[0] - a[0], dz = b[1] - a[1], l = Math.sqrt(dx * dx + dz * dz);
    return [a[0] + dx * t + dz / l * o, y, a[1] + dz * t - dx / l * o];
  };
  const plano = (a, b, t0, t1, y0, y1, o, mat, col) =>
    cuad(punto(a, b, t0, y0, o), punto(a, b, t1, y0, o), punto(a, b, t1, y1, o), punto(a, b, t0, y1, o), mat, col);
  const ventObl = (a, b, c, ancho, y0, y1, hojas) => {
    const dx = b[0] - a[0], dz = b[1] - a[1], l = Math.sqrt(dx * dx + dz * dz);
    const t0 = c - ancho / 2 / l, t1 = c + ancho / 2 / l, m = 0.07 / l;
    plano(a, b, t0, t1, y0, y1, 0.025, 'liso', BLANCO);
    const paso = (t1 - t0 - m) / hojas;
    for (let i = 0; i < hojas; i++) {
      plano(a, b, t0 + m + i * paso, t0 + (i + 1) * paso, y0 + 0.07, y1 - 0.07, 0.045, 'vidrio', VID);
    }
  };
  const dientes = [
    [[12.0, 2.7], [14.9, 3.75], [12.0, 8.2]],
    [[12.0, 8.2], [14.9, 11.75], [12.0, 12.7]],
    [[12.0, 24.0], [14.95, 25.15], [12.0, 28.5]],
    [[12.0, 28.5], [14.9, 30.6], [12.0, 34.0]]
  ];
  for (const d of dientes) {
    const A = d[0], B = d[1], C = d[2];
    for (const par of [[A, B], [B, C]]) {
      const a = par[0], b = par[1];
      const dx = b[0] - a[0], dz = b[1] - a[1], l = Math.sqrt(dx * dx + dz * dz);
      plano(a, b, 0, 1, 0, YM, 0, 'ladrillo', MURO2);
      plano(a, b, 0, 1, 0, 0.18, 0.015, 'liso', ZOC);
      plano(a, b, 0, 1, YM - 0.14, YM + 0.02, 0.03, 'liso', VERDE2);
      for (let f = 0; f < 4; f++) {
        const y = f * H;
        if (l > 4) {
          ventObl(a, b, 0.3, 1.6, y + 0.75, y + 2.15, 2);
          ventObl(a, b, 0.72, 1.2, y + 0.75, y + 2.15, 2);
        } else {
          ventObl(a, b, 0.5, 1.2, y + 0.85, y + 2.15, 2);
        }
      }
    }
    // sloped green crown of each bay
    const At = [TX1, YT, A[1] + 0.35], Bt = [B[0] - 0.8, YT, B[1] + (C[1] - B[1] > B[1] - A[1] ? 0.3 : -0.3)], Ct = [TX1, YT, C[1] - 0.35];
    cuad([A[0], YM, A[1]], [B[0], YM, B[1]], Bt, At, 'ladrillo', VERDE);
    cuad([B[0], YM, B[1]], [C[0], YM, C[1]], Ct, Bt, 'ladrillo', VERDE);
    cuad(At, Bt, Ct, [TX1, YT, (At[2] + Ct[2]) / 2], 'concreto', 0x6d716c);
  }

  // flat stretches of the right side
  const der = [[14.0, 15.4, 1], [16.3, 16.9, 0], [19.9, 20.5, 0], [21.4, 22.8, 1], [35.2, 36.6, 1]];
  for (let f = 0; f < 4; f++) {
    const y = f * H;
    ventana('der', 0.8, 1.4, y + 1.0, y + 2.15, X1, persiana);
    for (const w of der) {
      if (w[2]) ventana('der', w[0], w[1], y + 0.85, y + 2.15, X1, { vidrio: VID, marco: BLANCO, nx: 2 });
      else ventana('der', w[0], w[1], y + 1.05, y + 2.15, X1, { vidrio: 0x465058, marco: OSCURO, grosor: 0.05 });
    }
    // stairwell windows above the entrance
    if (f > 0) ventana('der', 17.7, 19.1, y + 0.4, y + 1.8, X1, { vidrio: VID, marco: BLANCO, nx: 2, ny: 2 });
  }
  pano('der', X0 - 0.1, 2.7, 0, 0.18, X1 + 0.02, 'liso', ZOC);
  pano('der', 12.7, 17.5, 0, 0.18, X1 + 0.02, 'liso', ZOC);
  pano('der', 19.3, 24.0, 0, 0.18, X1 + 0.02, 'liso', ZOC);
  // entrance with canopy
  ventana('der', 17.5, 19.3, 0, 2.2, X1, { vidrio: VID, marco: OSCURO, grosor: 0.09, nx: 2 });
  caja(X1 - 0.02, 13.1, 2.3, 2.48, 17.2, 19.6, 'concreto', 0xa9aaa4);
  // dormers on the right slope
  for (const z of [14.0, 17.7, 21.4, 35.0]) {
    caja(11.25, 11.76, 10.65, 12.05, z - 0.1, z + 1.5, 'liso', VERDE2);
    ventana('der', z, z + 1.4, 10.75, 11.95, 11.76, { vidrio: VID, marco: BLANCO, grosor: 0.06, nx: 2 });
  }

  // ---------- back facade ----------
  for (let f = 0; f < 4; f++) {
    const y = f * H;
    ventana('fondo', 1.8, 3.2, y + 0.85, y + 2.15, Z1, { vidrio: VID, marco: BLANCO, nx: 2 });
    ventana('fondo', 5.7, 6.3, y + 1.05, y + 2.15, Z1, { vidrio: 0x465058, marco: OSCURO, grosor: 0.05 });
    ventana('fondo', 8.8, 10.2, y + 0.85, y + 2.15, Z1, { vidrio: VID, marco: BLANCO, nx: 2 });
  }
  for (const x of [2.0, 8.8]) {
    caja(x - 0.1, x + 1.3, 10.65, 12.05, 36.95, 37.56, 'liso', VERDE2);
    ventana('fondo', x, x + 1.2, 10.75, 11.95, 37.56, { vidrio: VID, marco: BLANCO, grosor: 0.06, nx: 2 });
  }
}
