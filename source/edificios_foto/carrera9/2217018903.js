export const medidas = { ancho: 13.3, fondo: 4.1, alto: 10.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xa3966f, MURO3 = 0x8d8163, BAJO = 0x94866a, MANCHA = 0x6d6552;
  const LAD = 0x9c5a40, OCRE = 0xb08c5c, METAL = 0x9aa3a5, OSC = 0x24211f, BEIGE = 0xab9a74;
  const zP = 0, z2 = -0.45, z3 = -0.55;

  // ---------- Main volumes (follow the rear notch of the lot) ----------
  caja(0.1, 13.3, 0, 2.6, zP, 2, 'concreto', BAJO);
  caja(0.1, 7.5, 0, 2.6, 2, 4, 'concreto', BAJO);
  caja(10.7, 13.3, 0, 2.6, 2, 4, 'concreto', BAJO);
  caja(0.1, 13.3, 2.55, 5.2, z2, 2, 'concreto', MURO);
  caja(0.1, 7.5, 2.55, 5.2, 2, 4, 'concreto', MURO);
  caja(10.7, 13.3, 2.55, 5.2, 2, 4, 'concreto', MURO);

  // Third level: low roofed part on the left
  caja(0.1, 4.9, 5.2, 6.5, z3, 3.98, 'concreto', MURO3);
  // Covered terrace: slab, parapet, rear walls
  caja(4.9, 8.4, 5.2, 5.4, z3, 2, 'concreto', MURO3);
  caja(4.9, 7.5, 5.2, 5.4, 2, 3.98, 'concreto', MURO3);
  caja(4.9, 8.4, 5.4, 6.5, z3, z3 + 0.15, 'concreto', MURO3);
  caja(7.3, 7.5, 5.4, 7.85, 1.8, 3.98, 'ladrillo', LAD);
  caja(7.5, 8.4, 5.4, 7.85, 1.8, 2, 'ladrillo', LAD);
  // Closed room on the right
  caja(8.4, 13.3, 5.2, 7.85, z3, 2, 'concreto', MURO3);
  caja(10.7, 13.3, 5.2, 7.85, 2, 4, 'concreto', MURO3);
  pano('izq', z3 + 0.16, 1.79, 5.4, 7.84, 8.385, 'ladrillo', 0x8a563f);

  // Weathering stains and joint line
  caja(0.1, 13.3, 5.16, 5.24, z3 - 0.02, z3 + 0.1, 'concreto', MANCHA);
  for (let i = 0; i < 16; i++) {
    const a = 0.15 + i * 0.515;
    const h = 0.18 + ((i * 7) % 5) * 0.09;
    pano('frente', a, a + 0.5, 6.5 - h, 6.49, z3 - 0.012, 'concreto', i % 3 ? 0x756c56 : 0x635c4c);
  }
  caja(0.1, 8.4, 6.5, 6.55, z3 - 0.02, z3 + 0.17, 'concreto', 0x6a6354);
  pano('frente', 0.1, 13.3, 0, 0.22, -0.01, 'concreto', 0x75604f);

  // ---------- Rear brick gable ----------
  const zf = 3.7, zb = 3.98;
  const perfil = [[0.1, 6.9], [4.3, 8.88], [5.2, 9.3], [7.5, 8.6]];
  for (let i = 0; i < 3; i++) {
    const [xa, ya] = perfil[i], [xb, yb] = perfil[i + 1];
    const c = i === 0 ? OCRE : LAD;
    const base = i === 0 ? 6.4 : 5.3;
    cuad([xa, base, zf], [xb, base, zf], [xb, yb, zf], [xa, ya, zf], 'ladrillo', c);
    cuad([xa, base, zb], [xb, base, zb], [xb, yb, zb], [xa, ya, zb], 'ladrillo', c);
    // metal flashing with a visible front edge
    cuad([xa, ya + 0.06, zf - 0.15], [xb, yb + 0.06, zf - 0.15], [xb, yb + 0.06, zb], [xa, ya + 0.06, zb], 'metal', 0x69736f);
    cuad([xa, ya - 0.08, zf - 0.15], [xb, yb - 0.08, zf - 0.15], [xb, yb + 0.06, zf - 0.15], [xa, ya + 0.06, zf - 0.15], 'metal', 0x5d6764);
    cuad([xa, ya - 0.08, zf - 0.15], [xb, yb - 0.08, zf - 0.15], [xb, yb - 0.08, zf], [xa, ya - 0.08, zf], 'metal', 0x4c5553);
  }
  cuad([0.1, 6.4, zf], [0.1, 6.4, zb], [0.1, 6.96, zb], [0.1, 6.96, zf], 'ladrillo', OCRE);
  cuad([7.5, 7.8, zf], [7.5, 7.8, zb], [7.5, 8.66, zb], [7.5, 8.66, zf], 'ladrillo', LAD);

  // ---------- Roofs ----------
  // corrugated sheet over the low left part
  inclinado(0.1, 4.9, 6.56, z3 + 0.1, 6.85, zf, 'metal', 0x8d99a0);
  cuad([4.9, 6.5, z3 + 0.1], [4.9, 6.5, zf], [4.9, 6.85, zf], [4.9, 6.56, z3 + 0.1], 'metal', 0x79848a);
  cuad([0.1, 6.5, z3 + 0.1], [0.1, 6.5, zf], [0.1, 6.85, zf], [0.1, 6.56, z3 + 0.1], 'metal', 0x79848a);
  for (let i = 0; i < 16; i++) {
    const a = 0.2 + i * 0.29;
    inclinado(a, a + 0.1, 6.585, z3 + 0.1, 6.875, zf, 'metal', 0xb0babd);
  }
  // main sheet roof with dark underside and light front edge
  caja(4.8, 13.3, 7.82, 7.92, -0.85, 2, 'metal', 0x4a4541);
  caja(4.8, 7.5, 7.82, 7.92, 2, zf, 'metal', 0x4a4541);
  caja(10.7, 13.3, 7.82, 7.92, 2, 4, 'metal', 0x4a4541);
  techo(4.8, 13.3, -0.85, 2, 7.93, 'metal', METAL);
  techo(4.8, 7.5, 2, zf, 7.93, 'metal', METAL);
  techo(10.7, 13.3, 2, 4, 7.93, 'metal', METAL);
  caja(4.8, 13.3, 7.86, 7.96, -0.89, -0.84, 'metal', 0xb4bdbd);
  for (let i = 0; i < 29; i++) {
    const a = 4.85 + i * 0.29;
    const fin = a < 7.3 ? zf : (a > 10.7 ? 4 : 2);
    caja(a, a + 0.1, 7.91, 7.97, -0.89, fin, 'metal', 0xa5aeaf);
  }
  // terrace beams and posts
  caja(4.9, 8.4, 7.7, 7.83, z3, z3 + 0.1, 'metal', 0x5b4438);
  for (let i = 0; i < 3; i++) caja(4.9, 7.4 + (i < 2 ? 1 : 0), 7.72, 7.83, 0.4 + i * 1.1, 0.48 + i * 1.1, 'metal', 0x5b4438);
  caja(5.0, 5.12, 6.5, 7.75, z3 + 0.02, z3 + 0.14, 'metal', 0xb9a79a);
  caja(4.92, 5.0, 6.5, 7.8, z3 + 0.02, z3 + 0.1, 'metal', 0x8e4a3a);
  caja(4.95, 5.05, 5.4, 7.83, 3.5, 3.6, 'metal', 0x5b4438);

  // ---------- Water tank ----------
  caja(4.85, 5.65, 7.9, 9.4, 3.05, 3.9, 'ladrillo', LAD);
  caja(4.75, 5.75, 9.4, 9.58, 3.0, 3.95, 'concreto', 0x8f8a80);
  const cx = 5.25, cz = 3.47, N = 12;
  const anillo = (r0, y0, r1, y1, c) => {
    for (let i = 0; i < N; i++) {
      const a = i * 2 * Math.PI / N, b = (i + 1) * 2 * Math.PI / N;
      cuad([cx + r0 * Math.cos(a), y0, cz + r0 * Math.sin(a)], [cx + r0 * Math.cos(b), y0, cz + r0 * Math.sin(b)],
           [cx + r1 * Math.cos(b), y1, cz + r1 * Math.sin(b)], [cx + r1 * Math.cos(a), y1, cz + r1 * Math.sin(a)], 'liso', c);
    }
  };
  anillo(0.36, 9.57, 0.44, 10.4, 0x2b3238);
  anillo(0.48, 10.4, 0.48, 10.54, 0x20262b);
  anillo(0.44, 10.4, 0.48, 10.4, 0x20262b);
  anillo(0.48, 10.54, 0.05, 10.66, 0x353d43);

  // ---------- Second floor windows ----------
  const reja = (a0, a1, y0, y1, p, n, c) => {
    for (let i = 1; i < n; i++) {
      const a = a0 + (a1 - a0) * i / n;
      caja(a - 0.012, a + 0.012, y0, y1, p - 0.07, p, 'metal', c);
    }
    const m = (y0 + y1) / 2;
    caja(a0, a1, m - 0.012, m + 0.012, p - 0.075, p, 'metal', c);
  };
  const alfeizar = (a0, a1, y, p) => caja(a0 - 0.05, a1 + 0.05, y - 0.07, y, p - 0.1, p, 'concreto', 0x7d735b);
  ventana('frente', 1.34, 3.45, 3.8, 5.03, z2, {vidrio: 0x8d9296, marco: 0x4a4038, nx: 4, ny: 1});
  reja(1.34, 3.45, 3.8, 5.03, z2, 12, 0x5a5048);
  ventana('frente', 5.57, 7.56, 3.8, 5.03, z2, {vidrio: 0x6b4348, marco: 0x43362f, nx: 4, ny: 1});
  reja(5.57, 7.56, 3.8, 5.03, z2, 10, 0x55433c);
  ventana('frente', 8.68, 9.5, 4.05, 5.0, z2, {vidrio: 0x4d5357, marco: 0x4a4038, nx: 1, ny: 1});
  caja(8.7, 9.48, 4.68, 4.72, z2 - 0.06, z2, 'metal', 0x4a4038);
  ventana('frente', 10.72, 12.37, 3.85, 5.05, z2, {vidrio: 0x858a8c, marco: 0x5a5148, nx: 3, ny: 1});
  reja(10.72, 12.37, 3.85, 5.05, z2, 9, 0x6a6058);
  alfeizar(1.34, 3.45, 3.8, z2);
  alfeizar(5.57, 7.56, 3.8, z2);
  alfeizar(8.68, 9.5, 4.05, z2);
  alfeizar(10.72, 12.37, 3.85, z2);

  // ---------- Third floor windows (dark, unfinished openings) ----------
  ventana('frente', 8.8, 9.68, 6.4, 7.42, z3, {vidrio: 0x15171a, marco: 0x4c463a, grosor: 0.05, saliente: 0.03, nx: 2, ny: 1});
  ventana('frente', 10.85, 12.49, 6.4, 7.48, z3, {vidrio: 0x15171a, marco: 0x4c463a, grosor: 0.05, saliente: 0.03, nx: 3, ny: 1});

  // ---------- Ground floor ----------
  ventana('frente', 1.34, 3.35, 1.05, 2.4, zP, {vidrio: 0x8b7d64, marco: BEIGE, nx: 4, ny: 1});
  reja(1.34, 3.35, 1.05, 2.4, zP, 12, BEIGE);
  pano('frente', 1.85, 2.75, 1.12, 2.1, -0.03, 'liso', 0x8c7a5c);
  // red shutter
  caja(4.39, 5.24, 1.35, 2.35, -0.04, 0.05, 'liso', 0x7c2f2d);
  caja(4.45, 5.18, 1.41, 2.29, -0.055, 0, 'metal', 0x8b3532);
  // window + beige door set
  ventana('frente', 5.47, 6.2, 1.2, 2.45, zP, {vidrio: 0x3f3d39, marco: BEIGE, nx: 2, ny: 1});
  reja(5.47, 6.2, 1.2, 2.45, zP, 6, BEIGE);
  caja(6.2, 7.05, 0.12, 2.47, -0.05, 0.05, 'metal', BEIGE);
  ventana('frente', 6.3, 6.95, 1.2, 2.38, -0.05, {vidrio: 0x34332f, marco: 0xb8a881, grosor: 0.05, saliente: 0.03, nx: 3, ny: 3});
  caja(6.3, 6.6, 0.25, 1.08, -0.07, -0.04, 'metal', 0x9c8b66);
  caja(6.65, 6.95, 0.25, 1.08, -0.07, -0.04, 'metal', 0x9c8b66);
  caja(6.1, 7.15, 0, 0.12, -0.25, 0.05, 'concreto', 0x857b6b);
  // small dark window
  ventana('frente', 8.38, 9.17, 1.25, 2.45, zP, {vidrio: 0x33211f, marco: 0x4a2a25, nx: 2, ny: 2});
  reja(8.38, 9.17, 1.25, 2.45, zP, 6, 0x4a2a25);
  // right window
  ventana('frente', 10.48, 12.03, 1.2, 2.42, zP, {vidrio: 0x2f2d2c, marco: 0x8d7d5e, nx: 3, ny: 1});
  reja(10.48, 12.03, 1.2, 2.42, zP, 10, 0x8d7d5e);
  // posters, patches, vents
  pano('frente', 7.4, 8.05, 1.85, 2.3, -0.012, 'liso', 0xa39d8b);
  pano('frente', 7.45, 8.1, 1.45, 1.75, -0.012, 'liso', 0x9b9788);
  pano('frente', 9.85, 10.25, 2.0, 2.35, -0.012, 'liso', 0x3f6a68);
  caja(5.26, 5.44, 0.95, 1.13, -0.03, 0.02, 'liso', OSC);
  caja(0.35, 0.55, 1.0, 1.2, -0.03, 0.02, 'liso', OSC);

  // ---------- Graffiti ----------
  const trazo = (x0, y0, x1, y1, w, z, c) => {
    const dx = x1 - x0, dy = y1 - y0, L = Math.sqrt(dx * dx + dy * dy);
    const ux = dx / L * w / 2, uy = dy / L * w / 2;
    cuad([x0 - ux - uy, y0 - uy + ux, z], [x0 - ux + uy, y0 - uy - ux, z],
         [x1 + ux + uy, y1 + uy - ux, z], [x1 + ux - uy, y1 + uy + ux, z], 'liso', c);
  };
  const mural = (lista, w) => {
    for (const s of lista) trazo(s[0], s[1], s[2], s[3], w + 0.13, -0.016, 0x17171a);
    for (const s of lista) trazo(s[0], s[1], s[2], s[3], w, -0.03, 0xc9cac6);
  };
  mural([
    [0.75, 0.3, 1.45, 1.02], [1.45, 1.02, 1.65, 0.3], [1.1, 0.52, 1.6, 0.52],
    [2.65, 0.98, 2.05, 0.8], [2.05, 0.8, 2.1, 0.38], [2.1, 0.38, 2.75, 0.4],
    [2.95, 0.35, 3.5, 1.08], [3.5, 1.08, 3.8, 0.35], [3.2, 0.55, 3.7, 0.55],
    [4.2, 0.35, 4.25, 1.12], [4.25, 1.12, 4.9, 1.02], [4.9, 1.02, 4.55, 0.75],
    [4.55, 0.75, 5.05, 0.5], [5.05, 0.5, 4.2, 0.35]
  ], 0.24);
  mural([
    [7.3, 0.75, 7.95, 1.15], [7.3, 0.75, 7.9, 0.35], [7.9, 0.6, 8.45, 0.65], [8.4, 1.15, 8.3, 0.35],
    [8.8, 1.1, 8.75, 0.35], [8.8, 1.1, 9.25, 1.1], [8.75, 0.72, 9.15, 0.72], [8.75, 0.35, 9.25, 0.35],
    [9.55, 1.15, 9.5, 0.35], [9.55, 0.72, 10.0, 0.75], [10.0, 1.15, 10.0, 0.35],
    [10.35, 0.95, 10.4, 0.35], [10.35, 0.95, 11.2, 1.02], [10.4, 0.35, 10.95, 0.4]
  ], 0.21);
  // small black tags
  const tag = (x, y, s, c) => {
    trazo(x, y, x + s * 0.4, y + s, 0.03, -0.014, c);
    trazo(x + s * 0.4, y + s, x + s * 0.7, y, 0.03, -0.014, c);
    trazo(x + s * 0.1, y + s * 0.5, x + s * 1.1, y + s * 0.6, 0.03, -0.014, c);
    trazo(x + s, y, x + s * 1.1, y + s, 0.03, -0.014, c);
  };
  tag(0.6, 1.5, 0.45, 0x35322e);
  tag(3.5, 1.6, 0.35, 0x35322e);
  tag(3.9, 1.65, 0.35, 0x35322e);
  tag(9.35, 1.5, 0.5, 0x4a5a5c);
  tag(12.35, 1.45, 0.35, 0x2d2b29);
  tag(12.6, 0.65, 0.45, 0x2d2b29);

  // ---------- Downpipe ----------
  caja(0.55, 0.64, 2.55, 5.2, z2 - 0.09, z2, 'liso', 0xa08d70);
  caja(0.53, 0.66, 5.05, 5.2, z2 - 0.1, z2, 'liso', 0x8b795f);

  // ---------- Inferred rear ----------
  ventana('fondo', 1.5, 2.9, 3.8, 4.95, 4, {vidrio: 0x5d666b, marco: 0x5a5148, nx: 2, ny: 1});
  ventana('fondo', 4.8, 6.2, 3.8, 4.95, 4, {vidrio: 0x5d666b, marco: 0x5a5148, nx: 2, ny: 1});
  ventana('fondo', 8.5, 9.6, 3.8, 4.95, 2, {vidrio: 0x5d666b, marco: 0x5a5148, nx: 2, ny: 1});
  ventana('fondo', 11.3, 12.6, 3.8, 4.95, 4, {vidrio: 0x5d666b, marco: 0x5a5148, nx: 2, ny: 1});
  ventana('fondo', 11.3, 12.6, 6.4, 7.4, 4, {vidrio: 0x1c1f22, marco: 0x5a5148, nx: 2, ny: 1});
  caja(8.6, 9.5, 0, 2.1, 1.95, 2.05, 'metal', 0x6b5a48);
}
