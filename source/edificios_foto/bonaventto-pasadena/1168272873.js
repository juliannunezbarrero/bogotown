export const medidas = { ancho: 10, fondo: 22.1, alto: 9.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xa8583c, CREMA = 0xcfc4ae, GRIS = 0x858a92, BLANCO = 0xe4e2dc;
  const AZUL = 0x2b3566, TERRA = 0xb5694c, OSCURO = 0x3a302b, CORNISA = 0xd6d0c2;
  const VID = 0x54626a, REJA = 0xdad9d4, REJA2 = 0xb4b4b0;
  const X0 = 0.1, X1 = 10, ZF = 3.0, ZB = 3.2;
  const R = 1.22, RO = 1.42, YS = 6.3, YW = 4.5, HP = 8.1, YR = 7.7;
  const C = [1.85, 5.05, 8.25];

  // ---------- main massing ----------
  caja(X0, X1, 0, YR, ZB, 10.2, 'ladrillo', BRICK);
  caja(3.1, X1, 0, YR, 10.2, 12.3, 'concreto', 0xbdb5a6);
  caja(X0, X1, 0, YR, 12.3, 19.9, 'concreto', 0xbdb5a6);
  caja(6.02, X1, 0, 3.0, 19.9, 21.95, 'concreto', 0xb5ad9e);
  techo(X0, X1, ZB, 10.2, YR + 0.02, 'concreto', 0x8d8a84);
  techo(3.1, X1, 10.2, 12.3, YR + 0.02, 'concreto', 0x8d8a84);
  techo(X0, X1, 12.3, 19.9, YR + 0.02, 'concreto', 0x8d8a84);

  // low parapets around the roof
  caja(X0, 0.25, YR, 8.0, ZB, 10.2, 'concreto', 0xb8b0a2);
  caja(X0, 0.25, YR, 8.0, 12.3, 19.9, 'concreto', 0xb8b0a2);
  caja(9.85, X1, YR, 8.0, ZB, 19.9, 'concreto', 0xb8b0a2);
  caja(0.25, 9.85, YR, 8.0, 19.75, 19.9, 'concreto', 0xb8b0a2);
  caja(X0, 3.25, YR, 8.0, 10.05, 10.2, 'concreto', 0xb8b0a2);
  caja(X0, 3.25, YR, 8.0, 12.3, 12.45, 'concreto', 0xb8b0a2);
  caja(3.1, 3.25, YR, 8.0, 10.2, 12.3, 'concreto', 0xb8b0a2);
  // skylight and water tank
  caja(4.6, 6.6, YR, 7.95, 7.0, 9.0, 'metal', 0xa8aaa8);
  techo(4.7, 6.5, 7.1, 8.9, 7.97, 'vidrio', 0x8fa3ab);
  caja(7.2, 8.6, YR, 8.8, 15.2, 16.6, 'liso', 0x3d4852);

  // ---------- brick front skin with real arched openings ----------
  caja(X0, X1, 2.95, YW, ZF, ZB, 'ladrillo', BRICK);
  const edges = [X0, C[0] - R, C[0] + R, C[1] - R, C[1] + R, C[2] - R, C[2] + R, X1];
  for (let i = 0; i < 8; i += 2) caja(edges[i], edges[i + 1], YW, YS, ZF, ZB, 'ladrillo', BRICK);

  const NA = 16;
  const top = x => {
    const u = (x - C[1]) / 2.0;
    return Math.abs(u) >= 1 ? HP : HP + 0.8 * Math.pow(0.5 + 0.5 * Math.cos(Math.PI * u), 0.62);
  };
  const xs = [X0, X1];
  for (const c of C) for (let k = 0; k <= NA; k++) xs.push(c - R * Math.cos(Math.PI * k / NA));
  for (let k = 0; k <= 24; k++) xs.push(C[1] - 2 + 4 * k / 24);
  xs.sort((a, b) => a - b);
  const bottom = x => {
    for (const c of C) {
      const d = x - c;
      if (Math.abs(d) < R) return YS + Math.sqrt(R * R - d * d);
    }
    return YS;
  };
  for (let i = 0; i < xs.length - 1; i++) {
    const a = xs[i], b = xs[i + 1];
    if (b - a < 0.001) continue;
    const ya = bottom(a), yb = bottom(b), ta = top(a), tb = top(b);
    cuad([a, ya, ZF], [b, yb, ZF], [b, tb, ZF], [a, ta, ZF], 'ladrillo', BRICK);
    cuad([a, YR, ZB], [b, YR, ZB], [b, tb, ZB], [a, ta, ZB], 'ladrillo', 0x96543d);
    if (ya > YS + 0.001 || yb > YS + 0.001)
      cuad([a, ya, ZF], [b, yb, ZF], [b, yb, ZB], [a, ya, ZB], 'liso', BLANCO);
    // moulded cornice following the curved parapet
    const zc = ZF - 0.12, zi = ZB + 0.06, h = 0.15;
    cuad([a, ta - 0.03, zc], [b, tb - 0.03, zc], [b, tb + h, zc], [a, ta + h, zc], 'concreto', CORNISA);
    cuad([a, ta + h, zc], [b, tb + h, zc], [b, tb + h, zi], [a, ta + h, zi], 'concreto', CORNISA);
    cuad([a, ta - 0.03, zc], [b, tb - 0.03, zc], [b, tb - 0.03, zi], [a, ta - 0.03, zi], 'concreto', 0xb3ac9e);
    cuad([a, ta - 0.03, zi], [b, tb - 0.03, zi], [b, tb + h, zi], [a, ta + h, zi], 'concreto', CORNISA);
    cuad([a, ta - 0.13, ZF - 0.04], [b, tb - 0.13, ZF - 0.04], [b, tb - 0.03, ZF - 0.04], [a, ta - 0.03, ZF - 0.04], 'concreto', 0xc4bdaf);
  }
  pano('izq', ZF, ZB, YS, HP, X0, 'ladrillo', BRICK);
  pano('der', ZF, ZB, YS, HP, X1, 'ladrillo', BRICK);
  pano('izq', ZF - 0.12, ZB + 0.06, HP - 0.03, HP + 0.15, X0, 'concreto', CORNISA);
  pano('der', ZF - 0.12, ZB + 0.06, HP - 0.03, HP + 0.15, X1, 'concreto', CORNISA);

  // ---------- the three arched window bays ----------
  const zt = ZF - 0.03, zd = ZF - 0.042;
  const diamante = (x, y, ang) => {
    const s = 0.093, c = Math.cos(ang) * s, n = Math.sin(ang) * s;
    cuad([x + c, y + n, zd], [x - n, y + c, zd], [x - c, y - n, zd], [x + n, y - c, zd], 'liso', TERRA);
  };
  C.forEach((c, i) => {
    // blue tile border
    caja(c - RO, c - R, YW - 0.2, YS, zt, ZF, 'liso', AZUL);
    caja(c + R, c + RO, YW - 0.2, YS, zt, ZF, 'liso', AZUL);
    caja(c - R, c + R, YW - 0.2, YW, zt, ZF, 'liso', AZUL);
    for (let k = 0; k < NA; k++) {
      const t0 = Math.PI * k / NA, t1 = Math.PI * (k + 1) / NA;
      const p = (r, t, z) => [c - r * Math.cos(t), YS + r * Math.sin(t), z];
      cuad(p(R, t0, zt), p(R, t1, zt), p(RO, t1, zt), p(RO, t0, zt), 'liso', AZUL);
      cuad(p(RO, t0, zt), p(RO, t1, zt), p(RO, t1, ZF), p(RO, t0, ZF), 'liso', AZUL);
      // arched glass, by vertical strips
      const a = p(R, t0, 0), b = p(R, t1, 0);
      cuad([a[0], YS, 3.17], [b[0], YS, 3.17], [b[0], b[1], 3.17], [a[0], a[1], 3.17], 'vidrio', VID);
      // white curved frame
      cuad(p(R - 0.08, t0, 3.12), p(R - 0.08, t1, 3.12), p(R, t1, 3.12), p(R, t0, 3.12), 'metal', BLANCO);
    }
    const RM = (R + RO) / 2;
    for (let k = 0; k < 11; k++) {
      diamante(c - RM, YW - 0.1 + k * 0.19, 0);
      diamante(c + RM, YW - 0.1 + k * 0.19, 0);
    }
    for (let k = 1; k < 14; k++) diamante(c - RM + 2 * RM * k / 14, YW - 0.1, 0);
    for (let k = 1; k < 22; k++) {
      const t = Math.PI * k / 22;
      diamante(c - RM * Math.cos(t), YS + RM * Math.sin(t), -t);
    }
    // white frame of the arched light
    const yt = YS + 0.72, ht = Math.sqrt(R * R - 0.72 * 0.72) - 0.03;
    caja(c - ht, c + ht, yt, yt + 0.06, 3.11, ZB, 'metal', BLANCO);
    caja(c - R, c + R, YS, YS + 0.06, 3.11, ZB, 'metal', BLANCO);
    caja(c - 0.31, c - 0.24, YS, yt, 3.11, ZB, 'metal', BLANCO);
    caja(c + 0.24, c + 0.31, YS, yt, 3.11, ZB, 'metal', BLANCO);
    // white spandrel panel
    caja(c - R, c + R, 5.75, YS, 3.06, ZB, 'liso', 0xd2d1cd);
    // lower window: wide / narrow / wide
    const cuts = [c - R, c - 0.3, c + 0.3, c + R];
    for (let k = 0; k < 3; k++)
      ventana('frente', cuts[k], cuts[k + 1], YW, 5.75, ZB, { vidrio: i === 0 ? 0x4e5450 : 0x6d7d78, marco: OSCURO, grosor: 0.06, saliente: 0.08 });
    // light security grille
    for (let k = 1; k < 14; k++) {
      const x = c - R + 2 * R * k / 14;
      pano('frente', x - 0.008, x + 0.008, YW + 0.05, 5.7, ZB - 0.05, 'metal', 0xb9beb6);
    }
    for (let k = 1; k < 5; k++) {
      const y = YW + 1.25 * k / 5;
      pano('frente', c - R + 0.05, c + R - 0.05, y - 0.008, y + 0.008, ZB - 0.05, 'metal', 0xb9beb6);
    }
    // sill
    caja(c - R, c + R, YW, YW + 0.04, ZF - 0.02, ZB, 'liso', OSCURO);
  });
  // white notice in the central arch
  pano('frente', C[1] - 0.92, C[1] - 0.33, YS + 0.14, YS + 0.54, 3.13, 'liso', 0xf0f0ec);

  // downpipe between left and central bays
  caja(3.42, 3.48, 3.0, 6.0, ZF - 0.06, ZF, 'metal', 0xc9b9a8);

  // small sheet canopy at the left end
  inclinado(X0, 2.5, 3.4, 2.2, 3.62, ZF, 'metal', 0xc5c8c6);
  caja(X0, 2.5, 3.33, 3.41, 2.18, 2.24, 'metal', BLANCO);
  for (const x of [0.15, 1.3, 2.42]) caja(x, x + 0.05, 2.98, 3.36, 2.18, 2.24, 'metal', BLANCO);

  // ---------- projecting ground floor ----------
  caja(X0, 9.98, 0, 3.0, 0.32, ZB, 'concreto', CREMA);
  techo(X0, 9.98, 0.32, ZF, 3.015, 'concreto', 0x98948b);
  // painted grey side wall with grey brick plinth
  pano('der', 0.32, ZB, 0.5, 3.0, 9.995, 'liso', GRIS);
  pano('der', 0.32, ZB, 0, 0.5, 9.995, 'ladrillo', 0x666a70);
  // front skin: piers and lintel leave the gates recessed
  const huecos = [[0.6, 3.75], [4.4, 5.55], [6.1, 9.5]];
  const YL = 2.32;
  caja(X0, 9.98, YL, 3.0, 0.1, 0.32, 'concreto', CREMA);
  let ini = X0;
  for (const g of huecos) { caja(ini, g[0], 0, YL, 0.1, 0.32, 'concreto', CREMA); ini = g[1]; }
  caja(ini, 9.98, 0, YL, 0.1, 0.32, 'concreto', CREMA);
  // coping with alternating blue tiles
  caja(X0, 9.98, 3.0, 3.06, 0.06, 0.36, 'concreto', 0xb9a48c);
  for (let k = 0; k < 25; k++) {
    const x = 0.2 + k * 0.39;
    pano('frente', x, x + 0.2, 3.0, 3.06, 0.05, 'liso', AZUL);
    pano('frente', x, x + 0.2, 3.07, 3.17, ZF - 0.01, 'liso', AZUL);
  }

  // white ornamental metal gates
  const porton = (a, b, hojas) => {
    pano('frente', a, b, 0, YL, 0.31, 'liso', 0x3b3531);
    const yT = 2.14;
    caja(a, b, 0.05, yT, 0.24, 0.32, 'metal', REJA);
    const w = (b - a) / hojas;
    for (let k = 0; k <= hojas; k++) {
      const x = Math.min(Math.max(a + k * w, a + 0.03), b - 0.03);
      caja(x - 0.03, x + 0.03, 0, YL, 0.2, 0.25, 'metal', 0xe6e5e0);
    }
    for (const y of [0.05, 1.12, yT - 0.06]) caja(a, b, y, y + 0.06, 0.2, 0.25, 'metal', 0xe6e5e0);
    const n = Math.round((b - a) / 0.14);
    for (let k = 1; k < n; k++) {
      const x = a + (b - a) * k / n;
      pano('frente', x - 0.008, x + 0.008, 0.1, yT + 0.1, 0.23, 'metal', REJA2);
    }
    // scrollwork rosettes, simplified as open diamonds
    rejilla(a + 0.05, b - 0.05, 0.15, yT - 0.08, hojas * 2, 2, (p0, p1, q0, q1) => {
      const cx = (p0 + p1) / 2, cy = (q0 + q1) / 2, rx = (p1 - p0) * 0.4, ry = 0.3, z = 0.222;
      const v = [[cx, cy + ry], [cx + rx, cy], [cx, cy - ry], [cx - rx, cy]];
      for (let k = 0; k < 4; k++) {
        const s = v[k], e = v[(k + 1) % 4], f = 0.84;
        cuad([s[0], s[1], z], [e[0], e[1], z],
          [cx + (e[0] - cx) * f, cy + (e[1] - cy) * f, z],
          [cx + (s[0] - cx) * f, cy + (s[1] - cy) * f, z], 'metal', REJA2);
      }
      cuad([cx, cy + 0.08, z], [cx + 0.06, cy, z], [cx, cy - 0.08, z], [cx - 0.06, cy, z], 'metal', REJA2);
    }, { margenX: 0.03, margenY: 0.05 });
  };
  porton(0.6, 3.75, 4);
  porton(4.4, 5.55, 2);
  porton(6.1, 9.5, 4);
  // small openings and plates on the gates
  pano('frente', 1.75, 2.1, 0.5, 1.0, 0.195, 'liso', 0x4a3528);
  pano('frente', 4.8, 5.1, 0.55, 1.0, 0.195, 'liso', 0x4a3528);
  pano('frente', 7.75, 8.05, 0.95, 1.3, 0.195, 'liso', 0x4a3528);
  pano('frente', 2.2, 2.38, 1.78, 1.95, 0.195, 'liso', 0xd0b23a);
  caja(7.7, 8.15, 1.4, 1.95, 0.18, 0.25, 'liso', 0xeceae4);
  // tiled number plaques
  for (const x of [3.92, 5.68]) {
    caja(x, x + 0.3, 2.42, 2.86, 0.07, 0.1, 'liso', AZUL);
    pano('frente', x + 0.05, x + 0.25, 2.48, 2.8, 0.06, 'liso', 0xb8ac8c);
  }
  // stained base of the front wall
  let bi = X0;
  for (const g of huecos.concat([[9.98, 9.98]])) {
    caja(bi, g[0], 0, 0.25, 0.08, 0.1, 'concreto', 0xa39a88);
    bi = g[1];
  }

  // ---------- back and light well (inferred) ----------
  const wo = { vidrio: 0x5d6b70, marco: 0xd5d5d0, nx: 2, ny: 1 };
  for (const y of [3.9, 6.0]) {
    ventana('fondo', 0.9, 2.7, y, y + 1.2, 19.9, wo);
    ventana('fondo', 3.6, 5.4, y, y + 1.2, 19.9, wo);
    ventana('fondo', 6.9, 9.1, y, y + 1.2, 19.9, wo);
    ventana('fondo', 0.9, 2.3, y, y + 1.1, 10.2, wo);
    ventana('izq', 10.7, 11.8, y, y + 1.1, 3.1, wo);
  }
  ventana('fondo', 0.9, 2.7, 1.0, 2.2, 19.9, wo);
  pano('fondo', 3.9, 4.8, 0, 2.1, 19.92, 'metal', 0x8b8d8c);
  ventana('fondo', 7.0, 9.0, 1.0, 2.2, 21.95, wo);
  techo(6.02, X1, 19.9, 21.95, 3.02, 'concreto', 0x8d8a84);
}
