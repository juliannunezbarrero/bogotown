export const medidas = { ancho: 18.0, fondo: 33.3, alto: 13.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb88a75, LAD2 = 0xa87c68, BLANCO = 0xe2ded5, MARCO = 0x2c2927, OSC = 0x20242a;
  const GRIS = 0x4a5054, TECHO = 0x8b8780, NEGRO = 0x17171a, NARANJA = 0xe2592b;
  const XR = 17.9, B = 2.9, TOP = 12.6, ROOF = 12.1;
  const soffit = (x0, x1, z0, z1, y, mat, col) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], mat, col);

  // ---------- Main volumes ----------
  caja(2, XR, 0, B, 1.2, 12.1, 'ladrillo', LAD);
  caja(2, XR, B, ROOF, 0.25, 12.1, 'ladrillo', LAD);
  caja(2, 14.9, 0, ROOF, 12.1, 14, 'ladrillo', LAD);
  caja(0, 14.95, 0, ROOF, 14, 16.1, 'ladrillo', LAD);
  caja(0, 17.95, 0, 9.2, 16.1, 33.2, 'ladrillo', LAD2);

  // Roof surfaces
  techo(2.2, 17.7, 0.25, 12.1, ROOF + 0.02, 'concreto', TECHO);
  techo(2.2, 14.7, 12.1, 14.1, ROOF + 0.02, 'concreto', TECHO);
  techo(0.2, 14.75, 14.1, 15.9, ROOF + 0.02, 'concreto', TECHO);
  techo(0.2, 17.75, 16.1, 33, 9.22, 'concreto', TECHO);

  // Upper parapets
  caja(2, 2.2, ROOF, TOP, 0.25, 14, 'ladrillo', LAD);
  caja(17.7, XR, ROOF, TOP, 0.25, 12.1, 'ladrillo', LAD);
  caja(14.9, 17.7, ROOF, TOP, 11.9, 12.1, 'ladrillo', LAD);
  caja(14.7, 14.9, ROOF, TOP, 11.9, 16.1, 'ladrillo', LAD);
  caja(0, 2.2, ROOF, TOP, 14, 14.2, 'ladrillo', LAD);
  caja(0, 0.2, ROOF, TOP, 14.2, 16.1, 'ladrillo', LAD);
  caja(0.2, 14.7, ROOF, TOP, 15.9, 16.1, 'ladrillo', LAD);
  // Rear parapets
  caja(0, 0.2, 9.2, 9.7, 16.1, 33.2, 'ladrillo', LAD2);
  caja(17.75, 17.95, 9.2, 9.7, 16.1, 33.2, 'ladrillo', LAD2);
  caja(0.2, 17.75, 9.2, 9.7, 33, 33.2, 'ladrillo', LAD2);
  caja(14.95, 17.75, 9.2, 9.7, 16.1, 16.3, 'ladrillo', LAD2);

  // Stair head and roof equipment, set back out of street view
  caja(7, 11, ROOF, 13.8, 9, 13, 'ladrillo', LAD2);
  caja(6.9, 11.1, 13.8, 13.9, 8.9, 13.1, 'concreto', TECHO);
  pano('fondo', 8.4, 9.3, 12.15, 13.6, 13.02, 'metal', 0x55585a);
  caja(4, 6, 9.2, 10.3, 22, 24, 'metal', 0x9a9c9b);

  // ---------- Brick wings of the front ----------
  const bandas = [[B, 4.0], [5.7, 7.0], [8.7, 10.0], [11.7, TOP]];
  for (const [y0, y1] of bandas) {
    caja(2, 5.2, y0, y1, 0, 0.25, 'ladrillo', LAD);
    caja(14.9, 17.4, y0, y1, 0, 0.25, 'ladrillo', LAD);
    if (y0 > B) {
      soffit(2, 5.2, 0, 0.25, y0, 'liso', 0x7a5b4e);
      soffit(14.9, 17.4, 0, 0.25, y0, 'liso', 0x7a5b4e);
    }
  }
  caja(5.2, 6.1, B, TOP, 0, 0.25, 'ladrillo', LAD);
  caja(14.1, 14.9, B, TOP, 0, 0.25, 'ladrillo', LAD);
  caja(17.4, XR, B, TOP, 0, 0.25, 'ladrillo', LAD);

  for (let k = 0; k < 3; k++) {
    const y0 = 4.0 + 3 * k, y1 = y0 + 1.7;
    const v = [0x2b2a2f, 0x39404c, 0x4c5866][k];
    const o = { vidrio: v, marco: MARCO, grosor: 0.06 };
    ventana('frente', 2.03, 4.5, y0, y1, 0.25, o);
    ventana('frente', 4.5, 5.2, y0, y1, 0.25, o);
    const d = { vidrio: 0x2b3038, marco: MARCO, grosor: 0.06 };
    ventana('frente', 14.9, 15.52, y0, y1, 0.25, d);
    ventana('frente', 15.52, 16.78, y0, y1, 0.25, d);
    ventana('frente', 16.78, 17.4, y0, y1, 0.25, d);
    // projecting brick sills
    caja(2, 5.25, y0 - 0.07, y0, -0.04, 0, 'ladrillo', LAD2);
    caja(14.85, 17.45, y0 - 0.07, y0, -0.04, 0, 'ladrillo', LAD2);
  }
  // Copings
  caja(2, 6.1, TOP, TOP + 0.05, -0.03, 0.27, 'metal', 0x5d5a58);
  caja(14.1, XR, TOP, TOP + 0.05, -0.03, 0.27, 'metal', 0x5d5a58);
  // Small wall floodlights
  caja(5.65, 5.85, 5.05, 5.17, -0.2, 0, 'metal', NEGRO);
  caja(14.4, 14.65, 5.0, 5.12, -0.25, 0, 'metal', NEGRO);

  // ---------- Central curtain wall: 8 bays ----------
  const G0 = 6.1, G1 = 14.1, W = (G1 - G0) / 8, zc = -0.12, zg = -0.13;
  caja(G0, G1, B, TOP, zc, 0.25, 'metal', MARCO);
  const pisos = [2.9, 5.85, 8.8, 11.75];
  const tonos = [0x23262b, 0x303a49, 0x4b5969];
  for (let i = 0; i < 8; i++) {
    const a = G0 + i * W + 0.03, b = G0 + (i + 1) * W - 0.03;
    const abre = i === 0 || i === 2 || i === 5 || i === 7;
    for (let k = 0; k < 3; k++) {
      const y0 = pisos[k], y1 = pisos[k + 1];
      pano('frente', a, b, y0 + 0.05, y0 + 0.6, zg, 'vidrio', k === 0 ? 0x3b3d3d : GRIS);
      let c = tonos[k];
      if (k === 0 && (i === 1 || i === 4 || i === 6)) c = 0x3b2632;
      if (k === 0 && i === 0) c = 0x33222c;
      if (k === 2 && i === 1) c = 0x68737a;
      if (abre) {
        pano('frente', a, b, y0 + 0.65, y1 - 0.31, zg, 'vidrio', c);
        pano('frente', a, b, y1 - 0.26, y1 - 0.04, zg, 'vidrio', 0x596064);
        // vent frame, standing proud
        caja(a, b, y1 - 0.32, y1 - 0.25, -0.22, zc, 'metal', 0x25221f);
        caja(a, b, y1 - 0.06, y1, -0.24, zc, 'metal', k === 2 ? 0x55534f : 0x99958b);
        caja(a, a + 0.05, y0 + 0.62, y1 - 0.3, -0.17, zc, 'metal', 0x25221f);
        caja(b - 0.05, b, y0 + 0.62, y1 - 0.3, -0.17, zc, 'metal', 0x25221f);
      } else {
        pano('frente', a, b, y0 + 0.65, y1 - 0.02, zg, 'vidrio', c);
      }
    }
    pano('frente', a, b, 11.8, TOP - 0.05, zg, 'vidrio', 0x56636b);
  }
  for (let i = 0; i <= 8; i++) {
    const x = Math.min(G1 - 0.035, Math.max(G0 + 0.035, G0 + i * W));
    caja(x - 0.035, x + 0.035, B, TOP, -0.2, zc, 'metal', 0x5a534b);
  }
  for (let k = 0; k < 3; k++) {
    caja(G0, G1, pisos[k], pisos[k] + 0.05, -0.17, zc, 'metal', 0x4b4640);
    caja(G0, G1, pisos[k] + 0.6, pisos[k] + 0.65, -0.17, zc, 'metal', 0x4b4640);
  }
  caja(G0, G1, TOP, TOP + 0.06, -0.21, 0.27, 'metal', 0x3d4660);

  // ---------- Recessed white ground floor ----------
  const zp = 0.8, zi = 1.2, H = 2.68;
  soffit(2, XR, 0, zi, B - 0.01, 'liso', 0xc9c4ba);
  soffit(G0, G1, -0.2, 0, B - 0.01, 'metal', MARCO);
  const muros = [[2, 2.3], [4.7, 6.5], [7.55, 8.0], [13.4, 14.5], [15.85, 16.2], [17.3, XR]];
  for (const [a, b] of muros) caja(a, b, 0, B - 0.01, zp, zi, 'liso', BLANCO);
  const vanos = [[2.3, 4.7], [6.5, 7.55], [8.0, 13.4], [14.5, 15.85], [16.2, 17.3]];
  for (const [a, b] of vanos) {
    caja(a, b, H, B - 0.01, zp, zi, 'liso', BLANCO);
    soffit(a, b, zp, zi, H, 'liso', 0xbdb8ae);
  }
  // Rounded upper corners of the openings
  const esquina = (xe, dir, rx, ry) => {
    const n = 7;
    for (let s = 0; s < n; s++) {
      const t0 = s / n * Math.PI / 2, t1 = (s + 1) / n * Math.PI / 2;
      const xa = xe + dir * rx * (1 - Math.cos(t0)), xb = xe + dir * rx * (1 - Math.cos(t1));
      const ya = H - ry + ry * Math.sin(t0), yb = H - ry + ry * Math.sin(t1);
      cuad([xa, ya, zp], [xb, yb, zp], [xb, H, zp], [xa, H, zp], 'liso', BLANCO);
      cuad([xa, ya, zp], [xb, yb, zp], [xb, yb, zi], [xa, ya, zi], 'liso', 0xcfcac0);
    }
  };
  esquina(2.3, 1, 0.6, 0.8);
  esquina(4.7, -1, 0.35, 0.45);
  esquina(6.5, 1, 0.525, 0.6);
  esquina(7.55, -1, 0.525, 0.6);
  esquina(16.2, 1, 0.55, 0.62);
  esquina(17.3, -1, 0.55, 0.62);

  ventana('frente', 2.3, 4.7, 0.05, H, zi, { vidrio: 0x3a2f29, marco: 0x4a3a2e, nx: 3 });
  ventana('frente', 6.5, 7.55, 0.05, H, zi, { vidrio: OSC, marco: 0x2a2320, nx: 2 });
  ventana('frente', 8.0, 13.4, 0.35, H, zi, { vidrio: 0x29231f, marco: 0x57463a, nx: 3 });
  caja(8.0, 13.4, 0, 0.35, 1.0, zi, 'liso', 0xcfcac0);
  ventana('frente', 14.5, 15.85, 0.05, H, zi, { vidrio: 0x2d2724, marco: MARCO, nx: 2, ny: 2 });
  pano('frente', 14.75, 15.6, 1.65, 2.0, zi - 0.09, 'liso', 0x9b8a80);
  ventana('frente', 16.2, 17.3, 0.05, H, zi, { vidrio: OSC, marco: 0x2a2320 });
  // Dark plinth along the white piers
  for (const [a, b] of muros) caja(a, b, 0, 0.15, zp - 0.03, zp, 'concreto', 0x9b968c);

  // House numbers
  aviso('frente', 5.15, 6.0, 2.1, 2.45, zp - 0.02, '93-30', { fondo: BLANCO, tinta: 0x1c1b1a });
  aviso('frente', 13.53, 14.38, 2.1, 2.45, zp - 0.02, '93-26', { fondo: BLANCO, tinta: 0x1c1b1a });

  // ---------- NOTARIA 26 sign ----------
  const s0 = 14.05, s1 = 17.95, sy0 = 3.0, sy1 = 4.03, sz = -0.32;
  caja(s0, s1, sy0, sy1, sz, 0, 'metal', 0xb9bbba);
  soffit(s0, s1, sz, 0, sy0, 'metal', 0x4a4a4a);
  pano('frente', s0 + 0.06, s1 - 0.06, sy0 + 0.06, sy1 - 0.06, sz - 0.01, 'liso', NEGRO);
  pano('frente', s0 + 0.06, s1 - 0.06, sy0 + 0.06, sy0 + 0.13, sz - 0.02, 'liso', NARANJA);
  aviso('frente', 14.3, 16.78, 3.3, 3.9, sz - 0.02, 'NOTARÍA', { fondo: NEGRO, tinta: 0xf4f2ee });
  pano('frente', 14.4, 16.75, 3.22, 3.26, sz - 0.03, 'liso', NARANJA);
  const cx = 17.33, cy = 3.55;
  aviso('frente', cx - 0.25, cx + 0.25, cy - 0.19, cy + 0.19, sz - 0.02, '26', { fondo: NEGRO, tinta: NARANJA });
  const aro = (r0, r1) => {
    const n = 24;
    for (let i = 0; i < n; i++) {
      const t = i / n * Math.PI * 2, u = (i + 1) / n * Math.PI * 2, z = sz - 0.03;
      cuad([cx + r0 * Math.cos(t), cy + r0 * Math.sin(t), z], [cx + r1 * Math.cos(t), cy + r1 * Math.sin(t), z],
           [cx + r1 * Math.cos(u), cy + r1 * Math.sin(u), z], [cx + r0 * Math.cos(u), cy + r0 * Math.sin(u), z],
           'liso', NARANJA);
    }
  };
  aro(0.37, 0.41);
  aro(0.3, 0.335);

  // ---------- Left side (visible brick facade) ----------
  for (let k = 0; k < 3; k++) {
    const y0 = 4.0 + 3 * k, y1 = y0 + 1.7;
    ventana('izq', 1.4, 6.6, y0, y1, 2, { vidrio: [0x2b2d32, 0x2c3037, 0x55606a][k], marco: MARCO, nx: 3 });
    caja(1.95, 2, y0 - 0.08, y0, 1.35, 6.65, 'ladrillo', LAD2);
    ventana('izq', 9.0, 10.4, y0 + 0.4, y1, 2, { vidrio: 0x30363d, marco: MARCO, nx: 2 });
  }
  // Ground-floor arch on the side
  const za = 3.2, ra = 1.0, ys = 1.6;
  pano('izq', za - ra, za + ra, 0.02, ys, 1.97, 'vidrio', OSC);
  for (let i = 0; i < 10; i++) {
    const t = i / 10 * Math.PI, u = (i + 1) / 10 * Math.PI;
    const p = (r, w) => [1.97, ys + r * Math.sin(w), za + r * Math.cos(w)];
    cuad([1.97, ys, za], p(ra, t), p(ra, u), [1.97, ys, za], 'vidrio', OSC);
    cuad(p(ra, t), p(ra + 0.12, t), p(ra + 0.12, u), p(ra, u), 'ladrillo', LAD2);
  }
  ventana('izq', 6.2, 8.4, 1.0, 2.4, 2, { vidrio: OSC, marco: MARCO, nx: 2 });

  // ---------- Light well on the right ----------
  for (let k = 0; k < 4; k++) {
    const y0 = 1.0 + 3 * k;
    ventana('fondo', 15.4, 17.4, y0, y0 + 1.5, 12.1, { vidrio: 0x353c43, marco: MARCO, nx: 2 });
    ventana('der', 13, 15.2, y0, y0 + 1.5, k === 0 ? 14.95 : 14.95, { vidrio: 0x353c43, marco: MARCO, nx: 2 });
  }

  // ---------- Back ----------
  rejilla(0.8, 17.2, 3.4, 9.0, 5, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0 + 0.5, y1 - 0.4, 33.2, { vidrio: 0x353c43, marco: MARCO, nx: 3 });
  }, { margenX: 0.4, margenY: 0.1 });
  ventana('fondo', 1.5, 6.5, 0.9, 2.5, 33.2, { vidrio: 0x353c43, marco: MARCO, nx: 4 });
  ventana('fondo', 11.5, 16.5, 0.9, 2.5, 33.2, { vidrio: 0x353c43, marco: MARCO, nx: 4 });
  pano('fondo', 8.3, 9.7, 0, 2.4, 33.22, 'metal', 0x4a4c4d);
  // Rear face of the taller front block above the low roof
  ventana('fondo', 2, 6, 10.2, 11.6, 16.1, { vidrio: 0x353c43, marco: MARCO, nx: 3 });
  ventana('fondo', 8.5, 12.5, 10.2, 11.6, 16.1, { vidrio: 0x353c43, marco: MARCO, nx: 3 });
}
