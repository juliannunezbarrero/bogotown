export const medidas = { ancho: 39, fondo: 26.3, alto: 27 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BEIGE = 0x9c8468, BEIGE2 = 0x8b765e, BLANCO = 0xe6e6e3, BLANCO2 = 0xd6d6d3;
  const VID = 0x6a7276, MARCO = 0x4a4a48, BRONCE = 0x3b302b, MBR = 0x6a5f58, GRIS = 0x8d8c88;
  const C = 0.9703, S = 0.2419, H0 = 3, HP = 2.9, N = 7, D = 16;
  const YT = H0 + HP * N;   // 23.3
  const YC = YT + 0.6;      // top of the concrete crown

  // Each wing is swept back from the central glazed core
  const alas = [
    { d: -1, ox: 21.2, L: 10.0, B: 5.8 },
    { d: 1, ox: 29.2, L: 9.6, B: 5.3 }
  ];
  const P = (w, u, y, v) => [w.ox + w.d * (C * u - S * v), y, S * u + C * v];

  function box(w, u0, u1, y0, y1, v0, v1, m, c){
    const a = P(w, u0, y0, v0), b = P(w, u1, y0, v0), e = P(w, u1, y0, v1), f = P(w, u0, y0, v1);
    const A = P(w, u0, y1, v0), B = P(w, u1, y1, v0), E = P(w, u1, y1, v1), F = P(w, u0, y1, v1);
    cuad(a, b, B, A, m, c);
    cuad(b, e, E, B, m, c);
    cuad(e, f, F, E, m, c);
    cuad(f, a, A, F, m, c);
    cuad(A, B, E, F, m, c);
    cuad(a, b, e, f, m, c);
  }

  // Window on any vertical plane; f(a, y, o) gives the point offset outward by o
  function win(f, a0, a1, y0, y1, nx, ny, vid, mar, g){
    const q = (p0, p1, r0, r1, o, m, c) =>
      cuad(f(p0, r0, o), f(p1, r0, o), f(p1, r1, o), f(p0, r1, o), m, c);
    q(a0, a1, y0, y1, 0.025, 'vidrio', vid);
    q(a0, a1, y0, y0 + g, 0.05, 'metal', mar);
    q(a0, a1, y1 - g, y1, 0.05, 'metal', mar);
    q(a0, a0 + g, y0, y1, 0.05, 'metal', mar);
    q(a1 - g, a1, y0, y1, 0.05, 'metal', mar);
    for (let i = 1; i < nx; i++){
      const a = a0 + (a1 - a0) * i / nx;
      q(a - g / 2, a + g / 2, y0, y1, 0.05, 'metal', mar);
    }
    for (let j = 1; j < ny; j++){
      const y = y0 + (y1 - y0) * j / ny;
      q(a0, a1, y - g / 2, y + g / 2, 0.05, 'metal', mar);
    }
  }

  const vf = y => 0.1 + y * 0.1017; // battered front edge of the concrete fins

  for (const w of alas){
    const L = w.L, B = w.B;
    const frente = v => (a, y, o) => P(w, a, y, v - o);
    const fuera = u => (a, y, o) => P(w, u + o, y, a);
    const dentro = u => (a, y, o) => P(w, u - o, y, a);
    const atras = (a, y, o) => P(w, a, y, D + o);

    // Ground floor, set back under the wing
    box(w, 0.2, L - 0.2, 0, H0, 1.5, D - 0.1, 'concreto', BEIGE2);
    win(frente(1.5), 1.8, B - 0.4, 0.9, 2.5, 3, 1, VID, MARCO, 0.07);
    win(frente(1.5), B + 0.3, L - 0.8, 0.9, 2.5, 3, 1, VID, MARCO, 0.07);
    for (let i = 0; i < 3; i++)
      win(fuera(L - 0.2), 3 + i * 4, 5.2 + i * 4, 1.1, 2.4, 2, 1, VID, MARCO, 0.07);

    // Seven storeys, each one stepping slightly back
    for (let k = 0; k < N; k++){
      const y0 = H0 + HP * k, y1 = y0 + HP, ys = y0 + 1.45, v = 0.9 + 0.295 * k;
      const top = k === N - 1;
      box(w, 0.1, L, y0, y1, v + 0.15, D, 'liso', BLANCO2);
      box(w, 1.3, B, y0, ys, v, v + 0.3, 'liso', BLANCO);
      win(frente(v + 0.15), 1.4, B - 0.1, ys, y1 - 0.12, 3, 1, VID, MARCO, 0.07);

      // Projecting corner bay; on the top storey only its parapet (terrace)
      box(w, B, L + 0.1, y0, ys - (top ? 0.35 : 0), v - 0.9, v + 1.9, 'liso', BLANCO);
      if (!top){
        box(w, B + 0.12, L, ys, y1, v - 0.75, v + 0.2, 'liso', BLANCO2);
        win(frente(v - 0.75), B + 0.17, L - 0.05, ys, y1 - 0.08, 3, 1, VID, MARCO, 0.07);
        win(dentro(B + 0.12), v - 0.7, v + 0.1, ys, y1 - 0.08, 1, 1, VID, MARCO, 0.06);
        win(fuera(L), v - 0.7, v + 1.8, ys, y1 - 0.08, 2, 1, VID, MARCO, 0.07);
      } else {
        const yr = ys - 0.35;
        win(frente(v + 0.15), B + 0.2, L - 0.3, yr, y1 - 0.12, 3, 1, VID, MARCO, 0.07);
        box(w, B, L + 0.1, yr + 0.5, yr + 0.56, v - 0.88, v - 0.82, 'metal', MARCO);
        box(w, L + 0.02, L + 0.08, yr + 0.5, yr + 0.56, v - 0.88, v + 0.2, 'metal', MARCO);
        for (let i = 0; i <= 6; i++){
          const u = B + 0.05 + (L - B) * i / 6;
          box(w, u - 0.025, u + 0.025, yr, yr + 0.5, v - 0.88, v - 0.83, 'metal', MARCO);
        }
      }

      // Outer side: white bays behind the concrete pier
      box(w, L - 0.1, L + 0.4, y0, ys, 7.2, 11.4, 'liso', BLANCO);
      box(w, L - 0.1, L + 0.28, ys, y1, 7.3, 11.3, 'liso', BLANCO2);
      win(fuera(L + 0.28), 7.4, 11.2, ys, y1 - 0.08, 3, 1, VID, MARCO, 0.07);
      win(fuera(L), 12.4, 14.8, ys, y1 - 0.2, 2, 1, VID, MARCO, 0.07);

      // Back
      const n = 3, paso = (L - 1) / n;
      for (let i = 0; i < n; i++)
        win(atras, 0.8 + paso * i, 0.8 + paso * i + paso - 0.6, y0 + 1.1, y1 - 0.25, 2, 1, VID, MARCO, 0.07);

      // Narrow slits in the splayed concrete wall beside the core
      win(dentro(-0.05), 3.3, 3.7, y0 + 1.0, y1 - 0.2, 1, 1, 0x2c2e30, MARCO, 0.05);
      const f = dentro(-0.05);
      cuad(f(3.3, y0 + 0.35, 0.03), f(3.7, y0 + 0.35, 0.03), f(3.7, y0 + 1.0, 0.03), f(3.3, y0 + 1.0, 0.03), 'liso', BLANCO);
    }

    // Side concrete pier
    box(w, L - 0.3, L + 0.3, 0, YC, 5.0, 6.4, 'concreto', BEIGE);

    // Battered concrete fin framing the core
    {
      const a = -0.05, b = 1.3, vb = 6;
      const p = (u, y, v) => P(w, u, y, v);
      cuad(p(a, 0, vf(0)), p(b, 0, vf(0)), p(b, YC, vf(YC)), p(a, YC, vf(YC)), 'concreto', BEIGE);
      cuad(p(a, 0, vf(0)), p(a, 0, vb), p(a, YC, vb), p(a, YC, vf(YC)), 'concreto', BEIGE);
      cuad(p(b, 0, vf(0)), p(b, 0, vb), p(b, YC, vb), p(b, YC, vf(YC)), 'concreto', BEIGE);
      cuad(p(a, YC, vf(YC)), p(b, YC, vf(YC)), p(b, YC, vb), p(a, YC, vb), 'concreto', BEIGE);
    }

    // Roof edge and roof surface
    box(w, 0.1, L + 0.1, YT, YC - 0.02, 2.6, D + 0.05, 'concreto', BEIGE);
    cuad(P(w, 1.5, YC + 0.01, 3), P(w, L - 0.3, YC + 0.01, 3), P(w, L - 0.3, YC + 0.01, D - 0.3), P(w, 1.5, YC + 0.01, D - 0.3), 'concreto', GRIS);
  }

  // Central core
  caja(22.3, 28.1, 0, YC - 0.05, 4.9, 14, 'concreto', BEIGE2);
  const yg0 = 3.6, yg1 = 21.3;
  ventana('frente', 23.8, 26.6, yg0, yg1, 3.7, { vidrio: BRONCE, marco: MBR, grosor: 0.07, saliente: 0.05, nx: 3, ny: 14 });
  const faceta = (x0, z0, x1, z1) => {
    const l = Math.sqrt((x1 - x0) * (x1 - x0) + (z1 - z0) * (z1 - z0));
    const nx = (z1 - z0) / l, nz = -(x1 - x0) / l;
    win((a, y, o) => [x0 + (x1 - x0) * a + nx * o, y, z0 + (z1 - z0) * a + nz * o],
      0, 1, yg0, yg1, 2, 14, BRONCE, MBR, 0.05);
  };
  faceta(22.1, 4.65, 23.8, 3.7);
  faceta(26.6, 3.7, 28.3, 4.65);
  // Pale floor lines behind the curtain wall
  for (let k = 1; k < N; k++){
    const y = H0 + HP * k;
    pano('frente', 23.8, 26.6, y - 0.09, y + 0.09, 3.64, 'liso', 0x8a7d72);
  }

  // Faceted concrete crown over the glass
  const cr = [[22.0, 4.45], [23.7, 3.45], [26.7, 3.45], [28.4, 4.45]];
  for (let i = 0; i < 3; i++){
    const a = cr[i], b = cr[i + 1];
    cuad([a[0], yg1 - 0.1, a[1]], [b[0], yg1 - 0.1, b[1]], [b[0], YC, b[1]], [a[0], YC, a[1]], 'concreto', BEIGE);
  }
  for (const y of [yg1 - 0.1, YC]){
    cuad([22.0, y, 4.45], [23.7, y, 3.45], [26.7, y, 3.45], [28.4, y, 4.45], 'concreto', BEIGE);
    cuad([22.0, y, 4.45], [28.4, y, 4.45], [28.4, y, 5.1], [22.0, y, 5.1], 'concreto', BEIGE);
  }

  // Entrance: white fascia with the number, slanted glass canopy, recessed doors
  caja(21.5, 28.9, 2.8, 3.6, 0.9, 4.95, 'liso', BLANCO2);
  aviso('frente', 23.7, 26.7, 2.9, 3.5, 0.87, '78-41', { fondo: 0xd6d6d3, tinta: 0x222222 });
  inclinado(21.6, 28.8, 3.6, 0.95, 5.3, 3.68, 'vidrio', 0x4a4a4c);
  for (let i = 0; i <= 6; i++){
    const x = 21.7 + i * 1.16;
    inclinado(x - 0.04, x + 0.04, 3.63, 0.93, 5.33, 3.66, 'metal', MBR);
  }
  ventana('frente', 22.6, 27.8, 0.05, 2.75, 4.9, { vidrio: 0x2f3234, marco: MARCO, nx: 5, ny: 1 });

  // Rooftop volume and antenna
  caja(22.2, 28.2, YT, 25.2, 7.5, 13, 'liso', BLANCO2);
  caja(22.0, 28.4, 25.2, 25.35, 7.3, 13.2, 'concreto', GRIS);
  caja(23.0, 23.06, 25.3, 27, 8, 8.06, 'metal', MARCO);
  caja(22.5, 23.56, 26.7, 26.74, 8, 8.05, 'metal', MARCO);
  caja(22.7, 23.36, 26.3, 26.34, 8, 8.05, 'metal', MARCO);

  // Low concrete annex on the left
  caja(0.3, 13.5, 0, 3, 3.6, 18.5, 'concreto', BEIGE);
  caja(0.2, 13.5, 3, 3.18, 3.5, 18.6, 'concreto', BEIGE2);
  techo(0.6, 11, 4, 18.2, 3.2, 'concreto', GRIS);
  pano('frente', 2.2, 6.2, 0, 2.4, 3.56, 'metal', 0xb9b8b2);
  for (let j = 1; j < 6; j++)
    pano('frente', 2.2, 6.2, j * 0.4 - 0.02, j * 0.4 + 0.02, 3.53, 'metal', 0x85847f);
  aviso('frente', 8.6, 10.2, 1.7, 2.3, 3.56, '78-43', { fondo: 0x9c8468, tinta: 0x2a2520 });
}
