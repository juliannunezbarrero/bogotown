export const medidas = { ancho: 10.2, fondo: 23.7, alto: 6.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10.2, D = 23.7, H = 6.7;
  const OSC = 0x34373c, BLANCO = 0xd3d6d6, VID = 0x71828a, MURO = 0xaaa79f;
  const AZUL = 0x1d459c, GRIS = 0x8b8f91, NEGRO = 0x26282c;
  const zg = 0.6;            // recessed glazing plane
  const zb = D - 0.1;        // back wall plane

  // ---------- massing ----------
  caja(0.05, W - 0.05, 0, 6.0, zg, zb, 'concreto', MURO);
  // perimeter parapets
  caja(0, 0.22, 5.9, 6.55, zg, zb, 'concreto', MURO);
  caja(W - 0.22, W, 5.9, 6.55, zg, zb, 'concreto', MURO);
  caja(0.22, W - 0.22, 5.9, 6.55, zb - 0.2, zb, 'concreto', MURO);
  // side pilasters on the party walls
  for (let i = 0; i < 6; i++) {
    const z = 0.6 + i * 4.52;
    caja(0, 0.06, 0, 5.9, z, z + 0.35, 'concreto', 0x99968f);
    caja(W - 0.06, W, 0, 5.9, z, z + 0.35, 'concreto', 0x99968f);
  }

  // ---------- roof: low metal gable behind the parapet ----------
  const zr = 12.1;
  inclinado(0.22, W - 0.22, 6.02, zg, 6.45, zr, 'metal', 0x9a9fa1);
  inclinado(0.22, W - 0.22, 6.45, zr, 6.02, zb - 0.2, 'metal', 0x9a9fa1);
  caja(0.22, W - 0.22, 6.38, 6.5, zr - 0.15, zr + 0.15, 'metal', GRIS);
  for (let i = 0; i < 3; i++) {
    const x = 1.6 + i * 2.8;
    inclinado(x, x + 1.1, 6.145, 3.5, 6.41, 10.5, 'vidrio', 0xb4c2c6);
    inclinado(x, x + 1.1, 6.41, 13.7, 6.145, 20.7, 'vidrio', 0xb4c2c6);
  }

  // ---------- dark fascia ----------
  caja(0, W, 5.2, H, 0, zg + 0.25, 'liso', OSC);
  caja(0, W, 5.14, 5.22, -0.04, zg, 'metal', GRIS);
  caja(0, W, 6.62, H, -0.04, zg + 0.25, 'metal', 0x4a4d52);
  for (let i = 1; i < 6; i++) {
    const x = i * W / 6;
    pano('frente', x - 0.012, x + 0.012, 5.22, 6.62, -0.006, 'liso', 0x25272b);
  }

  // ---------- sign ----------
  const s0 = 1.6, s1 = 7.7, sy0 = 5.4, sy1 = 6.5, zs = -0.1;
  caja(s0, s1, sy0, sy1, zs, 0, 'liso', 0xcdd4dc);
  aviso('frente', 2.75, 6.65, sy0 + 0.08, sy1 - 0.08, zs - 0.01, 'AUTO FÁCIL', {fondo: 0xcdd4dc, tinta: AZUL});
  const q = (x0, x1, y0, y1, inc, col) => cuad(
    [x0, y0, zs - 0.015], [x1, y0, zs - 0.015],
    [x1 + inc, y1, zs - 0.015], [x0 + inc, y1, zs - 0.015], 'liso', col);
  // left emblem
  q(1.95, 2.4, 5.58, 5.74, 0.07, AZUL);
  q(2.25, 2.45, 5.74, 5.9, 0.07, AZUL);
  q(1.95, 2.5, 5.9, 6.04, 0.07, NEGRO);
  q(1.95, 2.17, 6.04, 6.18, 0.07, AZUL);
  q(1.99, 2.58, 6.18, 6.34, 0.07, AZUL);
  // right slanted stripes
  q(6.75, 6.93, 5.53, 6.37, 0.36, NEGRO);
  q(6.97, 7.25, 5.53, 6.37, 0.36, AZUL);

  // ---------- white frame: end fins, mid beam and canopy ----------
  caja(0, 0.2, 0, 5.2, 0, zg, 'liso', BLANCO);
  caja(W - 0.2, W, 0, 5.2, 0, zg, 'liso', BLANCO);
  caja(0, W, 3.3, 3.55, -0.45, zg, 'metal', BLANCO);
  caja(0, W, 3.24, 3.3, -0.38, zg, 'metal', GRIS);
  caja(0.2, W - 0.2, 3.55, 3.68, 0.35, zg, 'liso', BLANCO);

  // ---------- upper glazing: continuous band ----------
  const n = 6, u0 = 0.2, u1 = W - 0.2, paso = (u1 - u0) / n;
  for (let i = 0; i < n; i++) {
    const a = u0 + i * paso;
    ventana('frente', a + 0.05, a + paso - 0.05, 3.7, 5.14, zg,
      {vidrio: VID, marco: BLANCO, grosor: 0.06, nx: 1, ny: 1});
    if (i > 0) caja(a - 0.06, a + 0.06, 3.55, 5.2, 0.38, zg, 'metal', BLANCO);
  }

  // ---------- ground floor ----------
  const p0 = 3.35, p1 = 5.75;
  const vitrina = (a0, a1, k) => {
    const w = (a1 - a0) / k;
    for (let i = 0; i < k; i++) {
      const a = a0 + i * w;
      ventana('frente', a + 0.03, a + w - 0.03, 0.15, 2.36, zg,
        {vidrio: VID, marco: BLANCO, grosor: 0.06, nx: 1, ny: 1});
      ventana('frente', a + 0.03, a + w - 0.03, 2.42, 3.2, zg,
        {vidrio: 0x7f8f95, marco: BLANCO, grosor: 0.06, nx: 1, ny: 1});
      if (i > 0) caja(a - 0.05, a + 0.05, 0, 3.24, 0.42, zg, 'metal', BLANCO);
    }
    caja(a0, a1, 0, 0.14, 0.45, zg, 'concreto', 0x77787a);
  };
  vitrina(0.2, p0, 2);
  vitrina(p1, W - 0.2, 3);

  // dark entrance portal, built around a recessed door
  const d0 = 3.75, d1 = 4.75, zp = 0.08;
  caja(p0, d0, 0, 3.24, zp, zg, 'liso', OSC);
  caja(d1, p1, 0, 3.24, zp, zg, 'liso', OSC);
  caja(d0, d1, 2.35, 3.24, zp, zg, 'liso', OSC);
  caja(d0, d1, 0, 0.05, zp, zg, 'concreto', 0x808080);
  ventana('frente', d0 + 0.02, d1 - 0.02, 0.05, 2.33, zg,
    {vidrio: 0x66767e, marco: BLANCO, grosor: 0.07, nx: 2, ny: 1});
  caja(4.29, 4.33, 0.9, 1.4, 0.48, zg, 'metal', 0xc4c7c8);

  // round white logo on the portal
  const cx = 5.25, cy = 2.62, r = 0.38, zc = zp - 0.015;
  const pt = k => [cx + r * Math.cos(k * Math.PI / 12), cy + r * Math.sin(k * Math.PI / 12), zc];
  for (let k = 0; k < 24; k += 2) {
    cuad([cx, cy, zc], pt(k), pt(k + 1), pt(k + 2), 'liso', 0xf0f1ef);
  }

  // ---------- back facade ----------
  rejilla(0.8, W - 0.8, 3.7, 5.1, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, zb, {vidrio: VID, marco: GRIS, nx: 2, ny: 1});
  }, {margenX: 0.3, margenY: 0.1});
  ventana('fondo', 5.4, 8.8, 1.1, 2.5, zb, {vidrio: VID, marco: GRIS, nx: 3, ny: 1});
  caja(1.4, 2.5, 0, 2.2, zb, zb + 0.05, 'metal', 0x63686b);
  caja(0.05, W - 0.05, 3.2, 3.4, zb, zb + 0.06, 'concreto', 0x99968f);
}
