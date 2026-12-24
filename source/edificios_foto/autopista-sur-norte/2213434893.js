export const medidas = { ancho: 24.8, fondo: 11.2, alto: 4.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AZUL = 0x1d3a6e, AZUL2 = 0x16294d, ROJO = 0xc8282f, BLANCO = 0xf0f0ec,
        GRIS = 0x85888a, OSC = 0x34383c, CREMA = 0xb9b1a2, TECHO = 0xa3a7a6,
        VID = 0x33424c, SOF = 0x6d7072;

  // Outline, clockwise from the front-left corner
  const V = [[0,1.8],[8.3,0],[14.8,0],[20.7,1.2],[24.8,4.8],[23.6,9.6],[18.7,11.1],[10.3,10.3],[2,11.2]];
  const N = V.length;
  const E = V.map((a, i) => {
    const b = V[(i + 1) % N];
    const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.sqrt(dx * dx + dz * dz);
    return { t: [dx / L, dz / L], n: [dz / L, -dx / L], L };
  });
  // Tangent of half the turn at vertex i
  const tan = V.map((v, i) => {
    const a = E[(i + N - 1) % N].t, b = E[i].t;
    return (a[0] * b[1] - a[1] * b[0]) / (1 + a[0] * b[0] + a[1] * b[1]);
  });
  const off = (d) => V.map((v, i) => {
    const a = E[(i + N - 1) % N].n, b = E[i].n;
    const k = d / (1 + a[0] * b[0] + a[1] * b[1]);
    return [v[0] - k * (a[0] + b[0]), v[1] - k * (a[1] + b[1])];
  });
  const W = off(0.7);
  const LW = W.map((a, i) => {
    const b = W[(i + 1) % N];
    return Math.sqrt((b[0] - a[0]) * (b[0] - a[0]) + (b[1] - a[1]) * (b[1] - a[1]));
  });

  const P = (i, u, y, d) => [
    W[i][0] + E[i].t[0] * u + E[i].n[0] * d, y,
    W[i][1] + E[i].t[1] * u + E[i].n[1] * d];
  const q = (i, u0, u1, y0, y1, d, m, c) =>
    cuad(P(i,u0,y0,d), P(i,u1,y0,d), P(i,u1,y1,d), P(i,u0,y1,d), m, c);
  const barra = (i, u0, u1, y0, y1, d, m, c) => {
    q(i, u0, u1, y0, y1, d, m, c);
    cuad(P(i,u0,y0,0), P(i,u0,y0,d), P(i,u0,y1,d), P(i,u0,y1,0), m, c);
    cuad(P(i,u1,y0,0), P(i,u1,y0,d), P(i,u1,y1,d), P(i,u1,y1,0), m, c);
    cuad(P(i,u0,y1,0), P(i,u1,y1,0), P(i,u1,y1,d), P(i,u0,y1,d), m, c);
    cuad(P(i,u0,y0,0), P(i,u1,y0,0), P(i,u1,y0,d), P(i,u0,y0,d), m, c);
  };
  const vitrina = (i, u0, u1, y0, y1, nx, ny, c) => {
    q(i, u0, u1, y0, y1, 0.03, 'vidrio', VID);
    const g = 0.07;
    for (let k = 0; k <= nx; k++) {
      const u = u0 + (u1 - u0 - g) * k / nx;
      barra(i, u, u + g, y0, y1, 0.09, 'metal', c);
    }
    for (let k = 0; k <= ny; k++) {
      const y = y0 + (y1 - y0 - g) * k / ny;
      barra(i, u0, u1, y, y + g, 0.08, 'metal', c);
    }
  };

  // Stroke lettering that can follow the oblique walls
  const F = {
    D: [[[0,0],[0,1],[0.6,1],[1,0.7],[1,0.3],[0.6,0],[0,0]]],
    o: [[[0,0.15],[0,0.5],[0.25,0.68],[0.75,0.68],[1,0.5],[1,0.15],[0.75,0],[0.25,0],[0,0.15]]],
    m: [[[0,0],[0,0.68],[0.4,0.68],[0.5,0.55],[0.5,0]], [[0.5,0.55],[0.6,0.68],[1,0.68],[1,0]]],
    i: [[[0.5,0],[0.5,0.68]], [[0.5,0.82],[0.5,1]]],
    n: [[[0,0],[0,0.68],[0.8,0.68],[1,0.5],[1,0]]],
    "'": [[[0.5,0.72],[0.5,1]]],
    s: [[[1,0.68],[0,0.68],[0,0.36],[1,0.32],[1,0],[0,0]]],
    C: [[[1,1],[0.25,1],[0,0.8],[0,0.2],[0.25,0],[1,0]]],
    H: [[[0,0],[0,1]], [[1,0],[1,1]], [[0,0.5],[1,0.5]]],
    I: [[[0.5,0],[0.5,1]]],
    S: [[[1,1],[0,1],[0,0.54],[1,0.46],[1,0],[0,0]]],
    T: [[[0,1],[1,1]], [[0.5,1],[0.5,0]]],
    O: [[[0,0.2],[0,0.8],[0.25,1],[0.75,1],[1,0.8],[1,0.2],[0.75,0],[0.25,0],[0,0.2]]]
  };
  const anchoL = (ch, h) => h * 0.58 * (ch === 'm' ? 1.4 : (ch === 'i' || ch === 'I' || ch === "'") ? 0.35 : 1);
  const texto = (i, uc, y, h, s, d, c) => {
    const gap = h * 0.24, t = h * 0.085;
    let tot = -gap;
    for (const ch of s) tot += anchoL(ch, h) + gap;
    let u = uc - tot / 2;
    for (const ch of s) {
      const w = anchoL(ch, h);
      for (const pl of F[ch]) for (let k = 0; k + 1 < pl.length; k++) {
        const ax = u + pl[k][0] * w, ay = y + pl[k][1] * h;
        const bx = u + pl[k + 1][0] * w, by = y + pl[k + 1][1] * h;
        const l = Math.sqrt((bx - ax) * (bx - ax) + (by - ay) * (by - ay));
        const ex = (bx - ax) / l * t, ey = (by - ay) / l * t;
        cuad(P(i, ax - ex - ey, ay - ey + ex, d), P(i, bx + ex - ey, by + ey + ex, d),
             P(i, bx + ex + ey, by + ey - ex, d), P(i, ax - ex + ey, ay - ey - ex, d), 'liso', c);
      }
      u += w + gap;
    }
  };
  // Tilted domino tile
  const logo = (i, u, y, r, d) => {
    const c = Math.cos(0.6), s = Math.sin(0.6);
    const pieza = (a0, a1, b0, b1, dd, col) => {
      const f = (a, b) => P(i, u + (a * c - b * s) * r, y + (a * s + b * c) * r, dd);
      cuad(f(a0,b0), f(a1,b0), f(a1,b1), f(a0,b1), 'liso', col);
    };
    pieza(-1, 1, -0.58, 0.58, d, BLANCO);
    pieza(-0.9, -0.05, -0.48, 0.48, d + 0.012, 0x2a6db0);
    pieza(0.05, 0.9, -0.48, 0.48, d + 0.012, ROJO);
    pieza(0.36, 0.6, -0.12, 0.12, d + 0.024, BLANCO);
    pieza(-0.8, -0.58, 0.14, 0.36, d + 0.024, BLANCO);
    pieza(-0.38, -0.16, -0.36, -0.14, d + 0.024, BLANCO);
  };

  // ---------- Massing ----------
  caja(3, 20.4, 0, 3.6, 2.7, 9.4, 'concreto', GRIS);
  const colMuro = [CREMA, AZUL, AZUL, AZUL, AZUL, CREMA, CREMA, CREMA, CREMA];
  for (let i = 0; i < N; i++) {
    q(i, 0, LW[i], 0, 3.62, 0, i > 4 ? 'concreto' : 'liso', colMuro[i]);
    barra(i, 0, LW[i], 0, 0.15, 0.1, 'concreto', 0x77756f);
  }
  for (let i = 0; i < N; i++) {
    const a = W[i];
    caja(a[0] - 0.12, a[0] + 0.12, 0, 3.6, a[1] - 0.12, a[1] + 0.12, 'metal', 0x6f7478);
  }

  // ---------- Roof ----------
  const anillo = (A, ya, B, yb, m, c) => {
    for (let i = 0; i < N; i++) {
      const j = (i + 1) % N;
      cuad([A[i][0], ya, A[i][1]], [A[j][0], ya, A[j][1]],
           [B[j][0], yb, B[j][1]], [B[i][0], yb, B[i][1]], m, c);
    }
  };
  const Y0 = 3.75, Y1 = 4.65, S = 3.0;
  const R1 = off(S), R2 = off(S - 0.25);
  anillo(V, 3.58, V, Y0, 'metal', 0x8b9091);
  anillo(V, 3.6, W, 3.6, 'metal', SOF);
  anillo(V, Y0, R1, Y1, 'metal', TECHO);
  anillo(R1, Y1, R1, 4.84, 'liso', OSC);
  anillo(R1, 4.84, R2, 4.84, 'metal', SOF);
  anillo(R2, 4.84, R2, 4.95, 'metal', 0x8f9494);
  const T = (k) => [R2[k][0], 4.95, R2[k][1]];
  cuad(T(0), T(1), T(7), T(8), 'metal', TECHO);
  cuad(T(1), T(2), T(6), T(7), 'metal', TECHO);
  cuad(T(2), T(3), T(5), T(6), 'metal', TECHO);
  const a3 = T(3), a5 = T(5);
  cuad(a3, T(4), a5, [(a3[0] + a5[0]) / 2, 4.95, (a3[2] + a5[2]) / 2], 'metal', TECHO);

  // Standing seams of the metal sheet
  for (let i = 0; i < N; i++) {
    const L = E[i].L, t0 = tan[i], t1 = tan[(i + 1) % N];
    const n = Math.floor(L / 0.48);
    for (let k = 1; k < n; k++) {
      const u = L * k / n;
      let s = S;
      if (t0 > 0.001) s = Math.min(s, u / t0);
      if (t1 > 0.001) s = Math.min(s, (L - u) / t1);
      s -= 0.05;
      if (s < 0.2) continue;
      const pt = (uu, ss) => [
        V[i][0] + E[i].t[0] * uu - E[i].n[0] * ss,
        Y0 + (Y1 - Y0) * ss / S + 0.025,
        V[i][1] + E[i].t[1] * uu - E[i].n[1] * ss];
      cuad(pt(u - 0.03, 0.02), pt(u + 0.03, 0.02), pt(u + 0.03, s), pt(u - 0.03, s), 'metal', 0x7d8283);
    }
  }
  // Rafters under the eaves
  for (let i = 0; i < 5; i++) {
    const n = Math.max(2, Math.round(LW[i] / 1.6));
    for (let k = 1; k < n; k++) {
      const u = LW[i] * k / n;
      barra(i, u - 0.04, u + 0.04, 3.48, 3.6, 0.6, 'metal', 0x5c6063);
    }
  }

  // ---------- Left wing: small shops and CHISTO ----------
  {
    const L = LW[0];
    const b = [0.15, L * 0.31, L * 0.61, L - 0.12];
    const fondoS = [0xa79f92, 0x5d7a3c, 0xc9c2b4];
    for (let k = 0; k < 3; k++) {
      const u0 = b[k] + 0.1, u1 = b[k + 1] - 0.1;
      barra(0, u0, u1, 2.72, 3.44, 0.14, 'liso', fondoS[k]);
      vitrina(0, u0, u1, 0.15, 2.65, 3, 1, k === 2 ? 0x8d8f8e : 0x4b4f52);
      barra(0, u0, u1, 2.1, 2.17, 0.1, 'metal', 0x5a5e61);
      if (k > 0) barra(0, b[k] - 0.09, b[k] + 0.09, 0, 3.5, 0.16, 'metal', 0x6f7478);
    }
    // sign motifs of the first two shops
    const m0 = (b[0] + b[1]) / 2, m1 = (b[1] + b[2]) / 2;
    q(0, m0 - 0.75, m0 - 0.4, 2.9, 3.25, 0.155, 'liso', 0x3b4d86);
    q(0, m0 - 0.28, m0 + 0.75, 3.0, 3.16, 0.155, 'liso', BLANCO);
    q(0, m1 - 0.65, m1 + 0.65, 2.98, 3.2, 0.155, 'liso', 0xdfe6cf);
    const m2 = (b[2] + b[3]) / 2;
    texto(0, m2 - 0.12, 2.9, 0.38, 'CHISTO', 0.16, 0xb3262b);
    q(0, m2 - 0.9, m2 + 0.9, 2.78, 2.82, 0.155, 'liso', 0x6b5b50);
  }

  // ---------- Domino's blue fascia ----------
  for (let i = 1; i < 5; i++) {
    barra(i, i === 1 ? 0.2 : 0.02, LW[i] - 0.02, 2.8, 3.48, 0.16, 'liso', AZUL);
    q(i, i === 1 ? 0.2 : 0.02, LW[i] - 0.02, 2.8, 2.85, 0.175, 'liso', AZUL2);
  }

  // Straight front: blue shutter with phone number, window with offers
  {
    const z = W[1][1];
    const x0 = 8.85, x1 = 12.35;
    pano('frente', x0, x1, 0.15, 2.75, z - 0.03, 'metal', 0x24477f);
    for (let k = 0; k < 16; k++) {
      const y = 0.25 + k * 0.155;
      pano('frente', x0, x1, y, y + 0.03, z - 0.045, 'metal', AZUL2);
    }
    caja(x0 - 0.12, x0, 0, 2.8, z - 0.12, z, 'metal', 0x6f7478);
    caja(x1, x1 + 0.14, 0, 2.8, z - 0.12, z, 'metal', 0x6f7478);
    caja(9.35, 11.95, 1.15, 1.95, z - 0.09, z, 'liso', ROJO);
    aviso('frente', 9.37, 11.93, 1.17, 1.93, z - 0.105, '7436538', { fondo: ROJO, tinta: 0xffffff });
    aviso('frente', 9.7, 11.6, 2.05, 2.36, z - 0.07, 'DOMICILIOS', { fondo: 0x24477f, tinta: 0xffffff });
    aviso('frente', 9.7, 11.6, 0.75, 1.05, z - 0.07, 'DOMINOS.COM.CO', { fondo: 0x24477f, tinta: 0xffffff });
    ventana('frente', 12.55, 14.55, 0.2, 2.72, z, { vidrio: VID, marco: 0x5d6366, nx: 2, ny: 1 });
    pano('frente', 12.72, 14.38, 0.5, 2.15, z - 0.08, 'liso', BLANCO);
    aviso('frente', 12.8, 14.3, 1.6, 2.05, z - 0.095, 'PROMO', { fondo: BLANCO, tinta: 0x1d4f94 });
    aviso('frente', 12.8, 13.5, 0.75, 1.35, z - 0.095, '-20', { fondo: BLANCO, tinta: 0xc8282f });
    aviso('frente', 13.6, 14.3, 0.75, 1.35, z - 0.095, '-38', { fondo: BLANCO, tinta: 0x1d4f94 });
    texto(1, LW[1] - 1.25, 2.98, 0.34, "Domino's", 0.18, 0xffffff);
    logo(1, LW[1] - 2.65, 3.15, 0.21, 0.18);
  }

  // Facet with the pizza poster
  {
    const L = LW[2];
    vitrina(2, 0.3, 2.0, 0.15, 2.72, 2, 1, 0x5d6366);
    barra(2, 2.08, 2.28, 0, 2.8, 0.14, 'metal', 0x6f7478);
    vitrina(2, 2.36, L - 0.3, 0.15, 2.72, 3, 1, 0x5d6366);
    const c = (2.36 + L - 0.3) / 2, w = 1.25;
    q(2, c - w, c + w, 0.4, 2.35, 0.11, 'liso', 0xd9d2c8);
    const disco = (rx, ry, d, col) => {
      const n = 10;
      for (let k = 0; k < n; k++) {
        const v0 = -Math.cos(Math.PI * k / n), v1 = -Math.cos(Math.PI * (k + 1) / n);
        const h0 = Math.max(0.03, Math.sqrt(Math.max(0, 1 - v0 * v0)));
        const h1 = Math.max(0.03, Math.sqrt(Math.max(0, 1 - v1 * v1)));
        cuad(P(2, c - h0 * rx, 1.38 + v0 * ry, d), P(2, c + h0 * rx, 1.38 + v0 * ry, d),
             P(2, c + h1 * rx, 1.38 + v1 * ry, d), P(2, c - h1 * rx, 1.38 + v1 * ry, d), 'liso', col);
      }
    };
    disco(1.15, 0.92, 0.125, 0xb8622c);
    disco(1.0, 0.79, 0.14, 0xd98a3a);
    const pep = [[-0.55,0.1],[-0.2,0.45],[0.3,0.42],[0.62,0.05],[0.15,0],[-0.25,-0.3],[0.35,-0.42],[-0.6,-0.25],[0,-0.6]];
    for (const p of pep) {
      const r = 0.13, uu = c + p[0], y = 1.38 + p[1];
      cuad(P(2,uu - r,y,0.155), P(2,uu,y - r,0.155), P(2,uu + r,y,0.155), P(2,uu,y + r,0.155), 'liso', 0xb02a1e);
    }
    texto(2, 1.5, 2.98, 0.34, "Domino's", 0.18, 0xffffff);
    logo(2, 0.24, 3.15, 0.2, 0.18);
  }

  // Corner facet: main Domino's entrance
  {
    const L = LW[3], m = L / 2;
    vitrina(3, 0.2, m - 0.75, 0.15, 2.72, 2, 1, 0x4b5054);
    vitrina(3, m + 0.75, L - 0.2, 0.15, 2.72, 2, 1, 0x4b5054);
    vitrina(3, m - 0.68, m + 0.68, 0.05, 2.25, 2, 1, 0x2f3437);
    vitrina(3, m - 0.68, m + 0.68, 2.27, 2.75, 1, 1, 0x2f3437);
    barra(3, m - 0.12, m - 0.08, 0.9, 1.4, 0.15, 'metal', 0xc5c8c9);
    barra(3, m + 0.08, m + 0.12, 0.9, 1.4, 0.15, 'metal', 0xc5c8c9);
    q(3, 0.35, m - 0.85, 0.22, 0.6, 0.1, 'liso', ROJO);
    texto(3, m + 0.25, 2.96, 0.4, "Domino's", 0.18, 0xffffff);
    logo(3, m - 1.35, 3.15, 0.24, 0.18);
  }

  // Right side facet
  {
    const L = LW[4];
    vitrina(4, 0.25, L * 0.5 - 0.1, 0.15, 2.72, 2, 1, 0x4b5054);
    vitrina(4, L * 0.5 + 0.1, L - 0.3, 0.15, 2.72, 2, 1, 0x4b5054);
    q(4, L * 0.5 + 0.25, L * 0.5 + 0.95, 0.7, 1.9, 0.11, 'liso', BLANCO);
    q(4, L * 0.5 + 0.32, L * 0.5 + 0.88, 1.2, 1.8, 0.125, 'liso', ROJO);
    texto(4, L / 2 + 0.2, 2.98, 0.34, "Domino's", 0.18, 0xffffff);
    logo(4, L / 2 - 1.2, 3.15, 0.21, 0.18);
  }

  // ---------- Back: service doors and high windows (inferred) ----------
  for (let i = 5; i < 8; i++) {
    const L = LW[i], n = Math.max(2, Math.round(L / 2.6));
    for (let k = 0; k < n; k++) {
      const u = L * (k + 0.5) / n;
      if (k % 2 === 0) {
        barra(i, u - 0.5, u + 0.5, 0.05, 2.2, 0.06, 'metal', 0x5f6568);
        q(i, u + 0.32, u + 0.4, 1.0, 1.12, 0.075, 'metal', 0xc5c8c9);
      } else {
        vitrina(i, u - 0.75, u + 0.75, 1.9, 2.7, 2, 1, 0x5d6366);
      }
    }
    barra(i, 0.05, L - 0.05, 3.0, 3.4, 0.08, 'liso', GRIS);
  }

  // ---------- Left end: shopfront continuing round the corner ----------
  {
    const L = LW[8];
    // this edge runs from the back towards the street
    vitrina(8, L - 3.0, L - 0.3, 0.15, 2.65, 3, 1, 0x4b4f52);
    vitrina(8, L - 6.0, L - 3.3, 0.15, 2.65, 3, 1, 0x4b4f52);
    barra(8, L - 6.0, L - 0.3, 2.72, 3.44, 0.12, 'liso', 0xa79f92);
    barra(8, 0.8, 1.75, 0.05, 2.2, 0.06, 'metal', 0x5f6568);
  }
}
