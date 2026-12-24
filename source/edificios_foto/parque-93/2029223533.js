export const medidas = { ancho: 17.9, fondo: 36.1, alto: 8.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRONCE = 0x8a7350, BRONCE_OSC = 0x5c4a31, NEGRO = 0x24272a, GRIS = 0x8d8c87;
  const VID = 0x39434a, VID_CLARO = 0x8fa3ad, ORO = 0xb8995a, BLANCO = 0xf0eee6;
  const VERDES = [0x3c5228, 0x4a6130, 0x2f4322, 0x586b37, 0x44502a, 0x37492a];
  const ROJOS = [0xa3131f, 0xc01c2b, 0x7f0d18, 0xb01826];
  const rnd = (i, j) => { const s = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return s - Math.floor(s); };

  // ---------- main volumes ----------
  caja(0.1, 17.5, 0, 4.0, 0.5, 36, 'concreto', 0x55534f);
  caja(0.05, 17.8, 4.0, 5.1, 0, 5, 'metal', BRONCE);
  caja(0.1, 17.5, 4.0, 5.1, 5, 36, 'concreto', 0x6d6b66);
  techo(0.15, 17.45, 5.0, 35.95, 5.12, 'concreto', 0x85837d);
  techo(0.15, 17.7, 0.1, 5.0, 5.12, 'concreto', 0x77746c);
  // soffit of the bronze fascia
  cuad([0.05, 3.99, 0], [17.8, 3.99, 0], [17.8, 3.99, 0.52], [0.05, 3.99, 0.52], 'liso', 0x4a3a28);
  cuad([17.48, 3.99, 0.5], [17.8, 3.99, 0.5], [17.8, 3.99, 5], [17.48, 3.99, 5], 'liso', 0x4a3a28);

  // vertical ribs of the fascia
  for (let i = 0; i < 118; i++) {
    const x = 0.1 + i * 0.15;
    pano('frente', x, x + 0.055, 4.05, 5.05, -0.015, 'metal', BRONCE_OSC);
  }
  for (let i = 0; i < 33; i++) {
    const z = 0.05 + i * 0.15;
    pano('der', z, z + 0.055, 4.05, 5.05, 17.815, 'metal', BRONCE_OSC);
  }
  caja(0.05, 17.82, 5.06, 5.14, -0.03, 0.08, 'metal', 0x9c8560);
  caja(17.74, 17.84, 5.06, 5.14, 0, 5, 'metal', 0x9c8560);

  // ---------- glazed ground floor ----------
  caja(0.1, 17.55, 0, 0.22, 0.4, 0.55, 'concreto', 0x3a3a39);
  const vanos = [0.2, 1.9, 3.6, 5.3, 7.0, 8.7, 10.7, 12.4, 14.1, 15.8, 17.45];
  for (let i = 0; i < vanos.length - 1; i++) {
    if (i === 5) continue;
    ventana('frente', vanos[i], vanos[i + 1], 0.22, 3.98, 0.49,
      { vidrio: VID, marco: NEGRO, grosor: 0.06, saliente: 0.06 });
  }
  // double entrance door behind the heart
  ventana('frente', 8.7, 10.7, 0.05, 2.7, 0.49, { vidrio: 0x20262a, marco: NEGRO, grosor: 0.09, saliente: 0.08, nx: 2 });
  ventana('frente', 8.7, 10.7, 2.7, 3.98, 0.49, { vidrio: VID, marco: NEGRO, grosor: 0.06, saliente: 0.06 });
  caja(9.58, 9.62, 0.9, 1.7, 0.36, 0.5, 'metal', ORO);
  caja(9.78, 9.82, 0.9, 1.7, 0.36, 0.5, 'metal', ORO);
  // glazed corner on the right side
  for (let i = 0; i < 3; i++) {
    ventana('der', 0.55 + i * 1.48, 2.03 + i * 1.48, 0.22, 3.98, 17.51,
      { vidrio: VID, marco: NEGRO, grosor: 0.06, saliente: 0.06 });
  }
  caja(17.38, 17.6, 0, 4.0, 0.4, 0.62, 'metal', NEGRO);
  caja(0.05, 0.25, 0, 4.0, 0.3, 0.6, 'metal', NEGRO);

  // low hedges in front of the glass
  const seto = (x0, x1) => {
    caja(x0, x1, 0, 0.75, -0.45, 0.45, 'liso', VERDES[2]);
    const n = Math.round((x1 - x0) / 0.35), w = (x1 - x0) / n;
    for (let i = 0; i < n; i++) for (let j = 0; j < 2; j++) {
      const r = rnd(i + x0, j + 50);
      caja(x0 + i * w, x0 + (i + 1) * w, j * 0.42, j * 0.42 + 0.42 + r * 0.1, -0.5 - r * 0.12, 0.3, 'liso', VERDES[Math.floor(r * 6)]);
    }
  };
  seto(3.7, 7.2);
  seto(12.3, 17.2);

  // ---------- red flower heart around the entrance ----------
  const cx = 9.7;
  const eje = [[-1.45, 0.1], [-1.6, 1.1], [-1.68, 2.2], [-1.5, 2.95], [-1.0, 3.38], [-0.45, 3.25], [0, 2.75]];
  let k = 0;
  for (let s = 0; s < eje.length - 1; s++) {
    const [ax, ay] = eje[s], [bx, by] = eje[s + 1];
    const L = Math.hypot(bx - ax, by - ay), n = Math.max(2, Math.ceil(L / 0.24));
    const nx = -(by - ay) / L, ny = (bx - ax) / L;
    for (let i = 0; i < n; i++) {
      const t = i / n;
      for (let m = -1; m <= 1; m++) {
        const r = rnd(k, m + 7), h = 0.17 + r * 0.04;
        const px = ax + (bx - ax) * t + nx * m * 0.28;
        const py = Math.max(h, ay + (by - ay) * t + ny * m * 0.28);
        const zf = -0.62 - r * 0.22 + Math.abs(m) * 0.12;
        for (const lado of [-1, 1]) {
          const X = cx + lado * px;
          caja(X - h, X + h, py - h, py + h, zf, 0.46, 'liso', ROJOS[Math.floor(rnd(k + lado * 3, m) * 4)]);
        }
      }
      k++;
    }
  }
  aviso('frente', cx - 1.3, cx - 0.32, 2.3, 2.62, -0.3, 'Storia', { fondo: 0x2a1512, tinta: 0xf3d38a });
  aviso('frente', cx + 0.32, cx + 1.3, 2.3, 2.62, -0.3, "D'Amore", { fondo: 0x2a1512, tinta: 0xf3d38a });

  // ---------- round logo signs ----------
  const disco = (cara, c, y, r, p0, p1) => {
    const P = (a, yy, p) => cara === 'frente' ? [a, yy, p] : [p, yy, a];
    const N = 24, out = cara === 'frente' ? -1 : 1;
    for (let i = 0; i < N; i++) {
      const a = i / N * Math.PI * 2, b = (i + 1) / N * Math.PI * 2;
      cuad(P(c + r * Math.cos(a), y + r * Math.sin(a), p0), P(c + r * Math.cos(b), y + r * Math.sin(b), p0),
        P(c + r * Math.cos(b), y + r * Math.sin(b), p1), P(c + r * Math.cos(a), y + r * Math.sin(a), p1), 'metal', ORO);
    }
    const cara2 = (R, p, mat, col) => {
      const M = 12;
      for (let i = 0; i < M; i++) {
        const a = -Math.PI / 2 + 0.03 + i / M * (Math.PI - 0.06), b = -Math.PI / 2 + 0.03 + (i + 1) / M * (Math.PI - 0.06);
        cuad(P(c - R * Math.cos(a), y + R * Math.sin(a), p), P(c + R * Math.cos(a), y + R * Math.sin(a), p),
          P(c + R * Math.cos(b), y + R * Math.sin(b), p), P(c - R * Math.cos(b), y + R * Math.sin(b), p), mat, col);
      }
    };
    cara2(r, p1, 'metal', ORO);
    cara2(r * 0.88, p1 + out * 0.015, 'liso', BLANCO);
    aviso(cara, c - r * 0.58, c + r * 0.58, y - r * 0.5, y + r * 0.5, p1 + out * 0.03, 'SS', { fondo: BLANCO, tinta: 0xa98a4c });
  };

  // ---------- planted cube over the entrance ----------
  const qx0 = 9.5, qx1 = 13.3, qz0 = 0.7, qz1 = 4.2;
  caja(qx0, qx1, 5.1, 7.9, qz0, qz1, 'liso', VERDES[2]);
  rejilla(qx0, qx1, 5.12, 7.95, 13, 10, (a0, a1, y0, y1, i, j) => {
    const r = rnd(i + 11, j + 3);
    caja(a0, a1, y0, y1, qz0 - 0.04 - r * 0.12, qz0 + 0.1, 'liso', VERDES[Math.floor(rnd(i, j) * 6)]);
  });
  rejilla(qz0, qz1, 5.12, 7.95, 12, 10, (a0, a1, y0, y1, i, j) => {
    const r = rnd(i + 31, j + 9), v = VERDES[Math.floor(r * 6)];
    pano('der', a0, a1, y0, y1, qx1 + 0.02 + r * 0.07, 'liso', v);
    pano('izq', a0, a1, y0, y1, qx0 - 0.02 - r * 0.07, 'liso', VERDES[Math.floor(rnd(i + 5, j) * 6)]);
  });
  for (let i = 0; i < 9; i++) for (let j = 0; j < 8; j++) {
    const w = (qx1 - qx0) / 9, d = (qz1 - qz0) / 8, r = rnd(i + 60, j);
    techo(qx0 + i * w, qx0 + (i + 1) * w, qz0 + j * d, qz0 + (j + 1) * d, 7.93 + r * 0.08, 'liso', VERDES[Math.floor(r * 6)]);
  }
  disco('frente', 10.75, 6.45, 0.88, 0.72, 0.42);

  // ---------- set-back upper bronze volume ----------
  const bx0 = 7.6, bx1 = 15.1, bz0 = 4.2, bz1 = 12;
  caja(bx0, bx1, 5.1, 6.3, bz0, bz1, 'liso', 0x3b3a37);
  caja(bx0 - 0.2, bx1 + 0.25, 6.3, 7.65, bz0 - 0.3, bz1 + 0.1, 'metal', BRONCE);
  techo(bx0 - 0.1, bx1 + 0.15, bz0 - 0.2, bz1, 7.67, 'concreto', 0x716e67);
  cuad([bx0 - 0.2, 6.29, bz0 - 0.3], [bx1 + 0.25, 6.29, bz0 - 0.3], [bx1 + 0.25, 6.29, bz0 + 0.02], [bx0 - 0.2, 6.29, bz0 + 0.02], 'liso', 0x4a3a28);
  for (let i = 0; i < 52; i++) {
    const x = bx0 - 0.15 + i * 0.15;
    pano('frente', x, x + 0.055, 6.35, 7.6, bz0 - 0.315, 'metal', BRONCE_OSC);
  }
  for (let i = 0; i < 53; i++) {
    const z = bz0 - 0.25 + i * 0.15;
    pano('izq', z, z + 0.055, 6.35, 7.6, bx0 - 0.215, 'metal', BRONCE_OSC);
    if (i < 13) pano('der', z, z + 0.055, 6.35, 7.6, bx1 + 0.265, 'metal', BRONCE_OSC);
  }
  rejilla(bx0 + 0.1, bx1 - 0.05, 5.25, 6.25, 9, 1, (a0, a1, y0, y1) =>
    ventana('frente', a0, a1, y0, y1, bz0 - 0.01, { vidrio: VID_CLARO, marco: NEGRO, grosor: 0.05, saliente: 0.05 }));
  rejilla(bz0 + 0.1, bz1 - 0.1, 5.25, 6.25, 8, 1, (a0, a1, y0, y1) =>
    ventana('izq', a0, a1, y0, y1, bx0 - 0.01, { vidrio: VID_CLARO, marco: NEGRO, grosor: 0.05, saliente: 0.05 }));
  ventana('der', bz0 + 0.08, 5.55, 5.25, 6.25, bx1 + 0.01, { vidrio: VID_CLARO, marco: NEGRO, grosor: 0.05, saliente: 0.05 });

  // ---------- long glazed gallery on the right ----------
  const gx0 = 12.6, gx1 = 17.2, gz0 = 5.6, gz1 = 35.8;
  caja(gx0, gx1, 5.1, 7.25, gz0, gz1, 'liso', 0x4b4f51);
  caja(gx0 - 0.15, gx1 + 0.3, 7.25, 7.45, gz0 - 0.25, gz1 + 0.1, 'metal', NEGRO);
  cuad([gx1, 7.24, gz0 - 0.25], [gx1 + 0.3, 7.24, gz0 - 0.25], [gx1 + 0.3, 7.24, gz1], [gx1, 7.24, gz1], 'liso', NEGRO);
  techo(gx0, gx1 + 0.2, gz0 - 0.15, gz1, 7.47, 'metal', 0x4a4d4f);
  for (let i = 0; i < 20; i++) caja(gx0, gx1 + 0.2, 7.45, 7.51, gz0 + 0.3 + i * 1.55, gz0 + 0.37 + i * 1.55, 'metal', 0x393c3e);
  ventana('frente', 15.15, gx1, 5.2, 7.22, gz0 - 0.01, { vidrio: VID_CLARO, marco: NEGRO, grosor: 0.05, saliente: 0.05, nx: 2 });
  caja(gx1 - 0.08, gx1 + 0.1, 5.1, 7.3, gz0 - 0.1, gz0 + 0.1, 'metal', NEGRO);
  rejilla(gz0 + 0.12, gz1 - 0.05, 5.55, 7.2, 18, 1, (a0, a1, y0, y1) =>
    ventana('der', a0, a1, y0, y1, gx1 + 0.01, { vidrio: 0x71828a, marco: 0x303437, grosor: 0.05, saliente: 0.07 }));
  caja(gx1 - 0.05, gx1 + 0.2, 5.1, 5.5, gz0 + 0.1, gz1, 'metal', 0x2d3032);
  rejilla(gz0 + 6.6, gz1 - 0.2, 5.5, 7.0, 12, 1, (a0, a1, y0, y1) =>
    ventana('izq', a0 + 0.1, a1 - 0.1, y0, y1, gx0 - 0.01, { vidrio: 0x71828a, marco: 0x303437 }));

  // side logo, held by the gallery corner
  caja(17.1, 17.5, 5.7, 6.7, 6.1, 6.6, 'metal', BRONCE_OSC);
  disco('der', 6.35, 6.15, 0.88, 17.42, 17.76);

  // ---------- green wall along the right side ----------
  caja(17.4, 17.62, 0, 4.65, 5, 36, 'liso', VERDES[2]);
  rejilla(5, 36, 0, 4.65, 56, 9, (a0, a1, y0, y1, i, j) => {
    const r = rnd(i + 90, j + 17);
    pano('der', a0, a1, y0, y1, 17.64 + r * 0.12, 'liso', VERDES[Math.floor(rnd(i, j + 40) * 6)]);
  });
  caja(17.4, 17.7, 4.65, 5.1, 5, 36, 'metal', 0x2d3032);

  // ---------- terrace, party wall and service roof ----------
  baranda('frente', 0.3, 9.3, 5.1, 0.35, { alto: 1.0, color: 0xc9cccb, vidrio: 0xa9bcc2 });
  baranda('izq', 0.35, 12, 5.1, 0.3, { alto: 1.0, color: 0xc9cccb, vidrio: 0xa9bcc2 });
  caja(0.1, 0.3, 5.1, 5.6, 12, 36, 'concreto', GRIS);
  caja(0.1, 12.6, 5.1, 5.6, 35.8, 36, 'concreto', GRIS);
  pano('izq', 0.6, 35.95, 0, 5.05, 0.08, 'concreto', GRIS);
  caja(1.5, 4.5, 5.1, 7.0, 27, 32, 'concreto', 0x9a9890);
  techo(1.4, 4.6, 26.9, 32.1, 7.02, 'concreto', 0x7b7973);
  ventana('frente', 2.4, 3.4, 5.15, 6.8, 26.99, { vidrio: 0x3a4246, marco: NEGRO });
  for (let i = 0; i < 3; i++) {
    caja(6.2, 7.8, 5.1, 6.2, 16 + i * 3, 17.6 + i * 3, 'metal', 0xb3b5b3);
    caja(6.45, 7.55, 6.2, 6.3, 16.25 + i * 3, 17.35 + i * 3, 'metal', 0x4c4f50);
  }

  // ---------- rear facade ----------
  pano('fondo', 0.1, 17.5, 0, 5.1, 36.02, 'concreto', GRIS);
  rejilla(1.0, 12.4, 2.4, 3.6, 5, 1, (a0, a1, y0, y1) =>
    ventana('fondo', a0 + 0.35, a1 - 0.35, y0, y1, 36.02, { vidrio: VID, marco: NEGRO, saliente: 0.04 }));
  caja(14, 15.2, 0, 2.3, 35.9, 36.06, 'metal', 0x3a3d3f);
  rejilla(gx0 + 0.2, gx1 - 0.2, 5.5, 7.1, 3, 1, (a0, a1, y0, y1) =>
    ventana('fondo', a0, a1, y0, y1, gz1 + 0.01, { vidrio: 0x71828a, marco: 0x303437 }));
}
