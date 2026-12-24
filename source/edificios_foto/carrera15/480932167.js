export const medidas = { ancho: 34, fondo: 15.6, alto: 8.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xe6e7ea, BL2 = 0xd8dade, JUNTA = 0xb9bcc2, AZUL = 0x1d3b96, AZOSC = 0x16296a;
  const LILA = 0xdcdbe8, VID = 0x39434b, MARCO = 0xc9ccd0, OSC = 0x2b2e31, MAD = 0x6b5546;
  const W0 = 0.35, XM = 26.1, XA = 33.65, F = 15.6, T = 7.4, S = 1.2;

  // Front wall layer with real recesses
  function muro(x0, x1, y0, y1, zb, huecos){
    let x = x0;
    for (const h of huecos){
      if (h.a > x) caja(x, h.a, y0, y1, 0, zb, 'liso', BL);
      if (h.y0 > y0) caja(h.a, h.b, y0, h.y0, 0, zb, 'liso', BL);
      if (h.y1 < y1) caja(h.a, h.b, h.y1, y1, 0, zb, 'liso', BL);
      if (h.z < zb) caja(h.a, h.b, h.y0, h.y1, h.z, zb, 'liso', BL2);
      x = h.b;
    }
    if (x < x1) caja(x, x1, y0, y1, 0, zb, 'liso', BL);
  }

  // ---------- Main two-storey volume ----------
  caja(W0, XM, 0, 6.9, S, F, 'liso', BL);
  const bajos = [[1.4, 4.1], [5.0, 7.6], [8.5, 11.0], [11.9, 14.3]];
  const dorados = [[19.7, 22.2], [23.2, 25.7]];
  const hb = [];
  for (const b of bajos) hb.push({a: b[0], b: b[1], y0: 0.5, y1: 2.75, z: 0.25});
  hb.push({a: 15.3, b: 18.8, y0: 0, y1: 2.95, z: S});
  for (const b of dorados) hb.push({a: b[0], b: b[1], y0: 0.4, y1: 2.8, z: 0.2});
  muro(W0, XM, 0, 2.95, S, hb);
  muro(W0, XM, 2.95, T, S, [
    {a: 0.55, b: 11.2, y0: 4.0, y1: 5.6, z: 0.35},
    {a: 15.8, b: 18.7, y0: 4.0, y1: 5.65, z: 0.75}
  ]);

  // Parapets, roof and rooftop equipment
  caja(W0, W0 + 0.25, 6.9, T, S, F, 'liso', BL);
  caja(XM - 0.25, XM, 6.9, T, S, F, 'liso', BL);
  caja(W0 + 0.25, XM - 0.25, 6.9, T, F - 0.25, F, 'liso', BL);
  techo(W0 + 0.25, XM - 0.25, S, F - 0.25, 6.92, 'concreto', 0x8d8f90);
  caja(W0, XM, T, T + 0.04, 0, 0.3, 'metal', 0xc4c7cb);
  caja(6, 8, 6.9, 7.8, 9, 10.6, 'metal', 0xa9adb0);
  caja(9, 11, 6.9, 7.8, 9, 10.6, 'metal', 0xa9adb0);
  caja(19, 21.6, 6.9, 7.9, 10, 12.4, 'liso', 0xcfd1d3);

  // Shop windows, ground floor left
  for (const b of bajos){
    ventana('frente', b[0], b[1], 0.72, 2.75, 0.25, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    for (let k = 0; k < 3; k++)
      caja(b[0], b[1], 0.52 + k * 0.07, 0.56 + k * 0.07, 0.14, 0.25, 'metal', 0x9a9da0);
  }
  // Frosted golden windows, ground floor right
  for (const b of dorados){
    ventana('frente', b[0], b[1], 0.55, 2.8, 0.2, {vidrio: 0x85877f, marco: MARCO, nx: 1, ny: 1});
    pano('frente', b[0] + 0.08, b[1] - 0.08, 0.63, 1.25, 0.17, 'vidrio', 0xa58a48);
    pano('frente', b[0] + 0.08, b[1] - 0.08, 1.25, 1.85, 0.17, 'vidrio', 0x968559);
    for (let k = 0; k < 2; k++)
      caja(b[0], b[1], 0.42 + k * 0.07, 0.46 + k * 0.07, 0.1, 0.2, 'metal', 0x9a9da0);
  }

  // Entrance: recessed glass doors, step and ramp
  caja(14.9, 18.8, 0, 0.15, -1.2, S, 'concreto', 0x9b9a95);
  inclinado(18.8, 23.6, 0.12, -1.2, 0.12, 0, 'concreto', 0x9b9a95);
  caja(18.8, 23.6, 0, 0.12, -1.2, 0, 'concreto', 0x9b9a95);
  ventana('frente', 15.3, 16.3, 0.15, 2.9, S, {vidrio: 0x5b5148, marco: OSC});
  ventana('frente', 16.3, 17.9, 0.15, 2.5, S, {vidrio: 0x23282c, marco: 0x8f9498, nx: 2, ny: 1});
  ventana('frente', 16.3, 17.9, 2.5, 2.9, S, {vidrio: 0x23282c, marco: OSC});
  ventana('frente', 17.9, 18.8, 0.15, 2.9, S, {vidrio: 0x2f5570, marco: OSC});
  caja(16.98, 17.02, 0.8, 1.8, 1.05, S, 'metal', 0xd0d3d5);
  baranda('frente', 18.9, 23.5, 0.12, -1.1, {alto: 0.95, color: 0xb4b8ba, cada: 1.5});
  for (let k = 0; k < 3; k++)
    caja(18.9, 23.5, 0.36 + k * 0.2, 0.39 + k * 0.2, -1.12, -1.08, 'metal', 0xb4b8ba);

  // Upper ribbon window
  ventana('frente', 0.55, 4.25, 4.0, 5.6, 0.35, {vidrio: 0x7f8b8e, marco: OSC, nx: 4, ny: 1});
  ventana('frente', 4.7, 7.45, 4.0, 5.6, 0.35, {vidrio: VID, marco: OSC, nx: 3, ny: 1});
  ventana('frente', 7.85, 10.2, 4.0, 5.6, 0.35, {vidrio: 0x59646a, marco: OSC, nx: 2, ny: 1});
  pano('frente', 10.2, 11.2, 4.0, 5.6, 0.34, 'metal', 0x6b6d6e);
  for (let k = 0; k < 13; k++)
    caja(10.2, 11.2, 4.04 + k * 0.12, 4.09 + k * 0.12, 0.26, 0.35, 'metal', 0x8d8f90);
  // Blue strips with white triangles
  for (const s of [[0.55, 0.8], [4.25, 4.7], [7.45, 7.85]]){
    caja(s[0], s[1], 4.0, 5.6, 0.12, 0.35, 'liso', 0x2450b4);
    const c = (s[0] + s[1]) / 2, r = (s[1] - s[0]) * 0.32;
    for (let k = 0; k < 5; k++){
      const y = 4.12 + k * 0.3;
      cuad([c - r, y + 0.17, 0.105], [c + r, y + 0.17, 0.105], [c + 0.01, y, 0.105], [c - 0.01, y, 0.105], 'liso', 0xf0f2f6);
    }
  }
  // Recessed louvre above the entrance
  pano('frente', 15.8, 18.7, 4.0, 5.65, 0.74, 'metal', 0x3c3d3d);
  for (let k = 0; k < 13; k++)
    caja(15.8, 18.7, 4.04 + k * 0.12, 4.09 + k * 0.12, 0.62, 0.75, 'metal', 0x77756f);
  caja(17.23, 17.28, 4.0, 5.65, 0.6, 0.75, 'metal', 0x5c5b58);

  // Cladding joints
  pano('frente', W0, 14.5, 6.48, 6.5, -0.012, 'liso', JUNTA);
  for (let k = 1; k < 10; k++){
    const x = W0 + k * 1.45;
    pano('frente', x, x + 0.02, x < 11.2 ? 5.62 : 4.0, T, -0.012, 'liso', JUNTA);
  }
  pano('frente', 11.2, 14.5, 5.2, 5.22, -0.012, 'liso', JUNTA);
  pano('frente', 14.9, 18.9, 5.95, 5.97, -0.012, 'liso', JUNTA);
  for (const x of [15.8, 17.3]) pano('frente', x, x + 0.02, 5.67, T, -0.012, 'liso', JUNTA);
  pano('frente', 18.88, 18.93, 4.0, T, -0.012, 'liso', 0xa9acb2);

  // ---------- Fascias ----------
  caja(0, 14.5, 2.95, 4.0, -0.4, 0, 'liso', LILA);
  caja(0, W0, 2.95, 4.0, 0, 9, 'liso', LILA);
  caja(0, 14.5, 2.9, 2.95, -0.4, 0, 'metal', 0x8b8d95);
  caja(14.85, XM, 2.95, 4.0, -0.35, 0, 'liso', AZUL);
  caja(XM, 34, 2.95, 4.0, -0.3, 0, 'liso', AZUL);
  caja(XA, 34, 2.95, 4.0, 0, 5, 'liso', AZUL);
  caja(14.85, XM, 4.0, 4.04, -0.35, 0, 'metal', AZOSC);
  caja(XM, 34, 4.0, 4.04, -0.3, 0, 'metal', AZOSC);
  pano('frente', 18.82, 18.86, 2.95, 4.0, -0.36, 'liso', AZOSC);

  // Signs
  for (const a of [[0.5, 3.6], [11.35, 14.4]]){
    caja(a[0], a[1], 2.93, 4.05, -0.55, -0.4, 'liso', AZOSC);
    aviso('frente', a[0] + 0.05, a[1] - 0.05, 2.99, 3.99, -0.565, 'K·TRONIX', {fondo: 0x182f78, tinta: 0xffffff});
  }
  aviso('frente', 5.7, 9.1, 3.1, 3.9, -0.415, 'pasión tecno', {fondo: LILA, tinta: 0xc9303c});
  pano('frente', 6.1, 8.8, 3.1, 3.14, -0.43, 'liso', 0x2b4fb0);
  aviso('frente', 15.7, 18.1, 3.1, 3.85, -0.365, 'ENTRADA', {fondo: AZUL, tinta: 0xe8ecf4});

  // ---------- Brown fin projecting over the sidewalk ----------
  caja(14.5, 14.85, 0, 8.3, -1.5, 0.4, 'metal', MAD);
  for (let k = 0; k < 9; k++){
    const z = -1.42 + k * 0.2;
    pano('izq', z, z + 0.035, 0, 8.3, 14.488, 'liso', 0x4c3b30);
    pano('der', z, z + 0.035, 0, 8.3, 14.862, 'liso', 0x4c3b30);
  }

  // ---------- Butterflies ----------
  function ala(cx, cy, rx, ry, ang, z, col){
    const n = 12, P = [], c = Math.cos(ang), s = Math.sin(ang);
    for (let i = 0; i < n; i++){
      const t = i * 2 * Math.PI / n, u = rx * Math.cos(t), v = ry * Math.sin(t);
      P.push([cx + u * c - v * s, cy + u * s + v * c, z]);
    }
    for (let i = 0; i < n; i += 2)
      cuad([cx, cy, z], P[i], P[i + 1], P[(i + 2) % n], 'liso', col);
  }
  function mariposa(x, y, giro, claro, oscuro){
    const c = Math.cos(giro), s = Math.sin(giro);
    const alas = [[0.46, 0.3, 0.52, 0.25, 0.75], [-0.46, 0.3, 0.52, 0.25, -0.75],
                  [0.3, -0.26, 0.34, 0.22, -0.55], [-0.3, -0.26, 0.34, 0.22, 0.55]];
    caja(x - 0.06, x + 0.06, y - 0.32, y + 0.25, -0.16, 0, 'metal', oscuro);
    alas.forEach((a, i) => {
      const cx = x + a[0] * c - a[1] * s, cy = y + a[0] * s + a[1] * c, g = a[4] + giro;
      const z = -0.09 - (i < 2 ? 0.02 : 0);
      caja(cx - 0.03, cx + 0.03, cy - 0.03, cy + 0.03, -0.09, 0, 'metal', oscuro);
      ala(cx, cy, a[2], a[3], g, z, oscuro);
      ala(cx, cy, a[2] - 0.055, a[3] - 0.055, g, z - 0.012, claro);
      ala(cx, cy, a[2] * 0.55, a[3] * 0.48, g, z - 0.022, oscuro);
      ala(cx, cy, a[2] * 0.47, a[3] * 0.36, g, z - 0.032, claro);
    });
    for (const d of [-1, 1])
      cuad([x, y + 0.2, -0.13], [x + 0.03, y + 0.2, -0.13], [x + d * 0.17 + 0.02, y + 0.62, -0.13], [x + d * 0.17, y + 0.62, -0.13], 'metal', oscuro);
  }
  const AM = [0xc2a02c, 0x8a7120], GR = [0xa3a6ae, 0x70737c], NA = [0xc4582a, 0x87401f];
  mariposa(1.4, 6.35, 0.12, AM[0], AM[1]);
  mariposa(7.4, 6.35, -0.15, GR[0], GR[1]);
  mariposa(13.0, 6.3, 0.15, NA[0], NA[1]);
  mariposa(16.2, 6.4, -0.15, AM[0], AM[1]);
  mariposa(21.0, 6.3, -0.15, GR[0], GR[1]);
  mariposa(24.4, 6.35, 0.15, NA[0], NA[1]);

  // ---------- Low annex on the right ----------
  muro(XM, XA, 0, 3.9, 0.5, [{a: 28.8, b: 32.2, y0: 0.2, y1: 2.85, z: 0.12}]);
  caja(XM, XA, 0, 3.9, 0.5, F, 'liso', BL);
  techo(XM, XA, 0.5, 3.5, 3.92, 'concreto', 0x8d8f90);
  ventana('frente', 28.8, 32.2, 0.2, 2.85, 0.12, {vidrio: 0x3f4a4a, marco: MARCO, nx: 2, ny: 1});
  caja(28.2, 28.5, 2.65, 2.8, -0.1, 0, 'metal', OSC);
  caja(XM, XA, 3.9, 5.3, 3.5, F, 'liso', BL);
  caja(XM, XA + 0.1, 5.3, 5.4, 3.35, F, 'metal', 0x55585a);
  for (const g of [[28.3, 29.8], [30.9, 32.3]]){
    pano('frente', g[0], g[1], 4.3, 4.95, 3.485, 'metal', 0x6d7072);
    for (let k = 0; k < 6; k++)
      caja(g[0], g[1], 4.32 + k * 0.11, 4.36 + k * 0.11, 3.43, 3.5, 'metal', 0x989b9d);
  }

  // ---------- Side facades ----------
  for (const z of [1.3, 1.85, 2.4])
    ventana('der', z, z + 0.25, 4.4, 5.7, XM, {vidrio: VID, marco: MARCO, grosor: 0.04});
  ventana('der', 6.5, 8.0, 1.0, 2.5, XA, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('der', 10.0, 11.5, 1.0, 2.5, XA, {vidrio: VID, marco: MARCO, nx: 2});
  for (const z of [0.7, 4.4]){
    ventana('izq', z, z + 2.9, 0.65, 2.75, W0, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('izq', z, z + 2.9, 4.05, 5.6, W0, {vidrio: 0x6d797d, marco: OSC, nx: 3});
  }
  for (const z of [9.8, 12.4])
    ventana('izq', z, z + 1.5, 4.2, 5.5, W0, {vidrio: VID, marco: MARCO, nx: 2});
  pano('izq', 0, F, 6.48, 6.5, W0 - 0.012, 'liso', JUNTA);
  for (let k = 1; k < 10; k++)
    pano('izq', k * 1.5, k * 1.5 + 0.02, 5.68, T, W0 - 0.012, 'liso', JUNTA);

  // ---------- Back facade ----------
  rejilla(1.5, 25, 4.0, 6.0, 7, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, F, {vidrio: VID, marco: MARCO, nx: 2});
  }, {margenX: 0.8, margenY: 0.35});
  pano('fondo', 5, 7.4, 0, 2.6, F + 0, 'metal', 0x8b8e91);
  ventana('fondo', 11, 13, 1.0, 2.4, F, {vidrio: VID, marco: MARCO, nx: 2, saliente: 0});
}
