export const medidas = { ancho: 13.1, fondo: 12.6, alto: 7.25 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const B = 0xa17460, B2 = 0x8a604e, B3 = 0x74503f, MARCO = 0x35271f, VID = 0x35424a;
  const GRIS = 0xb3afa8, OSC = 0x3b3835, TECHO = 0x85807a, CONC = 0xb9b5ad;
  const L = 0.12, R = 12.8, H = 7.2, HR = 6.75, ZM = 7.05, ZB = 12.25, XB = 3.75;

  // ---------- main volumes ----------
  caja(L, R, 0, HR, 1.4, ZM, 'ladrillo', B);
  caja(XB, R, 0, HR, ZM, ZB, 'ladrillo', B);
  techo(L + 0.02, R - 0.02, 1.2, ZM - 0.02, HR + 0.02, 'concreto', TECHO);
  techo(XB + 0.02, R - 0.02, ZM - 0.02, ZB - 0.02, HR + 0.02, 'concreto', TECHO);

  // cores behind the front wall layers
  caja(L, 2.1, 0, HR, 1.2, 1.4, 'ladrillo', B);
  caja(2.1, 2.6, 0, H, 0.9, 1.4, 'ladrillo', B);
  caja(2.6, 9.4, 0, HR, 0.65, 1.4, 'ladrillo', B);

  // side and back parapets
  caja(L, L + 0.25, HR, H, 1.2, ZM, 'ladrillo', B);
  caja(R - 0.25, R, HR, H, 1.4, ZB, 'ladrillo', B);
  caja(L, XB + 0.25, HR, H, ZM - 0.25, ZM, 'ladrillo', B);
  caja(XB, XB + 0.25, HR, H, ZM, ZB, 'ladrillo', B);
  caja(XB, R, HR, H, ZB - 0.25, ZB, 'ladrillo', B);

  // ---------- front wall layer with splayed window recesses ----------
  const Y = [0.55, 2.5, 3.3, 5.75];
  function derrame(o0, o1, y0, y1, i0, i1, j0, j1, p, q){
    cuad([o0, y0, p], [i0, j0, q], [i0, j1, q], [o0, y1, p], 'ladrillo', B2);
    cuad([o1, y0, p], [i1, j0, q], [i1, j1, q], [o1, y1, p], 'ladrillo', B2);
    cuad([o0, y1, p], [i0, j1, q], [i1, j1, q], [o1, y1, p], 'ladrillo', B3);
    cuad([o0, y0, p], [i0, j0, q], [i1, j0, q], [o1, y0, p], 'ladrillo', B);
  }
  function muro(x0, x1, p, d, cols){
    const q = p + d;
    let x = x0;
    for (const c of cols) {
      const a = c[0], b = c[1], s = c[2];
      caja(x, a, 0, H, p, q, 'ladrillo', B);
      caja(a, b, 0, Y[0], p, q, 'ladrillo', B);
      caja(a, b, Y[1], Y[2], p, q, 'ladrillo', B);
      caja(a, b, Y[3], H, p, q, 'ladrillo', B);
      // upper window
      const i0 = a + s, i1 = b - s;
      derrame(a, b, Y[2], Y[3], i0, i1, 3.6, 5.5, p, q);
      ventana('frente', i0, i1, 3.6, 5.5, q, {vidrio: VID, marco: MARCO});
      const m = (b - a) > 2 ? 0.32 : 0.24;
      caja(i1 - m - 0.05, i1 - m, 3.6, 5.5, q - 0.05, q, 'metal', MARCO);
      caja(i1 - m, i1, 4.15, 4.2, q - 0.05, q, 'metal', MARCO);
      if ((b - a) > 2) {
        caja(i0 + m, i0 + m + 0.05, 3.6, 5.5, q - 0.05, q, 'metal', MARCO);
        caja(i0, i0 + m, 4.15, 4.2, q - 0.05, q, 'metal', MARCO);
      }
      // soldier course and sill
      caja(a - 0.1, b + 0.1, Y[3], Y[3] + 0.22, p - 0.025, p, 'ladrillo', B3);
      caja(a - 0.08, b + 0.08, Y[2] - 0.08, Y[2], p - 0.05, p, 'ladrillo', B2);
      // ground floor window
      derrame(a, b, Y[0], Y[1], a + s * 0.6, b - s * 0.6, 0.65, 2.35, p, q);
      ventana('frente', a + s * 0.6, b - s * 0.6, 0.65, 2.05, q, {vidrio: 0x2a3034, marco: MARCO, nx: (b - a) > 2 ? 4 : 2});
      caja(a + s * 0.6, b - s * 0.6, 2.05, 2.35, q - 0.07, q, 'liso', 0x463a33);
      x = b;
    }
    caja(x, x1, 0, H, p, q, 'ladrillo', B);
  }
  muro(L, 2.1, 0.9, 0.3, [[0.6, 1.95, 0.2]]);
  muro(2.6, 9.4, 0.35, 0.3, [[2.9, 5.6, 0.3], [6.25, 8.95, 0.3]]);

  // chamfer between the set-back left bay and the main plane
  cuad([2.1, 0, 0.9], [2.6, 0, 0.35], [2.6, H, 0.35], [2.1, H, 0.9], 'ladrillo', B2);
  cuad([2.1, H, 0.9], [2.35, H, 0.625], [2.6, H, 0.35], [2.6, H, 0.9], 'ladrillo', B2);

  // small neon sign in the ground floor window
  pano('frente', 7.2, 8.0, 1.5, 1.85, 0.62, 'liso', 0xb8402f);
  pano('frente', 7.3, 7.9, 1.6, 1.75, 0.61, 'liso', 0xe9d9c0);

  // ---------- sign and entrance bay ----------
  const P = 0.12;
  caja(9.4, 10.0, 0, H, P, 1.4, 'ladrillo', B);
  caja(12.2, R, 0, H, P, 1.4, 'ladrillo', B);
  caja(10.0, 12.2, 2.35, H, P, 1.4, 'ladrillo', B);
  caja(10.0, 12.2, 0, 0.08, P, 1.4, 'concreto', CONC);
  ventana('frente', 10.05, 11.5, 0.08, 2.3, 1.4, {vidrio: 0x2b3334, marco: 0x2c2a28, nx: 2});
  caja(11.5, 12.2, 0.08, 2.35, 1.3, 1.4, 'liso', 0x2f5d55);
  caja(11.6, 12.1, 0.2, 2.1, 1.26, 1.3, 'liso', 0x2c4a78);
  // rolled shutter and lintel
  caja(10.0, 12.2, 2.12, 2.35, P + 0.05, P + 0.35, 'metal', 0x77736d);
  for (let i = 0; i < 3; i++) caja(10.0, 12.2, 2.14 + i * 0.07, 2.17 + i * 0.07, P + 0.02, P + 0.05, 'metal', 0x9a968f);
  caja(9.4, R, 2.4, 2.52, P - 0.06, P, 'ladrillo', B3);
  caja(9.4, R, 2.95, 3.08, P - 0.08, P, 'ladrillo', B2);
  caja(9.4, R, 3.08, 3.18, P - 0.13, P, 'ladrillo', B3);
  // pale concrete fin beside the entrance
  caja(12.1, 12.78, 0, 2.4, -0.28, P, 'concreto', 0xc4c0b8);
  caja(12.4, 12.43, 0, 2.4, -0.3, -0.28, 'concreto', 0x9d9991);

  // large sign
  caja(9.6, 12.65, 3.5, 5.95, P - 0.16, P, 'metal', 0x2f6044);
  caja(9.7, 12.55, 3.6, 5.85, P - 0.19, P - 0.16, 'liso', 0xe6e9e4);
  aviso('frente', 10.35, 12.45, 4.72, 5.75, P - 0.2, 'Nico', {fondo: 0xe6e9e4, tinta: 0x3f8f52});
  aviso('frente', 10.65, 12.45, 3.7, 4.72, P - 0.2, 'fan.', {fondo: 0xe6e9e4, tinta: 0x3f8f52});

  // ---------- ledge with awning cassette and conduits ----------
  function repisa(x0, x1, p){
    caja(x0, x1, 2.98, 3.1, p - 0.16, p, 'ladrillo', B2);
    caja(x0, x1, 2.86, 2.98, p - 0.3, p, 'metal', GRIS);
    caja(x0, x1, 2.76, 2.82, p - 0.1, p, 'metal', OSC);
    caja(x0, x1, 2.6, 2.63, p - 0.05, p, 'metal', GRIS);
  }
  repisa(L, 2.1, 0.9);
  repisa(2.6, 9.4, 0.35);
  cuad([2.1, 2.86, 0.6], [2.6, 2.86, 0.05], [2.6, 2.98, 0.05], [2.1, 2.98, 0.6], 'metal', GRIS);
  cuad([2.1, 2.98, 0.6], [2.6, 2.98, 0.05], [2.6, 2.98, 0.35], [2.1, 2.98, 0.9], 'metal', GRIS);

  // wall floodlights and small fixtures
  for (const f of [[1.25, 0.9], [5.85, 0.35]]) {
    caja(f[0] - 0.12, f[0] + 0.12, 6.0, 6.2, f[1] - 0.18, f[1], 'metal', 0x6f6d69);
    caja(f[0] - 0.1, f[0] + 0.1, 6.02, 6.18, f[1] - 0.2, f[1] - 0.18, 'liso', 0xd6d4cc);
  }
  for (const x of [2.75, 5.9, 9.15]) caja(x - 0.08, x + 0.08, 2.4, 2.58, 0.17, 0.35, 'metal', OSC);

  // ---------- brick cornice with dentils ----------
  function cornisaF(x0, x1, p){
    caja(x0, x1, 6.7, 6.8, p - 0.05, p, 'ladrillo', B3);
    caja(x0, x1, 6.94, 7.06, p - 0.1, p, 'ladrillo', B2);
    caja(x0, x1, 7.06, 7.25, p - 0.14, p + 0.3, 'ladrillo', B3);
    const n = Math.floor((x1 - x0) / 0.24), w = (x1 - x0) / n;
    for (let i = 0; i < n; i++) caja(x0 + i * w + 0.05, x0 + i * w + 0.17, 6.8, 6.94, p - 0.08, p, 'ladrillo', B2);
  }
  cornisaF(L, 2.1, 0.9);
  cornisaF(2.6, 9.4, 0.35);
  cornisaF(9.4, R, P);
  cuad([2.1, 6.94, 0.76], [2.6, 6.94, 0.21], [2.6, 7.25, 0.21], [2.1, 7.25, 0.76], 'ladrillo', B3);
  cuad([2.1, 7.25, 0.76], [2.6, 7.25, 0.21], [2.6, 7.25, 0.9], [2.1, 7.25, 0.9], 'ladrillo', B3);

  // right side cornice
  caja(R, R + 0.05, 6.7, 6.8, P, ZB, 'ladrillo', B3);
  caja(R, R + 0.1, 6.94, 7.06, P, ZB, 'ladrillo', B2);
  caja(R - 0.28, R + 0.14, 7.06, 7.25, P, ZB, 'ladrillo', B3);
  for (let i = 0; i < 50; i++) {
    const z = P + 0.05 + i * 0.242;
    caja(R, R + 0.08, 6.8, 6.94, z, z + 0.12, 'ladrillo', B2);
  }
  // plain copings on the remaining parapets
  caja(L, L + 0.28, H, 7.25, 1.2, ZM, 'ladrillo', B3);
  caja(L, XB + 0.28, H, 7.25, ZM - 0.28, ZM, 'ladrillo', B3);
  caja(XB, XB + 0.28, H, 7.25, ZM, ZB, 'ladrillo', B3);
  caja(XB, R - 0.28, H, 7.25, ZB - 0.28, ZB, 'ladrillo', B3);

  // ---------- right side facade ----------
  caja(R, R + 0.07, 3.0, 3.16, P, ZB, 'ladrillo', B2);
  const VZ = [4.3, 6.3, 8.3, 10.3];
  for (const z of VZ) {
    ventana('der', z, z + 1.3, 3.7, 5.5, R, {vidrio: VID, marco: MARCO, nx: 2});
    caja(R, R + 0.04, 5.57, 5.77, z - 0.1, z + 1.4, 'ladrillo', B3);
    caja(R, R + 0.08, 3.54, 3.63, z - 0.1, z + 1.4, 'ladrillo', B2);
  }
  const VERDE = 0x2c5544;
  for (let i = 0; i < 3; i++) {
    const z0 = 3.4 + i * 2.1, z1 = z0 + 1.8, X = 13.07;
    ventana('der', z0 + 0.15, z1 - 0.15, i === 1 ? 0.05 : 0.7, 2.35, R, {vidrio: 0x2a3034, marco: MARCO, nx: 2});
    cuad([R, 2.95, z0], [R, 2.95, z1], [X, 2.42, z1], [X, 2.42, z0], 'liso', VERDE);
    cuad([X, 2.42, z0], [X, 2.42, z1], [X, 2.25, z1], [X, 2.25, z0], 'liso', 0x3d6d57);
    cuad([R, 2.95, z0], [R, 2.68, z0], [X, 2.42, z0], [X, 2.42, z0 + 0.01], 'liso', VERDE);
    cuad([R, 2.95, z1], [R, 2.68, z1], [X, 2.42, z1], [X, 2.42, z1 - 0.01], 'liso', VERDE);
  }
  ventana('der', 10.2, 11.7, 0.7, 2.35, R, {vidrio: 0x2a3034, marco: MARCO, nx: 2});

  // ---------- back (inferred) ----------
  rejilla(4.4, 12.2, 3.6, 5.6, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0 + 0.55, a1 - 0.55, y0 + 0.2, y1 - 0.2, ZB, {vidrio: VID, marco: MARCO, nx: 2});
  });
  ventana('fondo', 8.0, 9.5, 1.0, 2.2, ZB, {vidrio: VID, marco: MARCO, nx: 2});
  caja(5.0, 6.0, 0, 2.2, ZB, ZB + 0.05, 'metal', 0x5b5854);
  ventana('fondo', 1.2, 2.5, 3.8, 5.3, ZM, {vidrio: VID, marco: MARCO, nx: 2});
}
