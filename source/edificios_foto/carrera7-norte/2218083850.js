export const medidas = { ancho: 8.4, fondo: 17.9, alto: 9.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ROJO = 0xa5443c, ROJO_OSC = 0x7c322d, BLANCO = 0xe4e4e0, LADR = 0xa8765a;
  const LADR2 = 0x9c6a50, CONC = 0x9b968c, VID = 0x46535c, CHAPA = 0x6b625b, OSC = 0x3a3634;
  const H1 = 2.7, H2 = 5.4;
  const roofY = z => 8.2 + 0.05 * z;

  // Oblique wall frame: s runs along the wall, d is the outward offset
  const cara = (ax, az, bx, bz) => {
    const L = Math.sqrt((bx - ax) * (bx - ax) + (bz - az) * (bz - az));
    const ux = (bx - ax) / L, uz = (bz - az) / L;
    const P = (s, y, d) => [ax + ux * s + uz * d, y, az + uz * s - ux * d];
    const plano = (s0, s1, y0, y1, d, m, c) =>
      cuad(P(s0, y0, d), P(s1, y0, d), P(s1, y1, d), P(s0, y1, d), m, c);
    const bloque = (s0, s1, y0, y1, d0, d1, m, c) => {
      plano(s0, s1, y0, y1, d1, m, c);
      cuad(P(s0, y0, d0), P(s0, y0, d1), P(s0, y1, d1), P(s0, y1, d0), m, c);
      cuad(P(s1, y0, d1), P(s1, y0, d0), P(s1, y1, d0), P(s1, y1, d1), m, c);
      cuad(P(s0, y1, d1), P(s1, y1, d1), P(s1, y1, d0), P(s0, y1, d0), m, c);
      cuad(P(s0, y0, d0), P(s1, y0, d0), P(s1, y0, d1), P(s0, y0, d1), m, c);
    };
    const vent = (s0, s1, y0, y1, d, nx, ny, col) => {
      const g = 0.07;
      plano(s0, s1, y0, y1, d + 0.025, 'vidrio', VID);
      bloque(s0, s1, y0, y0 + g, d, d + 0.07, 'liso', col);
      bloque(s0, s1, y1 - g, y1, d, d + 0.07, 'liso', col);
      bloque(s0, s0 + g, y0, y1, d, d + 0.07, 'liso', col);
      bloque(s1 - g, s1, y0, y1, d, d + 0.07, 'liso', col);
      for (let i = 1; i < nx; i++) {
        const s = s0 + (s1 - s0) * i / nx;
        bloque(s - 0.025, s + 0.025, y0, y1, d, d + 0.06, 'liso', col);
      }
      for (let j = 1; j < ny; j++) {
        const y = y0 + (y1 - y0) * j / ny;
        bloque(s0, s1, y - 0.025, y + 0.025, d, d + 0.06, 'liso', col);
      }
    };
    return { L, P, plano, bloque, vent };
  };

  const F = cara(0, 4.5, 8.4, 0);
  const B = cara(8.4, 16.65, 1.4, 17.75);
  const L = F.L;

  // Solid cores
  caja(1.4, 8.3, 0, H2, 4.6, 16.6, 'ladrillo', LADR2);
  caja(1.4, 8.3, H2, 8.2, 6.1, 16.6, 'ladrillo', LADR2);

  // ---------- Ground floor, main facade ----------
  const g0 = 5.1, g1 = 8.8, gh = 2.4, gd = -0.9;
  F.plano(0, g0, 0, H1, 0, 'liso', ROJO);
  F.plano(g1, L, 0, H1, 0, 'liso', ROJO);
  F.plano(g0, g1, gh, H1, 0, 'liso', ROJO);
  // Recessed entrance behind the white gate
  F.plano(g0, g1, 0, gh, gd, 'liso', ROJO_OSC);
  cuad(F.P(g0, 0, 0), F.P(g0, 0, gd), F.P(g0, gh, gd), F.P(g0, gh, 0), 'liso', ROJO_OSC);
  cuad(F.P(g1, 0, 0), F.P(g1, 0, gd), F.P(g1, gh, gd), F.P(g1, gh, 0), 'liso', ROJO_OSC);
  cuad(F.P(g0, gh, 0), F.P(g1, gh, 0), F.P(g1, gh, gd), F.P(g0, gh, gd), 'liso', CONC);
  cuad(F.P(g0, 0.03, 0), F.P(g1, 0.03, 0), F.P(g1, 0.03, gd), F.P(g0, 0.03, gd), 'concreto', CONC);
  F.vent(5.4, 6.9, 0.8, 2.1, gd, 2, 1, BLANCO);
  F.vent(7.3, 8.3, 0.03, 2.1, gd, 2, 2, BLANCO);
  // White gate
  const nb = 28;
  for (let i = 0; i <= nb; i++) {
    const s = g0 + 0.03 + (g1 - g0 - 0.06) * i / nb;
    const w = i % 7 === 0 ? 0.04 : 0.017;
    F.bloque(Math.max(g0, s - w), Math.min(g1, s + w), 0, gh, -0.04, 0.03, 'metal', BLANCO);
  }
  [0.08, 1.1, 1.95, gh - 0.08].forEach(y =>
    F.bloque(g0, g1, y - 0.035, y + 0.035, -0.04, 0.045, 'metal', BLANCO));
  // White door with a glazed transom
  F.bloque(2.95, 4.1, 0, 2.35, 0, 0.05, 'metal', BLANCO);
  F.bloque(3.05, 3.5, 0.12, 1.7, 0.05, 0.075, 'metal', 0xd2d3d0);
  F.bloque(3.55, 4.0, 0.12, 1.7, 0.05, 0.075, 'metal', 0xd2d3d0);
  F.plano(3.05, 4.0, 1.82, 2.25, 0.06, 'vidrio', VID);
  F.bloque(3.85, 3.91, 0.95, 1.1, 0.07, 0.11, 'metal', OSC);
  // Window with security bars
  F.vent(0.65, 2.15, 0.85, 2.2, 0, 2, 1, BLANCO);
  for (let i = 1; i < 10; i++) {
    const s = 0.65 + 0.15 * i;
    F.bloque(s - 0.012, s + 0.012, 0.85, 2.2, 0.07, 0.095, 'metal', BLANCO);
  }
  F.bloque(0.55, 2.25, 0.77, 0.85, 0, 0.12, 'concreto', BLANCO);
  // Plinth
  F.bloque(0.06, 2.95, 0, 0.35, 0, 0.04, 'liso', ROJO_OSC);
  F.bloque(4.1, g0, 0, 0.35, 0, 0.04, 'liso', ROJO_OSC);
  F.bloque(g1, L, 0, 0.35, 0, 0.04, 'liso', ROJO_OSC);

  // ---------- Second floor, projecting slightly ----------
  const v = 0.4;
  F.plano(0, L, H1, H2, 0, 'liso', ROJO);
  F.bloque(0.22, L, H1, H2, 0, v, 'liso', ROJO);
  F.bloque(0.26, L, H1, H1 + 0.16, v, v + 0.05, 'liso', ROJO_OSC);
  F.bloque(0.26, L, H2 - 0.18, H2, v, v + 0.07, 'liso', BLANCO);
  [[0.8, 2.2], [3.05, 4.45], [5.3, 6.7], [7.5, 8.9]].forEach(w => {
    F.vent(w[0], w[1], 3.6, 4.85, v, 2, 1, BLANCO);
    F.plano(w[0], w[1], 4.5, 4.53, v + 0.065, 'liso', BLANCO);
    F.bloque(w[0] - 0.08, w[1] + 0.08, 3.51, 3.6, v, v + 0.12, 'liso', BLANCO);
  });

  // ---------- Terrace and white balustrade ----------
  cuad([0, H2 + 0.01, 4.5], [8.4, H2 + 0.01, 0], [8.4, H2 + 0.01, 16.65], [1.385, H2 + 0.01, 17.75], 'concreto', CONC);
  F.bloque(0.24, L, H2, H2 + 0.12, 0.24, v, 'liso', BLANCO);
  F.bloque(0.24, L, 6.2, 6.32, 0.22, v + 0.02, 'liso', BLANCO);
  const nbal = 52;
  for (let i = 0; i <= nbal; i++) {
    const s = 0.33 + (L - 0.42) * i / nbal;
    const w = i % 13 === 0 ? 0.09 : 0.035;
    F.bloque(s - w, s + w, H2 + 0.12, 6.2, 0.27, 0.37, 'liso', BLANCO);
  }

  // ---------- Set-back brick third floor ----------
  const q = -1.4, sL = -0.572, sR = 8.78;
  const a = F.P(sL, H2, q), b = F.P(sR, H2, q);
  cuad(a, b, [b[0], roofY(b[2]), b[2]], [a[0], roofY(a[2]), a[2]], 'ladrillo', LADR);
  F.bloque(0.1, 8.6, H2, 5.95, q, q + 0.05, 'liso', ROJO);
  F.vent(0.6, 2.8, 6.15, 7.6, q, 3, 1, BLANCO);
  F.bloque(3.7, 4.65, H2, 7.6, q, q + 0.07, 'metal', BLANCO);
  F.plano(3.8, 4.55, 6.4, 7.45, q + 0.08, 'vidrio', VID);
  F.vent(5.5, 7.9, 6.15, 7.6, q, 3, 1, BLANCO);
  F.bloque(0.1, 8.6, 7.72, 7.92, q, q + 0.06, 'concreto', CONC);

  // ---------- Right side: exposed brick party wall ----------
  cuad([8.36, 0, 0.03], [8.36, 0, 16.65], [8.36, H2, 16.65], [8.36, H2, 0.03], 'ladrillo', LADR);
  cuad([8.36, H2, b[2]], [8.36, H2, 16.65], [8.36, roofY(16.65), 16.65], [8.36, roofY(b[2]), b[2]], 'ladrillo', LADR);
  [H1, H2].forEach(y => caja(8.28, 8.4, y - 0.22, y, 0.1, 16.6, 'concreto', CONC));
  caja(8.28, 8.4, 7.9, 8.1, 1.65, 16.6, 'concreto', CONC);
  [1.65, 5.4, 9.15, 12.9, 16.35].forEach(z => {
    caja(8.27, 8.4, 0, 8.2, z, z + 0.25, 'concreto', CONC);
  });

  // ---------- Left side: oblique party wall ----------
  cuad([0, 0, 4.5], [1.385, 0, 17.75], [1.385, H2, 17.75], [0, H2, 4.5], 'ladrillo', LADR2);
  cuad([a[0], H2, a[2]], [1.385, H2, 17.75], [1.385, roofY(17.75), 17.75], [a[0], roofY(a[2]), a[2]], 'ladrillo', LADR2);

  // ---------- Back ----------
  cuad([8.4, 0, 16.65], [1.385, 0, 17.75], [1.385, roofY(17.75), 17.75], [8.4, roofY(16.65), 16.65], 'ladrillo', LADR2);
  for (let f = 0; f < 3; f++) {
    const y = f * 2.7;
    B.vent(0.9, 2.5, y + 1.0, y + 2.2, 0, 2, 1, BLANCO);
    if (f === 0) {
      B.bloque(3.3, 4.2, 0, 2.15, 0, 0.05, 'metal', BLANCO);
    } else {
      B.vent(3.4, 4.1, y + 1.4, y + 2.2, 0, 1, 1, BLANCO);
    }
    B.vent(4.9, 6.4, y + 1.0, y + 2.2, 0, 2, 1, BLANCO);
    if (f > 0) B.bloque(0.1, B.L - 0.05, y - 0.2, y, 0, 0.05, 'concreto', CONC);
  }

  // ---------- Sheet-metal roof covering the terrace ----------
  const R = (x, z, e) => [x, roofY(z) + e, z];
  cuad(R(0, 4.5, 0), R(8.4, 0, 0), R(8.4, 16.65, 0), R(1.385, 17.75, 0), 'metal', CHAPA);
  const c0 = F.P(0.22, 0, v), c1 = F.P(L, 0, v);
  cuad(R(0, 4.5, 0), R(8.4, 0, 0), R(c1[0], c1[2], 0), R(c0[0], c0[2], 0), 'metal', CHAPA);
  cuad(R(c0[0], c0[2], -0.16), R(c1[0], c1[2], -0.16), R(c1[0], c1[2], 0.02), R(c0[0], c0[2], 0.02), 'metal', OSC);
  // Raised seams of the roofing
  for (let i = 1; i < 14; i++) {
    const x = i * 0.6;
    const z0 = 4.5 - x * 4.5 / 8.4;
    const z1 = x < 1.4 ? 4.6 + (x / 1.4) * 13 : 17.75 - (x - 1.385) * 1.1 / 7.015;
    cuad(R(x, z0, 0), R(x, z1 - 0.05, 0), R(x, z1 - 0.05, 0.06), R(x, z0, 0.06), 'metal', i % 3 ? 0x7a6e65 : 0x7d5442);
  }
  // Posts and rafters of the terrace cover
  for (let i = 0; i < 5; i++) {
    const s = 0.35 + i * (L - 0.75) / 4;
    const p = F.P(s, 0, 0.2);
    F.bloque(s - 0.04, s + 0.04, H2, roofY(p[2]) - 0.01, 0.14, 0.22, 'metal', OSC);
    const f0 = F.P(s, 0, v), f1 = F.P(Math.min(s, sR - 0.1), 0, q);
    cuad(R(f0[0], f0[2], -0.14), R(f1[0], f1[2], -0.14), R(f1[0], f1[2], 0), R(f0[0], f0[2], 0), 'metal', OSC);
  }

  // ---------- Taller brick stair volume on the right ----------
  caja(5.7, 8.36, 8.0, 9.5, 4.4, 8.6, 'ladrillo', LADR);
  caja(5.6, 8.4, 9.5, 9.62, 4.3, 8.7, 'concreto', CONC);
  ventana('frente', 6.3, 7.7, 8.65, 9.3, 4.4, { vidrio: VID, marco: BLANCO, nx: 2 });
  ventana('izq', 5.8, 7.0, 8.75, 9.3, 5.7, { vidrio: VID, marco: BLANCO, nx: 2 });
  inclinado(5.6, 8.4, 9.64, 4.3, 9.74, 8.7, 'metal', CHAPA);
  cuad([5.6, 9.62, 8.7], [8.4, 9.62, 8.7], [8.4, 9.74, 8.7], [5.6, 9.74, 8.7], 'metal', CHAPA);
}
