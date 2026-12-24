export const medidas = { ancho: 5.3, fondo: 28.6, alto: 4.35 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MORTERO = 0xa3946f, CREMA = 0xcdb585, MADERA = 0x4a3426, NEGRO = 0x242322;
  const PIEDRA = [0xcdbb90, 0xc2ae80, 0xd6c8a0, 0xb8a274, 0xc9b98f, 0xbcab86, 0xd0b981];
  const TEJA = [0xa8694a, 0x94583f, 0xb67a57, 0x9d6650, 0x87523e];
  const hash = (i, j) => (i * 37 + j * 61 + ((i * i * 7 + j * j * 13 + i * j * 5) % 29)) % 101;

  // irregular ashlar courses on a wall face
  function piedra(cara, a0, a1, y0, y1, p, dir, w, h) {
    const filas = Math.max(1, Math.round((y1 - y0) / h));
    const dh = (y1 - y0) / filas;
    for (let j = 0; j < filas; j++) {
      let a = a0, i = 0;
      while (a < a1 - 0.05) {
        const k = hash(i + 3, j + 2);
        let b = a + w * (0.72 + (k % 10) * 0.06);
        if (i === 0 && j % 2) b = a + w * 0.5;
        if (b > a1 - 0.14) b = a1;
        let c = PIEDRA[k % PIEDRA.length];
        if (k === 17 || k === 58) c = 0xb98548;
        if (j === 0 && k % 3 === 0) c = 0xa08c66;
        pano(cara, a + 0.015, b - 0.015, y0 + j * dh + 0.014, y0 + (j + 1) * dh - 0.014, p + dir * 0.015, 'concreto', c);
        a = b; i++;
      }
    }
  }

  // clay tile coping, running along z
  function albardillaZ(xc, z0, z1, y) {
    const m = 0.32, h = 0.28;
    caja(xc - 0.24, xc + 0.24, y - 0.05, y + 0.06, z0 + 0.03, z1 - 0.03, 'concreto', 0xb09a78);
    const n = Math.max(2, Math.round((z1 - z0) / 0.25)), d = (z1 - z0) / n;
    for (let i = 0; i < n; i++) {
      const a = z0 + i * d, b = a + d, u = i % 2 ? 0.045 : 0;
      for (const s of [-1, 1]) {
        cuad([xc + s * m, y + u, a], [xc + s * m, y + u, b], [xc, y + h + u, b], [xc, y + h + u, a], 'liso', TEJA[hash(i, s + 2) % 5]);
      }
    }
    for (const z of [z0, z1]) {
      cuad([xc, y, z], [xc + m, y, z], [xc, y + h, z], [xc - m, y, z], 'liso', TEJA[1]);
    }
  }

  // clay tile coping, running along x
  function albardillaX(x0, x1, zc, y) {
    const m = 0.32, h = 0.28;
    caja(x0 + 0.03, x1 - 0.03, y - 0.05, y + 0.06, zc - 0.24, zc + 0.24, 'concreto', 0xb09a78);
    const n = Math.max(2, Math.round((x1 - x0) / 0.24)), d = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      const a = x0 + i * d, b = a + d, u = i % 2 ? 0.045 : 0;
      for (const s of [-1, 1]) {
        cuad([a, y + u, zc + s * m], [b, y + u, zc + s * m], [b, y + h + u, zc], [a, y + h + u, zc], 'liso', TEJA[hash(i, s + 4) % 5]);
      }
    }
    for (const x of [x0, x1]) {
      cuad([x, y, zc], [x, y, zc + m], [x, y + h, zc], [x, y, zc - m], 'liso', TEJA[1]);
    }
  }

  // ---------- Perimeter stone walls ----------
  const H1 = 2.4, H2 = 3.0, ZS = 15;
  // front wall carrying the name
  caja(2.6, 5.195, 0, H1, 0.35, 0.8, 'concreto', MORTERO);
  piedra('frente', 2.65, 5.195, 0, H1, 0.35, -1, 0.42, 0.29);
  albardillaX(2.66, 5.29, 0.58, H1);
  // right wall, stepping up toward the back
  caja(4.745, 5.195, 0, H1, 0.8, ZS, 'concreto', MORTERO);
  caja(4.745, 5.195, 0, H2, ZS, 28.475, 'concreto', MORTERO);
  piedra('der', 0.35, ZS - 0.3, 0, H1, 5.195, 1, 0.47, 0.3);
  piedra('der', ZS + 0.3, 28.475, 0, H2, 5.195, 1, 0.5, 0.31);
  piedra('izq', 0.8, ZS - 0.3, 0, H1, 4.745, -1, 0.85, 0.4);
  piedra('izq', ZS + 0.3, 28.02, 0, H2, 4.745, -1, 0.85, 0.43);
  albardillaZ(4.97, 0.9, ZS - 0.3, H1);
  albardillaZ(4.97, ZS + 0.3, 28.55, H2);
  // pillar at the step
  caja(4.69, 5.235, 0, 3.25, ZS - 0.3, ZS + 0.3, 'concreto', 0xc4b28a);
  piedra('der', ZS - 0.3, ZS + 0.3, 0, 3.25, 5.235, 1, 0.36, 0.32);
  albardillaZ(4.97, ZS - 0.34, ZS + 0.34, 3.25);
  // left wall
  const ZL = 8.1;
  caja(0.105, 0.555, 0, H1, ZL, 28.475, 'concreto', MORTERO);
  piedra('izq', ZL, 28.475, 0, H1, 0.105, -1, 0.5, 0.3);
  piedra('der', ZL, 28.02, 0, H1, 0.555, 1, 0.9, 0.4);
  piedra('frente', 0.105, 0.555, 0, H1, ZL, -1, 0.4, 0.3);
  albardillaZ(0.33, ZL - 0.05, 28.55, H1);
  // back wall
  caja(0.555, 4.745, 0, H1, 28.025, 28.475, 'concreto', MORTERO);
  piedra('fondo', 0.105, 5.195, 0, H1, 28.475, 1, 0.48, 0.3);
  piedra('frente', 0.555, 4.745, 0, H1, 28.025, -1, 0.85, 0.4);
  albardillaX(0.6, 4.7, 28.25, H1);

  // ---------- Name in dark letters, lantern and planter ----------
  aviso('frente', 2.78, 5.0, 1.62, 2.16, 0.325, 'BOSQUES DE', {fondo: 0xc6b489, tinta: 0x1d1a18});
  aviso('frente', 2.88, 4.9, 0.72, 1.55, 0.325, 'TORCA', {fondo: 0xc6b489, tinta: 0x1d1a18});
  caja(5.05, 5.15, 1.62, 1.9, 0.17, 0.27, 'metal', NEGRO);
  caja(5.08, 5.12, 1.86, 1.94, 0.2, 0.36, 'metal', NEGRO);
  caja(2.7, 5.2, 0, 0.32, 0.03, 0.36, 'concreto', 0xa99a80);
  for (let i = 0; i < 10; i++) {
    const x = 2.75 + i * 0.24, k = hash(i, 5);
    caja(x, x + 0.22, 0.3, 0.42 + (k % 5) * 0.05, 0.07, 0.31, 'liso', [0x4f6b34, 0x64803d, 0x6d5264, 0x3f5a2e][k % 4]);
  }

  // ---------- Gatehouse ----------
  const gx0 = 0.25, gx1 = 2.65, gz0 = 0.3, gz1 = 3.6;
  caja(gx0, gx1, 0, 2.62, gz0, gz1, 'liso', CREMA);
  caja(gx0 - 0.03, gx1, 0, 0.3, gz0 - 0.03, gz1 + 0.03, 'concreto', 0xa58f69);
  // corner piers and lintel
  caja(gx0 - 0.04, gx0 + 0.22, 0.3, 2.62, gz0 - 0.05, gz0 + 0.2, 'liso', 0xd6c093);
  caja(gx1 - 0.22, gx1 + 0.02, 0.3, 2.62, gz0 - 0.05, gz0 + 0.2, 'liso', 0xd6c093);
  caja(gx0 + 0.22, gx1 - 0.22, 2.27, 2.4, gz0 - 0.05, gz0 + 0.05, 'liso', MADERA);
  ventana('frente', 0.55, 2.35, 1.02, 2.25, gz0, {vidrio: 0x2b3438, marco: MADERA, nx: 3, ny: 1});
  // flower box
  caja(0.5, 2.4, 0.6, 0.86, 0.06, gz0, 'liso', 0xb99c68);
  for (let i = 0; i < 9; i++) {
    const x = 0.53 + i * 0.205;
    caja(x, x + 0.19, 0.84, 0.96 + (hash(i, 1) % 4) * 0.035, 0.09, 0.25, 'liso', i % 3 === 1 ? 0x8d4566 : (i % 2 ? 0x587339 : 0x455f30));
  }
  // sides and back
  ventana('izq', 0.75, 1.95, 1.02, 2.2, gx0, {vidrio: 0x2b3438, marco: MADERA, nx: 2, ny: 1});
  pano('izq', 2.4, 3.25, 0.05, 2.15, gx0 - 0.04, 'liso', MADERA);
  caja(gx0 - 0.07, gx0, 2.15, 2.24, 2.34, 3.31, 'liso', 0x39281e);
  ventana('der', 1.5, 2.7, 1.1, 2.1, gx1, {vidrio: 0x2b3438, marco: MADERA, nx: 2, ny: 1});
  ventana('fondo', 0.9, 2.0, 1.2, 2.1, gz1, {vidrio: 0x2b3438, marco: MADERA, nx: 2, ny: 1});

  // hipped clay tile roof
  const W = 2.9, D = 3.85, xc = W / 2, r = 1.45, yb = 2.72, yt = 3.65;
  caja(0.03, W - 0.03, 2.6, yb, 0.03, D - 0.03, 'liso', 0x5a402e);
  cuad([0, yb, 0], [0, yb, D], [xc, yt, D - r], [xc, yt, r], 'liso', 0x7d4c3a);
  cuad([W, yb, 0], [W, yb, D], [xc, yt, D - r], [xc, yt, r], 'liso', 0x7d4c3a);
  cuad([xc, yb, 0], [W, yb, 0], [xc, yt, r], [0, yb, 0], 'liso', 0x7d4c3a);
  cuad([xc, yb, D], [W, yb, D], [xc, yt, D - r], [0, yb, D], 'liso', 0x7d4c3a);
  const up = 0.035, dy = yt - yb;
  for (let i = 0; i < 19; i++) {
    const a = 0.06 + i * 0.2, b = Math.min(a + 0.13, D - 0.02);
    const ta = Math.min(1, a / r, (D - a) / r), tb = Math.min(1, b / r, (D - b) / r);
    const c = TEJA[hash(i, 7) % 5];
    cuad([0, yb + up, a], [0, yb + up, b], [xc * tb, yb + dy * tb + up, b], [xc * ta, yb + dy * ta + up, a], 'liso', c);
    cuad([W, yb + up, a], [W, yb + up, b], [W - xc * tb, yb + dy * tb + up, b], [W - xc * ta, yb + dy * ta + up, a], 'liso', c);
  }
  for (let i = 0; i < 14; i++) {
    const a = 0.08 + i * 0.2, b = a + 0.13;
    const ta = Math.min(1, a / xc, (W - a) / xc), tb = Math.min(1, b / xc, (W - b) / xc);
    const c = TEJA[hash(i, 9) % 5];
    cuad([a, yb + up, 0], [b, yb + up, 0], [b, yb + dy * tb + up, r * tb], [a, yb + dy * ta + up, r * ta], 'liso', c);
    cuad([a, yb + up, D], [b, yb + up, D], [b, yb + dy * tb + up, D - r * tb], [a, yb + dy * ta + up, D - r * ta], 'liso', c);
  }
  caja(xc - 0.08, xc + 0.08, yt - 0.06, yt + 0.09, r - 0.06, D - r + 0.06, 'liso', 0xa8694a);

  // ---------- Dark slatted gate between gatehouse and left wall ----------
  caja(0.2, 0.34, 0, 2.05, 3.6, 3.74, 'metal', NEGRO);
  caja(0.2, 0.34, 0, 2.05, 5.8, 5.92, 'metal', NEGRO);
  caja(0.2, 0.34, 0, 2.05, 7.98, 8.12, 'metal', NEGRO);
  for (let i = 0; i < 8; i++) {
    const y = 0.12 + i * 0.235;
    caja(0.24, 0.3, y, y + 0.17, 3.7, 8.02, 'metal', 0x2e2927);
  }

  // ---------- Electric fence above the coping ----------
  function cerca(xf, z0, z1, y, n) {
    const alto = 0.98;
    for (let i = 0; i <= n; i++) {
      const z = z0 + (z1 - z0) * i / n;
      caja(xf - 0.02, xf + 0.02, y, y + 0.28 + alto, z - 0.02, z + 0.02, 'metal', 0x9a9c98);
      for (let k = 0; k < 4; k++) {
        const yy = y + 0.5 + k * 0.21;
        caja(xf - 0.035, xf + 0.035, yy - 0.03, yy + 0.03, z - 0.035, z + 0.035, 'liso', 0xc9a93a);
      }
    }
    for (let k = 0; k < 4; k++) {
      const yy = y + 0.5 + k * 0.21;
      caja(xf - 0.006, xf + 0.006, yy - 0.006, yy + 0.006, z0, z1, 'metal', 0x77797a);
    }
  }
  cerca(4.97, 1.2, 14.4, H1, 5);
  cerca(4.97, 15.6, 28.2, H2, 5);
  cerca(0.33, 8.4, 28.2, H1, 7);
}
