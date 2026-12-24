export const medidas = { ancho: 20.1, fondo: 57.7, alto: 8.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 20.1, D = 57.7;
  const LAD = 0x8a5444, LAD2 = 0x7f4c3e, BLANCO = 0xe2e2e0, OSCURO = 0x26262a;
  const NARANJA = 0xe8663a, NEGRO = 0x2a2422, VID = 0x2b3336, REMATE = 0x4a3a34;
  const R = 0.4;            // depth of the shopfront recess
  const xi = 0.06, xd = W - 0.06, zb = D - 0.06;

  // ---------- Main volume and roof ----------
  caja(xi, xd, 0, 7.5, R, zb, 'ladrillo', LAD2);
  techo(xi + 0.25, xd - 0.25, R, zb - 0.25, 7.52, 'concreto', 0x85827c);

  // Side and rear parapets
  caja(xi, xi + 0.25, 7.5, 8.08, R, zb, 'ladrillo', LAD2);
  caja(xd - 0.25, xd, 7.5, 8.08, R, zb, 'ladrillo', LAD2);
  caja(xi + 0.25, xd - 0.25, 7.5, 8.08, zb - 0.25, zb, 'ladrillo', LAD2);
  caja(0, 0.36, 8.08, 8.18, R, D, 'liso', REMATE);
  caja(W - 0.36, W, 8.08, 8.18, R, D, 'liso', REMATE);
  caja(0.36, W - 0.36, 8.08, 8.18, D - 0.36, D, 'liso', REMATE);

  // ---------- Main facade: horizontal bands ----------
  caja(0, W, 3.35, 3.9, 0, R, 'liso', BLANCO);
  caja(0, W, 3.9, 5.32, 0, R, 'ladrillo', LAD);
  caja(0, W, 5.32, 6.02, -0.04, R, 'liso', BLANCO);
  caja(0, W, 6.02, 8.08, 0, R, 'ladrillo', LAD);
  caja(0, W, 8.08, 8.2, -0.06, R, 'liso', REMATE);

  // Vertical joint in the brickwork near the right end
  pano('frente', 19.5, 19.55, 3.9, 5.32, -0.012, 'liso', 0x5a372e);
  pano('frente', 19.5, 19.55, 6.02, 8.08, -0.012, 'liso', 0x5a372e);

  // White piers
  const pilas = [[0, 1.15], [7.1, 7.6], [13.3, 13.85], [19.0, W]];
  for (const [a, b] of pilas) caja(a, b, 0, 3.35, 0, R, 'liso', BLANCO);

  // ---------- Shopfronts ----------
  const vanos = [[1.15, 7.1, 4], [7.6, 13.3, 4], [13.85, 19.0, 2]];
  for (const [a, b, n] of vanos) {
    // Brick sill, dark lintel and glazing, all set back
    caja(a, b, 0, 0.35, 0.08, R, 'ladrillo', LAD2);
    caja(a, b, 2.85, 3.35, 0.2, R, 'liso', NEGRO);
    ventana('frente', a, b, 0.35, 2.85, R - 0.02,
      { vidrio: VID, marco: OSCURO, grosor: 0.08, saliente: 0.07, nx: n, ny: 1 });

    // Striped awning with a scalloped valance
    const x0 = a + 0.05, x1 = b - 0.05, tiras = 14, w = (x1 - x0) / tiras;
    const yA = 3.27, yB = 2.75, zF = -0.8;
    for (let i = 0; i < tiras; i++) {
      const u = x0 + i * w, v = u + w;
      const col = i % 2 === 0 ? NARANJA : NEGRO;
      cuad([u, yB, zF], [v, yB, zF], [v, yA, 0.2], [u, yA, 0.2], 'liso', col);
      cuad([u, 2.58, zF], [v, 2.58, zF], [v, yB, zF], [u, yB, zF], 'liso', NARANJA);
      cuad([u + w * 0.25, 2.49, zF], [v - w * 0.25, 2.49, zF],
           [v, 2.58, zF], [u, 2.58, zF], 'liso', NARANJA);
    }
    // Awning frame: front bar and side arms
    caja(x0, x1, yB - 0.04, yB, zF + 0.01, zF + 0.05, 'metal', 0x3a3836);
    for (const xb of [x0, x1 - 0.04]) {
      caja(xb, xb + 0.04, yB - 0.04, yB, zF + 0.05, R, 'metal', 0x3a3836);
    }
  }

  // Posters in the third shop window
  const zp = R - 0.11;
  caja(14.4, 16.3, 0.5, 2.5, zp, R, 'liso', 0x5b2b3c);
  pano('frente', 14.6, 16.1, 2.12, 2.36, zp - 0.012, 'liso', 0x9aa79a);
  pano('frente', 14.75, 15.95, 1.45, 1.95, zp - 0.012, 'liso', 0x9a4350);
  pano('frente', 14.75, 15.95, 0.75, 1.25, zp - 0.012, 'liso', 0x7c3546);
  caja(16.6, 18.5, 0.5, 2.5, zp, R, 'liso', 0x35265f);
  aviso('frente', 16.85, 18.25, 1.85, 2.3, zp - 0.015, 'Roku', { fondo: 0x35265f, tinta: 0xf0eef5 });
  pano('frente', 16.85, 18.25, 0.8, 1.55, zp - 0.012, 'liso', 0x4d3c91);

  // Small street plate on the left pier
  caja(0.35, 0.95, 2.55, 2.8, -0.03, 0, 'liso', 0x2f5a48);
  pano('frente', 0.42, 0.88, 2.64, 2.71, -0.042, 'liso', 0xd5ddd6);

  // Low brick planters along the base
  for (const [a, b] of [[0.3, 7.35], [7.35, 13.1], [13.85, 19.5]]) {
    caja(a, b, 0, 0.3, -0.6, 0, 'ladrillo', 0x84503f);
    const n = Math.round((b - a) / 0.6), w = (b - a - 0.2) / n;
    for (let i = 0; i < n; i++) {
      const h = 0.42 + 0.05 * ((i * 7) % 4);
      caja(a + 0.1 + i * w, a + 0.1 + (i + 1) * w, 0.3, h, -0.5, -0.1,
        'liso', i % 2 ? 0x46592f : 0x3b4d2a);
    }
  }

  // ---------- Floodlights on the parapet ----------
  for (const x of [1.0, 4.7, 8.4, 12.1, 15.8, 19.2]) {
    caja(x - 0.03, x + 0.03, 8.2, 8.45, 0.1, 0.16, 'metal', 0x2c2c2e);
    caja(x - 0.03, x + 0.03, 8.39, 8.45, -0.75, 0.1, 'metal', 0x2c2c2e);
    caja(x - 0.2, x + 0.2, 8.36, 8.66, -1.05, -0.75, 'metal', 0x343638);
    cuad([x - 0.17, 8.355, -1.03], [x + 0.17, 8.355, -1.03],
         [x + 0.17, 8.355, -0.77], [x - 0.17, 8.355, -0.77], 'liso', 0xc9ccc8);
  }

  // ---------- Side walls: brick with concrete structure ----------
  const nz = 9, paso = (D - 0.4 - R) / nz;
  for (let i = 0; i <= nz; i++) {
    const z = R + i * paso;
    caja(0, xi, 0, 8.08, z, z + 0.4, 'concreto', 0xaaa59c);
    caja(xd, W, 0, 8.08, z, z + 0.4, 'concreto', 0xaaa59c);
    if (i < nz) {
      caja(0, xi, 3.6, 3.9, z + 0.4, z + paso, 'concreto', 0xaaa59c);
      caja(xd, W, 3.6, 3.9, z + 0.4, z + paso, 'concreto', 0xaaa59c);
    }
  }

  // ---------- Rear facade ----------
  caja(xi, xd, 3.6, 3.9, zb, D, 'concreto', 0xaaa59c);
  for (const x of [xi, 6.6, 13.1, xd - 0.4]) {
    caja(x, x + 0.4, 0, 3.6, zb, D, 'concreto', 0xaaa59c);
    caja(x, x + 0.4, 3.9, 8.08, zb, D, 'concreto', 0xaaa59c);
  }
  for (const [a, b] of [[1.2, 5.9], [7.7, 12.4], [14.2, 18.9]]) {
    ventana('fondo', a, b, 5.3, 6.5, zb, { vidrio: VID, marco: 0x55585a, saliente: 0.05, nx: 4 });
  }
  // Loading shutter and service door
  caja(8.0, 12.0, 0, 3.2, zb, zb + 0.04, 'metal', 0x8d9192);
  for (let i = 1; i < 10; i++) {
    pano('fondo', 8.0, 12.0, i * 0.32, i * 0.32 + 0.03, zb + 0.05, 'metal', 0x5e6263);
  }
  caja(15.6, 16.6, 0, 2.2, zb, zb + 0.04, 'metal', 0x54585a);

  // ---------- Roof: skylights and equipment ----------
  for (let i = 0; i < 6; i++) {
    const z = 9 + i * 7.5;
    for (const x of [4.2, 12.9]) {
      caja(x, x + 3, 7.5, 7.72, z, z + 1.4, 'metal', 0x9a9d9c);
      techo(x + 0.1, x + 2.9, z + 0.1, z + 1.3, 7.735, 'vidrio', 0x9fb0b5);
    }
  }
  for (const z of [13, 28, 43]) {
    caja(9.1, 11.0, 7.5, 8.4, z, z + 1.5, 'metal', 0xa9adac);
    pano('frente', 9.25, 10.85, 7.65, 8.25, z - 0.012, 'metal', 0x5c6061);
  }
}
