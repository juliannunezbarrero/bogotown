export const medidas = { ancho: 11.9, fondo: 13.9, alto: 9.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0xb3ae9f, GRIS2 = 0xa5a193, ROSA = 0xa67b6d, NARANJA = 0xa9745c;
  const TEJA = 0x7d7a73, BORDE = 0x4c4a46, MARCO = 0x25272a, VID = 0x4a545c, CORT = 0x79818a;
  const D = 13.8;            // rear wall plane
  const XW = 11.6;           // right wall plane (eaves reach 11.9)
  const A = 0.9, B = 5.6;    // recess between the wings
  const R = 2.8;             // recess depth
  const CX = 3.25;           // ridge
  const h = x => 8.5 - 0.145 * Math.abs(x - CX);

  // ---------- massing ----------
  caja(0, XW, 0, 7.2, R, D - R, 'concreto', GRIS);
  caja(B, XW, 0, 7.2, 0, R, 'concreto', GRIS);
  caja(0, A, 0, 7.2, 0, R, 'concreto', GRIS);
  caja(B, XW, 0, 7.2, D - R, D, 'concreto', GRIS);
  caja(0, A, 0, 7.2, D - R, D, 'concreto', GRIS);

  // sloping wall tops (gables)
  const remate = (x0, x1, z0, z1) => {
    const y = 7.2, a = h(x0), b = h(x1);
    cuad([x0, y, z0], [x1, y, z0], [x1, b, z0], [x0, a, z0], 'concreto', GRIS);
    cuad([x0, y, z1], [x1, y, z1], [x1, b, z1], [x0, a, z1], 'concreto', GRIS);
    cuad([x0, y, z0], [x0, y, z1], [x0, a, z1], [x0, a, z0], 'concreto', GRIS);
    cuad([x1, y, z0], [x1, y, z1], [x1, b, z1], [x1, b, z0], 'concreto', GRIS);
  };
  remate(0, CX, R, D - R);
  remate(CX, XW, R, D - R);
  remate(B, XW, 0, R);
  remate(0, A, 0, R);
  remate(B, XW, D - R, D);
  remate(0, A, D - R, D);

  // ---------- roof ----------
  const losa = (x0, x1, z0, z1) => {
    const a = h(x0), b = h(x1), t = 0.09;
    cuad([x0, a + t, z0], [x1, b + t, z0], [x1, b + t, z1], [x0, a + t, z1], 'concreto', TEJA);
    cuad([x0, a, z0], [x1, b, z0], [x1, b, z1], [x0, a, z1], 'liso', BORDE);
    cuad([x0, a, z0], [x1, b, z0], [x1, b + t, z0], [x0, a + t, z0], 'liso', BORDE);
    cuad([x0, a, z1], [x1, b, z1], [x1, b + t, z1], [x0, a + t, z1], 'liso', BORDE);
    cuad([x0, a, z0], [x0, a, z1], [x0, a + t, z1], [x0, a + t, z0], 'liso', BORDE);
    cuad([x1, b, z0], [x1, b, z1], [x1, b + t, z1], [x1, b + t, z0], 'liso', BORDE);
  };
  losa(0, CX, R - 0.06, D - R + 0.06);
  losa(CX, 11.9, R - 0.06, D - R + 0.06);
  losa(B - 0.05, 11.9, -0.06, R - 0.06);
  losa(0, A + 0.05, -0.06, R - 0.06);
  losa(B - 0.05, 11.9, D - R + 0.06, D + 0.06);
  losa(0, A + 0.05, D - R + 0.06, D + 0.06);
  caja(CX - 0.12, CX + 0.12, 8.45, 8.64, R - 0.06, D - R + 0.06, 'concreto', 0x6b6862);
  // corrugation ribs down the slope, and the wavy eave on the right side
  for (let i = 0; i < 46; i++) {
    const z = 0.1 + i * 0.3;
    const dentro = z > R && z < D - R - 0.1;
    const x0 = dentro ? CX + 0.12 : B;
    const w = 0.11, u = 0.09, v = 0.14;
    const a = h(x0), b = h(11.9), zm = z + w / 2;
    cuad([x0, a + u, z], [11.9, b + u, z], [11.9, b + v, zm], [x0, a + v, zm], 'concreto', 0x88857d);
    cuad([x0, a + v, zm], [11.9, b + v, zm], [11.9, b + u, z + w], [x0, a + u, z + w], 'concreto', 0x6c6962);
    caja(11.78, 11.9, b - 0.02, b + 0.13, z, z + w, 'concreto', 0x5c5953);
  }

  // ---------- street end and rear end (same scheme mirrored) ----------
  for (let s = 0; s < 2; s++) {
    const Z = z => s ? D - z : z;
    const f = s ? 'fondo' : 'frente';
    const bloque = (x0, x1, y0, y1, za, zb, m, c) =>
      caja(x0, x1, y0, y1, Math.min(Z(za), Z(zb)), Math.max(Z(za), Z(zb)), m, c);

    // painted base and vertical coloured strip on the right wing
    pano(f, B, 7.8, 0, 2.35, Z(-0.012), 'concreto', ROSA);
    pano(f, 9.12, XW, 0, 2.35, Z(-0.012), 'concreto', ROSA);
    pano(f, 0, A, 0, 2.35, Z(-0.012), 'concreto', ROSA);
    pano(f, 8.05, 8.85, 0, 7.4, Z(-0.015), 'concreto', NARANJA);
    const chicas = [[1.45, 2.03], [4.18, 4.72], [6.45, 7.0]];
    for (let k = 0; k < 3; k++) {
      ventana(f, 8.26, 8.66, chicas[k][0], chicas[k][1], Z(-0.015),
        { vidrio: 0x59656b, marco: k ? 0x34302d : 0x9a9d9b, grosor: 0.045, saliente: 0.05, nx: k ? 1 : 3, ny: k === 2 ? 5 : 2 });
      bloque(8.22, 8.7, chicas[k][0] - 0.05, chicas[k][0], -0.07, 0.02, 'concreto', 0x7d5b4b);
    }

    // recess: windows on its back wall
    const pisos = [[3.4, 4.65], [5.8, 7.05]];
    for (let k = 0; k < 2; k++) {
      const y0 = pisos[k][0], y1 = pisos[k][1];
      ventana(f, A + 0.06, A + 1.6, y0, y1, Z(R), { vidrio: CORT, marco: MARCO, grosor: 0.05, nx: k ? 3 : 5, ny: 1 });
      ventana(f, B - 1.62, B - 0.06, y0, y1, Z(R), { vidrio: k ? 0x2c3540 : VID, marco: MARCO, grosor: 0.05, nx: k ? 3 : 5, ny: 1 });
      bloque(A + 0.02, A + 1.64, y0 - 0.06, y0, R - 0.09, R + 0.02, 'concreto', 0x8f8b7f);
      bloque(B - 1.66, B - 0.02, y0 - 0.06, y0, R - 0.09, R + 0.02, 'concreto', 0x8f8b7f);
      // windows on the flanks of the recess
      const za = Math.min(Z(0.7), Z(1.95)), zb = Math.max(Z(0.7), Z(1.95));
      ventana('der', za, zb, y0, y1, A, { vidrio: k ? 0x353d42 : CORT, marco: MARCO, grosor: 0.05, nx: k ? 2 : 4, ny: 1 });
      ventana('izq', za, zb, y0, y1, B, { vidrio: VID, marco: MARCO, grosor: 0.05, nx: k ? 2 : 4, ny: 1 });
    }
    // weathered centre, parapet ends and vents
    pano(f, 2.42, 4.02, 7.75, 8.3, Z(R - 0.012), 'concreto', 0x8d877a);
    bloque(2.36, 2.46, 8.2, 8.56, R - 0.12, R + 0.1, 'concreto', 0x86827a);
    bloque(3.98, 4.08, 8.2, 8.56, R - 0.12, R + 0.1, 'concreto', 0x86827a);
    bloque(3.68, 3.92, 7.2, 7.42, R - 0.03, R + 0.02, 'concreto', 0x8b7452);
    bloque(3.95, 4.18, 5.2, 5.44, R - 0.03, R + 0.02, 'concreto', 0x8b7452);
    bloque(3.42, 3.6, 4.4, 4.6, R - 0.03, R + 0.02, 'ladrillo', 0x855a45);
    bloque(2.22, 2.4, 5.05, 5.25, R - 0.03, R + 0.02, 'liso', 0xc1bda9);
    bloque(4.5, 4.66, 2.98, 3.15, R - 0.03, R + 0.02, 'metal', 0x8c8c89);

    // ground-floor enclosure of the recess
    const M = 3.12;
    bloque(A, B, 0, 2.3, 0.05, R, 'concreto', ROSA);
    bloque(M - 0.03, M + 0.03, 0, 2.3, 0.03, 0.06, 'concreto', 0x8d675b);
    const y0 = 2.33, y1 = 2.88;
    const tejas = (xa, xb, n, alt, c1, c2) => {
      const p = (xb - xa) / n;
      for (let i = 0; i < n; i++) {
        const a = xa + i * p, m = a + p / 2, b = a + p;
        cuad([a, y0, Z(-0.08)], [m, y0 + alt, Z(-0.08)], [m, y1 + alt, Z(R)], [a, y1, Z(R)], 'concreto', c1);
        cuad([m, y0 + alt, Z(-0.08)], [b, y0, Z(-0.08)], [b, y1, Z(R)], [m, y1 + alt, Z(R)], 'concreto', c2);
      }
    };
    tejas(A, M, 16, 0.035, 0xb9bab7, 0x9fa19f);
    tejas(M, B, 13, 0.07, 0xd0cdc2, 0xaeaba1);
    bloque(A, M, 2.2, 2.36, -0.12, 0.06, 'metal', 0x85898a);
    bloque(M, B, 2.25, 2.33, -0.06, 0.06, 'metal', 0x55585a);
    bloque(M - 0.08, M + 0.05, 2.14, 2.3, -0.14, 0.06, 'metal', 0x6d7072);
    bloque(A, B, 2.86, 2.97, R - 0.06, R + 0.02, 'concreto', 0x4a4742);
  }

  // ---------- right side: apartment windows and stair strip ----------
  pano('der', 0, D, 0, 2.35, XW + 0.01, 'concreto', ROSA);
  pano('der', 5.75, 8.05, 0, 7.3, XW + 0.018, 'concreto', NARANJA);
  const vanos = [[0.75, 2.4], [3.2, 4.85], [8.95, 10.6], [11.4, 13.05]];
  const niveles = [[0.9, 2.1], [3.2, 4.45], [5.62, 6.87]];
  for (let k = 0; k < 3; k++) {
    for (let i = 0; i < 4; i++) {
      ventana('der', vanos[i][0], vanos[i][1], niveles[k][0], niveles[k][1], XW + 0.01,
        { vidrio: (i + k) % 2 ? VID : 0x656d72, marco: MARCO, grosor: 0.06, nx: k === 2 ? 3 : 6, ny: 1 });
      caja(XW - 0.02, XW + 0.1, niveles[k][0] - 0.07, niveles[k][0], vanos[i][0] - 0.04, vanos[i][1] + 0.04, 'concreto', 0x918d82);
    }
    if (k) ventana('der', 6.25, 7.55, niveles[k][0], niveles[k][1], XW + 0.018,
      { vidrio: VID, marco: MARCO, grosor: 0.06, nx: 3, ny: 2 });
  }
  // stair entrance
  ventana('der', 6.3, 7.5, 0.05, 2.15, XW + 0.018, { vidrio: 0x39434a, marco: 0x3c4a45, grosor: 0.08, nx: 2, ny: 3 });
  caja(XW - 0.02, 11.88, 2.25, 2.35, 6.1, 7.7, 'concreto', 0x8f8b80);
  // joints beside the strip
  caja(XW - 0.01, XW + 0.035, 0, 7.25, 5.72, 5.77, 'concreto', 0x77736a);
  caja(XW - 0.01, XW + 0.035, 0, 7.25, 8.03, 8.08, 'concreto', 0x77736a);

  // street name plate
  caja(11.24, 11.54, 3.2, 3.42, -0.03, 0.01, 'liso', 0x2f6659);

  // ---------- satellite dish on the recess corner ----------
  caja(5.18, B + 0.01, 4.75, 4.8, 0.1, 0.15, 'metal', 0x4b4d4d);
  caja(5.18, 5.23, 4.75, 5.35, 0.1, 0.15, 'metal', 0x4b4d4d);
  caja(B - 0.04, B + 0.01, 4.62, 4.92, 0.05, 0.2, 'metal', 0x4b4d4d);
  const o = [];
  for (let i = 0; i < 12; i++) {
    const t = i * Math.PI / 6;
    o.push([5.2 + 0.33 * Math.cos(t), 5.32 + 0.33 * Math.sin(t), 0.095]);
  }
  for (let i = 0; i < 5; i++) {
    cuad(o[i], o[i + 1], o[10 - i], o[(11 - i) % 12], 'metal', 0x5f5e54);
  }

  // ---------- TV antenna at the front right corner ----------
  caja(11.4, 11.44, 7.2, 9.25, 0.3, 0.34, 'metal', 0x8b8d8e);
  caja(10.8, 11.85, 9.08, 9.11, 0.305, 0.335, 'metal', 0x9a9c9d);
  for (let i = 0; i < 6; i++) {
    const x = 10.85 + i * 0.18, l = 0.2 + i * 0.03;
    caja(x, x + 0.02, 9.085, 9.105, 0.32 - l, 0.32 + l, 'metal', 0x9a9c9d);
  }

  // ---------- graffiti on the street base ----------
  const linea = (pts, w, z, c) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.sqrt(dx * dx + dy * dy);
      const nx = -dy / L * w / 2, ny = dx / L * w / 2;
      cuad([a[0] + nx, a[1] + ny, z], [b[0] + nx, b[1] + ny, z], [b[0] - nx, b[1] - ny, z], [a[0] - nx, a[1] - ny, z], 'liso', c);
    }
  };
  const mural = [[3.45, 0.9], [3.75, 1.4], [4.0, 1.35], [4.15, 1.75], [4.55, 1.8], [4.75, 1.5], [5.1, 1.6], [5.2, 1.25], [5.45, 0.95]];
  linea(mural, 0.13, 0.038, 0xb9c3cf);
  linea(mural, 0.06, 0.03, 0x2b2a30);
  linea([[3.6, 0.7], [3.95, 1.1], [4.2, 0.75], [4.45, 1.35], [4.7, 0.8], [5.0, 1.2], [5.2, 0.7]], 0.05, 0.03, 0x2b2a30);
  linea([[1.2, 0.8], [1.35, 1.6], [1.6, 1.55], [1.5, 1.1], [1.75, 0.8], [1.9, 1.5], [2.15, 1.45], [2.1, 0.9], [2.4, 1.2]], 0.03, 0.035, 0x9c3a3c);
  linea([[2.5, 1.35], [2.55, 0.95], [2.65, 1.2], [2.72, 0.95], [2.85, 1.3], [2.92, 1.0], [3.05, 1.1]], 0.025, 0.035, 0x2b2a30);
  linea([[5.75, 1.3], [5.8, 1.95], [6.0, 2.15], [6.2, 1.95], [6.2, 1.5], [6.0, 1.25], [5.85, 1.6], [6.15, 1.7]], 0.025, -0.02, 0x8f4038);
  linea([[6.75, 1.2], [6.9, 1.6], [7.0, 1.2], [7.12, 1.6], [7.22, 1.25], [7.4, 1.6], [7.5, 1.3], [7.65, 1.55]], 0.03, -0.02, 0x29282c);
  linea([[9.3, 1.3], [9.45, 1.9], [9.6, 1.3], [9.75, 1.95], [9.9, 1.35], [10.1, 1.9], [10.25, 1.3], [10.45, 1.85], [10.6, 1.4]], 0.045, -0.02, 0x3a363c);
  linea([[9.4, 1.0], [9.7, 1.4], [10.0, 0.9], [10.3, 1.35], [10.6, 0.95], [10.95, 1.3]], 0.03, -0.022, 0x8d4a44);
}
