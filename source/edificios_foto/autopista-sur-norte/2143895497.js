export const medidas = { ancho: 20.6, fondo: 64.1, alto: 13.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa3694c, BR2 = 0x98604a, BD = 0x7c4a3a, SILL = 0x6e3c30, COP = 0x72503f;
  const MARCO = 0x3a2c27, GL = 0x8d9b9a, GD = 0x56636a, NEGRO = 0x24211f, ROOF = 0x77706a;
  const Y0 = 2.3, YT = 12.0, YR = 11.4;
  const sills = [3.5, 6.3, 9.1], H = 1.65;

  // ---------- helpers for oblique walls ----------
  // lado = 1: outward is to the left of the wall; lado = -1: outward to the right
  function muro(ax, az, bx, bz, lado) {
    const L = Math.hypot(bx - ax, bz - az);
    const dx = (bx - ax) / L, dz = (bz - az) / L;
    const nx = -dz * lado, nz = dx * lado;
    const P = (s, y, o) => [ax + dx * s + nx * o, y, az + dz * s + nz * o];
    const q = (s0, s1, y0, y1, o, mat, col) =>
      cuad(P(s0, y0, o), P(s1, y0, o), P(s1, y1, o), P(s0, y1, o), mat, col);
    const h = (s0, s1, y, o0, o1, mat, col) =>
      cuad(P(s0, y, o0), P(s1, y, o0), P(s1, y, o1), P(s0, y, o1), mat, col);
    return { L, q, h };
  }
  function ventObl(m, s0, s1, y0, y1, divs, col) {
    m.q(s0, s1, y0, y1, 0.03, 'vidrio', col);
    const g = 0.07, o = 0.06;
    m.q(s0, s1, y0, y0 + g, o, 'metal', MARCO);
    m.q(s0, s1, y1 - g, y1, o, 'metal', MARCO);
    m.q(s0, s0 + g, y0, y1, o, 'metal', MARCO);
    m.q(s1 - g, s1, y0, y1, o, 'metal', MARCO);
    for (const d of divs) {
      const c = s0 + (s1 - s0) * d;
      m.q(c - 0.04, c + 0.04, y0, y1, o, 'metal', MARCO);
    }
    m.q(s0 - 0.08, s1 + 0.08, y0 - 0.16, y0, 0.1, 'ladrillo', SILL);
    m.h(s0 - 0.08, s1 + 0.08, y0, 0, 0.1, 'ladrillo', SILL);
    m.h(s0 - 0.08, s1 + 0.08, y0 - 0.16, 0, 0.1, 'ladrillo', SILL);
  }
  function remate(m) {
    m.q(0, m.L, YT - 0.14, YT + 0.04, 0.04, 'ladrillo', COP);
    m.h(0, m.L, YT + 0.04, -0.26, 0.04, 'ladrillo', COP);
    m.q(0, m.L, YR, YT + 0.04, -0.26, 'ladrillo', BR2);
  }

  // ---------- main body: rows [z, left x, right x] ----------
  const XR = 18.8, XN = 17.3;
  const filas = [
    [1.7, 4.4, 16.2], [4.3, 4.4, XR], [5, 4.4, XR],
    [5, 3.9, XN], [7, 3.9, XN], [7, 3.9, XR],
    [10.05, 3.9, XR], [10.05, 8.2, XR],
    [17, 5.7, XR], [19.5, 6.62, XR], [19.5, 6.62, XN], [21.5, 7.35, XN], [21.5, 7.35, XR],
    [24.3, 8.35, XR], [26.1, 4.3, XR], [34, 4.3, XR], [34, 4.3, XN], [36, 4.3, XN], [36, 4.3, XR],
    [38, 4.3, XR], [47.1, 5.7, XR], [48.5, 6.23, XR], [48.5, 6.23, XN], [50.5, 6.98, XN], [50.5, 6.98, XR],
    [54.3, 8.4, XR], [54.3, 0.3, XR], [63.9, 0.3, XR]
  ];
  for (let i = 0; i < filas.length - 1; i++) {
    const [z0, l0, r0] = filas[i], [z1, l1, r1] = filas[i + 1];
    if (z0 !== z1) {
      cuad([l0, YR, z0], [r0, YR, z0], [r1, YR, z1], [l1, YR, z1], 'concreto', ROOF);
      cuad([l0, Y0, z0], [r0, Y0, z0], [r1, Y0, z1], [l1, Y0, z1], 'concreto', 0x6b5a50);
    }
    if (z0 !== z1 || l0 !== l1) {
      const m = muro(l0, z0, l1, z1, 1);
      m.q(0, m.L, Y0, YT, 0, 'ladrillo', BR2);
      remate(m);
    }
    if (z0 !== z1 || r0 !== r1) {
      const m = muro(r0, z0, r1, z1, -1);
      m.q(0, m.L, Y0, YT, 0, 'ladrillo', BR);
      remate(m);
    }
  }
  pano('frente', 4.4, 16.2, Y0, YT, 1.7, 'ladrillo', BR);
  caja(7, 15.1, YT - 0.14, YT + 0.04, 1.65, 1.95, 'ladrillo', COP);
  pano('fondo', 0.3, XR, Y0, YT, 63.9, 'ladrillo', BR);
  caja(0.3, XR, YT - 0.14, YT + 0.04, 63.65, 63.94, 'ladrillo', COP);

  // ---------- recessed semi-basement ----------
  const base = [
    [2.9, 5, 15.5], [4.6, 5, 16.9], [10.05, 5, 16.9], [10.05, 8.2, 16.9],
    [17, 5.7, 16.9], [24.3, 8.35, 16.9], [26.1, 4.3, 16.9], [38, 4.3, 16.9],
    [47.1, 5.7, 16.9], [54.3, 8.4, 16.9], [54.3, 0.3, 16.9], [63.9, 0.3, 16.9]
  ];
  for (let i = 0; i < base.length - 1; i++) {
    const [z0, l0, r0] = base[i], [z1, l1, r1] = base[i + 1];
    cuad([l0, 0, z0], [l1, 0, z1], [l1, Y0, z1], [l0, Y0, z0], 'ladrillo', BD);
    if (z0 !== z1) cuad([r0, 0, z0], [r1, 0, z1], [r1, Y0, z1], [r0, Y0, z0], 'ladrillo', BD);
  }
  pano('frente', 5, 15.5, 0, Y0, 2.9, 'ladrillo', BD);
  pano('fondo', 0.3, 16.9, 0, Y0, 63.9, 'ladrillo', BD);
  caja(16.9, XR, 0, Y0, 63.3, 63.9, 'ladrillo', BD);
  ventana('frente', 8.4, 9.4, 1.15, 1.95, 2.9, { vidrio: 0x39434d, marco: MARCO, nx: 2 });
  ventana('frente', 10.2, 11.2, 1.15, 1.95, 2.9, { vidrio: 0x39434d, marco: MARCO, nx: 2 });
  for (let z = 8.5; z < 62; z += 6) {
    ventana('der', z, z + 1.3, 1.15, 1.95, 16.9, { vidrio: 0x39434d, marco: MARCO, nx: 2 });
  }

  // paved ground of the lot
  caja(0.15, 19.3, 0, 0.07, 0, 10, 'concreto', 0x7d786f);
  caja(8.5, 19.3, 0, 0.07, 10, 63.9, 'concreto', 0x7d786f);

  // ---------- main facade ----------
  // left pier with the small windows
  caja(4.37, 7, Y0, 12.3, 1.3, 4.5, 'ladrillo', BR);
  caja(4.33, 7.04, 12.3, 12.4, 1.26, 4.54, 'ladrillo', COP);
  // intermediate pier
  caja(12.45, 13.5, Y0, 12.2, 1.3, 2.4, 'ladrillo', BR);
  caja(12.41, 13.54, 12.2, 12.3, 1.26, 2.44, 'ladrillo', COP);
  for (let k = 0; k < 3; k++) {
    const y = sills[k], t = y + H, g = k === 0 ? 0x66716f : GL;
    // small window
    ventana('frente', 5.35, 6.0, y + 0.4, t, 1.3, { vidrio: GD, marco: MARCO });
    caja(5.27, 6.08, y + 0.24, y + 0.4, 1.17, 1.32, 'ladrillo', SILL);
    // wide window: big pane, narrow, post, narrow, big pane
    ventana('frente', 7.1, 9.2, y, t, 1.7, { vidrio: g, marco: MARCO });
    ventana('frente', 9.2, 9.6, y, t, 1.7, { vidrio: GD, marco: MARCO });
    caja(9.6, 9.8, y, t, 1.6, 1.72, 'metal', 0x4d3a32);
    ventana('frente', 9.8, 10.2, y, t, 1.7, { vidrio: GD, marco: MARCO });
    ventana('frente', 10.2, 12.35, y, t, 1.7, { vidrio: k === 0 ? 0x454d50 : 0x9fadab, marco: MARCO });
    caja(7, 12.45, y - 0.18, y, 1.5, 1.72, 'ladrillo', SILL);
    // narrow window beside the chimney
    ventana('frente', 13.65, 14.95, y, t, 1.7, { vidrio: 0x74827f, marco: MARCO, nx: 2 });
    caja(13.5, 15.1, y - 0.18, y, 1.52, 1.72, 'ladrillo', SILL);
  }
  // security bars on the first level
  baranda('frente', 7.15, 12.3, 3.5, 1.58, { alto: 1.6, color: 0xb9b5ab, cada: 0.2 });
  baranda('frente', 13.65, 14.95, 3.5, 1.58, { alto: 1.6, color: 0x4a4643, cada: 0.2 });

  // front chimney
  caja(15.1, 16.25, 2.1, 13.0, 1.2, 2.3, 'ladrillo', BR);
  caja(15.0, 16.35, 13.0, 13.12, 1.1, 2.4, 'ladrillo', COP);
  caja(15.02, 16.33, 13.12, 13.65, 1.12, 2.38, 'ladrillo', BR2);
  pano('frente', 15.27, 16.08, 13.18, 13.53, 1.1, 'liso', NEGRO);
  pano('der', 1.35, 2.15, 13.18, 13.53, 16.35, 'liso', NEGRO);
  pano('izq', 1.35, 2.15, 13.18, 13.53, 15.0, 'liso', NEGRO);
  caja(15.14, 16.21, 13.65, 13.85, 1.24, 2.26, 'ladrillo', COP);

  // chamfered corner with wide windows
  const ch = muro(16.2, 1.7, XR, 4.3, -1);
  for (let k = 0; k < 3; k++) {
    const y = sills[k];
    ventObl(ch, 0.25, ch.L - 0.15, y, y + H, [0.44, 0.52, 0.6], k === 1 ? 0x9aa7a4 : 0x68757a);
  }
  for (let i = 0; i <= 16; i++) {
    const s = 0.35 + i * (ch.L - 0.6) / 16;
    ch.q(s - 0.012, s + 0.012, 3.5, 5.15, 0.09, 'metal', 0x8a857c);
  }

  // ---------- right side: repeated modules ----------
  const mods = [7, 21.5, 36, 50.5];
  for (let j = 0; j < 4; j++) {
    const z = mods[j];
    // projecting piers
    caja(18.6, 18.98, Y0, 12.2, z + 4.0, z + 4.7, 'ladrillo', BR);
    caja(18.56, 19.02, 12.2, 12.3, z + 3.96, z + 4.74, 'ladrillo', COP);
    // chimney
    caja(18.0, 19.0, Y0, 12.9, z + 11.1, z + 12.2, 'ladrillo', BR2);
    caja(17.92, 19.06, 12.9, 13.45, z + 11.02, z + 12.28, 'ladrillo', BR);
    pano('der', z + 11.25, z + 12.05, 12.98, 13.33, 19.07, 'liso', NEGRO);
    pano('frente', 18.1, 18.9, 12.98, 13.33, z + 11.01, 'liso', NEGRO);
    caja(18.0, 19.0, 13.45, 13.6, z + 11.1, z + 12.2, 'ladrillo', COP);
    for (let k = 0; k < 3; k++) {
      const y = sills[k], t = y + H;
      // window in the recess
      ventana('der', z - 1.6, z - 0.4, y, t, XN, { vidrio: GD, marco: MARCO, nx: 2 });
      caja(XN - 0.02, XN + 0.13, y - 0.16, y, z - 1.7, z - 0.3, 'ladrillo', SILL);
      // medium window
      ventana('der', z + 0.8, z + 3.4, y, t, XR, { vidrio: 0x7f8d8d, marco: MARCO, nx: 2 });
      caja(XR - 0.02, XR + 0.14, y - 0.16, y, z + 0.7, z + 3.5, 'ladrillo', SILL);
      // small window
      ventana('der', z + 5.2, z + 5.8, y + 0.4, t, XR, { vidrio: GD, marco: MARCO });
      caja(XR - 0.02, XR + 0.12, y + 0.26, y + 0.4, z + 5.12, z + 5.88, 'ladrillo', SILL);
      // wide window
      ventana('der', z + 6.5, z + 10.6, y, t, XR, { vidrio: GL, marco: MARCO, nx: 4 });
      caja(XR - 0.02, XR + 0.14, y - 0.16, y, z + 6.4, z + 10.7, 'ladrillo', SILL);
    }
    baranda('der', z + 0.85, z + 3.35, 3.5, XR + 0.1, { alto: 1.6, color: 0x8a857c, cada: 0.25 });
  }

  // ---------- left side ----------
  // tall slot window on the blank wall
  ventana('izq', 7.3, 7.75, 6.6, 10.9, 3.9, { vidrio: GD, marco: MARCO, ny: 3 });
  // courtyard walls
  const patios = [
    [8.2, 10.05, 5.7, 17, 2], [5.7, 17, 8.35, 24.3, 2], [8.35, 24.3, 4.3, 26.1, 1],
    [4.3, 26.1, 4.3, 38, 3], [4.3, 38, 5.7, 47.1, 2], [5.7, 47.1, 8.4, 54.3, 2]
  ];
  for (const [ax, az, bx, bz, n] of patios) {
    const m = muro(ax, az, bx, bz, 1), paso = m.L / n;
    for (let i = 0; i < n; i++) {
      const c = paso * (i + 0.5);
      for (let k = 0; k < 3; k++) {
        ventObl(m, c - 1.05, c + 1.05, sills[k], sills[k] + H, [0.5], k === 1 ? GL : 0x6d7a7c);
      }
    }
  }
  // rear wing, front side facing the courtyard
  for (let k = 0; k < 3; k++) {
    for (let i = 0; i < 2; i++) {
      const x = 1.3 + i * 3.4;
      ventana('frente', x, x + 2.2, sills[k], sills[k] + H, 54.3, { vidrio: GL, marco: MARCO, nx: 2 });
    }
  }

  // ---------- back ----------
  rejilla(0.8, 18.3, Y0, 10.7, 5, 3, (a0, a1, y0, y1, i, j) => {
    const y = sills[j], small = i === 2;
    const c = (a0 + a1) / 2, w = small ? 0.45 : 1.25;
    ventana('fondo', c - w, c + w, y, y + H, 63.9, { vidrio: GL, marco: MARCO, nx: small ? 1 : 2 });
    caja(c - w - 0.08, c + w + 0.08, y - 0.16, y, 63.88, 64.02, 'ladrillo', SILL);
  }, { margenX: 0, margenY: 0 });

  // ---------- low annex with glazed terrace, left ----------
  caja(0.15, 5.0, 0, 3.4, 2.8, 10, 'ladrillo', BR2);
  caja(0.1, 4.42, 3.4, 3.55, 2.68, 10.03, 'ladrillo', SILL);
  caja(0.25, 4.4, 3.55, 5.3, 2.9, 10, 'vidrio', 0x4a5354);
  ventana('frente', 0.25, 4.37, 3.55, 5.3, 2.9, { vidrio: 0x59625f, marco: 0x3b3733, nx: 3, ny: 2 });
  ventana('izq', 2.9, 10, 3.55, 5.3, 0.25, { vidrio: 0x59625f, marco: 0x3b3733, nx: 5, ny: 2 });
  caja(0.1, 4.4, 5.3, 5.45, 2.65, 10.03, 'metal', 0x4b4742);
  inclinado(0.12, 4.36, 5.47, 2.7, 5.85, 10, 'metal', 0x8b8a84);
  pano('fondo', 0.12, 3.9, 5.3, 5.85, 10.02, 'metal', 0x4b4742);
  cuad([0.12, 5.45, 2.7], [0.12, 5.45, 10], [0.12, 5.85, 10], [0.12, 5.47, 2.7], 'metal', 0x4b4742);
  ventana('izq', 4.2, 6.2, 1.3, 2.7, 0.15, { vidrio: 0x3c4448, marco: NEGRO, nx: 4 });

  // ---------- front garden wall with iron fence ----------
  caja(0.1, 19.3, 0, 0.95, 0, 0.25, 'ladrillo', BR2);
  caja(0.1, 19.3, 0.95, 1.02, 0, 0.27, 'ladrillo', BD);
  const pil = [0.1, 10.7, 18.8];
  for (const x of pil) {
    caja(x, x + 0.5, 0, 2.5, 0, 0.45, 'ladrillo', BR);
    caja(x, x + 0.5, 2.5, 2.58, 0, 0.47, 'ladrillo', COP);
  }
  baranda('frente', 0.6, 10.7, 1.02, 0.14, { alto: 1.4, color: NEGRO, cada: 0.18 });
  baranda('frente', 11.2, 18.8, 1.02, 0.14, { alto: 1.4, color: NEGRO, cada: 0.18 });
  // left return
  caja(0.1, 0.3, 0, 2.2, 0.45, 2.8, 'ladrillo', BR2);
  // right return along the passage
  caja(19.1, 19.3, 0, 0.95, 0.25, 63.9, 'ladrillo', BR2);
  for (let i = 0; i < 6; i++) {
    const a = 0.45 + i * 10.5, b = Math.min(a + 10.5, 63.9);
    baranda('der', a, b - 0.4, 0.95, 19.2, { alto: 1.4, color: NEGRO, cada: i < 3 ? 0.25 : 0.5 });
    caja(18.95, 19.32, 0, 2.4, b - 0.4, b, 'ladrillo', BR);
  }
}
