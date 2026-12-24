export const medidas = { ancho: 12.1, fondo: 39.8, alto: 13.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xb4b6b4, CLARO = 0xd0d2d0, FRENTE = 0xa5a6a3, ZOCALO = 0x85868a;
  const OCRE = 0xb07a35, OCRE2 = 0x8a5c28, TEJA = 0x4d7a70, TEJA2 = 0x3b6058;
  const VID = 0x4b5960, MARCO = 0xe4e5e2, OSC = 0x4a4542, POSTIGO = 0x6e5346;
  const H = 2.6, N = 4, E = H * N, T = 13.1;
  const ZF = 0.9, ZB = 38.6, XL = 1.7, XC = 11.0, XR = 11.9;

  // Volume with four storeys of wall
  const cuerpo = (x0, x1, z0, z1, color) => {
    caja(x0, x1, 0, E, z0, z1, 'ladrillo', color);
  };
  // Green mansard: steep shingle slopes and a flat top
  const mansarda = (x0, x1, z0, z1, dl, dr, df, db) => {
    const a = x0 + dl, b = x1 - dr, c = z0 + df, d = z1 - db;
    cuad([x0, E, z0], [x1, E, z0], [b, T, c], [a, T, c], 'liso', TEJA);
    cuad([x0, E, z1], [x1, E, z1], [b, T, d], [a, T, d], 'liso', TEJA);
    cuad([x0, E, z0], [x0, E, z1], [a, T, d], [a, T, c], 'liso', TEJA);
    cuad([x1, E, z0], [x1, E, z1], [b, T, d], [b, T, c], 'liso', TEJA);
    techo(a, b, c, d, T, 'concreto', 0x6d7774);
    // shingle courses
    for (let k = 1; k < 7; k++) {
      const t = k / 7, y = E + (T - E) * t, e = 0.02;
      const xa = x0 + dl * t - e, xb = x1 - dr * t + e;
      const za = z0 + df * t - e, zb = z1 - db * t + e;
      pano('frente', xa, xb, y, y + 0.05, za, 'liso', TEJA2);
      pano('fondo', xa, xb, y, y + 0.05, zb, 'liso', TEJA2);
      pano('izq', za, zb, y, y + 0.05, xa, 'liso', TEJA2);
      pano('der', za, zb, y, y + 0.05, xb, 'liso', TEJA2);
    }
  };

  // ---------- Massing ----------
  cuerpo(XL, XC, ZF, ZB, FRENTE);
  mansarda(XL, XC, ZF, ZB, 0.75, 0.3, 0.75, 0.75);

  // Right-hand wings, with recesses between them
  const alas = [[ZF, 10.2], [16, 25], [30, ZB]];
  for (const [a, b] of alas) {
    cuerpo(XC - 0.5, XR, a, b, CLARO);
    mansarda(XC - 1.8, XR, a, b, 0.3, 0.75, 0.75, 0.75);
  }
  // Front wall skin of a single colour across core and wing
  pano('frente', XL, XR, 0.6, E, ZF - 0.012, 'ladrillo', FRENTE);

  // Left-hand stepped bays, following the lot outline
  const bahias = [
    [0.65, 5.6, 8.8], [1.1, 8.8, 12.0], [1.5, 12.0, 15.2],
    [0.92, 25.0, 28.0], [0.9, 28.0, 31.0], [0.5, 31.0, 34.0]
  ];
  for (const [x, a, b] of bahias) {
    cuerpo(x, XL + 0.3, a, b, CLARO);
    mansarda(x, XL + 2, a, b, 0.75, 0.3, 0.2, 0.2);
  }

  // ---------- Plinth and eaves ----------
  caja(XL, XR, 0, 0.6, ZF - 0.05, ZF + 0.1, 'concreto', ZOCALO);
  caja(XL, XC, 0, 0.5, ZB - 0.1, ZB + 0.05, 'concreto', ZOCALO);
  caja(XL, XR, E - 0.14, E + 0.06, ZF - 0.1, ZF + 0.1, 'liso', TEJA2);
  caja(XL, XR, E - 0.14, E + 0.06, ZB - 0.1, ZB + 0.06, 'liso', TEJA2);
  for (const [a, b] of alas) {
    caja(XR - 0.1, XR + 0.08, E - 0.14, E + 0.06, a, b, 'liso', TEJA2);
    caja(XR - 0.1, XR + 0.04, 0, 0.5, a, b, 'concreto', ZOCALO);
  }
  for (const [x, a, b] of bahias) {
    caja(x - 0.08, x + 0.1, E - 0.14, E + 0.06, a, b, 'liso', TEJA2);
    caja(x - 0.04, x + 0.1, 0, 0.5, a, b, 'concreto', ZOCALO);
  }

  // ---------- Main facade ----------
  const PF = ZF - 0.012;
  // Small ground-floor windows with white lattice grilles
  const enrejada = (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, PF, { vidrio: 0x3b4348, marco: MARCO, grosor: 0.06 });
    const n = 3, m = 5, w = (a1 - a0) / n, h = (y1 - y0) / m, z = PF - 0.05, g = 0.022;
    for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) {
      const xa = a0 + i * w, xb = xa + w, ya = y0 + j * h, yb = ya + h;
      cuad([xa, ya, z], [xa + g, ya, z], [xb, yb, z], [xb - g, yb, z], 'liso', MARCO);
      cuad([xb - g, ya, z], [xb, ya, z], [xa + g, yb, z], [xa, yb, z], 'liso', MARCO);
    }
  };
  enrejada(2.5, 3.15, 1.0, 2.2);
  enrejada(8.75, 9.4, 1.0, 2.2);

  // Projecting ochre box above the ground floor
  const bx0 = 3.2, bx1 = 8.3, bz = 0.02, by0 = 2.55, by1 = E - 0.14;
  caja(bx0, bx1, by0, by1, bz, ZF + 0.1, 'ladrillo', OCRE);
  caja(bx0 + 0.12, bx1 - 0.12, by0 - 0.2, by0, bz + 0.15, ZF + 0.1, 'liso', OCRE2);
  for (let f = 1; f < N; f++) {
    const y = f * H;
    if (f > 1) caja(bx0 - 0.02, bx1 + 0.02, y - 0.04, y + 0.04, bz - 0.03, ZF, 'liso', OCRE2);
    // Wide window with white shutters
    ventana('frente', 3.75, 5.35, y + 0.75, y + 2.15, bz, { vidrio: VID, marco: MARCO, nx: 2 });
    caja(3.5, 3.8, y + 0.72, y + 2.18, bz - 0.07, bz + 0.02, 'liso', MARCO);
    caja(5.3, 5.6, y + 0.72, y + 2.18, bz - 0.07, bz + 0.02, 'liso', MARCO);
    // Narrow window
    ventana('frente', 6.3, 6.85, y + 0.95, y + 2.1, bz, { vidrio: VID, marco: OSC });
    // Narrow window in the grey wall to the right
    ventana('frente', 8.85, 9.45, y + 0.85, y + 2.1, PF, { vidrio: 0x5b4a48, marco: 0x7a4436 });
    pano('frente', bx1, XR, y - 0.02, y + 0.03, PF - 0.01, 'liso', 0x8f908e);
    pano('frente', XL, bx0, y - 0.02, y + 0.03, PF - 0.01, 'liso', 0x8f908e);
  }

  // ---------- Dormers ----------
  const Y0 = E + 0.35, Y1 = E + 2.05;
  const buhFrente = (a, b) => {
    caja(a, b, Y0 - 0.1, Y1 + 0.1, ZF + 0.05, ZF + 1, 'liso', TEJA);
    caja(a - 0.08, b + 0.08, Y1 + 0.1, Y1 + 0.2, ZF, ZF + 1, 'liso', TEJA2);
    ventana('frente', a + 0.1, b - 0.1, Y0, Y1, ZF + 0.05, { vidrio: VID, marco: MARCO, nx: 2 });
  };
  buhFrente(3.0, 4.8);
  buhFrente(5.9, 7.7);
  buhFrente(8.8, 10.4);
  const buhIzq = (x, a, b, marco) => {
    caja(x + 0.05, x + 1, Y0 - 0.1, Y1 + 0.1, a, b, 'liso', TEJA);
    caja(x, x + 1, Y1 + 0.1, Y1 + 0.2, a - 0.08, b + 0.08, 'liso', TEJA2);
    ventana('izq', a + 0.1, b - 0.1, Y0, Y1, x + 0.05, { vidrio: VID, marco, nx: 2 });
  };
  const buhDer = (x, a, b) => {
    caja(x - 1, x - 0.05, Y0 - 0.1, Y1 + 0.1, a, b, 'liso', TEJA);
    caja(x - 1, x, Y1 + 0.1, Y1 + 0.2, a - 0.08, b + 0.08, 'liso', TEJA2);
    ventana('der', a + 0.1, b - 0.1, Y0, Y1, x - 0.05, { vidrio: VID, marco: MARCO, nx: 2 });
  };

  // ---------- Left side ----------
  buhIzq(XL, 1.9, 2.9, OSC);
  buhIzq(XL, 3.7, 4.9, OSC);
  for (let f = 0; f < N; f++) {
    const y = f * H;
    ventana('izq', 2.2, 4.4, y + 0.85, y + 2.15, XL, { vidrio: VID, marco: OSC, nx: 3 });
  }
  for (const [x, a, b] of bahias) {
    const c = a + 0.55, d = b - 0.55, s = x - 0.28;
    // Vertical stack of white projecting glazed bays
    for (let f = 0; f < N; f++) {
      const y = f * H;
      if (f === 0) {
        ventana('izq', c + 0.2, d - 0.2, 0.9, 2.15, x, { vidrio: VID, marco: MARCO, nx: 3 });
      } else {
        caja(s, x + 0.05, y - 0.05, y + 2.3, c, d, 'liso', 0xdcddda);
        ventana('izq', c + 0.06, d - 0.06, y + 0.7, y + 2.2, s, { vidrio: VID, marco: OSC, nx: 3 });
      }
    }
    buhIzq(x, c, d, MARCO);
  }
  // Windows on the faces of the steps that look toward the avenue
  for (let f = 0; f < N; f++) {
    const y = f * H;
    ventana('frente', 0.85, 1.5, y + 0.9, y + 2.1, 5.6, { vidrio: VID, marco: OSC });
  }
  // Recessed middle stretch, with the entrance and stair windows
  for (let f = 0; f < N; f++) {
    const y = f * H;
    ventana('izq', 16.0, 17.6, y + 0.85, y + 2.15, XL, { vidrio: VID, marco: OSC, nx: 2 });
    ventana('izq', 22.6, 24.2, y + 0.85, y + 2.15, XL, { vidrio: VID, marco: OSC, nx: 2 });
    if (f > 0) ventana('izq', 19.4, 20.8, y + 0.3, y + 2.2, XL, { vidrio: VID, marco: MARCO, nx: 2, ny: 3 });
    ventana('izq', 35.4, 37.4, y + 0.85, y + 2.15, XL, { vidrio: VID, marco: OSC, nx: 3 });
  }
  ventana('izq', 19.2, 21.0, 0.05, 2.2, XL, { vidrio: 0x39454a, marco: OSC, nx: 2 });
  caja(1.0, XL + 0.05, 2.35, 2.5, 18.8, 21.4, 'concreto', 0xc2c3c0);
  buhIzq(XL, 16.4, 18.2, MARCO);
  buhIzq(XL, 19.3, 20.9, MARCO);
  buhIzq(XL, 22.2, 24.0, MARCO);
  buhIzq(XL, 35.4, 37.2, MARCO);

  // ---------- Right side ----------
  const postigos = (z0, z1, y0, y1, x) => {
    ventana('der', z0, z1, y0, y1, x, { vidrio: VID, marco: OSC, nx: 2 });
    caja(x - 0.02, x + 0.08, y0 - 0.03, y1 + 0.03, z0 - 0.36, z0, 'liso', POSTIGO);
    caja(x - 0.02, x + 0.08, y0 - 0.03, y1 + 0.03, z1, z1 + 0.36, 'liso', POSTIGO);
  };
  for (const [a, b] of alas) {
    const L = b - a;
    const centros = [a + L * 0.2, a + L * 0.53, a + L * 0.83];
    for (let f = 0; f < N; f++) {
      const y = f * H;
      for (const c of centros) postigos(c - 0.5, c + 0.5, y + 0.75, y + 2.15, XR);
      if (f > 0) pano('der', a, b, y - 0.02, y + 0.03, XR + 0.012, 'liso', 0xb3b5b3);
    }
    buhDer(XR, a + L * 0.3 - 0.9, a + L * 0.3 + 0.9);
    buhDer(XR, a + L * 0.7 - 0.9, a + L * 0.7 + 0.9);
  }
  for (const [a, b] of [[10.2, 16], [25, 30]]) {
    const m = (a + b) / 2;
    pano('der', a, b, 0, E, XC + 0.012, 'ladrillo', CLARO);
    for (let f = 0; f < N; f++) {
      const y = f * H;
      ventana('der', m - 1.9, m - 0.9, y + 0.9, y + 2.1, XC + 0.012, { vidrio: VID, marco: OSC });
      ventana('der', m + 0.7, m + 2.0, y + 0.75, y + 2.15, XC + 0.012, { vidrio: VID, marco: OSC, nx: 2 });
    }
  }

  // ---------- Back ----------
  for (let f = 0; f < N; f++) {
    const y = f * H;
    ventana('fondo', 2.6, 4.2, y + 0.85, y + 2.15, ZB, { vidrio: VID, marco: OSC, nx: 2 });
    ventana('fondo', 6.2, 6.9, y + 1.0, y + 2.1, ZB, { vidrio: VID, marco: OSC });
    ventana('fondo', 8.7, 10.3, y + 0.85, y + 2.15, ZB, { vidrio: VID, marco: OSC, nx: 2 });
  }
  for (const a of [2.9, 8.2]) {
    caja(a, a + 1.8, Y0 - 0.1, Y1 + 0.1, ZB - 1, ZB - 0.05, 'liso', TEJA);
    ventana('fondo', a + 0.1, a + 1.7, Y0, Y1, ZB - 0.05, { vidrio: VID, marco: MARCO, nx: 2 });
  }

  // ---------- Roof edge ----------
  const r0 = XL + 0.75, r1 = XC - 0.3, q0 = ZF + 0.75, q1 = ZB - 0.75;
  caja(r0, r1, T - 0.1, T + 0.2, q0, q0 + 0.15, 'liso', TEJA2);
  caja(r0, r1, T - 0.1, T + 0.2, q1 - 0.15, q1, 'liso', TEJA2);
  caja(r0, r0 + 0.15, T - 0.1, T + 0.2, q0, q1, 'liso', TEJA2);
  caja(r1 - 0.15, r1, T - 0.1, T + 0.2, q0, q1, 'liso', TEJA2);
}
