export const medidas = { ancho: 12.1, fondo: 27.7, alto: 16.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xc48b6b, LAD2 = 0xb0704f, LADS = 0xa96c50, BANDA = 0xcf9c7c;
  const VINO = 0xa04848, MARCO = 0x2c2826, VID = 0xaab6ba, VIDO = 0x5d6a72;
  const GRIS = 0x74767a, CLARO = 0xd6d2c8, MAD = 0x7a4a30, MADO = 0x2c1d17, VERDE = 0x5d7a35;
  const X0 = 0.1, X1 = 12.0, F = 0.1, FM = 0.03;
  const S = 3.3, H = 2.55, R = 14.0, P = 14.8;

  // box with a visible underside
  const vol = (x0, x1, y0, y1, z0, z1, m, c) => {
    caja(x0, x1, y0, y1, z0, z1, m, c);
    cuad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], m, c);
  };

  // ---------- MASSING ----------
  // ground floor
  caja(X0, X1, 0, S, 2.6, 10.2, 'ladrillo', LAD2);
  caja(3.7, X1, 0, S, 1.3, 2.6, 'ladrillo', LAD2);
  caja(X0, 0.5, 0, S, F, 2.6, 'ladrillo', LAD2);
  caja(11.72, X1, 0, S, F, 1.3, 'ladrillo', LAD2);
  caja(3.7, 11.72, 0, 0.95, F, 1.3, 'concreto', CLARO);
  // upper floors, overhanging the ground floor
  caja(X0, X1, S, R, F, 10.2, 'ladrillo', LAD);
  cuad([X0, S - 0.01, F], [X1, S - 0.01, F], [X1, S - 0.01, 2.6], [X0, S - 0.01, 2.6], 'liso', CLARO);
  // centre link between the two light wells, and rear block
  caja(3.1, 9.0, 0, R, 10.2, 14.3, 'ladrillo', LADS);
  caja(X0, 11.95, 0, R, 14.3, 27.5, 'ladrillo', LADS);
  // slightly projecting middle bay
  vol(4.25, 7.0, S, P, FM, F, 'ladrillo', LAD);

  // ---------- ROOF ----------
  techo(X0 + 0.2, X1 - 0.2, 0.3, 10.0, R + 0.02, 'concreto', 0x8d8882);
  techo(3.3, 8.8, 10.0, 14.5, R + 0.03, 'concreto', 0x8d8882);
  techo(X0 + 0.2, 11.75, 14.5, 27.3, R + 0.02, 'concreto', 0x8d8882);
  const muro = (x0, x1, z0, z1, c) => {
    caja(x0, x1, R, P, z0, z1, 'ladrillo', c);
    caja(x0, x1, P, P + 0.08, z0, z1, 'ladrillo', 0x96583f);
  };
  muro(X0, X1, F, 0.3, LAD);
  muro(X0, X0 + 0.2, 0.3, 10.2, LADS);
  muro(X1 - 0.2, X1, 0.3, 10.2, LADS);
  muro(X0 + 0.2, 3.3, 10.0, 10.2, LADS);
  muro(8.8, X1 - 0.2, 10.0, 10.2, LADS);
  muro(3.1, 3.3, 10.2, 14.3, LADS);
  muro(8.8, 9.0, 10.2, 14.3, LADS);
  muro(X0, 3.3, 14.3, 14.5, LADS);
  muro(8.8, 11.95, 14.3, 14.5, LADS);
  muro(X0, X0 + 0.2, 14.5, 27.5, LADS);
  muro(11.75, 11.95, 14.5, 27.5, LADS);
  muro(X0 + 0.2, 11.75, 27.3, 27.5, LADS);
  vol(4.25, 7.0, P, P + 0.08, FM, F, 'ladrillo', 0x96583f);
  // stair / lift head, hidden from the street
  caja(4.7, 7.4, R, 15.7, 10.8, 13.6, 'ladrillo', LADS);
  techo(4.7, 7.4, 10.8, 13.6, 15.72, 'concreto', 0x8d8882);
  pano('frente', 5.6, 6.5, R + 0.03, 15.4, 10.78, 'metal', 0x4a4643);

  // ---------- BRICK PILASTERS ----------
  const pilastra = (a, b) => {
    vol(a, b, 4.75, 15.8, -0.5, F, 'ladrillo', LAD);
    caja(a, b, R, 15.8, F, 0.7, 'ladrillo', LAD);
    vol(a - 0.05, b + 0.05, 15.8, 15.96, -0.55, 0.75, 'ladrillo', LAD2);
    techo(a + 0.2, b - 0.2, -0.3, 0.5, 15.98, 'liso', 0x3a322e);
    // stepped corbel of alternating courses
    for (let i = 0; i < 7; i++) {
      const y = 3.7 + i * 0.15, d = 0.08 + i * 0.065;
      vol(a, b, y + 0.07, y + 0.15, F - d, F, 'ladrillo', LAD);
      vol(a + 0.03, b - 0.03, y, y + 0.07, F - Math.max(0.03, d - 0.07), F, 'ladrillo', 0x84503a);
    }
  };
  pilastra(3.05, 4.25);
  pilastra(8.78, 9.98);

  // ---------- FRONT WINDOWS ----------
  const vent = (a, b, y0, y1, p, v) => {
    ventana('frente', a, b, y0, y1, p, { vidrio: v, marco: MARCO, grosor: 0.07, saliente: 0.06 });
    const w = b - a, yt = y0 + (y1 - y0) * 0.32, g = 0.025;
    caja(a + 0.05, b - 0.05, yt - 0.03, yt + 0.03, p - 0.055, p, 'metal', MARCO);
    for (const f of [0.14, 0.86]) {
      const x = a + w * f;
      caja(x - g, x + g, yt, y1 - 0.05, p - 0.05, p, 'metal', MARCO);
    }
    const c = a + w * 0.5;
    caja(c - g, c + g, y0 + 0.05, yt, p - 0.05, p, 'metal', MARCO);
    // brick sill and lintel
    vol(a - 0.05, b + 0.05, y0 - 0.12, y0, p - 0.05, p, 'ladrillo', LAD2);
    pano('frente', a - 0.05, b + 0.05, y1, y1 + 0.2, p - 0.012, 'ladrillo', BANDA);
  };
  for (let k = 0; k < 4; k++) {
    const y = S + k * H;
    vent(0.45, 2.5, y + 1.1, y + 2.35, F, k === 0 ? 0x7d878b : VID);
    vent(4.38, 6.88, y + 0.9, y + 2.4, FM, (k === 0 || k === 2) ? VIDO : VID);
    vent(10.18, 11.78, y + 0.95, y + 2.45, F, VID);
    if (k < 3) {
      ventana('frente', 7.15, 8.5, y + 1.5, y + 2.4, F, { vidrio: VIDO, marco: MARCO, nx: 2 });
      vol(7.1, 8.55, y + 1.38, y + 1.5, F - 0.05, F, 'ladrillo', LAD2);
    }
    if (k === 1 || k === 2) caja(7.5, 7.75, y + 0.5, y + 0.72, F - 0.03, F, 'liso', 0xcfc8bd);
  }

  // burgundy panels and pediment
  pano('frente', 0.45, 2.55, 13.62, 14.02, F - 0.015, 'liso', VINO);
  pano('frente', 10.18, 11.85, 13.72, 14.12, F - 0.015, 'liso', VINO);
  pano('frente', 7.1, 8.55, 12.35, 13.4, F - 0.015, 'liso', VINO);
  cuad([4.3, 13.68, FM - 0.015], [6.98, 13.68, FM - 0.015], [5.68, 14.5, FM - 0.015], [5.6, 14.5, FM - 0.015], 'liso', VINO);
  cuad([6.98, 13.68, F - 0.015], [8.6, 13.68, F - 0.015], [8.6, 13.72, F - 0.015], [6.98, 14.05, F - 0.015], 'liso', VINO);

  // soldier course along the bottom of the overhang
  pano('frente', X0, 4.25, S, S + 0.24, F - 0.012, 'ladrillo', BANDA);
  pano('frente', 4.25, 7.0, S, S + 0.24, FM - 0.012, 'ladrillo', BANDA);
  pano('frente', 7.0, X1, S, S + 0.24, F - 0.012, 'ladrillo', BANDA);

  // building name
  aviso('frente', 4.75, 6.98, 3.74, 4.0, FM - 0.02, 'Edificio Ximena', { fondo: LAD, tinta: 0x2a2220 });
  aviso('frente', 4.95, 6.8, 3.56, 3.73, FM - 0.02, 'CRA. 51 Nº 106-57', { fondo: LAD, tinta: 0x2a2220 });

  // ---------- GROUND FLOOR ----------
  // timber garage doors with diagonal slats
  const porton = (a, b, y0, y1, p) => {
    caja(a, b, y0, y1, p - 0.04, p, 'liso', MADO);
    const q = p - 0.055, paso = 0.24, an = 0.17, h = y1 - y0;
    const borde = (c) => {
      const t0 = Math.max(0, a - c), t1 = Math.min(h, b - c);
      return t1 - t0 > 0.02 ? [[c + t0, y1 - t0, q], [c + t1, y1 - t1, q]] : null;
    };
    for (let c = a - h; c < b; c += paso) {
      const m = borde(c), n = borde(c + an);
      if (m && n) cuad(m[0], n[0], n[1], m[1], 'liso', MAD);
    }
    caja(a, b, y1 - 0.08, y1, p - 0.08, p, 'metal', MADO);
    caja(a, a + 0.07, y0, y1, p - 0.08, p, 'metal', MADO);
    caja(b - 0.07, b, y0, y1, p - 0.08, p, 'metal', MADO);
  };
  porton(0.52, 3.68, 0, 1.95, 2.6);
  porton(8.95, 11.7, 0.95, 3.2, 1.3);

  // louvred window above the sunken garage
  ventana('frente', 0.85, 3.1, 2.4, 3.15, 2.6, { vidrio: 0x9a978c, marco: MARCO, nx: 4, ny: 5 });

  // lobby: window, main door, side door
  ventana('frente', 3.8, 4.85, 1.95, 3.15, 1.3, { vidrio: VID, marco: MARCO, nx: 2 });
  ventana('frente', 5.15, 7.3, 0.95, 3.15, 1.3, { vidrio: 0x4b4a45, marco: 0x3a2a22, grosor: 0.09, nx: 4, ny: 3 });
  caja(6.1, 6.14, 1.7, 2.3, 1.18, 1.3, 'metal', 0xb8b0a0);
  caja(6.3, 6.34, 1.7, 2.3, 1.18, 1.3, 'metal', 0xb8b0a0);
  ventana('frente', 7.7, 8.5, 0.95, 3.15, 1.3, { vidrio: 0x4b4a45, marco: 0x3a2a22, ny: 2 });
  pano('frente', 8.02, 8.42, 2.6, 2.95, 1.22, 'liso', 0xe4e0d4);
  caja(4.92, 5.04, 2.2, 2.42, 1.25, 1.3, 'metal', 0x3a3a3a);

  // entrance steps
  for (let i = 0; i < 6; i++) {
    const z = -1.48 + i * 0.263;
    caja(5.1, 7.5, 0, 0.158 * (i + 1), z, F, 'concreto', CLARO);
  }
  // sloped handrails
  for (const x of [5.16, 7.44]) {
    for (const [z, y] of [[-1.42, 0], [-0.65, 0.4], [0.1, 0.8]]) {
      caja(x - 0.02, x + 0.02, y, y + 1.02, z - 0.02, z + 0.02, 'metal', 0xb4b8ba);
    }
    const r = 0.03;
    for (const d of [0, -0.4]) {
      const a = 1.02 + d, b = 1.82 + d;
      cuad([x - r, a, -1.45], [x + r, a, -1.45], [x + r, b, 0.12], [x - r, b, 0.12], 'metal', 0xb4b8ba);
      cuad([x, a - r, -1.45], [x, a + r, -1.45], [x, b + r, 0.12], [x, b - r, 0.12], 'metal', 0xb4b8ba);
    }
  }

  // stepped grey planters
  const matera = (a, b, h, z0, z1, flor) => {
    caja(a, b, 0, h, z0, z1, 'liso', GRIS);
    caja(a + 0.08, b - 0.08, h, h + 0.13, z0 + 0.08, z1 - 0.06, 'liso', flor);
  };
  matera(3.85, 5.08, 0.7, -1.48, -0.85, 0xb5b03c);
  matera(3.85, 5.08, 1.05, -0.85, -0.25, VERDE);
  matera(3.85, 5.08, 1.5, -0.25, 0.4, VERDE);
  matera(7.52, 8.85, 0.7, -1.48, -0.7, 0xa9a83a);
  matera(7.52, 8.85, 1.2, -0.7, 0.3, VERDE);

  // low walls flanking the garage ramp
  caja(3.65, 3.85, 0, 1.3, -1.48, 1.3, 'ladrillo', LAD2);
  caja(X0, 0.32, 0, 1.0, -1.48, F, 'ladrillo', LAD);
  caja(X0, 0.32, 1.0, 1.75, -1.48, F, 'liso', GRIS);
  // right ramp and its brick side wall
  inclinado(8.85, 11.78, 0, -1.48, 0.95, F, 'concreto', 0xaaa59b);
  caja(11.78, X1, 0, 1.75, -1.48, F, 'ladrillo', LAD2);
  caja(11.78, X1, 1.75, 1.83, -1.48, F, 'ladrillo', 0x96583f);

  // ---------- LIGHT WELLS AND REAR ----------
  const op = { vidrio: 0x8f9ca2, marco: MARCO, nx: 2 };
  for (let k = 0; k < 5; k++) {
    const y = k === 0 ? 0.3 : S + (k - 1) * H;
    ventana('izq', 11.2, 13.2, y + 1.05, y + 2.3, 3.1, op);
    ventana('der', 11.2, 13.2, y + 1.05, y + 2.3, 9.0, op);
    ventana('fondo', 0.8, 2.3, y + 1.05, y + 2.3, 10.2, op);
    ventana('fondo', 9.8, 11.3, y + 1.05, y + 2.3, 10.2, op);
    ventana('frente', 0.8, 2.3, y + 1.05, y + 2.3, 14.3, op);
    ventana('frente', 9.8, 11.3, y + 1.05, y + 2.3, 14.3, op);
    rejilla(0.5, 11.55, y + 0.9, y + 2.4, 4, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 27.5, { vidrio: 0x9aa7ac, marco: MARCO, nx: 3 });
      caja(a0 - 0.05, a1 + 0.05, y0 - 0.1, y0, 27.5, 27.55, 'ladrillo', LAD2);
    }, { margenX: 0.4, margenY: 0.05 });
    if (k > 0) pano('fondo', X0, 11.95, y, y + 0.2, 27.512, 'ladrillo', BANDA);
  }
}
