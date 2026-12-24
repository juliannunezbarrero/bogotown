export const medidas = { ancho: 11.8, fondo: 58.7, alto: 14.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xb9b7ae, PANEL = 0x8f8f89, LOSA = 0xa3a198, VERDE = 0x2f4d3d, VERDE2 = 0x263f32;
  const VID = 0x35424a, MARCO = 0xdad9d2, ZOC = 0x77756f, CUB = 0x6d706b;
  const H = 2.65, YE = H * 4, YT = 13.2, INC = 0.7;

  // cadastral outline: left side, back, right side, front
  const lote = [[1.3,1.1],[0.1,14.7],[1.2,15.7],[1.3,24.4],[0.0,34.2],[1.2,35.5],[1.2,43.4],
    [0.2,53.1],[1.3,53.9],[1.2,58.2],[8.1,58.7],[11.7,57.9],[11.8,1.0],[8.2,0.0]];
  const N = lote.length;
  const normal = (a, b) => {
    const dx = b[0] - a[0], dz = b[1] - a[1], l = Math.sqrt(dx * dx + dz * dz);
    return [-dz / l, dx / l];
  };
  const meter = (d) => lote.map((p, i) => {
    const n1 = normal(lote[(i + N - 1) % N], p), n2 = normal(p, lote[(i + 1) % N]);
    const k = d / (1 + n1[0] * n2[0] + n1[1] * n2[1]);
    return [p[0] - (n1[0] + n2[0]) * k, p[1] - (n1[1] + n2[1]) * k];
  });
  const P = meter(0.15), T = meter(0.15 + INC);

  // solid cores
  caja(1.55, 11.35, 0, YE, 1.5, 57.2, 'liso', MURO);
  caja(2.4, 10.6, YE - 0.1, YT - 0.06, 2.3, 56.6, 'liso', VERDE);

  for (let e = 0; e < N; e++) {
    const A = P[e], B = P[(e + 1) % N], C = T[e], D = T[(e + 1) % N];
    const n = normal(A, B);
    const dx = B[0] - A[0], dz = B[1] - A[1];
    const L = Math.sqrt(dx * dx + dz * dz), ux = dx / L, uz = dz / L;
    const pt = (s, y, o) => [A[0] + ux * s + n[0] * o, y, A[1] + uz * s + n[1] * o];
    const q = (s0, s1, y0, y1, o, mat, col) =>
      cuad(pt(s0, y0, o), pt(s1, y0, o), pt(s1, y1, o), pt(s0, y1, o), mat, col);

    // wall, plinth, floor lines
    q(0, L, 0, YE, 0, 'liso', MURO);
    q(0, L, 0, 0.45, 0.03, 'concreto', ZOC);
    for (let f = 1; f < 4; f++) q(0, L, f * H - 0.09, f * H + 0.09, 0.03, 'concreto', LOSA);

    // green eave and mansard slope
    q(0, L, YE - 0.28, YE + 0.06, 0.1, 'liso', VERDE2);
    cuad(pt(0, YE + 0.06, 0.1), pt(L, YE + 0.06, 0.1), pt(L, YE + 0.06, 0), pt(0, YE + 0.06, 0), 'liso', VERDE2);
    cuad(pt(0, YE - 0.28, 0.1), pt(L, YE - 0.28, 0.1), pt(L, YE - 0.28, 0), pt(0, YE - 0.28, 0), 'liso', VERDE2);
    cuad([A[0], YE, A[1]], [B[0], YE, B[1]], [D[0], YT, D[1]], [C[0], YT, C[1]], 'liso', VERDE);

    if (L < 3) continue;

    const vent = (c, w, y0, y1, montantes) => {
      const a = c - w / 2, b = c + w / 2, g = 0.07;
      q(a, b, y0, y1, 0.05, 'vidrio', VID);
      q(a - g, b + g, y1, y1 + g, 0.08, 'liso', MARCO);
      q(a - g, b + g, y0 - g, y0, 0.08, 'liso', MARCO);
      q(a - g, a, y0, y1, 0.08, 'liso', MARCO);
      q(b, b + g, y0, y1, 0.08, 'liso', MARCO);
      for (let m = 1; m <= montantes; m++) {
        const s = a + w * m / (montantes + 1);
        q(s - 0.025, s + 0.025, y0, y1, 0.08, 'liso', MARCO);
      }
    };

    const nb = Math.max(1, Math.round(L / 3.35)), paso = L / nb;
    for (let i = 0; i < nb; i++) {
      const c = (i + 0.5) * paso;
      const escalera = (e === 11 && i % 6 === 3) || (e === 13 && i === 1);
      const ancha = e >= 12 || i % 3 !== 1;
      const w = escalera ? 1.2 : (ancha ? 1.95 : 1.25);

      // vertical darker strip linking the window stack
      q(c - w / 2 - 0.07, c + w / 2 + 0.07, 0.45, YE - 0.28, 0.035, 'liso', escalera ? LOSA : PANEL);

      for (let f = 0; f < 4; f++) {
        const y = f * H;
        if (escalera && f === 0) {
          vent(c, 1.5, 0.1, 2.2, 1);
          // entrance canopy
          const y0 = 2.38, y1 = 2.54, o = 0.13;
          q(c - 1.1, c + 1.1, y0, y1, o, 'concreto', LOSA);
          cuad(pt(c - 1.1, y1, 0), pt(c + 1.1, y1, 0), pt(c + 1.1, y1, o), pt(c - 1.1, y1, o), 'concreto', LOSA);
          cuad(pt(c - 1.1, y0, 0), pt(c + 1.1, y0, 0), pt(c + 1.1, y0, o), pt(c - 1.1, y0, o), 'concreto', LOSA);
        } else {
          vent(c, w, y + 0.92, y + 2.27, ancha && !escalera ? 2 : 1);
        }
      }

      // dormer standing on the wall line, cut into the green mansard
      const dw = w / 2 + 0.28, yb = YE, yt = 12.85;
      const k = INC * (yt - yb) / (YT - YE), ym = (yb + yt) / 2;
      q(c - dw, c + dw, yb, yt, 0.02, 'liso', VERDE2);
      cuad(pt(c - dw, yt, 0.08), pt(c + dw, yt, 0.08), pt(c + dw, yt, -k), pt(c - dw, yt, -k), 'liso', VERDE);
      for (let s = -1; s <= 1; s += 2) {
        cuad(pt(c + s * dw, yb, 0.02), pt(c + s * dw, yt, 0.02),
          pt(c + s * dw, yt, -k), pt(c + s * dw, ym, -k / 2), 'liso', VERDE2);
      }
      vent(c, w, yb + 0.72, yb + 1.98, ancha && !escalera ? 2 : 1);
    }
  }

  // flat roof: strips between the left outline and the right edge
  const R0 = T[12], R1 = T[11];
  const der = (i) => {
    if (i === 0) return [R0[0], YT, R0[1]];
    if (i === 9) return [R1[0], YT, R1[1]];
    const t = (T[i][1] - R0[1]) / (R1[1] - R0[1]);
    return [R0[0] + (R1[0] - R0[0]) * t, YT, T[i][1]];
  };
  for (let i = 0; i < 9; i++) {
    cuad([T[i][0], YT, T[i][1]], [T[i + 1][0], YT, T[i + 1][1]], der(i + 1), der(i), 'concreto', CUB);
  }
  const tapa = (a, b, c) => cuad([a[0], YT, a[1]], [b[0], YT, b[1]], [c[0], YT, c[1]],
    [(a[0] + c[0]) / 2, YT, (a[1] + c[1]) / 2], 'concreto', CUB);
  tapa(T[0], T[13], T[12]);
  tapa(T[9], T[10], T[11]);

  // raised green stair heads that step the roofline
  const zs = [10.5, 29.5, 48.5];
  for (let i = 0; i < zs.length; i++) {
    const z = zs[i];
    caja(5.6, 10.3, YT - 0.1, 14.0, z - 2.3, z + 2.3, 'liso', VERDE);
    caja(5.5, 10.4, 14.0, 14.1, z - 2.4, z + 2.4, 'liso', VERDE2);
    ventana('der', z - 0.8, z + 0.8, 13.4, 13.85, 10.3, { vidrio: VID, marco: MARCO, nx: 2, ny: 1 });
    // vents beside each stair head
    caja(3.4, 4.1, YT - 0.1, 13.8, z + 3.4, z + 4.4, 'concreto', LOSA);
  }
}
