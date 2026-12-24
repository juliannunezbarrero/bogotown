export const medidas = { ancho: 10.1, fondo: 26.4, alto: 6.78 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x4b565c, GRIS2 = 0x3c464b, NEGRO = 0x1d1f21, BLANCO = 0xd3d2ca;
  const CORTINA = 0x737c7e, MARCO = 0x24282a, VID = 0x1b2327, LILA = 0xa9a5e0;
  const X0 = 0.06, X1 = 10.1, ZM = 14, ZF = 26.3;

  // ---------- Massing ----------
  caja(0.16, X1, 0, 3.3, 0.5, ZM, 'liso', GRIS2);
  caja(0.16, X1, 3.3, 6.2, 0, ZM, 'liso', GRIS);
  caja(0.16, X1, 0, 5.5, ZM, ZF, 'concreto', 0x8d8f8c);
  // painted side wall towards the side street
  caja(X0, 0.16, 0, 6.7, 0.02, ZM, 'concreto', BLANCO);
  caja(X0, 0.16, 0, 5.9, ZM, ZF, 'concreto', BLANCO);

  // parapets
  caja(X0, X1, 6.2, 6.7, 0, 0.2, 'liso', GRIS);
  caja(9.92, X1, 6.2, 6.7, 0.2, ZM, 'liso', GRIS);
  caja(0.16, 9.92, 6.2, 6.7, ZM - 0.18, ZM, 'concreto', 0x85837d);
  caja(9.92, X1, 5.5, 5.9, ZM, ZF, 'concreto', 0x85837d);
  caja(0.16, 9.92, 5.5, 5.9, ZF - 0.18, ZF, 'concreto', 0x85837d);
  // copings
  caja(X0, X1, 6.7, 6.78, -0.06, 0.24, 'metal', 0x343c40);
  caja(9.9, X1, 6.7, 6.78, 0.24, ZM, 'metal', 0x343c40);
  caja(X0, 0.2, 6.7, 6.76, 0.24, ZM, 'ladrillo', 0x8a6552);
  caja(X0, 0.2, 5.9, 5.96, ZM, ZF, 'ladrillo', 0x8a6552);

  // corrugated roofs hidden behind the parapets
  inclinado(0.16, 9.92, 6.55, 0.2, 6.25, ZM - 0.18, 'metal', 0x8b9090);
  inclinado(0.16, 9.92, 5.8, ZM, 5.55, ZF - 0.18, 'metal', 0x85898a);
  for (let i = 1; i < 14; i++) {
    const x = 0.16 + i * 0.697;
    inclinado(x - 0.05, x + 0.05, 6.58, 0.2, 6.28, ZM - 0.18, 'metal', 0x737879);
    inclinado(x - 0.05, x + 0.05, 5.83, ZM, 5.58, ZF - 0.18, 'metal', 0x6f7475);
  }

  // ---------- Ground floor ----------
  caja(X0, 1.0, 0, 3.3, 0, 0.5, 'liso', NEGRO);
  caja(9.6, X1, 0, 3.3, 0, 0.5, 'liso', NEGRO);
  caja(4.45, 4.7, 0, 2.5, 0.2, 0.5, 'liso', NEGRO);
  caja(1.0, 9.6, 2.5, 3.3, 0, 0.5, 'liso', NEGRO);
  caja(1.0, 9.6, 0, 0.07, 0, 0.5, 'concreto', 0x8a8a85);

  // left bay: grey shutters with a glazed strip above
  caja(1.0, 4.45, 0.07, 1.5, 0.42, 0.5, 'metal', CORTINA);
  rejilla(1.0, 4.45, 1.5, 2.5, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 0.5, { vidrio: VID, marco: 0x8b9190, grosor: 0.05, nx: 3, ny: 2 });
  });
  for (let i = 0; i <= 12; i++) {
    const x = 1.02 + i * 0.2825;
    caja(x - 0.012, x + 0.012, 0.07, 1.5, 0.4, 0.42, 'metal', 0x596164);
  }
  // right bay: folding metal doors
  caja(4.7, 9.6, 0.07, 1.95, 0.42, 0.5, 'metal', CORTINA);
  rejilla(4.7, 9.6, 1.95, 2.5, 5, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 0.5, { vidrio: VID, marco: 0x7b8383, grosor: 0.05, nx: 2 });
  });
  for (let i = 0; i <= 20; i++) {
    const x = 4.72 + i * 0.243, w = i % 4 === 0 ? 0.035 : 0.012;
    caja(x - w / 2, x + w / 2, 0.07, 1.95, 0.39, 0.42, 'metal', i % 4 === 0 ? 0x464e51 : 0x5d6568);
  }
  // poster on the right pier
  pano('frente', 9.68, 10.02, 1.2, 2.0, -0.015, 'liso', 0x9b9a92);
  pano('frente', 9.74, 9.96, 1.45, 1.85, -0.025, 'liso', 0x3b3d40);

  // brush stroke helper for the front
  const trazo = (xa, ya, xb, yb, w, z, col) => {
    const dx = xb - xa, dy = yb - ya, l = Math.sqrt(dx * dx + dy * dy) || 1;
    const nx = -dy / l * w / 2, ny = dx / l * w / 2;
    cuad([xa + nx, ya + ny, z], [xb + nx, yb + ny, z], [xb - nx, yb - ny, z], [xa - nx, ya - ny, z], 'liso', col);
  };
  const linea = (pts, w, z, col) => {
    for (let i = 0; i < pts.length - 1; i++) trazo(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], w, z, col);
  };
  // black tag on the shutters
  linea([[4.75, 1.3], [5.1, 1.42], [4.95, 0.95]], 0.05, 0.38, 0x111111);
  linea([[5.1, 1.0], [5.25, 1.35], [5.4, 1.0], [5.6, 1.35], [5.5, 0.75], [5.35, 0.5]], 0.05, 0.38, 0x111111);
  linea([[5.3, 0.65], [6.15, 0.55]], 0.05, 0.38, 0x111111);
  linea([[5.95, 0.7], [6.18, 0.55], [5.95, 0.42]], 0.05, 0.38, 0x111111);

  // ---------- Wavy canopy ----------
  const P = [[0, 2.35], [0.8, 2.92], [1.9, 3.2], [3.3, 3.14], [5.0, 2.85], [6.6, 2.68], [8.0, 2.78], [9.2, 3.12], [10.1, 3.55]];
  const onda = [];
  for (let i = 0; i < P.length - 1; i++) {
    const a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], d = P[Math.min(P.length - 1, i + 2)];
    const h = c[0] - b[0];
    const m1 = (c[1] - a[1]) / (c[0] - a[0]) * h, m2 = (d[1] - b[1]) / (d[0] - b[0]) * h;
    for (let k = 0; k < 4; k++) {
      const t = k / 4, t2 = t * t, t3 = t2 * t;
      onda.push([b[0] + h * t, (2 * t3 - 3 * t2 + 1) * b[1] + (t3 - 2 * t2 + t) * m1 + (-2 * t3 + 3 * t2) * c[1] + (t3 - t2) * m2]);
    }
  }
  onda.push(P[P.length - 1]);
  const ZC = -1.25, E = 0.13;
  for (let i = 0; i < onda.length - 1; i++) {
    const [xa, ya] = onda[i], [xb, yb] = onda[i + 1];
    cuad([xa, ya, ZC], [xb, yb, ZC], [xb, yb, 0.02], [xa, ya, 0.02], 'concreto', 0x9c9b94);
    cuad([xa, ya - E, ZC], [xb, yb - E, ZC], [xb, yb - E, 0.02], [xa, ya - E, 0.02], 'liso', 0x55595a);
    cuad([xa, ya - E, ZC], [xb, yb - E, ZC], [xb, yb, ZC], [xa, ya, ZC], 'liso', 0xc9c7bd);
  }
  for (const [x, y] of [P[0], P[P.length - 1]])
    cuad([x, y - E, ZC], [x, y - E, 0.02], [x, y, 0.02], [x, y, ZC], 'liso', 0xc9c7bd);

  // ---------- Upper floor ----------
  pano('frente', X0, X1, 3.3, 3.42, -0.01, 'liso', NEGRO);
  ventana('frente', 0.95, 4.6, 3.5, 5.25, 0, { vidrio: VID, marco: MARCO, grosor: 0.07, nx: 3 });
  ventana('frente', 5.5, 9.4, 3.5, 5.25, 0, { vidrio: VID, marco: MARCO, grosor: 0.07, nx: 3 });
  // subtle facade joints
  caja(X0, X1, 6.02, 6.07, -0.025, 0, 'liso', GRIS2);
  caja(5.02, 5.06, 3.42, 6.02, -0.015, 0, 'liso', GRIS2);

  // signs in the windows
  aviso('frente', 1.35, 2.4, 4.35, 4.95, -0.07, 'NO SE VENDE', { fondo: 0xe0b43c, tinta: 0xa3261c });
  aviso('frente', 5.55, 7.15, 4.83, 5.2, -0.07, 'BILLAR', { fondo: 0x14201a, tinta: 0x35c94a });

  // left window: blue / lilac wildstyle graffiti
  const ZG = -0.065;
  cuad([2.45, 4.0, ZG], [3.3, 3.62, ZG], [4.35, 4.1, ZG], [3.4, 5.0, ZG], 'liso', 0x4f61a8);
  cuad([2.75, 4.35, ZG - 0.004], [3.35, 3.85, ZG - 0.004], [3.75, 4.35, ZG - 0.004], [3.2, 4.8, ZG - 0.004], 'liso', 0x7fa0d2);
  linea([[2.2, 4.1], [2.7, 4.45], [2.5, 4.9], [3.05, 4.55], [3.3, 5.1], [3.5, 4.5], [4.0, 4.85], [3.85, 4.35], [4.45, 4.2], [3.9, 4.0], [4.3, 3.62], [3.6, 3.85], [3.2, 3.6], [3.0, 3.95], [2.4, 3.7], [2.7, 4.1], [2.2, 4.1]], 0.07, ZG - 0.008, LILA);
  linea([[2.9, 4.4], [3.2, 4.1], [3.1, 4.6], [3.5, 4.2], [3.7, 4.45]], 0.07, ZG - 0.012, 0x2a2f5c);
  linea([[2.7, 4.0], [3.3, 3.9], [3.8, 4.15]], 0.05, ZG - 0.012, 0xd7d6f2);

  // right window: lilac flask character
  const cx = 7.05, cy = 4.05, R = 0.52, aro = [];
  for (let i = 0; i <= 14; i++) {
    const t = i / 14 * Math.PI * 2;
    aro.push([cx + Math.cos(t) * R * 1.2, cy + Math.sin(t) * R * 0.85]);
  }
  for (let i = 0; i < 14; i++)
    cuad([cx, cy, ZG], [aro[i][0], aro[i][1], ZG], [aro[i + 1][0], aro[i + 1][1], ZG], [cx, cy, ZG], 'liso', 0x6d66a5);
  linea(aro, 0.08, ZG - 0.006, LILA);
  cuad([6.82, 4.42, ZG], [7.25, 4.42, ZG], [7.2, 4.8, ZG], [6.86, 4.8, ZG], 'liso', 0x6d66a5);
  linea([[6.82, 4.42], [6.86, 4.78], [6.7, 4.82], [7.36, 4.82], [7.2, 4.78], [7.25, 4.42]], 0.06, ZG - 0.006, LILA);
  linea([[6.65, 4.1], [6.85, 4.22], [7.0, 4.05], [7.2, 4.22], [7.45, 4.08]], 0.05, ZG - 0.01, 0xe0dff5);
  linea([[6.8, 3.85], [7.05, 3.76], [7.3, 3.87]], 0.05, ZG - 0.01, 0xe0dff5);
  // right window: stacked arrows
  linea([[8.5, 3.6], [8.5, 5.1]], 0.05, ZG, 0xb9b8d8);
  for (let i = 0; i < 4; i++) {
    const y = 3.75 + i * 0.34;
    linea([[8.1, y], [8.5, y + 0.3], [8.9, y]], 0.05, ZG - 0.004, 0xb9b8d8);
  }

  // old white light boxes on the left corner
  caja(X0, 0.75, 5.1, 5.95, -0.35, 0, 'liso', 0xc3c5c1);
  caja(X0, 0.65, 4.1, 4.9, -0.3, 0, 'liso', 0xb4b7b4);
  pano('frente', 0.12, 0.69, 5.16, 5.89, -0.36, 'liso', 0xd9dad5);
  pano('frente', 0.12, 0.59, 4.16, 4.84, -0.31, 'liso', 0xcacbc6);

  // slanted arms carrying floodlights
  for (const x of [0.85, 5.05, 9.75]) {
    cuad([x - 0.03, 3.45, 0], [x + 0.03, 3.45, 0], [x + 0.03, 4.75, -1.1], [x - 0.03, 4.75, -1.1], 'metal', 0xcfd2d0);
    cuad([x, 3.41, 0], [x, 3.49, 0], [x, 4.79, -1.1], [x, 4.71, -1.1], 'metal', 0xcfd2d0);
    caja(x - 0.13, x + 0.13, 4.68, 4.84, -1.2, -1.04, 'metal', 0xb9bcba);
  }

  // ---------- Left side: mural wall ----------
  const XP = 0.04;
  pano('izq', 0.05, ZF, 0, 0.75, 0.05, 'liso', 0x606b78);
  const tz = (za, ya, zb, yb, w, col, x) => {
    const dz = zb - za, dy = yb - ya, l = Math.sqrt(dz * dz + dy * dy) || 1;
    const nz = -dy / l * w / 2, ny = dz / l * w / 2;
    cuad([x, ya + ny, za + nz], [x, yb + ny, zb + nz], [x, yb - ny, zb - nz], [x, ya - ny, za - nz], 'liso', col);
  };
  const lz = (pts, w, col, x) => {
    for (let i = 0; i < pts.length - 1; i++) tz(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], w, col, x);
  };
  const disco = (z, y, rz, ry, col, x) => {
    for (let i = 0; i < 12; i++) {
      const a = i / 12 * Math.PI * 2, b = (i + 1) / 12 * Math.PI * 2;
      cuad([x, y, z], [x, y + Math.sin(a) * ry, z + Math.cos(a) * rz], [x, y + Math.sin(b) * ry, z + Math.cos(b) * rz], [x, y, z], 'liso', col);
    }
  };
  // two childlike faces
  for (const [z, pelo] of [[22.6, 0x8f7a55], [15.6, 0x6f6650]]) {
    disco(z, 4.2, 1.75, 1.3, pelo, XP);
    disco(z, 4.0, 1.4, 1.05, 0xd8bd8b, XP - 0.008);
    disco(z - 0.5, 4.15, 0.16, 0.2, 0x2b2b2b, XP - 0.016);
    disco(z + 0.5, 4.15, 0.16, 0.2, 0x2b2b2b, XP - 0.016);
    lz([[z - 0.5, 3.55], [z, 3.38], [z + 0.5, 3.55]], 0.09, 0x9a3f35, XP - 0.016);
  }
  // barred windows and orange/blue panel
  ventana('izq', 16.6, 18.6, 1.3, 2.6, X0, { vidrio: 0x2a3236, marco: 0x6d706c, grosor: 0.06, saliente: 0.04, nx: 6, ny: 2 });
  ventana('izq', 19.0, 21.0, 1.3, 2.6, X0, { vidrio: 0x2a3236, marco: 0x6d706c, grosor: 0.06, saliente: 0.04, nx: 6, ny: 2 });
  pano('izq', 12.2, 14.0, 0.8, 2.7, XP, 'liso', 0x3f6f9c);
  for (let i = 0; i < 4; i++)
    pano('izq', 12.35, 13.85, 0.95 + i * 0.43, 1.2 + i * 0.43, XP - 0.01, 'liso', i % 2 ? 0xd9a23f : 0xc9683a);
  // big tags: lilac band below, dark letters above
  for (let i = 0; i < 7; i++) {
    const z = 11.3 - i * 1.6, c = [0x8c7fa8, 0x9a8f9f, 0x7387a3][i % 3];
    cuad([XP, 0.9, z], [XP, 1.1, z - 1.35], [XP, 2.75, z - 1.2], [XP, 2.5, z + 0.1], 'liso', c);
    lz([[z, 1.0], [z - 0.3, 2.5], [z - 0.65, 1.3], [z - 0.95, 2.6], [z - 1.25, 1.15]], 0.11, 0x3c3848, XP - 0.01);
    lz([[z - 0.1, 3.5], [z - 0.1, 4.6 + (i % 2) * 0.3], [z - 0.8, 4.5]], 0.1, 0x55534f, XP);
    lz([[z - 0.1, 4.0], [z - 0.75, 3.95 - (i % 3) * 0.2]], 0.1, 0x55534f, XP);
  }
  // weathering below the coping
  for (let i = 0; i < 9; i++) {
    const z = 0.6 + i * 1.5;
    pano('izq', z, z + 0.7 + (i % 3) * 0.2, 6.2 - (i % 2) * 0.25, 6.7, 0.05, 'concreto', 0xa79c8d);
  }

  // ---------- Back: plausible service windows and door ----------
  rejilla(0.8, 9.6, 3.4, 4.7, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0 + 0.5, a1 - 0.5, y0, y1, ZF, { vidrio: 0x2a3236, marco: 0x5a5f60, nx: 2 });
  });
  ventana('fondo', 1.3, 3.2, 1.1, 2.2, ZF, { vidrio: 0x2a3236, marco: 0x5a5f60, nx: 2 });
  pano('fondo', 6.8, 7.8, 0, 2.2, ZF + 0.02, 'metal', 0x555d60);
}
