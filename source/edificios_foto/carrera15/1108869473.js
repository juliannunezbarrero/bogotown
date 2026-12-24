export const medidas = { ancho: 22.3, fondo: 14.9, alto: 13.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BASE = 0x9d9480, TONOS = [0xbcb19a, 0xb3a78f, 0xc2b8a3, 0xb8ab92, 0xaea28b];
  const LADR = 0xa8987a, MARCO = 0x6a6458, MARCO2 = 0x575247, ALU = 0xb9bab6;
  const VID = 0x4a5a6b, OSC = 0x24262b, NEGRO = 0x17181b, LOSA = 0xa9a292;
  const ROJO = 0xc8202f, NAVY = 0x1d2350, BLANCO = 0xf2f0ea;
  const T = 11.95, X0 = 0.35, ZC = 0.35, ZD = 1.7;

  // ---------- volumes ----------
  caja(X0, 9.9, 2.9, T, 0, 11.1, 'concreto', BASE);
  caja(9.9, 13.1, 2.9, T, 0.8, 11.1, 'concreto', 0xb5aa94);
  caja(1.1, 9.9, 0, T, 11.1, 14.7, 'concreto', 0xa9a08e);
  caja(13.1, 18.7, 2.9, T, ZC, 14.7, 'concreto', 0xb3a994);
  caja(12.1, 13.1, 0, T, 11.1, 14.7, 'concreto', 0xa9a08e);
  caja(18.7, 22.2, 2.7, 11.6, ZD, 14.7, 'concreto', 0xb0a690);
  // ground floor, set back under the upper storeys
  caja(0.75, 10.1, 0, 2.95, 1.2, 11.1, 'liso', 0x35353a);
  caja(10.1, 13.2, 0, 2.95, 1.6, 11.1, 'liso', 0x3d3029);
  caja(13.2, 18.7, 0, 2.95, 1.0, 14.7, 'liso', 0x3a3c3e);
  caja(18.7, 22.2, 0, 2.95, 2.6, 14.7, 'liso', 0x2b2d2f);
  // soffits
  const sof = (x0, x1, z0, z1, y, c) => cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', c);
  sof(X0, 13.1, 0, 1.7, 2.9, 0x6b675f);
  sof(X0, 0.8, 0, 11.1, 2.9, 0x6b675f);
  sof(13.1, 18.7, ZC, 1.1, 2.9, 0x6b675f);
  sof(18.7, 22.2, ZD, 2.7, 2.7, 0x55534d);

  // ---------- stone cladding panels ----------
  let k = 0;
  const filas = (cara, p, spans, y0, y1) => {
    for (const [s0, s1] of spans) {
      const n = Math.max(1, Math.round((s1 - s0) / 0.95)), w = (s1 - s0) / n;
      for (let i = 0; i < n; i++) {
        k++;
        pano(cara, s0 + i * w + 0.012, s0 + (i + 1) * w - 0.012, y0 + 0.012, y1 - 0.012, p, 'concreto', TONOS[(k * 7 + i * 3) % 5]);
      }
    }
  };
  const bandas = [[3.75, 4.2], [6.1, 6.65], [6.65, 7.2], [8.8, 9.42], [9.42, 10.05], [11.75, T]];
  const filasV = [[4.2, 6.1], [7.2, 8.8], [10.05, 11.75]];
  for (const [a, b] of bandas) {
    filas('frente', -0.012, [[X0, 9.9]], a, b);
    filas('izq', X0 - 0.012, [[0, 11.1]], a, b);
  }
  for (const [a, b] of filasV) {
    const m = (a + b) / 2;
    for (const [c, d] of [[a, m], [m, b]]) {
      filas('frente', -0.012, [[X0, 1.0], [9.15, 9.9]], c, d);
      filas('izq', X0 - 0.012, [[0, 0.42], [1.68, 3.7], [8.7, 11.1]], c, d);
    }
    // ribbed brick around the central bay
    pano('frente', 3.95, 6.3, a, b, -0.014, 'ladrillo', LADR);
    pano('izq', 5.05, 7.35, a, b, X0 - 0.014, 'ladrillo', LADR);
    for (let y = a + 0.12; y < b - 0.05; y += 0.16) {
      pano('frente', 3.95, 6.3, y, y + 0.025, -0.018, 'liso', 0x7d705a);
      pano('izq', 5.05, 7.35, y, y + 0.025, X0 - 0.018, 'liso', 0x7d705a);
    }
  }
  // Cruz Verde section and right section panels
  for (const [a, b] of [[5.98, 6.8], [8.78, 9.62], [11.48, T]]) filas('frente', ZC - 0.012, [[13.35, 18.7]], a, b);
  for (const [a, b] of [[3.75, 4.25], [5.95, 6.6], [6.6, 7.25], [8.95, 9.95], [11.33, 11.6]]) filas('frente', ZD - 0.012, [[18.72, 22.2]], a, b);
  for (const [a, b] of [[4.25, 5.95], [7.25, 8.95], [9.95, 11.33]]) filas('frente', ZD - 0.012, [[18.72, 19.15], [21.45, 22.2]], a, b);

  // ---------- windows, left block ----------
  const P = (cara, a, y, d) => cara === 'frente' ? [a, y, -d] : [X0 - d, y, a];
  const bx = (cara, a0, a1, y0, y1, d, c) => cara === 'frente'
    ? caja(a0, a1, y0, y1, -d, 0.02, 'concreto', c)
    : caja(X0 - d, X0 + 0.02, y0, y1, a0, a1, 'concreto', c);
  const plano = cara => cara === 'frente' ? 0 : X0;
  const enmarcada = (cara, a0, a1, y0, y1, s, nx, vidrio) => {
    const D = 0.33, t = 0.08;
    bx(cara, a0, a1, y1 - t, y1, D, MARCO);
    bx(cara, a0, a1, y0, y0 + t, D, MARCO);
    bx(cara, a0, a0 + t, y0 + t, y1 - t, D, MARCO);
    bx(cara, a1 - t, a1, y0 + t, y1 - t, D, MARCO);
    // underside of the frame
    cuad(P(cara, a0, y0, D), P(cara, a1, y0, D), P(cara, a1, y0, 0), P(cara, a0, y0, 0), 'concreto', MARCO2);
    const o = [[a0 + t, y0 + t], [a1 - t, y0 + t], [a1 - t, y1 - t], [a0 + t, y1 - t]];
    const n = [[a0 + t + s, y0 + t + 0.13], [a1 - t - s, y0 + t + 0.13], [a1 - t - s, y1 - t - 0.13], [a0 + t + s, y1 - t - 0.13]];
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4;
      cuad(P(cara, o[i][0], o[i][1], D - 0.01), P(cara, o[j][0], o[j][1], D - 0.01),
           P(cara, n[j][0], n[j][1], 0.03), P(cara, n[i][0], n[i][1], 0.03), 'concreto', i % 2 ? MARCO2 : 0x746e61);
    }
    ventana(cara, n[0][0], n[1][0], n[0][1], n[2][1], plano(cara) - 0.02, { vidrio, marco: ALU, grosor: 0.05, nx });
  };
  const simple = (cara, a0, a1, y0, y1, nx, vidrio) =>
    ventana(cara, a0, a1, y0, y1, plano(cara) - 0.02, { vidrio: vidrio || VID, marco: ALU, grosor: 0.06, nx, ny: 1 });

  // storey 2
  enmarcada('frente', 1.0, 4.0, 4.18, 6.12, 0.22, 1, 0x3f5e58);
  simple('frente', 4.3, 6.0, 4.65, 5.9, 1, 0x24483f);
  enmarcada('frente', 6.2, 9.15, 4.18, 6.12, 0.22, 1, 0x4c5a55);
  aviso('frente', 1.7, 3.3, 4.5, 4.85, -0.1, 'ARTESANAL', { fondo: 0xb5532e, tinta: 0xf3e6d0 });
  aviso('frente', 4.45, 5.85, 5.45, 5.8, -0.1, 'GLENLIVET', { fondo: 0x1c4a3e, tinta: 0xe8e2cc });
  aviso('frente', 6.6, 7.9, 5.35, 5.8, -0.1, 'EL SABOR ORIGINAL', { fondo: 0x5c625f, tinta: BLANCO });
  // storey 3
  simple('frente', 1.1, 3.85, 7.25, 8.75, 2, 0x75848d);
  pano('frente', 1.15, 2.4, 7.95, 8.0, -0.09, 'metal', ALU);
  enmarcada('frente', 4.05, 6.15, 7.35, 8.78, 0.18, 2, 0x5f6d78);
  simple('frente', 6.4, 9.1, 7.25, 8.75, 2, VID);
  pano('frente', 6.45, 7.7, 7.95, 8.0, -0.09, 'metal', ALU);
  // storey 4
  enmarcada('frente', 1.0, 4.0, 10.03, 11.8, 0.22, 2, 0x3c5478);
  simple('frente', 4.35, 6.05, 10.5, 11.55, 2, 0x3c5070);
  enmarcada('frente', 6.2, 9.15, 10.03, 11.8, 0.22, 2, 0x384e70);
  aviso('frente', 2.6, 3.5, 10.4, 10.85, -0.1, 'ARTE VIBRANTE', { fondo: 0x35507a, tinta: 0xe8705a });

  // left side facade
  enmarcada('izq', 0.45, 1.65, 4.18, 6.12, 0.1, 1, 0x66737c);
  enmarcada('izq', 3.75, 5.05, 4.18, 6.12, 0.1, 1, 0x66737c);
  simple('izq', 5.4, 7.0, 4.65, 5.9, 2);
  enmarcada('izq', 7.4, 8.65, 4.18, 6.12, 0.1, 1, 0x66737c);
  simple('izq', 0.5, 1.6, 7.25, 8.75, 1, 0x7c8890);
  simple('izq', 3.8, 5.0, 7.25, 8.75, 1, 0x7c8890);
  enmarcada('izq', 5.3, 7.2, 7.35, 8.78, 0.16, 2, 0x5f6d78);
  simple('izq', 7.45, 8.6, 7.25, 8.75, 1, 0x7c8890);
  enmarcada('izq', 0.45, 1.65, 10.03, 11.8, 0.1, 1, 0x66737c);
  enmarcada('izq', 3.75, 5.05, 10.03, 11.8, 0.1, 1, 0x66737c);
  simple('izq', 5.4, 7.0, 10.5, 11.55, 2);
  enmarcada('izq', 7.4, 8.65, 10.03, 11.8, 0.1, 1, 0x66737c);

  // ---------- balcony bay ----------
  const B0 = 9.65, B1 = 13.12, ZB = -1.0;
  caja(13.1, 13.35, 2.9, 12.35, ZB, 0.45, 'concreto', 0xb8ad97);
  for (let y = 4.3; y < 12.2; y += 0.8) {
    pano('der', ZB, ZC, y, y + 0.02, 13.356, 'liso', 0x857c6b);
    pano('frente', 13.1, 13.35, y, y + 0.02, ZB - 0.006, 'liso', 0x857c6b);
  }
  for (const y of [3.65, 6.55, 9.45]) {
    caja(B0, B1, y - 0.22, y, ZB, 0.85, 'concreto', LOSA);
    // tapered underside
    cuad([B0, y - 0.22, ZB], [B1, y - 0.22, ZB], [B1, y - 0.42, 0], [B0, y - 0.42, 0], 'concreto', 0x8d8677);
    cuad([B0, y - 0.22, ZB], [B0, y - 0.42, 0], [B0, y - 0.22, 0], [B0, y - 0.22, ZB], 'concreto', 0x8d8677);
    sof(9.9, B1, 0, 0.82, y - 0.24, 0x8d8677);
    baranda('frente', B0 + 0.05, B1, y, ZB + 0.06, { alto: 1.0, color: 0x8f9290, cada: 0.15 });
    baranda('izq', ZB + 0.06, -0.45, y, B0 + 0.06, { alto: 1.0, color: 0x8f9290, cada: 0.15 });
    caja(B0, B0 + 0.12, y, y + 1.0, -0.45, 0.02, 'concreto', 0xa39a87);
    // door, window and brick sill on the recessed wall
    ventana('frente', 10.05, 11.1, y + 0.02, y + 2.35, 0.78, { vidrio: 0x8a9398, marco: 0xd8d6cf, grosor: 0.12 });
    ventana('frente', 11.2, 13.02, y + 0.95, y + 2.35, 0.78, { vidrio: 0x5d666c, marco: 0xc9c7c0, grosor: 0.06 });
    pano('frente', 11.2, 13.05, y, y + 0.93, 0.77, 'ladrillo', 0xb39a72);
  }
  // roof canopy over the balconies
  caja(B0, 13.4, 12.05, 12.35, ZB - 0.05, 1.3, 'concreto', 0xb9b2a4);
  sof(B0, 13.1, ZB - 0.05, 0.82, 12.04, 0xa8a193);
  caja(9.9, 13.1, 11.9, 12.05, 0.75, 1.3, 'concreto', 0xa39a87);
  // plants
  for (let i = 0; i < 6; i++) caja(12.88 + (i % 2) * 0.06, 13.1, 7.6 + i * 0.17, 7.8 + i * 0.17, -0.55, -0.3, 'liso', i % 3 ? 0x4c6633 : 0x7a4a35);

  // ---------- Cruz Verde section windows ----------
  const pisosC = [[3.85, 5.95, 0xa3a8aa], [6.85, 8.75, 0x56626b], [9.68, 11.43, 0x3f4f63]];
  pisosC.forEach(([y0, y1, v]) => {
    for (const u of [13.45, 16.1]) {
      ventana('frente', u, u + 1.35, y0, y1, ZC, { vidrio: v, marco: ALU, grosor: 0.05 });
      ventana('frente', u + 1.35, u + 2.5, y0, y1, ZC, { vidrio: v, marco: ALU, grosor: 0.06, nx: 1, ny: 4 });
    }
    pano('frente', 15.96, 16.09, y0, y1, ZC - 0.02, 'metal', 0xaaa79c);
    caja(13.4, 18.65, y0 - 0.08, y0, ZC - 0.1, ZC + 0.02, 'concreto', 0xa39a87);
  });
  // open top-hung sashes
  inclinado(17.5, 18.55, 8.05, ZC - 0.32, 8.4, ZC - 0.05, 'vidrio', 0x56626b);
  aviso('frente', 13.55, 14.7, 10.65, 11.2, ZC - 0.08, 'SE ARRIENDA 315 341 9422', { fondo: BLANCO, tinta: 0x4a3f78 });
  aviso('frente', 16.25, 17.35, 9.9, 11.15, ZC - 0.08, '315 341 9422 OFICINAS', { fondo: BLANCO, tinta: 0x222222 });
  aviso('frente', 17.6, 18.45, 10.1, 10.4, ZC - 0.09, '315 341 9422', { fondo: BLANCO, tinta: 0x222222 });

  // ---------- right section windows ----------
  [[4.3, 5.9, 0x929a9d], [7.3, 8.9, 0x3e5270], [10.0, 11.28, 0x46546a]].forEach(([y0, y1, v]) => {
    ventana('frente', 19.2, 20.1, y0, y1, ZD, { vidrio: v, marco: ALU, grosor: 0.06, nx: 1, ny: 3 });
    ventana('frente', 20.1, 21.4, y0, y1, ZD, { vidrio: v, marco: ALU, grosor: 0.06 });
    caja(19.15, 21.45, y0 - 0.07, y0, ZD - 0.08, ZD + 0.02, 'concreto', 0xa39a87);
  });
  aviso('frente', 20.2, 21.3, 10.25, 10.95, ZD - 0.08, 'INSTITUCIONAL 100 M2', { fondo: BLANCO, tinta: 0x222222 });

  // ---------- columns ----------
  const columna = (cx, cz, r, h, c) => {
    for (let i = 0; i < 10; i++) {
      const a = i * Math.PI / 5, b = (i + 1) * Math.PI / 5;
      const p = [cx + r * Math.cos(a), cz + r * Math.sin(a)], q = [cx + r * Math.cos(b), cz + r * Math.sin(b)];
      cuad([p[0], 0, p[1]], [q[0], 0, q[1]], [q[0], h, q[1]], [p[0], h, p[1]], 'liso', c);
    }
  };
  for (const x of [0.65, 3.65, 6.95, 10.2]) columna(x, 0.32, 0.23, 2.95, OSC);
  columna(13.3, 0.42, 0.22, 2.95, 0x27459a);
  columna(18.65, 0.65, 0.22, 2.95, 0x25282e);

  // ---------- Lajico / Budweiser sign band ----------
  const S0 = 2.92, S1 = 3.75, ZS = -0.18, XS = 0.15;
  caja(XS, 9.8, S0, S1, ZS, 0.02, 'liso', ROJO);
  caja(XS, X0 + 0.02, S0, S1, 0.02, 11.1, 'liso', ROJO);
  sof(XS, 9.8, ZS, 0.02, S0, 0x4a1a20);
  aviso('frente', 1.4, 3.15, S0, S1, ZS - 0.012, 'Lajico', { fondo: NAVY, tinta: BLANCO });
  aviso('frente', 6.9, 9.2, S0, S1, ZS - 0.012, 'Budweiser', { fondo: NAVY, tinta: BLANCO });
  aviso('izq', 1.2, 3.7, S0, S1, XS - 0.012, 'Budweiser', { fondo: NAVY, tinta: BLANCO });
  aviso('izq', 8.3, 10.1, S0, S1, XS - 0.012, 'Lajico', { fondo: NAVY, tinta: BLANCO });
  const Q = (cara, a, y, d) => cara === 'frente' ? [a, y, ZS - d] : [XS - d, y, a];
  const raya = (cara, a) => {
    const s = cara === 'frente' ? 0.32 : -0.32;
    cuad(Q(cara, a, S0 + 0.06, 0.014), Q(cara, a + 0.09, S0 + 0.06, 0.014), Q(cara, a + 0.09 + s, S1 - 0.06, 0.014), Q(cara, a + s, S1 - 0.06, 0.014), 'liso', BLANCO);
  };
  for (let i = 0; i < 4; i++) { raya('frente', 0.25 + i * 0.2); raya('izq', 0.42 + i * 0.15); }
  for (let i = 0; i < 7; i++) { raya('frente', 5.1 + i * 0.2); raya('izq', 4.2 + i * 0.2); }
  raya('frente', 9.25); raya('frente', 9.38);
  const mono = (cara, c, w, h, d, col) => {
    const y = (S0 + S1) / 2;
    for (const s of [-1, 1]) cuad(Q(cara, c, y - h * 0.45, d), Q(cara, c + s * w, y - h, d), Q(cara, c + s * w, y + h, d), Q(cara, c, y + h * 0.45, d), 'liso', col);
  };
  mono('frente', 4.25, 0.82, 0.34, 0.016, BLANCO);
  mono('frente', 4.25, 0.76, 0.28, 0.022, ROJO);
  mono('izq', 6.9, 0.82, 0.34, 0.016, BLANCO);
  mono('izq', 6.9, 0.76, 0.28, 0.022, ROJO);

  // ---------- left shopfronts ----------
  const ZG = 1.18;
  const vid = (a0, a1, v, nx) => ventana('frente', a0, a1, 0.3, 2.8, ZG, { vidrio: v, marco: 0x2b2b2e, grosor: 0.07, nx });
  vid(0.95, 3.3, 0x37393a, 1);
  vid(4.0, 6.6, 0x46607a, 2);
  vid(7.15, 9.85, 0x7a7d7c, 1);
  caja(3.35, 3.95, 0, 2.9, 0.95, 1.22, 'liso', 0x232428);
  caja(6.62, 7.12, 0, 2.9, 0.95, 1.22, 'liso', 0x232428);
  // Buchanan's display: gold ring, red disc, dark centre
  const disco = (cx, cy, r, z, c) => {
    for (let i = 0; i < 8; i++) {
      const a = i * Math.PI / 8, b = (i + 1) * Math.PI / 8;
      const xa = r * Math.cos(a), xb = r * Math.cos(b), ya = r * Math.sin(a), yb = r * Math.sin(b);
      cuad([cx + xa, cy - ya, z], [cx + xa, cy + ya, z], [cx + xb, cy + yb, z], [cx + xb, cy - yb, z], 'liso', c);
    }
  };
  disco(2.15, 1.35, 0.98, 1.09, 0xb08c46);
  disco(2.15, 1.35, 0.9, 1.08, 0x7d1c20);
  disco(2.15, 1.35, 0.5, 1.07, 0xc0a060);
  disco(2.15, 1.35, 0.43, 1.06, 0x51605a);
  aviso('frente', 1.35, 2.95, 2.4, 2.7, 1.09, "BUCHANAN'S", { fondo: 0x25211d, tinta: 0xe5d6b0 });
  for (const x of [4.3, 4.95, 5.75]) {
    pano('frente', x, x + 0.5, 1.0, 2.1, 1.09, 'liso', 0xe3e4e0);
    pano('frente', x + 0.18, x + 0.32, 1.15, 1.85, 1.08, 'liso', 0x7b5a35);
  }
  aviso('frente', 7.35, 9.65, 2.15, 2.7, 1.09, 'Don Julio', { fondo: 0xd9d3c3, tinta: 0x3a3a3a });
  pano('frente', 7.35, 8.05, 0.45, 2.15, 1.09, 'liso', 0xd9d3c3);
  pano('frente', 9.2, 9.65, 0.45, 2.15, 1.09, 'liso', 0xd9d3c3);
  pano('frente', 7.35, 9.65, 0.35, 0.5, 1.085, 'liso', 0x2a4f9a);

  // left side shopfronts
  const lat = (a0, a1, y0, v, nx) => ventana('izq', a0, a1, y0, 2.8, 0.74, { vidrio: v, marco: 0x3a3a3d, grosor: 0.07, nx });
  lat(1.4, 2.9, 0.05, 0x3a4044, 2);
  lat(3.1, 5.3, 0.3, 0x2f3b42, 2);
  lat(5.5, 8.1, 0.3, 0x4a3438, 3);
  lat(8.3, 10.8, 0.3, 0x35505a, 2);
  aviso('izq', 3.3, 5.1, 1.9, 2.55, 0.64, 'ZYN', { fondo: 0x15303c, tinta: 0xdfeef2 });
  pano('izq', 5.9, 6.6, 0.8, 2.3, 0.64, 'liso', 0xa82a30);
  pano('izq', 7.0, 7.7, 0.8, 2.3, 0.64, 'liso', 0xc9b9a6);

  // ---------- residential entrance ----------
  caja(10.45, 10.75, 0, 2.9, 1.2, 1.62, 'concreto', 0x8a7a65);
  ventana('frente', 10.8, 13.0, 0.05, 2.15, 1.58, { vidrio: 0x2b211d, marco: 0x9a8a72, grosor: 0.06, nx: 3 });
  ventana('frente', 10.8, 13.0, 2.2, 2.85, 1.58, { vidrio: 0x3a3029, marco: 0x9a8a72, grosor: 0.05, nx: 3 });

  // ---------- Cruz Verde shop ----------
  const VERDE = 0x0f4f38, ZV = 0.12;
  caja(13.4, 18.72, 2.9, 3.75, ZV, ZC + 0.02, 'liso', VERDE);
  sof(13.4, 18.72, ZV, ZC, 2.9, 0x0a3325);
  aviso('frente', 13.55, 16.75, 2.95, 3.7, ZV - 0.012, 'Cruz Verde', { fondo: VERDE, tinta: 0xffffff });
  const fr = (x0, x1, s, c, d) => cuad([x0, 2.9, ZV - d], [x1, 2.9, ZV - d], [x1 + s, 3.75, ZV - d], [x0 + s, 3.75, ZV - d], 'liso', c);
  fr(16.85, 17.1, 0.6, 0xe0a62e, 0.014);
  fr(17.1, 17.25, 0.6, BLANCO, 0.014);
  pano('frente', 17.75, 18.55, 3.2, 3.45, ZV - 0.02, 'liso', BLANCO);
  pano('frente', 18.02, 18.28, 2.95, 3.7, ZV - 0.02, 'liso', BLANCO);
  pano('frente', 18.07, 18.23, 3.0, 3.2, ZV - 0.026, 'liso', 0x2f9a5b);
  pano('frente', 18.55, 18.72, 2.9, 3.75, ZV - 0.016, 'liso', BLANCO);
  pano('frente', 13.5, 18.4, 2.55, 2.9, 0.95, 'metal', 0xb9bbb8);
  ventana('frente', 13.55, 14.75, 0.08, 2.55, 0.97, { vidrio: 0x7a8890, marco: 0xc4c6c4, grosor: 0.06 });
  ventana('frente', 14.75, 16.2, 0.08, 2.55, 0.97, { vidrio: 0x5a5048, marco: 0xc4c6c4, grosor: 0.05, nx: 2 });
  ventana('frente', 16.2, 17.45, 0.08, 2.55, 0.97, { vidrio: 0x66584c, marco: 0xc4c6c4, grosor: 0.05 });
  ventana('frente', 17.45, 18.35, 0.08, 2.55, 0.97, { vidrio: 0x4c3436, marco: 0xc4c6c4, grosor: 0.06 });
  aviso('frente', 13.65, 14.55, 0.55, 1.95, 0.88, 'PERSONAL 30', { fondo: 0x2f7fc4, tinta: 0xffffff });
  pano('frente', 17.62, 18.18, 0.4, 2.1, 0.88, 'liso', 0x8e1f26);
  // shelves of products glimpsed as coloured strips on the glass
  for (let i = 0; i < 5; i++) pano('frente', 15.55, 16.1, 0.5 + i * 0.35, 0.62 + i * 0.35, 0.9, 'liso', i % 2 ? 0xc98a3a : 0xa8483a);
  caja(18.38, 18.7, 0, 2.9, 0.85, 1.05, 'liso', NEGRO);

  // ---------- ofero shop ----------
  const LIMA = 0x86c440;
  caja(18.75, 22.2, 2.7, 3.7, ZD - 0.2, ZD + 0.02, 'liso', LIMA);
  sof(18.75, 22.2, ZD - 0.2, ZD, 2.7, 0x3f5c20);
  aviso('frente', 20.0, 22.05, 2.8, 3.6, ZD - 0.212, 'ofero', { fondo: LIMA, tinta: 0x20301a });
  disco(19.6, 3.2, 0.36, ZD - 0.214, 0x20301a);
  disco(19.6, 3.2, 0.28, ZD - 0.22, LIMA);
  pano('frente', 19.5, 19.58, 2.98, 3.4, ZD - 0.226, 'liso', 0x20301a);
  pano('frente', 19.5, 19.78, 3.32, 3.4, ZD - 0.226, 'liso', 0x20301a);
  pano('frente', 19.5, 19.72, 3.16, 3.23, ZD - 0.226, 'liso', 0x20301a);
  aviso('frente', 18.8, 19.25, 0.4, 2.2, 2.55, 'OFERTA', { fondo: LIMA, tinta: 0x1c1c1c });
  ventana('frente', 19.35, 20.7, 0.08, 2.6, 2.58, { vidrio: 0x2c3a34, marco: 0x2a2c2d, grosor: 0.06, nx: 1 });
  ventana('frente', 20.7, 22.05, 0.08, 2.6, 2.58, { vidrio: 0x2f3638, marco: 0x2a2c2d, grosor: 0.06, nx: 2 });
  aviso('frente', 20.8, 21.95, 1.7, 2.1, 2.49, 'ofero', { fondo: 0x20262a, tinta: LIMA });
  caja(21.95, 22.2, 0, 2.75, ZD, 2.62, 'liso', 0x3b3a37);

  // ---------- back ----------
  for (const y of [1.0, 4.4, 7.3, 10.15]) {
    for (const x of [1.8, 4.6, 7.4]) ventana('fondo', x, x + 1.8, y, y + 1.4, 14.7, { vidrio: VID, marco: ALU, nx: 2 });
    for (const x of [13.0, 15.9, 19.4]) ventana('fondo', x, x + 2.0, y, y + 1.35, 14.7, { vidrio: VID, marco: ALU, nx: 2 });
    ventana('fondo', 10.3, 11.7, y, y + 1.3, 11.1, { vidrio: VID, marco: ALU, nx: 2 });
  }

  // ---------- roof ----------
  const GR = 0x77756f, COP = 0x9b9382;
  techo(0.55, 9.9, 0.25, 11.0, T + 0.01, 'concreto', GR);
  techo(9.9, 13.1, 1.3, 11.0, T + 0.01, 'concreto', GR);
  techo(1.3, 9.7, 11.0, 14.5, T + 0.01, 'concreto', GR);
  techo(13.35, 18.5, 0.6, 14.5, T + 0.01, 'concreto', GR);
  techo(18.9, 22.0, 1.95, 14.5, 11.61, 'concreto', GR);
  caja(X0 - 0.04, 9.9, T, T + 0.1, -0.05, 0.2, 'concreto', COP);
  caja(X0 - 0.04, 0.6, T, T + 0.1, 0.2, 11.1, 'concreto', COP);
  caja(13.35, 18.74, T, T + 0.1, ZC - 0.05, 0.6, 'concreto', COP);
  caja(18.5, 18.74, T, T + 0.1, 0.6, 14.7, 'concreto', COP);
  caja(18.7, 22.2, 11.6, 11.7, ZD - 0.05, 1.95, 'concreto', COP);
  const RB = { alto: 0.5, color: 0x3a3a38, cada: 1.1 };
  baranda('frente', 0.5, 9.9, T + 0.1, 0.1, RB);
  baranda('izq', 0.1, 11.0, T + 0.1, 0.48, RB);
  baranda('frente', 13.4, 18.6, T + 0.1, 0.48, RB);
  baranda('der', 0.48, 14.5, T + 0.1, 18.6, RB);
  baranda('frente', 18.8, 22.1, 11.7, 1.85, { alto: 0.45, color: 0x55534d, cada: 0.35 });
  // black tank housing above the stairs
  caja(10.3, 12.9, T, 13.25, 2.2, 5.0, 'liso', 0x1d1f22);
  for (let i = 1; i < 6; i++) pano('frente', 10.3 + i * 0.43, 10.33 + i * 0.43, 12.0, 13.2, 2.19, 'liso', 0x34373b);
  caja(12.9, 14.2, T, 12.7, 2.6, 4.6, 'concreto', 0x6e6a62);
  // roof plants near the corner
  for (let i = 0; i < 4; i++) caja(1.9 + i * 0.35, 2.1 + i * 0.35, T, T + 0.35 + (i % 2) * 0.2, 0.35, 0.55, 'liso', i % 2 ? 0x4d6a35 : 0x5f7a40);
}
