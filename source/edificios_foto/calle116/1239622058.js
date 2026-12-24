export const medidas = { ancho: 21.1, fondo: 31.7, alto: 16.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0x9b9785, PANEL = 0xa5a18f, ALERO = 0xc6c2b4, LAD = 0x9a5b43, LAD2 = 0xa84a2e;
  const BLANCO = 0xe6e6e0, VID = 0x7d898c, OSC = 0x2b3134, NAVY = 0x1f2a4d, PISO = 0x5e4a42;
  const S = 3.7, H = 2.6, TOP = 14.05;
  const X0 = 0.1, X1 = 21.0, ZB = 14;

  // ---------- main volumes ----------
  caja(X0, X1, S, TOP, 0, ZB, 'concreto', MURO);
  caja(X0, 9.8, 0, S, 1.6, ZB, 'concreto', MURO);
  caja(13.0, X1, 0, S, 1.6, ZB, 'concreto', MURO);
  caja(9.8, 13.0, 0, S, 4.5, ZB, 'concreto', 0x6b5a50);
  // raised terrace
  caja(X0, X1, 0, 0.75, -0.45, 1.6, 'ladrillo', PISO);
  caja(9.8, 13.0, 0, 0.75, 1.6, 4.5, 'ladrillo', PISO);
  techo(X0, X1, -0.45, 1.6, 0.765, 'ladrillo', 0x7d4a3a);
  // light soffit under the overhang
  caja(X0 + 0.3, X1, S - 0.06, S, 0.02, 1.6, 'liso', 0xb9b5a8);

  // rear volume
  caja(5, 16, 0, 11.5, ZB, 26, 'concreto', MURO);
  caja(4.85, 16.15, 11.5, 11.75, ZB, 26.15, 'concreto', ALERO);
  techo(5, 16, ZB, 26, 11.77, 'concreto', 0x85837c);

  // projecting roof slab
  caja(0, 21.1, TOP, 14.4, -1.0, 14.15, 'concreto', ALERO);
  techo(0.25, 20.85, -0.7, 13.9, 14.42, 'concreto', 0x8b8982);
  // stair and tank housing
  caja(8.4, 12.8, 14.4, 16.15, 8.6, 12.6, 'concreto', MURO);
  caja(8.25, 12.95, 16.15, 16.3, 8.45, 12.75, 'concreto', ALERO);
  pano('frente', 9.0, 9.9, 14.42, 16.0, 8.57, 'metal', 0x6c6f6f);
  // small lamps on the eave edge
  for (const lx of [7.3, 15.8]) {
    caja(lx, lx + 0.07, 14.4, 14.75, -0.95, -0.88, 'metal', 0x333333);
    caja(lx - 0.05, lx + 0.12, 14.68, 14.8, -1.0, -0.7, 'metal', 0x333333);
  }

  // ---------- brick fin and ground floor pillars ----------
  caja(0, 0.4, 0, TOP, -0.95, 0.4, 'ladrillo', LAD);
  for (const px of [4.2, 9.35, 14.8, 20.7])
    caja(px - 0.28, px + 0.28, 0, S + 0.28, -0.4, 0.25, 'ladrillo', LAD);

  // ---------- windows ----------
  function vent(a0, a1, y0, y1, p, divs, tonos) {
    const w = a1 - a0;
    ventana('frente', a0, a1, y0, y1, p, {vidrio: VID, marco: BLANCO, grosor: 0.06, saliente: 0.06});
    const b = [0].concat(divs, [1]);
    for (let i = 0; i < b.length - 1; i++) {
      pano('frente', a0 + b[i] * w + 0.03, a0 + b[i + 1] * w - 0.03, y0 + 0.05, y1 - 0.05, p - 0.035, 'vidrio', tonos[i % tonos.length]);
      if (i > 0) caja(a0 + b[i] * w - 0.03, a0 + b[i] * w + 0.03, y0, y1, p - 0.07, p, 'metal', BLANCO);
    }
  }
  // open casement: hinged at x=a, free edge at x=b and out by d
  function hoja(a, b, y0, y1, p, d) {
    const P = (t, y) => [a + (b - a) * t, y, p - 0.05 - d * t];
    const q = (t0, t1, u0, u1, m, c) => cuad(P(t0, u0), P(t1, u0), P(t1, u1), P(t0, u1), m, c);
    q(0.12, 0.88, y0 + 0.06, y1 - 0.06, 'vidrio', 0x9aa5a8);
    q(0, 0.12, y0, y1, 'metal', BLANCO);
    q(0.88, 1, y0, y1, 'metal', BLANCO);
    q(0.12, 0.88, y0, y0 + 0.06, 'metal', BLANCO);
    q(0.12, 0.88, y1 - 0.06, y1, 'metal', BLANCO);
  }
  const CORT = 0xa9aeac, PERS = 0xb9c0c0, GRIS = 0x87908f, NEG = 0x4c575c;
  const izqT = [[PERS, PERS, PERS, PERS], [CORT, CORT, CORT, CORT], [GRIS, NEG, GRIS, GRIS], [GRIS, NEG, CORT, CORT]];
  const derT = [[GRIS, GRIS, GRIS, GRIS], [CORT, CORT, CORT, CORT], [PERS, CORT, PERS, CORT], [CORT, PERS, NEG, NEG]];
  const b1T = [[PERS], [CORT], [PERS, PERS, PERS, PERS, NEG, GRIS], [CORT, CORT, GRIS, CORT]];
  const b2T = [[GRIS, GRIS, GRIS, CORT], [CORT, CORT, NEG, NEG, CORT, CORT], [CORT, NEG, GRIS, GRIS, NEG, GRIS], [GRIS, NEG, NEG, NEG, NEG, NEG]];
  const D4 = [0.09, 0.5, 0.91];
  const DA = [0.09, 0.37, 0.45, 0.66, 0.74];
  const DB = [0.24, 0.33, 0.57, 0.66, 0.91];
  const BZ = -0.14;

  // central projecting bay
  caja(5.5, 13.8, S + 0.75, TOP, BZ, 0, 'concreto', MURO);
  caja(5.42, 13.88, S + 0.72, S + 0.82, BZ - 0.12, 0, 'liso', 0xcfccc0);
  caja(9.52, 9.8, S + 0.82, TOP, BZ - 0.09, BZ, 'concreto', PANEL);

  for (let k = 0; k < 4; k++) {
    const f = S + k * H;
    // side windows with sills
    vent(0.95, 4.4, f + 1.0, f + 2.4, 0, D4, izqT[k]);
    caja(0.88, 4.47, f + 0.93, f + 1.0, -0.1, 0, 'liso', 0x77746a);
    vent(15.2, 19.3, f + 1.0, f + 2.4, 0, D4, derT[k]);
    caja(15.13, 19.37, f + 0.93, f + 1.0, -0.1, 0, 'liso', 0x77746a);
    // bay windows
    vent(5.58, 9.5, f + 0.85, f + 2.5, BZ, DA, b1T[k]);
    vent(9.82, 13.72, f + 0.85, f + 2.5, BZ, DB, b2T[k]);
    // folded spandrel panels
    if (k > 0) {
      for (const h of [5.58, 9.82]) {
        caja(h, h + 3.9, f + 0.77, f + 0.85, BZ - 0.12, BZ, 'liso', 0x8b887b);
        if (k < 3) for (let j = 0; j < 3; j++) {
          const a = h + j * 1.3 + 0.03, b = a + 1.24;
          const y0 = f - 0.08, y1 = f + 0.77;
          cuad([a, y0, BZ - 0.02], [b, y0, BZ - 0.02], [b, y1, BZ - 0.12], [a, y1, BZ - 0.12], 'liso', PANEL);
          caja(b, b + 0.05, y0, y1, BZ - 0.1, BZ, 'liso', 0x858274);
        }
      }
    }
  }
  // casements that stand open in the photos
  hoja(0.97, 0.75, S + H + 1.02, S + H + 2.38, 0, 0.32);
  hoja(8.45, 8.3, S + H + 0.88, S + H + 2.48, BZ, 0.4);
  hoja(8.45, 8.25, S + 2 * H + 0.88, S + 2 * H + 2.48, BZ, 0.3);
  hoja(11.1, 11.35, S + 0.88, S + 2.48, BZ, 0.3);
  hoja(12.4, 12.65, S + 0.88, S + 2.48, BZ, 0.3);
  hoja(11.1, 11.35, S + 3 * H + 0.88, S + 3 * H + 2.48, BZ, 0.25);
  hoja(19.28, 19.45, S + 3 * H + 1.02, S + 3 * H + 2.38, 0, 0.35);
  hoja(15.22, 15.05, S + 1.02, S + 2.38, 0, 0.25);

  // ---------- ground floor ----------
  const G = 1.6;
  caja(X0, 9.8, 0.75, 1.7, G - 0.08, G, 'ladrillo', LAD2);
  caja(13.0, X1, 0.75, 1.7, G - 0.08, G, 'ladrillo', LAD2);
  // left shop, navy frames and white security grille
  ventana('frente', 0.45, 2.75, 1.7, 3.6, G, {vidrio: OSC, marco: NAVY, nx: 2, ny: 1});
  ventana('frente', 2.75, 4.7, 1.7, 3.6, G, {vidrio: OSC, marco: NAVY, nx: 2, ny: 1});
  for (let i = 1; i < 12; i++) caja(0.5 + i * 0.185, 0.52 + i * 0.185, 1.75, 3.5, G - 0.08, G - 0.05, 'metal', 0xb9bcc0);
  for (let i = 1; i < 6; i++) caja(0.5, 2.7, 1.75 + i * 0.3, 1.77 + i * 0.3, G - 0.08, G - 0.05, 'metal', 0xb9bcc0);
  // white door
  ventana('frente', 4.85, 5.85, 1.65, 3.6, G, {vidrio: 0x7f8782, marco: BLANCO, grosor: 0.13, nx: 1, ny: 2});
  // shop for sale
  ventana('frente', 5.95, 9.1, 1.7, 3.6, G, {vidrio: OSC, marco: BLANCO, nx: 2, ny: 1});
  aviso('frente', 6.1, 7.75, 3.08, 3.5, G - 0.09, 'SE VENDE', {fondo: 0xb8322c, tinta: 0xffffff});
  aviso('frente', 6.1, 7.75, 2.8, 3.08, G - 0.09, 'LOCAL COMERCIAL', {fondo: 0xf2f2ee, tinta: 0x222222});
  aviso('frente', 6.1, 7.75, 2.52, 2.8, G - 0.09, 'AREA DE 31.54 M2', {fondo: 0xf2f2ee, tinta: 0x222222});
  aviso('frente', 6.1, 7.75, 2.2, 2.52, G - 0.09, '3203680850', {fondo: 0xf2f2ee, tinta: 0x222222});

  // recessed building entrance
  for (let i = 0; i < 4; i++)
    caja(9.8, 13.0, 0.75, 0.75 + (i + 1) * 0.16, 2.6 + i * 0.3, 4.5, 'ladrillo', 0x54413a);
  ventana('frente', 10.0, 12.8, 1.39, 3.55, 4.5, {vidrio: 0x2a2220, marco: 0x4a2a20, nx: 4, ny: 1});
  caja(10.9, 11.4, 1.39, 3.4, 4.38, 4.5, 'liso', 0x6d3222);
  caja(11.45, 11.95, 1.39, 3.4, 4.38, 4.5, 'liso', 0x6d3222);
  caja(9.8, 13.0, S - 0.05, S, 1.6, 4.5, 'liso', 0x8c887c);
  caja(12.9, 13.05, 0.75, S, G - 0.12, G + 0.1, 'liso', 0xb9b5a8);
  caja(9.7, 9.85, 0.75, S, G - 0.12, G + 0.1, 'liso', 0xb9b5a8);

  // drugstore
  ventana('frente', 13.15, 15.9, 1.7, 3.12, G, {vidrio: 0x4d5a66, marco: BLANCO, nx: 2, ny: 1});
  ventana('frente', 15.9, 18.7, 1.7, 3.12, G, {vidrio: 0x3c464e, marco: BLANCO, nx: 2, ny: 1});
  for (let i = 1; i < 28; i++) caja(13.2 + i * 0.195, 13.22 + i * 0.195, 1.75, 3.1, G - 0.08, G - 0.05, 'metal', 0xe4e4e0);
  for (let i = 1; i < 4; i++) caja(13.2, 18.65, 1.75 + i * 0.34, 1.77 + i * 0.34, G - 0.08, G - 0.05, 'metal', 0xe4e4e0);
  caja(13.1, 18.3, 3.12, 3.62, G - 0.16, G, 'liso', 0xb23a2c);
  aviso('frente', 13.1, 14.1, 3.12, 3.62, G - 0.18, 'CD', {fondo: 0x1d3c7c, tinta: 0xffffff});
  cuad([14.1, 3.12, G - 0.18], [14.25, 3.12, G - 0.18], [14.45, 3.62, G - 0.18], [14.1, 3.62, G - 0.18], 'liso', 0xf0f0ec);
  aviso('frente', 14.5, 18.3, 3.12, 3.62, G - 0.18, 'DROGUERIA ALHAMBRA', {fondo: 0xb23a2c, tinta: 0xf5efe6});
  const L1 = 'DROGUERIA', L2 = 'PAPELERIA';
  for (let i = 0; i < 9; i++) {
    const y = 3.1 - (i + 1) * 0.15;
    aviso('frente', 14.95, 15.25, y, y + 0.15, G - 0.1, L1[i], {fondo: 0x24489a, tinta: 0xffffff});
    aviso('frente', 15.35, 15.65, y, y + 0.15, G - 0.1, L2[i], {fondo: 0x24489a, tinta: 0xffffff});
  }
  pano('frente', 13.25, 14.8, 1.76, 2.05, G - 0.1, 'liso', 0x3d79b5);
  // right hand shop door
  ventana('frente', 18.85, 19.75, 1.65, 3.6, G, {vidrio: OSC, marco: BLANCO, grosor: 0.12, nx: 1, ny: 2});
  ventana('frente', 19.8, 20.9, 1.65, 3.6, G, {vidrio: OSC, marco: BLANCO, grosor: 0.1, nx: 1, ny: 2});

  // raised landings, side stairs and railings
  function acceso(l0, l1, dir) {
    const z0 = 0.55, z1 = G - 0.08, yL = 1.65;
    caja(l0, l1, 0.75, yL, z0, z1, 'ladrillo', LAD2);
    const e = dir > 0 ? l1 : l0;
    for (let i = 0; i < 5; i++) {
      const a = e + dir * i * 0.3, b = a + dir * 0.3;
      caja(Math.min(a, b), Math.max(a, b), 0.75, yL - (i + 1) * 0.15, z0, z1, 'ladrillo', 0x5a4038);
    }
    baranda('frente', l0, l1, yL, z0 + 0.05, {alto: 0.9, color: 0xd8d8d4, cada: 0.3});
    caja(l0, l1, yL + 0.88, yL + 0.95, z0 + 0.02, z0 + 0.09, 'metal', 0x222222);
    const f = e + dir * 1.5, z = z0 + 0.05;
    cuad([e, yL + 0.86, z], [f, yL + 0.11, z], [f, yL + 0.19, z], [e, yL + 0.95, z], 'metal', 0x222222);
    for (let i = 0; i < 5; i++) {
      const c = e + dir * (i * 0.3 + 0.15), yb = yL - (i + 1) * 0.15;
      caja(c - 0.015, c + 0.015, yb, yb + 0.95, z - 0.015, z + 0.015, 'metal', 0xd8d8d4);
    }
  }
  acceso(2.9, 5.95, 1);
  acceso(18.8, 21.0, -1);

  // entrance steps from the sidewalk
  for (let i = 0; i < 4; i++)
    caja(9.0, 13.7, 0, 0.15 * (i + 1), -1.49 + i * 0.26, -0.45, 'ladrillo', i % 2 ? 0x66544a : 0x5b4a43);
  caja(8.7, 9.0, 0, 0.8, -1.49, -0.45, 'ladrillo', 0x70483a);
  caja(13.7, 14.0, 0, 0.8, -1.49, -0.45, 'ladrillo', 0x70483a);

  // ---------- left side: blank gable with the shop's side window ----------
  ventana('izq', 1.9, 4.6, 1.7, 3.5, X0, {vidrio: OSC, marco: NAVY, nx: 3, ny: 1});
  pano('izq', 1.7, 4.8, 0.02, 1.65, X0 - 0.02, 'ladrillo', LAD2);
  for (let i = 1; i < 14; i++) caja(0.03, 0.06, 1.75, 3.45, 1.9 + i * 0.19, 1.92 + i * 0.19, 'metal', 0xc8c8c4);
  caja(0.03, 0.06, 2.55, 2.58, 1.95, 4.55, 'metal', 0xc8c8c4);

  // ---------- back and rear volume ----------
  const op = {vidrio: VID, marco: BLANCO, nx: 3, ny: 1};
  for (let k = 0; k < 4; k++) {
    const y = S + k * H + 1.0;
    ventana('fondo', 1.0, 4.1, y, y + 1.4, ZB, op);
    ventana('fondo', 16.9, 20.0, y, y + 1.4, ZB, op);
    if (k < 3) {
      ventana('fondo', 5.8, 9.4, y, y + 1.4, 26, op);
      ventana('fondo', 11.6, 15.2, y, y + 1.4, 26, op);
      for (const z of [16, 21.2]) {
        ventana('izq', z, z + 2.8, y, y + 1.4, 5, op);
        ventana('der', z, z + 2.8, y, y + 1.4, 16, op);
      }
    }
  }
  ventana('fondo', 5.8, 9.4, 1.2, 2.8, 26, op);
  ventana('fondo', 11.6, 15.2, 1.2, 2.8, 26, op);
  pano('fondo', 10.0, 11.0, 0.02, 2.2, 26.02, 'metal', 0x5d5f5e);
  ventana('fondo', 1.0, 4.1, 1.2, 2.8, ZB, op);
  ventana('fondo', 16.9, 20.0, 1.2, 2.8, ZB, op);
}
