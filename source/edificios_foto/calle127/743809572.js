export const medidas = { ancho: 40.1, fondo: 80.7, alto: 10.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xeeece6, MAD = 0x4a2e24, MAD2 = 0x38231c, VID = 0x35424a, OSC = 0x2a1d18;
  const TEJ = 0x8d5540, TT = [0xa8664a, 0x9a5c45, 0xb57555, 0x8f5842, 0xa56a50];
  const mez = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t, p[2] + (q[2] - p[2]) * t];
  const sube = (p, h) => [p[0], p[1] + h, p[2]];

  // Clay tile slope: a,b = eave; c above b; d above a
  function teja(a, b, c, d, n) {
    cuad(a, b, c, d, 'liso', TEJ);
    cuad(sube(a, -0.13), sube(b, -0.13), b, a, 'liso', MAD2);
    const w = 0.34 / n;
    for (let i = 0; i < n; i++) {
      const t = (i + 0.5) / n, col = TT[(i * 3 + (i % 7)) % 5];
      const em = sube(mez(a, b, t), 0.09), tm = sube(mez(d, c, t), 0.09);
      cuad(mez(a, b, t - w), em, tm, mez(d, c, t - w), 'liso', col);
      cuad(em, mez(a, b, t + w), mez(d, c, t + w), tm, 'liso', col);
    }
  }
  function chimenea(x, z, y0, y1, g) {
    caja(x, x + g, y0, y1 - 0.4, z, z + g, 'liso', BL);
    caja(x + 0.1, x + g - 0.1, y1 - 0.4, y1 - 0.15, z + 0.1, z + g - 0.1, 'liso', OSC);
    caja(x - 0.1, x + g + 0.1, y1 - 0.15, y1, z - 0.1, z + g + 0.1, 'liso', 0x9a5c45);
  }
  function porton(x0, x1, y1, z, n) {
    pano('frente', x0, x1, 0, y1, z - 0.02, 'liso', OSC);
    const p = (x1 - x0) / n;
    for (let i = 0; i < n; i++)
      caja(x0 + i * p + p * 0.12, x0 + (i + 1) * p - p * 0.12, 0.08, y1 - 0.05, z - 0.09, z, 'liso', i % 2 ? MAD : 0x523429);
    caja(x0, x1, y1 - 0.35, y1 - 0.22, z - 0.12, z, 'liso', MAD2);
    caja(x0, x1, 0.3, 0.43, z - 0.12, z, 'liso', MAD2);
  }

  // Terraced house: ridge along z, stepped roof with clerestory toward the courtyard
  function casa(c, s, L, z0, z1, R, n, volF) {
    const X = u => c + s * u, m = 0.55, yb = 6.05;
    const wall = (u0, u1, y0, y1, z) =>
      cuad([X(u0), yb, z], [X(u1), yb, z], [X(u1), y1, z], [X(u0), y0, z], 'liso', BL);
    const ye = R - m * L, yc = R - 1.25, yl = R - 2.4;
    caja(Math.min(X(-L), X(4.6)), Math.max(X(-L), X(4.6)), 0, yb, z0, z1, 'liso', BL);
    for (const z of [z0, z1]) {
      wall(-L, 0, ye, R, z);
      wall(0, 2.3, R, yc, z);
      wall(2.3, 4.6, yl, yb + 0.02, z);
    }
    cuad([X(-L), yb, z0], [X(-L), yb, z1], [X(-L), ye, z1], [X(-L), ye, z0], 'liso', BL);
    const cara = s > 0 ? 'der' : 'izq';
    pano(cara, z0, z1, yl - 0.1, yc, X(2.3), 'liso', BL);
    const f = z0 - volF, b = z1 + 0.1;
    teja([X(-L - 0.3), ye - 0.12, f], [X(-L - 0.3), ye - 0.12, b], [X(0), R + 0.05, b], [X(0), R + 0.05, f], n);
    teja([X(2.7), yc - 0.14, f], [X(2.7), yc - 0.14, b], [X(0), R + 0.05, b], [X(0), R + 0.05, f], n);
    teja([X(4.95), yb - 0.08, f], [X(4.95), yb - 0.08, b], [X(2.28), yl + 0.04, b], [X(2.28), yl + 0.04, f], n);
    const D = z1 - z0, o = { vidrio: VID, marco: MAD, nx: 3, ny: 1 };
    for (let k = 0; k < 3; k++) {
      const a = z0 + D * (0.08 + k * 0.31);
      ventana(cara, a, a + D * 0.22, yl + 0.12, yc - 0.18, X(2.3), o);
    }
    for (let k = 0; k < 2; k++) {
      const a = z0 + D * (0.1 + k * 0.48);
      ventana(cara, a, a + D * 0.3, 3.7, 5.2, X(4.6), { vidrio: VID, marco: MAD, nx: 4, ny: 1, grosor: 0.1 });
    }
    ventana(cara, z0 + D * 0.1, z0 + D * 0.42, 0.7, 2.4, X(4.6), { vidrio: VID, marco: MAD, nx: 4, ny: 2 });
    pano(cara, z0 + D * 0.62, z0 + D * 0.74, 0, 2.25, X(4.6) + s * 0.03, 'liso', MAD);
  }

  // ---------- LEFT ROW ----------
  const zi = [7, 19, 31, 43, 55, 67, 78];
  for (let i = 0; i < 6; i++) {
    const k = i % 2;
    casa(6.3 - k * 0.4, 1, i === 0 ? 3.4 : 5.2, zi[i], zi[i + 1], 9.7 - k * 0.5, i === 0 ? 24 : 11, i === 0 ? 0.35 : 0.1);
    if (i > 0) chimenea(7.2, zi[i] + 0.6, 7.5, 10.1 - k * 0.4, 0.6);
  }
  // flat-topped white tower behind the garage
  caja(0.4, 3.6, 0, 8.5, 8.2, 13.5, 'liso', BL);
  caja(0.3, 3.7, 8.5, 8.68, 8.1, 13.6, 'liso', 0x8d5540);
  ventana('frente', 1.2, 1.95, 7.0, 8.0, 8.2, { vidrio: VID, marco: MAD, nx: 2, ny: 2 });
  ventana('frente', 1.2, 2.1, 4.7, 5.6, 8.2, { vidrio: VID, marco: MAD, nx: 2, ny: 2 });

  // front body of the main house
  caja(2.9, 10.5, 0, 6.1, 5, 7.2, 'liso', BL);
  teja([2.6, 6.08, 4.65], [6.4, 6.08, 4.65], [6.4, 7.45, 7.02], [3.3, 7.45, 7.02], 13);
  cuad([2.9, 6.05, 5], [2.9, 6.05, 7.1], [3.3, 7.45, 7.02], [2.9, 6.2, 5], 'liso', BL);
  ventana('frente', 4.4, 5.25, 4.6, 5.75, 5, { vidrio: VID, marco: MAD, nx: 2, ny: 3 });
  caja(4.25, 5.4, 5.78, 5.95, 4.9, 5, 'liso', MAD);
  // carved wooden enclosed balcony
  caja(6.4, 10.7, 3.1, 6.1, 4.1, 6.6, 'liso', MAD);
  caja(6.55, 10.55, 2.9, 3.1, 4.3, 6.5, 'liso', MAD2);
  caja(6.35, 10.75, 4.05, 4.17, 4.03, 6.6, 'liso', 0x5b392c);
  for (let i = 0; i < 6; i++) caja(6.55 + i * 0.68, 7.1 + i * 0.68, 3.3, 3.9, 4.05, 4.1, 'liso', 0x5b392c);
  ventana('frente', 7.05, 10.05, 4.3, 5.8, 4.1, { vidrio: 0x6d7470, marco: MAD2, nx: 10, ny: 5 });
  ventana('frente', 6.5, 6.95, 4.3, 5.8, 4.1, { vidrio: VID, marco: MAD2, nx: 2, ny: 4 });
  ventana('frente', 10.15, 10.6, 4.3, 5.8, 4.1, { vidrio: VID, marco: MAD2, nx: 2, ny: 4 });
  ventana('der', 4.35, 6.35, 4.3, 5.8, 10.7, { vidrio: 0x6d7470, marco: MAD2, nx: 6, ny: 5 });
  ventana('izq', 4.2, 4.9, 4.3, 5.8, 6.4, { vidrio: VID, marco: MAD2, nx: 2, ny: 4 });
  teja([6.0, 6.1, 3.7], [11.1, 6.1, 3.7], [8.9, 7.55, 7.02], [8.1, 7.55, 7.02], 17);
  teja([11.1, 6.1, 3.7], [11.1, 6.1, 7.02], [8.9, 7.55, 7.02], [8.88, 7.55, 7.0], 10);
  teja([6.0, 6.1, 7.02], [6.0, 6.1, 3.7], [8.12, 7.55, 7.0], [8.1, 7.55, 7.02], 10);
  // ground floor barred window
  ventana('frente', 7.4, 10.2, 0.6, 2.7, 5, { vidrio: 0x5d686c, marco: MAD2, nx: 4, ny: 1, grosor: 0.12 });
  for (let i = 0; i < 13; i++) caja(7.45 + i * 0.22, 7.48 + i * 0.22, 0.6, 2.7, 4.85, 5, 'metal', 0x1d1d1d);
  caja(7.3, 10.3, 0.4, 0.6, 4.8, 5, 'ladrillo', 0x8a4a38);
  ventana('der', 5.4, 6.9, 0.7, 2.6, 10.5, { vidrio: VID, marco: MAD2, nx: 3, ny: 2 });
  // attic and chimney
  ventana('frente', 5.4, 6.8, 7.85, 8.7, 7, { vidrio: VID, marco: MAD, nx: 4, ny: 2, grosor: 0.1 });
  ventana('frente', 8.02, 8.4, 7.65, 8.3, 7, { vidrio: VID, marco: MAD, nx: 1, ny: 2 });
  chimenea(7.3, 6.7, 6.3, 10.6, 0.62);

  // ---------- LEFT GARAGE ----------
  caja(0.25, 6.4, 0, 2.75, 0.75, 5.2, 'liso', BL);
  caja(0.25, 0.6, 0, 2.72, 0.45, 0.8, 'liso', BL);
  caja(6.0, 6.4, 0, 2.72, 0.45, 0.8, 'liso', BL);
  caja(0.25, 6.4, 2.5, 2.74, 0.5, 0.8, 'liso', MAD2);
  porton(0.6, 6.0, 2.5, 0.75, 26);
  teja([0.05, 2.7, 0.1], [6.65, 2.7, 0.1], [4.6, 4.35, 2.9], [2.1, 4.35, 2.9], 24);
  teja([6.65, 2.7, 0.1], [6.65, 2.7, 5.6], [4.6, 4.35, 2.95], [4.6, 4.35, 2.9], 16);
  teja([0.05, 2.7, 5.6], [0.05, 2.7, 0.1], [2.1, 4.35, 2.9], [2.1, 4.35, 2.95], 16);
  teja([6.65, 2.7, 5.6], [0.05, 2.7, 5.6], [2.1, 4.35, 2.95], [4.6, 4.35, 2.95], 10);
  caja(6.12, 6.28, 1.95, 2.3, 0.27, 0.45, 'metal', 0x1c1c1c);

  // ---------- OPEN CARPORT / ENTRANCE ----------
  teja([10.8, 2.75, 5.6], [17.6, 2.75, 5.6], [17.6, 3.95, 8.4], [10.8, 3.95, 8.4], 20);
  teja([17.6, 2.75, 11.2], [10.8, 2.75, 11.2], [10.8, 3.95, 8.4], [17.6, 3.95, 8.4], 9);
  caja(10.8, 17.4, 2.6, 2.8, 5.9, 6.1, 'liso', MAD2);
  caja(10.8, 17.4, 2.6, 2.8, 10.7, 10.9, 'liso', MAD2);
  for (const x of [11.2, 13.2, 15.2, 16.9]) {
    for (const z of [5.9, 10.7]) {
      caja(x, x + 0.2, 0.25, 2.75, z, z + 0.2, 'liso', MAD2);
      caja(x - 0.08, x + 0.28, 0, 0.25, z - 0.08, z + 0.28, 'concreto', 0xb9b2a6);
    }
    caja(x, x + 0.15, 2.62, 2.78, 5.9, 10.9, 'liso', MAD2);
  }
  caja(11.2, 17.1, 2.0, 2.06, 10.78, 10.83, 'metal', 0x1c1c1c);
  for (let i = 0; i < 23; i++) caja(11.4 + i * 0.25, 11.43 + i * 0.25, 0, 2.65, 10.78, 10.82, 'metal', 0x1c1c1c);

  // ---------- GATEHOUSE + SIX GARAGES ----------
  caja(17.2, 21.0, 0, 2.88, 1.0, 7.0, 'liso', BL);
  caja(21.0, 39.75, 0, 3.15, 2.0, 7.0, 'liso', MAD2);
  caja(39.6, 39.8, 0, 2.9, 1.2, 7.4, 'liso', BL);
  cuad([39.8, 2.7, 0.9], [39.8, 2.7, 7.6], [39.8, 4.45, 4.5], [39.8, 4.4, 4.4], 'liso', BL);
  caja(21.0, 39.8, 2.6, 2.85, 1.1, 1.32, 'liso', MAD2);
  // roof
  teja([16.8, 2.7, 0.4], [40.0, 2.7, 0.4], [40.0, 4.5, 4.5], [19.5, 4.5, 4.5], 78);
  teja([40.0, 2.7, 8.0], [16.8, 2.7, 8.0], [19.5, 4.5, 4.5], [40.0, 4.5, 4.5], 30);
  teja([16.8, 2.7, 8.0], [16.8, 2.7, 0.4], [19.5, 4.5, 4.48], [19.5, 4.5, 4.5], 24);
  caja(19.5, 40.0, 4.45, 4.62, 4.4, 4.6, 'liso', 0x9a5c45);
  // garage doors and white flared pillars
  const paso = 3.12;
  for (let i = 0; i < 6; i++) {
    const x = 21.0 + i * paso;
    porton(x + 0.2, x + paso - 0.04, 2.55, 2.0, 13);
  }
  for (let i = 0; i < 7; i++) {
    const x = Math.min(20.85 + i * paso, 39.45);
    caja(x, x + 0.34, 0, 2.95, 1.3, 2.0, 'liso', BL);
    cuad([x, 0.35, 0.85], [x + 0.34, 0.35, 0.85], [x + 0.34, 1.1, 1.3], [x, 1.1, 1.3], 'liso', BL);
    cuad([x, 0.35, 0.85], [x, 0.35, 1.3], [x, 1.1, 1.3], [x, 1.09, 1.29], 'liso', BL);
    cuad([x + 0.34, 0.35, 0.85], [x + 0.34, 0.35, 1.3], [x + 0.34, 1.1, 1.3], [x + 0.34, 1.09, 1.29], 'liso', BL);
    caja(x - 0.03, x + 0.37, 0, 0.35, 0.83, 1.4, 'liso', 0xdedbd3);
  }
  // gatehouse front: barred window, metal cabinet, number, lantern
  ventana('frente', 18.5, 19.8, 1.5, 2.35, 1.0, { vidrio: VID, marco: MAD, nx: 5, ny: 3, grosor: 0.09 });
  caja(18.3, 20.0, 2.42, 2.58, 0.88, 1.0, 'liso', MAD);
  for (let i = 0; i < 7; i++) caja(18.5 + i * 0.21, 18.53 + i * 0.21, 1.4, 2.42, 0.86, 0.89, 'metal', 0x1c1c1c);
  caja(18.4, 19.9, 1.4, 1.44, 0.86, 1.0, 'metal', 0x1c1c1c);
  caja(18.75, 20.05, 0.1, 1.2, 0.85, 1.0, 'metal', 0x6e4030);
  pano('frente', 19.15, 19.5, 0.92, 1.05, 0.84, 'liso', 0xd8dcda);
  for (let i = 0; i < 4; i++) caja(17.5 + i * 0.17, 17.6 + i * 0.17, 2.0, 2.2, 0.97, 1.0, 'metal', 0x2b2b2b);
  caja(20.4, 20.58, 1.95, 2.3, 0.82, 1.0, 'metal', 0x1c1c1c);
  ventana('izq', 3.0, 4.2, 1.2, 2.2, 17.2, { vidrio: VID, marco: MAD, nx: 3, ny: 2 });
  chimenea(20.3, 4.1, 3.6, 5.75, 0.7);

  // ---------- RIGHT ROW ----------
  const zd = [10, 22, 34, 46, 58, 69, 78];
  for (let i = 0; i < 6; i++) {
    const k = i % 2, z0 = zd[i], z1 = zd[i + 1];
    casa(30.7 + k * 0.4, -1, 5, z0, z1, 9.45 - k * 0.5, i === 0 ? 24 : 11, i === 0 ? 0.9 : 0.1);
    chimenea(33.3, z0 + 2.2, 6.5, 9.9 - k * 0.4, 0.65);
    // low wing on the courtyard side
    const w0 = i === 0 ? 6.9 : z0;
    if (i < 4) {
      caja(22.5, 26.8, 0, 4.45, w0, z1, 'liso', BL);
      teja([22.2, 4.4, w0 - 0.1], [22.2, 4.4, z1], [26.15, 5.65, z1], [26.15, 5.65, w0 - 0.1], i === 0 ? 24 : 10);
      cuad([22.5, 4.4, w0], [26.15, 4.4, w0], [26.15, 5.62, w0], [22.5, 4.46, w0], 'liso', BL);
      cuad([22.5, 4.4, z1], [26.15, 4.4, z1], [26.15, 5.62, z1], [22.5, 4.46, z1], 'liso', BL);
      ventana('izq', z0 + 1.5, z0 + 4.5, 0.8, 2.5, 22.5, { vidrio: VID, marco: MAD, nx: 4, ny: 2 });
      ventana('izq', z0 + 7.5, z0 + 10.2, 0.8, 2.5, 22.5, { vidrio: VID, marco: MAD, nx: 4, ny: 2 });
      pano('izq', z0 + 5.4, z0 + 6.5, 0, 2.3, 22.47, 'liso', MAD);
    }
    // low wing on the party-wall side
    caja(35.4, 38.8, 0, 4.7, z0 + 0.6, z1, 'liso', BL);
    teja([39.1, 4.6, z0 + 0.4], [39.1, 4.6, z1], [35.65, 5.8, z1], [35.65, 5.8, z0 + 0.4], i === 0 ? 20 : 9);
    cuad([38.8, 4.6, z0 + 0.6], [35.65, 4.6, z0 + 0.6], [35.65, 5.78, z0 + 0.6], [38.8, 4.7, z0 + 0.6], 'liso', BL);
    cuad([38.8, 4.6, z1], [35.65, 4.6, z1], [35.65, 5.78, z1], [38.8, 4.7, z1], 'liso', BL);
  }
  // wooden enclosed balcony on the front gable
  caja(29.5, 32.0, 5.1, 8.05, 9.2, 10.05, 'liso', MAD);
  caja(29.7, 31.8, 4.85, 5.1, 9.45, 10.05, 'liso', MAD2);
  caja(29.44, 32.06, 5.95, 6.07, 9.13, 10, 'liso', 0x5b392c);
  for (let i = 0; i < 4; i++) caja(29.62 + i * 0.58, 30.08 + i * 0.58, 5.25, 5.85, 9.15, 9.2, 'liso', 0x5b392c);
  ventana('frente', 29.65, 31.85, 6.2, 7.85, 9.2, { vidrio: 0x5b5e5a, marco: MAD2, nx: 8, ny: 6 });
  ventana('izq', 9.3, 9.95, 6.2, 7.85, 29.5, { vidrio: VID, marco: MAD2, nx: 2, ny: 6 });
  ventana('der', 9.3, 9.95, 6.2, 7.85, 32.0, { vidrio: VID, marco: MAD2, nx: 2, ny: 6 });

  // ---------- REAR FACADES ----------
  for (const x of [2.0, 5.2, 8.2, 27.6, 30.6, 33.4]) {
    ventana('fondo', x, x + 1.6, 3.7, 5.1, 78, { vidrio: VID, marco: MAD, nx: 3, ny: 2 });
    ventana('fondo', x, x + 1.6, 0.9, 2.4, 78, { vidrio: VID, marco: MAD, nx: 3, ny: 2 });
  }
  ventana('fondo', 5.2, 6.6, 7.0, 8.0, 78, { vidrio: VID, marco: MAD, nx: 3, ny: 2 });
  ventana('fondo', 30.4, 31.8, 6.8, 7.8, 78, { vidrio: VID, marco: MAD, nx: 3, ny: 2 });
}
