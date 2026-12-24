export const medidas = { ancho: 30.3, fondo: 10.4, alto: 43.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xd9d6cb, LAD = 0x8f5a45, VERDE = 0x8fb39c, VERDE2 = 0x769a84;
  const ACERO = 0x92979a, OSCURO = 0x3c4043, VID = 0x5f727b, MARCO = 0xe6e6e0;

  // ---------- low pavilion ----------
  const X0 = 0.25, X1 = 27.9, Z0 = 0.8, Z1 = 10.1, H = 3.6;
  caja(X0, X1, 0, H, Z0, Z1, 'liso', CREMA);
  caja(X0 - 0.05, X1 + 0.05, 0, 0.4, Z0 - 0.06, Z1 + 0.06, 'ladrillo', LAD);
  // set-back right end, following the chamfered lot
  caja(X1, 30.1, 0, 3.1, 3.1, Z1, 'ladrillo', LAD);
  caja(X1, 30.2, 3.1, 3.28, 2.95, 10.2, 'metal', VERDE2);
  ventana('frente', 28.3, 29.7, 0.9, 2.6, 3.1, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('der', 4.5, 6.3, 1.0, 2.5, 30.1, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('der', 7.4, 9.2, 1.0, 2.5, 30.1, {vidrio: VID, marco: MARCO, nx: 2});

  // main facade: brick piers and continuous glazing
  const n = 10, paso = (X1 - X0) / n;
  for (let i = 0; i <= n; i++) {
    const c = Math.min(X1 - 0.1, Math.max(X0 + 0.1, X0 + i * paso));
    caja(c - 0.1, c + 0.1, 0, H, Z0 - 0.14, Z0, 'ladrillo', LAD);
  }
  for (let i = 0; i < n; i++) {
    const a = X0 + i * paso + 0.12, b = X0 + (i + 1) * paso - 0.12;
    if (i === 6) {
      ventana('frente', a, b, 0.05, 3.25, Z0 - 0.07, {vidrio: VID, marco: 0x59615f, nx: 2});
      caja(a, b, 0, 0.1, Z0 - 0.5, Z0, 'concreto', 0xa09c92);
    } else {
      ventana('frente', a, b, 0.45, 3.25, Z0, {vidrio: VID, marco: MARCO, nx: 3, ny: 2});
    }
  }
  // back
  for (let i = 0; i < n; i++) {
    const a = X0 + i * paso + 0.5, b = X0 + (i + 1) * paso - 0.5;
    ventana('fondo', a, b, 1.2, 2.8, Z1, {vidrio: VID, marco: MARCO, nx: 2});
  }
  // left side
  ventana('izq', 2.0, 4.2, 1.1, 2.8, X0, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('izq', 6.6, 8.8, 1.1, 2.8, X0, {vidrio: VID, marco: MARCO, nx: 2});

  // green corrugated gable roof
  const ZM = (Z0 + Z1) / 2, RA = 5.1, E0 = 0.25, E1 = 10.35, RX0 = 0.05, RX1 = 28.05;
  inclinado(RX0, RX1, H, E0, RA, ZM, 'metal', VERDE);
  inclinado(RX0, RX1, H, E1, RA, ZM, 'metal', VERDE);
  caja(RX0, RX1, H - 0.14, H, E0, E1, 'liso', 0xc9cdc4);
  caja(RX0, RX1, RA - 0.06, RA + 0.06, ZM - 0.15, ZM + 0.15, 'metal', VERDE2);
  for (const x of [X0, X1]) {
    cuad([x, H, E0], [x, H, ZM], [x, H, E1], [x, RA, ZM], 'liso', CREMA);
  }
  for (let i = 0; i <= 56; i++) {
    const x = RX0 + i * (RX1 - RX0 - 0.07) / 56;
    inclinado(x, x + 0.07, H + 0.03, E0, RA + 0.03, ZM, 'metal', VERDE2);
    inclinado(x, x + 0.07, H + 0.03, E1, RA + 0.03, ZM, 'metal', VERDE2);
  }

  // ---------- lattice tower ----------
  const CX = 7.3, CZ = 5.3, HT = 42;
  const semi = y => (5.6 - 3.9 * y / HT) / 2;
  const viga = (A, B, t, color) => {
    const d = [B[0] - A[0], B[1] - A[1], B[2] - A[2]];
    const L = Math.hypot(d[0], d[1], d[2]);
    const w = [d[0] / L, d[1] / L, d[2] / L];
    const r = Math.abs(w[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0];
    let u = [w[1] * r[2] - w[2] * r[1], w[2] * r[0] - w[0] * r[2], w[0] * r[1] - w[1] * r[0]];
    const m = Math.hypot(u[0], u[1], u[2]);
    u = [u[0] / m, u[1] / m, u[2] / m];
    const v = [w[1] * u[2] - w[2] * u[1], w[2] * u[0] - w[0] * u[2], w[0] * u[1] - w[1] * u[0]];
    const h = t / 2;
    const s = [[-h, -h], [h, -h], [h, h], [-h, h]];
    const p = (P, k) => [0, 1, 2].map(i => P[i] + u[i] * s[k][0] + v[i] * s[k][1]);
    for (let k = 0; k < 4; k++) {
      const q = (k + 1) % 4;
      cuad(p(A, k), p(A, q), p(B, q), p(B, k), 'metal', color);
    }
  };
  const S = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
  const nodo = (k, y) => [CX + S[k][0] * semi(y), y, CZ + S[k][1] * semi(y)];
  const medio = (A, B) => [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2, (A[2] + B[2]) / 2];

  for (let k = 0; k < 4; k++) {
    const b = nodo(k, 0);
    caja(b[0] - 0.35, b[0] + 0.35, 0, 0.3, b[2] - 0.35, b[2] + 0.35, 'concreto', 0x9a968d);
    viga(nodo(k, 0), nodo(k, 21), 0.19, ACERO);
    viga(nodo(k, 21), nodo(k, HT), 0.14, ACERO);
  }
  const niveles = [0];
  let yy = 0;
  while (yy < HT - 1.7) {
    yy += 0.62 * 2 * semi(yy);
    niveles.push(yy);
  }
  niveles[niveles.length - 1] = HT;
  for (let i = 0; i < niveles.length - 1; i++) {
    const y0 = niveles[i], y1 = niveles[i + 1];
    for (let k = 0; k < 4; k++) {
      const q = (k + 1) % 4;
      const A = nodo(k, y0), B = nodo(q, y0), C = nodo(q, y1), D = nodo(k, y1);
      viga(D, C, 0.08, ACERO);
      if (y0 < 25) {
        const M = medio(D, C);
        viga(A, M, 0.09, ACERO);
        viga(B, M, 0.09, ACERO);
        if (y0 < 13) viga(medio(A, M), medio(B, M), 0.06, ACERO);
      } else if (i % 2) {
        viga(A, C, 0.07, ACERO);
      } else {
        viga(B, D, 0.07, ACERO);
      }
    }
  }
  // climbing ladder on the back face
  const esc = (dx, y) => [CX + dx, y, CZ + semi(y)];
  viga(esc(-0.2, 0), esc(-0.2, HT), 0.06, ACERO);
  viga(esc(0.2, 0), esc(0.2, HT), 0.06, ACERO);
  for (let y = 5.5; y < HT; y += 0.9) {
    const z = CZ + semi(y);
    pano('frente', CX - 0.2, CX + 0.2, y, y + 0.05, z, 'metal', ACERO);
  }

  // intermediate platform with equipment
  const yp = 18.5, sp = semi(yp);
  caja(CX - sp, CX + sp, yp, yp + 0.08, CZ - sp, CZ - sp + 0.8, 'metal', 0x6d7274);
  caja(CX - 0.3, CX + 0.7, yp + 0.08, yp + 0.55, CZ - sp + 0.1, CZ - sp + 0.7, 'metal', OSCURO);

  // small side antennas
  const antena = (lado, y, h) => {
    const x = CX + lado * semi(y), z = CZ - semi(y), e = x + lado * 0.5;
    caja(Math.min(x, e), Math.max(x, e), y, y + 0.07, z - 0.04, z + 0.04, 'metal', ACERO);
    caja(e - 0.05, e + 0.05, y - h / 2, y + h / 2, z - 0.05, z + 0.05, 'metal', 0xb5b9ba);
  };
  antena(-1, 20.6, 1.5);
  antena(1, 23.4, 1.2);
  antena(1, 38.6, 0.9);

  // microwave dish near the top, facing left
  const yd = 40.6, xl = CX - semi(yd), zd = CZ - semi(yd), xd = xl - 0.75, R = 1.05;
  caja(xd, xl + 0.05, yd - 0.07, yd + 0.07, zd - 0.07, zd + 0.07, 'metal', OSCURO);
  viga([xd + 0.1, yd - 0.5, zd], [xl, yd - 0.9, zd], 0.07, OSCURO);
  const N = 16;
  const aro = (i, r, x) => {
    const a = i * 2 * Math.PI / N;
    return [x, yd + r * Math.sin(a), zd + r * Math.cos(a)];
  };
  for (let i = 0; i < N; i++) {
    cuad(aro(i, 0.12, xd + 0.12), aro(i + 1, 0.12, xd + 0.12), aro(i + 1, R, xd - 0.1), aro(i, R, xd - 0.1), 'metal', OSCURO);
    cuad(aro(i, R, xd - 0.1), aro(i + 1, R, xd - 0.1), aro(i + 1, R, xd - 0.3), aro(i, R, xd - 0.3), 'metal', 0x54595c);
    cuad(aro(i, 0.01, xd - 0.3), aro(i + 1, 0.01, xd - 0.3), aro(i + 1, R, xd - 0.3), aro(i, R, xd - 0.3), 'liso', 0x4a4f52);
  }

  // top frame, lightning rod and beacon
  const st = semi(HT);
  caja(CX - st, CX + st, HT - 0.06, HT + 0.04, CZ - 0.06, CZ + 0.06, 'metal', ACERO);
  caja(CX - 0.035, CX + 0.035, HT, 43.8, CZ - 0.035, CZ + 0.035, 'metal', OSCURO);
  caja(CX - st - 0.06, CX - st + 0.06, HT - 0.1, HT + 0.7, CZ - st - 0.06, CZ - st + 0.06, 'metal', OSCURO);
}
