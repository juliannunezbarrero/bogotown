export const medidas = { ancho: 15, fondo: 39.6, alto: 14.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BEIGE = 0xc8b08a, GRIS = 0xb7b8b2, BANDA = 0xd8d0be, VERDE = 0x46594b, VERDE2 = 0x36473c;
  const MARCO = 0xe6e4dc, VID = 0x4c5a62, ZOC = 0x85847e, PUERTA = 0x5a4334;
  const H = 2.7, N = 4, E = 10.8;
  const X0 = 3, X1 = 14.5, XP = 14.8, Z0 = 0.25, Z1 = 39.3;
  const op = {vidrio: VID, marco: MARCO, nx: 2, ny: 1};

  // main volume
  caja(X0, X1, 0, E, Z0, Z1, 'ladrillo', BEIGE);

  // right side: alternating projecting grey bays and beige recessed bays
  const M = 7, L = (Z1 - Z0) / M;
  for (let m = 0; m < M; m++) {
    const a = Z0 + m * L, b = a + L;
    const sale = m % 2 === 0;
    const p = sale ? XP : X1;
    if (sale) {
      caja(X1 - 0.1, XP, 0, E, a, b, 'ladrillo', GRIS);
      caja(XP - 0.05, XP + 0.04, 0, 0.45, a, b, 'concreto', ZOC);
    } else {
      caja(X1 - 0.05, X1 + 0.05, 0, 0.45, a, b, 'concreto', ZOC);
    }
    for (let f = 0; f < N; f++) {
      const y = f * H;
      if (f > 0) caja(p - 0.05, p + 0.05, y - 0.08, y + 0.08, a, b, 'concreto', BANDA);
      if (sale) {
        ventana('der', a + 0.75, a + 2.25, y + 0.95, y + 2.25, p, op);
        ventana('der', b - 2.25, b - 0.75, y + 0.95, y + 2.25, p, op);
        caja(p - 0.05, p + 0.1, y + 0.83, y + 0.93, a + 0.65, a + 2.35, 'concreto', BANDA);
        caja(p - 0.05, p + 0.1, y + 0.83, y + 0.93, b - 2.35, b - 0.65, 'concreto', BANDA);
      } else {
        const c = (a + b) / 2;
        if (f === 0) {
          pano('der', c - 0.75, c + 0.75, 0, 2.2, p + 0.07, 'metal', PUERTA);
          ventana('der', c - 0.55, c + 0.55, 0.9, 2.05, p + 0.08, {vidrio: VID, marco: MARCO, nx: 2});
          caja(p - 0.05, 14.98, 2.3, 2.44, c - 1.1, c + 1.1, 'concreto', BANDA);
        } else {
          ventana('der', c - 0.55, c + 0.55, y + 0.6, y + 2.2, p, {vidrio: VID, marco: MARCO, nx: 2, ny: 2});
        }
        ventana('der', a + 0.45, a + 1.35, y + 0.95, y + 2.25, p, {vidrio: VID, marco: MARCO});
        ventana('der', b - 1.35, b - 0.45, y + 0.95, y + 2.25, p, {vidrio: VID, marco: MARCO});
      }
    }
  }

  // front and back
  for (const cara of ['frente', 'fondo']) {
    const fr = cara === 'frente';
    const p = fr ? Z0 : Z1;
    const s = fr ? -1 : 1;
    const zc = (d) => [Math.min(p - s * 0.05, p + s * d), Math.max(p - s * 0.05, p + s * d)];
    let z = zc(0.05);
    caja(X0, X1, 0, 0.45, z[0], z[1], 'concreto', ZOC);
    // light grey central strip
    z = zc(0.03);
    caja(7.35, 10.15, 0.45, E, z[0], z[1], 'ladrillo', GRIS);
    for (let f = 0; f < N; f++) {
      const y = f * H;
      if (f > 0) {
        z = zc(0.06);
        caja(X0, X1, y - 0.08, y + 0.08, z[0], z[1], 'concreto', BANDA);
      }
      for (const w of [[3.6, 4.8], [5.5, 6.9], [10.6, 12.0], [12.7, 13.9]]) {
        ventana(cara, w[0], w[1], y + 0.95, y + 2.25, p, op);
        z = zc(0.1);
        caja(w[0] - 0.1, w[1] + 0.1, y + 0.83, y + 0.93, z[0], z[1], 'concreto', BANDA);
      }
      if (f === 0 && fr) {
        pano(cara, 7.85, 9.65, 0, 2.25, p - 0.07, 'metal', PUERTA);
        ventana(cara, 8.0, 9.5, 0.7, 2.1, p - 0.08, {vidrio: VID, marco: MARCO, nx: 2});
        caja(7.5, 10.0, 2.35, 2.5, p - 0.9, p + 0.05, 'concreto', BANDA);
      } else {
        ventana(cara, 7.95, 9.55, y + 0.85, y + 2.25, p + s * 0.03, op);
      }
    }
  }

  // straight stretches of the left side
  const tramos = [[0.25, 4.0, 1], [13.9, 25.4, 4], [35.4, 39.3, 1]];
  for (const [a, b, n] of tramos) {
    caja(X0 - 0.05, X0 + 0.05, 0, 0.45, a, b, 'concreto', ZOC);
    for (let f = 0; f < N; f++) {
      const y = f * H;
      if (f > 0) caja(X0 - 0.05, X0 + 0.05, y - 0.08, y + 0.08, a, b, 'concreto', BANDA);
      const w = (b - a) / n;
      for (let i = 0; i < n; i++) {
        const c = a + (i + 0.5) * w;
        ventana('izq', c - 0.75, c + 0.75, y + 0.95, y + 2.25, X0, op);
      }
    }
  }

  // oblique sawtooth bays on the left side
  const muro = (A, B, color, ancho) => {
    const dx = B[0] - A[0], dz = B[1] - A[1], len = Math.sqrt(dx * dx + dz * dz);
    const ux = dx / len, uz = dz / len, nx = -uz, nz = ux;
    const q = (t0, t1, y0, y1, d, mat, col) => {
      const P = (t, y) => [A[0] + ux * t + nx * d, y, A[1] + uz * t + nz * d];
      cuad(P(t0, y0), P(t1, y0), P(t1, y1), P(t0, y1), mat, col);
    };
    q(0, len, 0, E, 0, 'ladrillo', color);
    q(0.08, len - 0.08, 0, 0.45, 0.02, 'concreto', ZOC);
    for (let f = 0; f < N; f++) {
      const y = f * H, c = len / 2, h = ancho / 2;
      if (f > 0) q(0.08, len - 0.08, y - 0.08, y + 0.08, 0.02, 'concreto', BANDA);
      q(c - h - 0.08, c + h + 0.08, y + 0.87, y + 2.33, 0.03, 'liso', MARCO);
      q(c - h, c - 0.03, y + 0.95, y + 2.25, 0.05, 'vidrio', VID);
      q(c + 0.03, c + h, y + 0.95, y + 2.25, 0.05, 'vidrio', VID);
    }
  };
  const dientes = [
    [4.0, 7.4, 9.5],
    [9.5, 13.0, 13.9],
    [25.4, 28.9, 29.8],
    [29.8, 34.3, 35.4]
  ];
  for (const [a, m, b] of dientes) {
    const A = [X0, a], V = [0.12, m], B = [X0, b];
    muro(A, V, BEIGE, 1.7);
    muro(V, B, GRIS, 1.2);
    // sloping green cap rising to the main eave
    cuad([X0, E + 0.15, a], [V[0], E, m], [X0, E + 0.15, b], [X0, E + 0.15, (a + b) / 2], 'liso', VERDE);
    cuad([X0, E, a], [V[0], E, m], [X0, E, b], [X0, E, (a + b) / 2], 'concreto', BANDA);
  }

  // eave and green pitched roof with a narrow flat ridge
  const EX0 = 2.75, EX1 = 15, EZ0 = 0.02, EZ1 = 39.48;
  const YB = E + 0.2, YR = 14.2, R0 = 8.4, R1 = 9.35;
  caja(EX0, EX1, E - 0.02, YB, EZ0, EZ1, 'concreto', VERDE2);
  cuad([EX0, YB, EZ0], [EX0, YB, EZ1], [R0, YR, EZ1], [R0, YR, EZ0], 'liso', VERDE);
  cuad([EX1, YB, EZ0], [EX1, YB, EZ1], [R1, YR, EZ1], [R1, YR, EZ0], 'liso', VERDE);
  techo(R0, R1, EZ0, EZ1, YR, 'liso', VERDE2);
  caja(R0, R1, YR - 0.12, YR + 0.08, EZ0, EZ1, 'liso', VERDE2);

  // gable ends
  for (const z of [Z0, Z1]) {
    cuad([EX0 + 0.05, YB, z], [EX1 - 0.05, YB, z], [R1, YR - 0.03, z], [R0, YR - 0.03, z], 'ladrillo', BEIGE);
  }
  ventana('frente', 8.15, 9.6, 11.6, 12.8, Z0, op);
  ventana('fondo', 8.15, 9.6, 11.6, 12.8, Z1, op);

  // roof seams
  for (let i = 0; i <= 26; i++) {
    const z = EZ0 + 0.05 + i * (EZ1 - EZ0 - 0.18) / 26;
    cuad([EX0, YB + 0.03, z], [EX0, YB + 0.03, z + 0.08], [R0, YR + 0.03, z + 0.08], [R0, YR + 0.03, z], 'liso', VERDE2);
    cuad([EX1, YB + 0.03, z], [EX1, YB + 0.03, z + 0.08], [R1, YR + 0.03, z + 0.08], [R1, YR + 0.03, z], 'liso', VERDE2);
  }

  // ridge vents
  for (const z of [8, 20, 32]) {
    caja(8.5, 9.25, YR - 0.1, 14.5, z - 0.5, z + 0.5, 'ladrillo', BEIGE);
    caja(8.42, 9.33, 14.48, 14.6, z - 0.6, z + 0.6, 'concreto', BANDA);
  }
}
