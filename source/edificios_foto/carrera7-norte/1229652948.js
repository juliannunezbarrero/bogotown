// The photos show two different-looking buildings: a glazed one with dark brick piers and
// concrete bands (2 and 4), and a red brick one with blue sloped skylights (1 and 3).
// Both are represented here: the first as the oblique front volume, the second as the rear wing.
// The lowest level is hidden by the hoarding, and total heights and unseen sides are inferred.
export const medidas = { ancho: 24.3, fondo: 29.5, alto: 19.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const DARK = 0x514a4a, DARK2 = 0x433d3e, CONC = 0xa39d90, CONC2 = 0x8b867b;
  const GLASS = 0x40536b, FRAME = 0x232a35, RED = 0x9a5138, RED2 = 0x87452f;
  const BLUE = 0x456796, RIB = 0xb4c3d4, GREY = 0x77756f;

  // ---------- Oblique front volume ----------
  const A = [0.41, 10.48], B = [13.30, 0.78], C = [20.61, 9.96], D = [15.6, 13.9], E = [4.2, 15.5];
  const ROOF = 17.1;

  // Helper for an oblique wall running P -> Q, with its outward normal
  const wall = (P, Q) => {
    const dx = Q[0] - P[0], dz = Q[1] - P[1];
    const L = Math.sqrt(dx * dx + dz * dz);
    const ux = dx / L, uz = dz / L, nx = uz, nz = -ux;
    const pt = (a, y, o) => [P[0] + ux * a + nx * o, y, P[1] + uz * a + nz * o];
    const face = (a0, a1, y0, y1, o, m, c) =>
      cuad(pt(a0, y0, o), pt(a1, y0, o), pt(a1, y1, o), pt(a0, y1, o), m, c);
    const block = (a0, a1, y0, y1, o0, o1, m, c) => {
      face(a0, a1, y0, y1, o1, m, c);
      cuad(pt(a0, y0, o0), pt(a0, y0, o1), pt(a0, y1, o1), pt(a0, y1, o0), m, c);
      cuad(pt(a1, y0, o0), pt(a1, y0, o1), pt(a1, y1, o1), pt(a1, y1, o0), m, c);
      cuad(pt(a0, y1, o0), pt(a1, y1, o0), pt(a1, y1, o1), pt(a0, y1, o1), m, c);
      cuad(pt(a0, y0, o0), pt(a1, y0, o0), pt(a1, y0, o1), pt(a0, y0, o1), m, c);
    };
    return { L, face, block };
  };

  const W1 = wall(A, B), W2 = wall(B, C), W3 = wall(C, D), W4 = wall(D, E), W5 = wall(E, A);
  for (const w of [W1, W2, W3, W4, W5]) w.face(0, w.L, 0, ROOF, 0, 'ladrillo', DARK);

  // Roof, parapets and plant room
  const M = [(D[0] + E[0]) / 2, (D[1] + E[1]) / 2];
  const up = (p) => [p[0], ROOF, p[1]];
  cuad(up(A), up(B), up(C), up(D), 'concreto', GREY);
  cuad(up(A), up(D), up(M), up(E), 'concreto', GREY);
  for (const w of [W3, W4, W5]) w.block(0, w.L, ROOF - 0.1, ROOF + 0.6, -0.25, 0.04, 'concreto', CONC2);
  caja(9.5, 14, ROOF, 19.5, 7, 11, 'concreto', CONC2);
  pano('frente', 11, 12, ROOF + 0.1, 19.1, 6.97, 'metal', 0x4b4f55);

  const mainFace = (w, ext, nGround) => {
    const L = w.L;
    // Glazed ground level
    w.block(0, L, 0, 0.4, 0, 0.12, 'concreto', CONC2);
    w.face(0, L, 0.4, 4.5, 0.03, 'vidrio', GLASS);
    for (let i = 0; i <= nGround; i++) {
      const c = 0.05 + (L - 0.1) * i / nGround;
      w.block(c - 0.05, c + 0.05, 0.4, 4.5, 0, 0.14, 'metal', FRAME);
    }
    for (const y of [0.4, 1.0, 2.75, 4.38]) w.block(0, L, y, y + 0.1, 0, 0.11, 'metal', FRAME);

    // Double concrete ledge: recessed lower band and projecting slab
    w.block(0, L + ext * 0.28, 4.5, 5.05, 0, 0.28, 'concreto', CONC2);
    w.block(0, L + ext * 0.5, 5.05, 5.7, 0, 0.5, 'concreto', CONC);

    // Upper storeys: wide windows between stepped brick piers
    const mid = L / 2, pw = 1.1;
    const bays = [[1, mid - pw], [mid + pw, L - 1]];
    for (let f = 0; f < 3; f++) {
      const y0 = 5.7 + f * 3.8, y1 = y0 + 3.2;
      for (const [a0, a1] of bays) {
        w.face(a0, a1, y0, y1, 0.03, 'vidrio', GLASS);
        const n = Math.max(2, Math.round((a1 - a0) / 2));
        for (let i = 0; i <= n; i++) {
          const c = a0 + 0.04 + (a1 - a0 - 0.08) * i / n;
          w.block(c - 0.04, c + 0.04, y0, y1, 0, 0.12, 'metal', FRAME);
        }
        w.block(a0, a1, y0, y0 + 0.1, 0, 0.12, 'metal', FRAME);
        w.block(a0, a1, y0 + 0.8, y0 + 0.94, 0, 0.16, 'metal', FRAME);
        w.block(a0, a1, y1 - 0.1, y1, 0, 0.12, 'metal', FRAME);
        // Concrete band above each window
        w.block(a0, a1, y1, y0 + 3.8, 0, 0.24, 'concreto', CONC);
      }
    }
    w.block(0, 1, 5.7, ROOF, 0, 0.3, 'ladrillo', DARK);
    w.block(L - 1, L + ext * 0.3, 5.7, ROOF, 0, 0.3, 'ladrillo', DARK);
    w.block(mid - pw, mid + pw, 5.7, ROOF, 0, 0.26, 'ladrillo', DARK2);
    w.block(mid - pw + 0.1, mid - 0.3, 5.7, ROOF, 0.26, 0.4, 'ladrillo', DARK);
    w.block(mid + 0.3, mid + pw - 0.1, 5.7, ROOF, 0.26, 0.4, 'ladrillo', DARK);
    // Floodlight on the ledge
    w.block(mid - 0.35, mid + 0.35, 5.7, 5.98, 0.2, 0.5, 'metal', 0x17181b);
    // Top cornice
    w.block(0, L + ext * 0.45, ROOF - 0.1, ROOF + 0.6, -0.25, 0.45, 'concreto', CONC);
  };
  mainFace(W1, 1, 10);
  mainFace(W2, 0, 7);

  // Entrance on the main oblique face
  const e0 = W1.L * 0.5 - 0.95, e1 = e0 + 1.9;
  W1.block(e0, e1, 0, 2.75, 0, 0.17, 'metal', FRAME);
  W1.face(e0 + 0.1, e0 + 0.9, 0.1, 2.6, 0.19, 'vidrio', 0x5a6f84);
  W1.face(e0 + 1.0, e1 - 0.1, 0.1, 2.6, 0.19, 'vidrio', 0x5a6f84);

  // Secondary sides of the front volume
  for (const w of [W3, W5]) {
    for (let f = 0; f < 4; f++) {
      const y = f === 0 ? 1.4 : 5.7 + (f - 1) * 3.8 + 0.8;
      for (let i = 0; i < 2; i++) {
        const c = w.L * (i ? 0.72 : 0.28);
        w.block(c - 0.65, c + 0.65, y, y + 1.8, 0, 0.03, 'metal', FRAME);
        w.face(c - 0.57, c + 0.57, y + 0.08, y + 1.72, 0.05, 'vidrio', GLASS);
      }
    }
    w.block(0, w.L, 5.1, 5.7, 0, 0.05, 'concreto', CONC);
  }
  for (let i = 0; i < 3; i++) {
    const c = W4.L * (0.2 + 0.3 * i);
    W4.block(c - 0.9, c + 0.9, 13.9, 15.9, 0, 0.05, 'metal', FRAME);
    W4.face(c - 0.8, c + 0.8, 14, 15.8, 0.07, 'vidrio', GLASS);
  }

  // ---------- Red brick rear wing ----------
  const H = 10.5, HT = 13.5, ZS = 19.8, ZR = 24.2;
  caja(6, 17.2, 0, H, 14.2, 15.6, 'ladrillo', RED);
  caja(4.2, 17.2, 0, H, 15.5, 29.1, 'ladrillo', RED);
  caja(17.2, 24, 0, H, 19.6, 29.1, 'ladrillo', RED);
  caja(21.4, 24, 0, H - 1.5, 17.6, 19.6, 'ladrillo', RED2);
  caja(4.2, 24, H, HT, ZR, 29.1, 'ladrillo', RED);
  techo(4.4, 23.8, ZR + 0.2, 28.9, HT + 0.02, 'concreto', GREY);
  techo(4.4, 17, 15.7, ZS - 0.1, H + 0.02, 'concreto', GREY);
  caja(4.2, 24, HT, HT + 0.35, ZR, ZR + 0.3, 'metal', 0x3a3e46);
  caja(4.2, 24, HT, HT + 0.35, 28.85, 29.1, 'concreto', CONC2);

  // Blue sloped skylights separated by inclined brick fins
  const nb = 4, fw = 0.6, step = (24 - 4.2 - fw) / nb;
  for (let i = 0; i <= nb; i++) {
    const x0 = 4.2 + i * step, x1 = x0 + fw;
    for (const x of [x0, x1])
      cuad([x, H, ZS], [x, H, ZR], [x, HT + 0.35, ZR], [x, H + 0.5, ZS], 'ladrillo', RED2);
    pano('frente', x0, x1, H, H + 0.5, ZS, 'ladrillo', RED2);
    inclinado(x0, x1, H + 0.5, ZS, HT + 0.35, ZR, 'ladrillo', RED);
    if (i < nb) {
      const s0 = x1, s1 = x0 + step;
      inclinado(s0, s1, H + 0.02, ZS, HT, ZR, 'vidrio', BLUE);
      for (let k = 0; k <= 9; k++) {
        const c = s0 + 0.06 + (s1 - s0 - 0.12) * k / 9;
        inclinado(c - 0.05, c + 0.05, H + 0.06, ZS, HT + 0.04, ZR, 'metal', RIB);
      }
    }
  }
  caja(20.2, 20.7, HT, HT + 1.5, 25, 25.5, 'metal', 0x3a3e46);

  // Rear wing windows
  const op = { vidrio: GLASS, marco: FRAME, nx: 2 };
  for (let f = 0; f < 3; f++) {
    const y0 = f * 3.5 + 1.0, y1 = y0 + 1.7;
    for (let i = 0; i < 6; i++) {
      const c = 5.9 + i * 3.24;
      ventana('fondo', c - 0.95, c + 0.95, y0, y1, 29.1, op);
    }
    for (let i = 0; i < 4; i++) {
      const c = 17.3 + i * 3.35;
      ventana('izq', c - 0.8, c + 0.8, y0, y1, 4.2, op);
    }
    for (let i = 0; i < 3; i++) {
      const c = 21.3 + i * 3.05;
      ventana('der', c - 0.8, c + 0.8, y0, y1, 24, op);
    }
    ventana('frente', 18.2, 20.4, y0, y1, 19.6, op);
    ventana('der', 15.8, 17.6, y0, y1, 17.2, op);
    if (f < 2) ventana('frente', 21.9, 23.5, y0, y1, 17.6, op);
  }
  for (let i = 0; i < 6; i++) {
    const c = 5.9 + i * 3.24;
    ventana('fondo', c - 0.95, c + 0.95, 11.5, 12.7, 29.1, op);
  }
  // Concrete slab lines on the rear face
  for (const y of [3.4, 6.9, 10.4]) caja(4.2, 24, y, y + 0.2, 29.1, 29.16, 'concreto', CONC);
}
