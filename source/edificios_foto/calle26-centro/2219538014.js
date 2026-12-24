export const medidas = { ancho: 9.5, fondo: 19.4, alto: 16.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0x9f5c43, BRICK2 = 0x8f523d, BAND = 0xa0968a, FRAME = 0xc3c1b8;
  const GLASS = 0x8b979c, SLATE = 0x4b4e5b, WHITE = 0xd3d6d6, STEEL = 0x8b9093;
  const PAR = 15.0;

  // Footprint, slightly inside the lot so that trims stay within it
  const P = [[4.85, 0.1], [0.2, 11.5], [0.78, 19.15], [9.4, 18.1], [9.4, 0.1]];
  const S = P.map((a, i) => {
    const b = P[(i + 1) % 5];
    const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.sqrt(dx * dx + dz * dz);
    return { a, L, ux: dx / L, uz: dz / L, nx: -dz / L, nz: dx / L };
  });
  // Segments: 0 oblique left, 1 rear left, 2 back, 3 right party wall, 4 front
  const pt = (g, s, y, o) => [g.a[0] + g.ux * s + g.nx * o, y, g.a[1] + g.uz * s + g.nz * o];
  const q = (g, s0, s1, y0, y1, o, mat, col) =>
    cuad(pt(g, s0, y0, o), pt(g, s1, y0, o), pt(g, s1, y1, o), pt(g, s0, y1, o), mat, col);
  // Raised block on any wall
  const pr = (g, s0, s1, y0, y1, o, mat, col) => {
    q(g, s0, s1, y0, y1, o, mat, col);
    cuad(pt(g, s0, y1, 0), pt(g, s1, y1, 0), pt(g, s1, y1, o), pt(g, s0, y1, o), mat, col);
    cuad(pt(g, s0, y0, 0), pt(g, s1, y0, 0), pt(g, s1, y0, o), pt(g, s0, y0, o), mat, col);
    cuad(pt(g, s0, y0, 0), pt(g, s0, y0, o), pt(g, s0, y1, o), pt(g, s0, y1, 0), mat, col);
    cuad(pt(g, s1, y0, 0), pt(g, s1, y0, o), pt(g, s1, y1, o), pt(g, s1, y1, 0), mat, col);
  };
  const win = (g, s0, s1, y0, y1, n, transom) => {
    const t = 0.07, o = 0.06;
    q(g, s0, s1, y0, y1, 0.02, 'vidrio', GLASS);
    pr(g, s0, s1, y0, y0 + t, o, 'metal', FRAME);
    pr(g, s0, s1, y1 - t, y1, o, 'metal', FRAME);
    pr(g, s0, s0 + t, y0, y1, o, 'metal', FRAME);
    pr(g, s1 - t, s1, y0, y1, o, 'metal', FRAME);
    for (let i = 1; i < n; i++) {
      const m = s0 + (s1 - s0) * i / n;
      pr(g, m - 0.025, m + 0.025, y0, y1, 0.05, 'metal', FRAME);
    }
    if (transom) pr(g, s0, s1, y1 - 0.47, y1 - 0.42, 0.05, 'metal', FRAME);
    pr(g, s0 - 0.06, s1 + 0.06, y0 - 0.08, y0, 0.09, 'concreto', BAND);
  };

  // Main volume
  caja(4.95, 9.35, 0, PAR - 0.1, 0.2, 17.9, 'ladrillo', BRICK);
  S.forEach((g, i) => {
    q(g, 0, g.L, 0, 2.9, 0, 'concreto', i === 4 ? SLATE : 0x83807a);
    q(g, 0, g.L, 2.9, PAR, 0, 'ladrillo', i === 2 || i === 3 ? BRICK2 : BRICK);
  });

  // Slab bands on the street sides and back
  const bands = [2.9, 5.6, 8.3, 11.0, 13.7];
  [0, 1, 2, 4].forEach(k => {
    const g = S[k];
    bands.forEach((y, i) => {
      const o = i === 0 ? 0.13 : 0.07;
      pr(g, -0.03, g.L + (k === 2 ? 0 : 0.03), y - 0.12, y + 0.12, k === 4 ? Math.min(o, 0.1) : o, 'concreto', BAND);
    });
    pr(g, 0, g.L, PAR - 0.1, PAR, 0.05, 'concreto', 0x8c8479);
  });
  pr(S[3], 0, S[3].L, PAR - 0.1, PAR, 0.05, 'concreto', 0x8c8479);

  // Four upper floors: window heads sit right below each band
  for (let f = 0; f < 4; f++) {
    const top = bands[f + 1] - 0.14, sill = top - 1.55;
    if (f === 0) {
      ventana('frente', 6.65, 8.65, sill, top, 0.1, { vidrio: 0x5d666a, marco: 0xaaa9a3, nx: 8, ny: 3 });
    } else {
      ventana('frente', 6.65, 8.65, sill, top, 0.1, { vidrio: GLASS, marco: FRAME, nx: 4, ny: 2 });
    }
    caja(6.55, 8.75, sill - 0.09, sill, 0.0, 0.15, 'concreto', BAND);

    win(S[0], 1.7, 2.8, top - 1.2, top - 0.05, 2, false);
    win(S[0], 4.2, 6.3, sill, top, 3, true);
    win(S[0], 7.5, 8.7, top - 1.2, top - 0.05, 2, false);
    win(S[0], 9.8, 11.8, sill, top, 3, true);
    win(S[1], 1.4, 3.4, sill, top, 3, true);
    win(S[1], 5.0, 6.1, top - 1.2, top - 0.05, 2, false);
    win(S[2], 1.4, 3.2, sill, top, 3, true);
    win(S[2], 5.4, 7.2, sill, top, 3, true);
  }

  // Ground floor on the side street: roller shutters with graffiti
  const shutter = (g, s0, s1, col) => {
    q(g, s0, s1, 0, 2.45, 0.02, 'metal', col);
    for (let y = 0.35; y < 2.4; y += 0.35) q(g, s0, s1, y, y + 0.03, 0.03, 'metal', 0x5a5b60);
    pr(g, s0 - 0.08, s0, 0, 2.5, 0.07, 'metal', 0x55565a);
    pr(g, s1, s1 + 0.08, 0, 2.5, 0.07, 'metal', 0x55565a);
    pr(g, s0 - 0.08, s1 + 0.08, 2.45, 2.65, 0.1, 'metal', 0x6b6c70);
  };
  shutter(S[0], 0.7, 3.3, 0x8a8596);
  shutter(S[0], 4.1, 6.7, 0x918f93);
  shutter(S[0], 7.6, 8.6, 0x5d4f49);
  shutter(S[0], 9.4, 11.9, 0x8d8a86);
  shutter(S[1], 0.9, 3.4, 0x858790);
  shutter(S[1], 4.4, 6.8, 0x8f8c88);
  const tag = (g, s, y, w, h, k, col) =>
    cuad(pt(g, s, y, 0.045), pt(g, s + w, y + k * 0.4, 0.045), pt(g, s + w + k, y + h, 0.045), pt(g, s + k, y + h - k * 0.3, 0.045), 'liso', col);
  const inks = [0x6d5790, 0xc9c6cc, 0x4f8295, 0x8d4f78, 0x39353f, 0x74904f];
  [0.85, 4.25, 9.55].forEach((s, j) => {
    for (let i = 0; i < 5; i++) {
      tag(S[0], s + i * 0.45, 0.5 + (i % 2) * 0.3, 0.27, 1.0 + (i % 3) * 0.15, 0.13, inks[(i + j * 2) % 6]);
    }
  });
  for (let i = 0; i < 4; i++) tag(S[1], 1.05 + i * 0.5, 0.6, 0.3, 1.0, 0.13, inks[(i + 1) % 6]);

  // Main street ground floor: dark slate wall, metal door and pale lettering
  pano('frente', 5.15, 6.15, 0, 2.3, 0.07, 'metal', 0x3c3e48);
  caja(5.05, 5.15, 0, 2.4, 0.03, 0.15, 'metal', 0x686a72);
  caja(6.15, 6.25, 0, 2.4, 0.03, 0.15, 'metal', 0x686a72);
  caja(5.05, 6.25, 2.3, 2.4, 0.03, 0.15, 'metal', 0x686a72);
  caja(4.9, 9.4, 0, 0.25, 0.06, 0.2, 'concreto', 0x3e4048);
  for (let i = 0; i < 6; i++) {
    const x = 6.55 + i * 0.45;
    pano('frente', x, x + 0.07, 1.35, 1.85, 0.07, 'liso', 0xb9bac2);
    pano('frente', x + 0.24, x + 0.31, 1.35, 1.85, 0.07, 'liso', 0xb9bac2);
    pano('frente', x, x + 0.31, 1.79, 1.85, 0.065, 'liso', 0xb9bac2);
    if (i % 2 === 0) pano('frente', x, x + 0.31, 1.35, 1.41, 0.065, 'liso', 0xb9bac2);
  }

  // Glazed rooftop terrace
  const HL = 16.4, HR = 16.1;
  const F = S[4];
  const hy = s => HR + (HL - HR) * s / F.L;
  cuad(pt(F, 0, PAR, 0), pt(F, F.L, PAR, 0), pt(F, F.L, HL, 0), pt(F, 0, HR, 0), 'vidrio', 0xb4c0c5);
  for (let i = 0; i <= 6; i++) {
    const s = 0.03 + (F.L - 0.06) * i / 6;
    pr(F, s - 0.03, s + 0.03, PAR, hy(s) - 0.02, 0.05, 'metal', WHITE);
  }
  [0.35, 0.7].forEach(t => {
    const y0 = PAR + (HR - PAR) * t, y1 = PAR + (HL - PAR) * t;
    cuad(pt(F, 0, y0, 0.055), pt(F, F.L, y1, 0.055), pt(F, F.L, y1 + 0.045, 0.055), pt(F, 0, y0 + 0.045, 0.055), 'metal', WHITE);
  });
  cuad(pt(F, 0, HR - 0.12, 0.06), pt(F, F.L, HL - 0.12, 0.06), pt(F, F.L, HL, 0.06), pt(F, 0, HR, 0.06), 'metal', STEEL);
  cuad(pt(F, 0, HR, 0), pt(F, F.L, HL, 0), pt(F, F.L, HL, 0.06), pt(F, 0, HR, 0.06), 'metal', STEEL);

  [[0, 10], [1, 6]].forEach(([k, n]) => {
    const g = S[k];
    q(g, 0, g.L, PAR, HL, 0, 'vidrio', 0xaebbc0);
    for (let i = 0; i <= n; i++) {
      const s = 0.04 + (g.L - 0.08) * i / n;
      pr(g, s - 0.04, s + 0.04, PAR, HL, 0.05, 'metal', WHITE);
    }
    pr(g, 0, g.L, PAR + 0.38, PAR + 0.44, 0.05, 'metal', WHITE);
    pr(g, -0.03, g.L + 0.03, HL - 0.13, HL, 0.11, 'metal', 0x5f6365);
  });
  // Back and party side of the terrace: light sheeting
  const B = S[2], R = S[3];
  cuad(pt(B, 0, PAR, 0), pt(B, B.L, PAR, 0), pt(B, B.L, HR, 0), pt(B, 0, HL, 0), 'metal', 0xa9adad);
  q(R, 0, R.L, PAR, HR, 0, 'metal', 0xa9adad);
  for (let i = 0; i <= 12; i++) {
    const s = 0.04 + (R.L - 0.08) * i / 12;
    q(R, s - 0.03, s + 0.03, PAR, HR, 0.03, 'metal', WHITE);
  }

  // Light, gently pitched roof following the irregular footprint
  const p0 = [P[0][0], HL, P[0][1]], p1 = [P[1][0], HL, P[1][1]], p2 = [P[2][0], HL, P[2][1]];
  const p3 = [P[3][0], HR, P[3][1]], p4 = [P[4][0], HR, P[4][1]], m = [9.4, HR, 11.5];
  cuad(p4, p0, p1, m, 'metal', 0x9da3a5);
  cuad(m, p1, p2, p3, 'metal', 0x9da3a5);
  // Roof vent near the front
  caja(6.6, 7.05, 16.0, 16.8, 1.2, 1.65, 'metal', 0x3d3f42);
  caja(6.52, 7.13, 16.8, 16.9, 1.12, 1.73, 'metal', 0x4a4c4f);
}
