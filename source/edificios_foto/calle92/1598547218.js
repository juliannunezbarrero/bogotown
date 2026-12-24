export const medidas = { ancho: 36.8, fondo: 45.1, alto: 18 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xcfcbb4, CREMA2 = 0xbdb8a2, BANDA = 0x4a4245, LADR = 0x6f4844, LADR2 = 0x9a4f3c;
  const MARCO = 0xe6e6e1, NEGRO = 0x211e20, PIEDRA = 0x94876f, GRIS = 0x8b8b88, SETO = 0x4c6330;
  const VID = 0x3d4850, CLARO = 0xaab4b8, MADERA = 0x85583a;
  const ZF = 0.5, ZB = 1.0, FB = 17;      // upper wall, lower wall, back of the front bar
  const XI = 4.2, XD = 34.8, R = 1.6;     // front wall limits and corner balcony radius
  const TOPE = 14, TECHO = 15.4;
  const bandas = [[5.5, 6.0], [8.35, 8.75], [11.1, 11.5]];

  // ---------- Ground and first floor volumes ----------
  caja(3.0, 17.9, 0, 5.5, ZB, FB, 'concreto', CREMA);
  caja(20.0, 36.0, 0, 5.5, ZB, FB, 'concreto', CREMA);
  caja(17.9, 20.0, 0, 2.9, 2.0, FB, 'concreto', CREMA2);
  caja(17.9, 20.0, 2.9, 5.5, 3.4, FB, 'concreto', CREMA2);
  caja(3.0, 17.9, 2.5, 2.9, ZB - 0.05, ZB + 0.1, 'liso', BANDA);
  caja(20.0, 36.0, 2.5, 2.9, ZB - 0.05, ZB + 0.1, 'liso', BANDA);
  pano('der', ZB, FB, 2.5, 2.9, 36.02, 'liso', BANDA);

  // Low garage volume at the left
  caja(0.1, 3.0, 0, 2.9, 2.0, FB, 'concreto', CREMA);
  pano('frente', 0.35, 2.95, 0, 2.45, 1.97, 'metal', NEGRO);
  pano('frente', 0.1, 3.0, 2.5, 2.9, 1.96, 'liso', BANDA);
  baranda('frente', 0.15, 2.95, 2.9, 2.1, {alto: 1.7, color: 0xc9c5b5, cada: 0.16});
  baranda('izq', 2.1, 9, 2.9, 0.15, {alto: 1.7, color: 0xc9c5b5, cada: 0.3});

  // ---------- Upper volume ----------
  caja(XI, XD, 5.5, TOPE, ZF, 3.4, 'concreto', CREMA);
  caja(2.6, 36.4, 5.5, TOPE, 3.2, FB, 'concreto', CREMA);
  cuad([XI, 5.5, ZF], [XD, 5.5, ZF], [XD, 5.5, 3.4], [XI, 5.5, 3.4], 'liso', CREMA2);
  cuad([2.6, 5.5, 3.2], [36.4, 5.5, 3.2], [36.4, 5.5, FB], [2.6, 5.5, FB], 'liso', CREMA2);
  for (const [b0, b1] of bandas) {
    caja(XI, XD, b0, b1, ZF - 0.04, ZF + 0.1, 'liso', BANDA);
    pano('der', 3.2, FB, b0, b1, 36.42, 'liso', BANDA);
    pano('izq', 3.2, FB, b0, b1, 2.58, 'liso', BANDA);
  }

  // Rounded corner balconies with brick back walls
  const esquina = (xw, s) => {
    const pts = [], ins = [], N = 7;
    for (let i = 0; i <= N; i++) {
      const a = Math.PI / 2 * i / N;
      pts.push([xw + s * R * Math.sin(a), ZF + R - R * Math.cos(a)]);
      ins.push([xw + s * (R - 0.14) * Math.sin(a), ZF + R - (R - 0.14) * Math.cos(a)]);
    }
    pts.push([xw + s * R, 3.2]);
    ins.push([xw + s * (R - 0.14), 3.2]);
    bandas.forEach(([b0, b1], k) => {
      const yp = b1 + (k === 2 ? 0.75 : 0.3);
      for (let i = 0; i < pts.length - 1; i++) {
        const p = pts[i], q = pts[i + 1], u = ins[i], v = ins[i + 1];
        cuad([p[0], b0, p[1]], [q[0], b0, q[1]], [q[0], b1, q[1]], [p[0], b1, p[1]], 'liso', BANDA);
        cuad([p[0], b1, p[1]], [q[0], b1, q[1]], [q[0], yp, q[1]], [p[0], yp, p[1]], 'concreto', CREMA);
        cuad([u[0], b1, u[1]], [v[0], b1, v[1]], [v[0], yp, v[1]], [u[0], yp, u[1]], 'concreto', CREMA2);
        cuad([p[0], yp, p[1]], [q[0], yp, q[1]], [v[0], yp, v[1]], [u[0], yp, u[1]], 'liso', CREMA);
        if (i < N) {
          cuad([p[0], b0, p[1]], [q[0], b0, q[1]], [q[0], b0, 3.2], [p[0], b0, 3.2], 'liso', CREMA2);
          cuad([p[0], b1, p[1]], [q[0], b1, q[1]], [q[0], b1, 3.2], [p[0], b1, 3.2], 'liso', GRIS);
        }
      }
      const alto = k === 2 ? TOPE : bandas[k + 1][0];
      const xa = Math.min(xw, xw + s * R), xb = Math.max(xw, xw + s * R);
      pano('frente', xa, xb, b1, alto, 3.17, 'ladrillo', LADR);
      ventana(s > 0 ? 'der' : 'izq', 1.0, 2.9, b1 + 0.05, b1 + 2.1, xw, {vidrio: VID, marco: MARCO, nx: 2});
    });
  };
  esquina(XD, 1);
  esquina(XI, -1);

  // ---------- Front windows ----------
  const T5 = [0.7, 1.75, 0.65, 1.75, 0.7], T4 = [0.6, 1.2, 1.2, 0.6];
  const ventanal = (a0, a1, y0, y1, p, tipo, tono) => {
    const tot = tipo.reduce((m, n) => m + n, 0);
    let x = a0;
    tipo.forEach((w, i) => {
      const x2 = x + (a1 - a0) * w / tot;
      const ancho = w > 1;
      ventana('frente', x, x2, y0, y1, p, {vidrio: ancho ? tono : VID, marco: MARCO, grosor: ancho ? 0.045 : 0.065, saliente: ancho ? 0.05 : 0.07});
      x = x2;
    });
    caja(a0 - 0.05, a1 + 0.05, y0 - 0.08, y0, p - 0.1, p + 0.05, 'liso', 0xd8d6cb);
  };
  const cols = [
    [5.2, 8.1, T4], [9.7, 13.6, T5], [14.4, 18.3, T5],
    [21.0, 24.9, T5], [26.0, 30.1, T5], [31.1, 34.1, T4]
  ];
  const pisos = [[6.75, 8.22], [9.5, 10.97], [12.2, 13.6]];
  const tonos = [
    [VID, VID, 0x4a545a, VID, MADERA, CLARO],
    [0x7f8a8e, VID, VID, VID, 0x6d787d, 0x55626e],
    [VID, VID, VID, 0x4a545a, 0x77828a, 0x919ca1]
  ];
  pisos.forEach(([y0, y1], j) => cols.forEach(([a0, a1, t], i) => ventanal(a0, a1, y0, y1, ZF, t, tonos[j][i])));

  // Diamond security grilles on the first floor
  const reja = (a0, a1, y0, y1, z, color) => {
    const h = y1 - y0, m = 0.62, dx = h * m, g = 0.022;
    const tramo = (xa, xb, dir) => {
      const l = Math.max(a0, Math.min(xa, xb)), r = Math.min(a1, Math.max(xa, xb));
      if (r - l < 0.05) return;
      const yDe = x => dir > 0 ? y0 + (x - xa) / m : y1 - (x - xa) / m;
      const yl = Math.min(y1, Math.max(y0, yDe(l))), yr = Math.min(y1, Math.max(y0, yDe(r)));
      cuad([l, yl, z], [l + g, yl, z], [r, yr, z], [r - g, yr, z], 'liso', color);
    };
    for (let x = a0 - dx + 0.12; x < a1; x += 0.27) { tramo(x, x + dx, 1); tramo(x, x + dx, -1); }
  };
  cols.forEach(([a0, a1, t], i) => {
    const b1 = i === 2 ? 17.3 : a1;
    ventanal(a0, b1, 3.72, 5.28, ZB, t, i > 2 ? 0x59625f : VID);
    reja(a0 + 0.05, b1 - 0.05, 3.78, 5.22, ZB - 0.045, i > 2 ? 0xd5d5cc : 0x55504c);
  });

  // ---------- Entrance: recessed porch and flared stairs ----------
  pano('frente', 18.15, 19.75, 2.9, 5.25, 3.36, 'liso', 0x2a201c);
  ventana('frente', 18.2, 18.7, 2.95, 5.15, 3.35, {vidrio: 0x2b3338, marco: 0x3a2a22});
  ventana('frente', 18.75, 19.7, 2.95, 5.15, 3.35, {vidrio: 0x2b3338, marco: 0x3a2a22});
  const NP = 13, hp = 2.9 / NP, dz = 3.5 / 12;
  const medio = z => z >= ZB ? 1.05 : 1.1 + (ZB - z) / 2.5 * 1.75;
  for (let i = 0; i < NP - 1; i++) {
    const z0 = -1.5 + i * dz, w = medio(z0 + dz / 2), y = (i + 1) * hp;
    caja(18.95 - w, 18.95 + w, 0, y - 0.06, z0 + 0.03, Math.min(2.05, z0 + dz + 0.03), 'concreto', 0x75665a);
    caja(18.95 - w - 0.03, 18.95 + w + 0.03, y - 0.06, y, z0, Math.min(2.05, z0 + dz + 0.03), 'concreto', 0x9c8c7e);
  }
  for (const s of [-1, 1]) {
    const q = [];
    for (let i = 0; i < 9; i += 2) {
      const z = -1.5 + (i + 0.5) * dz, x = 18.95 + s * (medio(z) - 0.1), y = (i + 1) * hp;
      caja(x - 0.025, x + 0.025, y - 0.03, y + 0.95, z - 0.025, z + 0.025, 'metal', NEGRO);
      q.push([x, y, z]);
    }
    for (let i = 0; i < q.length - 1; i++) for (const d of [0.4, 0.66, 0.92]) {
      const a = q[i], b = q[i + 1];
      cuad([a[0], a[1] + d, a[2]], [b[0], b[1] + d, b[2]], [b[0], b[1] + d + 0.05, b[2]], [a[0], a[1] + d + 0.05, a[2]], 'metal', NEGRO);
    }
  }
  pano('frente', 20.15, 20.95, 0, 2.2, ZB - 0.02, 'liso', NEGRO);
  aviso('frente', 20.15, 20.85, 4.85, 5.15, ZB - 0.03, '7A-20', {fondo: CREMA, tinta: 0x4a4038});

  // ---------- Garage doors ----------
  for (const [a0, a1] of [[9.8, 12.6], [26.7, 29.6]]) {
    pano('frente', a0, a1, 0, 2.48, ZB - 0.03, 'metal', NEGRO);
    for (let k = 1; k < 6; k++) {
      const x = a0 + (a1 - a0) * k / 6;
      pano('frente', x - 0.012, x + 0.012, 0.05, 2.42, ZB - 0.04, 'metal', 0x39353a);
    }
    caja(a0 - 0.14, a0, 0, 2.5, ZB - 0.15, ZB + 0.1, 'concreto', CREMA);
    caja(a1, a1 + 0.14, 0, 2.5, ZB - 0.15, ZB + 0.1, 'concreto', CREMA);
    const c = (a0 + a1) / 2;
    pano('frente', c - 0.22, c + 0.36, 1.3, 1.85, ZB - 0.05, 'liso', 0xe9e9e6);
    pano('frente', c - 0.12, c + 0.22, 1.89, 2.0, ZB - 0.05, 'liso', 0xd9b9a8);
    for (let k = 0; k < 3; k++) pano('frente', c - 0.15, c + 0.28, 1.4 + k * 0.15, 1.43 + k * 0.15, ZB - 0.06, 'liso', 0x777a80);
  }

  // ---------- Stone planters with hedges ----------
  const tonosP = [0xa89a7e, 0x8a7d68, 0xb3a68b, 0x7d7465, 0x9d8b6c];
  const piedras = (a0, a1, h, z) => {
    const n = Math.max(2, Math.round((a1 - a0) / 0.48));
    for (let j = 0; j < 3; j++) for (let i = 0; i < n; i++) {
      const w = (a1 - a0) / n, e = ((i * 7 + j * 5) % 4) * 0.025;
      const x0 = a0 + i * w + 0.02 + e, x1 = a0 + (i + 1) * w - 0.03;
      pano('frente', x0, x1, j * h / 3 + 0.02 + e * 0.5, (j + 1) * h / 3 - 0.02, z - 0.015, 'concreto', tonosP[(i * 3 + j * 2 + i * j) % 5]);
    }
  };
  for (const [a0, a1] of [[3.0, 8.2], [12.8, 16.6], [21.3, 26.4], [31.5, 36.0]]) {
    const zp = -0.1;
    caja(a0, a1, 0, 0.92, zp, ZB + 0.02, 'concreto', PIEDRA);
    piedras(a0, a1, 0.92, zp);
    caja(a0 + 0.15, a1 - 0.15, 0.9, 1.32, zp + 0.3, ZB - 0.1, 'liso', SETO);
    caja(a0 + 0.35, a1 - 0.4, 1.3, 1.4, zp + 0.4, ZB - 0.2, 'liso', 0x5c7538);
  }

  // Brick notice pillars beside each garage
  for (const [a0, a1] of [[8.2, 9.65], [29.75, 31.5]]) {
    const zk = -0.15, c = (a0 + a1) / 2;
    caja(a0, a1, 0, 0.95, zk - 0.05, ZB + 0.02, 'concreto', PIEDRA);
    piedras(a0, a1, 0.95, zk - 0.05);
    caja(a0 + 0.05, a1 - 0.05, 0.95, 2.32, zk, ZB + 0.02, 'ladrillo', LADR2);
    caja(a0 - 0.08, a1 + 0.08, 2.32, 2.46, zk - 0.12, ZB + 0.02, 'concreto', 0xd2ccba);
    pano('frente', c - 0.05, c + 0.42, 1.05, 2.2, zk - 0.02, 'liso', 0xe8e6df);
    pano('frente', c + 0.03, c + 0.34, 1.12, 2.13, zk - 0.03, 'liso', 0x8f3a34);
    for (let k = 0; k < 6; k++) pano('frente', c + 0.09, c + 0.28, 1.17 + k * 0.16, 1.27 + k * 0.16, zk - 0.04, 'liso', 0xeceae4);
    pano('frente', c - 0.5, c - 0.16, 1.25, 1.65, zk - 0.02, 'liso', 0x3a3432);
  }

  // ---------- Brick crown with flared soffit ----------
  const ZC = -0.4;
  caja(2.1, 36.8, TOPE, TECHO, ZC, FB, 'ladrillo', LADR);
  cuad([XI, 13.7, ZF], [XD, 13.7, ZF], [36.8, TOPE, ZC], [2.1, TOPE, ZC], 'liso', CREMA2);
  cuad([XD, 13.7, ZF], [36.8, TOPE, ZC], [36.8, TOPE, 3.2], [XD, 13.7, 3.2], 'liso', CREMA2);
  cuad([XI, 13.7, ZF], [2.1, TOPE, ZC], [2.1, TOPE, 3.2], [XI, 13.7, 3.2], 'liso', CREMA2);
  cuad([36.4, TOPE, 3.2], [36.8, TOPE, 3.2], [36.8, TOPE, 41.5], [36.4, TOPE, 41.5], 'liso', CREMA2);
  cuad([2.1, TOPE, 3.2], [2.6, TOPE, 3.2], [2.6, TOPE, 36], [2.1, TOPE, 36], 'liso', CREMA2);
  for (let x = 2.6; x < 36.6; x += 0.57) pano('frente', x, x + 0.025, TOPE + 0.02, TECHO - 0.08, ZC - 0.012, 'liso', 0x4c3230);
  pano('frente', 2.1, 36.8, 14.68, 14.71, ZC - 0.014, 'liso', 0x4c3230);
  caja(2.1, 36.8, TECHO, TECHO + 0.08, ZC - 0.03, ZC + 0.25, 'metal', 0x5a5557);
  techo(2.1, 36.8, ZC + 0.25, FB, TECHO + 0.02, 'concreto', GRIS);

  // ---------- Roof: terrace canopy, penthouse, chimney ----------
  const P0 = 19.8, P1 = 36.6, PZ = -0.2, PY = 16.6;
  caja(P0, P1, TECHO, PY, 5, 13, 'concreto', 0xd4d1c5);
  for (let k = 0; k < 5; k++) ventana('frente', 20.4 + k * 3.2, 23.1 + k * 3.2, TECHO + 0.1, PY - 0.12, 5, {vidrio: 0x7c8a90, marco: MARCO, nx: 3});
  caja(P0, P1, PY, PY + 0.1, PZ, 13.1, 'liso', 0xdadfdf);
  cuad([P0, PY, PZ], [P1, PY, PZ], [P1, PY, 5], [P0, PY, 5], 'liso', 0xd5dbda);
  caja(P0, P1, PY - 0.06, PY + 0.12, PZ - 0.05, PZ + 0.04, 'metal', 0x6c706e);
  caja(P0, P1, TECHO + 0.05, TECHO + 0.2, PZ - 0.04, PZ + 0.04, 'metal', 0x7a7e7c);
  for (let k = 0; k <= 12; k++) {
    const x = P0 + 0.03 + (P1 - P0 - 0.06) * k / 12;
    caja(x - 0.03, x + 0.03, TECHO, PY, PZ - 0.03, PZ + 0.03, 'metal', 0x6c706e);
    cuad([x, PY - 0.1, PZ], [x, PY, PZ], [x, PY, 5], [x, PY - 0.1, 5], 'metal', 0x7f8482);
  }
  for (let k = 0; k < 48; k++) {
    const x = P0 + 0.2 + k * 0.345;
    cuad([x, PY - 0.01, PZ], [x + 0.1, PY - 0.01, PZ], [x + 0.1, PY - 0.01, 5], [x, PY - 0.01, 5], 'liso', 0xb4bcbc);
  }
  for (const x of [P0 + 0.03, P1 - 0.03]) {
    cuad([x, TECHO + 0.05, PZ], [x, TECHO + 0.13, PZ], [x, PY, 1.8], [x, PY - 0.08, 1.8], 'metal', 0x6c706e);
    caja(x - 0.03, x + 0.03, TECHO, PY, 2.4, 2.46, 'metal', 0x6c706e);
  }
  caja(6.5, 17.6, TECHO, 17.0, 5, 13, 'concreto', 0xd4d1c5);
  caja(6.1, 17.8, 17.0, 17.2, 4.3, 13.2, 'liso', 0xe4e4e0);
  cuad([6.1, 17, 4.3], [17.8, 17, 4.3], [17.8, 17, 5], [6.1, 17, 5], 'liso', 0xd0d0cb);
  for (let k = 0; k < 3; k++) ventana('frente', 7 + k * 3.5, 10 + k * 3.5, TECHO + 0.1, 16.85, 5, {vidrio: VID, marco: MARCO, nx: 3});
  caja(17.9, 18.8, TECHO, 17.85, 3.6, 4.5, 'ladrillo', LADR2);
  caja(17.82, 18.88, 17.85, 18.0, 3.52, 4.58, 'concreto', 0x8a7d72);

  // ---------- Inferred rear: podium, two wings and courtyard ----------
  caja(8.9, 35.2, 0, 2.9, FB, 44.9, 'concreto', CREMA2);
  techo(8.9, 35.2, FB, 44.9, 2.92, 'concreto', 0x8d7468);
  baranda('fondo', 9, 35.1, 2.9, 44.8, {alto: 1.0, color: 0x3a3a3a, cada: 0.4});
  const ala = (x0, x1, z1, bx0, bx1, fx0, fx1, zf) => {
    caja(bx0, bx1, 0, 5.5, FB, z1, 'concreto', CREMA);
    caja(x0, x1, 5.5, TOPE, FB, z1, 'concreto', CREMA);
    cuad([x0, 5.5, FB], [x1, 5.5, FB], [x1, 5.5, z1], [x0, 5.5, z1], 'liso', CREMA2);
    for (const [b0, b1] of bandas) {
      pano('der', FB, z1, b0, b1, x1 + 0.02, 'liso', BANDA);
      pano('izq', FB, z1, b0, b1, x0 - 0.02, 'liso', BANDA);
      pano('fondo', x0, x1, b0, b1, z1 + 0.02, 'liso', BANDA);
    }
    caja(fx0, fx1, TOPE, TECHO, FB, zf, 'ladrillo', LADR);
    cuad([fx0, TOPE, FB], [fx1, TOPE, FB], [fx1, TOPE, zf], [fx0, TOPE, zf], 'liso', CREMA2);
    techo(fx0, fx1, FB, zf, TECHO + 0.02, 'concreto', GRIS);
  };
  ala(21, 36.4, 41.5, 21, 36.0, 20.7, 36.8, 41.8);
  ala(2.6, 14, 36, 3.0, 14, 2.1, 14.3, 36.4);

  const todos = [[3.72, 5.28], ...pisos];
  const op = {vidrio: VID, marco: MARCO, nx: 3};
  todos.forEach(([y0, y1], j) => {
    for (let k = 0; k < 8; k++) {
      const z = 5 + k * 4.5;
      ventana('der', z, z + 2.6, y0, y1, j ? 36.4 : 36.0, op);
      if (k < 7) ventana('izq', z, z + 2.4, y0, y1, j ? 2.6 : 3.0, op);
    }
    for (let k = 0; k < 4; k++) {
      ventana('der', 19 + k * 4.3, 21.6 + k * 4.3, y0, y1, 14, op);
      ventana('izq', 19 + k * 5.4, 21.8 + k * 5.4, y0, y1, 21, op);
    }
    for (let k = 0; k < 3; k++) ventana('fondo', 22.3 + k * 4.7, 25.7 + k * 4.7, y0, y1, 41.5, op);
    for (let k = 0; k < 2; k++) ventana('fondo', 4 + k * 5, 7.4 + k * 5, y0, y1, 36, op);
    ventana('fondo', 15.4, 19.6, y0, y1, FB, {vidrio: VID, marco: MARCO, nx: 4});
  });
  for (const [b0, b1] of bandas) pano('fondo', 14, 21, b0, b1, FB + 0.02, 'liso', BANDA);
}
