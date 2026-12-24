export const medidas = { ancho: 13.8, fondo: 106.0, alto: 7.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdcdcd8, LISO = 0xe6e5e0, TEJA = 0xa9694c, TEJA2 = 0xbd8060, MUSGO = 0x77604e, MUSGO2 = 0x92694f;
  const NEGRO = 0x1d1e20, VIDRIO = 0x4a5358, MADERA = 0x6b4a33;

  // height of a roof profile at a given x
  function alturaEn(perfil, x){
    for (let i = 0; i < perfil.length - 1; i++) {
      const a = perfil[i], b = perfil[i + 1];
      if (x >= a[0] && x <= b[0]) return a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]);
    }
    return perfil[perfil.length - 1][1];
  }

  // gabled volume: rendered walls following the profile, plus a tiled roof
  function volumen(perfil, z0, z1, vuelo, voladoF, voladoB, paso){
    const n = perfil.length;
    const xi = perfil[0][0] + vuelo, xd = perfil[n - 1][0] - vuelo;
    const pts = [[xi, alturaEn(perfil, xi)]];
    for (let i = 1; i < n - 1; i++) pts.push(perfil[i]);
    pts.push([xd, alturaEn(perfil, xd)]);
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      for (const z of [z0, z1]) {
        cuad([a[0], 0, z], [b[0], 0, z], [b[0], b[1] - 0.08, z], [a[0], a[1] - 0.08, z], 'concreto', BLANCO);
      }
    }
    pano('izq', z0, z1, 0, pts[0][1] - 0.08, xi, 'concreto', BLANCO);
    pano('der', z0, z1, 0, pts[pts.length - 1][1] - 0.08, xd, 'concreto', BLANCO);

    const r0 = z0 - voladoF, r1 = z1 + voladoB;
    for (let i = 0; i < n - 1; i++) {
      const a = perfil[i], b = perfil[i + 1];
      cuad([a[0], a[1], r0], [b[0], b[1], r0], [b[0], b[1], r1], [a[0], a[1], r1], 'liso', TEJA);
      cuad([a[0], a[1] - 0.16, r0], [b[0], b[1] - 0.16, r0], [b[0], b[1] - 0.16, r1], [a[0], a[1] - 0.16, r1], 'liso', MUSGO);
      // rows of curved tiles running down the slope
      const filas = Math.floor((r1 - r0) / paso);
      const w = (r1 - r0) / filas;
      for (let k = 0; k < filas; k++) {
        const z = r0 + k * w, zm = z + w * 0.3, zf = z + w * 0.6;
        const c = k % 3 === 0 ? TEJA2 : TEJA;
        cuad([a[0], a[1], z], [b[0], b[1], z], [b[0], b[1] + 0.07, zm], [a[0], a[1] + 0.07, zm], 'liso', c);
        cuad([a[0], a[1] + 0.07, zm], [b[0], b[1] + 0.07, zm], [b[0], b[1], zf], [a[0], a[1], zf], 'liso', c);
      }
      // weathered tile edge on both gables
      const m = Math.max(1, Math.round((b[0] - a[0]) / 0.38));
      for (let k = 0; k < m; k++) {
        const t0 = k / m, t1 = (k + 1) / m;
        const xa = a[0] + (b[0] - a[0]) * t0, xb = a[0] + (b[0] - a[0]) * t1;
        const ya = a[1] + (b[1] - a[1]) * t0, yb = a[1] + (b[1] - a[1]) * t1;
        const c = k % 2 ? MUSGO : MUSGO2;
        for (const z of [r0, r1]) {
          cuad([xa, ya - 0.16, z], [xb, yb - 0.16, z], [xb, yb + 0.06, z], [xa, ya + 0.09, z], 'liso', c);
        }
        cuad([xa, ya + 0.09, r0], [xb, yb + 0.06, r0], [xb, yb + 0.06, r0 + 0.24], [xa, ya + 0.09, r0 + 0.24], 'liso', c);
      }
    }
    // eave fascias
    pano('izq', r0, r1, perfil[0][1] - 0.16, perfil[0][1], perfil[0][0], 'liso', MUSGO);
    pano('der', r0, r1, perfil[n - 1][1] - 0.16, perfil[n - 1][1], perfil[n - 1][0], 'liso', MUSGO);
  }

  // ---------- main house: asymmetric gable with a concave right slope ----------
  const D = 16;
  const P = [[0, 4.7], [6.4, 7.8], [9.2, 6.1], [10.85, 5.05], [12.2, 4.5], [13.8, 4.1]];
  caja(0.35, 13.45, 0, 3.8, 0.1, D - 0.1, 'concreto', BLANCO);
  volumen(P, 0, D, 0.25, 0.2, 0.2, 0.36);
  caja(6.27, 6.53, 7.68, 7.93, -0.24, D + 0.22, 'liso', MUSGO);

  // ---------- lower rear wing ----------
  const E = 25;
  const Q = [[2, 3.4], [6.4, 5.3], [11, 3.4]];
  caja(2.35, 10.65, 0, 3.1, D - 0.1, E - 0.1, 'concreto', BLANCO);
  volumen(Q, D, E, 0.25, 0, 0.2, 0.42);
  caja(6.29, 6.51, 5.2, 5.42, D, E + 0.2, 'liso', MUSGO);

  // ---------- low single-storey wings running to the back of the lot ----------
  const F = 105.8;
  const alas = [
    { z0: E, z1: 52, ye: 2.8, yc: 4.0, vf: 0, vb: 0.2 },
    { z0: 52, z1: 79, ye: 2.6, yc: 3.7, vf: 0, vb: 0 },
    { z0: 79, z1: F, ye: 2.8, yc: 4.0, vf: 0.2, vb: 0.2 }
  ];
  for (const s of alas) {
    caja(4.55, 9.05, 0, 2.4, s.z0 - 0.1, s.z1 - 0.1, 'concreto', BLANCO);
    volumen([[4.2, s.ye], [6.8, s.yc], [9.4, s.ye]], s.z0, s.z1, 0.25, s.vf, s.vb, 0.6);
    caja(6.69, 6.91, s.yc - 0.1, s.yc + 0.12, s.z0 - s.vf, s.z1 + s.vb, 'liso', MUSGO);
    for (let k = 0; k < 5; k++) {
      const z = s.z0 + 2.0 + k * 5.4;
      ventana('izq', z, z + 1.5, 1.0, 2.2, 4.45, {vidrio: VIDRIO, marco: NEGRO, nx: 2});
      ventana('der', z, z + 1.5, 1.0, 2.2, 9.15, {vidrio: VIDRIO, marco: NEGRO, nx: 2});
    }
  }

  // ---------- large barred window in its white projecting surround ----------
  const zv = -0.28;
  caja(3.72, 7.28, 1.55, 4.2, zv, 0.05, 'liso', LISO);
  caja(3.62, 7.38, 1.45, 1.6, -0.38, 0.05, 'liso', LISO);
  const vx0 = 3.98, vx1 = 7.0, vy0 = 1.85, vy1 = 4.05;
  ventana('frente', vx0, vx1, vy0, vy1, zv, {vidrio: VIDRIO, marco: NEGRO, grosor: 0.13, saliente: 0.08, nx: 3, ny: 1});
  // diamond-pattern grille
  const gx0 = vx0 + 0.1, gx1 = vx1 - 0.1, gy0 = vy0 + 0.1, gy1 = vy1 - 0.1;
  const pend = 1.65, alcance = (gy1 - gy0) / pend, zg = zv - 0.075, gr = 0.03;
  for (let k = 0; k < 17; k++) {
    const c = gx0 - alcance + 0.12 + k * 0.265;
    const xa = Math.max(c, gx0), xb = Math.min(c + alcance, gx1 - gr);
    if (xb - xa > 0.05) {
      const ya = gy0 + (xa - c) * pend, yb = gy0 + (xb - c) * pend;
      cuad([xa, ya, zg], [xa + gr, ya, zg], [xb + gr, yb, zg], [xb, yb, zg], 'liso', 0xd6d6d0);
      cuad([xa, gy0 + gy1 - ya, zg], [xa + gr, gy0 + gy1 - ya, zg], [xb + gr, gy0 + gy1 - yb, zg], [xb, gy0 + gy1 - yb, zg], 'liso', 0xd6d6d0);
    }
  }

  // small tiled canopy above the window
  function tejadillo(x0, x1, yb, ya, zf){
    inclinado(x0, x1, yb, zf, ya, 0, 'liso', MUSGO);
    cuad([x0, yb - 0.08, zf], [x1, yb - 0.08, zf], [x1, yb - 0.08, 0], [x0, yb - 0.08, 0], 'liso', MUSGO);
    pano('frente', x0, x1, yb - 0.08, yb, zf, 'liso', MUSGO);
    const n = Math.round((x1 - x0) / 0.24), w = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      const a = x0 + i * w, b = a + w * 0.78, m = (a + b) / 2;
      const c = i % 3 === 1 ? TEJA2 : (i % 3 === 2 ? MUSGO2 : TEJA);
      cuad([a, yb, zf], [m, yb + 0.12, zf], [m, ya + 0.12, 0], [a, ya, 0], 'liso', c);
      cuad([m, yb + 0.12, zf], [b, yb, zf], [b, ya, 0], [m, ya + 0.12, 0], 'liso', c);
      cuad([a, yb - 0.04, zf - 0.01], [b, yb - 0.04, zf - 0.01], [m + 0.03, yb + 0.12, zf - 0.01], [m - 0.03, yb + 0.12, zf - 0.01], 'liso', c);
    }
  }
  tejadillo(3.8, 7.25, 4.2, 4.5, -0.72);

  // ---------- small gabled entrance porch ----------
  const px0 = 0.3, px1 = 3.85, pm = 2.1, pe = 2.15, pc = 3.0, pz = -1.2;
  caja(px0 + 0.3, px1 - 0.3, 0, 2.1, pz + 0.05, 0.05, 'concreto', BLANCO);
  const pw0 = px0 + 0.25, pw1 = px1 - 0.25, pwy = pe + 0.05;
  cuad([pw0, 0, pz], [pm, 0, pz], [pm, pc - 0.05, pz], [pw0, pwy, pz], 'concreto', BLANCO);
  cuad([pm, 0, pz], [pw1, 0, pz], [pw1, pwy, pz], [pm, pc - 0.05, pz], 'concreto', BLANCO);
  pano('izq', pz, 0, 0, pwy, pw0, 'concreto', BLANCO);
  pano('der', pz, 0, 0, pwy, pw1, 'concreto', BLANCO);
  const lados = [[px0, pe, pm, pc], [pm, pc, px1, pe]];
  for (const s of lados) {
    const xa = s[0], ya = s[1], xb = s[2], yb = s[3];
    cuad([xa, ya, -1.42], [xb, yb, -1.42], [xb, yb, 0], [xa, ya, 0], 'liso', TEJA);
    for (let k = 0; k < 5; k++) {
      const z = -1.42 + k * 0.284;
      cuad([xa, ya, z], [xb, yb, z], [xb, yb + 0.08, z + 0.1], [xa, ya + 0.08, z + 0.1], 'liso', TEJA2);
      cuad([xa, ya + 0.08, z + 0.1], [xb, yb + 0.08, z + 0.1], [xb, yb, z + 0.2], [xa, ya, z + 0.2], 'liso', TEJA);
    }
    for (let k = 0; k < 5; k++) {
      const t0 = k / 5, t1 = (k + 1) / 5;
      const x0 = xa + (xb - xa) * t0, x1 = xa + (xb - xa) * t1;
      const y0 = ya + (yb - ya) * t0, y1 = ya + (yb - ya) * t1;
      cuad([x0, y0 - 0.14, -1.43], [x1, y1 - 0.14, -1.43], [x1, y1 + 0.08, -1.43], [x0, y0 + 0.08, -1.43], 'liso', k % 2 ? MUSGO : MUSGO2);
    }
  }
  caja(pm - 0.13, pm + 0.13, pc - 0.08, pc + 0.17, -1.46, 0, 'liso', MUSGO);
  // timber door
  caja(1.5, 2.7, 0, 2.12, pz - 0.05, pz + 0.06, 'liso', 0x3f2d22);
  caja(1.58, 2.08, 0.05, 2.04, pz - 0.09, pz, 'liso', MADERA);
  caja(2.12, 2.62, 0.05, 2.04, pz - 0.09, pz, 'liso', MADERA);
  caja(2.15, 2.19, 0.95, 1.15, pz - 0.13, pz - 0.05, 'metal', 0xb0a080);

  // ---------- facade details ----------
  aviso('frente', 2.96, 3.68, 2.98, 3.4, -0.03, 'PELIGRO CERCA ELECTRICA', {fondo: 0xf2c51d, tinta: 0xa32018});
  caja(2.96, 3.68, 2.98, 3.4, -0.025, 0.02, 'metal', 0xd8b020);
  caja(9.14, 9.27, 4.98, 5.11, -0.04, 0.05, 'metal', NEGRO);
  caja(0.13, 0.26, 0, 4.62, 0.12, 0.24, 'metal', 0x3b3a38);
  caja(13.54, 13.65, 0, 4.05, 0.12, 0.23, 'metal', 0xc8c8c4);

  // ---------- left side ----------
  const vl = [[2.6, 3.9], [7.0, 8.3], [11.4, 12.7]];
  for (const v of vl) {
    ventana('izq', v[0], v[1], 1.9, 3.5, 0.25, {vidrio: VIDRIO, marco: NEGRO, nx: 2, ny: 2});
    caja(0.12, 0.27, 1.76, 1.88, v[0] - 0.1, v[1] + 0.1, 'liso', LISO);
    for (let k = 1; k < 7; k++) {
      const z = v[0] + (v[1] - v[0]) * k / 7;
      caja(0.17, 0.2, 1.88, 3.52, z - 0.012, z + 0.012, 'metal', NEGRO);
    }
  }

  // ---------- right side: mostly blank party wall ----------
  ventana('der', 6.0, 7.2, 2.0, 3.2, 13.55, {vidrio: VIDRIO, marco: NEGRO, nx: 2});
  ventana('der', 11.0, 12.2, 2.0, 3.2, 13.55, {vidrio: VIDRIO, marco: NEGRO, nx: 2});

  // ---------- rear ----------
  ventana('fondo', 2.6, 3.9, 1.0, 2.5, E, {vidrio: VIDRIO, marco: NEGRO, nx: 2});
  ventana('fondo', 9.55, 10.5, 1.0, 2.5, E, {vidrio: VIDRIO, marco: NEGRO, nx: 2});
  ventana('fondo', 11.4, 13.0, 1.0, 2.5, D, {vidrio: VIDRIO, marco: NEGRO, nx: 2});
  ventana('izq', 19.0, 20.6, 1.1, 2.5, 2.25, {vidrio: VIDRIO, marco: NEGRO, nx: 2});
  ventana('der', 19.0, 20.6, 1.1, 2.5, 10.75, {vidrio: VIDRIO, marco: NEGRO, nx: 2});
  // back gable of the last wing
  caja(6.3, 7.3, 0, 2.2, F - 0.05, F + 0.06, 'liso', MADERA);
  ventana('fondo', 4.8, 5.9, 1.0, 2.2, F, {vidrio: VIDRIO, marco: NEGRO, nx: 2});
  ventana('fondo', 7.7, 8.8, 1.0, 2.2, F, {vidrio: VIDRIO, marco: NEGRO, nx: 2});

  // ---------- chimney on the left slope ----------
  caja(1.3, 2.2, 4.9, 6.7, 5.0, 5.9, 'concreto', BLANCO);
  caja(1.2, 2.3, 6.7, 6.85, 4.9, 6.0, 'liso', 0x6d6a58);

  // ---------- satellite dish ----------
  caja(2.57, 2.63, 5.7, 6.6, 2.42, 2.48, 'metal', 0x77797a);
  const cx = 2.6, cy = 6.5, cz = 2.41, R = 0.42;
  const disco = [];
  for (let i = 0; i < 12; i++) {
    const t = i * Math.PI / 6;
    disco.push([cx + R * Math.cos(t), cy + R * 0.85 * Math.sin(t), cz + R * 0.5 * Math.sin(t)]);
  }
  for (let i = 0; i < 12; i += 2) {
    cuad([cx, cy, cz], disco[i], disco[i + 1], disco[(i + 2) % 12], 'metal', 0xa9adae);
  }
  cuad([cx - 0.015, cy, cz], [cx + 0.015, cy, cz], [cx + 0.015, cy + 0.2, cz - 0.4], [cx - 0.015, cy + 0.2, cz - 0.4], 'metal', 0x55585a);
  caja(cx - 0.05, cx + 0.05, cy + 0.15, cy + 0.25, cz - 0.46, cz - 0.38, 'metal', 0x3c3e40);
}
