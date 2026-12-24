export const medidas = { ancho: 18, fondo: 35.1, alto: 8.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x1f2022, GRIS = 0x45464a, BANDA = 0x3d3734, LAD = 0xb5623f, LADC = 0xc9774f;
  const MADERA = 0x8a5a33, VID = 0x2b3338, NARANJA = 0xe8623a, VERDE = 0x86a878;
  const XR = 17.7, XM = 9;
  const h = (i, j) => ((i * 37 + j * 61 + i * j * 13) % 17) / 17;

  // ---------- Main volumes ----------
  caja(XM, XR, 0, 7.9, 4.4, 26, 'liso', GRIS);
  caja(0, XM, 0, 5.8, 4.0, 26, 'liso', VERDE);
  caja(0, XR, 0, 5.2, 26, 35, 'concreto', 0x8f8d88);

  // Parapets and roofs
  caja(XR - 0.2, XR, 7.9, 8.2, 4.4, 26, 'liso', GRIS);
  caja(XM, XM + 0.2, 7.9, 8.2, 4.4, 26, 'liso', GRIS);
  caja(XM + 0.2, XR - 0.2, 7.9, 8.2, 25.8, 26, 'liso', GRIS);
  techo(XM + 0.2, XR - 0.2, 4.4, 25.8, 7.92, 'concreto', 0x77777a);
  inclinado(0, XM, 6.05, 3.9, 5.85, 26, 'metal', 0x8b9672);
  caja(0, XM, 5.7, 6.05, 3.8, 4.05, 'metal', 0x7f8c5c);
  for (let i = 0; i < 30; i++) caja(i * 0.3 + 0.05, i * 0.3 + 0.15, 5.72, 6.05, 3.76, 3.8, 'metal', 0x96a272);
  caja(0, XR, 5.2, 5.45, 34.8, 35, 'concreto', 0x7d7b77);
  caja(XR - 0.2, XR, 5.2, 5.45, 26, 34.8, 'concreto', 0x7d7b77);
  caja(0, 0.2, 5.2, 5.45, 26, 34.8, 'concreto', 0x7d7b77);
  // Rooftop equipment
  caja(11, 12.6, 7.9, 8.8, 15, 16.6, 'metal', 0xa3a6a8);
  caja(14, 15.2, 7.9, 8.7, 18, 19.2, 'metal', 0x94979a);
  caja(13, 13.5, 7.9, 8.9, 21, 21.5, 'metal', 0xb0b2b3);
  caja(3, 5, 5.2, 6.1, 29, 30.6, 'metal', 0xa3a6a8);

  // ---------- Brick upper storey with three arches ----------
  const arcos = [11.6, 13.9, 16.3], R = 0.8, Y0 = 4.25, YS = 5.15, YT = 6.5;
  caja(XM, XR, 3.9, Y0, 4.0, 4.4, 'ladrillo', LAD);
  let px = XM;
  for (const c of arcos) {
    caja(px, c - R, Y0, YT, 4.0, 4.4, 'ladrillo', LAD);
    px = c + R;
  }
  caja(px, XR, Y0, YT, 4.0, 4.4, 'ladrillo', LAD);
  const N = 14;
  for (const c of arcos) {
    ventana('frente', c - R, c + R, Y0, YS + R, 4.39, { vidrio: 0x4b5a60, marco: MADERA, grosor: 0.1, saliente: 0.05, nx: 2, ny: 3 });
    for (let k = 0; k < N; k++) {
      const t0 = Math.PI * (1 - k / N), t1 = Math.PI * (1 - (k + 1) / N);
      const xa = c + R * Math.cos(t0), xb = c + R * Math.cos(t1);
      const ya = YS + R * Math.sin(t0), yb = YS + R * Math.sin(t1);
      // brick above the arch, and soffit
      cuad([xa, ya, 4.0], [xb, yb, 4.0], [xb, YT, 4.0], [xa, YT, 4.0], 'ladrillo', LAD);
      cuad([xa, ya, 4.0], [xb, yb, 4.0], [xb, yb, 4.4], [xa, ya, 4.4], 'ladrillo', 0x8a4a32);
      // brick archivolt
      const q = (t, r) => [c + r * Math.cos(t), YS + r * Math.sin(t), 3.98];
      cuad(q(t0, R), q(t1, R), q(t1, R + 0.16), q(t0, R + 0.16), 'ladrillo', k % 2 ? 0x9c5237 : 0xa95a3c);
      // curved wooden frame
      const w = (t, r) => [c + r * Math.cos(t), YS + r * Math.sin(t), 4.31];
      cuad(w(t0, R - 0.11), w(t1, R - 0.11), w(t1, R), w(t0, R), 'liso', MADERA);
    }
    caja(c - R, c + R, Y0 - 0.08, Y0, 3.93, 4.3, 'ladrillo', 0x9c5237);
  }
  // Ribbed brick courses on the piers
  const pilas = [[9.0, 9.75], [9.95, 10.6], [12.6, 12.9], [14.9, 15.3], [17.28, 17.7]];
  for (const [a, b] of pilas)
    for (let y = 4.0; y < 6.4; y += 0.2) caja(a, b, y, y + 0.1, 3.94, 4.0, 'ladrillo', LADC);
  caja(XM, XR, 6.34, 6.5, 3.92, 4.0, 'ladrillo', LADC);

  // Dark sign band
  caja(XM - 0.05, XR, 6.5, 8.2, 3.86, 4.42, 'liso', BANDA);
  caja(XM - 0.05, XR, 8.2, 8.27, 3.82, 4.45, 'metal', 0x2c2927);
  aviso('frente', 10.5, 12.85, 7.05, 7.98, 3.83, 'LEÑOS', { fondo: BANDA, tinta: 0xf0693d });
  aviso('frente', 12.85, 16.3, 7.05, 7.98, 3.83, '& CARBÓN', { fondo: BANDA, tinta: 0xf1f1ee });
  caja(12.2, 14.6, 6.65, 6.98, 3.8, 3.86, 'liso', NARANJA);
  aviso('frente', 12.3, 14.5, 6.67, 6.96, 3.78, '· 1998 ·', { fondo: NARANJA, tinta: 0x3d2620 });

  // ---------- Green upper wall with palm mural ----------
  pano('frente', 0, XM - 0.05, 3.9, 5.7, 3.98, 'liso', 0x8fae7c);
  const hojas = [0x6d9457, 0xa9bf7c, 0x557f56, 0xc0c98c, 0x7fa88a];
  const lim = (v, a, b) => Math.max(a, Math.min(b, v));
  for (let i = 0; i < 13; i++) {
    const cx = 0.4 + i * 0.67, cy = 4.2 + h(i, 3) * 1.0;
    for (let k = 0; k < 8; k++) {
      const t = 0.15 + k * 0.4 + h(i, k) * 0.25, L = 0.75 + h(k, i) * 0.55;
      const ex = lim(cx + L * Math.cos(t), 0.03, 8.9), ey = lim(cy + L * Math.sin(t) * 0.9, 3.95, 5.68);
      const mx = (cx + ex) / 2, my = (cy + ey) / 2, s = 0.06;
      const nx = -Math.sin(t) * s, ny = Math.cos(t) * s, z = 3.965 - k * 0.002;
      cuad([cx, cy, z], [lim(mx + nx, 0.03, 8.9), lim(my + ny, 3.95, 5.68), z], [ex, ey, z],
        [lim(mx - nx, 0.03, 8.9), lim(my - ny, 3.95, 5.68), z], 'liso', hojas[(i + k) % 5]);
    }
  }
  caja(3.9, 6.3, 4.05, 4.85, 3.9, 4.0, 'liso', 0xd9dcd6);
  ventana('frente', 4.0, 6.2, 4.12, 4.78, 3.9, { vidrio: VID, marco: 0xe2e4df, nx: 3 });

  // ---------- Ground floor: enclosed terrace ----------
  caja(0.05, 6.4, 0, 3.5, 0.9, 4.0, 'liso', NEGRO);
  caja(8.4, 17, 0, 3.5, 0.9, 4.4, 'liso', NEGRO);
  caja(6.4, 8.4, 0, 3.5, 2.2, 4.0, 'liso', 0x2a2523);
  // Continuous black canopy with timber ceiling
  caja(0, 17, 3.5, 3.92, 0, 4.4, 'metal', NEGRO);
  caja(0, 17, 3.92, 3.98, -0.06, 0.12, 'metal', 0x333437);
  caja(0.1, 16.6, 3.44, 3.5, 0.12, 2.2, 'liso', 0x9a6d43);
  for (let i = 0; i < 33; i++) caja(0.25 + i * 0.5, 0.33 + i * 0.5, 3.39, 3.44, 0.12, 0.9, 'liso', 0x6e4a2c);
  for (let i = 0; i < 10; i++) caja(1 + i * 1.65, 1.12 + i * 1.65, 3.28, 3.44, 0.45, 0.57, 'liso', 0xffe2a8);
  // Posts
  for (const x of [3.2, 6.3, 8.4, 11.1, 13.8]) caja(x, x + 0.14, 0, 3.5, 0.06, 0.2, 'metal', NEGRO);
  // Habana 93 on the left
  caja(0, 0.28, 0, 3.5, 0.02, 0.9, 'liso', 0x3f7fc0);
  ventana('frente', 0.4, 1.7, 0.95, 3.2, 0.9, { vidrio: VID, marco: MADERA, nx: 2 });
  ventana('frente', 1.8, 3.1, 0.05, 2.9, 0.9, { vidrio: 0x3a3029, marco: 0x5b3a22, grosor: 0.1, nx: 2 });
  caja(0.35, 1.7, 0, 0.9, 0.72, 0.9, 'liso', 0xb9cdb9);
  caja(0.4, 1.8, 2.72, 3.5, 0.3, 0.38, 'liso', 0x3a86c4);
  aviso('frente', 0.44, 1.76, 2.78, 3.36, 0.28, 'HABANA 93', { fondo: 0x3a86c4, tinta: 0xf0dfae });
  // Remaining left frontage
  caja(3.35, 6.3, 0, 0.7, 0.7, 0.9, 'liso', 0xa9c4b0);
  rejilla(3.3, 6.35, 0.75, 3.35, 3, 1, (a, b, c, d) =>
    ventana('frente', a, b, c, d, 0.9, { vidrio: VID, marco: NEGRO, ny: 2 }), { margenX: 0.04, margenY: 0.02 });
  // Recessed entrance
  ventana('frente', 6.5, 7.4, 0.04, 2.6, 2.2, { vidrio: 0x38434a, marco: 0x111214, grosor: 0.09 });
  ventana('frente', 7.4, 8.3, 0.04, 2.6, 2.2, { vidrio: 0x38434a, marco: 0x111214, grosor: 0.09 });
  aviso('frente', 6.7, 8.1, 2.75, 3.2, 2.17, 'LEÑOS & CARBÓN', { fondo: NEGRO, tinta: NARANJA });
  // Restaurant glazing
  rejilla(8.55, 16.6, 0.7, 3.38, 6, 1, (a, b, c, d) =>
    ventana('frente', a, b, c, d, 0.9, { vidrio: VID, marco: NEGRO, ny: 2 }), { margenX: 0.04, margenY: 0.02 });
  // Planters attached to the front
  const plantas = [0x3f6b35, 0x55833f, 0x2f5530, 0x6d9548];
  for (const [a, b] of [[3.5, 6.25], [8.6, 16.55]]) {
    caja(a, b, 0, 0.42, 0.22, 0.9, 'liso', 0x2b2b2c);
    const n = Math.floor((b - a) / 0.3);
    for (let i = 0; i < n; i++) {
      const x = a + i * 0.3, y = 0.65 + h(i, 5) * 0.55;
      caja(x, x + 0.24, 0.4, y, 0.4 + h(i, 2) * 0.12, 0.78, 'liso', plantas[i % 4]);
      cuad([x + 0.1, 0.42, 0.5], [x + 0.3, y, 0.3], [x + 0.14, y + 0.25, 0.22], [x - 0.02, y - 0.05, 0.35], 'liso', plantas[(i + 1) % 4]);
    }
  }
  // Hanging sign
  caja(15.6, 16.6, 2.45, 3.42, 0.12, 0.24, 'liso', 0x17181a);
  caja(15.95, 16.25, 3.4, 3.5, 0.14, 0.22, 'metal', NEGRO);
  aviso('frente', 15.67, 16.53, 2.98, 3.35, 0.1, 'LEÑOS &', { fondo: NARANJA, tinta: 0xffffff });
  aviso('frente', 15.67, 16.53, 2.62, 2.98, 0.1, 'CARBÓN', { fondo: 0x252527, tinta: 0xffffff });
  caja(15.67, 16.53, 2.5, 2.6, 0.09, 0.12, 'liso', NARANJA);

  // ---------- Black portal and living wall (right side) ----------
  caja(16.6, 17.95, 0, 4.6, 0, 0.5, 'liso', NEGRO);
  caja(16.45, 17.97, 0, 0.16, -0.12, 0.6, 'liso', 0x151617);
  caja(17, 17.76, 0, 4.15, 0.5, 6.8, 'liso', 0x1a201a);
  caja(16.9, 17.95, 4.15, 4.6, 0.5, 7.1, 'liso', NEGRO);
  caja(17.6, 17.95, 0, 4.15, 6.8, 7.1, 'liso', NEGRO);
  const verdeC = [0x7fa53f, 0x94b84c, 0x5f8a35], morado = [0x54304a, 0x6b3f5c, 0x3f2639], oscuro = [0x34503a, 0x46664a, 0x4a3a4a];
  const NZ = 18, NY = 17;
  for (let i = 0; i < NZ; i++) for (let j = 0; j < NY; j++) {
    const f = i / NZ;
    const g = f < 0.2 ? verdeC : f < 0.45 ? morado : f < 0.62 ? oscuro : f < 0.82 ? morado : verdeC;
    const z = 0.54 + i * 0.347, y = 0.2 + j * 0.231, r = h(i, j);
    caja(17.74, 17.8 + r * 0.13, y, y + 0.17, z, z + 0.24 + r * 0.09, 'liso', g[(i * 2 + j) % 3]);
  }
  // Condenser at the foot of the living wall
  caja(17.7, 17.97, 0, 0.95, 0.65, 1.45, 'metal', 0xc9cac6);
  for (let k = 0; k < 6; k++) pano('der', 0.72, 1.38, 0.14 + k * 0.13, 0.19 + k * 0.13, 17.98, 'metal', 0x77797a);
  // Drive-through totem against the pillar
  caja(17.25, 17.95, 0, 1.1, -0.35, 0, 'liso', 0x161617);
  caja(17.25, 17.95, 1.1, 1.95, -0.35, 0, 'liso', 0xc9201f);
  aviso('frente', 17.3, 17.9, 1.2, 1.88, -0.37, 'M', { fondo: 0xc9201f, tinta: 0xffc72c });
  aviso('frente', 17.3, 17.9, 0.72, 0.98, -0.37, 'Automac', { fondo: 0x161617, tinta: 0xffffff });

  // ---------- Colourful mural along the side ----------
  const col = [0xe0752f, 0xd9427a, 0x2ba7a3, 0xf0b93a, 0x6b3f94, 0x2f6fb0, 0x8fbf4a, 0xc93a34];
  caja(17.68, 17.74, 0, 4.2, 7.1, 21, 'liso', 0x2f9c9a);
  for (let i = 0; i < 14; i++) {
    const z = 7.15 + i * 0.98;
    for (let j = 0; j < 4; j++) {
      const y = 0.05 + j * 1.03, d = h(i, j) * 0.5;
      cuad([17.75, y, z + d], [17.75, y + 0.45, z + 0.95], [17.75, y + 1.0, z + 0.9 - d], [17.75, y + 0.5, z], 'liso', col[(i * 3 + j * 5) % 8]);
      cuad([17.76, y + 0.25, z + 0.35], [17.76, y + 0.45, z + 0.72], [17.76, y + 0.7, z + 0.45], [17.76, y + 0.5, z + 0.22], 'liso', col[(i * 5 + j * 3 + 2) % 8]);
    }
  }
  // Painted faces
  for (const zc of [8.8, 13.2, 17.6]) {
    const p = (y, z, x) => [x, y, zc + z];
    cuad(p(0.4, 0, 17.77), p(2.3, 0.95, 17.77), p(3.95, 0, 17.77), p(2.3, -0.95, 17.77), 'liso', 0xe58a4e);
    cuad(p(0.4, 0, 17.775), p(2.3, 0.95, 17.775), p(3.95, 0, 17.775), p(2.3, 0, 17.775), 'liso', 0xd4567a);
    for (const s of [-1, 1]) {
      cuad(p(2.45, s * 0.15, 17.78), p(2.62, s * 0.38, 17.78), p(2.45, s * 0.62, 17.78), p(2.3, s * 0.38, 17.78), 'liso', 0xf3efe0);
      cuad(p(2.36, s * 0.38, 17.785), p(2.46, s * 0.47, 17.785), p(2.56, s * 0.38, 17.785), p(2.46, s * 0.29, 17.785), 'liso', 0x1d2a3a);
    }
    cuad(p(1.65, -0.12, 17.78), p(1.65, 0.12, 17.78), p(2.7, 0.04, 17.78), p(2.7, -0.04, 17.78), 'liso', 0xf0b93a);
    cuad(p(1.1, 0, 17.78), p(1.28, 0.32, 17.78), p(1.42, 0, 17.78), p(1.28, -0.32, 17.78), 'liso', 0xb5262c);
  }
  // Panel joints on the dark upper side wall
  for (let z = 7.5; z < 26; z += 3) caja(17.69, 17.72, 4.6, 8.2, z, z + 0.04, 'metal', 0x37383b);
  caja(17.66, 17.76, 8.2, 8.26, 4.4, 26, 'metal', 0x2c2c2e);
  // Service door and high windows on the rear side
  pano('der', 22.5, 23.6, 0, 2.3, 17.72, 'metal', 0x2f3134);
  for (let i = 0; i < 3; i++)
    ventana('der', 27 + i * 2.5, 28.6 + i * 2.5, 3.0, 4.1, XR, { vidrio: VID, marco: 0x3a3b3d, nx: 2 });

  // ---------- Rear facade ----------
  rejilla(0.8, 16.9, 2.9, 4.5, 6, 1, (a, b, c, d) =>
    ventana('fondo', a, b, c, d, 35, { vidrio: VID, marco: 0x3a3b3d, nx: 2 }), { margenX: 0.5, margenY: 0.1 });
  pano('fondo', 3, 5.4, 0, 2.5, 35.02, 'metal', 0x55585b);
  pano('fondo', 12, 13, 0, 2.2, 35.02, 'metal', 0x33363a);
}
