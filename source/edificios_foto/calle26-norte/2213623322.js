export const medidas = { ancho: 34.3, fondo: 73.0, alto: 32.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0x7a5444, BRICK2 = 0x6a483b, ORANGE = 0xd9682f, ORANGE2 = 0xc45a28;
  const FRAME = 0x3a3431, GLASS = 0x6f7f88, GLASSD = 0x3c474d, WHITE = 0xc9c8c2;
  const JOINT = 0x9a7a68, COPING = 0x4a3a33, ROOF = 0x77726c;
  const FH = 2.7, Y0 = 0.2, N = 10, YT = 27.2, YP = 28.2, YR = 27.4;

  // Oblique-capable wall helper: s along the wall, d outward from it
  const W = (p, q) => {
    const dx = q[0] - p[0], dz = q[1] - p[1], L = Math.sqrt(dx * dx + dz * dz);
    const u = [dx / L, dz / L], n = [dz / L, -dx / L];
    return { L, u, n, p, at: (s, y, d) => [p[0] + u[0] * s + n[0] * d, y, p[1] + u[1] * s + n[1] * d] };
  };
  const quad = (w, s0, s1, y0, y1, d, m, c) =>
    cuad(w.at(s0, y0, d), w.at(s1, y0, d), w.at(s1, y1, d), w.at(s0, y1, d), m, c);
  const slab = (w, s0, s1, y0, y1, d0, d1, m, c) => {
    quad(w, s0, s1, y0, y1, d1, m, c);
    cuad(w.at(s0, y0, d0), w.at(s0, y0, d1), w.at(s0, y1, d1), w.at(s0, y1, d0), m, c);
    cuad(w.at(s1, y0, d0), w.at(s1, y0, d1), w.at(s1, y1, d1), w.at(s1, y1, d0), m, c);
    cuad(w.at(s0, y1, d0), w.at(s1, y1, d0), w.at(s1, y1, d1), w.at(s0, y1, d1), m, c);
    cuad(w.at(s0, y0, d0), w.at(s1, y0, d0), w.at(s1, y0, d1), w.at(s0, y0, d1), m, c);
  };
  // Light window (backing frame + panes)
  const win = (w, s0, s1, y0, y1, d, nx, glass, frame) => {
    quad(w, s0, s1, y0, y1, d + 0.03, 'metal', frame);
    const g = 0.07, pw = (s1 - s0 - g) / nx;
    for (let i = 0; i < nx; i++)
      quad(w, s0 + g + i * pw, s0 + (i + 1) * pw, y0 + g, y1 - g, d + 0.055, 'vidrio', glass);
  };
  // Detailed window for the axis-aligned walls seen from the street
  const winFine = (w, s0, s1, y0, y1, d, nx, glass, frame) => {
    const a = w.at(s0, 0, d), b = w.at(s1, 0, d);
    const o = { vidrio: glass, marco: frame, nx: nx, ny: 1 };
    if (Math.abs(w.n[1]) > 0.5)
      ventana(w.n[1] < 0 ? 'frente' : 'fondo', Math.min(a[0], b[0]), Math.max(a[0], b[0]), y0, y1, a[2], o);
    else
      ventana(w.n[0] < 0 ? 'izq' : 'der', Math.min(a[2], b[2]), Math.max(a[2], b[2]), y0, y1, a[0], o);
  };
  // Orange vertical strip with one window per storey
  const strip = (w, s0, s1, nx, fine, glass) => {
    quad(w, s0, s1, Y0, YP - 0.25, 0.04, 'liso', ORANGE);
    for (let f = 0; f < N; f++) {
      const y = Y0 + f * FH;
      (fine ? winFine : win)(w, s0 + 0.08, s1 - 0.08, y + 0.88, y + 2.38, 0.04, nx, glass || GLASS, nx > 3 ? FRAME : WHITE);
    }
  };
  const fin = (w, s0, s1) => slab(w, s0, s1, 0, YP + 0.1, 0, 0.2, 'ladrillo', BRICK2);
  const wide = (w, s0, s1, fine) => {
    for (let f = 0; f < N; f++) {
      const y = Y0 + f * FH;
      (fine ? winFine : win)(w, s0, s1, y + 0.7, y + 2.4, 0, 3, f === 7 ? GLASSD : 0x9aa3a5, WHITE);
      quad(w, s0 - 0.1, s1 + 0.1, y + 0.55, y + 0.68, 0.05, 'concreto', JOINT);
    }
  };
  const small = (w, s0, s1) => {
    for (let f = 0; f < N; f++) {
      const y = Y0 + f * FH;
      win(w, s0, s1, y + 1.2, y + 2.3, 0, 1, GLASSD, FRAME);
    }
  };
  const segment = (w, s0, s1) => {
    quad(w, s0, s1, 0, YP, 0, 'ladrillo', BRICK);
    for (let k = 1; k < 5; k++) {
      const y = Y0 + k * 2 * FH;
      quad(w, s0, s1, y - 0.04, y + 0.04, 0.02, 'concreto', JOINT);
    }
    quad(w, s0, s1, 0, 0.3, 0.025, 'concreto', 0x55443c);
  };
  // Wall with an optional full-height stack of recessed loggias
  const wall = (w, rec) => {
    if (!rec) segment(w, 0, w.L);
    else {
      const a = rec[0], b = rec[1], D = -1.2;
      segment(w, 0, a);
      segment(w, b, w.L);
      quad(w, a, b, 0, YT + 0.2, D, 'liso', ORANGE2);
      for (const s of [a, b])
        cuad(w.at(s, 0, D), w.at(s, 0, 0), w.at(s, YP, 0), w.at(s, YP, D), 'ladrillo', BRICK2);
      quad(w, a, b, YT - 0.25, YP, 0, 'liso', ORANGE);
      for (let f = 0; f < N; f++) {
        const y = Y0 + f * FH;
        slab(w, a, b, y - 0.2, y, D, 0.05, 'concreto', 0x8b5a42);
        slab(w, a, b, y - 0.1, y + 0.8, -0.08, 0.12, 'liso', ORANGE);
        quad(w, a, b, y + 0.95, y + 1.01, 0.05, 'metal', FRAME);
        win(w, a + 0.3, b - 0.3, y + 0.05, y + 2.25, D, 2, GLASSD, FRAME);
      }
    }
    slab(w, 0, w.L, YP, YP + 0.1, -0.2, 0.06, 'metal', COPING);
  };
  // Projecting balconies on the oblique right-hand walls
  const balconies = (w, a, b) => {
    quad(w, a, b, Y0, YP - 0.3, 0.03, 'liso', ORANGE2);
    for (let f = 0; f < N; f++) {
      const y = Y0 + f * FH;
      win(w, a + 0.3, b - 0.3, y + 0.1, y + 2.35, 0.03, 4, GLASSD, FRAME);
      slab(w, a, b, y - 0.18, y, 0, 1.0, 'concreto', 0x8a6350);
      slab(w, a, b, y, y + 0.6, 0.88, 1.0, 'ladrillo', BRICK);
      for (const s of [a, b])
        cuad(w.at(s, y, 0), w.at(s, y, 1), w.at(s, y + 0.6, 1), w.at(s, y + 0.6, 0), 'ladrillo', BRICK2);
      if (f >= 8) { // glazed-in top balconies
        const pw = (b - a) / 4;
        for (let i = 0; i < 4; i++)
          quad(w, a + i * pw + 0.05, a + (i + 1) * pw - 0.05, y + 0.6, y + 2.45, 0.95, 'vidrio', GLASS);
        for (let i = 0; i <= 4; i++)
          quad(w, Math.max(a, a + i * pw - 0.05), Math.min(b, a + i * pw + 0.05), y + 0.6, y + 2.52, 0.96, 'metal', WHITE);
        for (const s of [a, b])
          cuad(w.at(s, y + 0.6, 0), w.at(s, y + 0.6, 0.95), w.at(s, y + 2.52, 0.95), w.at(s, y + 2.52, 0), 'vidrio', GLASS);
      } else {
        quad(w, a, b, y + 0.95, y + 1.02, 0.95, 'metal', FRAME);
        for (let i = 0; i <= 4; i++) {
          const s = a + 0.03 + (b - a - 0.06) * i / 4;
          quad(w, s - 0.03, s + 0.03, y + 0.6, y + 1.0, 0.94, 'metal', FRAME);
        }
      }
    }
    slab(w, a, b, YT, YT + 0.25, 0, 1.0, 'concreto', 0x8a6350);
  };

  // Plan
  const A = [0.3, 9.0], B = [21.7, 1.6], C = [21.7, 13.1], D = [32.7, 13.1], E = [26.7, 21.75];
  const F = [26.7, 48.0], G = [32.35, 56.5], H = [21.3, 56.5], I = [22.1, 72.2], J = [11.9, 60.9];
  const K = [0.8, 51.0], L = [17.0, 51.0], M = [17.0, 18.5], Q = [0.3, 18.5];

  // Solid core of the spine
  caja(17.1, 26.6, 0, 27.3, 13.2, 47.9, 'ladrillo', BRICK);
  caja(17.1, 21.2, 0, 27.3, 47.9, 56.4, 'ladrillo', BRICK);

  // Roof slabs
  const roof = (a, b, c, d) =>
    cuad([a[0], YR, a[1]], [b[0], YR, b[1]], [c[0], YR, c[1]], [d[0], YR, d[1]], 'concreto', ROOF);
  roof(A, B, [21.7, 18.5], Q);
  roof(C, D, E, [21.7, 21.75]);
  techo(17, 21.7, 18.5, 21.75, YR, 'concreto', ROOF);
  techo(17, 26.7, 21.75, 48, YR, 'concreto', ROOF);
  techo(17, 21.3, 48, 51, YR, 'concreto', ROOF);
  roof([21.3, 48], F, G, H);
  roof(K, [21.3, 51], H, J);
  roof(J, H, [(H[0] + I[0]) / 2, (H[1] + I[1]) / 2], I);

  // Oblique main facade: window strip at the left, large blank brick wall
  const ab = W(A, B);
  wall(ab);
  strip(ab, 0.45, 3.2, 2, false);
  fin(ab, 3.3, 4.5);
  strip(ab, 4.6, 5.3, 1, false, GLASSD);
  fin(ab, 5.4, 6.1);
  win(ab, 14.6, 17.4, 1.0, 2.5, 0, 3, GLASS, WHITE);
  quad(ab, 18.9, 20.3, 0, 2.9, 0.04, 'liso', ORANGE);
  win(ab, 19.1, 20.1, 0.05, 2.2, 0.04, 1, GLASSD, FRAME);
  slab(ab, 18.7, 20.5, 2.9, 3.05, 0, 0.2, 'concreto', JOINT);

  // Right side of the front wing
  const bc = W(B, C);
  wall(bc, [8.1, 10.7]);
  strip(bc, 0.2, 2.3, 2, true);
  fin(bc, 2.45, 3.8);
  strip(bc, 3.95, 5.9, 2, true);
  fin(bc, 6.05, 7.6);

  // Set-back front-facing wall with the wide living-room windows
  const cd = W(C, D);
  wall(cd);
  strip(cd, 0.15, 1.4, 1, true, GLASSD);
  fin(cd, 1.5, 2.7);
  wide(cd, 3.0, 6.1, true);
  strip(cd, 6.7, 8.2, 2, true);

  // Oblique right walls with balconies
  const de = W(D, E);
  wall(de);
  balconies(de, 1.5, 8.2);
  const fg = W(F, G);
  wall(fg);
  balconies(fg, 2.0, 8.7);

  // Right side of the spine
  const ef = W(E, F);
  wall(ef);
  strip(ef, 1.0, 3.0, 2, false);
  fin(ef, 3.2, 4.4);
  wide(ef, 5.0, 8.0, false);
  strip(ef, 9.0, 10.6, 2, false);
  fin(ef, 11.0, 12.1);
  strip(ef, 12.3, 14.0, 2, false);
  fin(ef, 14.2, 15.3);
  strip(ef, 15.7, 17.3, 2, false);
  wide(ef, 18.2, 21.2, false);
  fin(ef, 21.8, 23.0);
  strip(ef, 23.2, 25.2, 2, false);

  // Rear wing
  const gh = W(G, H);
  wall(gh);
  strip(gh, 2.8, 4.3, 2, false);
  wide(gh, 4.9, 8.0, false);
  fin(gh, 8.3, 9.5);
  strip(gh, 9.6, 10.9, 1, false, GLASSD);
  const hi = W(H, I);
  wall(hi, [0.9, 3.5]);
  fin(hi, 4.0, 5.5);
  strip(hi, 5.7, 7.7, 2, false);
  fin(hi, 7.9, 9.2);
  strip(hi, 9.4, 11.5, 2, false);
  const ij = W(I, J);
  wall(ij);
  strip(ij, 4.0, 6.2, 2, false);
  fin(ij, 6.4, 7.6);
  strip(ij, 7.8, 9.8, 2, false);
  small(ij, 12.0, 12.7);
  const jk = W(J, K);
  wall(jk);
  small(jk, 2.4, 3.1);
  strip(jk, 5.0, 7.0, 2, false);
  fin(jk, 9.7, 10.9);
  strip(jk, 11.1, 13.7, 2, false);

  // Left courtyard: ribbon windows meeting at the inner corners
  const kl = W(K, L);
  wall(kl);
  small(kl, 8.5, 9.2);
  fin(kl, 9.8, 10.5);
  strip(kl, 10.7, 14.9, 5, false);
  strip(kl, 15.0, 16.1, 1, false, GLASSD);
  const lm = W(L, M);
  wall(lm);
  strip(lm, 1.0, 5.0, 5, false);
  fin(lm, 5.3, 6.9);
  strip(lm, 7.3, 10.3, 2, false);
  fin(lm, 10.6, 12.0);
  strip(lm, 15.2, 17.3, 2, false);
  fin(lm, 20.5, 21.9);
  strip(lm, 22.2, 25.2, 2, false);
  fin(lm, 25.6, 27.2);
  strip(lm, 27.5, 31.5, 5, false);
  const mq = W(M, Q);
  wall(mq);
  strip(mq, 0.1, 1.2, 1, false, GLASSD);
  strip(mq, 1.3, 5.5, 5, false);
  fin(mq, 5.7, 6.4);
  small(mq, 7.0, 7.7);

  // Left end of the front wing, with stacked orange loggias
  const qa = W(Q, A);
  wall(qa, [3.6, 6.0]);
  slab(qa, 6.3, 7.3, 0, YP + 0.1, 0, 0.12, 'ladrillo', BRICK2);

  // Rooftop machine rooms, vents and antennas
  const machine = (x0, x1, z0, z1, h) => {
    caja(x0, x1, YR, h, z0, z1, 'ladrillo', BRICK);
    caja(x0 - 0.1, x1 + 0.1, h, h + 0.15, z0 - 0.1, z1 + 0.1, 'concreto', COPING);
    ventana('frente', x1 - 2.4, x1 - 1.2, h - 1.6, h - 0.5, z0, { vidrio: GLASSD, marco: FRAME });
    ventana('der', z0 + 1.5, z0 + 2.7, h - 1.6, h - 0.5, x1, { vidrio: GLASSD, marco: FRAME });
    pano('izq', z0 + 1, z0 + 2, YR, YR + 2.1, x0 - 0.02, 'metal', FRAME);
  };
  machine(18.0, 25.8, 19.5, 28.5, 31.0);
  machine(18.0, 25.8, 42.0, 50.0 - 2.2, 31.0);
  caja(18.6, 18.72, 31.1, 32.6, 20.0, 20.12, 'metal', FRAME);
  caja(19.6, 19.72, 31.1, 32.2, 20.4, 20.52, 'metal', FRAME);
  caja(28.0, 28.12, YR, 30.2, 14.6, 14.72, 'metal', FRAME);
  caja(27.2, 28.8, YR, 28.7, 15.0, 16.6, 'ladrillo', BRICK2);
  caja(12.0, 13.4, YR, 28.7, 11.0, 12.4, 'ladrillo', BRICK2);
  caja(12.5, 13.9, YR, 28.7, 54.0, 55.4, 'ladrillo', BRICK2);
}
