export const medidas = { ancho: 24, fondo: 23, alto: 18.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x9c614a, BR2 = 0x85503d, BR3 = 0x744535, CR = 0xcfc8b8, NEG = 0x1d1f22;
  const VID = 0x5d6b75, MAR = 0x55524a, TUB = 0x23343b, MAD = 0xa0662f, GAR = 0x6f6a49, ROOF = 0x8b8178;
  const pisos = [3.5, 6.1, 8.7, 11.3];
  const Z = 2.2; // recessed bay / ground floor wall

  // convex prism, even number of [x, z] points
  const prisma = (pts, y0, y1, mat, col) => {
    const n = pts.length;
    for (let i = 0; i < n; i++) {
      const a = pts[i], b = pts[(i + 1) % n];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
    }
    for (let i = 1; i + 2 < n; i += 2) {
      for (const y of [y0, y1]) {
        cuad([pts[0][0], y, pts[0][1]], [pts[i][0], y, pts[i][1]], [pts[i + 1][0], y, pts[i + 1][1]], [pts[i + 2][0], y, pts[i + 2][1]], mat, col);
      }
    }
  };
  // hexagonal tube between two points
  const tubo = (p, q, r, col) => {
    const d = [q[0] - p[0], q[1] - p[1], q[2] - p[2]];
    const l = Math.hypot(d[0], d[1], d[2]);
    const w = [d[0] / l, d[1] / l, d[2] / l];
    const h = Math.abs(w[1]) > 0.95 ? [1, 0, 0] : [0, 1, 0];
    let u = [w[1] * h[2] - w[2] * h[1], w[2] * h[0] - w[0] * h[2], w[0] * h[1] - w[1] * h[0]];
    const ul = Math.hypot(u[0], u[1], u[2]);
    u = [u[0] / ul, u[1] / ul, u[2] / ul];
    const v = [w[1] * u[2] - w[2] * u[1], w[2] * u[0] - w[0] * u[2], w[0] * u[1] - w[1] * u[0]];
    const pt = (c, k) => {
      const a = k * Math.PI / 3, s = Math.sin(a) * r, t = Math.cos(a) * r;
      return [c[0] + u[0] * t + v[0] * s, c[1] + u[1] * t + v[1] * s, c[2] + u[2] * t + v[2] * s];
    };
    for (let k = 0; k < 6; k++) cuad(pt(p, k), pt(p, k + 1), pt(q, k + 1), pt(q, k), 'metal', col);
    cuad(pt(q, 0), pt(q, 1), pt(q, 2), pt(q, 3), 'metal', col);
    cuad(pt(q, 0), pt(q, 3), pt(q, 4), pt(q, 5), 'metal', col);
  };

  // ---------- main massing ----------
  caja(0, 24, 0, 15.6, Z, 10.9, 'ladrillo', BR);
  caja(3, 21, 0, 15.6, 10.9, 14.7, 'ladrillo', BR);
  caja(0, 24, 0, 15.6, 14.7, 22.85, 'ladrillo', BR);
  techo(0.2, 23.8, 2.6, 10.7, 15.62, 'concreto', ROOF);
  techo(3.2, 20.8, 10.7, 14.9, 15.62, 'concreto', ROOF);
  techo(0.2, 23.8, 14.9, 22.65, 15.62, 'concreto', ROOF);
  // parapets
  for (const x of [0, 23.8]) {
    caja(x, x + 0.2, 15.6, 16.05, 2.4, 10.9, 'ladrillo', BR2);
    caja(x, x + 0.2, 15.6, 16.05, 14.7, 22.85, 'ladrillo', BR2);
  }
  caja(0.2, 23.8, 15.6, 16.05, 22.65, 22.85, 'ladrillo', BR2);
  for (const x of [0.2, 20.8]) {
    caja(x, x + 3, 15.6, 16.05, 10.7, 10.9, 'ladrillo', BR2);
    caja(x, x + 3, 15.6, 16.05, 14.7, 14.9, 'ladrillo', BR2);
  }
  for (const x of [3, 20.8]) caja(x, x + 0.2, 15.6, 16.05, 10.9, 14.7, 'ladrillo', BR2);
  // stair / tank volume on the roof
  caja(9.8, 14.2, 15.6, 17.7, 11, 14.6, 'ladrillo', BR2);
  caja(9.7, 14.3, 17.7, 17.85, 10.9, 14.7, 'concreto', 0xa39b8e);

  // ---------- symmetrical halves ----------
  for (const L of [false, true]) {
    const X = x => L ? 24 - x : x;
    const P = a => a.map(q => [X(q[0]), q[1]]);
    const R = (a, b) => L ? [24 - b, 24 - a] : [a, b];
    const box = (a, b, y0, y1, z0, z1, m, c) => { const r = R(a, b); caja(r[0], r[1], y0, y1, z0, z1, m, c); };
    const win = (a, b, y0, y1, p, o) => { const r = R(a, b); ventana('frente', r[0], r[1], y0, y1, p, o); };
    const pan = (a, b, y0, y1, p, m, c) => { const r = R(a, b); pano('frente', r[0], r[1], y0, y1, p, m, c); };

    // outer wing with its oblique wall, overhanging the ground floor
    prisma(P([[19.5, Z], [21.6, 0.6], [24, 0.6], [24, Z]]), 3.0, 15.5, 'ladrillo', BR);
    prisma(P([[19.5, Z], [21.6, 0.6], [21.6, 2.6], [19.5, 2.6]]), 15.4, 16.35, 'ladrillo', BR);
    box(21.6, 24, 15.5, 15.95, 0.6, 0.8, 'ladrillo', BR2);
    box(23.8, 24, 15.5, 15.95, 0.8, 2.4, 'ladrillo', BR2);
    box(23.6, 24, 0, 3.0, 0.6, Z, 'ladrillo', BR);
    pan(21.6, 24, 3.0, 3.22, 0.58, 'ladrillo', BR3);
    for (const f of pisos) {
      win(21.95, 23.4, f + 0.9, f + 2.35, 0.6, { vidrio: 0x8d979b, marco: MAR, nx: 2 });
      pan(21.85, 23.5, f + 2.37, f + 2.6, 0.58, 'ladrillo', BR3);
      pan(21.85, 23.5, f + 0.75, f + 0.88, 0.57, 'ladrillo', BR3);
    }

    // ventilation pipes on the oblique wall
    const pared = (s, o, y) => [X(19.5 + 0.795 * s - 0.606 * o), y, Z - 0.606 * s - 0.795 * o];
    const codos = [12.7, 10.6, 8.0, 5.3];
    for (let i = 0; i < 4; i++) {
      const s = 1.45 + i * 0.21, y = codos[i], dl = 0.55 + i * 0.2;
      tubo(pared(s, 0.09, y), pared(s, 0.09, 17.5 - i * 0.06), 0.1, TUB);
      tubo(pared(s, 0.09, y + 0.05), pared(s - dl, 0.02, y - dl * 0.85), 0.1, TUB);
    }

    // cornice above the balcony bay
    box(14.9, 19.5, 15.4, 15.65, 2.05, 2.4, 'concreto', CR);
    box(14.9, 19.5, 15.65, 15.9, 1.92, 2.4, 'concreto', CR);

    // balconies
    pisos.forEach((f, k) => {
      const y = f + 0.1;
      prisma(P([[15.0, Z], [15.0, 1.8], [15.7, 1.05], [19.9, 1.05], [19.9, Z], [17, Z]]), f - 0.6, y, 'concreto', CR);
      const r = R(15.7, 19.88);
      baranda('frente', r[0], r[1], y, 1.12, { alto: 0.9, color: NEG, cada: 0.17 });
      baranda(L ? 'izq' : 'der', 1.12, 1.85, y, X(19.85), { alto: 0.9, color: NEG, cada: 0.17 });
      // oblique railing next to the tower
      const a = [X(15.05), 1.84], b = [X(15.72), 1.12];
      for (const h of [0.08, 0.68, 0.86]) {
        cuad([a[0], y + h, a[1]], [b[0], y + h, b[1]], [b[0], y + h + 0.05, b[1]], [a[0], y + h + 0.05, a[1]], 'metal', NEG);
      }
      for (let i = 0; i <= 5; i++) {
        const t = i / 5 * 0.96, dx = (b[0] - a[0]) * 0.03, dz = (b[1] - a[1]) * 0.03;
        const px = a[0] + (b[0] - a[0]) * t, pz = a[1] + (b[1] - a[1]) * t;
        cuad([px, y, pz], [px + dx, y, pz + dz], [px + dx, y + 0.9, pz + dz], [px, y + 0.9, pz], 'metal', NEG);
      }
      // ornamental band in the front railing
      for (let i = 0; i < 8; i++) {
        const x0 = r[0] + 0.12 + i * 0.5, w = 0.42;
        const s0 = i % 2 ? 0.2 : 0.62, s1 = i % 2 ? 0.62 : 0.2;
        cuad([x0, y + s0, 1.1], [x0 + w, y + s1, 1.1], [x0 + w, y + s1 + 0.04, 1.1], [x0, y + s0 + 0.04, 1.1], 'metal', NEG);
      }
      // stepped brick divider
      const top = k < 3 ? f + 2.0 : f + 1.75;
      box(17.08, 17.28, y, top, 1.25, Z, 'ladrillo', BR2);
      if (k < 3) box(17.08, 17.28, top, f + 2.6, 1.4, Z, 'ladrillo', BR2);
      else box(17.08, 17.28, top, f + 2.15, 1.65, Z, 'ladrillo', BR2);
      // balcony doors
      const o = { vidrio: k % 2 ? 0x7c878c : VID, marco: MAR, nx: 2 };
      win(15.35, 16.95, y, f + 2.1, Z, o);
      win(17.4, 19.0, y, f + 2.1, Z, o);
      if (k < 3) pan(15.25, 19.1, f + 2.12, f + 2.32, Z - 0.02, 'ladrillo', BR3);
    });

    // arched windows of the top level
    for (const c0 of [16.15, 18.2]) {
      const c = X(c0), rad = 0.8, y0 = 13.95, ya = 14.25, n = 10;
      pano('frente', c - rad, c + rad, 13.4, y0, Z - 0.04, 'concreto', CR);
      for (let i = 0; i < n; i++) {
        const t0 = Math.PI * (1 - i / n), t1 = Math.PI * (1 - (i + 1) / n);
        const x0 = c + Math.cos(t0) * rad, x1 = c + Math.cos(t1) * rad;
        const h0 = ya + Math.sin(t0) * rad, h1 = ya + Math.sin(t1) * rad;
        cuad([x0, y0, Z - 0.03], [x1, y0, Z - 0.03], [x1, h1, Z - 0.03], [x0, h0, Z - 0.03], 'vidrio', VID);
        const ring = (k0, k1, z, m, col) => cuad(
          [c + Math.cos(t0) * k0, ya + Math.sin(t0) * k0, z], [c + Math.cos(t1) * k0, ya + Math.sin(t1) * k0, z],
          [c + Math.cos(t1) * k1, ya + Math.sin(t1) * k1, z], [c + Math.cos(t0) * k1, ya + Math.sin(t0) * k1, z], m, col);
        ring(0.74, 0.81, Z - 0.06, 'metal', MAR);
        ring(0.81, 0.98, Z - 0.05, 'ladrillo', BR3);
      }
      caja(c - rad, c + rad, y0, y0 + 0.06, Z - 0.07, Z, 'metal', MAR);
      caja(c - rad, c + rad, ya, ya + 0.05, Z - 0.07, Z, 'metal', MAR);
      caja(c - 0.025, c + 0.025, y0, ya, Z - 0.07, Z, 'metal', MAR);
    }

    // tower piers with chamfered flanks
    prisma(P([[14.9, Z], [14.1, 0.6], [13.7, 0.6], [13.7, Z]]), 3.0, 16.6, 'ladrillo', BR);
    // shoulder chimney
    box(14.2, 14.85, 15.6, 17.3, 1.9, 2.7, 'ladrillo', BR);
    box(14.15, 14.9, 17.3, 17.4, 1.85, 2.75, 'ladrillo', BR3);
    pan(14.35, 14.7, 16.75, 17.15, 1.88, 'liso', 0x2a2422);
    // gable halves
    cuad([X(14.1), 16.55, 0.6], [12, 16.55, 0.6], [12, 18.1, 0.6], [X(14.1), 16.65, 0.6], 'ladrillo', BR);
    cuad([X(13.3), 16.7, 0.57], [12, 16.7, 0.57], [12, 17.72, 0.57], [X(13.3), 16.8, 0.57], 'ladrillo', BR3);
    cuad([X(14.1), 16.55, 8], [12, 16.55, 8], [12, 18.1, 8], [X(14.1), 16.65, 8], 'ladrillo', BR);
    cuad([X(14.25), 16.58, 0.52], [12, 18.2, 0.52], [12, 18.2, 8.1], [X(14.25), 16.58, 8.1], 'liso', 0x7a4a3a);
    cuad([X(14.25), 16.46, 0.52], [12, 18.06, 0.52], [12, 18.2, 0.52], [X(14.25), 16.58, 0.52], 'ladrillo', BR3);

    // light well and rear glazing
    for (const f of pisos) {
      ventana(L ? 'izq' : 'der', 12, 13.6, f + 0.9, f + 2.3, X(21), { vidrio: VID, marco: MAR, nx: 2 });
    }
  }

  // ---------- central tower ----------
  caja(10.3, 13.7, 3.0, 16.2, 0.95, Z, 'ladrillo', BR);
  caja(10.3, 13.7, 3.0, 4.15, 0.6, 0.95, 'ladrillo', BR);
  caja(10.3, 13.7, 16.2, 16.6, 0.6, Z, 'ladrillo', BR);
  caja(9.9, 14.1, 15.6, 16.6, Z, 8, 'ladrillo', BR);
  caja(9.88, 14.12, 3.0, 3.2, 0.53, 0.7, 'ladrillo', BR3);
  caja(10.2, 13.8, 4.05, 4.2, 0.54, 0.7, 'ladrillo', BR3);
  pano('frente', 10.3, 13.7, 15.98, 16.2, 0.93, 'ladrillo', BR3);
  pisos.forEach((f, k) => {
    const y0 = f + 0.95, y1 = f + 2.4;
    ventana('frente', 10.32, 11.96, y0, y1, 0.95, { vidrio: VID, marco: MAR, nx: 2 });
    ventana('frente', 12.04, 13.68, y0, y1, 0.95, { vidrio: k === 3 ? 0x9a9c9e : VID, marco: MAR, nx: 2 });
    caja(11.94, 12.06, y0, y1, 0.86, 0.95, 'metal', MAR);
    pano('frente', 10.3, 13.7, y1 + 0.02, y1 + 0.25, 0.93, 'ladrillo', BR3);
    caja(10.3, 13.7, y0 - 0.12, y0, 0.84, 0.95, 'ladrillo', BR3);
  });
  // white lattice security grille on the first upper floor
  for (let i = 0; i < 15; i++) {
    const x = 10.36 + i * 0.188, dx = 0.62, w = 0.03, y0 = 4.5, y1 = 5.86, z = 0.87;
    cuad([x, y0, z], [x + w, y0, z], [x + dx + w, y1, z], [x + dx, y1, z], 'metal', 0xd8d8d2);
    cuad([x + dx, y0, z], [x + dx + w, y0, z], [x + w, y1, z], [x, y1, z], 'metal', 0xd8d8d2);
  }
  caja(10.34, 13.66, 4.46, 4.51, 0.85, 0.95, 'metal', 0xd8d8d2);
  caja(10.34, 13.66, 5.84, 5.89, 0.85, 0.95, 'metal', 0xd8d8d2);
  aviso('frente', 10.4, 13.6, 3.35, 3.92, 0.57, 'Alcazar de Toledo', { fondo: 0x8f5843, tinta: 0xc4a566 });

  // ---------- ground floor ----------
  // timber entrance
  const puerta = { vidrio: 0x39403f, marco: MAD, grosor: 0.13, saliente: 0.08 };
  ventana('frente', 11.05, 12.0, 0.05, 2.6, Z, { ...puerta, nx: 3, ny: 5 });
  ventana('frente', 12.0, 12.95, 0.05, 2.6, Z, { ...puerta, nx: 3, ny: 5 });
  ventana('frente', 13.0, 13.75, 1.0, 2.6, Z, { ...puerta, nx: 2, ny: 4 });
  ventana('frente', 10.25, 11.0, 1.0, 2.6, Z, { ...puerta, nx: 2, ny: 4 });
  caja(10.2, 13.8, 2.6, 2.72, 2.08, Z, 'liso', MAD);
  caja(11.93, 11.97, 1.0, 1.35, 2.05, Z, 'metal', 0xb59a55);
  caja(12.03, 12.07, 1.0, 1.35, 2.05, Z, 'metal', 0xb59a55);

  // barred windows with frosted lower half
  const bajas = [[15.2, 16.4], [16.85, 17.65], [18.15, 19.4], [7.6, 8.8], [6.35, 7.15]];
  for (const [a, b] of bajas) {
    ventana('frente', a, b, 0.75, 2.55, Z, { vidrio: 0x68757a, marco: 0x3a3b3a, ny: 2 });
    pano('frente', a + 0.07, b - 0.07, 0.83, 1.6, 2.15, 'liso', 0xb4bcbc);
    const n = Math.round((b - a) / 0.15);
    for (let i = 1; i < n; i++) {
      const x = a + (b - a) * i / n;
      pano('frente', x - 0.012, x + 0.012, 0.78, 2.52, 2.12, 'metal', NEG);
    }
    for (const y of [1.65, 2.2]) pano('frente', a, b, y, y + 0.03, 2.12, 'metal', NEG);
    caja(a - 0.05, b + 0.05, 0.65, 0.75, 2.08, Z, 'ladrillo', BR3);
  }
  // row of small high windows on the right, with the yellow notice
  for (let i = 0; i < 4; i++) {
    ventana('frente', 19.85 + i * 0.75, 20.5 + i * 0.75, 2.1, 2.55, Z, { vidrio: VID, marco: 0x8a8578, grosor: 0.05 });
  }
  pano('frente', 19.95, 20.75, 1.4, 1.85, 2.17, 'liso', 0xd9b93a);

  // olive garage door on the left
  caja(0.65, 4.85, 0, 2.7, 2.12, Z, 'metal', GAR);
  rejilla(0.7, 4.8, 0.08, 2.65, 8, 5, (a0, a1, y0, y1) => {
    caja(a0, a1, y0, y1, 2.07, 2.13, 'metal', 0x7d7753);
  }, { margenX: 0.06, margenY: 0.06 });
  for (const x of [1.72, 2.75, 3.77]) pano('frente', x - 0.02, x + 0.02, 0, 2.68, 2.06, 'metal', 0x4a4732);
  pano('frente', 2.9, 3.5, 1.25, 1.42, 2.05, 'liso', 0xd0a83a);

  // ---------- back facade ----------
  for (const f of pisos) {
    rejilla(1, 23, f + 0.9, f + 2.35, 6, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 22.85, { vidrio: VID, marco: MAR, nx: 2 });
      pano('fondo', a0 - 0.1, a1 + 0.1, y1 + 0.02, y1 + 0.22, 22.87, 'ladrillo', BR3);
    }, { margenX: 0.8, margenY: 0 });
  }
  rejilla(1, 23, 0.9, 2.4, 6, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 22.85, { vidrio: VID, marco: MAR, nx: 2 });
  }, { margenX: 0.9, margenY: 0 });
}
