export const medidas = { ancho: 17, fondo: 19.6, alto: 6.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // Lot edges
  const F = x => (x - 3.6) * 0.6 / 8.4;
  const L = z => 3.6 - 3.6 * z / 19.6 + 0.12;
  const R = z => 12 + 5 * (z - 0.6) / 19 - 0.12;
  const mix = (a, b, t) => a + (b - a) * t;

  // Oblique wall with thickness, following the front line
  function muro(xa, xb, y0, y1, set, th, mat, col, top) {
    const a = F(xa) + set, b = F(xb) + set;
    cuad([xa, y0, a], [xb, y0, b], [xb, y1, b], [xa, y1, a], mat, col);
    cuad([xb, y0, b + th], [xa, y0, a + th], [xa, y1, a + th], [xb, y1, b + th], mat, col);
    cuad([xa, y1, a], [xb, y1, b], [xb, y1, b + th], [xa, y1, a + th], mat, top || col);
    cuad([xa, y0, a + th], [xa, y0, a], [xa, y1, a], [xa, y1, a + th], mat, col);
    cuad([xb, y0, b], [xb, y0, b + th], [xb, y1, b + th], [xb, y1, b], mat, col);
  }
  // Paint patch on the front wall
  function pf(xa, xb, y0, y1, off, col, mat) {
    cuad([xa, y0, F(xa) + off], [xb, y0, F(xb) + off], [xb, y1, F(xb) + off], [xa, y1, F(xa) + off], mat || 'liso', col);
  }
  function poli(p, off, col) {
    const v = p.map(q => [q[0], q[1], F(q[0]) + off]);
    cuad(v[0], v[1], v[2], v[3], 'liso', col);
  }
  function trazo(pts, w, off, col) {
    for (let i = 0; i < pts.length - 1; i++) {
      const [x0, y0] = pts[i], [x1, y1] = pts[i + 1];
      const d = Math.hypot(x1 - x0, y1 - y0) || 1;
      const nx = -(y1 - y0) / d * w / 2, ny = (x1 - x0) / d * w / 2;
      poli([[x0 - nx, y0 - ny], [x1 - nx, y1 - ny], [x1 + nx, y1 + ny], [x0 + nx, y0 + ny]], off, col);
    }
  }

  // Yard floor
  cuad([3.72, 0.04, 0.1], [11.88, 0.04, 0.65], [R(19.5), 0.04, 19.5], [L(19.5), 0.04, 19.5], 'concreto', 0x77716a);

  // ---------- FRONT WALL ----------
  muro(3.65, 6.3, 0, 2.85, 0, 0.22, 'concreto', 0xc9c6bd, 0x8b867c);
  muro(6.3, 8.7, 0, 2.9, 0.02, 0.22, 'concreto', 0xc2bfb7, 0x8b867c);
  // stained plinth, damp streaks, pilaster joints
  pf(4.2, 6.3, 0, 0.32, -0.012, 0x827c70, 'concreto');
  pf(6.3, 8.7, 0, 0.28, 0.006, 0x79746a, 'concreto');
  pf(6.24, 6.36, 0, 2.87, -0.015, 0x9b968b, 'concreto');
  pf(8.55, 8.72, 0, 2.9, -0.01, 0x8f8a80, 'concreto');
  for (let i = 0; i < 14; i++) {
    const x = 4.3 + i * 0.3, h = 0.15 + ((i * 7) % 5) * 0.07;
    pf(x, x + 0.16, 2.84 - h, 2.84, -0.01, i % 2 ? 0xa5a095 : 0x969085, 'concreto');
  }

  // Graffiti 1: pale yellow letters, black outline, blue shadow
  const letras1 = [
    [[4.35, 1.75], [4.42, 0.65], [4.75, 0.6]],
    [[4.8, 0.6], [4.95, 1.7], [5.15, 0.65]],
    [[5.25, 0.6], [5.28, 1.65], [5.55, 0.75], [5.6, 1.75]],
    [[5.98, 1.65], [5.72, 1.4], [6.02, 1.0], [5.74, 0.65]]
  ];
  letras1.forEach(l => trazo(l.map(q => [q[0] + 0.05, q[1] - 0.06]), 0.3, -0.016, 0x4d6fa8));
  letras1.forEach(l => trazo(l, 0.27, -0.021, 0x202024));
  letras1.forEach(l => trazo(l, 0.17, -0.026, 0xe4dfa6));
  // blue tag above
  trazo([[4.75, 2.1], [4.8, 2.45], [4.98, 2.3], [4.8, 2.22]], 0.035, -0.018, 0x3b4a86);
  trazo([[5.05, 2.4], [5.07, 2.15], [5.22, 2.15], [5.24, 2.42]], 0.035, -0.018, 0x3b4a86);
  trazo([[5.35, 2.12], [5.36, 2.44], [5.55, 2.4], [5.52, 2.14], [5.35, 2.12]], 0.035, -0.018, 0x3b4a86);
  trazo([[4.7, 1.98], [5.2, 2.04], [5.7, 1.98]], 0.03, -0.018, 0x3b4a86);

  // Graffiti 2: large black letters with grey-green fill
  const letras2 = [
    [[6.55, 0.55], [6.6, 2.0], [6.95, 1.6], [6.65, 1.25], [6.98, 0.6]],
    [[7.15, 2.0], [7.08, 0.7], [7.42, 0.6], [7.45, 1.95]],
    [[7.9, 1.95], [7.6, 1.7], [7.65, 0.7], [7.95, 0.6], [7.93, 1.15]],
    [[8.12, 0.55], [8.15, 1.8], [8.4, 1.0], [8.45, 1.75]]
  ];
  letras2.forEach(l => trazo(l, 0.33, 0.004, 0x17191b));
  letras2.forEach(l => trazo(l.map(q => [q[0] + 0.03, q[1] + 0.03]), 0.11, -0.002, 0x7f9a92));
  trazo([[6.45, 0.45], [7.4, 0.52], [8.45, 0.45]], 0.09, 0.0, 0x17191b);
  trazo([[6.6, 2.35], [6.8, 2.5], [6.85, 2.3], [7.05, 2.48]], 0.03, 0.004, 0x3c3c42);

  // Small dark window near the right end
  ventana('frente', 8.14, 8.52, 1.95, 2.45, F(8.14) - 0.005, { vidrio: 0x20262a, marco: 0x5e5448, grosor: 0.05, saliente: 0.05, nx: 2, ny: 1 });

  // ---------- VERTICAL ORANGE SIGN ----------
  caja(3.64, 4.2, 0.1, 2.8, -0.07, 0.06, 'liso', 0xc98532);
  const col1 = 'MATERIAL', col2 = 'DEMOLICIONES';
  for (let i = 0; i < col1.length; i++) {
    const h = 2.5 / col1.length, y = 2.7 - (i + 1) * h;
    aviso('frente', 3.67, 3.91, y, y + h, -0.08, col1[i], { fondo: 0xc98532, tinta: 0x3a2414 });
  }
  for (let i = 0; i < col2.length; i++) {
    const h = 2.5 / col2.length, y = 2.7 - (i + 1) * h;
    aviso('frente', 3.93, 4.17, y, y + h, -0.08, col2[i], { fondo: 0xc98532, tinta: 0x3a2414 });
  }

  // ---------- BLOCKED-UP BAY WITH BLUE MURAL ----------
  muro(8.7, 10.6, 0, 2.62, 0.14, 0.18, 'concreto', 0xb9b6ae);
  muro(8.68, 10.95, 2.6, 2.92, 0.0, 0.34, 'concreto', 0x4b4640, 0x5d574f);
  for (let j = 0; j < 3; j++) for (let i = 0; i < 5; i++) {
    const x = 8.74 + i * 0.37;
    pf(x, x + 0.34, 2.02 + j * 0.19, 2.18 + j * 0.19, 0.13, (i + j) % 2 ? 0xcfccc5 : 0xbdb9b1);
  }
  pf(8.72, 10.58, 0.3, 1.75, 0.128, 0x4f7fa6);
  poli([[8.72, 1.7], [9.35, 1.7], [9.2, 2.05], [8.85, 1.95]], 0.127, 0x4f7fa6);
  poli([[9.9, 1.7], [10.58, 1.7], [10.5, 2.0], [10.05, 2.08]], 0.127, 0x4f7fa6);
  poli([[8.75, 0.35], [9.3, 0.3], [9.25, 1.0], [8.85, 1.2]], 0.122, 0x35587c);
  poli([[10.05, 0.35], [10.55, 0.4], [10.5, 1.25], [10.15, 1.0]], 0.122, 0x6d9dbd);
  poli([[9.5, 0.4], [9.88, 0.4], [9.95, 1.25], [9.48, 1.2]], 0.118, 0xc08a68);
  poli([[9.36, 1.3], [10.02, 1.25], [9.95, 1.8], [9.45, 1.85]], 0.116, 0xcf9a78);
  trazo([[9.4, 1.55], [9.65, 1.45], [9.98, 1.6]], 0.05, 0.11, 0x8b4b49);
  trazo([[8.85, 0.6], [9.1, 1.5], [9.3, 0.8]], 0.06, 0.112, 0x26394f);
  trazo([[10.15, 1.6], [10.35, 0.9], [10.5, 1.5]], 0.06, 0.112, 0x26394f);
  trazo([[8.95, 2.15], [9.1, 2.42], [9.25, 2.15], [9.4, 2.42], [9.55, 2.18]], 0.03, 0.12, 0x6d5a78);
  pf(8.72, 10.58, 0, 0.3, 0.125, 0x5d574e, 'concreto');

  // Red-painted pillar
  muro(10.6, 11.0, 0, 2.9, -0.01, 0.36, 'concreto', 0x9d968b);
  pf(10.61, 10.88, 0.1, 2.3, -0.022, 0x9b3a32);
  poli([[10.61, 2.3], [10.88, 2.3], [10.78, 2.6], [10.64, 2.5]], -0.022, 0x9b3a32);
  for (let i = 0; i < 5; i++) trazo([[10.68, 0.55 + i * 0.36], [10.82, 0.72 + i * 0.36]], 0.04, -0.03, 0x3b2422);

  // Razor wire coils over the bay
  for (let k = 0; k < 11; k++) {
    const cx = 8.75 + k * 0.21, cy = 3.09, r = 0.21, c = [];
    for (let s = 0; s <= 8; s++) c.push([cx + r * Math.cos(s * Math.PI / 4), cy + r * Math.sin(s * Math.PI / 4)]);
    trazo(c, 0.022, 0.12, 0xa3a5a5);
  }

  // ---------- DEMOLICIONES BILLBOARD ----------
  const sx0 = 5.3, sx1 = 9.1, sz = 0.3;
  caja(sx0, sx1, 2.88, 4.7, sz, sz + 0.1, 'metal', 0x8a7f4a);
  for (const x of [5.35, 6.6, 7.8, 8.98]) caja(x, x + 0.08, 0, 4.66, sz + 0.09, sz + 0.19, 'metal', 0x4d463c);
  pano('frente', sx0 + 0.04, sx1 - 0.04, 2.92, 4.66, sz - 0.01, 'liso', 0xd8c651);
  aviso('frente', 5.42, 8.5, 4.02, 4.6, sz - 0.02, 'DEMOLICIONES', { fondo: 0xd8c651, tinta: 0x5b4a22 });
  // faded secondary lettering
  for (let j = 0; j < 3; j++) {
    const y = 3.72 - j * 0.24;
    for (let i = 0; i < 13; i++) {
      if ((i * 3 + j * 5) % 7 === 0) continue;
      pano('frente', 5.5 + i * 0.19, 5.63 + i * 0.19, y, y + 0.13, sz - 0.02, 'liso', 0xab9540);
    }
  }
  for (let i = 0; i < 9; i++) pano('frente', 5.5 + i * 0.27, 5.7 + i * 0.27, 2.97, 3.17, sz - 0.02, 'liso', 0x9b8436);
  // excavator drawing and small logo
  pano('frente', 8.35, 8.82, 3.05, 3.16, sz - 0.02, 'liso', 0x3b3626);
  pano('frente', 8.48, 8.76, 3.16, 3.42, sz - 0.02, 'liso', 0x6b5a28);
  const g = (a, b) => cuad([a[0], a[1], sz - 0.02], [b[0], b[1], sz - 0.02], [b[0], b[1] + 0.07, sz - 0.02], [a[0], a[1] + 0.07, sz - 0.02], 'liso', 0x3b3626);
  g([8.2, 3.62], [8.52, 3.36]);
  g([8.02, 3.3], [8.22, 3.62]);
  cuad([8.65, 4.3, sz - 0.02], [8.95, 4.3, sz - 0.02], [8.81, 4.54, sz - 0.02], [8.79, 4.54, sz - 0.02], 'liso', 0x5b4a22);

  // ---------- SHEDS BEHIND THE WALL ----------
  const zA = 1.6, zB = 11, zC = 19.5, xM = 11;
  const yA0 = 3.35, yA1 = 3.8, yB0 = 3.6, yB1 = 3.05;
  caja(L(zA), xM, 0, yA0, zA, zA + 0.12, 'liso', 0x5a4c3f);
  rejilla(4.2, 10.7, 2.15, 3.27, 5, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, zA, { vidrio: 0x2b3437, marco: 0x6b5a48, nx: 3, ny: 2 });
  }, { margenX: 0.1, margenY: 0.02 });

  // Left side: zinc and timber sheets, following the lot edge
  const chapas = [0x6f6a62, 0x7f7b74, 0x5d5148, 0x8b8882, 0x665a4e];
  const nS = 26;
  for (let i = 0; i < nS; i++) {
    const z0 = mix(0.1, zC, i / nS), z1 = mix(0.1, zC, (i + 1) / nS);
    const top = z => z < zA ? 2.75 : z <= zB ? mix(yA0, yA1, (z - zA) / (zB - zA)) - 0.02 : mix(yB0, yB1, (z - zB) / (zC - zB)) - 0.02;
    const zm = (z0 + z1) / 2, t = top(zm) - 0.02;
    cuad([L(z1), 0, z1], [L(z0), 0, z0], [L(z0), t, z0], [L(z1), t, z1], i % 3 === 2 ? 'liso' : 'metal', chapas[(i * 3) % 5]);
    cuad([L(z0) - 0.03, 0, z0 + 0.05], [L(z0) - 0.03, 0, z0], [L(z0) - 0.03, t, z0], [L(z0) - 0.03, t, z0 + 0.05], 'liso', 0x453b32);
  }
  for (const y of [0.5, 1.5, 2.5])
    cuad([L(zC) - 0.04, y, zC], [L(0.1) - 0.04, y, 0.1], [L(0.1) - 0.04, y + 0.09, 0.1], [L(zC) - 0.04, y + 0.09, zC], 'liso', 0x4a4037);
  // dark metal side gate
  cuad([L(4.4) - 0.06, 0.05, 4.4], [L(1.4) - 0.06, 0.05, 1.4], [L(1.4) - 0.06, 2.6, 1.4], [L(4.4) - 0.06, 2.6, 4.4], 'metal', 0x2d2b2a);
  for (let i = 0; i <= 10; i++) {
    const z = 1.42 + i * 0.29;
    cuad([L(z + 0.05) - 0.08, 0.05, z + 0.05], [L(z) - 0.08, 0.05, z], [L(z) - 0.08, 2.65, z], [L(z + 0.05) - 0.08, 2.65, z + 0.05], 'metal', 0x4b4643);
  }

  // Corrugated roofs
  const zinc = [0xa9adae, 0x969a9b, 0xb8bbba, 0x8d8178, 0xa0a4a6, 0x7d695b, 0xb0b3b2];
  function cubierta(z0, z1, y0, y1, n, s) {
    const lx = z => L(z) - 0.06;
    for (let i = 0; i < n; i++) {
      const a = i / n, b = (i + 1) / n;
      for (let k = 0; k < 3; k++) {
        const u = k / 3, v = (k + 1) / 3;
        const za = mix(z0, z1, u), zb = mix(z0, z1, v), ya = mix(y0, y1, u), yb = mix(y0, y1, v);
        cuad([mix(lx(za), xM, a), ya, za], [mix(lx(za), xM, b), ya, za], [mix(lx(zb), xM, b), yb, zb], [mix(lx(zb), xM, a), yb, zb], 'metal', zinc[(i * 3 + k * 2 + s) % 7]);
      }
      for (let r = 0; r < 4; r++) {
        const t = a + (r + 0.3) / (4 * n), w = 0.05;
        const xa = mix(lx(z0), xM, t), xb = mix(lx(z1), xM, t);
        cuad([xa, y0 + 0.025, z0], [xa + w, y0 + 0.025, z0], [xb + w, y1 + 0.025, z1], [xb, y1 + 0.025, z1], 'metal', 0x858a8c);
      }
    }
  }
  cubierta(zA - 0.35, zB + 0.1, yA0, yA1, 9, 0);
  cubierta(zB, zC, yB0, yB1, 10, 3);
  // step between the two roofs
  caja(L(zB), xM, 3.4, yA1 - 0.02, zB - 0.05, zB + 0.05, 'liso', 0x5a4c3f);
  // tyres / timber weights lying on the roof
  for (let i = 0; i < 7; i++) {
    const x = 4 + i * 0.95, z = 2.4 + ((i * 5) % 7) * 1.1;
    const y = mix(yA0, yA1, (z - zA) / (zB - zA));
    caja(x, x + 0.7, y - 0.06, y + 0.12, z, z + 0.14, 'liso', i % 2 ? 0x6b5442 : 0x8a8075);
  }
  // stacked salvaged material behind the wall
  caja(9.35, 9.45, 0, 4.1, 0.95, 1.05, 'liso', 0x5d4c3c);
  for (let i = 0; i < 6; i++) {
    const x = 9.3 + i * 0.12;
    cuad([x + 0.12, 2.7, 0.85], [x + 0.24, 2.7, 0.85], [x + 0.12, 4.12 - i * 0.02, 1.0], [x, 4.12 - i * 0.02, 1.0], 'metal', i % 2 ? 0x8f8878 : 0xb1aa98);
  }
  caja(9.3, 10.1, 0, 2.75, 0.84, 1.1, 'liso', 0x6e5b48);

  // ---------- BRICK VOLUME ON THE RIGHT ----------
  const zf = 0.72, yp = 3.8, yr = 3.5, bx = 11.9;
  const rojo = 0x8a5140;
  cuad([10.98, 0, zf], [bx, 0, zf], [bx, yp, zf], [10.98, yp, zf], 'ladrillo', rojo);
  pano('frente', 11.0, 11.42, 0.35, 2.35, zf - 0.012, 'liso', 0x9fae98);
  pano('frente', 11.46, 11.88, 0.3, 2.5, zf - 0.012, 'ladrillo', 0xaaa399);
  pano('frente', 11.0, 11.88, 2.55, 2.75, zf - 0.015, 'concreto', 0x7c756c);
  pano('frente', 11.0, 11.88, 0, 0.3, zf - 0.015, 'concreto', 0x5f5850);
  // right wall along the oblique lot edge
  const R2 = z => mix(bx, R(zC), (z - zf) / (zC - zf));
  function pd(z0, z1, y0, y1, off, mat, col) {
    cuad([R2(z0) + off, y0, z0], [R2(z1) + off, y0, z1], [R2(z1) + off, y1, z1], [R2(z0) + off, y1, z0], mat, col);
  }
  pd(zf, zC, 0, yp, 0, 'ladrillo', rojo);
  for (let i = 0; i < 6; i++) {
    const z0 = mix(zf, zC, i / 6), z1 = mix(zf, zC, (i + 1) / 6);
    pd(z0 + 0.25, z1, 0.35, 2.45 + (i % 2) * 0.12, 0.02, 'ladrillo', i % 2 ? 0xb0aaa0 : 0xa39c92);
    pd(z0, z0 + 0.25, 0, yp, 0.04, 'concreto', 0x857e74);
  }
  pd(zf, zC, 2.6, 2.8, 0.045, 'concreto', 0x7c756c);
  pd(zf, zC, 0, 0.32, 0.03, 'concreto', 0x5f5850);
  // inner parapet faces and coping
  cuad([R2(zf) - 0.2, yr - 0.1, zf], [R2(zC) - 0.2, yr - 0.1, zC], [R2(zC) - 0.2, yp, zC], [R2(zf) - 0.2, yp, zf], 'ladrillo', 0x77483a);
  cuad([R2(zf) - 0.2, yp, zf], [R2(zf), yp, zf], [R2(zC), yp, zC], [R2(zC) - 0.2, yp, zC], 'ladrillo', 0x7b5547);
  caja(10.98, bx, yr - 0.1, yp, zf + 0.01, zf + 0.2, 'ladrillo', 0x7b4a3b);
  caja(10.94, 11.08, 0, yp, zf + 0.1, zC, 'ladrillo', 0x80503f);
  // loose bricks on the parapet
  for (let i = 0; i < 9; i++) {
    const z = 1.4 + i * 1.9, x = R2(z) - 0.18;
    caja(x, x + 0.16, yp - 0.02, yp + 0.1 + (i % 3) * 0.06, z, z + 0.35, 'ladrillo', 0x92594a);
  }
  // metal roof of the brick volume
  for (let i = 0; i < 9; i++) {
    const z0 = mix(zf + 0.1, zC, i / 9), z1 = mix(zf + 0.1, zC, (i + 1) / 9);
    cuad([11, yr + 0.05, z0], [R2(z0) - 0.1, yr, z0], [R2(z1) - 0.1, yr, z1], [11, yr + 0.05, z1], 'metal', zinc[(i * 2 + 1) % 7]);
    caja(11.02, R2(z0) - 0.12, yr - 0.02, yr + 0.08, z0, z0 + 0.06, 'metal', 0x7b7f80);
  }

  // White corrugated panel raised on poles
  caja(10.62, 10.74, 0, 6.3, 2.5, 2.62, 'liso', 0x55493d);
  caja(12.02, 12.1, 3.3, 5.2, 2.5, 2.6, 'liso', 0x6d6256);
  caja(10.7, 12.08, 4.2, 5.2, 2.46, 2.51, 'metal', 0xd9dbd8);
  for (let i = 0; i < 11; i++) pano('frente', 10.75 + i * 0.12, 10.79 + i * 0.12, 4.22, 5.18, 2.45, 'metal', 0xb4b8b7);

  // ---------- BACK ----------
  caja(L(zC), 11, 0, yB1, zC - 0.12, zC, 'concreto', 0x9a9388);
  caja(11, R2(zC), 0, yp, zC - 0.12, zC, 'ladrillo', rojo);
  for (let i = 0; i < 5; i++) caja(0.4 + i * 2.6, 0.6 + i * 2.6, 0, yB1, zC - 0.1, zC + 0.05, 'concreto', 0x7f786e);
  ventana('fondo', 3.8, 5.0, 1.3, 2.3, zC, { vidrio: 0x2b3437, marco: 0x6b5a48, nx: 2, ny: 1 });
  ventana('fondo', 12.8, 14.0, 1.3, 2.3, zC, { vidrio: 0x2b3437, marco: 0x6b5a48, nx: 2, ny: 1 });
  pano('fondo', 7.0, 8.0, 0, 2.1, zC + 0.02, 'metal', 0x4a4643);
}
