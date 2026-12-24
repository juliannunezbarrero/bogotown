export const medidas = { ancho: 26.7, fondo: 30.5, alto: 25.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const H = 24.2, YR = 23.0, YT = 22.6, G = 3.9, S = 3.15, N = 6;
  const BL = 0xd9d8d5, BL2 = 0xc9c8c6, JUNTA = 0xaaa9a7, GRIS = 0x8b8e91, OSC = 0x55595e;
  const VID = 0x56687a, VOSC = 0x2b3138, MARCO = 0xb9bcbe, PARDO = 0x7b6558, PARDO2 = 0x5a4a42;
  const fy = i => G + i * S;

  // Footprint: the street facade follows the oblique edge of the lot
  const V = [[0.25, 1.21], [24.276, 15.882], [26.364, 27.138], [0.25, 30.268]];
  const F = V.map((a, i) => {
    const b = V[(i + 1) % 4], dx = b[0] - a[0], dz = b[1] - a[1], L = Math.sqrt(dx * dx + dz * dz);
    return { o: a, tx: dx / L, tz: dz / L, nx: dz / L, nz: -dx / L, L: L };
  });
  const P = (f, u, y, d) => [f.o[0] + f.tx * u + f.nx * d, y, f.o[1] + f.tz * u + f.nz * d];

  // vertical rectangle on an oblique facade
  const q = (f, u0, u1, y0, y1, d, m, c) =>
    cuad(P(f, u0, y0, d), P(f, u1, y0, d), P(f, u1, y1, d), P(f, u0, y1, d), m, c);
  // rectangle perpendicular to the facade
  const lado = (f, u, y0, y1, d0, d1, m, c) =>
    cuad(P(f, u, y0, d0), P(f, u, y0, d1), P(f, u, y1, d1), P(f, u, y1, d0), m, c);
  // horizontal rectangle
  const hor = (f, u0, u1, y, d0, d1, m, c) =>
    cuad(P(f, u0, y, d0), P(f, u1, y, d0), P(f, u1, y, d1), P(f, u0, y, d1), m, c);
  // box without its rear face
  const bx = (f, u0, u1, y0, y1, d0, d1, m, c) => {
    q(f, u0, u1, y0, y1, d1, m, c);
    lado(f, u0, y0, y1, d0, d1, m, c);
    lado(f, u1, y0, y1, d0, d1, m, c);
    hor(f, u0, u1, y0, d0, d1, m, c);
    hor(f, u0, u1, y1, d0, d1, m, c);
  };
  // framed window
  const ven = (f, u0, u1, y0, y1, d, nx, ny, vid, mar) => {
    const g = 0.07, e = d + 0.05;
    q(f, u0, u1, y0, y1, d + 0.02, 'vidrio', vid);
    q(f, u0, u1, y0, y0 + g, e, 'metal', mar);
    q(f, u0, u1, y1 - g, y1, e, 'metal', mar);
    q(f, u0, u0 + g, y0, y1, e, 'metal', mar);
    q(f, u1 - g, u1, y0, y1, e, 'metal', mar);
    for (let i = 1; i < nx; i++) {
      const u = u0 + (u1 - u0) * i / nx;
      q(f, u - 0.025, u + 0.025, y0, y1, e, 'metal', mar);
    }
    for (let j = 1; j < ny; j++) {
      const y = y0 + (y1 - y0) * j / ny;
      q(f, u0, u1, y - 0.025, y + 0.025, e, 'metal', mar);
    }
  };
  const juntas = (f, u0, u1) => {
    for (let i = 0; i < N; i++) q(f, u0, u1, fy(i) - 0.02, fy(i) + 0.02, 0.015, 'liso', JUNTA);
  };

  // ---------- core and roof ----------
  caja(3, 23.5, 0, YR - 0.05, 18.5, 26.5, 'concreto', BL2);
  cuad([V[0][0], YR, V[0][1]], [V[1][0], YR, V[1][1]], [V[2][0], YR, V[2][1]], [V[3][0], YR, V[3][1]], 'concreto', 0x99978f);
  const I = V.map((v, i) => {
    const a = F[(i + 3) % 4], b = F[i], k = 0.28 / (1 + a.nx * b.nx + a.nz * b.nz);
    return [v[0] - k * (a.nx + b.nx), v[1] - k * (a.nz + b.nz)];
  });
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4, a = V[i], b = V[j], c = I[j], d = I[i];
    cuad([a[0], YR, a[1]], [b[0], YR, b[1]], [b[0], H, b[1]], [a[0], H, a[1]], 'liso', BL);
    cuad([d[0], YR, d[1]], [c[0], YR, c[1]], [c[0], H, c[1]], [d[0], H, d[1]], 'liso', BL2);
    cuad([a[0], H, a[1]], [b[0], H, b[1]], [c[0], H, c[1]], [d[0], H, d[1]], 'liso', BL2);
  }
  caja(9, 15, YR, 25.5, 19.5, 24.5, 'concreto', BL2);
  caja(8.85, 15.15, 25.5, 25.6, 19.35, 24.65, 'concreto', GRIS);
  pano('frente', 11.4, 12.4, YR, 25.1, 19.47, 'metal', OSC);
  caja(18, 20, YR, 24.3, 20, 22, 'metal', 0xa4a7a8);
  caja(21, 22.6, YR, 24.1, 20.5, 22, 'metal', 0xa4a7a8);

  // ---------- MAIN FACADE ----------
  const f = F[0], LF = f.L, U1 = 12.5, U2 = 14.4, U3 = 27.85;
  q(f, 0, U1, 0, YR, 0, 'liso', BL);
  q(f, U3, LF, 0, YR, 0, 'liso', BL);
  q(f, U1, U3, YT, YR, 0, 'liso', BL);
  hor(f, U1, U3, YT, -1.3, 0, 'liso', BL2);
  juntas(f, 0, 9);

  // dark curved shaft in the recess, which also rises above the roof
  q(f, U1, U2, 3.7, YT, -1.3, 'liso', 0x494c50);
  lado(f, U1, 3.7, YT, -1.3, 0, 'liso', BL2);
  for (let k = 0; k < 8; k++) {
    const a = Math.PI * k / 8, b = Math.PI * (k + 1) / 8;
    const ua = 13.45 - 0.93 * Math.cos(a), ub = 13.45 - 0.93 * Math.cos(b);
    const da = -1.28 + 0.95 * Math.sin(a), db = -1.28 + 0.95 * Math.sin(b);
    cuad(P(f, ua, 3.7, da), P(f, ub, 3.7, db), P(f, ub, YT, db), P(f, ua, YT, da), 'metal', 0x5f6368);
  }
  for (let k = 0; k < 12; k++) {
    const a = Math.PI * k / 6, b = Math.PI * (k + 1) / 6, r = 1.15;
    const p = (t, y) => P(f, 12.9 + r * Math.cos(t), y, -2.4 + r * Math.sin(t));
    cuad(p(a, YR), p(b, YR), p(b, 25.4), p(a, 25.4), 'metal', OSC);
    cuad(p(a, 25.4), p(b, 25.4), P(f, 12.9, 25.4, -2.4), P(f, 12.9, 25.4, -2.4 + 0.01), 'metal', OSC);
  }

  // window stack, with a balcony every second storey
  for (let i = 0; i < N; i++) {
    const y = fy(i);
    if (i % 2 === 0) {
      ven(f, 9.2, 12.2, y + 0.1, y + 2.35, 0, 4, 1, VID, MARCO);
      bx(f, 7.9, U2 - 0.03, y - 0.42, y + 0.06, 0, 0.85, 'liso', BL);
      bx(f, U1, U2 - 0.03, y - 0.42, y + 0.06, -1.3, 0, 'liso', BL);
      const yb = y + 0.06, yh = y + 1.2, VB = 0xb4cbc9;
      q(f, 7.95, U2 - 0.05, yb, yh, 0.8, 'vidrio', VB);
      lado(f, 7.95, yb, yh, 0, 0.8, 'vidrio', VB);
      bx(f, 7.92, U2 - 0.04, yh, yh + 0.05, 0.75, 0.84, 'metal', 0xc8cccd);
      bx(f, 7.92, 7.98, yh, yh + 0.05, 0, 0.8, 'metal', 0xc8cccd);
      for (let k = 0; k <= 5; k++) {
        const u = 7.95 + k * 1.27;
        bx(f, u - 0.02, u + 0.02, yb, yh, 0.8, 0.83, 'metal', 0xc8cccd);
      }
    } else {
      ven(f, 9.2, 12.2, y + 0.55, y + 2.65, 0, 4, 1, VID, MARCO);
    }
  }

  // louvred curtain: dark glazing behind, brown spandrels, horizontal slats
  const bay = (U3 - U2) / 4;
  for (let i = 0; i < N; i++) {
    const y = fy(i);
    for (let b = 0; b < 4; b++) {
      const a0 = U2 + b * bay;
      q(f, a0, a0 + bay, y, Math.min(y + S, YT), -0.5, 'vidrio', VOSC);
      for (let k = 0; k < 3; k++) {
        const u = a0 + k * bay / 3;
        q(f, u, u + 0.06, y, Math.min(y + S, YT), -0.46, 'metal', 0x6a6d70);
      }
    }
    q(f, U2, U3, i === 0 ? 3.6 : y - 0.5, y + 0.5, 0.06, 'liso', PARDO);
    hor(f, U2, U3, y + 0.5, -0.5, 0.06, 'liso', PARDO2);
    if (i > 0) hor(f, U2, U3, y - 0.5, -0.5, 0.06, 'liso', PARDO2);
  }
  lado(f, U2, 3.6, YT, -1.3, 0.1, 'liso', 0x35322f);
  lado(f, U3, 3.6, YT, -0.5, 0.1, 'liso', BL2);
  const NS = 60, paso = (YT - 3.65) / NS;
  for (let k = 0; k < NS; k++) {
    const y = 3.65 + k * paso;
    const rel = (((y - G + 0.5) % S) + S) % S;
    bx(f, U2, U3, y, y + 0.13, 0.1, 0.34, 'liso', rel < 1 ? 0x8a7263 : 0x66564d);
    if (k > 1) bx(f, U2 - 0.06, U2, y, y + 0.1, -1.25, 0.1, 'liso', 0x4b4440);
  }
  for (let b = 0; b <= 4; b++) {
    const u = U2 + b * bay, w = b === 4 ? 0.1 : 0.045;
    bx(f, u - w, u + w, 3.55, YT + 0.05, 0, 0.41, 'metal', 0xd4d6d7);
  }
  bx(f, U2, U3, 3.5, 3.65, 0, 0.36, 'liso', PARDO);

  // recessed glazed ground floor
  hor(f, U1, U3, 3.6, -1.5, 0.1, 'liso', BL2);
  q(f, U1, U3, 3.3, 3.7, -1.48, 'liso', BL2);
  lado(f, U1, 0, 3.7, -1.5, 0, 'liso', BL2);
  lado(f, U3, 0, 3.7, -1.5, 0, 'liso', BL);
  const ng = 10, wg = (U3 - U1) / ng;
  for (let k = 0; k < ng; k++) {
    const a = U1 + k * wg, c = a + wg / 2;
    ven(f, a, a + wg, 0, 3.3, -1.5, 1, 1, 0x46555a, MARCO);
    q(f, a, a + wg, 2.45, 2.51, -1.44, 'metal', MARCO);
    if (k === 4 || k === 5) {
      // entrance doors
      q(f, c - 0.03, c + 0.03, 0, 2.45, -1.43, 'metal', MARCO);
      bx(f, c - 0.13, c - 0.09, 0.8, 1.5, -1.48, -1.38, 'metal', 0xe0e0e0);
      bx(f, c + 0.09, c + 0.13, 0.8, 1.5, -1.48, -1.38, 'metal', 0xe0e0e0);
    } else {
      q(f, a + 0.07, a + wg - 0.07, 0.85, 1.75, -1.46, 'liso', 0xb7c2c2);
      for (let m = 0; m < 6; m++) {
        const t = m * Math.PI / 3, uu = c + 0.2 * Math.cos(t), yy = 1.33 + 0.2 * Math.sin(t);
        q(f, uu - 0.05, uu + 0.05, yy - 0.05, yy + 0.05, -1.445, 'liso', 0x5c6669);
      }
    }
  }
  bx(f, 19.9, 20.5, 0, 3.6, -1.1, -0.5, 'liso', BL);
  q(f, 19.9, 20.5, 0, 3.6, -1.1, 'liso', BL);
  ven(f, 9.2, 12.2, 0.9, 2.9, 0, 4, 1, VID, MARCO);

  // flower emblem and raised lettering
  const LG = 0x70747a, cu = 4.3, cy = 21.2;
  const punto = (u, y, r) => {
    cuad(P(f, u - r, y, 0.08), P(f, u, y - r, 0.08), P(f, u + r, y, 0.08), P(f, u, y + r, 0.08), 'metal', LG);
    const s = r * 0.72;
    q(f, u - s, u + s, y - s, y + s, 0.07, 'metal', LG);
  };
  for (let k = 0; k < 8; k++) {
    const a = k * Math.PI / 4, b = a + Math.PI / 8;
    punto(cu + 0.5 * Math.cos(a), cy + 0.5 * Math.sin(a), 0.15);
    punto(cu + 0.95 * Math.cos(b), cy + 0.95 * Math.sin(b), 0.2);
    punto(cu + 1.45 * Math.cos(a), cy + 1.45 * Math.sin(a), 0.17);
  }
  const letra = {
    F: [[0, 0, 0.2, 1], [0, 0.82, 1, 1], [0, 0.42, 0.8, 0.58]],
    E: [[0, 0, 0.2, 1], [0, 0.82, 1, 1], [0, 0.42, 0.8, 0.58], [0, 0, 1, 0.18]],
    L: [[0, 0, 0.2, 1], [0, 0, 1, 0.18]],
    O: [[0, 0, 0.2, 1], [0.8, 0, 1, 1], [0, 0, 1, 0.18], [0, 0.82, 1, 1]],
    T: [[0.4, 0, 0.6, 1], [0, 0.82, 1, 1]],
    U: [[0, 0, 0.2, 1], [0.8, 0, 1, 1], [0, 0, 1, 0.18]],
    S: [[0, 0, 1, 0.18], [0, 0.42, 1, 0.58], [0, 0.82, 1, 1], [0, 0.5, 0.2, 1], [0.8, 0, 1, 0.5]]
  };
  const txt = 'FELLEOTUS';
  for (let k = 0; k < txt.length; k++) {
    const u = 1.25 + k * 0.69;
    letra[txt[k]].forEach(s => q(f, u + s[0] * 0.48, u + s[2] * 0.48, 18.35 + s[1] * 0.75, 18.35 + s[3] * 0.75, 0.07, 'metal', LG));
  }
  for (let k = 0; k < 20; k++) {
    if (k !== 7) q(f, 1.45 + k * 0.29, 1.63 + k * 0.29, 17.8, 18.08, 0.06, 'metal', LG);
    if (k > 3 && k < 16) q(f, 1.45 + k * 0.29, 1.63 + k * 0.29, 17.35, 17.6, 0.06, 'metal', LG);
  }

  // ---------- SIDES: white walls with recessed window strips ----------
  const muro = (g, cols) => {
    let u = 0;
    const y0 = G - 0.4;
    cols.forEach(c => {
      const a = c[0], b = c[1];
      q(g, u, a, 0, YR, 0, 'liso', BL);
      juntas(g, u, a);
      q(g, a, b, 0, y0, 0, 'liso', BL);
      q(g, a, b, YT - 0.2, YR, 0, 'liso', BL);
      q(g, a, b, y0, YT - 0.2, -0.45, 'liso', BL2);
      lado(g, a, y0, YT - 0.2, -0.45, 0, 'liso', BL2);
      lado(g, b, y0, YT - 0.2, -0.45, 0, 'liso', BL2);
      hor(g, a, b, y0, -0.45, 0, 'liso', BL2);
      hor(g, a, b, YT - 0.2, -0.45, 0, 'liso', BL2);
      for (let i = 0; i < N; i++) {
        const y = fy(i);
        ven(g, a + 0.05, b - 0.05, y + 0.6, y + 2.6, -0.43, 2, 1, VID, 0x85898c);
        q(g, a, b, y - 0.4, y + 0.85, 0.01, 'metal', 0x85898c);
        hor(g, a, b, y + 0.85, -0.45, 0.01, 'liso', BL2);
        for (let k = 0; k < 7; k++) {
          const s = y - 0.38 + k * 0.19;
          bx(g, a - 0.03, b + 0.1, s, s + 0.08, 0, 0.14, 'metal', 0xc3c5c6);
        }
        bx(g, a - 0.03, b + 0.1, y + 1.1, y + 1.15, 0, 0.12, 'metal', 0xc3c5c6);
      }
      u = b;
    });
    q(g, u, g.L, 0, YR, 0, 'liso', BL);
    juntas(g, u, g.L);
  };
  muro(F[1], [[3.5, 5.0], [9.2, 10.6]]);
  const li = F[3];
  muro(li, [[li.L - 7.2, li.L - 5.8]]);
  for (let i = 0; i < N; i++) {
    for (let k = 0; k < 4; k++) {
      const u = 2.4 + k * 4.6;
      ven(li, u, u + 1.8, fy(i) + 0.8, fy(i) + 2.4, 0, 2, 1, VID, MARCO);
    }
  }

  // ---------- BACK ----------
  const t = F[2];
  q(t, 0, t.L, 0, YR, 0, 'liso', BL2);
  juntas(t, 0, t.L);
  for (let i = 0; i < N; i++) {
    for (let k = 0; k < 6; k++) {
      const u = 1.6 + k * 4.1;
      ven(t, u, u + 2.4, fy(i) + 0.8, fy(i) + 2.5, 0, 3, 1, VID, MARCO);
    }
  }
  q(t, 3, 4.2, 0, 2.3, 0.03, 'metal', OSC);
  q(t, 18, 21.5, 0, 2.8, 0.03, 'metal', GRIS);
}
