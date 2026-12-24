export const medidas = { ancho: 11.9, fondo: 20.2, alto: 7.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xe9e7e1, BL2 = 0xdedcd5, ROJO = 0xa82a2b, NEGRO = 0x1d1c1d, MADERA = 0x4a3229;
  const VID = 0x2c3539, GRIS = 0x9a9a96, GRAF = 0x6b4a40;

  // ---------- curved corner path (starts at the party line, runs left, then back) ----------
  const W = [[4.8,0.15],[3.7,0.15],[2.95,0.45],[2.25,1.2],[1.55,2.15],[1.0,3.1],[0.6,4.2],[0.5,5.2],[0.5,19.8]];
  const S = [0], D = [], N = [];
  for (let i = 0; i < W.length - 1; i++) {
    const dx = W[i+1][0] - W[i][0], dz = W[i+1][1] - W[i][1], l = Math.hypot(dx, dz);
    S.push(S[i] + l);
    D.push([-dz / l, dx / l]);
  }
  for (let i = 0; i < W.length; i++) {
    const a = D[Math.max(0, i - 1)], b = D[Math.min(D.length - 1, i)];
    const nx = a[0] + b[0], nz = a[1] + b[1], l = Math.hypot(nx, nz);
    N.push([nx / l, nz / l]);
  }
  N[0] = [0, -1];
  const FIN = S[S.length - 1];
  const P = (s, y, off) => {
    let i = 0;
    while (i < W.length - 2 && s > S[i+1]) i++;
    const t = Math.max(0, Math.min(1, (s - S[i]) / (S[i+1] - S[i])));
    const m = (a, b) => a + (b - a) * t;
    return [m(W[i][0], W[i+1][0]) + off * m(N[i][0], N[i+1][0]), y,
            m(W[i][1], W[i+1][1]) + off * m(N[i][1], N[i+1][1])];
  };
  // strip along the path; may slope between (y0,o0) and (y1,o1)
  const tira = (s0, s1, y0, y1, o0, o1, mat, col) => {
    const c = [s0];
    for (const v of S) if (v > s0 + 0.001 && v < s1 - 0.001) c.push(v);
    c.push(s1);
    for (let i = 0; i < c.length - 1; i++)
      cuad(P(c[i], y0, o0), P(c[i+1], y0, o0), P(c[i+1], y1, o1), P(c[i], y1, o1), mat, col);
  };
  const ventCurva = (s0, s1, y0, y1, nx, ny, marco, g) => {
    tira(s0, s1, y0, y1, 0.03, 0.03, 'vidrio', VID);
    for (let i = 0; i <= nx; i++) {
      const s = s0 + (s1 - s0 - g) * i / nx;
      tira(s, s + g, y0, y1, 0.07, 0.07, 'liso', marco);
    }
    for (let j = 0; j <= ny; j++) {
      const y = y0 + (y1 - y0 - g) * j / ny;
      tira(s0, s1, y, y + g, 0.075, 0.075, 'liso', marco);
    }
    tira(s0, s1, y0, y0, 0, 0.075, 'liso', marco);
    tira(s0, s1, y1, y1, 0, 0.075, 'liso', marco);
  };

  // ---------- stroke lettering, on a 2 x 4 grid ----------
  const F = {
    A: [[0,0,0,3],[0,3,1,4],[1,4,2,3],[2,3,2,0],[0,1.6,2,1.6]],
    C: [[2,4,0,4],[0,4,0,0],[0,0,2,0]],
    D: [[0,0,0,4],[0,4,1.4,4],[1.4,4,2,3],[2,3,2,1],[2,1,1.4,0],[1.4,0,0,0]],
    E: [[0,0,0,4],[0,4,2,4],[0,2,1.6,2],[0,0,2,0]],
    H: [[0,0,0,4],[2,0,2,4],[0,2,2,2]],
    I: [[1,0,1,4]],
    J: [[2,4,2,0],[2,0,0,0],[0,0,0,1.2]],
    L: [[0,4,0,0],[0,0,2,0]],
    M: [[0,0,0,4],[0,4,1,2],[1,2,2,4],[2,4,2,0]],
    N: [[0,0,0,4],[0,4,2,0],[2,0,2,4]],
    O: [[0,0,0,4],[0,4,2,4],[2,4,2,0],[2,0,0,0]],
    R: [[0,0,0,4],[0,4,2,4],[2,4,2,2],[2,2,0,2],[0.8,2,2,0]],
    S: [[2,4,0,4],[0,4,0,2],[0,2,2,2],[2,2,2,0],[2,0,0,0]],
    T: [[0,4,2,4],[1,4,1,0]],
    U: [[0,4,0,0],[0,0,2,0],[2,0,2,4]],
    V: [[0,4,1,0],[1,0,2,4]],
    W: [[0,4,0.4,0],[0.4,0,1,2.4],[1,2.4,1.6,0],[1.6,0,2,4]],
    Y: [[0,4,1,2],[2,4,1,2],[1,2,1,0]]
  };
  F['Ó'] = F.O.concat([[0.8,4.6,1.4,5.1]]);
  const texto = (str, map, paso, w, y0, h, t, col) => {
    for (let k = 0; k < str.length; k++) {
      const g = F[str[k]];
      if (!g) continue;
      for (const q of g) {
        let ax = k * paso + q[0] * w / 2, ay = y0 + q[1] * h / 4;
        let bx = k * paso + q[2] * w / 2, by = y0 + q[3] * h / 4;
        const l = Math.hypot(bx - ax, by - ay), ex = (bx - ax) / l * t / 2, ey = (by - ay) / l * t / 2;
        ax -= ex; ay -= ey; bx += ex; by += ey;
        cuad(map(ax - ey, ay + ex), map(bx - ey, by + ex), map(bx + ey, by - ex), map(ax + ey, ay - ex), 'liso', col);
      }
    }
  };
  const disco = (cx, cy, r, z, col) => {
    const n = 20, p = i => [cx + r * Math.cos(i * 2 * Math.PI / n), cy + r * Math.sin(i * 2 * Math.PI / n), z];
    for (let i = 0; i < n; i += 2) cuad([cx, cy, z], p(i), p(i + 1), p(i + 2), 'liso', col);
  };

  // ================= MASSING =================
  // left (curved) building: rear body and curved front
  caja(0.52, 4.8, 0, 6.4, 5.2, 19.8, 'concreto', 0xcfccc4);
  tira(0, FIN, 0, 7.0, 0, 0, 'ladrillo', BL);
  for (let i = 0; i < 7; i++) {
    const a = W[i], b = W[i+1];
    cuad([4.8, 6.4, 5.2], [a[0], 6.4, a[1]], [(a[0]+b[0])/2, 6.4, (a[1]+b[1])/2], [b[0], 6.4, b[1]], 'concreto', GRIS);
  }
  // right building
  caja(4.8, 9.3, 2.6, 6.4, 0.15, 1.7, 'liso', BL2);
  caja(4.8, 9.3, 0, 6.4, 1.7, 19.8, 'concreto', 0xd4d1c9);
  caja(9.3, 11.75, 0, 6.4, 0.4, 19.8, 'concreto', BL);
  // parapets
  caja(11.55, 11.75, 6.4, 7.1, 0.3, 14, 'concreto', BL);
  caja(11.55, 11.75, 6.4, 6.75, 14, 19.8, 'concreto', BL);
  caja(4.7, 4.9, 6.4, 7.05, 0.3, 19.8, 'concreto', BL2);
  caja(0.5, 11.75, 6.4, 6.75, 19.6, 19.8, 'concreto', BL2);
  // low pitched sheet roofs behind the parapets
  inclinado(4.9, 11.55, 6.85, 0.45, 6.43, 19.6, 'metal', 0x8f918f);
  for (let i = 0; i < 12; i++) {
    const x = 5.2 + i * 0.54;
    inclinado(x, x + 0.06, 6.88, 0.45, 6.46, 19.6, 'metal', 0x747674);
  }
  techo(0.6, 4.7, 5.3, 19.6, 6.43, 'concreto', 0x85837e);
  caja(2.2, 3.4, 6.4, 6.8, 9, 10.4, 'metal', 0xa9adad);

  // ================= CURVED CORNER =================
  // sign band
  tira(0, 11, 5.5, 7.05, 0.09, 0.09, 'liso', 0xeceae5);
  tira(0, 11, 5.5, 5.5, 0, 0.09, 'liso', BL2);
  tira(0, 11, 7.05, 7.05, -0.12, 0.12, 'concreto', 0x8f8c86);
  tira(0, 11, 6.99, 7.05, 0.12, 0.12, 'concreto', 0x8f8c86);
  tira(0, 11, 6.4, 7.05, -0.12, -0.12, 'concreto', BL2);
  const mapa = s0 => (u, y) => P(Math.max(0, s0 - u), y, 0.115);
  texto('CENTRO DE CONCILIACIÓN', mapa(9.35), 0.42, 0.29, 5.98, 0.72, 0.12, NEGRO);
  texto('AVALADO MINISTERIO DE JUSTICIA Y DEL DERECHO', mapa(6.9), 0.155, 0.095, 5.64, 0.17, 0.028, 0x2a2a2a);
  // upper windows
  for (const s of [2.4, 4.05, 5.6, 7.6]) ventCurva(s, s + 0.62, 4.5, 5.38, 3, 2, 0x4a4643, 0.045);
  // ground floor: dark timber shopfront
  tira(0, 11, 0, 3.7, 0.015, 0.015, 'liso', MADERA);
  for (let j = 0; j < 7; j++) {
    const y = 2.5 + j * 0.13;
    tira(0.1, 10.9, y, y + 0.09, 0.09, 0.03, 'liso', 0x6d4a3a);
  }
  tira(0, 11, 0, 0.85, 0.05, 0.05, 'liso', 0x393a3b);
  tira(0, 11, 0.85, 0.85, 0, 0.1, 'liso', 0x5b3b2d);
  tira(0, 11, 0.78, 0.85, 0.1, 0.1, 'liso', 0x5b3b2d);
  tira(0.1, 0.85, 0.85, 2.4, 0.04, 0.04, 'liso', 0x3d3d3c);
  ventCurva(0.95, 3.75, 0.9, 2.4, 4, 1, 0x6a4331, 0.08);
  tira(3.9, 4.75, 0.9, 2.4, 0.06, 0.06, 'liso', 0xe3a52c);
  tira(4.0, 4.65, 1.75, 2.25, 0.07, 0.07, 'liso', 0xf0e3c4);
  tira(4.0, 4.65, 1.1, 1.5, 0.07, 0.07, 'liso', 0xb5432b);
  ventCurva(4.95, 6.9, 0.9, 2.4, 3, 1, 0x6a4331, 0.08);
  ventCurva(7.4, 9.6, 0.9, 2.4, 3, 1, 0x6a4331, 0.08);
  // graffiti on the plinth
  const gz = (a, b, c, d) => cuad(P(a, b, 0.065), P(c, d, 0.065), P(c, d + 0.05, 0.065), P(a, b + 0.05, 0.065), 'liso', 0xa9aaa8);
  for (let i = 0; i < 9; i++) {
    const s = 0.3 + i * 0.42;
    gz(s, 0.2 + (i % 3) * 0.08, s + 0.22, 0.62 - (i % 2) * 0.1);
    gz(s + 0.22, 0.62 - (i % 2) * 0.1, s + 0.42, 0.25);
  }
  // brown awning
  tira(0, 11, 3.35, 3.9, 0.44, 0, 'liso', 0x5a463d);
  tira(0, 11, 3.17, 3.35, 0.44, 0.44, 'liso', 0x463630);
  tira(0, 11, 3.34, 3.34, 0, 0.44, 'liso', 0x33271f);
  for (let i = 0; i <= 11; i++) tira(i * 0.98, i * 0.98 + 0.04, 3.37, 3.92, 0.44, 0, 'liso', 0x3d2f29);

  // ================= PARTY PILASTER =================
  caja(4.72, 4.98, 0, 7.3, 0, 0.35, 'concreto', 0xc9c6bf);
  caja(4.66, 5.04, 7.3, 7.38, -0.06, 0.4, 'metal', 0x4b4b4b);
  caja(4.78, 4.86, 0, 6.9, -0.08, 0, 'metal', 0x8d8f8f);

  // ================= RED RESTAURANT =================
  // graffiti parapet band
  caja(4.98, 9.3, 5.85, 7.1, 0.03, 0.35, 'liso', BL);
  caja(4.98, 9.3, 7.1, 7.15, 0, 0.38, 'concreto', 0x99958e);
  const plano = (x0, z) => (u, y) => [x0 + u, y, z];
  texto('MWC', plano(6.55, 0.015), 0.92, 0.62, 6.12, 0.72, 0.3, GRAF);
  texto('MWC', plano(6.55, 0.005), 0.92, 0.62, 6.12, 0.72, 0.17, 0xe4dcd6);
  disco(5.75, 6.45, 0.48, 0.02, GRAF);
  disco(5.75, 6.45, 0.41, 0.012, 0xe4dcd6);
  disco(5.58, 6.53, 0.11, 0.004, GRAF);
  disco(5.92, 6.53, 0.11, 0.004, GRAF);
  pano('frente', 5.52, 5.98, 6.17, 6.29, 0.004, 'liso', GRAF);
  for (let i = 0; i < 4; i++) pano('frente', 5.56 + i * 0.11, 5.62 + i * 0.11, 6.19, 6.27, -0.002, 'liso', 0xe4dcd6);
  // red wall and piers
  caja(4.98, 9.3, 2.5, 4.85, 0.08, 0.2, 'liso', ROJO);
  caja(4.98, 5.3, 0, 2.6, 0.08, 1.7, 'liso', ROJO);
  caja(8.8, 9.3, 0, 2.6, 0.08, 1.7, 'liso', ROJO);
  // yellow sign with burger
  caja(5.12, 8.92, 3.55, 4.9, -0.03, 0.1, 'liso', 0xcbb964);
  disco(7.02, 4.22, 0.57, -0.036, 0xdccd82);
  disco(5.75, 4.2, 0.42, -0.036, 0xd5c573);
  disco(8.3, 4.2, 0.42, -0.036, 0xd5c573);
  pano('frente', 6.72, 7.32, 4.36, 4.5, -0.044, 'liso', 0xb98a2e);
  pano('frente', 6.8, 7.24, 4.5, 4.6, -0.044, 'liso', 0xb98a2e);
  pano('frente', 6.7, 7.34, 4.27, 4.33, -0.044, 'liso', 0x5d7a33);
  aviso('frente', 6.42, 7.62, 3.78, 4.17, -0.05, 'Gapore', {fondo: 0x4b4229, tinta: 0xf2e7b4});
  // pink awning
  inclinado(5.0, 9.2, 3.35, 0.08, 2.78, -0.85, 'liso', 0xcf9693);
  caja(5.0, 9.2, 2.6, 2.79, -0.88, -0.84, 'liso', 0xb9605f);
  for (const x of [5.0, 9.2])
    cuad([x, 3.35, 0.08], [x, 2.78, -0.85], [x, 2.62, -0.85], [x, 2.62, 0.08], 'liso', 0xb9605f);
  // recessed glazed shopfront
  ventana('frente', 5.32, 7.55, 0.05, 2.45, 1.7, {vidrio: 0x241f1e, marco: 0x3a2420, nx: 3, ny: 1});
  ventana('frente', 7.6, 8.78, 0.05, 2.45, 1.7, {vidrio: 0x241f1e, marco: 0x8f2425, nx: 2, ny: 1});
  techo(5.3, 8.8, 0.1, 1.7, 0.02, 'concreto', 0x7d6f67);
  // steel counter and display case
  caja(5.42, 6.35, 0, 0.85, 0.45, 1.15, 'metal', 0xaeb0af);
  caja(5.42, 6.35, 0.85, 1.35, 0.5, 1.1, 'vidrio', 0x7d7566);
  caja(5.38, 6.39, 1.35, 1.42, 0.45, 1.15, 'metal', 0xc4c5c3);
  caja(6.5, 7.1, 0, 1.1, 0.8, 1.4, 'liso', 0xd8d4cc);
  // tag on the right pier
  for (let i = 0; i < 4; i++) {
    const y = 0.75 + i * 0.24, a = i % 2 ? 0.2 : 0;
    cuad([8.92 + a, y, 0.07], [9.12 - a, y + 0.24, 0.07], [9.17 - a, y + 0.24, 0.07], [8.97 + a, y, 0.07], 'liso', 0x3a1517);
  }

  // ================= WHITE PANEL WITH LOUVRES =================
  caja(9.3, 11.75, 3.0, 7.15, 0.02, 0.45, 'liso', BL);
  caja(9.28, 11.75, 7.15, 7.2, 0, 0.47, 'concreto', 0xa5a29b);
  const cir = [
    [5.32, 0xc5322f, 'FIN A', 'PROBLEMAS', 'FINANCIEROS', 0xffffff],
    [4.4, 0xe09a35, 'LEY DE', 'INSOLVENCIA', 'PERSONA NATURAL', 0x3b2410],
    [3.48, 0x23795a, 'LINEA JURIDICA', '310 277 7770', '3455033', 0xffffff]
  ];
  for (const c of cir) {
    disco(9.98, c[0], 0.45, 0.012, 0x4a4a48);
    disco(9.98, c[0], 0.43, 0.005, c[1]);
    aviso('frente', 9.72, 10.24, c[0] + 0.12, c[0] + 0.27, -0.002, c[2], {fondo: c[1], tinta: c[5]});
    aviso('frente', 9.6, 10.36, c[0] - 0.07, c[0] + 0.11, -0.002, c[3], {fondo: c[1], tinta: c[5]});
    aviso('frente', 9.65, 10.31, c[0] - 0.25, c[0] - 0.09, -0.002, c[4], {fondo: c[1], tinta: c[5]});
  }
  for (const r of [[3.15, 5.02], [5.1, 7.02]]) {
    pano('frente', 10.62, 11.6, r[0], r[1], 0.012, 'liso', 0x4d4f4f);
    const n = 24, d = (r[1] - r[0]) / n;
    for (let i = 0; i < n; i++)
      inclinado(10.65, 11.57, r[0] + i * d + 0.01, -0.03, r[0] + i * d + d * 0.75, 0.012, 'metal', 0xb9bab7);
    caja(10.58, 10.65, r[0], r[1], -0.04, 0.03, 'metal', 0xd9d9d5);
    caja(11.57, 11.64, r[0], r[1], -0.04, 0.03, 'metal', 0xd9d9d5);
    caja(10.58, 11.64, r[0] - 0.04, r[0] + 0.02, -0.04, 0.03, 'metal', 0xd9d9d5);
    caja(10.58, 11.64, r[1] - 0.02, r[1] + 0.04, -0.04, 0.03, 'metal', 0xd9d9d5);
  }
  // security lamp on top
  caja(9.42, 9.5, 7.2, 7.4, 0.1, 0.18, 'metal', 0x333333);
  caja(9.36, 9.56, 7.36, 7.48, -0.08, 0.18, 'metal', 0x333333);

  // diagonal white lattice gate over a dark recess
  pano('frente', 9.3, 11.75, 0, 3.0, 0.39, 'liso', 0x3a3836);
  for (const x of [9.3, 10.48, 11.08, 11.67]) caja(x, x + 0.08, 0, 3.0, 0.04, 0.4, 'liso', 0xe6e4df);
  caja(9.3, 11.75, 2.92, 3.02, 0.03, 0.4, 'liso', 0xe6e4df);
  caja(9.3, 11.75, 0, 0.07, 0.04, 0.4, 'liso', 0xcfccc6);
  const reja = (xa, xb, m) => {
    const w = xb - xa, t = 0.085, y0 = 0.05, y1 = 2.95 - t;
    for (let c = -1.4; c < 4.6; c += 0.235) {
      let u0 = 0, u1 = w;
      const ua = (y0 - c) / m, ub = (y1 - c) / m;
      u0 = Math.max(u0, Math.min(ua, ub));
      u1 = Math.min(u1, Math.max(ua, ub));
      if (u1 - u0 < 0.04) continue;
      const a = c + m * u0, b = c + m * u1;
      cuad([xa + u0, a, 0.08], [xa + u1, b, 0.08], [xa + u1, b + t, 0.08], [xa + u0, a + t, 0.08], 'liso', 0xeceae5);
    }
  };
  reja(9.38, 10.48, -1);
  reja(10.56, 11.08, 1);
  reja(11.16, 11.67, -1);
  // menu banner
  caja(9.52, 10.62, 0.12, 2.5, 0, 0.1, 'liso', 0x191516);
  disco(10.07, 2.13, 0.24, -0.006, 0xb3322b);
  disco(10.07, 2.15, 0.16, -0.012, 0xe0a83a);
  const menu = ['DESAYUNOS', 'RAPIDAS', 'EJECUTIVO', 'ESPECIALES'];
  for (let i = 0; i < 4; i++) {
    const y = 1.55 - i * 0.43;
    aviso('frente', 9.62, 10.52, y, y + 0.21, -0.008, menu[i], {fondo: 0x191516, tinta: 0xf0c23c});
    pano('frente', 9.72, 10.42, y - 0.11, y - 0.03, -0.008, 'liso', 0xb42f2a);
  }
  aviso('frente', 11.18, 11.6, 2.3, 2.52, 0.03, '73-21', {fondo: 0xe9e7e1, tinta: 0x222222});
  caja(11.16, 11.62, 2.28, 2.54, 0.035, 0.1, 'liso', BL);

  // ================= RIGHT SIDE: yellow downpipe and mural =================
  caja(11.75, 11.87, 0, 6.3, 0.42, 0.56, 'metal', 0xc9b566);
  caja(11.75, 11.88, 6.2, 6.42, 0.38, 0.6, 'metal', 0xb8a55c);
  const X = 11.765;
  const perfil = (z0, dz, hs, x, col) => {
    for (let i = 0; i < hs.length - 1; i++)
      cuad([x, 0.25, z0 + i * dz], [x, 0.25, z0 + (i + 1) * dz], [x, hs[i+1], z0 + (i + 1) * dz], [x, hs[i], z0 + i * dz], 'liso', col);
  };
  perfil(0.8, 0.5, [5.6, 5.9, 5.5, 5.0, 5.1, 4.4, 3.7, 3.8, 3.0, 2.2, 1.7, 1.2], X, 0x25282b);
  perfil(8.2, 0.5, [1.2, 2.0, 2.9, 3.4, 4.3, 4.2, 5.0, 5.5, 5.3, 5.8, 5.4, 5.7], X, 0x25282b);
  perfil(4.0, 0.5, [0.7, 1.1, 0.9, 1.3, 1.0, 1.4, 1.1, 1.5, 1.2, 1.4, 0.9, 1.2, 0.8], X + 0.008, 0x7f9cab);
  perfil(6.6, 0.45, [0.9, 1.5, 1.9, 1.6, 0.8], X + 0.016, 0xb23a33);
  // foam curls and falling water lines
  for (let i = 0; i < 9; i++) {
    const z = 1.2 + i * 0.48, y = 4.5 - i * 0.38;
    cuad([X+0.01, y, z], [X+0.01, y-0.12, z+0.35], [X+0.01, y-0.3, z+0.35], [X+0.01, y-0.14, z], 'liso', 0xd8d3c4);
    const z2 = 9.1 + i * 0.48, y2 = 1.5 + i * 0.36;
    cuad([X+0.01, y2, z2], [X+0.01, y2+0.14, z2+0.35], [X+0.01, y2, z2+0.35], [X+0.01, y2-0.14, z2], 'liso', 0xd8d3c4);
  }
  for (let i = 0; i < 6; i++) pano('der', 5.9 + i * 0.4, 5.94 + i * 0.4, 2.0, 3.7 + (i % 3) * 0.3, X, 'liso', 0xb9b9b6);
  aviso('der', 5.6, 8.6, 4.8, 5.8, X, 'Maria', {fondo: 0xe9e7e1, tinta: 0x2a2a2a});
  pano('der', 0.3, 19.8, 0, 0.25, X, 'concreto', 0x99958e);

  // ================= BACK (inferred) =================
  for (const x of [1.4, 5.8, 8.8]) {
    ventana('fondo', x, x + 1.5, 4.1, 5.3, 19.8, {vidrio: VID, marco: 0x77756f, nx: 2, ny: 1});
    ventana('fondo', x, x + 1.5, 1.1, 2.3, 19.8, {vidrio: VID, marco: 0x77756f, nx: 2, ny: 1});
  }
  caja(3.6, 4.5, 0, 2.2, 19.78, 19.85, 'metal', 0x5c5f60);
}
