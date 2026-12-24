export const medidas = { ancho: 9.2, fondo: 15.6, alto: 7.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const M = 0xd0b176, M2 = 0xdabd84, CORN = 0xb5975c, NEGRO = 0x1d1d1f, REJA = 0xb9bab6;
  const SIDE = 0xb9a378, TEJA = 0x8f8e89, VID = 0x2b3238;
  const F = 0.4, R = 0.62, X = 9.1;

  // ---------- massing ----------
  caja(0, 9.0, 0, 5.6, 1.6, 10.6, 'concreto', SIDE);
  caja(9.0, X, 0, 5.6, 1.6, 5.0, 'concreto', SIDE);
  caja(0, 5.2, 0, 5.3, 10.6, 15.6, 'concreto', SIDE);
  // band behind the facade, open at the garage recess
  caja(0, X, 2.95, 5.6, R, 1.6, 'liso', M);
  caja(0, 0.15, 0, 2.95, R, 1.6, 'liso', M);
  caja(2.77, X, 0, 2.95, R, 1.6, 'liso', M);

  // ---------- facade skin with real openings ----------
  const muro = (a, b, c, d) => caja(a, b, c, d, F, R, 'liso', M);
  muro(0, X, 2.95, 4.38);
  muro(0, X, 5.48, 5.95);
  muro(0, 0.68, 4.38, 5.48);
  muro(3.43, 5.8, 4.38, 5.48);
  muro(8.48, X, 4.38, 5.48);
  muro(0, 0.15, 0, 2.95);
  muro(2.77, 4.17, 0, 2.95);
  muro(5.44, 5.87, 0, 2.95);
  muro(8.85, X, 0, 2.95);
  muro(5.87, 8.85, 0, 0.7);
  muro(4.17, 5.44, 2.72, 2.95);

  // cornice, central and end pilasters
  caja(0, X, 5.84, 6.0, F - 0.12, R + 0.05, 'liso', CORN);
  caja(0, X, 5.76, 5.84, F - 0.06, F, 'liso', M2);
  caja(3.9, 4.14, 2.95, 5.76, F - 0.07, F, 'liso', M2);
  caja(8.95, X, 0, 5.76, F - 0.05, F, 'liso', M2);

  // sloping wing wall at the left end of the ground floor
  caja(0, 0.16, 0, 2.35, 0.02, F, 'liso', M2);
  inclinado(0, 0.16, 2.35, 0.02, 2.95, F, 'liso', M2);
  cuad([0, 2.35, 0.02], [0, 2.35, F], [0, 2.95, F], [0, 2.95, F], 'liso', M2);
  cuad([0.16, 2.35, 0.02], [0.16, 2.35, F], [0.16, 2.95, F], [0.16, 2.95, F], 'liso', M2);

  // ---------- upper windows: narrow / wide / narrow, with security bars ----------
  const alta = (a, b) => {
    const y0 = 4.38, y1 = 5.48, w = b - a;
    const c = [a, a + w * 0.2, a + w * 0.8, b];
    for (let i = 0; i < 3; i++) {
      ventana('frente', c[i], c[i + 1], y0, y1, R, {vidrio: VID, marco: NEGRO, grosor: 0.06, saliente: 0.07});
      caja(c[i], c[i + 1], y1 - 0.32, y1 - 0.27, R - 0.07, R, 'metal', NEGRO);
    }
    const n = 15, s = w / n;
    for (let i = 0; i < n; i++) {
      if (i > 0) caja(a + i * s - 0.009, a + i * s + 0.009, y0, y1, R - 0.1, R - 0.075, 'metal', REJA);
      const h = i % 2 ? [0.2, 0.72] : [0.42, 0.95];
      for (const k of h)
        pano('frente', a + i * s, a + (i + 1) * s, y0 + k, y0 + k + 0.018, R - 0.09, 'metal', REJA);
    }
    pano('frente', a, b, y0 + 0.06, y0 + 0.08, R - 0.09, 'metal', REJA);
    pano('frente', a, b, y1 - 0.08, y1 - 0.06, R - 0.09, 'metal', REJA);
  };
  alta(0.68, 3.43);
  alta(5.8, 8.48);

  // ---------- ground floor ----------
  // recessed garage / entrance on the left
  pano('frente', 0.15, 2.77, 0, 2.95, 1.59, 'liso', 0x25211e);
  ventana('frente', 0.2, 1.85, 0.05, 2.8, 1.58, {vidrio: 0x20262a, marco: NEGRO, nx: 6, ny: 3});
  ventana('frente', 1.85, 2.72, 0.05, 2.8, 1.58, {vidrio: 0x262c30, marco: NEGRO, nx: 3, ny: 2});
  caja(0.15, 2.77, 2.83, 2.95, F + 0.04, F + 0.14, 'metal', NEGRO);

  // frosted glass door with dark side strip
  ventana('frente', 4.17, 5.24, 0.06, 2.72, R, {vidrio: 0x74868a, marco: NEGRO, grosor: 0.08});
  caja(5.24, 5.44, 0, 2.72, R - 0.08, R, 'metal', NEGRO);
  caja(4.17, 5.44, 0, 0.06, F, R, 'concreto', 0x8b867c);
  caja(5.08, 5.12, 1.0, 1.4, R - 0.12, R, 'metal', 0xb8b8b8);
  aviso('frente', 4.88, 5.14, 2.18, 2.46, R - 0.075, 'd|s', {fondo: 0x111111, tinta: 0xe9dfc0});

  // signs
  caja(4.72, 5.36, 2.71, 3.03, F - 0.03, F, 'liso', 0xd8bd55);
  aviso('frente', 4.72, 5.36, 2.71, 3.03, F - 0.035, 'CERCA ELECTRICA', {fondo: 0xdcc25c, tinta: 0x2a2212});
  aviso('frente', 5.52, 5.8, 2.68, 2.83, F - 0.012, '79-63', {fondo: 0xe8ebec, tinta: 0x1c2a48});

  // large steel-grid window: dark / pale / dark panes
  ventana('frente', 5.87, 6.77, 0.7, 2.95, R, {vidrio: 0x4b5254, marco: NEGRO, grosor: 0.05, nx: 3, ny: 9});
  ventana('frente', 6.77, 8.15, 0.7, 2.95, R, {vidrio: 0xc9cdca, marco: NEGRO, grosor: 0.05, nx: 5, ny: 9});
  ventana('frente', 8.15, 8.85, 0.7, 2.95, R, {vidrio: 0x434a4d, marco: NEGRO, grosor: 0.05, nx: 3, ny: 9});
  caja(5.87, 8.85, 0.66, 0.72, F - 0.04, R, 'liso', M2);

  // security camera and small lamp under the right window
  caja(7.88, 7.94, 5.56, 5.72, F - 0.1, F, 'metal', 0xd9d9d6);
  caja(7.82, 8.02, 5.58, 5.66, F - 0.26, F - 0.08, 'metal', 0xe6e6e2);
  caja(6.38, 6.44, 4.18, 4.38, F - 0.06, F, 'metal', 0xc9c4b6);

  // ---------- roof: parapets and low fibre-cement pitches ----------
  caja(0, 0.15, 5.6, 5.95, R, 10.6, 'concreto', SIDE);
  caja(8.85, 9.0, 5.6, 5.95, R, 10.6, 'concreto', SIDE);
  caja(0.15, 8.85, 5.6, 5.75, 10.45, 10.6, 'concreto', SIDE);
  techo(0.15, 8.85, R, 10.45, 5.605, 'concreto', 0x85837d);
  inclinado(0.15, 8.85, 5.63, R, 5.93, 5.5, 'concreto', TEJA);
  inclinado(0.15, 8.85, 5.93, 5.5, 5.63, 10.45, 'concreto', TEJA);
  for (let i = 1; i < 9; i++) {
    const x = 0.15 + i * 8.7 / 9;
    inclinado(x - 0.02, x + 0.02, 5.64, R, 5.94, 5.5, 'concreto', 0x74736f);
    inclinado(x - 0.02, x + 0.02, 5.94, 5.5, 5.64, 10.45, 'concreto', 0x74736f);
  }
  caja(0, 0.15, 5.3, 5.5, 10.6, 15.6, 'concreto', SIDE);
  caja(5.05, 5.2, 5.3, 5.5, 10.6, 15.6, 'concreto', SIDE);
  caja(0.15, 5.05, 5.3, 5.5, 15.45, 15.6, 'concreto', SIDE);
  techo(0.15, 5.05, 10.6, 15.45, 5.31, 'concreto', TEJA);

  // ---------- razor wire coil and electric fence ----------
  const ZW = 0.5, ALAMBRE = 0x9a9c9e;
  const seg = 12, rad = 0.27, t = 0.009;
  for (let i = 0; i < 27; i++) {
    const cx = 0.36 + i * 0.322, dir = i % 2 ? 1 : -1;
    const P = (k, r) => {
      const a = k * 2 * Math.PI / seg;
      return [cx + r * Math.cos(a), 6.265 + r * Math.sin(a), ZW + dir * 0.1 * Math.cos(a)];
    };
    for (let k = 0; k < seg; k++)
      cuad(P(k, rad - t), P(k, rad + t), P(k + 1, rad + t), P(k + 1, rad - t), 'metal', ALAMBRE);
  }
  for (const x of [0.6, 8.6]) {
    caja(x - 0.02, x + 0.02, 5.95, 7.0, ZW - 0.02, ZW + 0.02, 'metal', 0x2c2c2e);
    for (let k = 0; k < 5; k++)
      caja(x - 0.05, x + 0.05, 6.2 + k * 0.17, 6.24 + k * 0.17, ZW - 0.03, ZW + 0.03, 'liso', 0x18181a);
  }
  for (let k = 0; k < 5; k++)
    caja(0.6, 8.6, 6.215 + k * 0.17, 6.223 + k * 0.17, ZW - 0.004, ZW + 0.004, 'metal', 0x55575a);
  // leaning brace at the left end
  cuad([0.12, 5.98, ZW], [0.17, 5.98, ZW], [0.62, 6.95, ZW], [0.58, 6.95, ZW], 'metal', 0x3a3a3c);
  // yellow warning plate
  caja(4.87, 4.9, 5.95, 6.5, ZW - 0.12, ZW - 0.09, 'metal', 0x4a4a4a);
  caja(4.74, 5.03, 6.28, 6.48, ZW - 0.15, ZW - 0.12, 'liso', 0xd2ac2c);

  // ---------- rear faces (inferred) ----------
  for (const y of [0.95, 3.75]) {
    ventana('fondo', 0.7, 2.1, y, y + 1.2, 15.6, {vidrio: VID, marco: NEGRO, nx: 3});
    ventana('fondo', 3.0, 4.4, y, y + 1.2, 15.6, {vidrio: VID, marco: NEGRO, nx: 3});
    ventana('fondo', 6.1, 8.1, y, y + 1.2, 10.6, {vidrio: VID, marco: NEGRO, nx: 4});
    ventana('der', 12.2, 13.8, y, y + 1.2, 5.2, {vidrio: VID, marco: NEGRO, nx: 3});
  }
  caja(0, 9.0, 2.85, 2.97, 10.6, 10.63, 'liso', CORN);
}
