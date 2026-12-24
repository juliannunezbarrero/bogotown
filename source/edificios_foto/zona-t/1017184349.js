export const medidas = { ancho: 9.5, fondo: 11.8, alto: 7.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe9eaec, W2 = 0xf3f3f4, G = 0xc3c6ca, D = 0x3a3d41, S = 0x77797c;
  const V = 0x56636b, M = 0xb4b8bb, ORO = 0xa98d4e;
  const F = 0.25, R = 0.7;            // facade plane, recessed shopfront plane
  const X1 = 7.2, X2 = 9.4, FS = 1.45; // main body / set-back right strip

  // ---------- massing ----------
  caja(0, X1, 0, 7.2, R, 11.75, 'liso', W);
  caja(X1, X2, 0, 7.2, FS, 11.75, 'liso', W);
  // front skin, leaving the shopfront recessed
  caja(0, 3.3, 0, 7.2, F, R, 'liso', W);
  caja(6.1, X1, 0, 7.2, F, R, 'liso', W);
  caja(3.3, 6.1, 3.4, 7.2, F, R, 'liso', W);
  cuad([3.3, 3.4, F], [6.1, 3.4, F], [6.1, 3.4, R], [3.3, 3.4, R], 'liso', W2);

  // ---------- parapets and roof ----------
  techo(0.2, X2 - 0.2, 1.7, 11.55, 7.22, 'concreto', 0x8f9192);
  caja(0, X1, 7.2, 7.75, F, F + 0.2, 'liso', W);
  caja(X1 - 0.2, X1, 7.2, 7.75, F + 0.2, FS + 0.2, 'liso', W);
  caja(X1, X2, 7.2, 7.75, FS, FS + 0.2, 'liso', W);
  caja(0, 0.2, 7.2, 7.75, F + 0.2, 11.75, 'liso', W);
  caja(X2 - 0.2, X2, 7.2, 7.75, FS + 0.2, 11.75, 'liso', W);
  caja(0.2, X2 - 0.2, 7.2, 7.75, 11.55, 11.75, 'liso', W);
  // metal flashing
  caja(0, X1, 7.75, 7.81, F - 0.04, F + 0.24, 'metal', 0x85898d);
  caja(X1, X2, 7.75, 7.81, FS - 0.04, FS + 0.24, 'metal', 0x85898d);
  caja(0, 0.24, 7.75, 7.81, F + 0.24, 11.75, 'metal', 0x85898d);
  caja(X2 - 0.24, X2, 7.75, 7.81, FS + 0.24, 11.75, 'metal', 0x85898d);
  // roof skylight and equipment
  caja(3.2, 5.6, 7.2, 7.5, 5.0, 7.4, 'metal', 0x9a9da0);
  techo(3.3, 5.5, 5.1, 7.3, 7.52, 'vidrio', 0x7d919b);
  caja(7.2, 8.1, 7.2, 7.75, 8.6, 9.5, 'metal', 0xa9acad);

  // ---------- horizontal white siding ----------
  for (let i = 1; i < 23; i++) {
    const y = 0.15 + i * 0.31;
    if (y > 7.0) break;
    const p = F - 0.012;
    if (y < 3.4) {
      pano('frente', 0, 3.2, y, y + 0.022, p, 'liso', G);
      pano('frente', 6.2, X1, y, y + 0.022, p, 'liso', G);
    } else if (y < 6.75) {
      pano('frente', 0, 2.9, y, y + 0.022, p, 'liso', G);
      pano('frente', 6.35, X1, y, y + 0.022, p, 'liso', G);
    } else {
      pano('frente', 0, X1, y, y + 0.022, p, 'liso', G);
    }
    pano('frente', X1, 8.85, y, y + 0.022, FS - 0.012, 'liso', G);
    pano('der', F, FS, y, y + 0.022, X1 + 0.012, 'liso', G);
  }
  // dark plinth line
  pano('frente', 0, 3.3, 0.15, 0.25, F - 0.015, 'liso', S);
  pano('frente', 6.1, X1, 0.15, 0.25, F - 0.015, 'liso', S);
  // smooth pier at the right end, slightly taller
  caja(8.85, X2, 0, 7.95, 1.25, FS + 0.2, 'liso', W2);

  // ---------- projecting display box ----------
  const B = -0.35;
  caja(2.9, 6.35, 3.5, 6.75, B, F, 'liso', W2);
  cuad([2.9, 3.49, B], [6.35, 3.49, B], [6.35, 3.49, F], [2.9, 3.49, F], 'liso', 0xd9dbdd);
  ventana('frente', 3.25, 5.95, 4.38, 6.32, B, {vidrio: 0x7b8a92, marco: 0xd2d5d7, grosor: 0.06, saliente: 0.04});
  // sign fascia
  caja(2.85, 6.4, 3.5, 4.28, B - 0.12, B, 'liso', W2);
  cuad([2.85, 3.49, B - 0.12], [6.4, 3.49, B - 0.12], [6.4, 3.49, B], [2.85, 3.49, B], 'liso', 0xd9dbdd);
  aviso('frente', 2.95, 6.3, 3.66, 4.12, B - 0.135, 'MELISSA MARTINEZ', {fondo: W2, tinta: ORO});
  // slim ledge above the box with small spotlights
  caja(2.6, 6.65, 6.98, 7.06, F - 0.25, F, 'liso', W2);
  for (let i = 0; i < 5; i++) {
    const x = 3.0 + i * 0.8;
    caja(x, x + 0.07, 6.88, 6.98, F - 0.2, F - 0.1, 'metal', 0xc9cccf);
  }

  // ---------- ground floor shopfront ----------
  caja(3.3, 6.1, 0, 0.17, F, R, 'concreto', S);
  ventana('frente', 3.32, 4.2, 0.18, 3.38, R, {vidrio: V, marco: M, grosor: 0.05, saliente: 0.05});
  ventana('frente', 4.2, 5.15, 0.18, 3.38, R, {vidrio: V, marco: M, grosor: 0.05, saliente: 0.05});
  ventana('frente', 5.15, 6.08, 0.18, 3.38, R, {vidrio: V, marco: M, grosor: 0.05, saliente: 0.05});
  // door handles and lock
  caja(4.07, 4.11, 0.95, 2.05, R - 0.12, R, 'metal', 0xd5d8da);
  caja(4.27, 4.31, 0.95, 2.05, R - 0.12, R, 'metal', 0xd5d8da);
  caja(3.95, 4.05, 1.4, 1.56, R - 0.07, R, 'metal', 0xe2e4e5);
  // vinyl lettering, gold emblem and opening-hours card
  aviso('frente', 4.27, 5.08, 2.6, 2.75, R - 0.03, 'NUEVA COLECCIÓN', {fondo: 0x3d474d, tinta: 0xf2f2f2});
  aviso('frente', 4.27, 5.08, 2.38, 2.6, R - 0.03, 'MM STORE', {fondo: 0x3d474d, tinta: 0xffffff});
  aviso('frente', 3.42, 3.82, 2.5, 2.8, R - 0.03, 'MM', {fondo: 0x3d474d, tinta: 0xd0a63c});
  aviso('frente', 4.42, 4.8, 1.8, 2.05, R - 0.03, 'ABIERTO', {fondo: 0xe4e7e4, tinta: 0x55605c});
  // white jamb trims
  caja(3.2, 3.3, 0.15, 3.5, F - 0.04, F, 'liso', W2);
  caja(6.1, 6.2, 0.15, 3.5, F - 0.04, F, 'liso', W2);

  // ---------- tiled entrance platform ----------
  caja(0, X1, 0, 0.15, -0.95, F, 'concreto', 0x85878a);
  pano('frente', 0, X1, 0.11, 0.15, -0.962, 'liso', 0x5b5d60);
  for (let i = 1; i < 12; i++) {
    techo(i * 0.6, i * 0.6 + 0.015, -0.95, F, 0.162, 'liso', 0x64666a);
  }
  techo(0, X1, -0.36, -0.345, 0.162, 'liso', 0x64666a);
  caja(X1, X2, 0, 0.15, 1.25, FS, 'concreto', 0x85878a);

  // ---------- pair of faceted concrete planters with conifers ----------
  const tronco = (cx, cz, y0, r0, y1, r1, mat, col) => {
    const n = 6;
    for (let i = 0; i < n; i++) {
      const a = i * Math.PI * 2 / n, b = (i + 1) * Math.PI * 2 / n;
      const ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
      cuad([cx + ca * r0, y0, cz + sa * r0], [cx + cb * r0, y0, cz + sb * r0],
           [cx + cb * r1, y1, cz + sb * r1], [cx + ca * r1, y1, cz + sa * r1], mat, col);
    }
  };
  for (const cx of [2.55, 6.75]) {
    const cz = -0.3;
    tronco(cx, cz, 0.15, 0.2, 0.8, 0.34, 'concreto', 0xa09e99);
    tronco(cx, cz, 0.8, 0.34, 1.12, 0.27, 'concreto', 0xadaba5);
    tronco(cx, cz, 1.12, 0.27, 1.35, 0.4, 'liso', 0x2f4a2b);
    tronco(cx, cz, 1.35, 0.4, 1.8, 0.29, 'liso', 0x3a5a32);
    tronco(cx, cz, 1.8, 0.29, 2.4, 0.03, 'liso', 0x456838);
  }

  // ---------- back facade (inferred) ----------
  rejilla(0.6, 8.8, 4.2, 6.2, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0 + 0.45, a1 - 0.45, y0 + 0.2, y1 - 0.2, 11.75, {vidrio: V, marco: D, nx: 2, saliente: 0.04});
  }, {margenX: 0, margenY: 0});
  ventana('fondo', 1.2, 3.2, 1.2, 2.6, 11.75, {vidrio: V, marco: D, nx: 2, saliente: 0.04});
  pano('fondo', 5.6, 6.6, 0, 2.2, 11.765, 'metal', 0x6d7175);
  pano('fondo', 0, X2, 3.45, 3.53, 11.765, 'liso', G);

  // ---------- blank party walls (inferred): floor joints ----------
  pano('izq', F, 11.75, 3.45, 3.52, -0.012, 'liso', G);
  pano('der', FS + 0.2, 11.75, 3.45, 3.52, X2 + 0.012, 'liso', G);
}
