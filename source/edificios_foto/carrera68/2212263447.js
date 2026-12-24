export const medidas = { ancho: 50.1, fondo: 37.6, alto: 12.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x242427, NEGRO2 = 0x2e2e32, JUNTA = 0x38383d, BLANCO = 0xd6d5cf;
  const AZUL = 0x2f6fc0, AZUL_OSC = 0x265a9e, AZUL_CL = 0x3f86d6, AZUL_J = 0x1f4a86;
  const VID = 0xb4bdba, VID_CL = 0xd3d8d5, NARANJA = 0xc4553a, VERDE = 0x2c8f72, CREMA = 0xf0ece4, LOGO = 0x3fa3c8;

  // Oblique street frontage: s along it, d inward from the lot line
  const L = Math.sqrt(49.6 * 49.6 + 6.9 * 6.9), ux = 49.6 / L, uz = -6.9 / L;
  const P = (s, d, y) => [0.5 + s * ux - d * uz, y, 6.9 + s * uz + d * ux];
  const XZ = (s, d) => { const q = P(s, d, 0); return [q[0], q[2]]; };
  const Q = (s0, s1, y0, y1, d, m, c) => cuad(P(s0, d, y0), P(s1, d, y0), P(s1, d, y1), P(s0, d, y1), m, c);
  const prisma = (pts, y0, tops, m, c, cTecho) => {
    const t = Array.isArray(tops) ? tops : [tops, tops, tops, tops];
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4, a = pts[i], b = pts[j];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], t[j], b[1]], [a[0], t[i], a[1]], m, c);
    }
    const f = pts.map((p, i) => [p[0], t[i], p[1]]);
    cuad(f[0], f[1], f[2], f[3], m === 'vidrio' ? 'liso' : m, cTecho === undefined ? c : cTecho);
    if (y0 > 0) {
      const g = pts.map(p => [p[0], y0, p[1]]);
      cuad(g[0], g[1], g[2], g[3], m === 'vidrio' ? 'liso' : m, c);
    }
  };
  const B = (s0, s1, y0, y1, d0, d1, m, c) => prisma([XZ(s0, d0), XZ(s1, d0), XZ(s1, d1), XZ(s0, d1)], y0, y1, m, c);

  // ---------- Stroke lettering ----------
  const F = {
    S: '46 06 03 43 40 00', U: '06 00 40 46', P: '00 06 46 43 03', E: '46 06 00 40|03 33',
    R: '00 06 46 43 03|23 40', L: '06 00 40', I: '00 06', Q: '00 06 46 40 00|22 40',
    D: '00 06 36 45 41 30 00', A: '00 26 40|12 32', C: '46 06 00 40', O: '00 06 46 40 00',
    N: '00 06 40 46', F: '00 06 46|03 33', '0': '00 06 46 40 00', '1': '00 06', '2': '06 46 43 03 00 40',
    '3': '06 46 40 00|03 43', '6': '46 06 00 40 43 03', '9': '40 46 06 03 43', '.': '00 01',
    '%': '00 46|05 06|40 41', '$': '46 06 03 43 40 00|20 26', t: '16 10 30|04 34', o: '00 04 34 30 00', i: '00 04|05 06'
  };
  // map(u, v, k): k = 0 front of the letter, 1 its back
  const texto = (str, map, u0, v0, h, g, colores, relieve) => {
    const e = h / 6; let u = u0;
    for (let n = 0; n < str.length; n++) {
      const ch = str[n];
      if (!F[ch]) { u += 3 * e; continue; }
      const col = Array.isArray(colores) ? colores[n] : colores;
      let mx = 0;
      F[ch].split('|').forEach(tr => {
        const pt = tr.split(' ').map(q => [Number(q[0]), Number(q[1])]);
        pt.forEach(q => { if (q[0] > mx) mx = q[0]; });
        for (let i = 0; i + 1 < pt.length; i++) {
          let ax = u + pt[i][0] * e, ay = v0 + pt[i][1] * e, bx = u + pt[i + 1][0] * e, by = v0 + pt[i + 1][1] * e;
          const l = Math.sqrt((bx - ax) * (bx - ax) + (by - ay) * (by - ay));
          const tx = (bx - ax) / l * g / 2, ty = (by - ay) / l * g / 2;
          ax -= tx; ay -= ty; bx += tx; by += ty;
          const c = [[ax - ty, ay + tx], [bx - ty, by + tx], [bx + ty, by - tx], [ax + ty, ay - tx]];
          const f = c.map(q => map(q[0], q[1], 0));
          cuad(f[0], f[1], f[2], f[3], 'liso', col);
          if (relieve) {
            const r = c.map(q => map(q[0], q[1], 1));
            for (let k = 0; k < 4; k++) { const j = (k + 1) % 4; cuad(f[k], f[j], r[j], r[k], 'liso', col); }
          }
        }
      });
      u += (mx + 1.6) * e;
    }
  };
  const disco = (s, y, r, d, c) => {
    const q = i => P(s + r * Math.cos(i * Math.PI / 6), d, y + r * Math.sin(i * Math.PI / 6));
    for (let i = 0; i < 12; i += 2) cuad(P(s, d, y), q(i), q(i + 1), q(i + 2), 'liso', c);
  };

  // ---------- Main volumes ----------
  const m0 = XZ(22, 0.75), m1 = XZ(49.87, 0.75);
  prisma([m0, m1, [50, 23.8], [m0[0], 24.2]], 0, 8.3, 'concreto', 0x8f8f8c, 0x83868a);
  caja(36.9, 50, 0, 7.5, 23.6, 36.9, 'concreto', 0x9a9995);
  prisma([[2, 8.76], [22.4, 8.2], [22.4, 24.2], [2, 24.9]], 0, [9.4, 8.3, 8.3, 9.4], 'liso', BLANCO, 0x8b9094);

  // ---------- Right part: black base and blue cladding ----------
  B(22.3, 49.8, 0, 2.45, 0.68, 0.9, 'liso', NEGRO);
  for (let k = 1; k < 4; k++) Q(22.6, 49.8, k * 0.6, k * 0.6 + 0.015, 0.662, 'liso', JUNTA);
  for (let s = 23.8; s < 49.5; s += 1.2) Q(s, s + 0.015, 0, 2.4, 0.662, 'liso', JUNTA);
  B(22.5, 49.8, 2.5, 8.38, 0.5, 0.85, 'liso', AZUL);
  const paso = 0.42;
  for (let k = 0; k < 14; k++) {
    const y = 2.5 + k * paso, ym = y + 0.2, yt = y + paso - 0.02;
    cuad(P(22.5, 0.49, y), P(49.8, 0.49, y), P(49.8, 0.41, ym), P(22.5, 0.41, ym), 'liso', AZUL_CL);
    cuad(P(22.5, 0.41, ym), P(49.8, 0.41, ym), P(49.8, 0.48, yt), P(22.5, 0.48, yt), 'liso', AZUL);
    Q(22.5, 49.8, yt, y + paso, 0.485, 'liso', AZUL_J);
  }
  for (let s = 26.4; s < 49; s += 3.9) Q(s, s + 0.025, 2.5, 8.38, 0.4, 'liso', AZUL_OSC);
  B(22.45, 49.8, 2.4, 2.52, 0.36, 0.85, 'liso', AZUL_CL);
  B(22.45, 49.8, 8.36, 8.5, 0.36, 0.95, 'liso', AZUL);
  B(22.42, 22.6, 2.4, 8.5, 0.36, 1.1, 'liso', AZUL_CL);

  // ---------- Billboards ----------
  const valla = (s, tipo) => {
    const w = 4.4, y0 = 3.2, y1 = 6.5, d = 0.13, d2 = 0.118, d3 = 0.105;
    B(s, s + w, y0, y1, 0.15, 0.52, 'liso', 0x1b1b1d);
    const a = s + 0.14, b = s + w - 0.14, c0 = y0 + 0.14, c1 = y1 - 0.14;
    Q(a, b, c0, c1, d, 'liso', tipo === 2 ? VERDE : NARANJA);
    const m = (u, v) => P(s + u, d3, v);
    if (tipo === 0) {
      cuad(P(a, d2, c0), P(s + 1.7, d2, c0), P(s + 1.35, d2, 4.3), P(a, d2, 4.7), 'liso', VERDE);
      cuad(P(s + 1.7, d2, c0), P(b, d2, c0), P(b, d2, 3.65), P(s + 1.55, d2, 3.75), 'liso', VERDE);
      texto('$369.000', m, 0.3, 5.3, 0.36, 0.07, CREMA);
      texto('SUPER', m, 0.3, 4.2, 0.18, 0.035, CREMA);
      texto('LIQUI', m, 0.3, 3.85, 0.26, 0.055, CREMA);
      texto('DACION', m, 0.3, 3.48, 0.26, 0.055, CREMA);
      disco(s + 3.05, 4.85, 0.95, d2, 0xe4e2dc);
      for (let i = 0; i < 4; i++) {
        const q = s + 2.3 + i * 0.4, y = 4.35 + (i % 2) * 0.15;
        Q(q, q + 0.3, y + 0.3, y + 1.05, d3, 'liso', 0x2c2d31);
        Q(q, q + 0.04, y - 0.25, y + 0.3, d3, 'liso', 0x2c2d31);
        Q(q + 0.26, q + 0.3, y - 0.25, y + 0.3, d3, 'liso', 0x2c2d31);
      }
      disco(s + 4.0, 3.55, 0.13, d3, LOGO);
    } else if (tipo === 1) {
      cuad(P(s + 2.3, d2, c0), P(b, d2, c0), P(b, d2, 3.9), P(s + 3.0, d2, 3.65), 'liso', VERDE);
      cuad(P(s + 3.45, d2, 3.75), P(b, d2, 3.8), P(b, d2, 5.0), P(s + 3.95, d2, 4.7), 'liso', VERDE);
      disco(s + 0.42, 6.05, 0.18, d2, LOGO);
      texto('tt', m, 0.33, 5.97, 0.17, 0.03, CREMA);
      texto('SUPER', m, 1.75, 5.75, 0.36, 0.07, 0x3a2a28);
      texto('LIQUI', m, 1.25, 4.92, 0.62, 0.13, CREMA);
      texto('DACION', m, 0.42, 4.1, 0.62, 0.13, CREMA);
      texto('COLECCION 2019', m, 0.5, 3.68, 0.25, 0.05, 0x3a2a28);
      Q(s + 3.62, s + 3.67, 4.1, 5.95, d3, 'liso', CREMA);
      [[0.8, 5.35, 1.05, 5.42], [0.85, 5.78, 1.08, 5.62], [1.12, 6.0, 1.22, 5.72]].forEach(r =>
        cuad(P(s + r[0], d3, r[1]), P(s + r[2], d3, r[3]), P(s + r[2], d3, r[3] + 0.07), P(s + r[0], d3, r[1] + 0.07), 'liso', CREMA));
    } else {
      cuad(P(a, d2, c0), P(s + 0.5, d2, c0), P(s + 0.75, d2, 4.7), P(a, d2, c1), 'liso', NARANJA);
      cuad(P(s + 3.2, d2, c0), P(b, d2, c0), P(b, d2, 4.1), P(s + 3.7, d2, 3.8), 'liso', NARANJA);
      texto('LIQUIDACION', m, 1.0, 5.85, 0.26, 0.045, CREMA);
      texto('60', m, 0.95, 4.2, 1.3, 0.24, CREMA);
      texto('%', m, 3.35, 4.95, 0.55, 0.11, CREMA);
      texto('Dto', m, 3.3, 4.25, 0.42, 0.08, CREMA);
      disco(s + 1.1, 3.65, 0.16, d3, LOGO);
    }
  };
  valla(23.0, 0);
  valla(28.6, 1);
  valla(39.6, 1);
  valla(45.1, 2);

  // ---------- Curved black wall between showcase and blue wall ----------
  const curva = [[18.8, 1.7], [19.4, 1.28], [20.1, 0.98], [20.9, 0.78], [21.8, 0.68], [22.55, 0.66]];
  for (let i = 0; i + 1 < curva.length; i++) {
    const a = curva[i], b = curva[i + 1], pa = XZ(a[0], a[1]), pb = XZ(b[0], b[1]);
    prisma([pa, pb, [pb[0], 8.4], [pa[0], 8.4]], 0, 7.6, 'liso', i % 2 ? NEGRO : NEGRO2);
    for (let k = 1; k < 9; k++) {
      const y = k * 0.85;
      cuad(P(a[0], a[1] - 0.015, y), P(b[0], b[1] - 0.015, y), P(b[0], b[1] - 0.015, y + 0.015), P(a[0], a[1] - 0.015, y + 0.015), 'liso', JUNTA);
    }
  }

  // ---------- Projecting two-level showcase ----------
  const s0 = 1.6, s1 = 19;
  const vol = (a, b, d, y0, y1, m, c) => {
    const p = XZ(a, d), q = XZ(b, d);
    prisma([p, q, [q[0] + 0.3, 8.35], [p[0] + 0.15, 8.8]], y0, y1, m, c);
  };
  vol(2.0, 18.9, 0.85, 0, 2.5, 'liso', NEGRO);
  B(17.4, 19, 0, 2.5, 0.3, 1.6, 'liso', NEGRO2);
  for (let k = 1; k < 4; k++) Q(2.0, 17.4, k * 0.6, k * 0.6 + 0.015, 0.832, 'liso', JUNTA);
  for (let s = 3.2; s < 17.3; s += 1.2) Q(s, s + 0.015, 0, 2.45, 0.832, 'liso', JUNTA);
  vol(s0 - 0.1, s1, 0.15, 2.45, 3.3, 'liso', NEGRO2);
  vol(s0 + 0.05, s1 - 0.05, 0.27, 3.3, 5.7, 'vidrio', VID);
  vol(s0, s1, 0.15, 5.7, 6.2, 'liso', NEGRO2);
  vol(s0 + 0.05, s1 - 0.05, 0.27, 6.2, 7.4, 'vidrio', VID);
  vol(s0 - 0.05, s1 + 0.05, 0.1, 7.4, 7.55, 'liso', NEGRO);
  // light ceiling strip seen in the upper glazing
  Q(s0 + 0.25, 18.1, 6.98, 7.4, 0.25, 'vidrio', VID_CL);
  const pw = (s1 - s0) / 8;
  for (let i = 0; i <= 8; i++) {
    const s = Math.min(s1 - 0.08, Math.max(s0 + 0.05, s0 + i * pw));
    B(s, s + 0.03, 3.3, 5.7, 0.22, 0.3, 'metal', 0x7f8785);
    if (i > 0 && i < 8 && i !== 4) B(s, s + 0.03, 6.2, 7.4, 0.22, 0.3, 'metal', 0x7f8785);
  }
  B(s0, s0 + 0.28, 6.2, 7.4, 0.15, 0.5, 'liso', NEGRO2);
  B(s0 + 4 * pw - 0.2, s0 + 4 * pw + 0.2, 6.2, 7.4, 0.15, 0.5, 'liso', NEGRO2);
  B(18.1, 18.35, 6.2, 7.4, 0.15, 0.5, 'liso', NEGRO2);
  Q(s0, s1, 3.3, 3.35, 0.2, 'metal', 0xc9ccca);

  // ---------- Blue raking wall behind the showcase, leaning out at the left ----------
  const zb = x => 8.6 - (x - 0.55) * 0.0275;
  const xi = y => 0.55 + (9.6 - y) * 1.35 / 7.1;
  const xd = y => y < 7.3 ? 3.2 : Math.min(22.4, 0.55 + (9.6 - y) * 21.85 / 1.1);
  const franja = (ya, yb, da, db, c) => {
    const ra = xd(ya), rb = ya < 7.3 ? ra : xd(yb);
    cuad([xi(ya), ya, zb(xi(ya)) - da], [ra, ya, zb(ra) - da], [rb, yb, zb(rb) - db], [xi(yb), yb, zb(xi(yb)) - db], 'liso', c);
  };
  for (let y = 2.5; y < 9.4; y += paso) {
    const t = Math.min(y + paso, 9.56), ym = y + (t - y) * 0.5;
    franja(y, ym, 0, 0.07, AZUL_CL);
    franja(ym, t - 0.02, 0.07, 0.01, AZUL);
    franja(t - 0.02, t, 0.01, 0.01, AZUL_J);
  }
  // thickness of the leaning edge, back of the fin, and top trim
  cuad([1.9, 2.5, 8.56], [1.9, 2.5, 8.85], [0.55, 9.6, 8.85], [0.55, 9.6, 8.6], 'liso', AZUL_CL);
  cuad([1.9, 2.5, 8.85], [2.1, 2.5, 8.85], [2.1, 9.45, 8.85], [0.55, 9.6, 8.85], 'liso', AZUL_OSC);
  cuad([1.9, 2.5, 8.56], [2.1, 2.5, 8.56], [2.1, 2.5, 8.85], [1.9, 2.5, 8.85], 'liso', AZUL_OSC);
  cuad([0.55, 9.6, 8.5], [22.4, 8.5, 7.9], [22.4, 8.5, 8.3], [0.55, 9.6, 8.9], 'liso', AZUL_CL);
  cuad([0.55, 9.5, 8.5], [22.4, 8.4, 7.9], [22.4, 8.5, 7.9], [0.55, 9.6, 8.5], 'liso', AZUL_CL);
  cuad([0.55, 9.6, 8.9], [22.4, 8.5, 8.3], [22.4, 8.2, 8.3], [0.55, 9.3, 8.9], 'liso', AZUL_OSC);

  // ---------- Left side facade: white sheet wall, blue eave, Fiotti sign ----------
  cuad([0.55, 8.7, 8.6], [0.55, 8.7, 24.9], [0.55, 9.6, 24.9], [0.55, 9.6, 8.6], 'liso', 0x4a93cf);
  cuad([0.55, 8.7, 8.6], [0.55, 8.7, 24.9], [2.02, 7.3, 24.9], [2.02, 7.3, 8.6], 'liso', AZUL_OSC);
  cuad([0.55, 9.6, 8.6], [0.55, 9.6, 24.9], [2.05, 9.39, 24.9], [2.05, 9.39, 8.6], 'liso', 0x4a93cf);
  cuad([0.55, 8.7, 24.9], [2.02, 7.3, 24.9], [2.02, 9.39, 24.9], [0.55, 9.6, 24.9], 'liso', AZUL_OSC);
  for (let z = 10.5; z < 24.8; z += 2.4) {
    cuad([0.54, 8.7, z], [0.54, 8.7, z + 0.03], [0.54, 9.6, z + 0.03], [0.54, 9.6, z], 'liso', AZUL);
  }
  for (let z = 9.1; z < 24.7; z += 0.45) caja(1.965, 2.01, 3.05, 7.33, z, z + 0.05, 'liso', 0xc4c3bd);
  caja(1.9, 2.02, 2.95, 3.07, 8.8, 24.88, 'liso', 0xe6e5e0);
  pano('izq', 8.85, 24.85, 0, 2.95, 1.97, 'liso', 0x2b2c30);
  [24.6, 21.4, 16.4, 11.0, 8.85].forEach(z => caja(1.85, 2.02, 0, 2.98, z, z + 0.22, 'liso', 0xe2e1dc));
  ventana('izq', 21.75, 24.5, 0.25, 2.75, 1.96, {vidrio: 0x7f8c90, marco: 0x2a2a2c, nx: 3, ny: 1});
  ventana('izq', 9.25, 10.85, 0.05, 2.7, 1.96, {vidrio: 0x6f7b7e, marco: 0x2a2a2c, nx: 2, ny: 1});
  for (let k = 1; k < 5; k++) {
    pano('izq', 16.7, 21.35, k * 0.58, k * 0.58 + 0.02, 1.955, 'liso', 0x3d3e43);
    pano('izq', 11.3, 16.35, k * 0.58, k * 0.58 + 0.02, 1.955, 'liso', 0x3d3e43);
  }
  const GR = 0x3a3d42, CEL = 0x55b4e0;
  texto('Fiotti', (u, v, k) => [k ? 1.97 : 1.82, v, 16.2 - u], 0, 4.7, 1.7, 0.36, [GR, GR, GR, CEL, CEL, GR], true);
  [23.2, 19.0, 13.8].forEach(z => caja(1.7, 2.0, 3.3, 3.42, z, z + 0.25, 'metal', 0x4a4a4a));

  // ---------- Back and roof ----------
  rejilla(38, 49, 4.4, 5.8, 4, 1, (a, b, c, d) =>
    ventana('fondo', a, b, c, d, 36.9, {vidrio: 0x7d888c, marco: 0x4a4c4f, saliente: 0.05, nx: 2}), {margenX: 0.35, margenY: 0});
  pano('fondo', 41, 45, 0, 3.2, 36.93, 'metal', 0x6d7276);
  for (let k = 1; k < 8; k++) pano('fondo', 41, 45, k * 0.4, k * 0.4 + 0.03, 36.95, 'metal', 0x54585c);
  caja(36.9, 50, 7.5, 7.8, 36.65, 36.9, 'concreto', 0x7e7e7b);
  caja(36.9, 37.15, 7.5, 7.8, 24, 36.65, 'concreto', 0x7e7e7b);
  caja(49.75, 50, 7.5, 7.8, 24, 36.65, 'concreto', 0x7e7e7b);
  caja(49.75, 50, 8.3, 8.5, 1.2, 23.6, 'concreto', 0x7e7e7b);
  for (let x = 24; x < 49.5; x += 1.5) caja(x, x + 0.08, 8.28, 8.36, 6, 23.4, 'metal', 0x757a7f);
  for (let x = 26; x < 48; x += 6) caja(x, x + 1.1, 8.28, 8.42, 9, 20, 'liso', 0xc3cbcc);
  for (let x = 38.5; x < 49.5; x += 1.5) caja(x, x + 0.08, 7.48, 7.56, 24, 36.6, 'metal', 0x757a7f);
  caja(31, 33, 8.28, 9.2, 14, 15.6, 'metal', 0x9a9fa2);
  // antenna mast
  caja(17.9, 18.3, 8.3, 8.8, 10.9, 11.3, 'concreto', 0x77777a);
  caja(18.05, 18.15, 8.7, 11.2, 11.05, 11.15, 'metal', 0x2d2d30);
  caja(18.075, 18.125, 11.15, 12.6, 11.075, 11.125, 'metal', 0x2d2d30);
}
