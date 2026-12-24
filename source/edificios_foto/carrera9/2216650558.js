export const medidas = { ancho: 7.6, fondo: 17.0, alto: 8.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb98a62, LAD2 = 0x8e6046, CON = 0xa79c8b, OSC = 0x2c2a29;
  const REJA = 0xd8d5cc, CELO = 0xc2a988, VID = 0x46525a, PUERTA = 0x94866b;
  const XR = 7.48;   // upper right wall
  const XG = 6.95;   // ground floor right wall (set back under the overhang)
  const ZG = 0.6;    // ground floor front wall (set back)
  const F = 17.0, YS = 2.5, YT = 5.4, YP = 7.0;

  // point on a face, "o" metres in front of plane p
  const pt = (c, a, y, p, o) => c === 'frente' ? [a, y, p - o] : [p + o, y, a];
  const tira = (c, a0, y0, a1, y1, p, o, w, mat, col) => {
    const da = a1 - a0, dy = y1 - y0, l = Math.sqrt(da * da + dy * dy);
    const na = -dy / l * w / 2, ny = da / l * w / 2;
    cuad(pt(c, a0 + na, y0 + ny, p, o), pt(c, a1 + na, y1 + ny, p, o),
         pt(c, a1 - na, y1 - ny, p, o), pt(c, a0 - na, y0 - ny, p, o), mat, col);
  };
  const bloque = (c, a0, a1, y0, y1, p, o, mat, col) => {
    if (c === 'frente') caja(a0, a1, y0, y1, p - o, p + 0.02, mat, col);
    else caja(p - 0.02, p + o, y0, y1, a0, a1, mat, col);
  };

  // ---------- MASSING ----------
  // ground floor, with a recessed shop entrance
  caja(0, XG, 0, YS, 1.7, F, 'ladrillo', LAD);
  caja(0, 2.4, 0, YS, ZG, 1.7, 'ladrillo', LAD);
  caja(4.25, XG, 0, YS, ZG, 1.7, 'ladrillo', LAD);
  caja(2.4, 4.25, 2.3, YS, ZG, 1.7, 'concreto', CON);
  // overhanging upper floor
  caja(0, XR, YS, YT, 0, F, 'ladrillo', LAD);
  // terrace parapets
  caja(0, XR, YT, YP, 0, 0.16, 'ladrillo', LAD);
  caja(XR - 0.16, XR, YT, YP, 0.16, F, 'ladrillo', LAD);
  caja(0, 0.16, YT, YP, 0.16, F, 'ladrillo', LAD);
  caja(0.16, XR - 0.16, YT, YP, F - 0.16, F, 'ladrillo', LAD);
  techo(0.16, XR - 0.16, 0.16, F - 0.16, YT + 0.02, 'concreto', 0x8f8a82);
  // brick cap
  caja(0, XR + 0.05, YP, YP + 0.12, -0.05, 0.2, 'ladrillo', LAD2);
  caja(XR - 0.2, XR + 0.05, YP, YP + 0.12, 0.2, F, 'ladrillo', LAD2);
  caja(0, 0.2, YP, YP + 0.12, 0.2, F, 'ladrillo', LAD2);
  caja(0.2, XR - 0.2, YP, YP + 0.12, F - 0.2, F, 'ladrillo', LAD2);
  // slab edge at the overhang and line at terrace level
  bloque('frente', 0, XR + 0.03, YS - 0.02, YS + 0.2, 0, 0.03, 'concreto', CON);
  bloque('der', 0, F, YS - 0.02, YS + 0.2, XR, 0.03, 'concreto', CON);
  bloque('frente', 0, XR + 0.04, YT - 0.03, YT + 0.07, 0, 0.04, 'ladrillo', LAD2);
  bloque('der', 0, F, YT - 0.03, YT + 0.07, XR, 0.04, 'ladrillo', LAD2);

  // ---------- PARAPET LATTICE (two rows) ----------
  const celosia = (c, a0, a1, p) => {
    const filas = [[5.65, 5.98], [6.3, 6.63]];
    for (const [y0, y1] of filas) {
      pano(c, a0, a1, y0, y1, c === 'frente' ? p - 0.012 : p + 0.012, 'liso', OSC);
      const n = Math.max(1, Math.round((a1 - a0) / 0.33)), d = (a1 - a0) / n;
      for (let i = 0; i < n; i++) {
        const u = a0 + i * d;
        tira(c, u, y0, u + d, y1, p, 0.025, 0.065, 'liso', CELO);
        tira(c, u, y1, u + d, y0, p, 0.025, 0.065, 'liso', CELO);
      }
      bloque(c, a0 - 0.04, a1 + 0.04, y0 - 0.06, y0, p, 0.04, 'ladrillo', LAD2);
      bloque(c, a0 - 0.04, a1 + 0.04, y1, y1 + 0.06, p, 0.04, 'ladrillo', LAD2);
    }
  };
  celosia('frente', 0.5, 3.4, 0);
  celosia('frente', 4.0, 7.1, 0);
  for (const [a, b] of [[0.4, 2.7], [3.0, 5.0], [5.4, 8.1], [8.5, 10.8], [11.2, 13.4], [13.8, 16.6]])
    celosia('der', a, b, XR);

  // ---------- UPPER WINDOWS with diamond grilles ----------
  const rombos = (c, a0, a1, y0, y1, p, nx, reja) => {
    ventana(c, a0, a1, y0, y1, p, { vidrio: VID, marco: 0xb9b5aa, grosor: 0.05, saliente: 0.05, nx: nx, ny: 1 });
    bloque(c, a0 - 0.06, a1 + 0.06, y0 - 0.08, y0, p, 0.07, 'ladrillo', LAD2);
    if (!reja) return;
    const n = Math.max(2, Math.round((a1 - a0) / 0.36)), m = 3;
    const d = (a1 - a0) / n, h = (y1 - y0) / m;
    for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) {
      const u = a0 + i * d, v = y0 + j * h;
      tira(c, u, v, u + d, v + h, p, 0.075, 0.028, 'metal', REJA);
      tira(c, u, v + h, u + d, v, p, 0.075, 0.028, 'metal', REJA);
    }
  };
  rombos('frente', 0.7, 2.1, 3.95, 5.15, 0, 3, true);
  rombos('frente', 3.0, 4.0, 3.95, 5.15, 0, 2, true);
  rombos('frente', 5.5, 6.9, 3.95, 5.15, 0, 3, true);
  rombos('der', 0.45, 2.85, 3.95, 5.15, XR, 4, true);
  rombos('der', 3.55, 6.05, 3.95, 5.15, XR, 4, true);
  rombos('der', 8.8, 10.65, 3.95, 5.15, XR, 3, true);
  rombos('der', 11.75, 12.75, 3.95, 5.15, XR, 2, false);
  rombos('der', 13.5, 16.3, 3.95, 5.15, XR, 4, true);
  // sale notices hung on the grilles
  aviso('frente', 5.55, 6.35, 4.4, 4.95, -0.09, 'SE VENDE', { fondo: 0xeeeeea, tinta: 0x333a55 });
  aviso('der', 3.7, 4.8, 4.7, 5.05, XR + 0.09, 'SE VENDE', { fondo: 0xeeeeea, tinta: 0xb02a2a });
  aviso('der', 14.5, 15.5, 4.3, 4.7, XR + 0.09, 'SE VENDE', { fondo: 0xeeeeea, tinta: 0xb02a2a });

  // ---------- SHOP SIGNS ----------
  const AZUL = 0x1f5fb8, BL = 0xffffff;
  // front
  caja(2.85, 5.9, 2.62, 3.85, -0.16, 0.02, 'metal', 0xb9cfe2);
  pano('frente', 2.9, 5.85, 2.67, 3.8, -0.17, 'liso', AZUL);
  aviso('frente', 3.75, 5.3, 3.5, 3.76, -0.18, 'TecniServi', { fondo: 0xcfe2f2, tinta: 0x1b3f86 });
  aviso('frente', 3.75, 5.3, 3.08, 3.5, -0.18, 'DURAN', { fondo: 0xcfe2f2, tinta: 0x173a80 });
  aviso('frente', 3.0, 5.0, 2.7, 2.95, -0.18, '314 446 1344', { fondo: AZUL, tinta: BL });
  pano('frente', 5.05, 5.8, 2.71, 2.92, -0.18, 'liso', 0xe9edf2);
  pano('frente', 3.0, 3.42, 3.02, 3.7, -0.18, 'liso', 0xe8edf1);
  pano('frente', 3.2, 3.22, 3.02, 3.7, -0.185, 'liso', 0x7c8791);
  pano('frente', 5.42, 5.78, 3.05, 3.68, -0.18, 'liso', 0xdde4ea);
  pano('frente', 5.5, 5.7, 3.15, 3.42, -0.185, 'liso', 0x4c5b6a);
  // right side
  caja(XR - 0.02, XR + 0.075, 2.74, 3.8, 0.6, 3.8, 'metal', 0xb9cfe2);
  pano('der', 0.65, 3.75, 2.79, 3.75, XR + 0.08, 'liso', AZUL);
  aviso('der', 1.55, 3.1, 3.2, 3.68, XR + 0.09, 'DURAN', { fondo: 0xcfe2f2, tinta: 0x173a80 });
  aviso('der', 1.35, 3.3, 2.83, 3.08, XR + 0.09, '314 446 1344', { fondo: AZUL, tinta: BL });
  pano('der', 0.78, 1.15, 2.95, 3.65, XR + 0.09, 'liso', 0xe8edf1);
  pano('der', 3.32, 3.65, 2.95, 3.6, XR + 0.09, 'liso', 0xdde4ea);

  // ---------- GROUND FLOOR ----------
  const barras = (c, a0, a1, y0, y1, p, nx) => {
    ventana(c, a0, a1, y0, y1, p, { vidrio: 0x353c40, marco: 0x8d8675, grosor: 0.06, saliente: 0.05, nx: nx, ny: 1 });
    const n = Math.round((a1 - a0) / 0.14), d = (a1 - a0) / n;
    for (let i = 1; i < n; i++)
      tira(c, a0 + i * d, y0, a0 + i * d, y1, p, 0.07, 0.025, 'metal', 0xa39b86);
    tira(c, a0, (y0 + y1) / 2, a1, (y0 + y1) / 2, p, 0.072, 0.03, 'metal', 0xa39b86);
  };
  const porton = (a0, a1, hojas) => {
    bloque('der', a0 - 0.06, a1 + 0.06, 0, 2.32, XG, 0.03, 'metal', 0x6f6552);
    const w = (a1 - a0) / hojas;
    for (let i = 0; i < hojas; i++) {
      const u = a0 + i * w;
      bloque('der', u + 0.02, u + w - 0.02, 0.04, 1.75, XG, 0.06, 'metal', PUERTA);
      bloque('der', u + 0.02, u + w - 0.02, 1.8, 2.26, XG, 0.06, 'metal', PUERTA);
      const n = Math.max(2, Math.round(w / 0.17));
      for (let k = 1; k < n; k++) {
        const q = u + k * w / n;
        tira('der', q, 0.08, q, 1.72, XG, 0.068, 0.02, 'metal', 0x6d624c);
        tira('der', q, 1.83, q, 2.23, XG, 0.068, 0.035, 'metal', 0x4a4438);
      }
    }
  };
  // front: barred window, open shop entrance, small side panel
  barras('frente', 1.5, 2.3, 0.75, 2.25, ZG, 2);
  pano('frente', 2.4, 4.25, 0, 2.3, 1.68, 'liso', 0x292725);
  ventana('frente', 2.5, 3.25, 0.05, 2.2, 1.67, { vidrio: 0x272d31, marco: 0x6f6a60, nx: 1, ny: 2 });
  aviso('frente', 3.35, 4.15, 1.35, 2.1, 1.65, 'DURAN', { fondo: AZUL, tinta: BL });
  caja(2.34, 2.42, 0, 2.3, ZG - 0.03, ZG + 0.1, 'metal', 0x8d8675);
  caja(4.23, 4.31, 0, 2.3, ZG - 0.03, ZG + 0.1, 'metal', 0x8d8675);
  bloque('frente', 5.8, 6.12, 0.9, 2.2, ZG, 0.04, 'metal', 0x77736a);
  pano('frente', 5.85, 6.07, 1.6, 2.12, ZG - 0.05, 'vidrio', 0x394045);

  // right side
  barras('der', 0.95, 2.05, 0.9, 2.25, XG, 2);
  porton(2.5, 3.45, 1);
  porton(3.75, 6.3, 3);
  barras('der', 7.1, 7.9, 0.9, 2.2, XG, 1);
  barras('der', 9.2, 10.4, 0.9, 2.2, XG, 2);
  barras('der', 11.4, 13.1, 0.9, 2.2, XG, 3);
  barras('der', 13.9, 15.8, 0.9, 2.2, XG, 3);
  // low brick planter in front of the rear windows
  caja(XG - 0.02, XR - 0.02, 0, 0.6, 10.7, 16.6, 'ladrillo', LAD);
  caja(XG - 0.02, XR + 0.02, 0.6, 0.68, 10.66, 16.64, 'ladrillo', LAD2);
  techo(XG + 0.08, XR - 0.12, 10.8, 16.5, 0.69, 'liso', 0x4d5232);

  // ---------- ROOF TERRACE: rear brick room, tin roof, water tanks ----------
  const sx0 = 0.16, sx1 = 4.3, sz0 = 9.6, sz1 = F - 0.16;
  caja(sx0, sx1, YT, 7.5, sz0, sz1, 'ladrillo', 0x9c6a4c);
  caja(sx0, sx1 + 0.18, 7.5, 7.6, sz0 - 0.18, sz1, 'metal', 0x8b8984);
  for (let z = sz0; z < sz1; z += 0.4)
    caja(sx0, sx1 + 0.18, 7.6, 7.625, z, z + 0.06, 'metal', 0x74726d);
  ventana('frente', 0.7, 1.9, 6.2, 7.1, sz0, { vidrio: VID, marco: 0x8d8675, nx: 2 });
  caja(2.7, 3.55, YT, 7.3, sz0 - 0.04, sz0 + 0.02, 'metal', 0x6f6552);
  ventana('der', 11.2, 12.5, 6.2, 7.1, sx1, { vidrio: VID, marco: 0x8d8675, nx: 2 });

  const tanque = (cx, cz, r0, r1, y0, y1) => {
    const n = 12, P = (i, r, y) => {
      const t = i * 2 * Math.PI / n;
      return [cx + r * Math.cos(t), y, cz + r * Math.sin(t)];
    };
    const ym = y1 - 0.12;
    for (let i = 0; i < n; i++) {
      cuad(P(i, r0, y0), P(i + 1, r0, y0), P(i + 1, r1, ym), P(i, r1, ym), 'liso', 0x25272a);
      cuad(P(i, r1, ym), P(i + 1, r1, ym), P(i + 1, 0.15, y1), P(i, 0.15, y1), 'liso', 0x303236);
    }
    caja(cx - 0.14, cx + 0.14, y1 - 0.06, y1, cz - 0.14, cz + 0.14, 'liso', 0x303236);
  };
  tanque(3.2, 13.3, 0.42, 0.53, 7.59, 8.7);
  tanque(3.2, 15.1, 0.42, 0.53, 7.59, 8.7);
}
