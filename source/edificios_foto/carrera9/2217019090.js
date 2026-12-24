export const medidas = { ancho: 9.8, fondo: 14.0, alto: 14.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xab7a60, LAD2 = 0x9c6d55, CON = 0xa3a199, CONC = 0xb4b1a8, BLANCO = 0xd6d6d2;
  const VID = 0x46525a, CORT = 0x8f9594, NEGRO = 0x2b2a2b, OSC = 0x2a2725, REJA = 0xc3c5c4;
  const zf = x => x * 2.0 / 9.8;            // oblique street line
  const XQ = 5.2, ZA = 4.5, ZB = 5.5;       // step in the brick facade
  const FA = 12.4, FB = 13.2, H = 9.8, HP = 10.3;

  // ---------- main brick volume, set back behind the shop ----------
  caja(0, XQ, 0, H, ZA, FA, 'ladrillo', LAD);
  caja(XQ, 9.8, 0, H, ZB, FB, 'ladrillo', LAD);
  techo(0.15, XQ, ZA + 0.15, FA - 0.15, H + 0.02, 'concreto', 0x8b8982);
  techo(XQ, 9.65, ZB + 0.15, FB - 0.15, H + 0.02, 'concreto', 0x8b8982);

  // parapets with thin coping
  const par = (x0, x1, z0, z1) => {
    caja(x0, x1, H, HP - 0.06, z0, z1, 'ladrillo', LAD);
    caja(x0, x1, HP - 0.06, HP, z0, z1, 'concreto', 0x85776c);
  };
  par(0, XQ, ZA, ZA + 0.15);
  par(XQ - 0.15, XQ, ZA + 0.15, ZB + 0.15);
  par(XQ, 9.8, ZB, ZB + 0.15);
  par(0, 0.15, ZA + 0.15, FA);
  par(9.65, 9.8, ZB + 0.15, FB);
  par(0.15, XQ, FA - 0.15, FA);
  par(XQ, 9.65, FB - 0.15, FB);
  par(XQ, XQ + 0.15, FA - 0.15, FB - 0.15);

  // ---------- upper floors ----------
  const pisos = [
    { b: 4.1, chica: 4.6, der: 5.0, v: CORT },
    { b: 6.7, chica: 7.2, der: 7.55, v: VID }
  ];
  for (const f of pisos) {
    const b = f.b, sill = b + 0.85, top = b + 2.4;
    // small window at the left
    ventana('frente', 0.4, 1.6, f.chica, f.chica + 1.2, ZA, { vidrio: VID, marco: BLANCO, nx: 3, ny: 1 });

    // concrete corner bay: slab, side parapets and wrapped return
    caja(2.3, XQ + 0.15, b, b + 0.22, ZA - 0.18, ZA + 0.02, 'concreto', CON);
    caja(2.3, 2.75, b + 0.22, sill, ZA - 0.18, ZA + 0.02, 'concreto', CON);
    caja(4.7, XQ + 0.15, b + 0.22, sill, ZA - 0.18, ZA + 0.02, 'concreto', CON);
    caja(XQ - 0.02, XQ + 0.15, b, sill, ZA + 0.02, ZB, 'concreto', CON);

    // glazing: narrow pane, balcony door, narrow pane, side panes
    ventana('frente', 2.32, 2.75, sill, top, ZA, { vidrio: f.v, marco: BLANCO });
    ventana('frente', 2.75, 4.7, b + 0.22, top, ZA, { vidrio: f.v, marco: BLANCO, nx: 2, ny: 1 });
    ventana('frente', 4.7, XQ, sill, top, ZA, { vidrio: f.v, marco: BLANCO });
    ventana('der', ZA, ZB - 0.04, sill, top, XQ, { vidrio: CORT, marco: BLANCO, nx: 2, ny: 1 });
    caja(XQ - 0.04, XQ + 0.07, sill, top, ZA - 0.07, ZA + 0.04, 'metal', BLANCO);
    baranda('frente', 2.75, 4.7, b + 0.22, ZA - 0.13, { alto: 0.9, color: NEGRO, cada: 0.13 });

    // security grille on the second floor door
    if (b < 5) {
      for (let i = 1; i < 12; i++) {
        const x = 2.75 + i * 1.95 / 12;
        pano('frente', x - 0.01, x + 0.01, b + 0.22, top, ZA - 0.07, 'metal', BLANCO);
      }
      for (let j = 1; j < 4; j++) {
        const y = b + 0.22 + j * 0.54;
        pano('frente', 2.75, 4.7, y - 0.01, y + 0.01, ZA - 0.075, 'metal', BLANCO);
      }
    }

    // wide window on the recessed right part
    ventana('frente', 5.42, 8.65, f.der, f.der + 1.4, ZB, { vidrio: VID, marco: BLANCO, nx: 4, ny: 1 });
    caja(5.4, 8.7, f.der - 0.08, f.der, ZB - 0.07, ZB + 0.01, 'concreto', 0x9a8778);
  }

  // right party wall: exposed concrete frame
  for (const z of [6.3, 9.6, 12.7]) pano('der', z, z + 0.35, 0, 9.4, 9.812, 'concreto', CONC);
  for (const y of [3.5, 6.3, 9.1]) pano('der', ZB, FB, y, y + 0.3, 9.808, 'concreto', CONC);
  // left party wall: slab edges
  for (const y of [3.5, 6.3]) pano('izq', ZA, FA, y, y + 0.22, -0.008, 'concreto', CONC);

  // back facade
  for (const y of [1.1, 4.7, 7.4]) {
    ventana('fondo', 0.8, 2.0, y, y + 1.2, FA, { vidrio: VID, marco: BLANCO, nx: 2, ny: 1 });
    ventana('fondo', 3.0, 4.4, y, y + 1.2, FA, { vidrio: VID, marco: BLANCO, nx: 2, ny: 1 });
    ventana('fondo', 6.4, 8.6, y, y + 1.2, FB, { vidrio: VID, marco: BLANCO, nx: 3, ny: 1 });
  }

  // ---------- ground floor shop, following the oblique street line ----------
  caja(0, 0.15, 0, 2.85, 0.05, ZA, 'ladrillo', LAD2);
  caja(9.65, 9.8, 0, 2.85, 2.02, ZB, 'ladrillo', LAD2);
  // dark interior
  pano('frente', 0.15, XQ, 0, 3.2, ZA - 0.015, 'liso', OSC);
  pano('frente', XQ, 9.65, 0, 3.2, ZB - 0.015, 'liso', OSC);
  pano('der', ZA, ZB, 0, 3.2, XQ + 0.015, 'liso', OSC);
  cuad([0, 0.03, 0.02], [XQ, 0.03, zf(XQ) + 0.02], [XQ, 0.03, ZA], [0, 0.03, ZA], 'concreto', 0x77736c);
  cuad([XQ, 0.03, zf(XQ) + 0.02], [9.8, 0.03, 2.02], [9.8, 0.03, ZB], [XQ, 0.03, ZB], 'concreto', 0x77736c);

  // corrugated lean-to roof
  const Y0 = 2.9, Y1 = 3.4;
  cuad([0, Y0, 0], [XQ, Y0, zf(XQ)], [XQ, Y1, ZA], [0, Y1, ZA], 'metal', 0x9b9c99);
  cuad([XQ, Y0, zf(XQ)], [9.8, Y0, 2.0], [9.8, Y1, ZB], [XQ, Y1, ZB], 'metal', 0x9b9c99);
  for (let i = 0; i < 32; i++) {
    const x = 0.1 + i * 0.305, zb = x < XQ ? ZA : ZB;
    cuad([x, Y0 + 0.025, zf(x)], [x + 0.09, Y0 + 0.025, zf(x + 0.09)],
         [x + 0.09, Y1 + 0.025, zb], [x, Y1 + 0.025, zb], 'metal', 0x7d7e7c);
  }
  // gable infill above the side walls
  cuad([0.01, 2.8, 0.05], [0.01, 2.8, ZA], [0.01, Y1, ZA], [0.01, Y0, 0.05], 'ladrillo', LAD2);
  cuad([9.79, 2.8, 2.02], [9.79, 2.8, ZB], [9.79, Y1, ZB], [9.79, Y0, 2.02], 'ladrillo', LAD2);

  // oblique beam helper
  const viga = (x0, x1, y0, y1, d, g, mat, col) => {
    const a = zf(x0) + d, b = zf(x1) + d;
    cuad([x0, y0, a], [x1, y0, b], [x1, y1, b], [x0, y1, a], mat, col);
    cuad([x0, y0, a + g], [x1, y0, b + g], [x1, y1, b + g], [x0, y1, a + g], mat, col);
    cuad([x0, y0, a], [x1, y0, b], [x1, y0, b + g], [x0, y0, a + g], mat, col);
    cuad([x0, y1, a], [x1, y1, b], [x1, y1, b + g], [x0, y1, a + g], mat, col);
  };
  viga(0, 9.8, 2.62, 2.9, 0.01, 0.14, 'metal', 0xb9bab7);

  // steel posts
  for (const x of [0, 4.75, 9.3]) {
    caja(x, x + 0.11, 0, 2.7, zf(x + 0.11) + 0.02, zf(x + 0.11) + 0.14, 'metal', REJA);
  }
  // white sliding gate on the left half
  const G0 = 0.11, G1 = 4.75;
  viga(G0, G1, 0.05, 0.17, 0.05, 0.05, 'metal', REJA);
  viga(G0, G1, 1.25, 1.33, 0.05, 0.05, 'metal', REJA);
  viga(G0, G1, 2.5, 2.62, 0.05, 0.05, 'metal', REJA);
  for (let i = 1; i < 32; i++) {
    const x = G0 + i * (G1 - G0) / 32, w = i % 8 === 0 ? 0.045 : 0.018;
    const z = zf(x) + 0.055;
    caja(x - w, x + w, i % 8 === 0 ? 0 : 0.1, 2.6, z, z + 0.045, 'metal', REJA);
  }

  // concrete pier at the right end with its brown painted base
  caja(9.42, 9.8, 1.5, 4.4, 2.01, 2.4, 'concreto', CONC);
  caja(9.42, 9.8, 0, 1.5, 2.01, 2.4, 'liso', 0x5b3a35);

  // ---------- the two banners above the shop ----------
  const lona = (a0, a1, y0, y1) => {
    const p = zf(a1) + 0.03, h = y1 - y0, F = 0xe6e6e6, T = 0x37367e;
    caja(a0, a1, y0, y1, p, p + 0.08, 'liso', F);
    for (const x of [a0 + 0.1, (a0 + a1) / 2, a1 - 0.16]) {
      caja(x, x + 0.06, 2.65, y1 - 0.05, p + 0.08, p + 0.14, 'metal', 0x8a8b89);
    }
    const q = p - 0.012, m = 0.1, w = a1 - a0;
    const o = { fondo: F, tinta: T };
    aviso('frente', a0 + m, a1 - m, y0 + h * 0.67, y0 + h * 0.95, q, 'MUEBLES CARRILLO', o);
    aviso('frente', a0 + w * 0.2, a1 - w * 0.2, y0 + h * 0.54, y0 + h * 0.67, q, 'Tapicería   Pintura', o);
    aviso('frente', a0 + w * 0.2, a1 - w * 0.2, y0 + h * 0.41, y0 + h * 0.54, q, 'Tejidos en MIMBRE', o);
    aviso('frente', a0 + m, a0 + w * 0.68, y0 + h * 0.22, y0 + h * 0.4, q, '313 808 8183', o);
    aviso('frente', a0 + m, a0 + w * 0.68, y0 + h * 0.04, y0 + h * 0.22, q, '301 482 9149', o);
    // rocking chair drawing
    const c = a0 + w * 0.76, s = w * 0.16, k = 0x5a4438;
    const seg = (xa, ya, xb, yb) => cuad(
      [c + xa * s, y0 + ya * h, q], [c + xb * s, y0 + yb * h, q],
      [c + xb * s + 0.03, y0 + yb * h + 0.02, q], [c + xa * s + 0.03, y0 + ya * h + 0.02, q], 'liso', k);
    seg(0, 0.12, 0.5, 0.07); seg(0.5, 0.07, 1, 0.12);
    seg(0.1, 0.24, 0.8, 0.22); seg(0.8, 0.22, 1, 0.45);
    seg(0.15, 0.1, 0.12, 0.33); seg(0.8, 0.09, 0.82, 0.33); seg(0.12, 0.33, 0.85, 0.33);
  };
  lona(3.0, 6.05, 2.92, 4.1);
  lona(6.12, 9.4, 2.95, 4.4);

  // ---------- lattice antenna on the roof ----------
  const M = 0x74787a, ax = 2.6, az = 7.6, s = 0.7, t = 0.05;
  for (const [x, z] of [[ax, az], [ax + s, az], [ax, az + s], [ax + s, az + s]]) {
    caja(x, x + t, H, 12.4, z, z + t, 'metal', M);
  }
  for (let i = 0; i < 5; i++) {
    const y = 10.2 + i * 0.52;
    caja(ax, ax + s + t, y, y + 0.04, az, az + t, 'metal', M);
    caja(ax, ax + s + t, y, y + 0.04, az + s, az + s + t, 'metal', M);
    caja(ax, ax + t, y, y + 0.04, az, az + s + t, 'metal', M);
    caja(ax + s, ax + s + t, y, y + 0.04, az, az + s + t, 'metal', M);
    if (i < 4) {
      const xa = i % 2 ? ax + s : ax, xb = i % 2 ? ax : ax + s;
      for (const z of [az + 0.02, az + s + 0.02]) {
        cuad([xa, y, z], [xb, y + 0.52, z], [xb, y + 0.56, z], [xa, y + 0.04, z], 'metal', M);
      }
    }
  }
  // tall whip, second mast and side dipoles
  caja(ax, ax + 0.04, 12.3, 14.8, az, az + 0.04, 'metal', M);
  caja(ax + s, ax + s + t, 12.3, 13.6, az, az + t, 'metal', M);
  for (const y of [11.24, 11.76]) {
    caja(ax - 0.4, ax + s + 0.75, y, y + 0.04, az, az + 0.04, 'metal', M);
  }
  caja(ax - 0.4, ax - 0.36, 11.0, 12.6, az, az + 0.04, 'metal', M);
  caja(ax + s + 0.71, ax + s + 0.75, 11.0, 12.4, az, az + 0.04, 'metal', M);
  for (let i = 0; i < 4; i++) {
    const y = 12.5 + i * 0.26;
    caja(ax + s - 0.12, ax + s + 0.17, y, y + 0.03, az, az + 0.04, 'metal', M);
  }
}
