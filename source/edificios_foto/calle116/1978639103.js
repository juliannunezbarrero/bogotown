export const medidas = { ancho: 9.6, fondo: 22.7, alto: 8.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x1d1d1f, NEGRO2 = 0x29292b, AMAR = 0xe3c51c, REJA = 0x151517;
  const GRIS = 0x77756f, MURO = 0x8d8a82;
  const TEJAS = [0xa9775c, 0x9a684f, 0xb58468, 0x8c5f4a, 0xa27158, 0xbb9077];
  const ZF = 1.5, ZB = 9.6, XR = 6.35;

  // ---------- Main volumes ----------
  caja(0, XR, 2.95, 5.75, ZF, ZB, 'liso', NEGRO);
  caja(0, XR, 0, 2.95, 5.5, ZB, 'liso', NEGRO2);
  caja(0, 0.2, 0, 2.95, ZF, 5.5, 'liso', NEGRO);
  caja(6.1, XR, 0, 2.95, ZF, 1.78, 'liso', NEGRO);
  caja(6.1, XR, 0, 2.95, 4.2, 5.5, 'liso', NEGRO);
  caja(0, 6.7, 0, 0.05, 0, 5.5, 'concreto', 0x4a4a4b);
  techo(0.5, 6.0, 1.7, 1.82, 0.065, 'liso', AMAR);
  techo(0.5, 6.0, 4.6, 4.72, 0.065, 'liso', AMAR);
  techo(3.2, 3.32, 1.82, 4.6, 0.065, 'liso', AMAR);

  // Rear volumes, following the lot outline
  caja(0, 6.5, 0, 3.3, ZB, 15.1, 'concreto', MURO);
  caja(0, 6.5, 3.3, 3.45, ZB, 15.1, 'concreto', GRIS);
  caja(0, 3.05, 0, 3.0, 15.1, 18.5, 'concreto', MURO);
  caja(0, 9.6, 0, 3.3, 18.5, 22.7, 'concreto', MURO);
  caja(0, 9.6, 3.3, 3.45, 18.5, 22.7, 'concreto', GRIS);

  // ---------- Carport back wall ----------
  ventana('frente', 0.7, 2.5, 0.95, 2.35, 5.5, {vidrio: 0x2c3438, marco: 0x111111, nx: 2});
  ventana('frente', 3.1, 4.1, 0.05, 2.35, 5.5, {vidrio: 0x252b2f, marco: 0x111111, ny: 2});
  ventana('frente', 4.6, 5.8, 0.95, 2.35, 5.5, {vidrio: 0x2c3438, marco: 0x111111, nx: 2});

  // ---------- Upper facade: yellow band across black wall ----------
  caja(0, XR, 2.8, 3.02, ZF - 0.08, ZF + 0.15, 'liso', 0x131315);
  caja(0, XR, 3.35, 3.39, ZF - 0.04, ZF, 'liso', 0x111113);
  caja(0, XR, 3.62, 3.65, ZF - 0.04, ZF, 'liso', 0x111113);
  pano('frente', 0.03, XR - 0.02, 4.03, 4.25, ZF - 0.012, 'liso', AMAR);
  pano('frente', 1.72, 4.25, 4.25, 5.05, ZF - 0.012, 'liso', AMAR);
  pano('frente', 0.03, 0.14, 4.25, 5.05, ZF - 0.012, 'liso', AMAR);
  pano('frente', 6.2, XR - 0.02, 4.25, 5.05, ZF - 0.012, 'liso', AMAR);
  caja(0.1, 1.74, 4.18, 4.25, ZF - 0.1, ZF, 'liso', AMAR);
  caja(4.23, 6.24, 4.18, 4.25, ZF - 0.1, ZF, 'liso', AMAR);

  const VY = 0x9b9135, VO = 0x44423d;
  const vano = (a, b, chico) => {
    const o = {marco: 0x18181a, grosor: chico ? 0.05 : 0.035, saliente: 0.05};
    ventana('frente', a, b, 4.25, 5.05, ZF, {...o, vidrio: VY, ny: chico ? 2 : 1});
    ventana('frente', a, b, 5.05, 5.58, ZF, {...o, vidrio: VO});
    if (!chico) {
      const n = Math.round((b - a) / 0.14);
      for (let i = 1; i < n; i++) {
        const x = a + (b - a) * i / n;
        pano('frente', x - 0.012, x + 0.012, 4.29, 5.02, ZF - 0.03, 'liso', 0x7f762c);
        pano('frente', x - 0.012, x + 0.012, 5.09, 5.54, ZF - 0.03, 'liso', 0x35332f);
      }
    }
  };
  vano(0.16, 0.8, true);
  vano(0.8, 1.7, false);
  vano(4.27, 5.55, false);
  vano(5.55, 6.18, true);

  // Fluorescent lamp under the upper storey
  caja(2.7, 3.7, 2.72, 2.8, ZF - 0.06, ZF + 0.02, 'liso', 0xe6e6e2);

  // ---------- Right side ----------
  pano('der', ZF + 0.02, 4.2, 4.03, 5.05, XR + 0.012, 'liso', AMAR);
  ventana('der', 5.0, 6.4, 4.25, 5.5, XR, {vidrio: 0x3c4448, marco: 0x18181a, nx: 2});
  ventana('der', 7.6, 8.8, 4.25, 5.5, XR, {vidrio: 0x3c4448, marco: 0x18181a, nx: 2});
  ventana('der', 6.6, 8.4, 1.0, 2.3, XR, {vidrio: 0x3c4448, marco: 0x18181a, nx: 2});
  ventana('der', 10.6, 12.0, 1.1, 2.4, 6.5, {vidrio: 0x3c4448, marco: 0x2a2a2a, nx: 2});
  ventana('der', 13.0, 14.4, 1.1, 2.4, 6.5, {vidrio: 0x3c4448, marco: 0x2a2a2a, nx: 2});

  // ---------- Back ----------
  ventana('fondo', 0.8, 2.2, 4.2, 5.4, ZB, {vidrio: 0x3c4448, marco: 0x18181a, nx: 2});
  ventana('fondo', 4.0, 5.4, 4.2, 5.4, ZB, {vidrio: 0x3c4448, marco: 0x18181a, nx: 2});
  rejilla(0.6, 9.0, 1.1, 2.4, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 22.7, {vidrio: 0x3c4448, marco: 0x2a2a2a, nx: 2});
  }, {margenX: 0.35, margenY: 0});

  // ---------- Tiled roof, hipped on the right ----------
  const Y0 = 5.9, H = 2.0, Z0 = 1.0, Z1 = 10.0, ZC = 5.5, XE = 6.7, XC = 4.5;
  caja(0, XE, 5.72, Y0, Z0, Z1, 'liso', 0x161618);
  const BASE = 0x7d5442;
  cuad([0, Y0, Z0], [XE, Y0, Z0], [XC, Y0 + H, ZC], [0, Y0 + H, ZC], 'liso', BASE);
  cuad([0, Y0, Z1], [XE, Y0, Z1], [XC, Y0 + H, ZC], [0, Y0 + H, ZC], 'liso', BASE);
  cuad([XE, Y0, Z0], [XE, Y0, ZC], [XE, Y0, Z1], [XC, Y0 + H, ZC], 'liso', BASE);
  cuad([0, Y0, Z0], [0, Y0, ZC], [0, Y0, Z1], [0, Y0 + H, ZC], 'liso', NEGRO2);

  const faldon = (u0, u1, cols, filas, punto, tope) => {
    for (let i = 0; i < cols; i++) {
      const a = u0 + (u1 - u0) * i / cols, b = u0 + (u1 - u0) * (i + 1) / cols, m = (a + b) / 2;
      const ta = tope(a), tb = tope(b), tm = tope(m);
      for (let j = 0; j < filas; j++) {
        const s = j / filas, e = (j + 1) / filas;
        if (s >= tm - 0.01) break;
        const q = (u, t, tm2, h) => {
          const p = punto(u, Math.min(t, tm2));
          return [p[0], p[1] + h, p[2]];
        };
        const c = TEJAS[(i * 7 + j * 11 + ((i * j) % 5)) % TEJAS.length];
        cuad(q(a, s, ta, 0.03), q(m, s, tm, 0.12), q(m, e, tm, 0.08), q(a, e, ta, 0.01), 'liso', c);
        cuad(q(m, s, tm, 0.12), q(b, s, tb, 0.03), q(b, e, tb, 0.01), q(m, e, tm, 0.08), 'liso', c);
      }
    }
  };
  const topeX = x => Math.max(0, Math.min(1, (XE - x) / (XE - XC)));
  const topeZ = z => Math.max(0, 1 - Math.abs(z - ZC) / (ZC - Z0));
  faldon(0, XE, 28, 13, (x, t) => [x, Y0 + H * t, Z0 + (ZC - Z0) * t], topeX);
  faldon(0, XE, 22, 6, (x, t) => [x, Y0 + H * t, Z1 - (Z1 - ZC) * t], topeX);
  faldon(Z0, Z1, 36, 8, (z, t) => [XE - (XE - XC) * t, Y0 + H * t, z], topeZ);

  // Ridge and hip caps
  for (let i = 0; i < 15; i++) {
    const a = XC * i / 15, b = XC * (i + 1) / 15;
    caja(a, b, Y0 + H - 0.08, Y0 + H + 0.13 + (i % 2) * 0.02, ZC - 0.12, ZC + 0.12, 'liso', TEJAS[(i * 5) % 6]);
  }
  for (const zz of [Z0, Z1]) {
    const d = zz === Z0 ? 1 : -1;
    for (let i = 0; i < 16; i++) {
      const P = (t, dx, dz, h) => [Math.min(XE, XE - (XE - XC) * t + dx), Y0 + H * t + h, zz + (ZC - zz) * t + dz * d];
      const s = i / 16, e = (i + 1) / 16, c = TEJAS[(i * 5 + 1) % 6];
      cuad(P(s, -0.13, 0, 0.04), P(s, 0, 0.03, 0.18), P(e, 0, 0.03, 0.15), P(e, -0.13, 0, 0.04), 'liso', c);
      cuad(P(s, 0, 0.03, 0.18), P(s, 0.04, 0.2, 0.04), P(e, 0.04, 0.2, 0.04), P(e, 0, 0.03, 0.15), 'liso', c);
    }
  }

  // Gutter and downpipe
  caja(0, XE, 5.76, 5.9, Z0 - 0.1, Z0 + 0.02, 'metal', 0x202022);
  caja(6.5, 6.6, 5.4, 5.76, Z0, Z0 + 0.1, 'metal', 0x202022);
  caja(6.5, 6.6, 5.4, 5.5, Z0, ZF + 0.15, 'metal', 0x202022);
  caja(XR, 6.6, 5.4, 5.5, ZF + 0.05, ZF + 0.15, 'metal', 0x202022);
  caja(XR, 6.45, 0, 5.5, ZF + 0.05, ZF + 0.15, 'metal', 0x202022);

  // ---------- Chimney ----------
  caja(1.0, 1.7, 6.3, 8.2, 2.8, 3.5, 'liso', 0x2b2c2f);
  pano('frente', 1.2, 1.5, 7.88, 8.03, 2.785, 'liso', 0xdfe3e6);
  pano('fondo', 1.2, 1.5, 7.88, 8.03, 3.515, 'liso', 0xdfe3e6);
  caja(0.88, 1.82, 8.18, 8.28, 2.65, 3.65, 'liso', 0x8c5f4a);
  for (let i = 0; i < 5; i++) {
    const a = 0.85 + i * 0.2, b = a + 0.2, m = a + 0.1, c = TEJAS[(i * 5 + 2) % 6];
    for (const z of [2.6, 3.7]) {
      cuad([a, 8.26, z], [m, 8.35, z], [m, 8.68, 3.15], [a, 8.6, 3.15], 'liso', c);
      cuad([m, 8.35, z], [b, 8.26, z], [b, 8.6, 3.15], [m, 8.68, 3.15], 'liso', c);
    }
  }
  for (const x of [0.88, 1.82])
    cuad([x, 8.26, 2.65], [x, 8.26, 3.15], [x, 8.26, 3.65], [x, 8.6, 3.15], 'liso', 0x8c5f4a);
  caja(0.85, 1.85, 8.56, 8.72, 3.08, 3.22, 'liso', 0xa27158);

  // ---------- Projecting AUTOLAVADO sign, double sided ----------
  caja(0.06, 0.2, 3.55, 4.75, -1.4, ZF, 'metal', 0x1a1a1a);
  aviso('der', -1.34, 1.4, 3.63, 4.67, 0.215, 'AUTOLAVADO', {fondo: 0x20201c, tinta: 0xf0dc28});
  aviso('izq', -1.34, 1.4, 3.63, 4.67, 0.045, 'AUTOLAVADO', {fondo: 0x20201c, tinta: 0xf0dc28});
  caja(0.08, 0.18, 0, 3.6, 0, 0.1, 'metal', REJA);

  // ---------- Front fence ----------
  const zf0 = 0.02, zf1 = 0.06;
  caja(4.5, 6.7, 0, 0.3, 0, 0.18, 'concreto', 0x3a3a3b);
  for (const y of [0.15, 1.95, 2.13]) caja(0, 6.7, y, y + 0.04, zf0, zf1, 'metal', REJA);
  for (const x of [0, 1.45, 4.45, 6.6]) caja(x, x + 0.1, 0, 2.45, 0, 0.1, 'metal', REJA);
  const nB = 46;
  for (let i = 1; i < nB; i++) {
    const x = 6.7 * i / nB;
    caja(x - 0.011, x + 0.011, 0.05, 2.3, 0.03, 0.052, 'metal', REJA);
    cuad([x - 0.03, 2.3, 0.04], [x, 2.27, 0.04], [x + 0.03, 2.3, 0.04], [x, 2.42, 0.04], 'metal', REJA);
    // Ring ornament between the upper rails
    const c = x + 6.7 / nB / 2;
    if (c < 6.6) {
      cuad([c - 0.07, 2.06, 0.04], [c, 2.13, 0.04], [c, 2.105, 0.04], [c - 0.045, 2.06, 0.04], 'metal', REJA);
      cuad([c + 0.07, 2.06, 0.04], [c, 2.13, 0.04], [c, 2.105, 0.04], [c + 0.045, 2.06, 0.04], 'metal', REJA);
      cuad([c - 0.07, 2.06, 0.04], [c, 1.99, 0.04], [c, 2.015, 0.04], [c - 0.045, 2.06, 0.04], 'metal', REJA);
      cuad([c + 0.07, 2.06, 0.04], [c, 1.99, 0.04], [c, 2.015, 0.04], [c + 0.045, 2.06, 0.04], 'metal', REJA);
    }
  }
  // Fence returns to the building
  for (const x of [0.02, 6.64]) {
    const largo = x < 1 ? ZF : 5.5;
    for (const y of [0.15, 1.95, 2.13]) caja(x, x + 0.04, y, y + 0.04, 0.05, largo, 'metal', REJA);
    const n = Math.round(largo / 0.15);
    for (let i = 1; i <= n; i++) {
      const z = largo * i / n - 0.03;
      caja(x + 0.009, x + 0.031, 0, 2.35, z - 0.011, z + 0.011, 'metal', REJA);
    }
  }
}
