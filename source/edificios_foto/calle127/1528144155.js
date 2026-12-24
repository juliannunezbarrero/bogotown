export const medidas = { ancho: 16.0, fondo: 18.8, alto: 19.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xf1f1ee, W2 = 0xe2e2de, ROOF = 0x8f8d88, RED = 0xb8283a, DARK = 0x2b3238;
  const GL = 0x3a4446, GL2 = 0x8fa9a8, FROST = 0xa9c2c0, MET = 0x3a424a, AD = 0xd0202c, INK = 0xffffff;

  // ---------- PAN PA' YA VOLUME ----------
  const H1 = 5.3;
  caja(3.1, 7.8, 0, 5.0, 0, 18.5, 'liso', W);
  caja(7.8, 9.2, 0, 5.0, 0, 14.6, 'liso', W);
  caja(9.2, 10.2, 0, 5.0, 0, 14.3, 'liso', W);
  techo(3.3, 7.8, 0.2, 18.3, 5.02, 'concreto', ROOF);
  techo(7.8, 10.2, 0.2, 14.1, 5.02, 'concreto', ROOF);
  // parapets
  caja(3.1, 10.2, 5.0, H1, 0, 0.2, 'liso', W);
  caja(3.1, 3.3, 5.0, H1, 0.2, 18.5, 'liso', W);
  caja(3.3, 7.8, 5.0, H1, 18.3, 18.5, 'liso', W);
  caja(7.6, 7.8, 5.0, H1, 14.6, 18.3, 'liso', W);
  caja(7.6, 9.2, 5.0, H1, 14.4, 14.6, 'liso', W);
  caja(9.2, 10.2, 5.0, H1, 14.1, 14.3, 'liso', W);

  // main sign band
  caja(3.1, 9.22, 4.28, 5.3, -0.15, 0, 'liso', 0xe9dfdc);
  aviso('frente', 3.16, 9.16, 4.34, 5.24, -0.17, "Pan Pa' Ya!", {fondo: RED, tinta: INK});
  caja(9.22, 10.18, 4.28, 5.3, -0.15, 0, 'liso', 0xe0a030);
  {
    const cx = 9.7, cy = 4.79, n = 12;
    const disc = (r, z, col) => {
      for (let i = 0; i < n; i += 2) {
        const q = k => [cx + r * Math.cos(k * 2 * Math.PI / n), cy + r * Math.sin(k * 2 * Math.PI / n), z];
        cuad([cx, cy, z], q(i), q(i + 1), q(i + 2), 'liso', col);
      }
    };
    disc(0.44, -0.165, 0xf4e3b8);
    disc(0.39, -0.18, 0xc8402c);
    aviso('frente', 9.38, 10.02, 4.68, 4.96, -0.195, 'Pizza', {fondo: 0xc8402c, tinta: INK});
  }

  // projecting piers and tall central window
  for (const [a, b] of [[4.72, 5.08], [6.42, 6.78]]) {
    caja(a, b, 0, 4.0, -0.35, 0, 'liso', W);
    caja(a, b, 4.0, 4.16, -0.25, 0, 'liso', W);
    caja(a + 0.06, b - 0.06, 0, 3.95, -0.4, -0.35, 'liso', W);
  }
  ventana('frente', 5.08, 6.42, 2.4, 4.1, 0, {vidrio: GL, marco: DARK, nx: 4, ny: 4, grosor: 0.05});
  caja(5.42, 6.08, 3.4, 4.2, -0.2, 0, 'liso', W);
  ventana('frente', 5.12, 6.38, 0.75, 2.2, 0, {vidrio: GL, marco: DARK, nx: 2, ny: 1});
  caja(5.08, 6.42, 0.62, 0.75, -0.1, 0, 'liso', W2);
  // glazed entrance
  ventana('frente', 3.4, 4.6, 0.05, 2.3, 0, {vidrio: GL, marco: DARK, nx: 2, ny: 1});
  aviso('frente', 3.5, 4.5, 1.45, 1.72, -0.08, "Pan Pa' Ya!", {fondo: 0x3d4548, tinta: INK});
  // right shop window
  ventana('frente', 7.0, 8.4, 0.75, 2.25, 0, {vidrio: GL, marco: DARK, nx: 2, ny: 1});
  aviso('frente', 7.2, 8.2, 1.5, 1.75, -0.08, "Pan Pa' Ya!", {fondo: 0x3d4548, tinta: INK});
  // white grille door
  pano('frente', 9.1, 10.08, 0.03, 2.35, -0.01, 'liso', 0x4a4d4e);
  for (let i = 0; i <= 7; i++) caja(9.1 + i * 0.134, 9.14 + i * 0.134, 0, 2.35, -0.06, 0, 'metal', 0xe6e6e4);
  for (const y of [0.05, 0.8, 1.55, 2.3]) caja(9.1, 10.08, y, y + 0.05, -0.07, 0, 'metal', 0xe6e6e4);
  caja(3.1, 10.2, 2.98, 3.02, -0.02, 0, 'liso', W2);

  // exposed left side near the corner
  caja(2.98, 3.1, 4.28, 5.2, 0.1, 3.6, 'liso', 0xe9dfdc);
  aviso('izq', 0.15, 3.55, 4.34, 5.14, 2.96, "Pan Pa' Ya!", {fondo: RED, tinta: INK});
  ventana('izq', 1.0, 4.6, 0.7, 2.3, 3.1, {vidrio: GL, marco: DARK, nx: 3, ny: 1});

  // ---------- LEFT WING OVER OPEN ARCADE ----------
  caja(0.2, 3.1, 2.6, 4.75, 6.15, 18.5, 'liso', W);
  techo(0.4, 3.1, 6.35, 18.3, 4.77, 'concreto', ROOF);
  caja(0.2, 3.1, 4.75, 5.0, 6.15, 6.35, 'liso', W);
  caja(0.2, 0.4, 4.75, 5.0, 6.35, 18.5, 'liso', W);
  caja(0.4, 3.1, 4.75, 5.0, 18.3, 18.5, 'liso', W);
  caja(2.4, 3.1, 0, 2.6, 6.6, 18.5, 'liso', W2);
  for (let i = 0; i < 6; i++) {
    const z = 6.15 + i * 2.4;
    caja(0.2, 0.52, 0, 2.6, z, Math.min(z + 0.35, 18.5), 'liso', W);
  }
  for (let i = 0; i < 4; i++) {
    const z = 7.1 + i * 2.8;
    ventana('izq', z, z + 2.0, i === 1 ? 0.05 : 0.7, 2.25, 2.4, {vidrio: GL, marco: DARK, nx: 2, ny: 1});
  }
  caja(0.2, 3.0, 4.05, 4.95, 6.03, 6.15, 'liso', 0xe9dfdc);
  aviso('frente', 0.25, 2.95, 4.1, 4.9, 6.01, "Pan Pa' Ya!", {fondo: RED, tinta: INK});

  // ---------- TALLER WHITE VOLUME ----------
  const B = 0.55;
  caja(10.2, 12.9, 0, 6.2, B, 13.95, 'liso', W);
  caja(12.9, 16, 0, 6.2, B, 12.3, 'liso', W);
  techo(10.4, 12.9, B, 13.8, 6.22, 'concreto', ROOF);
  techo(12.9, 15.8, B, 12.1, 6.22, 'concreto', ROOF);
  // thick front layer leaving the openings recessed
  caja(10.2, 11.5, 2.4, 6.5, 0, B, 'liso', W);
  caja(11.5, 14.1, 2.4, 3.0, 0, B, 'liso', W);
  caja(11.5, 14.1, 4.85, 6.5, 0, B, 'liso', W);
  caja(14.1, 14.4, 0, 6.38, 0, B, 'liso', W);
  caja(14.4, 16, 2.4, 2.7, 0, B, 'liso', W);
  caja(14.4, 16, 4.65, 6.38, 0, B, 'liso', W);
  caja(15.85, 16, 0, 4.65, 0.1, B, 'liso', W);
  caja(10.2, 11.7, 0, 2.4, 0.25, B, 'liso', W);
  caja(13.8, 14.1, 0, 2.4, 0.25, B, 'liso', W);
  caja(11.7, 13.8, 0, 0.25, 0.25, B, 'liso', W);
  // parapets
  caja(10.2, 10.4, 6.2, 6.5, B, 13.95, 'liso', W);
  caja(15.8, 16, 6.2, 6.38, B, 12.3, 'liso', W);
  caja(10.4, 12.9, 6.2, 6.5, 13.75, 13.95, 'liso', W);
  caja(12.7, 12.9, 6.2, 6.5, 12.3, 13.75, 'liso', W);
  caja(12.7, 15.8, 6.2, 6.38, 12.1, 12.3, 'liso', W);
  // recessed upper window with splayed reveals
  ventana('frente', 11.55, 13.75, 3.05, 4.8, B, {vidrio: GL2, marco: 0xc9cfce, nx: 3, ny: 1, grosor: 0.05});
  cuad([14.1, 3.0, 0.02], [13.75, 3.0, B - 0.01], [13.75, 4.85, B - 0.01], [14.1, 4.85, 0.02], 'liso', W2);
  // barred upper right window
  ventana('frente', 14.4, 15.85, 2.7, 4.65, 0.4, {vidrio: GL2, marco: 0xd8dcda, nx: 2, ny: 2, grosor: 0.05});
  caja(14.4, 15.85, 2.7, 4.65, 0.42, B, 'liso', W2);
  for (let i = 0; i <= 10; i++) caja(14.42 + i * 0.139, 14.445 + i * 0.139, 2.7, 3.75, 0.2, 0.23, 'metal', 0xe4e6e4);
  caja(14.4, 15.85, 3.72, 3.77, 0.19, 0.24, 'metal', 0xe4e6e4);
  // ground floor window: dark band over frosted glass
  ventana('frente', 11.7, 13.8, 1.25, 2.38, 0.5, {vidrio: GL, marco: 0xaeb6b5, nx: 2, ny: 1, grosor: 0.05});
  ventana('frente', 11.7, 13.8, 0.25, 1.25, 0.5, {vidrio: FROST, marco: 0xaeb6b5, nx: 2, ny: 1, grosor: 0.05});
  aviso('frente', 12.3, 13.2, 1.5, 1.75, 0.42, "Pan Pa' Ya!", {fondo: 0xdfe3e2, tinta: 0x39424a});
  // right shopfront
  ventana('frente', 14.4, 15.85, 0.05, 2.4, 0.5, {vidrio: GL2, marco: 0xc9cfce, nx: 2, ny: 2, grosor: 0.05});

  // ---------- BACK ----------
  for (let i = 0; i < 3; i++) {
    const x = 0.8 + i * 2.35;
    ventana('fondo', x, x + 1.5, 3.0, 4.2, 18.5, {vidrio: GL, marco: 0xc9cfce, nx: 2, ny: 1});
  }
  ventana('fondo', 5.4, 6.9, 0.9, 2.2, 18.5, {vidrio: GL, marco: 0xc9cfce, nx: 2, ny: 1});
  pano('fondo', 3.7, 4.7, 0.02, 2.2, 18.52, 'metal', 0x6d7375);
  ventana('fondo', 10.7, 12.3, 3.3, 4.7, 13.95, {vidrio: GL, marco: 0xc9cfce, nx: 2, ny: 1});
  ventana('fondo', 13.6, 15.4, 3.3, 4.7, 12.3, {vidrio: GL, marco: 0xc9cfce, nx: 2, ny: 1});

  // small roof elements
  caja(5.2, 6.4, 5.0, 5.75, 9, 10.2, 'metal', 0xb4b8b8);
  caja(13.8, 15.0, 6.2, 6.9, 8, 9.2, 'metal', 0xb4b8b8);

  // ---------- ROOFTOP BILLBOARD ----------
  const L = 11.67, dx = 0.7198, dz = -0.6941, nx = 0.6941, nz = 0.7198;
  // s: along the panel, o: distance behind its face
  const P = (s, y, o) => [3.2 + dx * s + nx * o, y, 9.3 + dz * s + nz * o];
  const obox = (s0, s1, y0, y1, o0, o1, m, c) => {
    cuad(P(s0, y0, o0), P(s1, y0, o0), P(s1, y1, o0), P(s0, y1, o0), m, c);
    cuad(P(s0, y0, o1), P(s1, y0, o1), P(s1, y1, o1), P(s0, y1, o1), m, c);
    cuad(P(s0, y0, o0), P(s0, y0, o1), P(s0, y1, o1), P(s0, y1, o0), m, c);
    cuad(P(s1, y0, o0), P(s1, y0, o1), P(s1, y1, o1), P(s1, y1, o0), m, c);
    cuad(P(s0, y0, o0), P(s1, y0, o0), P(s1, y0, o1), P(s0, y0, o1), m, c);
    cuad(P(s0, y1, o0), P(s1, y1, o0), P(s1, y1, o1), P(s0, y1, o1), m, c);
  };
  const strut = (s0, y0, o0, s1, y1, o1, w) => {
    cuad(P(s0, y0 - w, o0), P(s1, y1 - w, o1), P(s1, y1 + w, o1), P(s0, y0 + w, o0), 'metal', MET);
    cuad(P(s0, y0, o0 - w), P(s1, y1, o1 - w), P(s1, y1, o1 + w), P(s0, y0, o0 + w), 'metal', MET);
  };
  // column
  const px = 11.9, pz = 2.4, R = 0.42, N = 14;
  for (let i = 0; i < N; i++) {
    const a = i * 2 * Math.PI / N, b = (i + 1) * 2 * Math.PI / N;
    const A = [px + R * Math.cos(a), pz + R * Math.sin(a)], C = [px + R * Math.cos(b), pz + R * Math.sin(b)];
    cuad([A[0], 5.8, A[1]], [C[0], 5.8, C[1]], [C[0], 15.7, C[1]], [A[0], 15.7, A[1]], 'metal', 0x46515b);
  }
  // ladder on the column
  caja(12.3, 12.34, 6.2, 15.7, 2.2, 2.24, 'metal', MET);
  caja(12.7, 12.74, 6.2, 15.7, 2.2, 2.24, 'metal', MET);
  for (let y = 6.5; y < 15.6; y += 0.45) caja(12.2, 12.74, y, y + 0.035, 2.2, 2.24, 'metal', MET);
  // panel and supporting frame
  obox(0, L, 15.9, 19.65, 0, 0.2, 'metal', 0x3b3f44);
  obox(0, L, 15.6, 15.92, 0.1, 0.28, 'metal', MET);
  obox(0, L, 15.6, 15.8, 1.2, 1.36, 'metal', MET);
  obox(10.6, 11.5, 15.4, 15.95, 0.1, 1.5, 'metal', 0x46515b);
  for (let i = 0; i <= 8; i++) {
    const s = 0.1 + i * (L - 0.3) / 8;
    obox(s, s + 0.08, 15.62, 15.72, 0.1, 1.36, 'metal', MET);
    obox(s, s + 0.08, 15.7, 19.6, 0.18, 0.3, 'metal', MET);
    strut(s + 0.04, 15.7, 1.28, s + 0.04, 18.3, 0.25, 0.04);
    if (i < 8) strut(s, 15.68, 0.2, s + 1.42, 15.68, 1.28, 0.03);
  }
  strut(11.05, 12.6, 0.9, 5.6, 15.65, 0.7, 0.08);
  obox(5.5, 5.7, 15.58, 15.72, 0.1, 1.36, 'metal', MET);
  for (const s of [1.5, 5.8, 10.1]) {
    strut(s, 15.7, 0.15, s, 15.55, -1.1, 0.025);
    obox(s - 0.18, s + 0.18, 15.5, 15.62, -1.2, -1.02, 'metal', MET);
  }

  // advertisement face
  const face = (s0, s1, y0, y1, o, c) => cuad(P(s0, y0, o), P(s1, y0, o), P(s1, y1, o), P(s0, y1, o), 'liso', c);
  face(0.1, L - 0.1, 16.0, 19.55, -0.02, AD);
  cuad(P(3.2, 16.05, -0.03), P(7.0, 16.05, -0.03), P(6.5, 17.0, -0.03), P(4.0, 16.8, -0.03), 'liso', 0xa81822);
  const F = {
    S: [[1,1,0,1],[0,1,0,.5],[0,.5,1,.5],[1,.5,1,0],[1,0,0,0]],
    E: [[0,0,0,1],[0,1,1,1],[0,.5,.85,.5],[0,0,1,0]],
    N: [[0,0,0,1],[0,1,1,0],[1,0,1,1]],
    D: [[0,0,0,1],[0,1,.7,1],[.7,1,1,.7],[1,.7,1,.3],[1,.3,.7,0],[.7,0,0,0]],
    U: [[0,1,0,0],[0,0,1,0],[1,0,1,1]],
    M: [[0,0,0,1],[0,1,.5,.4],[.5,.4,1,1],[1,1,1,0]],
    J: [[1,1,1,0],[1,0,0,0],[0,0,0,.3]],
    O: [[0,0,0,1],[0,1,1,1],[1,1,1,0],[1,0,0,0]],
    R: [[0,0,0,1],[0,1,1,1],[1,1,1,.5],[1,.5,0,.5],[.4,.5,1,0]],
    F: [[0,0,0,1],[0,1,1,1],[0,.5,.85,.5]],
    L: [[0,1,0,0],[0,0,1,0]],
    a: [[.1,.65,1,.65],[1,.65,1,0],[1,0,0,0],[0,0,0,.35],[0,.35,1,.35]],
    p: [[0,-.4,0,.65],[0,.65,1,.65],[1,.65,1,0],[1,0,0,0]],
    i: [[.4,0,.4,.65],[.4,.82,.4,.98]]
  };
  const texto = (t, s, y, w, h, gap, th, slant) => {
    for (const ch of t) {
      const g = F[ch];
      if (g) for (const [ax, ay, bx, by] of g) {
        let x0 = s + ax * w + ay * h * slant, y0 = y + ay * h;
        let x1 = s + bx * w + by * h * slant, y1 = y + by * h;
        const l = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / l, uy = (y1 - y0) / l, k = th / 2;
        x0 -= ux * k; y0 -= uy * k; x1 += ux * k; y1 += uy * k;
        cuad(P(x0 - uy * k, y0 + ux * k, -0.045), P(x1 - uy * k, y1 + ux * k, -0.045),
             P(x1 + uy * k, y1 - ux * k, -0.045), P(x0 + uy * k, y0 - ux * k, -0.045), 'liso', INK);
      }
      s += g ? w + gap : w * 0.75;
    }
  };
  texto('SEND FLORES', 0.55, 18.0, 0.66, 1.2, 0.37, 0.23, 0);
  texto('Rappi', 8.1, 16.5, 0.42, 0.85, 0.22, 0.14, 0.2);
}
