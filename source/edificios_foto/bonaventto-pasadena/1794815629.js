export const medidas = { ancho: 12.1, fondo: 23.6, alto: 13.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa98360, LAD2 = 0x9a7452, GRIS = 0xa3a6a7, MARCO = 0x2b2a29;
  const VID = 0x7f8a91, OSC = 0x2a2624, BLANCO = 0xd2cec5, MADERA = 0x4a3328;
  const X0 = 0.15, X1 = 12.0, YS = 3.0, YR = 11.6, YP = 12.0, ZW = 0.7, ZG = 2.0, T = 0.6;

  // ---------- main volumes (H-shaped plan) ----------
  caja(X0, X1, 0, YS, ZG, 9.45, 'ladrillo', LAD);
  caja(X0, X1, YS, YR, ZW, 9.45, 'ladrillo', LAD);
  caja(3.95, 8.25, 0, YR, 9.4, 13.2, 'ladrillo', LAD2);
  caja(X0, X1, 0, YR, 13.15, 23.4, 'ladrillo', LAD);
  // soffit over the recessed ground floor
  cuad([X0, YS, ZW], [X1, YS, ZW], [X1, YS, ZG], [X0, YS, ZG], 'liso', BLANCO);

  // roofs and parapets
  techo(X0, X1, ZW, 9.45, YR + 0.02, 'concreto', 0x85827c);
  techo(3.95, 8.25, 9.45, 13.15, YR + 0.02, 'concreto', 0x85827c);
  techo(X0, X1, 13.15, 23.4, YR + 0.02, 'concreto', 0x85827c);
  const parapeto = (a, b, c, d) => {
    caja(a, b, YR, YP, c, d, 'ladrillo', LAD);
    caja(a, b, YP, YP + 0.06, c, d, 'concreto', 0x77736c);
  };
  parapeto(X0, X1, ZW, 0.95);
  parapeto(X0, X1, 9.2, 9.45);
  parapeto(X0, X0 + 0.22, 0.95, 9.2);
  parapeto(X1 - 0.22, X1, 0.95, 9.2);
  parapeto(X0, X1, 13.15, 13.4);
  parapeto(X0, X1, 23.15, 23.4);
  parapeto(X0, X0 + 0.22, 13.4, 23.15);
  parapeto(X1 - 0.22, X1, 13.4, 23.15);
  // stair head and water tank room
  caja(4.4, 7.8, YR, 13.65, 9.9, 12.7, 'ladrillo', LAD2);
  caja(4.3, 7.9, 13.65, 13.8, 9.8, 12.8, 'concreto', 0x8d8a84);
  ventana('izq', 10.7, 11.9, 12.4, 13.2, 4.4, { vidrio: VID, marco: MARCO, nx: 2 });

  // ---------- pleated brick piers, tapering towards the ground ----------
  const pilar = (pts) => {
    const n = pts.length, top = YP + 0.08;
    const c = (pts[0][0] + pts[n - 1][0]) / 2;
    const low = pts.map(p => [c + (p[0] - c) * 0.42, p[1] * 0.75 + 0.95]);
    for (let i = 0; i < n - 1; i++) {
      const a = pts[i], b = pts[i + 1], la = low[i], lb = low[i + 1];
      const col = i % 2 ? LAD : LAD2;
      cuad([a[0], YS, a[1]], [b[0], YS, b[1]], [b[0], top, b[1]], [a[0], top, a[1]], 'ladrillo', col);
      cuad([la[0], T, la[1]], [lb[0], T, lb[1]], [b[0], YS, b[1]], [a[0], YS, a[1]], 'ladrillo', col);
      cuad([a[0], top, a[1]], [b[0], top, b[1]], [b[0], top, 0.95], [a[0], top, 0.95], 'concreto', 0x77736c);
    }
    const a = pts[0], b = pts[n - 1], la = low[0], lb = low[n - 1];
    cuad([la[0], T, la[1]], [lb[0], T, lb[1]], [b[0], YS, b[1]], [a[0], YS, a[1]], 'ladrillo', LAD2);
    cuad([a[0], YP, 0.95], [b[0], YP, 0.95], [b[0], top, 0.95], [a[0], top, 0.95], 'ladrillo', LAD2);
  };
  pilar([[X0, ZW], [X0 + 0.02, 0.32], [0.6, 0.3], [0.75, 0.02], [1.2, 0.02], [1.5, ZW]]);
  pilar([[3.4, ZW], [3.62, 0.3], [3.98, 0.3], [4.15, 0.02], [4.8, 0.02], [4.95, 0.3], [5.2, 0.3], [5.4, ZW]]);
  pilar([[7.1, ZW], [7.32, 0.3], [7.65, 0.3], [7.8, 0.02], [8.4, 0.02], [8.55, 0.3], [8.8, 0.3], [9.0, ZW]]);
  pilar([[10.9, ZW], [11.15, 0.02], [11.55, 0.02], [11.7, 0.3], [X1 - 0.02, 0.32], [X1, ZW]]);

  // round openings in the piers
  const ojo = (cx, cy, r, col, z) => {
    const k = r * 0.414;
    cuad([cx - k, cy - r, z], [cx + k, cy - r, z], [cx + r, cy - k, z], [cx - r, cy - k, z], 'liso', col);
    cuad([cx - r, cy - k, z], [cx + r, cy - k, z], [cx + r, cy + k, z], [cx - r, cy + k, z], 'liso', col);
    cuad([cx - r, cy + k, z], [cx + r, cy + k, z], [cx + k, cy + r, z], [cx - k, cy + r, z], 'liso', col);
  };
  [[4.47, 7.7], [4.47, 10.3], [8.1, 7.7], [8.1, 10.3]].forEach(o => {
    ojo(o[0], o[1], 0.22, 0x6f5139, 0.01);
    ojo(o[0], o[1], 0.16, OSC, 0);
  });

  // ---------- window bays with concrete spandrels ----------
  const bays = [[1.5, 3.4], [5.4, 7.1], [9.0, 10.9]];
  const spans = [[2.85, 4.1], [5.5, 6.7], [8.1, 9.3], [10.7, 11.85]];
  bays.forEach(b => {
    spans.forEach(s => {
      const a0 = b[0] - 0.14, a1 = b[1] + 0.14;
      caja(a0, a1, s[0], s[1], 0.27, ZW + 0.02, 'concreto', GRIS);
      cuad([a0, s[0], 0.27], [a1, s[0], 0.27], [a1, s[0], ZW], [a0, s[0], ZW], 'concreto', 0x85888a);
    });
    for (let f = 0; f < 3; f++) {
      const y0 = spans[f][1], y1 = spans[f + 1][0], m = b[0] + (b[1] - b[0]) * 0.66;
      ventana('frente', b[0] + 0.02, m, y0, y1, ZW, { vidrio: VID, marco: MARCO, grosor: 0.06 });
      ventana('frente', m, b[1] - 0.02, y0, y1, ZW, { vidrio: 0x5f6b73, marco: MARCO, grosor: 0.06, saliente: 0.09 });
    }
  });
  // building name
  aviso('frente', 5.5, 7.0, 3.42, 3.92, 0.255, 'EDIFICIO BOLONIA', { fondo: GRIS, tinta: 0x222222 });
  aviso('frente', 5.6, 6.9, 3.08, 3.32, 0.255, 'CRA 50 No 104B-12', { fondo: GRIS, tinta: 0x222222 });

  // ---------- ground floor, recessed behind a raised terrace ----------
  caja(X0, X1, 0, T, -0.8, ZG + 0.05, 'concreto', 0x8b8379);
  // left bay: tall window
  ventana('frente', 1.3, 3.5, T + 0.25, 2.85, ZG, { vidrio: VID, marco: MARCO, nx: 3 });
  // central bay: lobby glazing and white wall
  ventana('frente', 4.9, 6.0, T, 2.85, ZG, { vidrio: 0x59636a, marco: MARCO, nx: 2 });
  caja(6.05, 8.0, T, YS - 0.02, ZG - 0.08, ZG + 0.02, 'liso', BLANCO);
  // right bay: dark brown entrance gate with vertical bars
  caja(8.9, 11.2, T, 2.85, ZG - 0.08, ZG + 0.02, 'metal', MADERA);
  for (let i = 0; i <= 12; i++) {
    const x = 8.92 + i * 0.185;
    caja(x, x + 0.04, T, 2.82, ZG - 0.13, ZG - 0.07, 'metal', 0x2e211b);
  }
  caja(8.9, 11.2, 1.65, 1.75, ZG - 0.14, ZG - 0.07, 'metal', 0x2e211b);

  // front brick planter wall with a gap for the steps
  const muro = (a, b, h) => {
    caja(a, b, 0, h, -1.1, -0.78, 'ladrillo', LAD);
    caja(a, b, h, h + 0.05, -1.13, -0.75, 'ladrillo', 0x8a6446);
  };
  muro(X0, 3.4, 1.6);
  muro(3.4, 9.2, 1.4);
  muro(10.9, X1, 1.4);
  caja(9.2, 10.9, 0, 0.4, -1.1, -0.78, 'concreto', 0x9a9389);
  caja(9.2, 10.9, 0, 0.2, -1.4, -1.08, 'concreto', 0x9a9389);
  // flower boxes on the wall
  const flores = [0xa32636, 0x4d6b35, 0xc4526a, 0x587a3b, 0xd9c9c6];
  for (let i = 0; i < 24; i++) {
    const x = 3.55 + i * 0.232;
    caja(x, x + 0.23, 1.44, 1.6 + (i * 7 % 5) * 0.03, -1.06, -0.82, 'liso', flores[i * 3 % 5]);
  }
  for (let i = 0; i < 4; i++) {
    const x = 10.98 + i * 0.24;
    caja(x, x + 0.23, 1.44, 1.62 + (i % 2) * 0.05, -1.06, -0.82, 'liso', flores[i]);
  }
  // terracotta pots
  [0.6, 1.5, 2.4, 8.75].forEach(x => {
    const y = x < 3.4 ? 1.64 : 1.44;
    caja(x, x + 0.26, y, y + 0.24, -1.07, -0.81, 'liso', 0xa4532f);
    caja(x - 0.05, x + 0.31, y + 0.24, y + 0.52, -1.11, -0.77, 'liso', 0x4d6b35);
  });

  // ---------- courtyards, sides and back ----------
  const pisos = [[1.2, 2.5], [4.1, 5.5], [6.7, 8.1], [9.3, 10.7]];
  const op = { vidrio: VID, marco: MARCO, nx: 2 };
  pisos.forEach((p, f) => {
    // walls facing the two side courts
    [[1.0, 3.0], [9.2, 11.2]].forEach(r => {
      ventana('fondo', r[0], r[1], p[0], p[1], 9.45, op);
      ventana('frente', r[0], r[1], p[0], p[1], 13.15, op);
    });
    ventana('izq', 10.7, 11.9, p[0] + 0.2, p[1], 3.95, op);
    ventana('der', 10.7, 11.9, p[0] + 0.2, p[1], 8.25, op);
    // back facade
    [[1.2, 3.4], [5.0, 7.1], [8.7, 10.9]].forEach(r => {
      ventana('fondo', r[0], r[1], p[0], p[1], 23.4, op);
      if (f > 0) caja(r[0] - 0.1, r[1] + 0.1, p[0] - 1.1, p[0] - 0.04, 23.35, 23.48, 'concreto', GRIS);
    });
  });
  // slab lines on the blank party walls
  [3.0, 5.6, 8.2, 10.8].forEach(y => {
    [[ZW, 9.45], [13.15, 23.4]].forEach(z => {
      pano('izq', z[0], z[1], y - 0.12, y + 0.12, X0 - 0.01, 'concreto', 0x938c82);
      pano('der', z[0], z[1], y - 0.12, y + 0.12, X1 + 0.01, 'concreto', 0x938c82);
    });
  });
}
