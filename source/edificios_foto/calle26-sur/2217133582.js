export const medidas = { ancho: 12.7, fondo: 18.1, alto: 5.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NAR = 0xe5482b, NEG = 0x1d1c1f, H = 4.5, BANDA = 3.3;
  const P = [[3.5, 4.0], [8.5, 0.0], [12.7, 18.1], [0.0, 18.1]];

  // Oblique wall frames: u runs left to right seen from outside, o = offset outwards
  const muroDe = (A, B) => {
    const dx = B[0] - A[0], dz = B[1] - A[1], L = Math.sqrt(dx * dx + dz * dz);
    return { A, L, dx: dx / L, dz: dz / L };
  };
  const F = muroDe(P[0], P[1]);
  const D = muroDe(P[1], P[2]);
  const T = muroDe(P[2], P[3]);
  const I = muroDe(P[3], P[0]);
  const pt = (w, u, y, o) => [w.A[0] + w.dx * u + w.dz * o, y, w.A[1] + w.dz * u - w.dx * o];
  const rect = (w, u0, u1, y0, y1, o, m, c) =>
    cuad(pt(w, u0, y0, o), pt(w, u1, y0, o), pt(w, u1, y1, o), pt(w, u0, y1, o), m, c);
  const horiz = (w, u0, u1, y, o0, o1, m, c) =>
    cuad(pt(w, u0, y, o0), pt(w, u1, y, o0), pt(w, u1, y, o1), pt(w, u0, y, o1), m, c);
  const canto = (w, u, y0, y1, o0, o1, m, c) =>
    cuad(pt(w, u, y0, o0), pt(w, u, y0, o1), pt(w, u, y1, o1), pt(w, u, y1, o0), m, c);
  const bloque = (w, u0, u1, y0, y1, o0, o1, m, c) => {
    rect(w, u0, u1, y0, y1, o1, m, c);
    horiz(w, u0, u1, y0, o0, o1, m, c);
    horiz(w, u0, u1, y1, o0, o1, m, c);
    canto(w, u0, y0, y1, o0, o1, m, c);
    canto(w, u1, y0, y1, o0, o1, m, c);
  };
  const trazo = (w, a, b, g, o, c) => {
    const du = b[0] - a[0], dy = b[1] - a[1], l = Math.sqrt(du * du + dy * dy);
    const nu = -dy / l * g / 2, ny = du / l * g / 2;
    cuad(pt(w, a[0] - nu, a[1] - ny, o), pt(w, b[0] - nu, b[1] - ny, o),
         pt(w, b[0] + nu, b[1] + ny, o), pt(w, a[0] + nu, a[1] + ny, o), 'liso', c);
  };

  // Wall with real recessed openings [u0, u1, y0, y1, depth]
  const muro = (w, y1, huecos, m, c) => {
    let u = 0;
    huecos.forEach(([a, b, h0, h1, d]) => {
      if (a > u) rect(w, u, a, 0, y1, 0, m, c);
      if (h0 > 0) rect(w, a, b, 0, h0, 0, m, c);
      if (h1 < y1) rect(w, a, b, h1, y1, 0, m, c);
      canto(w, a, h0, h1, -d, 0, m, c);
      canto(w, b, h0, h1, -d, 0, m, c);
      horiz(w, a, b, h0, -d, 0, m, c);
      horiz(w, a, b, h1, -d, 0, m, c);
      u = b;
    });
    if (u < w.L) rect(w, u, w.L, 0, y1, 0, m, c);
  };

  // Small block lettering for signs on oblique walls
  const LET = {
    A: '25755', B: '65656', C: '34443', D: '65556', E: '74647', G: '34553', I: '72227',
    J: '11152', L: '44447', M: '57755', N: '65555', O: '75557', S: '34216', T: '72222',
    U: '55557', V: '55552', '0': '75557', '1': '26227', '2': '71747', '3': '71717',
    '4': '55711', '8': '75757'
  };
  const texto = (w, s, u0, u1, y0, y1, o, c) => {
    const pu = (u1 - u0) / (s.length * 4 - 1), py = (y1 - y0) / 5;
    for (let k = 0; k < s.length; k++) {
      const g = LET[s[k]];
      if (!g) continue;
      for (let r = 0; r < 5; r++) {
        const bits = Number(g[r]);
        let ini = -1;
        for (let q = 0; q <= 3; q++) {
          const on = q < 3 && ((bits >> (2 - q)) & 1) === 1;
          if (on && ini < 0) ini = q;
          if (!on && ini >= 0) {
            const b = u0 + k * 4 * pu;
            rect(w, b + ini * pu, b + q * pu, y1 - (r + 1) * py, y1 - r * py, o, 'liso', c);
            ini = -1;
          }
        }
      }
    }
  };

  // ---------- Walls ----------
  const V = [0.45, 2.55, 1.22, 2.5, 0.12];
  const PU = [3.9, 4.97, 0.1, 2.45, 0.15];
  const PL = [9.15, 10.15, 0.05, 2.4, 0.15];
  const PG = [10.55, 13.95, 0.0, 2.8, 0.2];
  muro(F, BANDA, [V, PU], 'liso', NAR);
  muro(I, BANDA, [PL, PG], 'liso', NAR);
  rect(F, 0, F.L, BANDA, H, 0, 'liso', NEG);
  rect(I, 0, I.L, BANDA, H, 0, 'liso', NEG);
  rect(D, 0, D.L, 0, H, 0, 'ladrillo', 0x9a6650);
  rect(T, 0, T.L, 0, H, 0, 'concreto', 0xb5b0a6);

  // ---------- Roof behind the parapet ----------
  const Q = P.map(([x, z]) => [6.4 + (x - 6.4) * 0.95, 10.5 + (z - 10.5) * 0.965]);
  const YT = 3.95;
  cuad([Q[0][0], YT, Q[0][1]], [Q[1][0], YT, Q[1][1]],
       [Q[2][0], YT, Q[2][1]], [Q[3][0], YT, Q[3][1]], 'concreto', 0x8b8a85);
  for (let k = 0; k < 4; k++) {
    const a = P[k], b = P[(k + 1) % 4], c = Q[(k + 1) % 4], d = Q[k];
    cuad([a[0], H, a[1]], [b[0], H, b[1]], [c[0], H, c[1]], [d[0], H, d[1]], 'concreto', 0x3a393a);
    cuad([d[0], YT, d[1]], [c[0], YT, c[1]], [c[0], H, c[1]], [d[0], H, d[1]], 'concreto', 0x77736d);
  }
  for (let z = 5; z < 17.3; z += 0.8) {
    const xi = 3.5 * (18.1 - z) / 14.1 + 0.45, xd = 8.5 + 4.2 * z / 18.1 - 0.45;
    caja(xi, xd, YT - 0.03, YT + 0.06, z, z + 0.12, 'concreto', 0x999891);
  }

  // ---------- Main facade: barred window ----------
  rect(F, V[0], V[1], V[2], V[3], -0.12, 'vidrio', 0x3c454b);
  for (let k = 0; k <= 4; k++) {
    const u = V[0] + 0.03 + k * (V[1] - V[0] - 0.06) / 4;
    bloque(F, u - 0.03, u + 0.03, V[2], V[3], -0.12, -0.06, 'metal', 0x2b2a2c);
  }
  [V[2], 2.05, V[3] - 0.06].forEach(y =>
    bloque(F, V[0], V[1], y, y + 0.05, -0.12, -0.05, 'metal', 0x2b2a2c));
  for (let k = 1; k < 16; k++) {
    const u = V[0] + k * (V[1] - V[0]) / 16;
    rect(F, u - 0.01, u + 0.01, V[2], V[3], -0.02, 'metal', 0x4a4647);
  }
  [1.32, 1.68, 2.05, 2.41].forEach(y =>
    rect(F, V[0], V[1], y, y + 0.025, -0.015, 'metal', 0x4a4647));
  bloque(F, V[0] - 0.05, V[1] + 0.05, V[2] - 0.07, V[2], 0, 0.05, 'liso', 0xb93c26);

  // Dark louvred door: dark glass behind the metal slats
  rect(F, PU[0], PU[1], PU[2], PU[3], -0.15, 'vidrio', 0x1e1d20);
  bloque(F, PU[0], PU[1], PU[2], 0.42, -0.15, -0.09, 'metal', 0x1e1d20);
  for (let k = 0; k < 20; k++) {
    const y = 0.42 + k * 0.095;
    cuad(pt(F, PU[0] + 0.09, y, -0.09), pt(F, PU[1] - 0.09, y, -0.09),
         pt(F, PU[1] - 0.09, y + 0.075, -0.145), pt(F, PU[0] + 0.09, y + 0.075, -0.145), 'metal', 0x39373b);
  }
  bloque(F, PU[0], PU[0] + 0.08, PU[2], PU[3], -0.15, -0.04, 'metal', 0x171719);
  bloque(F, PU[1] - 0.08, PU[1], PU[2], PU[3], -0.15, -0.04, 'metal', 0x171719);
  bloque(F, PU[0], PU[1], PU[3] - 0.08, PU[3], -0.15, -0.04, 'metal', 0x171719);

  // Black and white mural with light-blue graffiti
  rect(F, 4.99, F.L - 0.02, 0.36, 2.55, 0.015, 'liso', 0x18181b);
  for (let k = 0; k < 17; k++) {
    const y = 0.56 + k * 0.108;
    const s = (k - 8) / 8.5;
    const ancho = 0.88 * Math.sqrt(1 - s * s * 0.8);
    let prev = null;
    for (let j = 0; j <= 5; j++) {
      const q = [5.03 + ancho * j / 5, y + 0.045 * Math.sin(j * 1.35 + k * 0.45)];
      if (prev) trazo(F, prev, q, 0.045, 0.025, 0xdedfdd);
      prev = q;
    }
  }
  rect(F, 5.2, 5.42, 1.62, 1.72, 0.032, 'liso', 0x141416);
  rect(F, 5.6, 5.8, 1.62, 1.72, 0.032, 'liso', 0x141416);
  rect(F, 5.32, 5.68, 1.0, 1.09, 0.032, 'liso', 0x141416);
  const azul = [
    [[5.85, 2.4], [6.2, 2.15]], [[6.2, 2.15], [5.92, 1.95]], [[5.92, 1.95], [6.3, 1.75]],
    [[6.3, 2.42], [6.12, 1.85]], [[6.3, 1.75], [5.95, 1.5]], [[5.95, 1.5], [6.28, 1.3]],
    [[6.05, 1.65], [6.1, 1.12]]
  ];
  azul.forEach(([a, b]) => trazo(F, a, b, 0.075, 0.038, 0x86bfdc));

  // Yellow for-sale banner
  bloque(F, 4.35, 6.34, 2.62, 3.75, 0, 0.05, 'liso', 0xe9d64f);
  texto(F, 'SE VENDE', 4.45, 6.24, 3.32, 3.68, 0.06, 0xc83336);
  texto(F, 'ESTE INMUEBLE', 4.45, 6.24, 2.99, 3.23, 0.06, 0x26273a);
  texto(F, 'CEL 311 8082284', 4.42, 6.27, 2.69, 2.9, 0.06, 0x26273a);

  // Utility meter box by the left corner
  bloque(F, 0.08, 0.3, 0.3, 0.95, 0, 0.07, 'metal', 0x2a2a2c);

  // ---------- Left side: entrances ----------
  rect(I, PL[0], PL[1], PL[2], PL[3], -0.15, 'metal', 0x252427);
  bloque(I, PL[0] + 0.12, PL[1] - 0.12, 0.25, 1.1, -0.15, -0.11, 'metal', 0x363438);
  bloque(I, PL[0] + 0.12, PL[1] - 0.12, 1.25, 2.2, -0.15, -0.11, 'metal', 0x363438);
  // Dark glazing behind the barred entrance gate
  rect(I, PG[0], PG[1], PG[2], PG[3], -0.2, 'vidrio', 0x1b1a1d);
  for (let k = 0; k <= 4; k++) {
    const u = PG[0] + 0.04 + k * (PG[1] - PG[0] - 0.08) / 4;
    bloque(I, u - 0.04, u + 0.04, 0, PG[3], -0.2, -0.11, 'metal', 0x302e32);
  }
  for (let k = 1; k < 24; k++) {
    const u = PG[0] + k * (PG[1] - PG[0]) / 24;
    rect(I, u - 0.012, u + 0.012, 0.05, PG[3], -0.17, 'metal', 0x3b393d);
  }
  [0.05, 1.1, 2.1, 2.7].forEach(y =>
    bloque(I, PG[0], PG[1], y, y + 0.07, -0.2, -0.12, 'metal', 0x302e32));

  // Painted logo and name on the black band
  const disco = (w, u, y, ru, ry, o, c) => {
    const q = k => pt(w, u + ru * Math.cos(k * Math.PI / 6), y + ry * Math.sin(k * Math.PI / 6), o);
    for (let k = 0; k < 6; k++) cuad(pt(w, u, y, o), q(2 * k), q(2 * k + 1), q(2 * k + 2), 'liso', c);
  };
  disco(I, 2.75, 3.72, 0.55, 0.62, 0.02, 0xe4e2df);
  disco(I, 2.75, 3.68, 0.34, 0.42, 0.03, 0x29282b);
  disco(I, 2.62, 3.78, 0.09, 0.09, 0.04, 0xf0eeea);
  disco(I, 2.9, 3.78, 0.09, 0.09, 0.04, 0xf0eeea);
  trazo(I, [2.55, 3.5], [2.95, 3.5], 0.06, 0.04, 0xf0eeea);
  texto(I, 'AJOLADAS', 3.6, 7.1, 3.86, 4.3, 0.02, 0xeeece8);
  texto(I, 'SEGUN MAS', 3.6, 6.3, 3.46, 3.73, 0.02, 0xeeece8);

  // Pale graffiti near the back end
  [
    [[0.9, 1.0], [1.3, 2.1]], [[1.3, 2.1], [1.55, 1.1]], [[1.55, 1.1], [2.0, 2.0]],
    [[2.0, 2.0], [2.15, 1.0]], [[2.15, 1.0], [2.8, 1.75]], [[2.8, 1.75], [2.4, 1.95]],
    [[1.0, 1.35], [3.0, 1.45]]
  ].forEach(([a, b]) => trazo(I, a, b, 0.07, 0.02, 0xd8c9c2));

  // Round sign by the corner
  bloque(I, 14.02, 14.12, 2.95, 3.1, 0, 0.06, 'metal', 0x222222);
  disco(I, 14.05, 3.03, 0.38, 0.38, 0.065, 0x2a1815);
  disco(I, 14.05, 3.03, 0.31, 0.31, 0.075, 0xa83a28);
  trazo(I, [13.88, 3.03], [14.22, 3.03], 0.08, 0.085, 0xe5c9a0);

  // ---------- Razor-wire coils on the parapet ----------
  [F, I].forEach(w => {
    const n = Math.floor((w.L - 0.6) / 0.3);
    for (let k = 0; k <= n; k++) {
      const uc = 0.3 + k * (w.L - 0.6) / n;
      const q = (j, e) => {
        const a = j * Math.PI / 4;
        return pt(w, uc + 0.2 * Math.cos(a) + e, 4.71 + 0.22 * Math.sin(a), -0.17 + 0.18 * Math.cos(a));
      };
      for (let j = 0; j < 8; j++)
        cuad(q(j, -0.014), q(j + 1, -0.014), q(j + 1, 0.014), q(j, 0.014), 'metal', 0xb9bab8);
    }
    rect(w, 0.1, w.L - 0.1, 4.7, 4.72, -0.17, 'metal', 0x9b9c9a);
    for (let k = 0; k <= 5; k++) {
      const u = 0.25 + k * (w.L - 0.5) / 5;
      rect(w, u - 0.02, u + 0.02, H - 0.02, 4.93, -0.17, 'metal', 0x6d6a68);
    }
  });
}
