export const medidas = { ancho: 9, fondo: 9, alto: 6.25 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0xb7b8ba, GRIS2 = 0xa7a8aa, BANDA = 0x28487c, CORNISA = 0x2a3f66;
  const PUERTA = 0x2b6db3, PUERTA2 = 0x1f568f, TOLDO = 0x1b2c85, BLANCO = 0xe6e8ea;
  const VID = 0x77796f, MARCO = 0xd0d1d0, OSCURO = 0x24313f;
  const F = 0.5;   // facade plane
  const R = 0.68;  // recessed plane of windows and doors
  const B = 8.9;   // back

  // ---------- Massing ----------
  caja(0, 9, 0, 5.6, R, B, 'concreto', GRIS2);

  // ---------- Ground floor: wall around the openings ----------
  const vanos = [[0.5, 3.1, 2.45], [4.5, 5.45, 2.35], [5.8, 8.7, 2.5]];
  let x = 0;
  for (const v of vanos) {
    caja(x, v[0], 0, 2.7, F, R, 'liso', GRIS);
    caja(v[0], v[1], v[2], 2.7, F, R, 'liso', GRIS);
    x = v[1];
  }
  caja(x, 9, 0, 2.7, F, R, 'liso', GRIS);
  // plinth
  caja(0, 0.5, 0, 0.25, F - 0.03, F, 'concreto', 0x85868a);
  caja(3.1, 4.5, 0, 0.25, F - 0.03, F, 'concreto', 0x85868a);
  caja(5.45, 5.8, 0, 0.25, F - 0.03, F, 'concreto', 0x85868a);
  caja(8.7, 9, 0, 0.25, F - 0.03, F, 'concreto', 0x85868a);

  // ---------- Blue band between floors ----------
  caja(0, 9, 2.7, 4.0, F - 0.04, R, 'liso', BANDA);
  caja(0, 9, 2.66, 2.76, F - 0.08, F, 'liso', 0x203a66);
  caja(0, 9, 3.96, 4.06, F - 0.1, R, 'liso', 0x35578c);

  // ---------- Upper floor: piers, lintel, three windows ----------
  const vent = [[0.4, 2.9, 4], [3.35, 5.35, 3], [5.7, 8.65, 5]];
  x = 0;
  for (const v of vent) {
    caja(x, v[0], 4.06, 5.5, F, R, 'liso', GRIS);
    x = v[1];
  }
  caja(x, 9, 4.06, 5.5, F, R, 'liso', GRIS);
  caja(0, 9, 5.5, 6.0, F, R, 'liso', GRIS);
  for (const v of vent) {
    ventana('frente', v[0], v[1], 4.06, 5.5, R, {vidrio: VID, marco: MARCO, grosor: 0.06, saliente: 0.05, nx: v[2], ny: 1});
    // pale curtains read behind the glass as lighter vertical strips
    const n = v[2] * 2, w = (v[1] - v[0]) / n;
    for (let i = 0; i < n; i++) {
      pano('frente', v[0] + w * (i + 0.3), v[0] + w * (i + 0.72), 4.14, 5.42, R - 0.02, 'vidrio', 0xa5a294);
    }
  }
  // rental notice in the first window
  aviso('frente', 1.7, 2.4, 4.35, 4.85, R - 0.055, 'SE ARRIENDA', {fondo: 0xf0f0ec, tinta: 0x333333});

  // ---------- Parapet and cornice ----------
  caja(0, 9, 5.98, 6.2, F - 0.16, R + 0.04, 'liso', CORNISA);
  caja(0, 9, 5.93, 5.98, F - 0.08, F, 'liso', 0x8d9197);
  caja(0, 0.18, 5.6, 6.1, R, B, 'concreto', GRIS2);
  caja(8.82, 9, 5.6, 6.1, R, B, 'concreto', GRIS2);
  caja(0.18, 8.82, 5.6, 5.8, B - 0.18, B, 'concreto', GRIS2);

  // ---------- Roof: low fibre-cement slope draining to the back ----------
  inclinado(0.18, 8.82, 6.0, R, 5.68, B - 0.18, 'concreto', 0x85837d);
  for (let i = 1; i < 18; i++) {
    const c = 0.18 + i * 0.48;
    inclinado(c - 0.05, c + 0.05, 6.03, R, 5.71, B - 0.18, 'concreto', 0x716f6a);
  }
  // translucent roof lights
  inclinado(2.15, 2.95, 5.94, 3.0, 5.84, 5.2, 'vidrio', 0xa9b4b4);
  inclinado(6.0, 6.8, 5.94, 3.0, 5.84, 5.2, 'vidrio', 0xa9b4b4);

  // ---------- Blue metal doors ----------
  function porton(a0, a1, h, hojas, celosia) {
    pano('frente', a0, a1, 0, h, R - 0.01, 'metal', PUERTA);
    const w = (a1 - a0) / hojas;
    const yc = h - 0.5;
    for (let i = 0; i < hojas; i++) {
      const l = a0 + i * w, r = l + w;
      // vertical corrugation
      const n = Math.max(3, Math.round(w / 0.15));
      for (let k = 1; k < n; k++) {
        const c = l + (w * k) / n;
        pano('frente', c - 0.015, c + 0.015, 0.1, celosia ? yc - 0.05 : h - 0.08, R - 0.02, 'metal', PUERTA2);
      }
      if (celosia) {
        const g0 = l + 0.07, g1 = r - 0.07, y0 = yc + 0.03, y1 = h - 0.08;
        pano('frente', g0, g1, y0, y1, R - 0.025, 'vidrio', OSCURO);
        // diamond grille
        const m = 3, s = (g1 - g0) / m, t = 0.025, z = R - 0.035;
        for (let k = 0; k < m; k++) {
          const p = g0 + k * s, q = p + s;
          cuad([p, y0, z], [p + t, y0, z], [q, y1, z], [q - t, y1, z], 'metal', PUERTA);
          cuad([q - t, y0, z], [q, y0, z], [p + t, y1, z], [p, y1, z], 'metal', PUERTA);
        }
      }
      // leaf frame
      caja(l, l + 0.04, 0, h, R - 0.06, R, 'metal', PUERTA2);
      caja(r - 0.04, r, 0, h, R - 0.06, R, 'metal', PUERTA2);
    }
    caja(a0, a1, h - 0.06, h, R - 0.06, R, 'metal', PUERTA2);
    caja(a0, a1, 0, 0.08, R - 0.06, R, 'metal', PUERTA2);
  }
  porton(0.5, 3.1, 2.45, 4, true);
  porton(4.5, 5.45, 2.35, 1, true);
  porton(5.8, 8.7, 2.5, 4, true);
  // locks and handles
  caja(5.22, 5.3, 1.0, 1.18, R - 0.1, R, 'metal', 0xb9bcc0);
  caja(7.3, 7.38, 1.0, 1.2, R - 0.1, R, 'metal', 0xb9bcc0);

  // ---------- Awning over the shop ----------
  const t0 = 0.12, t1 = 3.3, zf = -0.4;
  inclinado(t0, t1, 2.42, zf, 2.8, F - 0.04, 'liso', TOLDO);
  cuad([t0, 2.22, zf], [t1, 2.22, zf], [t1, 2.42, zf], [t0, 2.42, zf], 'liso', 0x16246f);
  for (const s of [t0, t1]) {
    cuad([s, 2.22, zf], [s, 2.22, F], [s, 2.8, F], [s, 2.42, zf], 'liso', 0x16246f);
  }

  // ---------- ServiKalley 68 sign ----------
  caja(0.55, 3.15, 2.86, 3.8, F - 0.2, F - 0.04, 'metal', BLANCO);
  aviso('frente', 0.62, 2.2, 3.12, 3.7, F - 0.21, 'ServiKalley', {fondo: 0x213f78, tinta: 0xffffff});
  aviso('frente', 2.25, 3.1, 3.08, 3.6, F - 0.21, '68', {fondo: BLANCO, tinta: 0x1d355f});
  aviso('frente', 2.25, 3.1, 3.62, 3.74, F - 0.21, 'Centro de servicio', {fondo: BLANCO, tinta: 0x1d355f});
  pano('frente', 0.62, 2.2, 2.92, 3.06, F - 0.21, 'liso', 0x3c78b8);

  // ---------- Notice boards, house number, meter ----------
  caja(3.42, 4.18, 1.35, 1.85, F - 0.05, F, 'metal', 0x55585c);
  pano('frente', 3.47, 3.78, 1.4, 1.8, F - 0.06, 'liso', 0xe3e3dc);
  pano('frente', 3.82, 4.13, 1.4, 1.8, F - 0.06, 'liso', 0xd2d5d6);
  for (let i = 0; i < 3; i++) {
    pano('frente', 3.52, 3.73, 1.47 + i * 0.1, 1.51 + i * 0.1, F - 0.07, 'liso', 0x4a4d52);
    pano('frente', 3.87, 4.08, 1.47 + i * 0.1, 1.51 + i * 0.1, F - 0.07, 'liso', 0x4a4d52);
  }
  caja(4.8, 5.15, 2.44, 2.58, F - 0.03, F, 'metal', 0x26292e);

  // ---------- Back facade (inferred) ----------
  for (const v of [[0.9, 2.5], [3.7, 5.3], [6.5, 8.1]]) {
    ventana('fondo', v[0], v[1], 3.9, 5.1, B, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  }
  ventana('fondo', 0.9, 2.5, 1.1, 2.2, B, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  ventana('fondo', 6.5, 8.1, 1.1, 2.2, B, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  caja(4.0, 4.95, 0, 2.2, B, B + 0.05, 'metal', PUERTA);
}
