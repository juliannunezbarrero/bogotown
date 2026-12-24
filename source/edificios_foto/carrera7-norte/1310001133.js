export const medidas = { ancho: 27.6, fondo: 23.0, alto: 37.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb56a4b, BR2 = 0xa95f43, COP = 0x5c3a2f, CREMA = 0xcdbba3;
  const MARCO = 0x8d8c88, GRIS = 0x8b8680;
  const VID = [0x5d6b74, 0x74828a, 0xaab3b5, 0x66757d];
  const N = 12, B = 1.6, P = 2.65;
  const H = B + N * P;      // roof slab
  const HT = H + 0.8;       // parapet top
  const YR = H + 0.15;      // roof surface

  // Point on wall p->q (left to right seen from outside), s metres along, o metres outwards
  const pt = (p, q, s, o, y) => {
    const dx = q[0] - p[0], dz = q[1] - p[1], L = Math.sqrt(dx * dx + dz * dz);
    return [p[0] + dx * s / L + dz * o / L, y, p[1] + dz * s / L - dx * o / L];
  };
  const largo = (p, q) => Math.sqrt((q[0] - p[0]) ** 2 + (q[1] - p[1]) ** 2);
  const banda = (p, q, s0, s1, y0, y1, o, mat, col) =>
    cuad(pt(p, q, s0, o, y0), pt(p, q, s1, o, y0), pt(p, q, s1, o, y1), pt(p, q, s0, o, y1), mat, col);

  const prisma = (pts, col) => {
    const n = pts.length;
    for (let i = 0; i < n; i++) {
      const p = pts[i], q = pts[(i + 1) % n];
      banda(p, q, 0, largo(p, q), 0, HT, 0, 'ladrillo', col);
    }
    const r = k => [pts[k % n][0], YR, pts[k % n][1]];
    for (let i = 1; i + 2 <= n; i += 2) cuad(r(0), r(i), r(i + 1), r(i + 2), 'concreto', GRIS);
  };
  const remate = (p, q) => banda(p, q, 0, largo(p, q), HT - 0.18, HT, 0.03, 'liso', COP);

  // Window on an oblique wall
  const vent = (p, q, s0, s1, y0, y1, vid, parte) => {
    banda(p, q, s0, s1, y0, y1, 0.03, 'metal', MARCO);
    banda(p, q, s0 + 0.06, s1 - 0.06, y0 + 0.06, y1 - 0.06, 0.05, 'vidrio', vid);
    if (parte) {
      const m = s0 + (s1 - s0) * parte;
      banda(p, q, m - 0.03, m + 0.03, y0 + 0.06, y1 - 0.06, 0.065, 'metal', MARCO);
    }
  };

  // ---------- Volumes ----------
  const izq = [[0.1, 8.7], [0.1, 3.6], [0.35, 2.3], [1.5, 1.1], [3.2, 0.6], [6.4, 0.1], [6.4, 10.3], [3.2, 9.5]];
  const der = [[20, 9], [20, 0.1], [23.2, 0.6], [24.9, 1.1], [26.05, 2.2], [26.4, 3.6], [26.7, 9], [23.3, 9]];
  const cen = [[6.4, 10.3], [6.4, 6.3], [20, 6.3], [20, 8.5], [16.8, 8.5], [9.5, 11.2]];
  const con = [[16.8, 14.1], [16.8, 8.5], [26.67, 8.6], [27.0, 14.1]];
  const ra = [[0.1, 21.5], [0.15, 14.1], [9.5, 14.1], [9.5, 19.5]];
  const rb = [[9.5, 19.5], [9.5, 14.1], [27.0, 14.1], [27.45, 22.5]];
  prisma(izq, BR);
  prisma(der, BR);
  prisma(cen, BR2);
  prisma(con, BR);
  prisma(ra, BR);
  prisma(rb, BR);

  // Exposed copings
  for (let i = 0; i < 8; i++) {
    remate(izq[i], izq[(i + 1) % 8]);
    if (i < 6) remate(der[i], der[i + 1]);
  }
  remate(cen[3 + 1], cen[5]);
  remate(cen[5], cen[0]);
  remate(con[0], con[1]);
  remate(con[2], con[3]);
  remate(ra[0], ra[1]);
  remate(ra[1], ra[2]);
  remate(ra[3], ra[0]);
  remate(rb[1], [16.8, 14.1]);
  remate(rb[2], rb[3]);
  remate(rb[3], rb[0]);

  // Recessed central body, with its blank brick pier
  caja(9.3, 17.1, 0, HT, 5.2, 6.35, 'ladrillo', BR2);
  caja(9.28, 17.12, HT, HT + 0.1, 5.15, 6.4, 'liso', COP);
  caja(12.5, 13.9, 0, HT + 0.5, 4.75, 6.0, 'ladrillo', BR);
  caja(12.46, 13.94, HT + 0.5, HT + 0.6, 4.72, 6.04, 'liso', COP);

  // Bases and lids of the two balcony stacks
  const balc = [[6.4, 9.3], [17.1, 20]];
  for (const [a, b] of balc) {
    caja(a, b, 0, B, 4.9, 6.35, 'ladrillo', BR2);
    caja(a, b, H - 0.2, HT, 4.9, 6.35, 'ladrillo', BR2);
    caja(a, b, HT, HT + 0.08, 4.86, 6.4, 'liso', COP);
  }

  // ---------- Storeys ----------
  for (let f = 0; f < N; f++) {
    const y = B + f * P;
    const a = y + 0.85, t = y + 2.3;
    const g = k => VID[(f * 3 + k * 5 + ((f * k) % 3)) % 4];

    // Faceted glazed corner bays
    for (let i = 1; i < 4; i++) {
      const L = largo(izq[i], izq[i + 1]);
      vent(izq[i], izq[i + 1], 0.07, L - 0.07, y + 0.75, t, g(i), 0.5);
      const j = i + 1;
      const M = largo(der[j], der[j + 1]);
      vent(der[j], der[j + 1], 0.07, M - 0.07, y + 0.75, t, g(i + 2), 0.5);
    }
    // Flat window on each wing front
    vent(izq[4], izq[5], 0.75, 2.55, a, t, g(4), 0.5);
    vent(der[1], der[2], 0.7, 2.5, a, t, g(5), 0.5);

    // Central body: wide + small, pier, small + wide
    ventana('frente', 9.55, 11.3, a, t, 5.2, { vidrio: g(1), marco: MARCO, nx: 2, ny: 1 });
    ventana('frente', 11.6, 12.2, y + 1.2, t, 5.2, { vidrio: VID[0], marco: MARCO });
    ventana('frente', 14.2, 14.8, y + 1.2, t, 5.2, { vidrio: VID[0], marco: MARCO });
    ventana('frente', 15.1, 16.85, a, t, 5.2, { vidrio: g(2), marco: MARCO, nx: 2, ny: 1 });

    // Recessed balconies with cream parapets
    for (const [p, q] of balc) {
      caja(p, q, y - 0.2, y + 0.02, 4.95, 6.32, 'concreto', CREMA);
      caja(p, q, y - 0.2, y + 0.8, 4.9, 5.05, 'liso', CREMA);
      baranda('frente', p + 0.03, q - 0.03, y + 0.8, 4.97, { alto: 0.25, color: 0x4a4744, cada: 1.4 });
      ventana('frente', p + 0.25, q - 0.25, y + 0.05, t, 6.3, { vidrio: VID[f % 2], marco: MARCO, nx: 3, ny: 1 });
    }

    // Left side
    vent(izq[0], izq[1], 0.8, 2.3, a, t, g(6), 0.5);
    vent(izq[0], izq[1], 3.3, 4.0, y + 1.2, t, VID[0], 0);
    vent(ra[0], ra[1], 1.2, 3.0, a, t, g(7), 0.5);
    vent(ra[0], ra[1], 4.6, 6.2, a, t, g(8), 0.5);

    // Side court
    vent(ra[1], ra[2], 1.2, 2.9, a, t, g(3), 0.5);
    vent(ra[1], ra[2], 5.2, 6.9, a, t, g(4), 0.5);
    vent(rb[1], [16.8, 14.1], 2.2, 3.0, y + 1.2, t, VID[0], 0);
    vent(cen[4], cen[5], 1.6, 3.2, a, t, g(2), 0.5);
    vent(cen[4], cen[5], 5.0, 5.7, y + 1.2, t, VID[0], 0);

    // Right side
    vent(der[5], der[6], 0.7, 1.3, y + 1.2, t, VID[0], 0);
    vent(der[5], der[6], 1.9, 3.5, a, t, g(1), 0.5);
    vent(con[2], con[3], 1.4, 2.0, y + 1.2, t, VID[0], 0);
    vent(con[2], con[3], 2.8, 4.5, a, t, g(3), 0.5);
    vent(rb[2], rb[3], 1.2, 3.2, a, t, g(6), 0.5);
    vent(rb[2], rb[3], 5.2, 7.4, a, t, g(9), 0.5);

    // Back
    vent(rb[3], rb[0], 1.2, 3.4, a, t, g(2), 0.5);
    vent(rb[3], rb[0], 5.4, 7.2, a, t, g(5), 0.5);
    vent(rb[3], rb[0], 8.8, 9.5, y + 1.2, t, VID[0], 0);
    vent(rb[3], rb[0], 11.6, 13.4, a, t, g(7), 0.5);
    vent(rb[3], rb[0], 15.0, 17.0, a, t, g(8), 0.5);
    vent(ra[3], ra[0], 1.2, 3.0, a, t, g(1), 0.5);
    vent(ra[3], ra[0], 5.6, 7.8, a, t, g(4), 0.5);
  }

  // ---------- Roof ----------
  // Lift and stair tower
  caja(9.2, 13.4, H, 37.6, 6.5, 9.6, 'ladrillo', BR);
  caja(9.15, 13.45, 37.55, 37.7, 6.45, 9.65, 'liso', COP);
  ventana('der', 7.4, 8.4, YR + 0.1, YR + 2.1, 13.4, { vidrio: 0x4d5559, marco: 0x5a5a58 });

  // Terrace pergola to the right of the tower
  const yp = H + 2.5;
  for (const x of [13.7, 16.7, 19.7]) {
    for (const z of [6.5, 8.2]) caja(x - 0.06, x + 0.06, YR - 0.05, yp, z - 0.06, z + 0.06, 'metal', 0x77736c);
  }
  caja(13.6, 19.8, yp, yp + 0.14, 6.42, 6.58, 'metal', 0x77736c);
  caja(13.6, 19.8, yp, yp + 0.14, 8.12, 8.28, 'metal', 0x77736c);
  for (let i = 0; i < 14; i++) {
    const x = 13.65 + i * 0.465;
    caja(x, x + 0.07, yp + 0.12, yp + 0.24, 6.3, 8.4, 'metal', 0x8a867e);
  }
  baranda('frente', 14.0, 17.0, HT + 0.1, 5.5, { alto: 0.7, color: 0x77736c, vidrio: 0x9fb0b4 });

  // Rear plant room
  caja(18.5, 23.0, H, H + 2.6, 11.0, 15.5, 'ladrillo', BR2);
  caja(18.45, 23.05, H + 2.55, H + 2.7, 10.95, 15.55, 'liso', COP);
}
