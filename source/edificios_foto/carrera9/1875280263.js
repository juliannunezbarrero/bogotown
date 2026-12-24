export const medidas = { ancho: 9.5, fondo: 8.5, alto: 8.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x9c5442, BR2 = 0x8a4a3a, OSC = 0x2b2b30, TEJA = 0x7d3a30, TEJADO = 0x4a4543;
  const BLANCO = 0xe4e4e2, VID = 0x71808a, MARCO = 0xa9aaa6, NEGRO = 0x18181b;

  // ---------- Main volumes ----------
  caja(0.1, 4.6, 0, 7.5, 1.5, 8.5, 'ladrillo', BR);      // tall three-storey body
  caja(2.5, 4.7, 0, 5.2, 0.2, 2.3, 'ladrillo', BR);      // projecting front volume
  caja(4.6, 9.5, 0, 5.15, 2.2, 8.5, 'ladrillo', BR);     // two-storey right wing
  caja(4.6, 8.0, 5.15, 7.0, 5.0, 8.5, 'ladrillo', BR);   // set-back third floor

  // ---------- Roofs ----------
  // projecting volume: dark flat slab with deep fascia
  caja(2.27, 4.95, 5.18, 5.46, -0.05, 2.2, 'liso', OSC);
  techo(2.35, 4.87, 0.03, 1.5, 5.47, 'concreto', TEJADO);
  // tall body
  caja(0, 4.85, 7.48, 7.7, 1.22, 8.5, 'liso', OSC);
  inclinado(0, 4.85, 7.7, 1.22, 8.2, 5, 'concreto', TEJADO);
  inclinado(0, 4.85, 8.2, 5, 7.7, 8.5, 'concreto', TEJADO);
  for (const x of [0.02, 4.83])
    cuad([x, 7.7, 1.22], [x, 7.7, 8.5], [x, 8.19, 5.05], [x, 8.19, 4.95], 'ladrillo', BR);
  // right wing: eave and pitched roof
  caja(4.7, 9.5, 5.08, 5.27, 1.9, 2.4, 'liso', OSC);
  inclinado(4.6, 9.5, 5.27, 1.9, 5.95, 5, 'concreto', TEJADO);
  inclinado(8.0, 9.5, 5.95, 5, 5.2, 8.5, 'concreto', TEJADO);
  cuad([9.49, 5.1, 2.2], [9.49, 5.1, 5], [9.49, 5.94, 5], [9.49, 5.32, 2.2], 'ladrillo', BR);
  cuad([9.49, 5.1, 5], [9.49, 5.1, 8.5], [9.49, 5.2, 8.5], [9.49, 5.94, 5], 'ladrillo', BR);
  cuad([8.0, 5.1, 8.49], [9.5, 5.1, 8.49], [9.5, 5.2, 8.49], [8.0, 5.2, 8.49], 'ladrillo', BR);
  // set-back third floor roof
  caja(4.6, 8.25, 6.98, 7.18, 4.7, 8.5, 'liso', OSC);
  techo(4.86, 8.2, 4.75, 8.45, 7.19, 'concreto', TEJADO);
  // chimney
  caja(8.5, 8.95, 5.2, 6.6, 3.5, 3.95, 'ladrillo', 0x8d3b32);
  caja(8.43, 9.02, 6.6, 6.7, 3.43, 4.02, 'concreto', 0x74332d);
  caja(8.55, 8.9, 6.7, 6.85, 3.55, 3.9, 'liso', 0x74332d);

  // small tiled eave made of individual roof tiles
  function tejas(a0, a1, y, zp, vuelo, col) {
    inclinado(a0, a1, y, zp - vuelo, y + 0.14, zp, 'liso', col);
    caja(a0, a1, y - 0.05, y, zp - vuelo, zp, 'concreto', col);
    const n = Math.max(2, Math.round((a1 - a0) / 0.16));
    const w = (a1 - a0) / n;
    for (let i = 0; i < n; i++)
      caja(a0 + i * w + 0.02, a0 + (i + 0.6) * w, y - 0.03, y + 0.07, zp - vuelo - 0.03, zp, 'liso', col);
  }
  // vertical window bars on front windows
  function rejas(a0, a1, y0, y1, zp, n, col) {
    for (let i = 1; i < n; i++) {
      const x = a0 + (a1 - a0) * i / n;
      caja(x - 0.01, x + 0.01, y0, y1, zp - 0.075, zp - 0.05, 'metal', col);
    }
    const ym = (y0 + y1) / 2;
    caja(a0, a1, ym - 0.012, ym + 0.012, zp - 0.08, zp - 0.05, 'metal', col);
  }

  // ---------- Left recessed bay (entrance) ----------
  const zi = 1.5;
  ventana('frente', 0.4, 1.7, 5.85, 6.85, zi, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  caja(0.35, 1.75, 5.77, 5.85, zi - 0.08, zi, 'concreto', BR2);
  ventana('frente', 0.35, 1.85, 3.8, 4.95, zi, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  rejas(0.42, 1.78, 3.87, 4.88, zi, 10, 0xd0d0cc);
  caja(0.25, 1.95, 4.97, 5.12, zi - 0.12, zi, 'concreto', 0xa9a299);
  tejas(0.25, 1.95, 5.15, zi, 0.25, 0x75594b);
  // entrance door
  caja(1.17, 2.33, 0.45, 2.66, zi - 0.05, zi, 'liso', 0xc9c9c6);
  caja(1.25, 2.25, 0.5, 2.6, zi - 0.09, zi, 'liso', BLANCO);
  for (const y of [0.65, 1.3, 1.95])
    caja(1.42, 2.08, y, y + 0.5, zi - 0.105, zi - 0.08, 'liso', 0xd8d8d6);
  caja(1.31, 1.36, 1.35, 1.6, zi - 0.14, zi - 0.08, 'metal', 0x6b6b6b);
  caja(0.1, 2.5, 2.83, 2.93, zi - 0.22, zi, 'concreto', 0x7e4034);
  aviso('frente', 1.5, 2.0, 2.67, 2.81, zi - 0.06, '120-32', {fondo: 0x26352f, tinta: 0xe8e8e0});
  caja(1.5, 2.0, 2.67, 2.81, zi - 0.055, zi, 'liso', 0x26352f);
  // tiled steps
  const pasos = [[0.65, 0.17], [0.9, 0.34], [1.15, 0.5]];
  for (const [z, h] of pasos) {
    caja(0.95, 2.5, 0, h, z, zi, 'concreto', 0x8c7156);
    caja(0.95, 2.5, h - 0.03, h + 0.005, z - 0.02, z + 0.04, 'liso', 0xb7a88f);
  }

  // black entrance gate
  baranda('frente', 0.1, 2.4, 0, 0.32, {alto: 1.85, color: NEGRO, cada: 0.17});
  caja(0.1, 2.4, 0.88, 1.02, 0.29, 0.35, 'metal', NEGRO);
  caja(0.1, 2.4, 0.08, 0.14, 0.29, 0.35, 'metal', NEGRO);
  caja(2.36, 2.5, 0, 2.05, 0.25, 0.39, 'metal', NEGRO);
  caja(0.1, 0.18, 0, 1.95, 0.28, 0.36, 'metal', NEGRO);
  for (let i = 0; i < 13; i++)
    caja(0.26 + i * 0.17, 0.28 + i * 0.17, 1.8, 2.02, 0.31, 0.33, 'metal', NEGRO);

  // ---------- Projecting volume: left return ----------
  caja(2.45, 2.5, 0.5, 2.62, 0.72, 1.4, 'liso', 0xc9c9c6);
  caja(2.42, 2.5, 0.5, 2.56, 0.78, 1.34, 'liso', BLANCO);
  ventana('izq', 0.72, 1.32, 3.6, 4.8, 2.5, {vidrio: 0x4d565a, marco: 0x55524e, nx: 1, ny: 5});
  caja(2.28, 2.5, 4.85, 4.95, 0.6, 1.45, 'concreto', 0x9b9288);
  for (let i = 0; i < 5; i++)
    caja(2.24, 2.5, 4.95, 5.03, 0.62 + i * 0.17, 0.74 + i * 0.17, 'liso', 0x75594b);

  // ---------- Vocology Center sign ----------
  caja(2.65, 4.5, 2.65, 4.38, 0.13, 0.2, 'ladrillo', 0xa3614d);
  const cx = 3.68, cy = 3.86, N = 48;
  const rad = t => 0.355 + 0.075 * Math.cos(3 * (t - 1.71));
  const pt = (r, t, z) => [cx + r * Math.cos(t), cy + r * Math.sin(t), z];
  for (let i = 0; i < N; i++) {
    const g0 = -70 + i * 360 / N, g1 = g0 + 360 / N;
    const t0 = g0 * Math.PI / 180, t1 = g1 * Math.PI / 180, gm = (g0 + g1) / 2;
    const col = gm < 60 ? 0xd99a35 : gm < 185 ? 0x3f8fb5 : 0xb5423c;
    cuad(pt(0.23, t0, 0.095), pt(0.23, t1, 0.095), pt(rad(t1), t1, 0.095), pt(rad(t0), t0, 0.095), 'liso', col);
    cuad(pt(rad(t0), t0, 0.095), pt(rad(t1), t1, 0.095), pt(rad(t1), t1, 0.13), pt(rad(t0), t0, 0.13), 'liso', col);
    // dark centre and white C
    cuad(pt(0.02, t0, 0.1), pt(0.02, t1, 0.1), pt(0.24, t1, 0.1), pt(0.24, t0, 0.1), 'liso', 0x4b3a3a);
    if (gm > 42 && gm < 285 + 33)
      if (!(gm > 285))
        cuad(pt(0.15, t0, 0.085), pt(0.15, t1, 0.085), pt(0.21, t1, 0.085), pt(0.21, t0, 0.085), 'liso', 0xf0f0ee);
    if (gm < -42)
      cuad(pt(0.15, t0, 0.085), pt(0.15, t1, 0.085), pt(0.21, t1, 0.085), pt(0.21, t0, 0.085), 'liso', 0xf0f0ee);
  }
  // red V
  cuad([cx - 0.17, cy + 0.17, 0.075], [cx - 0.09, cy + 0.17, 0.075], [cx + 0.035, cy - 0.17, 0.075], [cx - 0.035, cy - 0.17, 0.075], 'liso', 0xc0453f);
  cuad([cx + 0.1, cy + 0.17, 0.073], [cx + 0.18, cy + 0.17, 0.073], [cx + 0.035, cy - 0.17, 0.073], [cx - 0.035, cy - 0.17, 0.073], 'liso', 0xc0453f);
  // lettering
  aviso('frente', 2.72, 3.75, 3.14, 3.38, 0.115, 'VOCOLOGY', {fondo: 0xa3614d, tinta: 0x3b9ac6});
  aviso('frente', 3.75, 4.46, 3.14, 3.38, 0.115, 'CENTER', {fondo: 0xa3614d, tinta: 0x35343a});
  aviso('frente', 3.15, 4.15, 2.93, 3.12, 0.115, 'todo comunica', {fondo: 0xa3614d, tinta: 0xf6eeee});
  caja(3.2, 4.08, 2.84, 2.87, 0.1, 0.14, 'liso', 0xf0eaea);

  // ---------- Projecting volume: right return, poster ----------
  caja(4.7, 4.74, 1.55, 4.5, 0.4, 1.8, 'liso', 0x1d1c20);
  aviso('der', 0.75, 1.45, 4.17, 4.36, 4.75, 'VOCOLOGY', {fondo: 0x1d1c20, tinta: 0xe0a04a});
  aviso('der', 0.5, 1.7, 3.89, 4.13, 4.75, 'CENTRO', {fondo: 0x1d1c20, tinta: 0xffffff});
  aviso('der', 0.5, 1.7, 3.64, 3.88, 4.75, 'ESPECIALIZADO', {fondo: 0x1d1c20, tinta: 0xffffff});
  const franjas = [0xd9a53a, 0xb8433d, 0x4aa39c, 0xc4473f];
  for (let i = 0; i < 4; i++) {
    const y = 3.2 - i * 0.4, izq = i % 2 === 0;
    pano('der', 0.45, 1.75, y, y + 0.22, 4.75, 'liso', franjas[i]);
    const c = izq ? 1.48 : 0.72;
    pano('der', c - 0.2, c + 0.2, y - 0.05, y + 0.28, 4.755, 'liso', 0xb9b2ab);
  }
  pano('der', 0.4, 1.8, 1.55, 1.85, 4.75, 'liso', 0x4aa39c);

  // ---------- Right wing facade ----------
  const zd = 2.2;
  caja(4.7, 9.5, 0, 0.4, zd - 0.05, zd, 'ladrillo', 0x7d4a3a);
  ventana('frente', 5.2, 7.7, 3.75, 4.85, zd, {vidrio: VID, marco: 0x9b9a90, nx: 4, ny: 1});
  rejas(5.27, 7.63, 3.82, 4.78, zd, 16, 0xb9b8ae);
  caja(5.12, 7.78, 3.67, 3.75, zd - 0.09, zd, 'ladrillo', BR2);

  ventana('frente', 4.95, 5.5, 1.35, 2.6, zd, {vidrio: 0x8796a3, marco: BLANCO, nx: 1, ny: 1});
  rejas(5.02, 5.43, 1.42, 2.53, zd, 4, 0xe8e8e8);
  tejas(4.85, 5.6, 2.68, zd, 0.26, TEJA);
  caja(4.88, 5.57, 1.27, 1.35, zd - 0.09, zd, 'ladrillo', BR2);

  ventana('frente', 6.2, 7.85, 1.35, 2.6, zd, {vidrio: 0x8796a3, marco: BLANCO, nx: 2, ny: 1});
  rejas(6.27, 7.78, 1.42, 2.53, zd, 12, 0xe8e8e8);
  tejas(6.1, 7.95, 2.68, zd, 0.26, TEJA);
  caja(6.13, 7.92, 1.27, 1.35, zd - 0.09, zd, 'ladrillo', BR2);

  // framed menu board
  caja(8.3, 9.1, 1.75, 2.55, zd - 0.08, zd, 'liso', 0x5c2523);
  caja(8.42, 8.98, 1.82, 2.42, zd - 0.1, zd, 'liso', 0xd6d2c8);
  aviso('frente', 8.46, 8.94, 1.86, 2.38, zd - 0.11, 'CAFÉ', {fondo: 0x20292a, tinta: 0xe5e5dc});
  // wrought-iron ornament
  caja(8.6, 8.65, 4.02, 4.5, zd - 0.05, zd, 'metal', NEGRO);
  for (let i = 0; i < 3; i++)
    caja(8.54, 8.71, 4.08 + i * 0.15, 4.13 + i * 0.15, zd - 0.08, zd, 'metal', NEGRO);
  // small wall lamp
  caja(5.1, 5.2, 2.98, 3.08, zd - 0.15, zd, 'metal', NEGRO);

  // ---------- Upper levels ----------
  ventana('der', 2.8, 3.6, 6.3, 7.05, 4.6, {vidrio: VID, marco: BLANCO, nx: 2, ny: 1});
  ventana('frente', 5.3, 6.9, 6.05, 6.8, 5.0, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  // downpipes
  caja(4.6, 4.68, 5.46, 7.35, 1.58, 1.66, 'metal', OSC);
  caja(4.6, 4.82, 7.32, 7.5, 1.58, 1.66, 'metal', OSC);
  caja(7.9, 7.98, 5.8, 7.0, 4.92, 5.0, 'metal', OSC);

  // ---------- Back facade (inferred) ----------
  rejilla(0.4, 9.2, 0.6, 5.0, 4, 2, (a0, a1, y0, y1, i, j) => {
    ventana('fondo', a0, a1, y0, y1, 8.5 - 0.07, {vidrio: VID, marco: MARCO, nx: 2, ny: 1, saliente: 0.06});
    // glass pane flush with the lot boundary
    pano('fondo', a0 + 0.07, a1 - 0.07, y0 + 0.07, y1 - 0.07, 8.5, 'vidrio', VID);
  }, {margenX: 0.45, margenY: 0.55});
  pano('fondo', 1.2, 2.7, 5.9, 6.9, 8.5, 'vidrio', VID);
  pano('fondo', 5.5, 7.0, 5.8, 6.7, 8.5, 'vidrio', VID);
}
