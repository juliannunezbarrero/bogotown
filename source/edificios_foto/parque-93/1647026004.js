export const medidas = { ancho: 20, fondo: 29.3, alto: 21.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CONC = 0xb8b2a8, CLARO = 0xcfccc6, MALLA = 0x5b5850, CANTO = 0x45433d;
  const VID = 0x2b353d, ALU = 0xd9dadb, NEGRO = 0x26272a, PIEDRA = 0x8f8371, MADERA = 0x4a3428;
  const XI = 3.3, XD = 19.75, ZF = 29.2;
  const plano = { frente: 0, izq: XI, der: XD };
  const vuelo = { frente: 0.35, izq: 0.2, der: 0.2 };
  const paso = { frente: 0.55, izq: 0.7, der: 0.85 };

  // point on a facade: a along it, y height, d distance outwards from the wall
  const P = (c, a, y, d) => c === 'frente' ? [a, y, -d] : c === 'izq' ? [XI - d, y, a] : [XD + d, y, a];
  const bloque = (c, a0, a1, y0, y1, d, mat, col) => {
    if (c === 'frente') caja(a0, a1, y0, y1, -d, 0.02, mat, col);
    else if (c === 'izq') caja(XI - d, XI + 0.02, y0, y1, a0, a1, mat, col);
    else caja(XD - 0.02, XD + d, y0, y1, a0, a1, mat, col);
  };
  const azar = (i, j, k) => {
    const v = Math.sin(i * 12.9898 + j * 78.233 + k * 37.719) * 43758.5453;
    return v - Math.floor(v);
  };

  // ---------- VOLUMES ----------
  caja(XI, XD, 3.8, 17, 0, ZF, 'concreto', CONC);
  caja(XI, XD, 17, 20, 0, 22, 'concreto', CONC);
  caja(0.15, XI + 0.1, 0, 17, 14.5, ZF, 'concreto', CLARO);
  caja(0.15, 7, 0, 21.4, 14.52, 21, 'concreto', CLARO);
  caja(0.12, 7.05, 21.35, 21.5, 14.48, 21.05, 'concreto', 0xa9a59d);
  caja(9, XD, 0, 3.8, 0.95, ZF - 0.02, 'concreto', 0x8d867a);
  caja(XI, 9.05, 0, 3.8, 10, ZF - 0.02, 'concreto', 0x77726a);

  // ---------- PERFORATED SKIN ----------
  let semilla = 0;
  const malla = (c, q) => {
    semilla++;
    const d = vuelo[c], s = paso[c];
    cuad(P(c, q[0][0], q[0][1], d), P(c, q[1][0], q[1][1], d), P(c, q[2][0], q[2][1], d), P(c, q[3][0], q[3][1], d), 'liso', MALLA);
    for (let i = 0; i < 4; i++) {
      const a = q[i], b = q[(i + 1) % 4];
      cuad(P(c, a[0], a[1], d), P(c, b[0], b[1], d), P(c, b[0], b[1], 0), P(c, a[0], a[1], 0), 'liso', CANTO);
    }
    const as = q.map(v => v[0]), ys = q.map(v => v[1]);
    const a0 = Math.min(...as), a1 = Math.max(...as), y0 = Math.min(...ys), y1 = Math.max(...ys);
    const na = Math.max(1, Math.round((a1 - a0) / s)), ny = Math.max(1, Math.round((y1 - y0) / s));
    for (let i = 0; i < na; i++) for (let j = 0; j < ny; j++) {
      const r = 0.06 + 0.09 * azar(i, j, semilla);
      const a = a0 + (i + 0.5 + 0.5 * (azar(i, j, semilla + 50) - 0.5)) * (a1 - a0) / na;
      const y = y0 + (j + 0.5 + 0.5 * (azar(i, j, semilla + 90) - 0.5)) * (y1 - y0) / ny;
      let pos = 0, neg = 0;
      for (let k = 0; k < 4; k++) {
        const u = q[k], v = q[(k + 1) % 4];
        const ex = v[0] - u[0], ey = v[1] - u[1];
        const dist = (ex * (y - u[1]) - ey * (a - u[0])) / Math.sqrt(ex * ex + ey * ey);
        if (dist > r + 0.02) pos++;
        if (dist < -r - 0.02) neg++;
      }
      if (pos < 4 && neg < 4) continue;
      const col = azar(i, j, semilla + 130) > 0.8 ? 0x99998f : 0x1d1c1b;
      const h = r * 0.87, e = d + 0.012;
      cuad(P(c, a - r, y, e), P(c, a + r, y, e), P(c, a + r / 2, y + h, e), P(c, a - r / 2, y + h, e), 'liso', col);
      cuad(P(c, a - r / 2, y - h, e), P(c, a + r / 2, y - h, e), P(c, a + r, y, e), P(c, a - r, y, e), 'liso', col);
    }
  };
  const mr = (c, a0, a1, y0, y1) => malla(c, [[a0, y0], [a1, y0], [a1, y1], [a0, y1]]);

  // front: lower-left block with corner window, continuous band, right block
  mr('frente', 3.1, 8.9, 6.9, 8.3);
  mr('frente', 6.8, 8.9, 8.3, 9.9);
  mr('frente', 3.1, 8.9, 9.9, 11.1);
  mr('frente', 8.9, 19.95, 6.9, 8.1);
  mr('frente', 16.2, 19.95, 3.8, 6.9);
  // front: middle-right block with chamfered top
  mr('frente', 17.2, 19.95, 10.2, 14.6);
  malla('frente', [[13, 10.2], [17.2, 10.2], [17.2, 14.6], [13.2, 13.4]]);
  // front: upper block with diagonal lower edge
  mr('frente', 3.1, 9.2, 14.1, 15.1);
  mr('frente', 6.8, 9.2, 15.1, 16.6);
  malla('frente', [[9.2, 14.1], [15.6, 16.5], [15.6, 16.6], [9.2, 16.6]]);
  mr('frente', 3.1, 19.95, 16.6, 17.9);
  mr('frente', 6.8, 19.95, 17.9, 18.4);
  mr('frente', 6.8, 10.5, 18.4, 19.3);
  mr('frente', 3.1, 10.5, 19.3, 20.4);
  mr('frente', 18.9, 19.95, 18.4, 20.4);

  // left side
  mr('izq', -0.35, 14.3, 6.9, 8.3);
  mr('izq', 4.6, 14.3, 8.3, 9.9);
  mr('izq', -0.35, 14.3, 9.9, 11.1);
  malla('izq', [[2.5, 11.1], [14.3, 11.1], [14.3, 14], [9, 14]]);
  mr('izq', -0.35, 2.5, 14.1, 15.1);
  malla('izq', [[2.5, 14.1], [4.6, 14.85], [4.6, 15.1], [2.5, 15.1]]);
  malla('izq', [[4.6, 14.85], [9.5, 16.55], [9.5, 16.6], [4.6, 16.6]]);
  mr('izq', -0.35, 14.3, 16.6, 17.9);
  mr('izq', 4.6, 14.3, 17.9, 19.3);
  mr('izq', -0.35, 14.3, 19.3, 20.4);

  // right side
  mr('der', -0.35, 2, 3.8, 8.1);
  mr('der', -0.35, 5, 10.2, 14.6);
  malla('der', [[5, 10.2], [8, 10.2], [12, 11.1], [5, 14.6]]);
  mr('der', -0.35, 13, 16.5, 20.4);
  mr('der', 13, 17, 16.5, 17.9);
  mr('der', 13, 17, 19.3, 20.4);
  malla('der', [[17, 16.5], [21.5, 18.6], [21.5, 20.4], [17, 20.4]]);
  malla('der', [[10, 4.7], [20, 4.7], [20, 10.8], [19, 10.8]]);
  malla('der', [[20, 4.7], [21.5, 7], [21.5, 10.8], [20, 10.8]]);
  mr('der', 21.5, 29.2, 7, 10.8);
  malla('der', [[20.5, 13.8], [29.2, 13.6], [29.2, 17.6], [24, 17.6]]);

  // brown louvre screen at the top of the front
  caja(10.5, 18.9, 18.4, 20.25, -0.12, 0.02, 'liso', 0x33251e);
  for (let i = 0; i < 38; i++) {
    const x = 10.56 + i * 0.22;
    caja(x, x + 0.09, 18.4, 20.4, -0.3, -0.1, 'liso', 0x65483a);
  }

  // ---------- WINDOWS ----------
  // strip window: tall upper panes, small operable row, lower panes, louvre on top
  const ventanal = (c, a0, a1, y0, y1, n, detalle) => {
    const p = plano[c], h = y1 - y0, w = (a1 - a0) / n;
    ventana(c, a0, a1, y0, y1 - 0.18, p, { vidrio: VID, marco: ALU, grosor: 0.07, nx: n, ny: 1 });
    bloque(c, a0, a1, y1 - 0.18, y1, 0.05, 'metal', 0x6d6d6a);
    bloque(c, a0, a1, y0 + h * 0.33, y0 + h * 0.33 + 0.06, 0.07, 'metal', ALU);
    bloque(c, a0, a1, y0 + h * 0.48, y0 + h * 0.48 + 0.06, 0.07, 'metal', ALU);
    if (!detalle) return;
    for (let i = 0; i < n; i++) {
      const m = a0 + (i + 0.5) * w;
      bloque(c, m - 0.025, m + 0.025, y0 + h * 0.33, y0 + h * 0.48, 0.06, 'metal', ALU);
      // pale blinds behind the upper panes
      if (i % 3 !== 2) {
        const b0 = a0 + i * w + 0.1, b1 = a0 + (i + 1) * w - 0.1;
        cuad(P(c, b0, y0 + h * 0.54, 0.035), P(c, b1, y0 + h * 0.54, 0.035), P(c, b1, y1 - 0.27, 0.035), P(c, b0, y1 - 0.27, 0.035), 'vidrio', 0x7d8785);
      }
      // open tilting sash
      if (i % 2 === 0) {
        const s0 = a0 + i * w + 0.08, s1 = m - 0.04;
        cuad(P(c, s0, y0 + h * 0.48, 0.05), P(c, s1, y0 + h * 0.48, 0.05), P(c, s1, y0 + h * 0.36, 0.26), P(c, s0, y0 + h * 0.36, 0.26), 'metal', 0xc3c8ca);
      }
    }
  };
  ventanal('frente', 8.1, 16.15, 4.8, 6.9, 5, true);
  ventanal('frente', 8.95, 19.55, 8.1, 10.2, 7, true);
  ventanal('frente', 8.4, 13.2, 11.2, 13.3, 3, true);
  ventanal('frente', 9.5, 19.55, 14.3, 16.5, 6, true);

  // corner windows inside the skin openings
  const oscuro = { vidrio: 0x222a31, marco: NEGRO, nx: 3, ny: 1 };
  for (const [y0, y1] of [[8.3, 9.9], [15.1, 16.6], [17.9, 19.3]]) {
    ventana('frente', 3.35, 6.8, y0, y1, 0, oscuro);
    ventana('izq', 0.05, 4.6, y0, y1, XI, oscuro);
  }

  ventanal('izq', 2.5, 9, 11.3, 13.3, 4, true);
  ventanal('izq', 6, 13, 14.4, 16.5, 4, true);

  ventanal('der', 2.2, 28, 4.8, 6.9, 16, false);
  ventanal('der', 0.3, 21.4, 8.1, 10.2, 13, false);
  ventanal('der', 5, 28, 11.2, 13.3, 14, false);
  ventanal('der', 0.3, 23.5, 14.3, 16.4, 14, false);
  ventana('der', 13, 17, 17.9, 19.3, XD, oscuro);

  // back
  for (let f = 0; f < 4; f++) {
    const y = 4.8 + f * 3.2;
    rejilla(4, 19, y, y + 2, 4, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, ZF, { vidrio: VID, marco: ALU, nx: 2, ny: 2 });
    }, { margenX: 0.3, margenY: 0 });
    ventana('izq', 24, 25.6, y, y + 1.5, 0.15, { vidrio: VID, marco: ALU, nx: 2 });
  }
  ventana('fondo', 8.5, 18.8, 17.2, 19.5, 22, { vidrio: VID, marco: ALU, nx: 6 });

  // ---------- LIGHT SPANDRELS AND CONCRETE JOINTS ----------
  pano('frente', 8.05, 16.2, 3.82, 4.79, -0.015, 'liso', CLARO);
  pano('frente', 8.9, 13.2, 10.21, 11.19, -0.015, 'liso', CLARO);
  pano('frente', 8.4, 13.6, 13.31, 14.29, -0.015, 'liso', CLARO);
  for (const y of [4.6, 5.35, 6.1]) {
    pano('frente', XI, 8.05, y, y + 0.03, -0.01, 'liso', 0x8f8a81);
    pano('izq', 0, 14.4, y, y + 0.03, XI - 0.01, 'liso', 0x8f8a81);
  }
  for (const y of [11.9, 12.7, 13.5]) pano('frente', XI, 8.35, y, y + 0.03, -0.01, 'liso', 0x8f8a81);
  for (const z of [4.8, 9.6]) pano('izq', z, z + 0.03, 3.8, 6.9, XI - 0.01, 'liso', 0x8f8a81);
  for (let i = 1; i < 7; i++) pano('frente', 0.15, 3.05, i * 3, i * 3 + 0.03, 14.5, 'liso', 0xa09c94);

  // ---------- GROUND FLOOR ----------
  // timber soffit
  caja(XI, XD, 3.66, 3.82, -0.2, 0.97, 'liso', 0x2e211a);
  for (let i = 0; i < 46; i++) {
    const x = 3.35 + i * 0.355;
    caja(x, x + 0.12, 3.6, 3.79, -0.32, 0.6, 'liso', MADERA);
  }
  // stone piers
  for (const [a, b] of [[8.6, 9.6], [11.1, 11.6], [16.6, 17.1], [19.2, XD]])
    caja(a, b, 0, 3.7, 0.1, 1.1, 'concreto', PIEDRA);
  caja(5.7, 6.6, 0, 3.7, 0.1, 1.1, 'concreto', 0x6e665b);
  caja(XI, 3.8, 0, 3.7, 0.1, 0.9, 'concreto', 0x6e665b);
  for (const z of [5, 9.3]) {
    caja(XI, 3.8, 0, 3.82, z, z + 0.7, 'concreto', 0x6e665b);
    caja(5.8, 6.5, 0, 3.82, z, z + 0.7, 'concreto', 0x6e665b);
  }
  // transverse beam tying the free-standing garage column to the edge column
  caja(3.35, 6.45, 3.35, 3.81, 5.05, 5.65, 'concreto', 0x6e665b);
  pano('frente', 6.7, 8.8, 0, 2.6, 9.98, 'liso', 0x25262a);

  const local = { vidrio: 0x12161b, marco: 0x1c1d1f };
  ventana('frente', 9.6, 11.1, 0.1, 3.6, 0.95, { ...local, nx: 1, ny: 1 });
  ventana('frente', 11.6, 16.6, 0.02, 3.6, 0.95, { ...local, nx: 4, ny: 1 });
  ventana('frente', 17.1, 19.2, 0.4, 3.6, 0.95, { ...local, nx: 2, ny: 1 });
  caja(11.6, 16.6, 2.85, 2.93, 0.86, 0.97, 'metal', 0x2d2f32);
  caja(13.95, 14, 1, 1.6, 0.8, 0.97, 'metal', 0xb9bcbe);
  caja(14.2, 14.25, 1, 1.6, 0.8, 0.97, 'metal', 0xb9bcbe);

  // ---------- SIGNS ----------
  caja(3.4, 5.75, 2.45, 3.4, 0.06, 0.2, 'liso', 0x2f74b5);
  aviso('frente', 3.4, 5.75, 2.45, 3.4, 0.045, 'PARQUEADERO PÚBLICO', { fondo: 0x3a80c4, tinta: 0xffffff });
  aviso('frente', 8.6, 10.9, 3.92, 4.7, -0.035, 'Counity', { fondo: 0xf0f0ee, tinta: 0x1d1f22 });
  aviso('frente', 10.9, 12.65, 3.92, 4.7, -0.035, 'NUEVAS OFICINAS EN LA 93', { fondo: 0xf0f0ee, tinta: 0x1d1f22 });
  aviso('frente', 12.65, 14.1, 3.92, 4.7, -0.035, 'OFICINAS COMPARTIDAS', { fondo: 0x86c5d3, tinta: 0x1c3e4a });
  pano('frente', 8.6, 12.65, 3.85, 3.93, -0.037, 'liso', 0x1b1c1e);
  aviso('frente', 8.75, 9.45, 2.3, 2.6, 0.08, '93-35', { fondo: PIEDRA, tinta: 0x1c1a18 });
  aviso('frente', 9.85, 10.95, 2.2, 3.1, 0.87, 'ARRIENDO LOCAL 430M2', { fondo: 0xf2f0ee, tinta: 0xc23a36 });

  // ---------- ROOF ----------
  techo(XI, XD, 0, 22, 20.01, 'concreto', 0x8b8984);
  techo(XI, XD, 22, ZF, 17.01, 'concreto', 0x94918b);
  caja(7.05, 19.95, 20, 20.16, 14, 22.8, 'metal', 0x3b3c3e);
  caja(10, 13, 20, 21.1, 7, 10, 'concreto', 0xa5a198);
  caja(14.5, 16, 20, 20.9, 8, 9.5, 'metal', 0x9b9ea0);
  baranda('fondo', 0.3, 19.6, 17, 29.1, { alto: 1, color: 0x3a3b3d, cada: 0.5 });
  baranda('izq', 21.2, 29.1, 17, 0.25, { alto: 1, color: 0x3a3b3d, cada: 0.5 });
}
