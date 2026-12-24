export const medidas = { ancho: 11.0, fondo: 26.1, alto: 8.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xdedad1, BL2 = 0xcfcac0, MAD = 0x4a2a1e, MAD2 = 0x6b3a28, NEG = 0x1e1f21;
  const VID = 0x2c3336, PIEDRA = 0xc9b88f;
  const TEJ = [0xb0674a, 0x9c5a42, 0xbd7857, 0x8a5443, 0xa86249, 0xc08462];
  const mix = (P, Q, t) => [P[0] + (Q[0] - P[0]) * t, P[1] + (Q[1] - P[1]) * t, P[2] + (Q[2] - P[2]) * t];
  const up = (P, h) => [P[0], P[1] + h, P[2]];

  // Clay tile slope: A-B is the eave, D-C the ridge (D above A, C above B).
  function teja(A, B, C, D, paso, filas) {
    const ex = B[0] - A[0], ez = B[2] - A[2], L2 = ex * ex + ez * ez;
    const sD = ((D[0] - A[0]) * ex + (D[2] - A[2]) * ez) / L2;
    const sC = ((C[0] - A[0]) * ex + (C[2] - A[2]) * ez) / L2;
    const arriba = (t) => {
      if (sD > 0.001 && t <= sD) return mix(A, D, Math.max(0.03, t / sD));
      if (sC < 0.999 && t >= sC) return mix(B, C, Math.max(0.03, (1 - t) / (1 - sC)));
      return mix(D, C, (t - sD) / Math.max(0.001, sC - sD));
    };
    const n = Math.max(2, Math.round(Math.sqrt(L2) / paso));
    for (let i = 0; i < n; i++) {
      const t0 = i / n, t1 = (i + 1) / n, tm = (t0 + t1) / 2;
      const a0 = mix(A, B, t0), a1 = mix(A, B, t1), am = up(mix(A, B, tm), 0.09);
      const b0 = arriba(t0), b1 = arriba(t1), bm = up(arriba(tm), 0.09);
      for (let f = 0; f < filas; f++) {
        const u = f / filas, v = (f + 1) / filas;
        const c = TEJ[(i * 5 + f * 3 + ((i * i) % 7)) % TEJ.length];
        cuad(mix(a0, b0, u), mix(am, bm, u), mix(am, bm, v), mix(a0, b0, v), 'liso', c);
        cuad(mix(am, bm, u), mix(a1, b1, u), mix(a1, b1, v), mix(am, bm, v), 'liso', c);
      }
    }
  }

  // ---------- STREET WALL WITH ARCHES ----------
  const Z0 = 0.1, Z1 = 0.4, YS = 1.75, YT = 2.72;
  const arcos = [[1.0, 3.74], [5.6, 8.65]];
  caja(0.05, 1.0, 0, YT, Z0, Z1, 'concreto', BL);
  caja(3.74, 5.6, 0, YT, Z0, Z1, 'concreto', BL);
  caja(8.65, 10.95, 0, YT, Z0, Z1, 'concreto', BL);
  for (const [a, b] of arcos) {
    const n = 14, h = 0.58;
    const yy = (t) => YS + h * Math.sqrt(Math.max(0, 1 - (2 * t - 1) * (2 * t - 1)));
    for (let i = 0; i < n; i++) {
      const t0 = i / n, t1 = (i + 1) / n;
      const xa = a + (b - a) * t0, xb = a + (b - a) * t1, ya = yy(t0), yb = yy(t1);
      cuad([xa, ya, Z0], [xb, yb, Z0], [xb, YT, Z0], [xa, YT, Z0], 'concreto', BL);
      cuad([xa, ya, Z1], [xb, yb, Z1], [xb, YT, Z1], [xa, YT, Z1], 'concreto', BL);
      cuad([xa, ya, Z0], [xb, yb, Z0], [xb, yb, Z1], [xa, ya, Z1], 'concreto', BL2);
    }
  }
  for (const [a, b] of [[0.05, 0.38], [4.37, 4.96], [9.33, 9.96]])
    caja(a, b, 0, 2.5, 0.02, Z0, 'concreto', BL);
  caja(0.05, 10.95, 2.5, YT, 0.0, 0.5, 'concreto', BL2);
  // tile coping
  teja([0, 2.72, -0.15], [11, 2.72, -0.15], [11, 3.0, 0.25], [0, 3.0, 0.25], 0.2, 1);
  teja([0, 2.72, 0.65], [11, 2.72, 0.65], [11, 3.0, 0.25], [0, 3.0, 0.25], 0.4, 1);
  caja(0, 11, 2.97, 3.08, 0.17, 0.33, 'liso', 0xb87559);
  aviso('frente', 8.72, 9.2, 2.06, 2.32, 0.08, 'Nº 96-11', { fondo: 0xd8d0c2, tinta: 0x7a5a48 });

  // wrought iron
  const reja = (a, b, alto) => {
    const n = Math.round((b - a) / 0.17);
    for (const y of [0.12, 0.85, 1.6]) caja(a, b, y, y + 0.04, 0.23, 0.27, 'metal', NEG);
    for (let i = 1; i < n; i++) {
      const x = a + (b - a) * i / n;
      caja(x - 0.012, x + 0.012, 0.03, alto + (i % 2) * 0.1, 0.238, 0.262, 'metal', NEG);
    }
  };
  reja(1.0, 3.74, 1.72);
  reja(5.6, 6.4, 1.68);
  reja(6.4, 7.6, 2.08);
  reja(7.6, 8.65, 1.68);
  for (const x of [6.4, 7.6]) caja(x - 0.03, x + 0.03, 0, 2.15, 0.22, 0.28, 'metal', NEG);
  caja(5.78, 6.2, 1.1, 1.68, 0.12, 0.26, 'metal', 0x2b2d2f);
  caja(6.42, 6.62, 0.9, 1.15, 0.18, 0.3, 'metal', NEG);
  // lot side walls and entrance path
  caja(0.1, 0.35, 0, 2.6, 0.4, 3.7, 'concreto', BL);
  caja(0.1, 0.6, 0, 2.6, 3.5, 3.7, 'concreto', BL);
  caja(0.05, 0.42, 2.6, 2.72, 0.4, 3.7, 'liso', TEJ[0]);
  caja(10.7, 10.95, 0, 2.6, 0.4, 4.7, 'concreto', BL);
  caja(10.64, 11, 2.6, 2.72, 0.4, 4.7, 'liso', TEJ[0]);
  caja(6.3, 7.7, 0, 0.06, 0.3, 4.7, 'concreto', 0x9a8b7c);

  // ---------- GROUND FLOOR ----------
  caja(0.6, 5.6, 0, 3.1, 2.7, 3.7, 'concreto', BL);
  caja(2.5, 5.6, 0, 3.55, 3.7, 6.0, 'concreto', BL);
  caja(5.6, 10.95, 0, 3.55, 4.6, 11.0, 'concreto', BL);
  caja(0.4, 2.5, 0, 3.2, 5.6, 11.4, 'concreto', BL);
  caja(2.4, 7.9, 0, 3.6, 6.0, 23.3, 'concreto', BL);
  // wooden shutters of the front room
  caja(0.95, 3.35, 0.95, 2.35, 2.62, 2.7, 'liso', MAD);
  for (let i = 0; i < 4; i++) {
    const x = 1.02 + i * 0.57;
    caja(x, x + 0.53, 1.02, 2.28, 2.58, 2.62, 'liso', MAD2);
    caja(x + 0.09, x + 0.44, 1.12, 1.6, 2.56, 2.58, 'liso', 0x5a3022);
    caja(x + 0.09, x + 0.44, 1.7, 2.18, 2.56, 2.58, 'liso', 0x5a3022);
  }
  caja(0.8, 3.5, 0.84, 0.95, 2.45, 2.7, 'liso', 0x9b5a48);
  caja(0.6, 5.6, 2.7, 3.05, 2.6, 2.7, 'liso', MAD);
  // entrance
  caja(6.35, 7.25, 0.06, 2.35, 4.54, 4.6, 'liso', MAD2);
  caja(6.45, 6.75, 0.3, 2.2, 4.5, 4.54, 'liso', MAD);
  caja(6.85, 7.15, 0.3, 2.2, 4.5, 4.54, 'liso', MAD);
  caja(7.25, 7.55, 0, 2.7, 4.35, 4.6, 'concreto', PIEDRA);
  caja(6.05, 6.35, 0, 2.7, 4.35, 4.6, 'concreto', PIEDRA);
  caja(5.95, 7.65, 2.7, 2.88, 4.3, 4.6, 'concreto', PIEDRA);
  for (const [a, b] of [[7.95, 8.75], [9.1, 9.7], [9.95, 10.65]])
    ventana('frente', a, b, 1.25, 3.1, 4.6, { vidrio: VID, marco: MAD, nx: 2, ny: 2 });

  // front low hip
  caja(0.35, 5.85, 3.02, 3.1, 2.25, 3.7, 'liso', MAD);
  teja([0.3, 3.1, 2.2], [5.9, 3.1, 2.2], [5.2, 3.62, 3.7], [2.4, 3.62, 3.7], 0.24, 2);
  teja([0.3, 3.1, 3.7], [0.3, 3.1, 2.2], [2.4, 3.62, 3.65], [2.4, 3.62, 3.7], 0.3, 1);
  teja([5.9, 3.1, 2.2], [5.9, 3.1, 3.7], [5.2, 3.62, 3.7], [5.2, 3.62, 3.65], 0.3, 1);
  cuad([0.3, 3.1, 3.7], [5.9, 3.1, 3.7], [5.2, 3.62, 3.7], [2.4, 3.62, 3.7], 'concreto', BL);
  // long intermediate roof
  caja(2.35, 10.98, 3.5, 3.6, 3.75, 6.0, 'liso', MAD);
  teja([2.3, 3.6, 3.7], [7.9, 3.6, 3.7], [7.9, 4.5, 6.02], [2.3, 4.5, 6.02], 0.25, 3);
  teja([7.9, 3.6, 3.7], [11, 3.6, 3.7], [11, 4.72, 6.6], [7.9, 4.72, 6.6], 0.25, 3);
  cuad([7.9, 4.72, 6.6], [11, 4.72, 6.6], [11, 3.95, 11], [7.9, 3.95, 11], 'liso', TEJ[1]);
  caja(7.9, 11, 4.68, 4.82, 6.5, 6.7, 'liso', TEJ[2]);
  cuad([10.95, 3.5, 3.8], [10.95, 3.5, 11], [10.95, 3.95, 11], [10.95, 4.7, 6.6], 'concreto', BL);
  cuad([2.45, 3.5, 3.8], [2.45, 3.5, 6], [2.45, 4.48, 6], [2.45, 3.6, 3.8], 'concreto', BL);
  for (let i = 0; i < 12; i++) {
    const x = 5.95 + i * 0.44;
    caja(x, x + 0.09, 3.38, 3.5, 3.85, 4.6, 'liso', MAD);
  }
  // left low wing
  caja(0.25, 2.4, 3.12, 3.2, 5.55, 11.45, 'liso', MAD);
  teja([0.2, 3.2, 11.5], [0.2, 3.2, 5.5], [2.4, 4.15, 5.5], [2.4, 4.15, 11.5], 0.33, 2);
  for (const z of [5.6, 11.4])
    cuad([0.4, 3.2, z], [2.4, 3.2, z], [2.4, 4.13, z], [0.4, 3.27, z], 'concreto', BL);
  for (const z of [6.4, 8.6]) ventana('izq', z, z + 1.3, 1.0, 2.4, 0.4, { vidrio: VID, marco: MAD, nx: 2, ny: 2 });

  // ---------- SECOND FLOOR ----------
  caja(2.4, 7.9, 3.6, 6.6, 6.0, 23.3, 'concreto', BL);
  // small arched window
  ventana('frente', 3.97, 4.45, 5.2, 5.85, 6.0, { vidrio: VID, marco: MAD, grosor: 0.05, nx: 2, ny: 2 });
  for (let i = 0; i < 6; i++) {
    const q0 = Math.PI * (1 - i / 6), q1 = Math.PI * (1 - (i + 1) / 6);
    const x0 = 4.21 + 0.24 * Math.cos(q0), x1 = 4.21 + 0.24 * Math.cos(q1);
    cuad([x0, 5.85, 5.96], [x1, 5.85, 5.96], [x1, 5.86 + 0.22 * Math.sin(q1), 5.96], [x0, 5.86 + 0.22 * Math.sin(q0), 5.96], 'vidrio', VID);
  }
  caja(3.93, 4.49, 5.12, 5.2, 5.9, 6.0, 'liso', 0x9b5a48);
  // eaves and hipped roof
  caja(2.0, 8.45, 6.52, 6.6, 5.45, 23.65, 'liso', MAD);
  const e1 = [1.95, 6.6, 5.4], e2 = [8.5, 6.6, 5.4], e3 = [8.5, 6.6, 23.7], e4 = [1.95, 6.6, 23.7];
  const r1 = [5.22, 7.8, 8.6], r2 = [5.22, 7.8, 20.5];
  teja(e1, e2, r1, r1, 0.25, 2);
  teja(e4, e1, r1, r2, 0.36, 2);
  teja(e2, e3, r2, r1, 0.4, 1);
  teja(e3, e4, r2, r2, 0.36, 1);
  caja(5.1, 5.34, 7.74, 7.92, 8.5, 20.6, 'liso', TEJ[2]);
  for (let i = 0; i < 14; i++) {
    const x = 2.15 + i * 0.46;
    caja(x, x + 0.09, 6.4, 6.52, 5.5, 6.0, 'liso', MAD);
  }
  for (let i = 0; i < 30; i++) {
    const z = 6.2 + i * 0.58;
    caja(2.05, 2.4, 6.4, 6.52, z, z + 0.09, 'liso', MAD);
  }
  // chimney
  caja(2.5, 3.35, 0, 7.6, 5.4, 6.1, 'concreto', BL);
  caja(2.38, 3.47, 7.5, 7.62, 5.28, 6.22, 'concreto', BL2);
  teja([2.2, 7.62, 5.1], [3.65, 7.62, 5.1], [3.65, 7.92, 5.75], [2.2, 7.92, 5.75], 0.24, 1);
  teja([2.2, 7.62, 6.4], [3.65, 7.62, 6.4], [3.65, 7.92, 5.75], [2.2, 7.92, 5.75], 0.24, 1);
  caja(2.2, 3.65, 7.56, 7.62, 5.1, 6.4, 'liso', 0x8a5443);

  // left side: small windows and wooden gallery on a ledge
  ventana('izq', 7.6, 8.1, 5.0, 5.9, 2.4, { vidrio: VID, marco: MAD, ny: 2 });
  caja(2.2, 2.4, 4.45, 4.62, 11.3, 15.4, 'concreto', BL2);
  caja(2.3, 2.4, 4.62, 6.3, 11.5, 15.2, 'liso', MAD);
  rejilla(11.6, 15.1, 4.75, 6.15, 4, 1, (a, b, c, d) => {
    ventana('izq', a, b, c, d, 2.3, { vidrio: VID, marco: MAD2, nx: 2, ny: 2 });
  }, { margenX: 0.05, margenY: 0.02 });
  ventana('izq', 12.0, 13.2, 1.0, 2.5, 2.4, { vidrio: VID, marco: MAD, nx: 2 });
  caja(2.34, 2.4, 0, 2.2, 14.0, 15.0, 'liso', MAD2);

  // left rear wing, two low storeys
  caja(0.4, 2.4, 0, 5.2, 15.7, 23.3, 'concreto', BL);
  caja(0.25, 2.4, 5.12, 5.2, 15.6, 23.45, 'liso', MAD);
  teja([0.2, 5.2, 23.5], [0.2, 5.2, 15.55], [2.4, 6.05, 15.55], [2.4, 6.05, 23.5], 0.35, 2);
  for (const z of [15.7, 23.3])
    cuad([0.4, 5.2, z], [2.4, 5.2, z], [2.4, 6.03, z], [0.4, 5.27, z], 'concreto', BL);
  for (const z of [16.6, 19.0, 21.4]) {
    ventana('izq', z, z + 0.8, 3.7, 4.7, 0.4, { vidrio: VID, marco: MAD, nx: 2 });
    if (z !== 19.0) ventana('izq', z, z + 1.0, 1.0, 2.3, 0.4, { vidrio: VID, marco: MAD, nx: 2 });
  }
  caja(0.34, 0.4, 0, 2.2, 18.9, 20.0, 'liso', MAD2);

  // ---------- RIGHT REAR VOLUME WITH DORMER ----------
  caja(7.9, 10.95, 0, 6.3, 11.0, 23.3, 'concreto', BL);
  ventana('frente', 8.35, 10.0, 5.3, 6.02, 11.0, { vidrio: VID, marco: 0x8a4a2a, nx: 4, grosor: 0.08 });
  caja(7.9, 10.98, 6.22, 6.3, 10.6, 23.5, 'liso', MAD);
  teja([7.9, 6.3, 10.5], [11, 6.3, 10.5], [11, 7.9, 14], [7.9, 7.9, 14], 0.25, 3);
  teja([7.9, 6.3, 23.6], [11, 6.3, 23.6], [11, 7.9, 14], [7.9, 7.9, 14], 0.31, 2);
  caja(7.9, 11, 7.84, 8.0, 13.9, 14.1, 'liso', TEJ[2]);
  for (const x of [7.95, 10.95])
    cuad([x, 6.25, 10.9], [x, 6.25, 23.3], [x, 7.87, 14.05], [x, 7.87, 13.95], 'concreto', BL2);
  for (let i = 0; i < 7; i++) {
    const x = 8.0 + i * 0.46;
    caja(x, x + 0.09, 6.1, 6.22, 10.65, 11.0, 'liso', MAD);
  }
  // dormer: tapered white surround, dark pane, small gabled tile roof
  const zd = 11.5;
  cuad([9.35, 6.6, zd], [9.6, 6.6, zd], [9.83, 7.75, zd], [9.68, 7.95, zd], 'concreto', BL);
  cuad([10.5, 6.6, zd], [10.75, 6.6, zd], [10.42, 7.95, zd], [10.27, 7.75, zd], 'concreto', BL);
  cuad([9.83, 7.75, zd], [10.27, 7.75, zd], [10.42, 7.95, zd], [9.68, 7.95, zd], 'concreto', BL);
  cuad([9.6, 6.6, zd + 0.12], [10.5, 6.6, zd + 0.12], [10.27, 7.75, zd + 0.12], [9.83, 7.75, zd + 0.12], 'vidrio', VID);
  caja(10.02, 10.08, 6.6, 7.76, zd + 0.04, zd + 0.13, 'liso', MAD);
  caja(9.35, 10.75, 6.5, 6.75, zd, zd + 0.3, 'concreto', BL);
  cuad([9.35, 6.6, zd], [9.68, 7.95, zd], [9.68, 7.95, 13.9], [9.35, 6.6, 13.9], 'liso', TEJ[1]);
  cuad([10.75, 6.6, zd], [10.42, 7.95, zd], [10.42, 7.95, 13.9], [10.75, 6.6, 13.9], 'liso', TEJ[1]);
  teja([9.55, 7.9, 13.9], [9.55, 7.9, zd - 0.12], [10.05, 8.15, zd - 0.12], [10.05, 8.15, 13.9], 0.3, 1);
  teja([10.55, 7.9, zd - 0.12], [10.55, 7.9, 13.9], [10.05, 8.15, 13.9], [10.05, 8.15, zd - 0.12], 0.3, 1);
  // white block behind the dormer
  caja(9.3, 10.9, 7.0, 8.4, 13.8, 14.8, 'ladrillo', BL);
  caja(9.22, 10.97, 8.4, 8.5, 13.7, 14.9, 'liso', TEJ[0]);
  ventana('frente', 10.45, 10.75, 8.05, 8.28, 13.8, { vidrio: VID, marco: BL2, grosor: 0.03 });

  // right side: party wall with a few small windows
  for (const z of [16.5, 20.0]) {
    ventana('der', z, z + 1.0, 4.4, 5.5, 10.95, { vidrio: VID, marco: MAD, nx: 2 });
    ventana('der', z, z + 1.0, 1.2, 2.4, 10.95, { vidrio: VID, marco: MAD, nx: 2 });
  }

  // ---------- BACK ----------
  caja(4.9, 10.9, 0, 3.0, 23.3, 25.6, 'concreto', BL);
  caja(4.85, 10.95, 2.92, 3.0, 23.3, 25.8, 'liso', MAD);
  teja([4.85, 3.0, 25.85], [10.95, 3.0, 25.85], [10.95, 3.8, 23.3], [4.85, 3.8, 23.3], 0.3, 2);
  for (const x of [4.9, 10.9])
    cuad([x, 3.0, 23.3], [x, 3.0, 25.6], [x, 3.08, 25.6], [x, 3.78, 23.3], 'concreto', BL);
  for (const x of [5.5, 9.0]) ventana('fondo', x, x + 1.4, 0.9, 2.3, 25.6, { vidrio: VID, marco: MAD, nx: 2, ny: 2 });
  caja(7.4, 8.4, 0, 2.2, 25.6, 25.66, 'liso', MAD2);
  for (const x of [3.0, 5.6, 8.7]) ventana('fondo', x, x + 1.2, 4.5, 5.7, 23.3, { vidrio: VID, marco: MAD, nx: 2, ny: 2 });
  ventana('fondo', 2.9, 4.2, 1.0, 2.3, 23.3, { vidrio: VID, marco: MAD, nx: 2 });
}
