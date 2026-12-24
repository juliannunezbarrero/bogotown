export const medidas = { ancho: 17.0, fondo: 25.1, alto: 10.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe6e4de, BLANCO2 = 0xeeece7, LADRILLO = 0xc07046, OSCURO = 0x25272a;
  const TEAL = 0x2c4f57, BEIGE = 0xc6b687, MARCO = 0x57483a, GRIS = 0x8d8c88, METAL = 0x6f7275;
  const VID = 0x33434a;

  // ---------- Main volumes ----------
  caja(0.2, 11.3, 0, 8.6, 0.35, 4.4, 'liso', BLANCO);
  caja(11.3, 17, 0, 8.6, 0.8, 4.4, 'liso', BLANCO2);
  caja(3.3, 17, 0, 8.6, 4.4, 25, 'concreto', 0xcfccc4);
  // exposed brick party walls on the left
  caja(0, 0.2, 0, 9, 0.35, 4.4, 'ladrillo', LADRILLO);
  caja(3.15, 3.3, 0, 9, 4.4, 25, 'ladrillo', LADRILLO);
  // upper facade skins, the right one set back
  caja(0, 11.3, 4.4, 9, 0.1, 0.35, 'liso', BLANCO);
  caja(11.1, 11.3, 8.6, 9, 0.35, 4.4, 'liso', BLANCO);
  caja(11.3, 17, 4.4, 8.9, 0.65, 0.95, 'liso', BLANCO2);

  // ---------- Roof ----------
  techo(0.2, 11.1, 0.35, 4.4, 8.63, 'concreto', GRIS);
  techo(11.3, 16.8, 0.95, 4.4, 8.63, 'concreto', GRIS);
  techo(3.3, 16.8, 4.4, 24.8, 8.63, 'concreto', GRIS);
  caja(0.2, 3.15, 8.6, 9, 4.2, 4.4, 'liso', BLANCO);
  caja(16.8, 17, 8.6, 8.9, 0.95, 25, 'liso', BLANCO);
  caja(3.3, 16.8, 8.6, 8.9, 24.8, 25, 'liso', BLANCO);
  // metal copings
  caja(0, 11.3, 9, 9.05, 0.07, 0.38, 'metal', 0xb5b5b2);
  caja(11.3, 17, 8.9, 8.95, 0.62, 0.98, 'metal', 0xb5b5b2);
  // rooftop volume, skylights and equipment
  caja(11.9, 14.6, 8.6, 9.8, 3, 6.4, 'liso', 0x4a4c4e);
  caja(11.8, 14.7, 9.8, 9.9, 2.9, 6.5, 'concreto', 0x77767a);
  ventana('frente', 12.2, 14.3, 8.95, 9.6, 3, {vidrio: VID, marco: OSCURO, nx: 3});
  for (let i = 0; i < 3; i++) {
    const z = 9 + i * 4.6;
    caja(6, 9.5, 8.6, 8.95, z, z + 1.8, 'metal', 0x9a9c9c);
    techo(6.12, 9.38, z + 0.12, z + 1.68, 8.98, 'vidrio', 0x8fa5ad);
  }
  caja(12.5, 14, 8.6, 9.6, 12, 13.2, 'metal', 0xa9abaa);
  caja(12.5, 14, 8.6, 9.4, 15, 16.2, 'metal', 0xa9abaa);
  // floodlights on slim masts
  for (const x of [2.9, 11.0]) {
    caja(x, x + 0.06, 8.6, 10.1, 0.38, 0.44, 'metal', METAL);
    caja(x, x + 0.06, 10.04, 10.1, -0.3, 0.44, 'metal', METAL);
    caja(x - 0.12, x + 0.18, 10.02, 10.16, -0.55, -0.28, 'metal', 0xb9bab8);
  }

  // ---------- Upper floor, left: continuous band of 8 panes ----------
  const b0 = 0.8, paso = 1.09;
  caja(b0 - 0.08, b0 + 8 * paso + 0.08, 4.52, 4.62, 0.0, 0.1, 'liso', 0xcfcbc0);
  for (let i = 0; i < 8; i++) {
    const a = b0 + i * paso, b = a + paso;
    ventana('frente', a, b, 4.62, 6.95, 0.1, {vidrio: BEIGE, marco: MARCO, grosor: 0.08, saliente: 0.07});
    if (i === 5 || i === 7) {
      // top-hung sash, open
      const l = a + 0.08, r = b - 0.08, yt = 6.87, yb = 6.05, zt = 0.02, zb = -0.5;
      pano('frente', l, r, 6.05, 6.87, 0.07, 'liso', 0x3a3a38);
      caja(l, r, 6.0, 6.06, 0.02, 0.1, 'metal', MARCO);
      cuad([l, yt, zt], [r, yt, zt], [r, yb, zb], [l, yb, zb], 'vidrio', 0x9aa6a6);
      const m = 0.06;
      cuad([l, yt, zt - 0.02], [l + m, yt, zt - 0.02], [l + m, yb, zb - 0.02], [l, yb, zb - 0.02], 'metal', MARCO);
      cuad([r - m, yt, zt - 0.02], [r, yt, zt - 0.02], [r, yb, zb - 0.02], [r - m, yb, zb - 0.02], 'metal', MARCO);
      cuad([l, yb + 0.07, zb + 0.025], [r, yb + 0.07, zb + 0.025], [r, yb, zb - 0.02], [l, yb, zb - 0.02], 'metal', MARCO);
    }
  }

  // ---------- Upper floor, right: 4 shorter panes ----------
  caja(12.7, 16.7, 5.2, 5.3, 0.56, 0.65, 'liso', 0xd5d2ca);
  rejilla(12.75, 16.65, 5.3, 6.95, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 0.65, {vidrio: BEIGE, marco: MARCO, grosor: 0.08});
  }, {margenX: 0, margenY: 0});

  // ---------- Beer Station logo ----------
  caja(5.2, 6.95, 7.45, 8.6, 0.0, 0.1, 'metal', 0x75777a);
  caja(5.0, 7.15, 7.68, 8.02, -0.04, 0.1, 'metal', 0x8b8d8f);
  pano('frente', 5.27, 6.88, 7.52, 8.53, -0.01, 'liso', 0x2a2b2e);
  aviso('frente', 5.32, 6.83, 8.08, 8.5, -0.03, 'BEER', {fondo: 0x2a2b2e, tinta: 0xf2efe8});
  aviso('frente', 5.06, 7.09, 7.72, 7.98, -0.06, 'STATION', {fondo: 0xa8322a, tinta: 0xf5ead2});
  cuad([5.75, 7.7, -0.03], [6.4, 7.7, -0.03], [6.25, 7.52, -0.03], [5.9, 7.52, -0.03], 'liso', 0xd98a35);

  // ---------- Ground floor, left ----------
  pano('frente', 0, 11.3, 0, 4.4, 0.33, 'liso', OSCURO);
  caja(0, 11.3, 3.8, 4.45, -0.1, 0.35, 'liso', OSCURO);
  // entrance
  ventana('frente', 0.5, 2.4, 0.3, 2.75, 0.33, {vidrio: VID, marco: 0x3b4143, nx: 2, saliente: 0.08});
  ventana('frente', 0.5, 2.4, 2.85, 3.7, 0.33, {vidrio: VID, marco: 0x3b4143, nx: 2});
  // glazed bays with blue-green tiled base
  const bahias = [[2.7, 4.7], [4.95, 6.75], [8.55, 10.4]];
  for (const [a, b] of bahias) {
    caja(a, b, 0.3, 0.95, 0.2, 0.35, 'liso', TEAL);
    ventana('frente', a, b, 0.95, 3.7, 0.33, {vidrio: VID, marco: 0x9aa3a0, grosor: 0.06, nx: 3, ny: 4});
  }
  ventana('frente', 6.95, 8.35, 0.3, 3.7, 0.33, {vidrio: VID, marco: 0xb8bdb8, nx: 2, ny: 5, saliente: 0.08});
  for (const x of [4.76, 6.8, 8.4, 10.5]) {
    caja(x, x + 0.13, 0.3, 3.8, 0.15, 0.35, 'liso', 0xc9cbc6);
  }
  caja(10.7, 11.3, 0, 3.8, 0.2, 0.35, 'liso', 0x35383b);

  // ---------- Ground floor, right (bakery front) ----------
  pano('frente', 11.3, 17, 0, 4.4, 0.78, 'liso', OSCURO);
  caja(11.3, 17, 4.05, 4.45, 0.5, 0.8, 'liso', OSCURO);
  rejilla(11.6, 16.8, 3.2, 4.0, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 0.78, {vidrio: 0x55646a, marco: 0xa8aeac});
  }, {margenX: 0.03, margenY: 0});
  caja(11.6, 15.0, 0.3, 0.95, 0.65, 0.8, 'liso', TEAL);
  ventana('frente', 11.6, 13.3, 0.95, 3.15, 0.78, {vidrio: VID, marco: 0xa8aeac});
  ventana('frente', 13.3, 15.0, 0.95, 3.15, 0.78, {vidrio: VID, marco: 0xa8aeac});
  ventana('frente', 15.2, 16.8, 0.3, 3.15, 0.78, {vidrio: VID, marco: 0xa8aeac, nx: 2});
  aviso('frente', 12.1, 14.5, 2.55, 2.9, 0.68, 'BOULANGERIE', {fondo: 0x2b3436, tinta: 0xcdb676});
  caja(12.1, 14.5, 2.53, 2.92, 0.69, 0.79, 'liso', 0x2b3436);

  // ---------- Raised terrace, steps and white planters ----------
  caja(0, 11.3, 0, 0.3, -1.1, 0.35, 'concreto', 0xaaa59b);
  caja(11.3, 17, 0, 0.3, -1.1, 0.8, 'concreto', 0xaaa59b);
  caja(0.4, 2.5, 0, 0.15, -1.45, -1.1, 'concreto', 0xb4afa5);
  const jard = [[2.7, 6.6], [6.7, 10.7], [10.8, 14.9]];
  for (const [a, b] of jard) {
    caja(a, b, 0, 0.95, -1.48, -1.0, 'liso', 0xe4e2dc);
    techo(a + 0.07, b - 0.07, -1.41, -1.07, 0.96, 'liso', 0x4d5b32);
  }

  // ---------- Dark canopy on the left ----------
  inclinado(0.05, 4.7, 3.35, -1.4, 4.3, -0.1, 'liso', 0x2d2f32);
  caja(0.05, 4.7, 3.2, 3.36, -1.44, -1.36, 'metal', 0x1f2123);
  for (const x of [0.08, 2.55, 4.6]) {
    caja(x, x + 0.08, 0, 3.3, -1.42, -1.34, 'metal', 0x1f2123);
  }

  // ---------- Black and white striped awning ----------
  const n = 26, t0 = 5.0, t1 = 10.3, w = (t1 - t0) / n;
  for (let i = 0; i < n; i++) {
    const a = t0 + i * w, c = i % 2 ? 0xecebe6 : 0x34383a;
    inclinado(a, a + w, 2.95, -1.4, 4.3, -0.1, 'liso', c);
    cuad([a, 2.95, -1.4], [a + w, 2.95, -1.4], [a + w, 2.68, -1.4], [a, 2.68, -1.4], 'liso', c);
  }
  for (const x of [t0 + 0.02, t1 - 0.06]) {
    caja(x, x + 0.04, 2.9, 2.94, -1.4, 0.35, 'metal', METAL);
  }

  // ---------- Inferred rear facade ----------
  for (let f = 0; f < 2; f++) {
    const y = f ? 5.3 : 1.2;
    rejilla(4.2, 16.2, y, y + 1.6, 5, 1, (a0, a1, y0, y1, i) => {
      if (f === 0 && i === 2) {
        ventana('fondo', a0, a1, 0.05, 2.6, 25, {vidrio: 0x4b5153, marco: METAL, nx: 2, saliente: 0.05});
      } else {
        ventana('fondo', a0, a1, y0, y1, 25, {vidrio: VID, marco: METAL, nx: 2, saliente: 0.05});
      }
    }, {margenX: 0.35, margenY: 0});
  }
  caja(3.3, 17, 4.3, 4.45, 25, 25.04, 'liso', 0xb9b6ae);
}
