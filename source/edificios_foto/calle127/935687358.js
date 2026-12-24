export const medidas = { ancho: 13, fondo: 22.8, alto: 13.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa8694c, LAD2 = 0x9a5d43, LAD3 = 0x8a5140, CON = 0xc9c5bc, NEG = 0x1d1c1c;
  const MARCO = 0x2a2422, VID = 0x76828a, OSC = 0x4c565d, CLARO = 0xc3cacb;
  const W = 13, ZB = 22.6, ZW = 0.15, YT = 10.6, YP = 11.05;

  // ---------- main volumes ----------
  caja(0, W, 2.7, YT, ZW, ZB, 'ladrillo', LAD);
  caja(0, W, 0, 2.7, 2.0, ZB, 'ladrillo', LAD);
  techo(0.2, W - 0.2, 0.3, ZB - 0.2, YT + 0.02, 'concreto', 0x8d8a84);
  // side and rear parapets
  caja(0, 0.2, YT, YP, ZW, ZB, 'ladrillo', LAD);
  caja(W - 0.2, W, YT, YP, 1.2, ZB, 'ladrillo', LAD);
  caja(0.2, W - 0.2, YT, YP, ZB - 0.2, ZB, 'ladrillo', LAD);
  caja(0, 0.24, YP, YP + 0.06, ZW, ZB, 'concreto', 0x9a8478);
  caja(W - 0.24, W, YP, YP + 0.06, 1.2, ZB, 'concreto', 0x9a8478);
  caja(0.24, W - 0.24, YP, YP + 0.06, ZB - 0.24, ZB, 'concreto', 0x9a8478);

  // ---------- front bays: brick skin with recessed windows ----------
  function vano(x0, x1, w0, w1, filas, tope, frac, vidrios, transoms) {
    caja(x0, w0, 2.7, tope, 0, ZW, 'ladrillo', LAD);
    caja(w1, x1, 2.7, tope, 0, ZW, 'ladrillo', LAD);
    let y = 2.7;
    for (let k = 0; k < filas.length; k++) {
      const a = filas[k][0], b = filas[k][1];
      caja(w0, w1, y, a, 0, ZW, 'ladrillo', LAD);
      ventana('frente', w0, w1, a, b, ZW, { vidrio: vidrios[k], marco: MARCO, grosor: 0.07, saliente: 0.06 });
      const m = w0 + (w1 - w0) * frac;
      caja(m - 0.035, m + 0.035, a, b, 0.08, ZW, 'metal', MARCO);
      if (transoms[k]) {
        const t = a + (b - a) * 0.21;
        caja(w0, w1, t - 0.03, t + 0.03, 0.085, ZW, 'metal', MARCO);
      }
      // rowlock brick sill and lintel
      caja(w0 - 0.08, w1 + 0.08, a - 0.13, a, -0.06, 0.1, 'ladrillo', LAD3);
      pano('frente', w0 - 0.05, w1 + 0.05, b, b + 0.17, -0.012, 'ladrillo', LAD2);
      y = b;
    }
    if (tope > y) caja(w0, w1, y, tope, 0, ZW, 'ladrillo', LAD);
  }
  const alta = [[3.9, 5.3], [6.42, 7.85], [8.97, 10.4]];
  const grande = [[3.45, 5.3], [6.0, 7.85], [8.55, 10.4]];
  vano(0.5, 2.85, 0.8, 2.6, alta, YP, 0.22, [VID, CLARO, OSC], [0, 0, 0]);
  vano(4.3, 6.5, 4.42, 6.42, grande, YP, 0.18, [VID, 0xa3abad, VID], [1, 1, 1]);
  vano(7.0, 9.0, 7.08, 8.88, grande, YP, 0.15, [VID, OSC, VID], [1, 1, 1]);
  vano(10.25, 12.4, 10.4, 12.3, [[3.9, 5.3], [6.42, 7.85], [8.8, 10.42]], YT, 0.2,
    [0xd2d5d3, 0xbfc3c1, CLARO], [0, 0, 1]);

  // blinds in the lower right window
  for (let i = 0; i < 6; i++) {
    const y = 4.08 + i * 0.2;
    pano('frente', 10.86, 12.2, y, y + 0.03, 0.125, 'liso', 0xa9adab);
  }
  // open casements on the top floor
  for (const x of [4.45, 7.11]) {
    cuad([x, 9.0, 0.08], [x + 0.17, 9.0, -0.24], [x + 0.17, 10.33, -0.24], [x, 10.33, 0.08], 'vidrio', VID);
    caja(x + 0.15, x + 0.19, 8.98, 10.35, -0.26, -0.22, 'metal', MARCO);
    cuad([x, 10.3, 0.08], [x + 0.17, 10.3, -0.24], [x + 0.17, 10.35, -0.24], [x, 10.35, 0.08], 'metal', MARCO);
    cuad([x, 8.98, 0.08], [x + 0.17, 8.98, -0.24], [x + 0.17, 9.03, -0.24], [x, 9.03, 0.08], 'metal', MARCO);
  }

  // front parapet: inner thickness and coping
  for (const [a, b] of [[0.5, 2.85], [4.3, 6.5], [7.0, 9.0]]) {
    caja(a, b, YP, YP + 0.07, -0.05, 0.24, 'ladrillo', LAD3);
  }
  // top-right bay: thin metal cap with sloped glazing behind it
  caja(10.25, 12.4, YT, YT + 0.07, -0.05, 0.3, 'metal', 0x3a3c3d);
  inclinado(10.3, 12.4, YT + 0.07, 0.3, 11.05, 1.6, 'vidrio', 0x8b999f);
  caja(10.3, 12.4, YT, 11.05, 1.6, 1.7, 'metal', 0x4c5456);

  // ---------- pilasters and chimneys ----------
  caja(0, 0.35, 2.7, YP + 0.06, -0.16, ZW, 'ladrillo', LAD);
  caja(0.35, 0.5, 2.7, YP, -0.07, ZW, 'ladrillo', LAD2);
  caja(6.5, 7.0, 2.7, 11.4, -0.3, 0.45, 'ladrillo', LAD);
  caja(6.47, 7.03, 11.4, 11.46, -0.33, 0.48, 'ladrillo', LAD3);
  caja(12.4, 12.55, 2.7, YP, -0.08, 1.2, 'ladrillo', LAD2);
  caja(12.55, W, 2.7, 11.35, -0.2, 1.2, 'ladrillo', LAD);
  caja(12.53, W, 11.35, 11.41, -0.22, 1.2, 'ladrillo', LAD3);

  function chimenea(a, b, izqEsc, derEsc) {
    caja(a, b, 2.7, 12.75, -0.42, 0.75, 'ladrillo', LAD);
    caja(a - 0.03, b + 0.03, 12.75, 12.83, -0.45, 0.78, 'ladrillo', LAD3);
    caja(a - 0.12, a, 2.7, izqEsc, -0.22, 0.65, 'ladrillo', LAD2);
    caja(b, b + 0.13, 2.7, derEsc, -0.28, 0.65, 'ladrillo', LAD2);
    caja(b + 0.13, b + 0.25, 2.7, derEsc - 0.2, -0.14, 0.55, 'ladrillo', LAD);
    const m = (a + b) / 2;
    pano('frente', m - 0.2, m + 0.2, 12.08, 12.6, -0.432, 'liso', 0x15110f);
    caja(m - 0.25, m + 0.25, 12.02, 12.08, -0.45, -0.42, 'ladrillo', LAD3);
  }
  chimenea(2.97, 4.05, 11.05, 12.55);
  chimenea(9.12, 10.0, 12.5, 12.4);

  // brick band under the windows and pale slab edge
  caja(0, W, 2.7, 3.12, -0.2, ZW, 'ladrillo', LAD);
  caja(0, W, 2.58, 2.72, -0.46, 2.0, 'concreto', CON);
  // small ventilation grilles on the central pilaster
  for (const y of [3.45, 8.0]) {
    caja(6.62, 6.88, y, y + 0.24, -0.33, -0.3, 'liso', 0x4a211d);
    for (let i = 0; i < 3; i++)
      pano('frente', 6.64, 6.86, y + 0.04 + i * 0.07, y + 0.065 + i * 0.07, -0.335, 'liso', 0x7d3e34);
  }

  // ---------- recessed ground floor ----------
  const G = 1.0;
  for (const [a, b] of [[0, 0.6], [3.25, 3.6], [5.55, 9.45], [12.0, W]])
    caja(a, b, 0, 2.6, G, 2.0, 'ladrillo', LAD);

  // garage with chevron timber door
  caja(0.6, 3.25, 0, 2.6, 1.2, 2.0, 'liso', 0x211a16);
  caja(0.6, 3.25, 2.32, 2.6, 1.08, 1.2, 'metal', NEG);
  caja(0.6, 0.66, 0, 2.32, 1.12, 1.2, 'metal', NEG);
  caja(3.19, 3.25, 0, 2.32, 1.12, 1.2, 'metal', NEG);
  caja(0.66, 3.19, 0, 0.07, 1.12, 1.2, 'metal', NEG);
  const cx = 1.925, cy = 1.195, qw = 1.245, qh = 1.105, paso = 0.165, tabla = 0.128;
  const maderas = [0xb98352, 0xa9713f, 0xc08d5c];
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
    let n = 0;
    for (let c = -qw + 0.03; c + tabla < qh; c += paso) {
      const c2 = c + tabla;
      const P = (u, v) => [cx + sx * (u + 0.012), cy + sy * (v + 0.008), 1.17];
      const u0 = Math.max(0, -c), u1 = Math.min(qw, qh - c);
      const t0 = Math.max(0, -c2), t1 = Math.min(qw, qh - c2);
      cuad(P(u0, u0 + c), P(u1, u1 + c), P(t1, t1 + c2), P(t0, t0 + c2), 'liso', maderas[n % 3]);
      n++;
    }
  }
  caja(cx - 0.012, cx + 0.012, 0.07, 2.32, 1.15, 1.2, 'metal', NEG);

  // residential entrance: side window, planter and glazed door
  caja(3.6, 4.4, 0, 2.6, 1.6, 2.0, 'ladrillo', LAD);
  ventana('frente', 3.64, 4.38, 0.65, 2.25, 1.6, { vidrio: 0x7e8c8c, marco: MARCO });
  caja(3.6, 4.85, 0, 0.5, 1.02, 1.6, 'ladrillo', LAD);
  caja(3.6, 4.89, 0.5, 0.57, 0.98, 1.6, 'ladrillo', LAD3);
  techo(3.7, 4.78, 1.08, 1.56, 0.58, 'liso', 0x3e4a2c);
  caja(4.4, 5.55, 0, 0.12, 1.6, 2.0, 'concreto', 0x8b857c);
  ventana('frente', 4.42, 5.53, 0.12, 2.4, 2.0, { vidrio: 0x3d4548, marco: NEG, grosor: 0.08 });
  caja(4.78, 4.83, 0.12, 2.4, 1.93, 2.0, 'metal', NEG);
  caja(4.48, 5.47, 1.62, 1.97, 1.92, 2.0, 'liso', 0xd3d5d3);
  aviso('frente', 4.48, 5.47, 1.62, 1.97, 1.91, 'EDIFICIO WALCALA PH', { fondo: 0xd3d5d3, tinta: 0x2b2b2b });
  caja(5.33, 5.37, 0.8, 1.45, 1.88, 1.96, 'metal', 0xb8b8b5);
  // intercom and house number
  caja(3.36, 3.5, 2.12, 2.32, 0.97, G, 'liso', NEG);

  // studio poster (dancer) and blue panel
  caja(6.3, 7.85, 0.58, 2.38, 0.94, G, 'metal', 0x6b6864);
  pano('frente', 6.34, 7.81, 0.62, 2.34, 0.93, 'liso', 0xc6bfba);
  const zp = 0.922;
  const forma = (p, col) => cuad([p[0], p[1], zp], [p[2], p[3], zp], [p[4], p[5], zp], [p[6], p[7], zp], 'liso', col);
  forma([6.92, 1.2, 7.2, 1.12, 7.32, 1.62, 7.02, 1.7], 0x5b6f86);
  forma([7.0, 1.7, 7.3, 1.62, 7.22, 1.86, 7.04, 1.88], 0xc99478);
  forma([7.24, 1.6, 7.3, 1.52, 7.76, 2.14, 7.7, 2.2], 0xc99478);
  forma([6.72, 1.92, 6.92, 1.84, 7.0, 2.08, 6.8, 2.16], 0x4a2f25);
  forma([6.86, 1.86, 7.02, 1.84, 7.06, 2.04, 6.92, 2.08], 0xc99478);
  forma([6.9, 0.7, 7.16, 0.72, 7.2, 1.13, 6.94, 1.2], 0x4db4d2);
  forma([6.56, 0.8, 6.72, 0.72, 6.9, 1.12, 6.8, 1.14], 0x56bfd8);

  caja(8.05, 9.12, 0.2, 2.38, 0.94, G, 'metal', 0x2e3a40);
  pano('frente', 8.1, 9.07, 0.27, 2.33, 0.93, 'liso', 0x2c9dbd);
  aviso('frente', 8.2, 8.97, 1.85, 2.08, 0.92, 'PILATES', { fondo: 0x2c9dbd, tinta: 0xffffff });
  for (let i = 0; i < 7; i++) {
    const r = 0.22 + (i % 3) * 0.05, y = 1.68 - i * 0.15;
    pano('frente', 8.585 - r, 8.585 + r, y, y + 0.045, 0.92, 'liso', 0xd5edf3);
  }
  pano('frente', 8.3, 8.87, 0.42, 0.52, 0.92, 'liso', 0xd77fa5);
  caja(9.17, 9.42, 1.72, 1.98, 0.96, G, 'liso', NEG);

  // shop on the right: glazed door, barred window and black fascia
  caja(9.45, 12.0, 0, 2.6, 1.3, 2.0, 'liso', 0x2a2624);
  ventana('frente', 9.5, 10.5, 0.05, 2.12, 1.3, { vidrio: 0x566063, marco: NEG, nx: 2 });
  ventana('frente', 10.55, 11.96, 0.42, 2.12, 1.3, { vidrio: 0x4c5558, marco: NEG, nx: 2 });
  caja(10.52, 12.0, 0, 0.38, 1.12, 1.3, 'ladrillo', LAD2);
  for (let i = 0; i < 12; i++) {
    const x = 10.58 + i * 0.12;
    caja(x, x + 0.022, 0.38, 2.14, 1.14, 1.165, 'metal', NEG);
  }
  for (let i = 0; i < 5; i++) {
    const x = 9.54 + i * 0.1;
    caja(x, x + 0.02, 0, 2.14, 1.14, 1.165, 'metal', NEG);
  }
  caja(10.52, 12.0, 1.2, 1.24, 1.13, 1.17, 'metal', NEG);
  caja(10.24, 10.28, 0.85, 1.35, 1.18, 1.26, 'metal', 0xb5b5b2);
  caja(9.45, 12.0, 2.14, 2.58, 1.02, 1.3, 'liso', 0x141414);
  aviso('frente', 10.1, 11.5, 2.2, 2.5, 1.01, 'Jorge Arias', { fondo: 0x141414, tinta: 0xe9e6df });

  // cameras and soffit lights
  caja(0.3, 0.42, 2.42, 2.58, 0.8, 1.0, 'liso', 0xe4e4e0);
  for (const x of [1.9, 4.9, 7.1, 10.7])
    caja(x - 0.1, x + 0.1, 2.54, 2.58, 0.3, 0.5, 'liso', 0xeceade);

  // ---------- rear facade (inferred) ----------
  for (let f = 0; f < 3; f++) {
    const y0 = 3.75 + f * 2.55;
    rejilla(0.7, 12.3, y0, y0 + 1.5, 4, 1, (a, b, c, d, i) => {
      ventana('fondo', a, b, c, d, ZB, { vidrio: (i + f) % 3 ? VID : CLARO, marco: MARCO, nx: 2 });
      caja(a - 0.06, b + 0.06, c - 0.12, c, ZB, ZB + 0.07, 'ladrillo', LAD3);
    }, { margenX: 0.45, margenY: 0 });
  }
  for (const y of [2.68, 5.7, 8.25])
    caja(0, W, y, y + 0.12, ZB, ZB + 0.04, 'concreto', 0xb0a89c);
  ventana('fondo', 1.2, 4.2, 0.05, 2.25, ZB, { vidrio: OSC, marco: MARCO, nx: 3 });
  ventana('fondo', 8.4, 11.4, 0.9, 2.25, ZB, { vidrio: VID, marco: MARCO, nx: 3 });
  caja(6.0, 7.0, 0, 2.15, ZB, ZB + 0.05, 'metal', 0x4a4038);

  // ---------- rooftop: green setback attic ----------
  const VER = 0x2f5b45;
  caja(4.4, 12.1, YT, 12.85, 5.0, 12.0, 'liso', VER);
  caja(4.3, 12.2, 12.85, 12.97, 4.85, 12.1, 'metal', 0x27493a);
  for (let i = 0; i < 16; i++) {
    const x = 4.6 + i * 0.48;
    caja(x, x + 0.04, YT, 12.85, 4.97, 5.0, 'metal', 0x264d3a);
  }
  ventana('frente', 10.6, 11.8, 11.3, 12.5, 4.97, { vidrio: 0x9fabae, marco: 0xd0d2cf, nx: 2 });
  ventana('fondo', 5.4, 7.4, 11.4, 12.5, 12.0, { vidrio: VID, marco: MARCO, nx: 2 });
  ventana('fondo', 8.8, 9.7, YT + 0.05, 12.6, 12.0, { vidrio: OSC, marco: MARCO });
  // rear stair head and skylight
  caja(1.2, 3.6, YT, 12.5, 13.5, 16.8, 'ladrillo', LAD2);
  caja(1.1, 3.7, 12.5, 12.6, 13.4, 16.9, 'concreto', 0x9a968e);
  caja(6.0, 8.0, YT, 10.95, 15.0, 17.0, 'concreto', 0xa09c94);
  techo(6.1, 7.9, 15.1, 16.9, 10.97, 'vidrio', 0x8fa0a6);
}
