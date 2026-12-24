export const medidas = { ancho: 49.8, fondo: 13.8, alto: 39.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x9e5b41, BR2 = 0x874a35, BR3 = 0x935340, MARCO = 0x2b2623, CON = 0x9a948b;
  const F0 = 5.1, H = 2.6, N = 12, TOP = F0 + H * N, PAR = TOP + 0.8;
  const vid = [0x8d999d, 0xb9bfbd, 0x75838a, 0xc6c8c2, 0x99a4a6, 0x66747b, 0xaab2b1];
  const g = (i, j) => vid[(i * 3 + j * 5 + ((i * j) % 4)) % vid.length];
  const fuera = (c, p, d) => (c === 'frente' || c === 'izq') ? p - d : p + d;
  const pt = (c, a, y, p, d) => (c === 'frente' || c === 'fondo') ? [a, y, fuera(c, p, d)] : [fuera(c, p, d), y, a];

  // ---------- Upper volumes ----------
  // brick box with its underside closed (visible from the street)
  const vol = (x0, x1, z0, z1, y1) => {
    caja(x0, x1, F0, y1, z0, z1, 'ladrillo', BR);
    cuad([x0, F0, z0], [x1, F0, z0], [x1, F0, z1], [x0, F0, z1], 'liso', 0x6b4a3e);
  };
  vol(27, 49.2, 1.2, 13.4, TOP);
  vol(22.1, 27, 2.75, 13.4, TOP);
  vol(1.0, 22.1, 1.2, 13.4, TOP);
  // front bays
  vol(44.2, 49.2, 0.2, 1.2, PAR);
  vol(39.2, 43.2, 0.5, 1.2, PAR);
  vol(28.0, 32.4, 0.66, 1.2, PAR);
  vol(17.6, 21.8, 0.66, 1.2, PAR);
  vol(8.6, 12.8, 0.12, 1.2, PAR);
  vol(1.0, 5.2, 0.66, 1.2, PAR);
  // stepped side bays
  vol(49.2, 49.72, 8.2, 13.4, PAR);
  vol(0.5, 1.0, 8.2, 13.4, PAR);
  // back bays
  const atras = [[1.0, 5.4], [11.2, 15.6], [32, 36.4], [44.8, 49.2]];
  for (const b of atras) vol(b[0], b[1], 13.4, 13.72, PAR);

  // ---------- Windows ----------
  const grande = (c, a0, a1, y, p, col, lados) => {
    const y0 = y + 0.9, y1 = y + 2.4;
    ventana(c, a0, a1, y0, y1, p, { vidrio: col, marco: MARCO });
    const q = fuera(c, p, 0.05);
    if (lados) {
      pano(c, a0 + 0.75, a0 + 0.81, y0, y1, q, 'metal', MARCO);
      pano(c, a1 - 0.81, a1 - 0.75, y0, y1, q, 'metal', MARCO);
      pano(c, a0, a1, y0 + 0.27, y0 + 0.32, q, 'metal', MARCO);
    }
    pano(c, a0, a1, y1 + 0.07, Math.min(y1 + 0.19, y + H - 0.01), fuera(c, p, 0.012), 'ladrillo', BR2);
  };
  const canto = (c, a0, a1, y, p, col) => {
    pano(c, a0, a1, y + 0.85, y + 2.45, fuera(c, p, 0.012), 'metal', MARCO);
    pano(c, a0 + 0.05, a1 - 0.05, y + 0.92, y + 2.38, fuera(c, p, 0.025), 'vidrio', col);
  };
  for (let j = 0; j < N; j++) {
    const y = F0 + j * H;
    // right tower, main street
    grande('frente', 45.2, 49.13, y, 0.2, g(0, j), true);
    grande('frente', 39.28, 43.12, y, 0.5, g(1, j), true);
    canto('izq', 0.52, 1.18, y, 39.2, g(1, j));
    canto('der', 0.52, 1.18, y, 43.2, g(1, j));
    ventana('frente', 37.0, 39.0, y + 0.9, y + 2.4, 1.2, { vidrio: g(2, j), marco: MARCO });
    ventana('frente', 34.0, 35.6, y + 0.9, y + 2.4, 1.2, { vidrio: g(3, j), marco: MARCO });
    grande('frente', 28.08, 32.32, y, 0.66, g(4, j), true);
    canto('der', 0.68, 1.18, y, 32.4, g(4, j));
    canto('izq', 0.68, 1.18, y, 28.0, g(4, j));
    // recess between towers
    canto('frente', 23.8, 25.3, y, 2.75, g(5, j));
    // left tower, main street
    grande('frente', 17.68, 21.72, y, 0.66, g(6, j), true);
    canto('der', 0.68, 1.18, y, 21.8, g(6, j));
    canto('izq', 0.68, 1.18, y, 17.6, g(6, j));
    canto('frente', 14.3, 15.8, y, 1.2, g(7, j));
    grande('frente', 8.68, 12.72, y, 0.12, g(8, j), true);
    canto('der', 0.14, 1.18, y, 12.8, g(8, j));
    canto('izq', 0.14, 1.18, y, 8.6, g(8, j));
    canto('frente', 6.1, 7.5, y, 1.2, g(9, j));
    grande('frente', 1.08, 5.12, y, 0.66, g(10, j), true);
    canto('der', 0.68, 1.18, y, 5.2, g(10, j));

    // right side: corner glazing, two small windows, stepped bay, back edge
    grande('der', 0.27, 2.9, y, 49.2, g(0, j), false);
    ventana('der', 4.4, 5.35, y + 1.15, y + 2.3, 49.2, { vidrio: g(2, j), marco: MARCO });
    pano('der', 4.45, 4.72, y + 1.2, y + 2.25, 49.25, 'metal', 0x4a4541);
    ventana('der', 5.8, 7.5, y + 0.85, y + 1.95, 49.2, { vidrio: g(5, j), marco: MARCO });
    pano('der', 4.85, 5.1, y + 0.25, y + 0.5, 49.215, 'liso', 0x3a2a24);
    grande('der', 8.27, 10.7, y, 49.72, g(3, j), false);
    canto('frente', 49.22, 49.71, y, 8.2, 0xb4b8b2);
    canto('der', 12.75, 13.38, y, 49.72, 0xb9c4c4);

    // left side: same scheme
    canto('izq', 0.7, 3.0, y, 1.0, g(10, j));
    canto('izq', 4.4, 5.35, y, 1.0, g(4, j));
    canto('izq', 5.9, 7.5, y, 1.0, g(1, j));
    canto('izq', 8.27, 10.7, y, 0.5, g(6, j));
    canto('frente', 0.51, 0.98, y, 8.2, 0xb4b8b2);

    // back
    for (let k = 0; k < atras.length; k++) {
      ventana('fondo', atras[k][0] + 0.1, atras[k][1] - 0.1, y + 0.9, y + 2.4, 13.72, { vidrio: g(k + 3, j), marco: MARCO });
    }
    const chicas = [[7, 8.6], [17.5, 19.1], [23.7, 25.4], [29, 30.6], [38.2, 39.8], [41.6, 43.2]];
    for (let k = 0; k < chicas.length; k++) canto('fondo', chicas[k][0], chicas[k][1], y, 13.4, g(k, j));
  }

  // ---------- Roof ----------
  const pre = (x0, x1, z0, z1) => {
    caja(x0, x1, TOP, PAR, z0, z1, 'ladrillo', BR);
    caja(x0, x1, PAR, PAR + 0.08, z0, z1, 'concreto', CON);
  };
  pre(27, 49.2, 1.2, 1.4);
  pre(1.0, 22.1, 1.2, 1.4);
  pre(22.1, 27, 2.75, 2.95);
  pre(1.0, 49.2, 13.2, 13.4);
  pre(49.0, 49.2, 1.4, 13.2);
  pre(1.0, 1.2, 1.4, 13.2);
  pre(27, 27.2, 1.4, 2.95);
  pre(21.9, 22.1, 1.4, 2.95);
  techo(1.2, 21.9, 1.4, 13.2, TOP + 0.03, 'concreto', 0x86827b);
  techo(27.2, 49.0, 1.4, 13.2, TOP + 0.03, 'concreto', 0x86827b);
  techo(21.9, 27.2, 2.95, 13.2, TOP + 0.03, 'concreto', 0x86827b);
  baranda('der', 1.5, 13.1, PAR + 0.08, 49.1, { alto: 0.9, color: 0xd5d6d2, vidrio: 0xaebabc });
  baranda('frente', 44.4, 49.0, PAR + 0.08, 1.3, { alto: 0.9, color: 0xd5d6d2, vidrio: 0xaebabc });
  for (const x of [8, 34]) {
    caja(x, x + 8, TOP, TOP + 2.9, 5, 10.5, 'ladrillo', BR3);
    caja(x - 0.12, x + 8.12, TOP + 2.9, TOP + 3.1, 4.88, 10.62, 'concreto', CON);
    ventana('frente', x + 1, x + 2.6, TOP + 1.2, TOP + 2.2, 5, { vidrio: 0x6f7d83, marco: MARCO });
    pano('der', 6.5, 7.5, TOP + 0.05, TOP + 2.1, x + 8.02, 'metal', 0x55524e);
  }

  // ---------- Base and ground floor ----------
  const P = 1.3, ZG = 1.8, XG = 48.2;
  caja(0.8, 48.5, 0, P - 0.01, 0.65, 13.4, 'ladrillo', BR3);
  caja(27, XG, P - 0.01, F0, ZG, 13.2, 'ladrillo', BR);
  caja(22.1, 27, P - 0.01, F0, 3.5, 13.2, 'ladrillo', BR);
  caja(1.4, 22.1, P - 0.01, F0, ZG, 13.2, 'ladrillo', BR);

  // wraparound corner steps
  for (let i = 0; i < 8; i++) {
    caja(42.6, 49.75 - 0.15 * i, 0, 0.1625 * (i + 1), -1.4 + 0.26 * i, 9, 'ladrillo', i % 2 ? 0x94543f : 0xa4644c);
  }
  // lobby steps
  for (let i = 0; i < 8; i++) {
    caja(22.8, 26.8, 0, 0.1625 * (i + 1), -1.4 + 0.26 * i, 0.9, 'ladrillo', i % 2 ? 0x94543f : 0xa4644c);
  }
  // planters with hedges
  const jardinera = (x0, x1, z0, z1, h) => {
    caja(x0, x1, 0, h, z0, z1, 'ladrillo', BR);
    caja(x0 - 0.02, x1 + 0.02, 0, 0.3, z0 - 0.03, z1, 'concreto', 0x8c877e);
    caja(x0 + 0.2, x1 - 0.2, h, h + 0.28, z0 + 0.2, z1 - 0.2, 'liso', 0x5d6b43);
  };
  jardinera(26.8, 34.6, -1.2, 0.66, 1.65);
  jardinera(34.65, 42.6, -1.2, 0.66, 1.65);
  jardinera(12, 22.8, -1.2, 0.66, 1.65);
  jardinera(1.0, 11.95, -1.0, 0.66, 1.65);
  caja(48.4, 49.76, 0, 1.75, 8.9, 13.5, 'ladrillo', BR);
  caja(48.6, 49.56, 1.75, 2.05, 9.1, 13.3, 'liso', 0x5d6b43);
  pano('der', 11.6, 12.3, 0.45, 1.0, 49.775, 'metal', 0x2d2a28);
  for (const x of [30.5, 38.4, 17]) pano('frente', x, x + 0.5, 0.5, 0.9, -1.22, 'metal', 0x2d2a28);

  // stair handrails
  const pasamanos = (x) => {
    for (let k = 0; k < 4; k++) {
      const z = -1.3 + k * 0.56, y = 0.16 + k * 0.35;
      caja(x, x + 0.05, 0, y + 0.95, z, z + 0.05, 'metal', 0xc9cac8);
    }
    for (const d of [0.35, 0.65, 0.92]) {
      cuad([x + 0.025, 0.16 + d, -1.3], [x + 0.025, 1.21 + d, 0.43], [x + 0.025, 1.26 + d, 0.43], [x + 0.025, 0.21 + d, -1.3], 'metal', 0xc9cac8);
    }
  };
  pasamanos(44.4); pasamanos(47.9); pasamanos(23.0); pasamanos(26.5);

  // Cooservunal shopfronts
  const bloque = (c, a0, a1, y0, y1, p, d, mat, col) => {
    if (c === 'frente') caja(a0, a1, y0, y1, p - d, p + 0.02, mat, col);
    else caja(p - 0.02, p + d, y0, y1, a0, a1, mat, col);
  };
  const tienda = (c, a0, a1, p, puerta, blanco) => {
    const w = a1 - a0, m = (a0 + a1) / 2;
    ventana(c, a0, a1, P + 0.02, 5.0, p, { vidrio: 0x39434a, marco: MARCO });
    if (blanco) pano(c, a0 + 0.07, a1 - 0.07, 4.45, 4.93, fuera(c, p, 0.07), 'liso', 0xd9d9de);
    pano(c, a0 + 0.07, a1 - 0.07, P + 0.1, 3.5, fuera(c, p, 0.07), 'liso', 0xbfdbdc);
    // green, yellow and orange waves
    const cols = [0x8fbf6a, 0xd9cf6b, 0xd99a55];
    const n = 10;
    for (let k = 0; k < 3; k++) {
      const f = (t) => 2.5 + 0.38 * Math.sin(t * 6.28 + k * 0.5) - k * 0.1;
      const e = (t) => 0.07 + 0.09 * Math.abs(Math.cos(t * 6.28 + k));
      for (let i = 0; i < n; i++) {
        const t0 = i / n, t1 = (i + 1) / n;
        const b0 = a0 + 0.1 + (w - 0.2) * t0, b1 = a0 + 0.1 + (w - 0.2) * t1, d = 0.08 + k * 0.008;
        cuad(pt(c, b0, f(t0) - e(t0), p, d), pt(c, b1, f(t1) - e(t1), p, d), pt(c, b1, f(t1) + e(t1), p, d), pt(c, b0, f(t0) + e(t0), p, d), 'liso', cols[k]);
      }
    }
    if (puerta) {
      pano(c, m - 0.8, m + 0.8, P + 0.05, 3.5, fuera(c, p, 0.11), 'vidrio', 0x8d857b);
      pano(c, m - 0.03, m + 0.03, P + 0.05, 3.5, fuera(c, p, 0.12), 'metal', MARCO);
      pano(c, m + 0.12, m + 0.17, 2.1, 2.8, fuera(c, p, 0.125), 'metal', 0xd0d0cc);
      aviso(c, a0 + 0.12, m - 0.85, 1.5, 1.8, fuera(c, p, 0.12), 'cooservunal', { fondo: 0xbfdbdc, tinta: 0x26302c });
    } else {
      pano(c, m - 0.02, m + 0.02, P + 0.1, 3.5, fuera(c, p, 0.11), 'metal', 0x7f9294);
      aviso(c, a1 - w * 0.48, a1 - 0.15, 1.55, 1.9, fuera(c, p, 0.12), 'cooservunal', { fondo: 0xbfdbdc, tinta: 0x26302c });
    }
    // sign box, lettering and logo
    bloque(c, a0, a1, 3.5, 4.45, p, 0.16, 'liso', 0xe6e6e2);
    const s = fuera(c, p, 0.18), l = a0 + 0.12;
    aviso(c, a0 + 0.75, a1 - 0.08, 3.86, 4.4, s, 'cooservunal', { fondo: 0xe6e6e2, tinta: 0x25231f });
    aviso(c, a0 + 0.75, a1 - 0.08, 3.56, 3.84, s, 'Fuerza cooperativa y social', { fondo: 0xe6e6e2, tinta: 0x4a4741 });
    pano(c, l, l + 0.12, 3.75, 4.08, s, 'liso', 0xd8532c);
    pano(c, l + 0.4, l + 0.52, 3.75, 4.08, s, 'liso', 0xd8532c);
    pano(c, l, l + 0.52, 3.64, 3.76, s, 'liso', 0xd8532c);
    cuad(pt(c, l + 0.26, 3.82, p, 0.185), pt(c, l + 0.42, 4.04, p, 0.185), pt(c, l + 0.26, 4.36, p, 0.185), pt(c, l + 0.1, 4.04, p, 0.185), 'liso', 0x4c9a3f);
  };
  tienda('frente', 43.0, 46.9, ZG, true, false);
  tienda('der', 3.0, 7.1, XG, false, true);
  tienda('der', 7.7, 10.6, XG, false, false);

  // neighbouring office shopfront
  ventana('frente', 38.7, 42.4, P + 0.02, 5.0, ZG, { vidrio: 0x46525a, marco: MARCO, nx: 3, ny: 2 });
  bloque('frente', 38.8, 41.2, 3.4, 4.2, ZG, 0.16, 'liso', 0xdedee2);
  aviso('frente', 38.85, 41.15, 3.45, 4.15, ZG - 0.18, '& inversiones', { fondo: 0xe4e4e8, tinta: 0x46366f });
  pano('frente', 41.4, 41.9, 1.7, 3.3, ZG - 0.09, 'liso', 0xd9dde0);
  // remaining glazing between brick piers
  for (const v of [[34.6, 38.1], [30.6, 34.0], [17.6, 21.2], [13.4, 17.0], [9.2, 12.8], [5.6, 8.6], [2.0, 5.0]]) {
    ventana('frente', v[0], v[1], P + 0.02, 4.9, ZG, { vidrio: 0x56666c, marco: MARCO, nx: 2 });
  }
  bloque('frente', 13.6, 16.8, 3.7, 4.4, ZG, 0.14, 'liso', 0x2c2a2b);
  // lobby entrance in the recess
  ventana('frente', 22.7, 26.4, P + 0.02, 4.7, 3.5, { vidrio: 0x4c5a60, marco: MARCO, nx: 4, ny: 2 });

  // side and back of the ground floor
  for (const z of [3, 7, 10.4]) ventana('izq', z, z + 2, 2.3, 4.3, 1.4, { vidrio: 0x66757b, marco: MARCO });
  for (let k = 0; k < 9; k++) {
    const x = 3 + k * 5;
    ventana('fondo', x, x + 2.2, 2.6, 4.3, 13.2, { vidrio: 0x66757b, marco: MARCO });
  }
  pano('der', 11.4, 12.5, 2.1, 4.0, XG + 0.02, 'metal', 0x6b6661);

  // fascia lamps and corner camera
  for (const x of [30.2, 41.2, 19.7]) {
    const zf = x > 40 ? 0.5 : 0.66;
    caja(x, x + 0.08, F0 + 0.35, F0 + 0.43, -0.7, zf + 0.02, 'metal', 0x34312f);
    caja(x - 0.12, x + 0.2, F0 + 0.32, F0 + 0.46, -1.1, -0.65, 'metal', 0x34312f);
  }
  caja(48.75, 48.95, F0 + 0.45, F0 + 0.75, -0.1, 0.22, 'liso', 0xdcdcd8);
}
