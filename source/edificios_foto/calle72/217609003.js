export const medidas = { ancho: 12.7, fondo: 27.8, alto: 13.5 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x9e5b41, LAD2 = 0x8a4e39, BLANCO = 0xd6d2c8, NEGRO = 0x1f2124,
        NARANJA = 0xc65a26, VID = 0x46525a, VIDOSC = 0x2c363c, CORTINA = 0xbfc6ca, GRIS = 0x8d8b86;
  const L = 0.1, R = 12.42, F = 0.55, WR = 10.2, ZB = 17, TOP = 13.0, DECK = 12.6;
  const pisos = [[4.35, 6.0], [7.2, 8.9], [10.05, 11.7]];

  // ---------- Ground floor, set back under the brick body ----------
  caja(0.5, R, 0, 3.1, 0.55, ZB, 'liso', 0x55534f);
  caja(0.5, R, 0, 0.18, 0.42, 0.55, 'concreto', 0x6d6b67);
  caja(L, R, 3.1, 3.22, 0.02, ZB, 'liso', BLANCO);
  caja(0.5, R, 2.85, 3.1, 0.45, 0.55, 'liso', 0x3a3a3b);

  // dark pillars between the three shop bays
  const pil = [[0.5, 0.85], [4.1, 4.45], [7.95, 8.3], [12.07, R]];
  pil.forEach((q, i) => {
    caja(q[0], q[1], 0, 3.1, 0.25, 0.55, 'liso', NEGRO);
    aviso('frente', q[0] + 0.04, q[1] - 0.04, 2.72, 2.94, 0.235, ['13-28', '13-32', '13-34', '13-40'][i], {fondo: 0x1f2124, tinta: 0xe8e4d8});
  });
  pano('frente', 4.16, 4.38, 0.7, 1.5, 0.235, 'liso', 0x39443f);
  pano('frente', 8.01, 8.24, 0.5, 2.3, 0.235, 'liso', 0x2f6157);

  // glazed shopfronts
  for (let i = 0; i < 3; i++) {
    const a = pil[i][1], b = pil[i + 1][0];
    ventana('frente', a, b, 0.18, 2.85, 0.55, {vidrio: VIDOSC, marco: NEGRO, grosor: 0.07, nx: 3});
  }
  // double door in the middle bay
  caja(5.55, 6.85, 0.18, 2.4, 0.46, 0.55, 'metal', NEGRO);
  ventana('frente', 5.6, 6.2, 0.2, 2.35, 0.46, {vidrio: VID, marco: 0x34373a, grosor: 0.06});
  ventana('frente', 6.2, 6.8, 0.2, 2.35, 0.46, {vidrio: VID, marco: 0x34373a, grosor: 0.06});
  caja(6.1, 6.13, 0.95, 1.45, 0.36, 0.46, 'metal', 0xb5b5b5);
  caja(6.27, 6.3, 0.95, 1.45, 0.36, 0.46, 'metal', 0xb5b5b5);
  // shop banners
  caja(1.65, 3.85, 1.4, 2.4, 0.44, 0.55, 'liso', 0xeeeae4);
  aviso('frente', 1.67, 3.83, 1.42, 2.38, 0.43, 'INSCRIPCIONES', {fondo: 0xeeeae4, tinta: 0xc23a2c});
  caja(9.0, 10.3, 0.9, 2.5, 0.44, 0.55, 'liso', 0xeeeae4);
  aviso('frente', 9.02, 10.28, 1.72, 2.48, 0.43, 'KUEPA', {fondo: 0xeeeae4, tinta: 0xc23a2c});
  aviso('frente', 9.02, 10.28, 0.92, 1.7, 0.43, 'INSCRIPCIONES', {fondo: 0xc23a2c, tinta: 0xffffff});

  // ---------- Upper brick body ----------
  caja(0.5, R, 3.22, DECK, 0.6, ZB, 'ladrillo', LAD);
  // left side skin, leaving real recesses for the tall slots
  const S0 = 7.2, S1 = 8.4;
  caja(L, 0.5, 3.22, DECK, 0.6, S0, 'ladrillo', LAD);
  caja(L, 0.5, 3.22, DECK, S1, ZB, 'ladrillo', LAD);
  const slots = [[3.75, 6.05], [6.65, 8.95], [9.5, 11.75]];
  let ys = 3.22;
  slots.forEach(s => {
    caja(L, 0.5, ys, s[0], S0, S1, 'ladrillo', LAD);
    ventana('izq', S0 + 0.03, S1 - 0.03, s[0], s[1], 0.5, {vidrio: VIDOSC, marco: NEGRO, ny: 2});
    ys = s[1];
  });
  caja(L, 0.5, ys, DECK, S0, S1, 'ladrillo', LAD);
  // small side windows
  pisos.forEach(p => {
    ventana('izq', 11.0, 12.5, p[0] + 0.35, p[1] - 0.1, L, {vidrio: VID, marco: NEGRO, nx: 2});
    caja(L - 0.04, L + 0.05, p[0] + 0.25, p[0] + 0.35, 10.95, 12.55, 'concreto', GRIS);
  });

  // projecting front: brick bands and solid right pier
  caja(WR, R, 3.22, TOP, 0, 0.6, 'ladrillo', LAD);
  const bandas = [[3.22, 4.35], [6.0, 7.2], [8.9, 10.05], [11.7, TOP]];
  bandas.forEach(b => caja(F, WR, b[0], b[1], 0, 0.6, 'ladrillo', LAD));

  // ---------- Ribbon windows ----------
  // [start, end, type] : g wide pane, n narrow sash, c dark column
  const ritmo = [
    [0, 0.17, 'g'], [0.17, 0.205, 'n'], [0.205, 0.35, 'g'], [0.35, 0.385, 'n'],
    [0.385, 0.415, 'c'], [0.415, 0.46, 'n'], [0.46, 0.61, 'g'], [0.61, 0.645, 'n'],
    [0.645, 0.785, 'g'], [0.785, 0.825, 'c'], [0.825, 0.96, 'g'], [0.96, 1, 'n']
  ];
  const tonos = [
    [CORTINA, CORTINA, VID, VID, 0x6f7b81],
    [0x7f8a8f, 0x7f8a8f, 0x77838a, 0x77838a, 0x7f8a8f],
    [0x9aa4a9, VID, CORTINA, VID, VID]
  ];
  const X0 = 0.65, ZW = 0.14, AN = WR - X0;

  const hoja = (x, y0, y1) => { // sash standing open towards the street
    const x1 = x + 0.14, z0 = ZW - 0.03, z1 = -0.4;
    const px = t => x + (x1 - x) * t, pz = t => z0 + (z1 - z0) * t;
    const q = (t0, t1, b0, b1, m, c) => cuad([px(t0), b0, pz(t0)], [px(t1), b0, pz(t1)], [px(t1), b1, pz(t1)], [px(t0), b1, pz(t0)], m, c);
    q(0, 0.12, y0, y1, 'metal', NEGRO);
    q(0.88, 1, y0, y1, 'metal', NEGRO);
    q(0.12, 0.88, y0, y0 + 0.07, 'metal', NEGRO);
    q(0.12, 0.88, y1 - 0.07, y1, 'metal', NEGRO);
    q(0.12, 0.88, y0 + 0.07, y1 - 0.07, 'vidrio', 0x7d8a90);
  };

  const disco = (x, y, r, z, c) => { // hexagonal sticker
    const h = r * 0.866;
    cuad([x - r, y, z], [x - r / 2, y - h, z], [x + r / 2, y - h, z], [x + r, y, z], 'liso', c);
    cuad([x - r, y, z], [x + r, y, z], [x + r / 2, y + h, z], [x - r / 2, y + h, z], 'liso', c);
  };

  pisos.forEach((p, f) => {
    const y0 = p[0], y1 = p[1];
    caja(X0, WR, y0, y1, ZW, 0.6, 'metal', NEGRO);
    let g = 0;
    ritmo.forEach(m => {
      const a = X0 + m[0] * AN, b = X0 + m[1] * AN;
      if (m[2] === 'c') {
        caja(a, b, y0, y1, 0.05, ZW, 'metal', NEGRO);
        return;
      }
      let col = VIDOSC;
      if (m[2] === 'g') { col = tonos[f][g]; }
      ventana('frente', a, b, y0 + 0.06, y1 - 0.1, ZW, {vidrio: col, marco: NEGRO, grosor: m[2] === 'g' ? 0.06 : 0.045});
      if (m[2] === 'g') {
        // round paper decorations stuck on the glass
        const deco = f === 1 || (f === 0 && (g === 0 || g === 1 || g === 4));
        if (deco) {
          const cx = (a + b) / 2, cy = y0 + 0.85;
          const pts = [[-0.42, -0.12, 0.13], [-0.2, 0.2, 0.15], [0.12, 0.32, 0.12], [0.4, 0.12, 0.14],
                       [0.08, -0.05, 0.13], [-0.14, -0.35, 0.11], [0.34, -0.28, 0.12]];
          pts.forEach(d => {
            disco(cx + d[0], cy + d[1], d[2], ZW - 0.03, 0xd9dcda);
            disco(cx + d[0], cy + d[1], d[2] * 0.5, ZW - 0.04, 0x737d82);
          });
        }
        g++;
      }
    });
    // glazing turns the left corner
    ventana('izq', ZW + 0.02, 0.58, y0 + 0.06, y1 - 0.1, X0, {vidrio: VID, marco: NEGRO, grosor: 0.05});
    // white lintel and dark sill, both wrapping the corner
    caja(F - 0.08, WR + 0.03, y1 - 0.06, y1 + 0.08, -0.1, 0.6, 'liso', BLANCO);
    caja(F - 0.04, WR + 0.03, y0 - 0.05, y0 + 0.04, -0.05, 0.6, 'metal', 0x2a2a2b);
  });
  // open sashes
  [0.205, 0.385, 0.645, 0.985].forEach(t => hoja(X0 + t * AN, 7.28, 8.8));
  hoja(X0 + 0.62 * AN, 4.43, 5.9);
  hoja(X0 + 0.62 * AN, 10.13, 11.6);

  // ---------- Orange fascia sign ----------
  caja(0.48, 11.2, 11.86, 12.84, -0.14, 0.0, 'metal', NARANJA);
  caja(0.48, F, 11.86, 12.84, 0.0, 0.6, 'metal', NARANJA);
  aviso('frente', 1.2, 3.5, 11.95, 12.75, -0.155, 'kuepa', {fondo: NARANJA, tinta: 0xf4f1ec});
  aviso('frente', 3.6, 7.9, 12.1, 12.6, -0.155, '· Educación para toda la vida', {fondo: NARANJA, tinta: 0xf0d9c8});

  // floodlights over the sign
  [1.9, 7.5].forEach(x => {
    caja(x - 0.025, x + 0.025, 12.9, 13.32, 0.05, 0.1, 'metal', NEGRO);
    caja(x - 0.025, x + 0.025, 13.27, 13.32, -0.5, 0.1, 'metal', NEGRO);
    caja(x - 0.2, x + 0.2, 13.25, 13.42, -0.68, -0.42, 'metal', 0x2b2d30);
  });

  // ---------- Parapet, roof ----------
  caja(L, F, DECK, 12.8, 0.6, 0.8, 'ladrillo', LAD);
  caja(F, R, DECK, TOP, 0.6, 0.8, 'ladrillo', LAD);
  caja(L, L + 0.2, DECK, 12.8, 0.8, ZB, 'ladrillo', LAD);
  caja(R - 0.2, R, DECK, TOP, 0.8, ZB, 'ladrillo', LAD);
  caja(L + 0.2, R - 0.2, DECK, 12.8, ZB - 0.2, ZB, 'ladrillo', LAD);
  caja(F, R, TOP, TOP + 0.04, 0, 0.8, 'concreto', 0x8f6a5a);
  techo(L + 0.2, R - 0.2, 0.8, ZB - 0.2, DECK + 0.02, 'concreto', 0x85827c);
  caja(5.2, 7.4, DECK, 12.95, 8.5, 11, 'concreto', GRIS);
  techo(5.3, 7.3, 8.6, 10.9, 12.97, 'vidrio', 0x5d6c74);

  // side lamps near the roof edge
  [1.2, 15.8].forEach(z => caja(0.01, L, 12.0, 12.15, z, z + 0.45, 'metal', NEGRO));

  // ---------- Left side: hanging sign and entrance gate ----------
  caja(0.04, L, 3.0, 3.85, 0.8, 2.8, 'metal', 0xd45a1e);
  aviso('izq', 0.82, 2.78, 3.02, 3.83, 0.03, 'kuepa', {fondo: 0xd45a1e, tinta: 0xffffff});
  caja(0.44, 0.5, 0, 2.6, 1.2, 4.0, 'metal', 0x2a2827);
  for (let i = 0; i < 14; i++) {
    const z = 1.25 + i * 0.2;
    caja(0.4, 0.44, 0.05, 2.55, z, z + 0.07, 'metal', 0x443f3b);
  }
  [6, 9.5, 13].forEach(z => ventana('izq', z, z + 1.4, 1.5, 2.5, 0.5, {vidrio: VIDOSC, marco: NEGRO, nx: 2}));

  // ---------- Back facade and low rear volume ----------
  pisos.forEach(p => {
    rejilla(0.8, 11.8, p[0], p[1], 4, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: VID, marco: NEGRO, nx: 3});
      caja(a0 - 0.05, a1 + 0.05, y0 - 0.1, y0, ZB, ZB + 0.08, 'concreto', GRIS);
    }, {margenX: 0.35, margenY: 0.1});
  });
  caja(0.25, 12.28, 0, 3.1, ZB, 24.9, 'ladrillo', LAD2);
  caja(0.25, 12.28, 3.1, 3.25, ZB, 24.9, 'concreto', GRIS);
  ventana('fondo', 1.5, 4.5, 1.0, 2.5, 24.9, {vidrio: VID, marco: NEGRO, nx: 3});
  ventana('fondo', 7.8, 10.8, 1.0, 2.5, 24.9, {vidrio: VID, marco: NEGRO, nx: 3});
  caja(5.6, 6.6, 0, 2.2, 24.9, 24.95, 'metal', 0x3a3a3b);
}
