export const medidas = { ancho: 10, fondo: 15, alto: 8.65 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BEIGE = 0xc9b797, BEIGE2 = 0xb8a585, LADR = 0xb08a62, OSC = 0x2b2a2c, MARCO = 0x25211f,
        VID = 0x2c3038, GRANATE = 0x6b2433, ROSA = 0xe58bb4, ROSA2 = 0xb83c78, TEJA = 0xb59468, VERDE = 0x3a3f38;
  const F = 0.2, R = 0.5; // front plane and recessed window plane

  // ---- main volumes (L-shaped plan) ----
  caja(0, 10, 0, 6.2, R, 9.9, 'liso', BEIGE);
  caja(5.2, 10, 0, 6.2, 9.9, 14.9, 'liso', BEIGE);

  // ---- front skin, leaving the window strip recessed ----
  caja(0, 10, 0, 3.9, F, R, 'concreto', BEIGE);
  caja(0, 10, 5.35, 6.1, F, R, 'concreto', BEIGE);
  caja(0, 0.15, 3.9, 5.35, F, R, 'concreto', BEIGE);
  caja(9.4, 10, 3.9, 5.35, F, R, 'concreto', BEIGE);
  caja(0.1, 9.45, 3.82, 3.9, F - 0.06, R, 'concreto', BEIGE2);

  // ---- brick parapet and roof terrace ----
  caja(0, 10, 6.1, 7.0, F, 0.45, 'ladrillo', LADR);
  caja(0, 10, 7.0, 7.06, F - 0.03, 0.48, 'concreto', 0xa08a6c);
  caja(0, 0.2, 6.2, 7.0, 0.45, 9.9, 'ladrillo', LADR);
  caja(9.8, 10, 6.2, 7.0, 0.45, 14.9, 'ladrillo', LADR);
  caja(0.2, 5.4, 6.2, 7.0, 9.7, 9.9, 'ladrillo', LADR);
  caja(5.2, 5.4, 6.2, 7.0, 9.9, 14.9, 'ladrillo', LADR);
  caja(5.4, 9.8, 6.2, 7.0, 14.7, 14.9, 'ladrillo', LADR);
  techo(0.2, 9.8, 0.45, 9.7, 6.22, 'concreto', 0x8f8a80);
  techo(5.4, 9.8, 9.7, 14.7, 6.22, 'concreto', 0x8f8a80);
  caja(0.2, 9.8, 6.2, 6.95, 0.45, 0.95, 'concreto', 0x7a6a55); // long planter
  baranda('frente', 0.1, 9.9, 7.06, 0.4, {alto: 0.6, color: VERDE, cada: 0.16});

  // set-back rooftop volume with a low pitched roof
  caja(5.4, 9.7, 6.2, 8.0, 5, 12, 'liso', 0xbfae90);
  inclinado(5.25, 9.85, 7.98, 4.8, 8.6, 8.5, 'liso', TEJA);
  inclinado(5.25, 9.85, 8.6, 8.5, 7.98, 12.2, 'liso', TEJA);
  for (const x of [5.4, 9.7])
    cuad([x, 8, 5], [x, 8.58, 8.5], [x, 8, 12], [x, 8, 8.5], 'liso', 0xbfae90);
  ventana('frente', 5.9, 9.2, 6.5, 7.7, 5, {vidrio: VID, marco: MARCO, nx: 4});

  // ---- first-floor window strip ----
  function persiana(a0, a1){
    pano('frente', a0, a1, 3.9, 5.35, R - 0.02, 'liso', 0x1e211d);
    caja(a0, a0 + 0.05, 3.9, 5.35, R - 0.1, R, 'liso', 0x39392f);
    caja(a1 - 0.05, a1, 3.9, 5.35, R - 0.1, R, 'liso', 0x39392f);
    for (let i = 0; i < 14; i++)
      caja(a0 + 0.05, a1 - 0.05, 3.94 + i * 0.1, 3.99 + i * 0.1, R - 0.08, R, 'liso', 0x4a4b3e);
  }
  const op = {vidrio: VID, marco: MARCO, grosor: 0.06};
  persiana(0.15, 0.5);
  ventana('frente', 0.5, 1.35, 3.9, 5.35, R, op);
  ventana('frente', 1.35, 2.3, 3.9, 5.35, R, op);
  ventana('frente', 2.3, 2.65, 3.9, 5.35, R, op);
  ventana('frente', 2.65, 3.2, 3.9, 5.35, R, op);
  persiana(3.2, 3.65);
  ventana('frente', 3.65, 4.6, 3.9, 5.35, R, op);
  ventana('frente', 4.6, 5.55, 3.9, 5.35, R, op);
  ventana('frente', 5.55, 5.95, 3.9, 5.35, R, op);
  persiana(5.95, 6.4);
  ventana('frente', 6.4, 7.35, 3.9, 5.35, R, op);
  ventana('frente', 7.35, 8.3, 3.9, 5.35, R, op);
  ventana('frente', 8.3, 8.95, 3.9, 5.35, R, op);
  persiana(8.95, 9.4);

  // ---- ground floor: projecting box with the pink lips mural ----
  caja(0, 4.1, 0, 2.85, -0.85, F, 'liso', GRANATE);
  caja(0, 4.15, 2.85, 2.95, -0.92, F, 'liso', OSC);
  pano('frente', 0.7, 4.0, 0.3, 2.78, -0.875, 'liso', ROSA);
  rejilla(0.75, 3.95, 0.35, 2.73, 6, 6, (a0, a1, y0, y1) => {
    const m = (a0 + a1) / 2, h = (y0 + y1) / 2, w = (a1 - a0) * 0.42, k = (y1 - y0) * 0.33;
    cuad([m - w, h, -0.89], [m - w * 0.3, h + k, -0.89], [m + w * 0.3, h + k, -0.89], [m + w, h, -0.89], 'liso', ROSA2);
    cuad([m - w, h, -0.89], [m - w * 0.4, h - k, -0.89], [m + w * 0.4, h - k, -0.89], [m + w, h, -0.89], 'liso', 0xcf5a92);
    pano('frente', m - w * 0.55, m + w * 0.55, h - 0.02, h + 0.03, -0.9, 'liso', 0xf6d3e2);
  }, {margenX: 0.03, margenY: 0.03});

  // ---- dark entrance canopy with big planters ----
  caja(3.7, 8.9, 2.95, 3.2, -1.1, F, 'liso', OSC);
  for (const x of [4.2, 5.0, 6.0, 6.8, 7.7]) {
    caja(x, x + 0.5, 3.2, 3.3, -0.75, -0.25, 'concreto', 0xa3927a);
    caja(x - 0.06, x + 0.56, 3.3, 3.72, -0.81, -0.19, 'concreto', 0xb9a88f);
    caja(x - 0.1, x + 0.6, 3.72, 3.8, -0.85, -0.15, 'concreto', 0xc4b499);
  }

  // entrance under the canopy
  const L = [['CHI', 0xe0347c], ['QUI', 0xf0a020], ['TA', 0xe0347c]];
  L.forEach((l, i) => aviso('frente', 4.3, 4.95, 2.05 - i * 0.4, 2.45 - i * 0.4, F - 0.03, l[0], {fondo: BEIGE, tinta: l[1]}));
  ventana('frente', 5.3, 6.2, 0.05, 2.5, F, {vidrio: VID, marco: MARCO, ny: 2});
  ventana('frente', 6.2, 7.1, 0.05, 2.5, F, {vidrio: VID, marco: MARCO, ny: 2});
  ventana('frente', 7.6, 9.5, 0.9, 2.5, F, {vidrio: VID, marco: MARCO, nx: 3});

  // ---- front low wall, bars and gate ----
  const Z0 = -1.4, Z1 = -1.22;
  caja(0, 6.8, 0, 1.05, Z0, Z1, 'liso', OSC);
  caja(7.8, 10, 0, 1.05, Z0, Z1, 'liso', OSC);
  caja(0, 0.15, 0, 1.05, Z1, -0.85, 'liso', OSC);
  caja(9.85, 10, 0, 1.05, Z1, F, 'liso', OSC);
  const bar = {alto: 1.05, color: 0x1b1b1d, cada: 0.15};
  baranda('frente', 0.05, 6.8, 1.05, -1.3, bar);
  baranda('frente', 7.8, 9.95, 1.05, -1.3, bar);
  caja(6.75, 6.83, 0, 2.2, -1.36, -1.26, 'metal', 0x1b1b1d);
  caja(7.77, 7.85, 0, 2.2, -1.36, -1.26, 'metal', 0x1b1b1d);
  baranda('frente', 6.83, 7.77, 0, -1.3, {alto: 2.15, color: 0x1b1b1d, cada: 0.13});
  caja(6.83, 7.77, 1.0, 1.06, -1.33, -1.27, 'metal', 0x1b1b1d);

  // ---- round CHIQUITA sign on its post ----
  const cx = 4.7, cy = 3.35, r = 0.5, zf = -1.42, zb = -1.24, N = 24;
  caja(cx - 0.05, cx + 0.05, 0, cy, -1.3, -1.2, 'metal', 0x1b1b1d);
  const P = (i, z) => {
    const a = i * 2 * Math.PI / N;
    return [cx + r * Math.cos(a), cy + r * Math.sin(a), z];
  };
  for (let i = 0; i < N; i++)
    cuad(P(i, zf), P(i + 1, zf), P(i + 1, zb), P(i, zb), 'liso', 0xd94f86);
  for (let i = 0; i < N; i += 2) {
    cuad([cx, cy, zf], P(i, zf), P(i + 1, zf), P(i + 2, zf), 'liso', 0xf4f0ec);
    cuad([cx, cy, zb], P(i, zb), P(i + 1, zb), P(i + 2, zb), 'liso', 0xf4f0ec);
  }
  const tintas = [0xe0347c, 0x2f9fc4, 0xe8542f];
  ['CHI', 'QUI', 'TA'].forEach((t, i) =>
    aviso('frente', cx - 0.31, cx + 0.31, cy + 0.12 - i * 0.24, cy + 0.36 - i * 0.24, zf - 0.015, t, {fondo: 0xf4f0ec, tinta: tintas[i]}));

  // ---- back facades (inferred) ----
  for (const y of [0.9, 3.9]) {
    ventana('fondo', 0.8, 2.2, y, y + 1.4, 9.9, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('fondo', 3.0, 4.4, y, y + 1.4, 9.9, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('fondo', 5.9, 7.3, y, y + 1.4, 14.9, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('izq', 11.2, 13.4, y, y + 1.4, 5.2, {vidrio: VID, marco: MARCO, nx: 3});
  }
  ventana('fondo', 8.1, 9.4, 3.9, 5.3, 14.9, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 8.2, 9.2, 0.05, 2.3, 14.9, {vidrio: VID, marco: MARCO});
}
