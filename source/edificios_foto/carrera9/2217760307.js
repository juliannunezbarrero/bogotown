export const medidas = { ancho: 17.8, fondo: 19.7, alto: 16.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xd0cbbd, W2 = 0xc2bdaf, B = 0x43363a, T = 0x34343a, G = 0x3d4850, M = 0x29262a;
  const H = 13.9, R = 16.7, L = 0.1, D = 17.7, F = 19.6;
  const piso = i => 0.15 + i * 2.65;
  const op = { vidrio: G, marco: M };

  // truncated-pyramid roof: base rectangle to top rectangle
  function tronco(x0, x1, z0, z1, X0, X1, Z0, Z1, cIzq, cDer) {
    const a = [x0, H, z0], b = [x1, H, z0], c = [x1, H, z1], d = [x0, H, z1];
    const e = [X0, R, Z0], f = [X1, R, Z0], g = [X1, R, Z1], h = [X0, R, Z1];
    cuad(a, b, f, e, 'liso', T);
    cuad(b, c, g, f, 'liso', cDer);
    cuad(c, d, h, g, 'liso', T);
    cuad(d, a, e, h, 'liso', cIzq);
    techo(X0, X1, Z0, Z1, R, 'liso', T);
  }

  // ---------- main volumes ----------
  // left block, with side recess
  caja(L, 8, 0, H, 1, 7.6, 'liso', W);
  caja(0.9, 8, 0, 13.4, 7.6, 11, 'liso', B);
  caja(L, 8, 13.4, H, 7.6, 11, 'liso', W);
  caja(L, 8, 0, H, 11, 15.5, 'liso', W);
  // right block, with side recess
  caja(10, D, 0, H, 1, 7, 'liso', W);
  caja(10, 16.9, 0, 13.4, 7, 11, 'liso', B);
  caja(10, D, 13.4, H, 7, 11, 'liso', W);
  caja(10, D, 0, H, 11, 15.5, 'liso', W);
  // rear body
  caja(1.2, 16.6, 0, H, 15.5, F, 'liso', W);
  // central stair core
  caja(8, 10, 0, 13.6, 1.8, 15.5, 'liso', B);
  caja(8, 10, 13.6, 16.2, 2.6, 15.5, 'liso', T);

  // ---------- front bays, with recessed brown strips ----------
  function cuerpo(x0, a, b, x1) {
    caja(x0, a, 0, H, 0, 1, 'liso', W);
    caja(b, x1, 0, H, 0, 1, 'liso', W);
    caja(a, b, 13.05, H, 0, 1, 'liso', W);
    caja(a, b, 0, 13.05, 0.22, 1, 'liso', B);
  }
  cuerpo(2.2, 2.9, 4.9, 8);
  cuerpo(10, 11.7, 13.6, 14.4);

  for (let i = 0; i < 5; i++) {
    const y = piso(i);
    // window on the left half of the left strip
    ventana('frente', 2.98, 3.88, y + 0.75, y + 2.75, 0.22, { vidrio: G, marco: M, ny: 2 });
    // window on the right half of the right strip
    ventana('frente', 12.68, 13.52, y + 0.75, y + 2.75, 0.22, { vidrio: G, marco: M, ny: 2 });
    pano('frente', 2.95, 4.85, y + 0.28, y + 0.33, 0.21, 'liso', 0x2f272a);
    pano('frente', 11.75, 13.55, y + 0.28, y + 0.33, 0.21, 'liso', 0x2f272a);

    // projecting box windows
    if (i > 0) {
      caja(5.8, 7.15, y + 0.8, y + 2.5, -0.38, 0, 'liso', W2);
      ventana('frente', 5.86, 7.09, y + 0.95, y + 2.38, -0.38, { vidrio: G, marco: M, nx: 2 });
      ventana('der', -0.35, -0.03, y + 0.95, y + 2.38, 7.15, { vidrio: G, marco: M, grosor: 0.04 });
      ventana('izq', -0.35, -0.03, y + 0.95, y + 2.38, 5.8, { vidrio: G, marco: M, grosor: 0.04 });
    } else {
      ventana('frente', 5.86, 7.09, y + 0.95, y + 2.38, 0, { vidrio: G, marco: M, nx: 2 });
    }
    // narrow corner window next to the stair recess
    ventana('frente', 10.08, 10.75, y + 0.95, y + 2.4, 0, op);
    ventana('izq', 0.08, 0.62, y + 0.95, y + 2.4, 10, op);
  }

  // ---------- central recess: entrance, stair glazing, glazed top ----------
  ventana('frente', 8.3, 9.7, 0.05, 2.35, 1.8, { vidrio: G, marco: M, nx: 2 });
  caja(8, 10, 2.5, 2.7, 0.5, 1.8, 'liso', B);
  for (let i = 1; i < 4; i++) {
    const y = piso(i);
    ventana('frente', 8.1, 9.9, y + 0.75, y + 2.35, 1.8, { vidrio: G, marco: M, nx: 3 });
    caja(8, 10, y - 0.1, y + 0.12, 1.45, 1.8, 'liso', B);
    baranda('frente', 8, 10, y + 0.12, 1.5, { alto: 0.85, color: M, cada: 0.2 });
  }
  caja(8, 10, 10.55, 12, 0.7, 1.8, 'liso', B);
  caja(8, 10, 12, 13.6, 0.75, 1.8, 'liso', B);
  ventana('frente', 8.02, 9.98, 12.02, 13.58, 0.75, { vidrio: G, marco: M, nx: 3 });
  inclinado(8, 10, 13.6, 0.7, 15.5, 2.6, 'vidrio', 0x59656c);
  cuad([10, 13.6, 0.7], [10, 13.6, 2.6], [10, 15.5, 2.6], [10, 13.7, 0.75], 'vidrio', 0x59656c);
  for (let i = 0; i < 4; i++) {
    const x = 8 + i * 0.647;
    cuad([x, 13.63, 0.68], [x + 0.06, 13.63, 0.68], [x + 0.06, 15.53, 2.58], [x, 15.53, 2.58], 'metal', M);
  }

  // ---------- mansard roofs ----------
  tronco(L, 8, 1, 15.5, 4.2, 8, 2.7, 14, T, W);
  tronco(2.2, 8, 0, 6, 5, 8, 1.9, 5, T, W);
  tronco(10, D, 1, 15.5, 11, 15.7, 2.9, 14, T, T);
  tronco(10, 14.4, 0, 6, 11.3, 13.7, 1.9, 5, T, T);
  tronco(1.2, 16.6, 15, F, 3.2, 14.6, 15.5, 17.8, T, T);

  // white edge on the left gable and thin eaves
  cuad([7.8, 13.92, -0.03], [8, 13.92, -0.03], [8, 16.68, 1.86], [7.8, 16.68, 1.86], 'liso', W);
  caja(2.2, 8, 13.8, 13.92, -0.05, 0.1, 'liso', W2);
  caja(10, 14.4, 13.8, 13.92, -0.05, 0.1, 'liso', W2);
  caja(14.4, D, 13.8, 13.92, 0.94, 1.1, 'liso', W2);
  caja(L, 2.2, 13.8, 13.92, 0.94, 1.1, 'liso', W2);

  // front dormers
  function buhardilla(x0, x1) {
    caja(x0, x1, 13.9, 16.1, 0.45, 3, 'liso', W);
    caja(x0 - 0.12, x1 + 0.12, 16.1, 16.25, 0.3, 3, 'liso', T);
    ventana('frente', x0 + 0.18, x1 - 0.18, 14.3, 15.95, 0.45, { vidrio: 0x66737a, marco: M, nx: 2 });
  }
  buhardilla(4.9, 7);
  buhardilla(11.1, 13.2);

  // side dormers
  const zs = [[4.3, 6.1], [8.2, 10], [12, 13.8]];
  for (const [a, b] of zs) {
    caja(15, 17.2, 13.9, 16, a, b, 'liso', W);
    caja(15, 17.32, 16, 16.14, a - 0.1, b + 0.1, 'liso', T);
    ventana('der', a + 0.15, b - 0.15, 14.4, 15.85, 17.2, { vidrio: G, marco: M, nx: 2 });
    caja(0.9, 4.6, 13.9, 16, a, b, 'liso', W);
    caja(0.78, 4.6, 16, 16.14, a - 0.1, b + 0.1, 'liso', T);
    ventana('izq', a + 0.15, b - 0.15, 14.4, 15.85, 0.9, { vidrio: G, marco: M, nx: 2 });
  }

  // ---------- side facades ----------
  for (let i = 0; i < 5; i++) {
    const y = piso(i), y0 = y + 0.95, y1 = y + 2.4;
    // right side
    ventana('der', 2.2, 3.2, y0, y1, D, op);
    ventana('der', 5.2, 6.4, y0, y1, D, { vidrio: G, marco: M, nx: 2 });
    ventana('der', 7.2, 8.6, y + 0.5, y1, 16.9, { vidrio: G, marco: M, nx: 2 });
    if (i > 0) caja(16.9, 17.6, y + 0.65, y + 2.5, 9.1, 10.7, 'liso', W2);
    ventana('der', 9.25, 10.55, y0, y1 - 0.05, i > 0 ? 17.6 : 16.9, { vidrio: G, marco: M, nx: 2 });
    if (i > 0) ventana('frente', 16.98, 17.52, y0, y1 - 0.05, 9.1, { vidrio: G, marco: M, grosor: 0.05 });
    ventana('der', 12, 13, y0, y1, D, op);
    ventana('der', 16.8, 18.2, y0, y1, 16.6, { vidrio: G, marco: M, nx: 2 });
    // left side
    ventana('izq', 3.4, 4.6, y0, y1, L, { vidrio: G, marco: M, nx: 2 });
    ventana('izq', 8, 9.1, y + 0.5, y1, 0.9, op);
    ventana('izq', 9.5, 10.6, y + 0.5, y1, 0.9, op);
    ventana('izq', 12.4, 13.6, y0, y1, L, { vidrio: G, marco: M, nx: 2 });
    ventana('izq', 16.8, 18.2, y0, y1, 1.2, { vidrio: G, marco: M, nx: 2 });
  }

  // ---------- back facade ----------
  pano('fondo', 7.9, 9.9, 0, 13.3, F + 0.02, 'liso', B);
  rejilla(1.8, 16, 0.15, 13.4, 5, 5, (a0, a1, y0, y1, i, j) => {
    const c = (a0 + a1) / 2, w = i === 2 ? 0.7 : 0.8;
    ventana('fondo', c - w, c + w, y0 + 0.9, y0 + 2.35, i === 2 ? F + 0.02 : F, { vidrio: G, marco: M, nx: 2 });
  }, { margenX: 0, margenY: 0 });

  // plinth on the visible front walls
  caja(14.4, D, 0, 0.4, 0.95, 1.05, 'liso', B);
  caja(L, 2.2, 0, 0.4, 0.95, 1.05, 'liso', B);
}
