export const medidas = { ancho: 110.7, fondo: 82.4, alto: 18.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // ---------- helpers for oblique walls ----------
  const cara = (ax, az, bx, bz) => {
    const L = Math.hypot(bx - ax, bz - az);
    const dx = (bx - ax) / L, dz = (bz - az) / L;
    return { L, P: (t, y, o) => [ax + dx * t + dz * o, y, az + dz * t - dx * o] };
  };
  const plano = (f, t0, t1, y0, y1, o, mat, col) =>
    cuad(f.P(t0, y0, o), f.P(t1, y0, o), f.P(t1, y1, o), f.P(t0, y1, o), mat, col);
  const prisma = (f, t0, t1, y0, y1, o0, o1, mat, col, lado) => {
    const c2 = lado === undefined ? col : lado;
    plano(f, t0, t1, y0, y1, o1, mat, col);
    cuad(f.P(t0, y1, o0), f.P(t1, y1, o0), f.P(t1, y1, o1), f.P(t0, y1, o1), mat, c2);
    cuad(f.P(t0, y0, o0), f.P(t1, y0, o0), f.P(t1, y0, o1), f.P(t0, y0, o1), mat, c2);
    cuad(f.P(t0, y0, o0), f.P(t0, y0, o1), f.P(t0, y1, o1), f.P(t0, y1, o0), mat, c2);
    cuad(f.P(t1, y0, o0), f.P(t1, y0, o1), f.P(t1, y1, o1), f.P(t1, y1, o0), mat, c2);
  };

  const frente = cara(1.25, 1.95, 14.65, 0.15);
  const izq = cara(0.3, 64.0, 1.25, 1.95);
  const der = cara(14.65, 0.15, 13.85, 50.0);

  const PB = 2.9, TOP = 15.6, AZ = 15.2;
  const MONT = 0x2f3538, NEGRO = 0x202326;

  // ---------- office block: solid cores ----------
  caja(2.95, 13.8, 0, PB, 2.4, 63.9, 'concreto', 0x55565a);
  caja(1.4, 13.8, PB, AZ, 2.15, 63.9, 'concreto', 0x60666a);

  // ---------- curtain wall ----------
  const ys = [2.9, 3.9, 4.9, 5.3, 7.15, 7.55, 8.45, 8.85, 10.7, 11.1, 12.0, 12.4, 14.3, TOP];
  const tonos = [0x737d82, 0x7c868b, 0x747e83, 0x89949a, 0x788287, 0x848f94, 0x7a8489,
                 0x8f9a9f, 0x7f898e, 0x8b969b, 0x828c91, 0x98a3a7, 0xb2b9b9];
  const muro = (f, t0, t1, n) => {
    for (let j = 0; j < 13; j++) plano(f, t0, t1, ys[j], ys[j + 1], 0, 'vidrio', tonos[j]);
    for (let j = 1; j < 13; j++) plano(f, t0, t1, ys[j] - 0.025, ys[j] + 0.025, 0.03, 'metal', MONT);
    for (let i = 0; i <= n; i++) {
      const c = t0 + (t1 - t0) * i / n;
      const a = Math.max(t0, c - 0.025), b = Math.min(t1, c + 0.025);
      plano(f, a, b, PB, TOP, 0.035, 'metal', MONT);
    }
  };
  muro(frente, 0, frente.L, 14);
  muro(izq, 0, izq.L, 52);
  muro(der, 0, 1.3, 1);

  // dark lintel and parapet capping
  for (const f of [frente, izq]) {
    prisma(f, 0, f.L, PB - 0.1, PB + 0.08, -0.2, 0.06, 'metal', NEGRO);
    prisma(f, 0, f.L, TOP - 0.06, TOP + 0.06, -0.2, 0.06, 'metal', 0x4b5968);
  }
  prisma(der, 0, 1.3, TOP - 0.06, TOP + 0.06, -0.2, 0.05, 'metal', 0x4b5968);

  // overhang soffit
  cuad([1.25, PB, 1.95], [14.65, PB, 0.15], [13.85, PB, 64], [0.3, PB, 64], 'liso', 0x35383b);

  // hopper windows left open
  const abierta = (f, t, y0, y1, w) => {
    cuad(f.P(t, y1, 0.03), f.P(t + w, y1, 0.03), f.P(t + w, y0, 0.5), f.P(t, y0, 0.5), 'vidrio', 0x454d52);
    cuad(f.P(t, y1, 0.03), f.P(t, y0, 0.03), f.P(t, y0, 0.5), f.P(t, y1, 0.03), 'metal', NEGRO);
    cuad(f.P(t + w, y1, 0.03), f.P(t + w, y0, 0.03), f.P(t + w, y0, 0.5), f.P(t + w, y1, 0.03), 'metal', NEGRO);
    plano(f, t, t + w, y0, y1, 0.02, 'liso', 0x191c1e);
  };
  abierta(frente, frente.L * 10 / 14, 11.12, 11.98, frente.L / 14);
  abierta(izq, izq.L * 42 / 52, 11.12, 11.98, izq.L / 52);

  // ---------- ground floor ----------
  // front: dark recessed glazing
  plano(frente, 1.65, frente.L - 0.05, 0.25, PB, -0.35, 'vidrio', 0x3b454a);
  prisma(frente, 1.65, frente.L - 0.05, 0, 0.25, -0.5, -0.28, 'concreto', 0x7d7e7b);
  for (let i = 0; i <= 11; i++) {
    const t = 1.65 + (frente.L - 1.76) * i / 11;
    plano(frente, t, t + 0.06, 0.25, PB, -0.31, 'metal', NEGRO);
  }
  plano(frente, 1.65, frente.L - 0.05, 2.15, 2.21, -0.31, 'metal', NEGRO);

  // left side: glazing near the corner, entrance, then pale block wall
  pano('izq', 2.1, 11.2, 0.2, PB, 2.9, 'vidrio', 0x3b454a);
  caja(2.84, 2.96, 0, 0.2, 2.1, 11.2, 'concreto', 0x7d7e7b);
  for (let i = 0; i <= 7; i++) {
    const z = 2.1 + 9.0 * i / 7;
    caja(2.84, 2.96, 0.2, PB, z, z + 0.08, 'metal', NEGRO);
  }
  caja(2.84, 2.96, 2.15, 2.22, 2.1, 11.2, 'metal', NEGRO);
  pano('izq', 11.2, 13.6, 0, PB, 2.92, 'liso', 0x25292b);
  ventana('izq', 11.35, 13.45, 0.03, 2.3, 2.91, { vidrio: 0x68757a, marco: 0xc9cbc8, nx: 2, ny: 2, grosor: 0.09 });
  caja(2.82, 2.96, 0, PB, 13.6, 63.95, 'ladrillo', 0xb3aea0);
  caja(2.78, 2.96, 0, 0.25, 13.6, 63.95, 'concreto', 0x85837c);
  for (let i = 0; i < 5; i++) {
    const z = 18 + i * 9;
    pano('izq', z, z + 0.5, 1.5, 2.1, 2.79, 'liso', 0x33507a);
    caja(2.79, 2.84, 1.5, 2.1, z, z + 0.5, 'liso', 0x33507a);
  }

  // ---------- right side: glass return, concrete strip, blackened party wall ----------
  plano(der, 0, 1.3, 0, PB, 0, 'vidrio', 0x3b454a);
  plano(der, 1.3, der.L, 0, 15.35, 0, 'concreto', 0x302f30);
  prisma(der, 1.3, 2.1, 0, 15.45, -0.2, 0.07, 'concreto', 0x8b8880);
  for (const y of [5.5, 9.0, 12.5]) plano(der, 2.1, der.L, y, y + 0.12, 0.02, 'concreto', 0x444142);
  prisma(der, 2.1, der.L, 15.3, 15.45, -0.25, 0.06, 'concreto', 0x4b4745);
  pano('der', 50, 64, 0, 15.45, 13.85, 'concreto', 0x3a393a);

  // ---------- rear of the office block ----------
  pano('fondo', 0.3, 13.85, PB, TOP, 64.0, 'concreto', 0x8b8a85);
  pano('fondo', 2.9, 13.85, 0, PB, 63.96, 'concreto', 0x7d7c78);
  for (let j = 0; j < 4; j++) {
    for (let i = 0; i < 4; i++) {
      const a = 1.4 + i * 3.1, y = [3.9, 7.0, 10.1, 13.0][j];
      ventana('fondo', a, a + 2.1, y, y + 1.4, 64.0, { vidrio: 0x66747b, marco: MONT, nx: 2 });
    }
  }

  // ---------- office roof ----------
  cuad([1.25, AZ, 1.95], [14.65, AZ, 0.15], [13.85, AZ, 50], [0.514, AZ, 50], 'concreto', 0x7b7b78);
  cuad([0.514, AZ, 50], [13.85, AZ, 50], [13.85, AZ, 64], [0.3, AZ, 64], 'concreto', 0x7b7b78);

  // stair / tank tower with pierced-block walls
  caja(9.2, 13.2, AZ, 17.95, 22, 27, 'ladrillo', 0xb6a581);
  caja(8.8, 13.6, 17.95, 18.2, 21.6, 27.4, 'metal', 0x7f8b92);
  rejilla(22.3, 26.7, 15.7, 17.8, 9, 4, (a0, a1, y0, y1) => {
    pano('der', a0 + 0.1, a1 - 0.1, y0 + 0.1, y1 - 0.1, 13.22, 'liso', 0x6d6049);
    pano('izq', a0 + 0.1, a1 - 0.1, y0 + 0.1, y1 - 0.1, 9.18, 'liso', 0x6d6049);
  });
  rejilla(9.4, 13.0, 15.7, 17.8, 7, 4, (a0, a1, y0, y1) => {
    pano('frente', a0 + 0.1, a1 - 0.1, y0 + 0.1, y1 - 0.1, 21.98, 'liso', 0x6d6049);
  });
  caja(4, 6.4, AZ, 16.3, 34, 36.4, 'metal', 0x9a9d9c);
  caja(4, 6.4, AZ, 16.3, 40, 42.4, 'metal', 0x9a9d9c);

  // ---------- raised lettering ----------
  const G = {
    S: [15, 16, 16, 14, 1, 1, 30], C: [14, 17, 16, 16, 16, 17, 14],
    A: [14, 17, 17, 31, 17, 17, 17], N: [17, 25, 25, 21, 19, 19, 17],
    I: [4, 4, 4, 4, 4, 4, 4], a: [0, 0, 14, 1, 15, 17, 15],
    c: [0, 0, 14, 16, 16, 17, 14], n: [0, 0, 22, 25, 17, 17, 17],
    i: [4, 0, 4, 4, 4, 4, 4], o: [0, 0, 14, 17, 17, 17, 14],
    l: [4, 4, 4, 4, 4, 4, 4], m: [0, 0, 26, 21, 21, 17, 17],
    b: [16, 16, 22, 25, 17, 17, 30]
  };
  const texto = (f, str, t, yTop, w, h, col, lado) => {
    for (const ch of str) {
      if (ch === ' ') { t += 3 * w; continue; }
      const fino = ch === 'I' || ch === 'i' || ch === 'l';
      const base = fino ? t - w : t;
      for (let r = 0; r < 7; r++) {
        let c = 0;
        while (c < 5) {
          if ((G[ch][r] >> (4 - c)) & 1) {
            let e = c;
            while (e < 5 && ((G[ch][r] >> (4 - e)) & 1)) e++;
            prisma(f, base + c * w, base + e * w, yTop - (r + 1) * h, yTop - r * h, 0, 0.24, 'liso', col, lado);
            c = e;
          } else c++;
        }
      }
      t += (fino ? 3 : 6) * w;
    }
  };
  texto(frente, 'SCANIA', 8.55, 15.4, 0.127, 0.136, 0xe9ebea, 0x4c5358);
  texto(izq, 'Scania Colombia', izq.L - 8.6, 15.45, 0.097, 0.165, 0xd3d7d8, 0x4c5358);

  // griffin shield
  const esc = [[0.36, 15.36, 15.5], [0.56, 15.16, 15.36], [0.58, 14.86, 15.16],
               [0.5, 14.66, 14.86], [0.36, 14.46, 14.66], [0.18, 14.32, 14.46]];
  for (const [r, y0, y1] of esc) {
    prisma(frente, 7.75 - r, 7.75 + r, y0, y1, 0, 0.2, 'liso', 0xc3c8cc, 0x3a4048);
    plano(frente, 7.75 - r + 0.07, 7.75 + r - 0.07, y0, y1, 0.215, 'liso', 0x25365f);
  }
  plano(frente, 7.45, 7.8, 15.08, 15.25, 0.23, 'liso', 0xc8473c);
  plano(frente, 7.55, 8.05, 14.85, 15.08, 0.23, 'liso', 0xc8473c);
  plano(frente, 7.6, 7.9, 14.62, 14.85, 0.23, 'liso', 0xc8473c);

  // steel hangers over the parapet
  const gancho = (f, t) => {
    prisma(f, t, t + 0.05, 15.4, 16.1, 0.16, 0.22, 'metal', 0x3a3f43);
    prisma(f, t, t + 0.05, 16.04, 16.1, -0.4, 0.22, 'metal', 0x3a3f43);
    prisma(f, t, t + 0.05, 15.15, 16.1, -0.4, -0.34, 'metal', 0x3a3f43);
  };
  for (let i = 0; i < 7; i++) gancho(frente, 7.5 + i * 0.86);
  for (let i = 0; i < 10; i++) gancho(izq, izq.L - 8.6 + i * 0.83);

  // ---------- rear warehouse wing ----------
  const X0 = 18.1, X1 = 110.4, Z0 = 52.4, Z1 = 81.2, HN = 8.5;
  const BLOQ = 0x99998f, BLANCO = 0xd5d6d0;
  caja(X0, X1, 0, HN, Z0, Z1, 'ladrillo', BLOQ);
  caja(13.8, 18.15, 0, 8.3, 52.4, 63.95, 'ladrillo', BLOQ);
  techo(13.8, 18.15, 52.4, 63.95, 8.32, 'concreto', 0x7b7b78);

  // exposed white frame, 5 m bays
  const nb = 18, paso = (X1 - X0 - 0.3) / nb;
  for (let i = 0; i <= nb; i++) {
    const x = X0 + i * paso;
    caja(x, x + 0.3, 0, HN, Z0 - 0.18, Z0 + 0.05, 'concreto', BLANCO);
    caja(x, x + 0.3, 0, HN, Z1 - 0.05, Z1 + 0.18, 'concreto', BLANCO);
  }
  for (const y of [2.5, 5.5, 7.75]) {
    caja(X0, X1, y, y + 0.18, Z0 - 0.13, Z0 + 0.05, 'concreto', BLANCO);
    caja(X0, X1, y, y + 0.18, Z1 - 0.05, Z1 + 0.13, 'concreto', BLANCO);
  }
  caja(X0, X1, 8.3, HN, Z0 - 0.2, Z0 + 0.05, 'concreto', BLANCO);
  caja(X0, X1, 8.3, HN, Z1 - 0.05, Z1 + 0.18, 'concreto', BLANCO);
  // plain solid base wall and louvre-like courses above it
  pano('frente', X0, X1, 0, 2.5, Z0 - 0.03, 'ladrillo', 0xa9a89e);
  for (let k = 0; k < 6; k++) {
    pano('frente', X0, X1, 2.95 + k * 0.42, 3.03 + k * 0.42, Z0 - 0.02, 'liso', 0x74756e);
    if (k < 5) pano('frente', X0, X1, 5.95 + k * 0.36, 6.03 + k * 0.36, Z0 - 0.02, 'liso', 0x74756e);
  }
  // pierced frieze under the eaves
  for (let i = 0; i < 180; i++) {
    const x = X0 + 0.1 + i * (X1 - X0 - 0.2) / 180;
    pano('frente', x + 0.1, x + 0.4, 7.98, 8.25, Z0 - 0.02, 'liso', 0x5f615c);
  }
  // end walls
  for (let i = 0; i <= 5; i++) {
    const z = Z0 + i * (Z1 - Z0 - 0.3) / 5;
    caja(X1 - 0.05, X1 + 0.18, 0, HN, z, z + 0.3, 'concreto', BLANCO);
  }
  caja(X1 - 0.05, X1 + 0.13, 5.5, 5.68, Z0, Z1, 'concreto', BLANCO);

  // vaulted corrugated roof with alternating translucent strips
  const seg = 8, ALT = 2.5, za = Z0 - 0.2, zb = Z1 + 0.18;
  const zv = k => za + (zb - za) * k / seg;
  const yv = k => HN + ALT * (1 - Math.pow(2 * k / seg - 1, 2));
  const tiras = 46, an = (X1 - X0) / tiras;
  for (let i = 0; i < tiras; i++) {
    const col = i % 3 === 1 ? 0xb9b9ae : (i % 2 ? 0x85827a : 0x918d83);
    for (let k = 0; k < seg; k++) {
      const x0 = X0 + i * an, x1 = x0 + an;
      if (k < seg / 2) inclinado(x0, x1, yv(k), zv(k), yv(k + 1), zv(k + 1), 'metal', col);
      else cuad([x0, yv(k), zv(k)], [x1, yv(k), zv(k)], [x1, yv(k + 1), zv(k + 1)], [x0, yv(k + 1), zv(k + 1)], 'metal', col);
    }
  }
  for (const x of [X0, X1]) {
    for (let k = 0; k < seg; k++) {
      cuad([x, HN - 0.05, zv(k)], [x, HN - 0.05, zv(k + 1)], [x, yv(k + 1), zv(k + 1)], [x, yv(k), zv(k)], 'ladrillo', BLOQ);
    }
  }
}
