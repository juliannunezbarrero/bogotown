export const medidas = { ancho: 11.9, fondo: 23.4, alto: 8.6 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NAR = 0xe64a1e, NAR2 = 0xd8431b, JUNTA = 0xb83a18, OSC = 0x2a2b2e;
  const VID = 0x46525a, MARCO = 0x34363a, BLANCO = 0xf1eef8, LILA = 0xb9b0dc, TEAL = 0x2f8f9c;
  const H = 8.6, YF = 5.75, YR = 8.05, YB0 = 2.85, YB1 = 3.55;

  // Outlines: fascia (P), parapet inner face (Q), lower walls (L)
  const P = [[11.88, 0], [0.02, 0], [0.31, 23.3], [11.78, 16.2]];
  const Q = [[11.66, 0.22], [0.24, 0.22], [0.52, 22.95], [11.57, 16.05]];
  const L = [[11.88, 0.2], [0.2, 0.2], [0.45, 23.2], [11.78, 16.2]];
  const muro = (a, b, y0, y1, mat, col) =>
    cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
  const losa = (R, y, mat, col) =>
    cuad([R[0][0], y, R[0][1]], [R[1][0], y, R[1][1]], [R[2][0], y, R[2][1]], [R[3][0], y, R[3][1]], mat, col);

  // ---------- Main body: sides and oblique back ----------
  for (let i = 1; i < 4; i++) {
    const j = (i + 1) % 4;
    muro(L[i], L[j], 0, YF, 'liso', i === 1 ? NAR : NAR2);
    muro(P[i], P[j], YF, H, 'liso', i === 1 ? NAR : NAR2);
  }
  losa(P, YF, 'liso', NAR2);        // soffit of the projecting upper band
  losa(Q, YR, 'concreto', 0x8b8a86); // roof deck
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4;
    muro(Q[i], Q[j], YR, H, 'liso', NAR2);
    cuad([P[i][0], H, P[i][1]], [P[j][0], H, P[j][1]], [Q[j][0], H, Q[j][1]], [Q[i][0], H, Q[i][1]], 'metal', 0xc9502f);
  }

  // ---------- Main facade ----------
  caja(0.02, 11.88, YF, YR - 0.02, 0, 0.9, 'liso', NAR);
  caja(0.02, 11.88, YR - 0.02, H - 0.01, 0, 0.21, 'liso', NAR);
  caja(0.25, 11.85, 0, YF, 0.78, 0.95, 'liso', OSC);
  const pilares = [[0.2, 1.1], [3.3, 4.5], [7.0, 8.1], [10.9, 11.88]];
  for (const [a, b] of pilares) caja(a, b, 0, YF, 0.2, 0.9, 'liso', NAR);
  const vanos = [[1.1, 3.3], [4.5, 7.0], [8.1, 10.9]];
  for (const [a, b] of vanos) caja(a, b, YB0, YB1, 0.27, 0.85, 'liso', NAR);

  // Upper floor windows, deeply recessed
  vanos.forEach(([a, b], i) => {
    ventana('frente', a, b, YB1, YF, 0.78, {vidrio: VID, marco: MARCO, nx: i === 0 ? 1 : 2, ny: 1});
  });

  // Ground floor, left bay: shop window
  caja(1.1, 3.3, 0, 0.35, 0.35, 0.85, 'liso', NAR);
  ventana('frente', 1.1, 3.3, 0.35, YB0, 0.78, {vidrio: 0x566066, marco: MARCO, nx: 2});
  aviso('frente', 1.65, 3.0, 2.3, 2.65, 0.69, 'CEBA PETS', {fondo: 0xf2efec, tinta: 0xc8402a});
  pano('frente', 1.3, 2.05, 0.6, 1.7, 0.69, 'liso', 0xd9cdbd);

  // Ground floor, centre bay: glazed entrance
  ventana('frente', 4.5, 7.0, 2.3, YB0, 0.78, {vidrio: 0x333c42, marco: MARCO, nx: 2});
  ventana('frente', 4.5, 5.1, 0, 2.3, 0.78, {vidrio: VID, marco: MARCO});
  ventana('frente', 5.1, 5.75, 0, 2.3, 0.78, {vidrio: 0x333c42, marco: 0x222326});
  ventana('frente', 5.75, 6.4, 0, 2.3, 0.78, {vidrio: 0x333c42, marco: 0x222326});
  ventana('frente', 6.4, 7.0, 0, 2.3, 0.78, {vidrio: VID, marco: MARCO});
  caja(5.62, 5.66, 0.85, 1.4, 0.66, 0.78, 'metal', 0xc5c8ca);
  caja(5.84, 5.88, 0.85, 1.4, 0.66, 0.78, 'metal', 0xc5c8ca);

  // Ground floor, right bay: shop window with pet food posters
  caja(8.1, 10.9, 0, 0.35, 0.35, 0.85, 'liso', NAR);
  ventana('frente', 8.1, 10.9, 0.35, YB0, 0.78, {vidrio: 0x56645f, marco: MARCO, nx: 2});
  aviso('frente', 9.7, 10.2, 2.1, 2.65, 0.69, "Hill's", {fondo: 0xf4f4f4, tinta: 0x1c3f94});
  pano('frente', 8.3, 9.2, 0.55, 1.35, 0.69, 'liso', 0x2456a6);
  pano('frente', 9.9, 10.7, 0.55, 1.5, 0.69, 'liso', 0x2456a6);
  pano('frente', 10.05, 10.55, 0.8, 1.35, 0.68, 'liso', 0xe9ecef);

  // Panel joints on the front band and pillars
  for (const x of [2.2, 4.5, 7.0, 9.4]) {
    pano('frente', x - 0.012, x + 0.012, YF, H - 0.02, -0.006, 'liso', JUNTA);
  }
  pano('frente', 0.02, 11.88, 6.42, 6.445, -0.006, 'liso', JUNTA);
  for (const [a, b] of pilares) {
    for (const y of [1.45, YB0, YB1, 4.65]) pano('frente', a, b, y - 0.01, y + 0.01, 0.194, 'liso', JUNTA);
  }

  // Panel joints on the left side
  const xP = z => 0.012 + 0.29 * z / 23.3;
  const xL = z => 0.192 + 0.25 * (z - 0.2) / 23;
  const juntaLat = (f, z0, z1, y0, y1) =>
    cuad([f(z0), y0, z0], [f(z1), y0, z1], [f(z1), y1, z1], [f(z0), y1, z0], 'liso', JUNTA);
  for (let i = 1; i < 10; i++) {
    const z = i * 2.35;
    juntaLat(xP, z, z + 0.025, YF, H - 0.02);
    juntaLat(xL, z, z + 0.025, 0, YF);
  }
  juntaLat(xP, 0.05, 23.2, 7.1, 7.125);
  juntaLat(xL, 0.95, 23.1, YB1, YB1 + 0.025);

  // Floodlights under the band
  for (const x of [4.2, 7.3]) {
    caja(x - 0.02, x + 0.02, 5.5, 5.6, 0.0, 0.22, 'metal', 0x303236);
    caja(x - 0.13, x + 0.13, 5.42, 5.6, -0.12, 0.02, 'metal', 0x25272a);
  }

  // ---------- Raised letters CEBAPETS ----------
  const trazo = (pts, g, z, zb, col) => {
    const n = pts.length, nor = [], A = [], B = [];
    for (let i = 0; i < n - 1; i++) {
      const dx = pts[i + 1][0] - pts[i][0], dy = pts[i + 1][1] - pts[i][1];
      const l = Math.sqrt(dx * dx + dy * dy);
      nor.push([-dy / l, dx / l]);
    }
    for (let i = 0; i < n; i++) {
      const u = nor[Math.max(0, i - 1)], v = nor[Math.min(n - 2, i)];
      const k = 1 + u[0] * v[0] + u[1] * v[1];
      const mx = (u[0] + v[0]) / k * g / 2, my = (u[1] + v[1]) / k * g / 2;
      A.push([pts[i][0] + mx, pts[i][1] + my]);
      B.push([pts[i][0] - mx, pts[i][1] - my]);
    }
    const lado = (a, b) =>
      cuad([a[0], a[1], z], [b[0], b[1], z], [b[0], b[1], zb], [a[0], a[1], zb], 'liso', col);
    for (let i = 0; i < n - 1; i++) {
      cuad([A[i][0], A[i][1], z], [B[i][0], B[i][1], z], [B[i + 1][0], B[i + 1][1], z], [A[i + 1][0], A[i + 1][1], z], 'liso', col);
      lado(A[i], A[i + 1]);
      lado(B[i], B[i + 1]);
    }
    lado(A[0], B[0]);
    lado(A[n - 1], B[n - 1]);
  };
  const curvaC = [[1.1, 1], [0.4, 1], [0.12, 0.88], [0, 0.65], [0, 0.35], [0.12, 0.12], [0.4, 0], [1.1, 0]];
  const letras = {
    C: [curvaC],
    E: [curvaC, [[0, 0.5], [1.02, 0.5]]],
    B: [[[0, -0.12], [0, 1.12]],
        [[0, 1], [0.7, 1], [0.94, 0.88], [0.94, 0.64], [0.7, 0.51], [0.1, 0.51]],
        [[0.6, 0.51], [0.8, 0.47], [1, 0.34], [1, 0.14], [0.75, 0], [0, 0]]],
    A: [[[1, -0.12], [1, 1], [0.4, 1], [0.12, 0.88], [0, 0.65], [0, -0.12]], [[0, 0.38], [1, 0.38]]],
    P: [[[0, -0.12], [0, 1], [0.6, 1], [0.9, 0.89], [1, 0.69], [0.9, 0.48], [0.6, 0.37], [0, 0.37]]],
    T: [[[-0.14, 1], [1.14, 1]], [[0.5, 1], [0.5, -0.12]]],
    S: [[[1.08, 1], [0.35, 1], [0.08, 0.9], [0.02, 0.74], [0.12, 0.58], [0.35, 0.51], [0.68, 0.49], [0.92, 0.41], [1, 0.25], [0.92, 0.09], [0.66, 0], [-0.08, 0]]]
  };
  const palabra = 'CEBAPETS';
  for (let i = 0; i < 8; i++) {
    const blanco = i < 4;
    const x0 = blanco ? 1.25 + i * 1.13 : 5.8 + (i - 4) * 1.18;
    for (const t of letras[palabra[i]]) {
      const pts = t.map(([u, v]) => [x0 + u * 0.72, 6.8 + v * 1.15]);
      trazo(pts, 0.35, -0.12, 0, blanco ? LILA : 0xdfe9ec);
      trazo(pts, 0.26, -0.2, -0.12, blanco ? BLANCO : TEAL);
    }
  }

  // ---------- Oblique back: inferred small windows and service door ----------
  const nx = 0.526, nz = 0.85;
  const atras = (t0, t1, y0, y1, d, mat, col) => {
    const q = t => [L[2][0] + (L[3][0] - L[2][0]) * t + nx * d, L[2][1] + (L[3][1] - L[2][1]) * t + nz * d];
    muro(q(t0), q(t1), y0, y1, mat, col);
  };
  for (const t of [0.15, 0.38, 0.61]) {
    atras(t - 0.006, t + 0.126, 3.73, 5.27, 0.012, 'metal', MARCO);
    atras(t, t + 0.12, 3.8, 5.2, 0.025, 'vidrio', VID);
  }
  atras(0.4, 0.5, 0, 2.2, 0.02, 'metal', 0x55585b);

  // ---------- Rooftop equipment, hidden behind the parapet ----------
  caja(3.0, 4.4, YR, 8.5, 8, 9.2, 'metal', 0xb4b7b8);
  caja(5.2, 6.6, YR, 8.5, 8, 9.2, 'metal', 0xb4b7b8);
  caja(7.6, 9.6, YR, 8.25, 4, 6.5, 'metal', 0x9da1a3);
  techo(7.7, 9.5, 4.1, 6.4, 8.26, 'vidrio', 0x6d7f88);
}
