export const medidas = { ancho: 32.9, fondo: 26.2, alto: 8.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x9a9c9e, OSCURO = 0x55585c, PORTON = 0x65696e, BLANCO = 0xe6e7e4;
  const TECHO = 0xdcdedc, VID = 0x5d6d78, ZOC = 0x74767a, LADO = 0x8d8f90;
  const X0 = 13.5, X1 = 29.2, F = 0.2, H = 6.4;

  // ---- Volumes following the lot outline ----
  caja(X0, X1, 0, H, F, 12.2, 'concreto', GRIS);            // front warehouse
  caja(X0, 24.6, 0, H, 12.2, 26.2, 'concreto', LADO);       // central nave to the back
  caja(24.6, 32.7, 0, 5.4, 12.2, 19.0, 'concreto', LADO);   // right wing
  caja(0.1, X0, 0, 5.4, 11.6, 14.9, 'concreto', LADO);      // left wing
  caja(2.7, X0, 0, 5.4, 14.9, 18.6, 'concreto', LADO);
  caja(10.8, X0, 0, 5.4, 18.6, 26.2, 'concreto', LADO);

  // ---- Main facade: dark upper band, plinth, eave ----
  caja(X0, X1, 3.7, 4.9, F - 0.08, F, 'liso', OSCURO);
  caja(X0, X1, 4.86, 4.97, F - 0.16, F, 'liso', BLANCO);
  caja(X0, X1, 0, 0.35, F - 0.05, F, 'concreto', ZOC);
  caja(X0, X1, 6.12, 6.42, F - 0.4, F, 'metal', BLANCO);

  // continuous strip of white-framed windows: 4 bays of 4 panes
  const bay = (X1 - X0) / 4;
  for (let b = 0; b < 4; b++) {
    const a = X0 + b * bay;
    rejilla(a + 0.09, a + bay - 0.09, 4.98, 6.1, 4, 1, (a0, a1, y0, y1, i) => {
      const claro = (b === 1 && i === 3);
      ventana('frente', a0, a1, y0, y1, F - 0.02, {
        vidrio: claro ? 0xaebbc0 : (i % 2 ? VID : 0x697a84),
        marco: BLANCO, grosor: 0.06, saliente: 0.06
      });
    });
  }
  for (let b = 0; b <= 4; b++) {
    const c = Math.min(X1 - 0.09, Math.max(X0 + 0.09, X0 + b * bay));
    caja(c - 0.09, c + 0.09, 4.95, 6.13, F - 0.12, F, 'liso', BLANCO);
  }

  // large dark metal gate on the left half
  const g0 = 14.5, g1 = 21.0;
  caja(g0, g1, 0, 3.62, F - 0.07, F, 'metal', PORTON);
  for (let i = 0; i <= 4; i++) {
    const x = g0 + (g1 - g0) * i / 4;
    caja(x - 0.05, x + 0.05, 0, 3.62, F - 0.12, F - 0.06, 'metal', 0x4b4f54);
  }
  for (let i = 0; i < 24; i++) {
    const x = g0 + (g1 - g0) * (i + 0.5) / 24;
    pano('frente', x - 0.02, x + 0.02, 0.1, 3.5, F - 0.085, 'metal', 0x565a5f);
  }
  caja(g0, g1, 3.55, 3.7, F - 0.14, F, 'metal', 0x4b4f54);
  // pedestrian leaf and handle within the gate
  pano('frente', 19.62, 20.6, 0.08, 2.15, F - 0.1, 'metal', 0x50545a);
  caja(19.72, 19.79, 1.0, 1.2, F - 0.16, F - 0.06, 'metal', 0xb8babc);

  // dark column separating the gate from the light wall
  caja(21.2, 21.75, 0, 4.9, F - 0.14, F, 'liso', 0x484b4f);
  // joints on the light grey rendered wall
  for (let i = 1; i < 4; i++) {
    const x = 21.75 + (X1 - 21.75) * i / 4;
    pano('frente', x - 0.015, x + 0.015, 0.35, 3.7, F - 0.012, 'liso', 0x85888b);
  }
  pano('frente', 21.75, X1, 1.98, 2.01, F - 0.012, 'liso', 0x85888b);

  // ---- Signs: SPA DE MOTOS, engine artwork, poster ----
  caja(24.1, 29.0, 3.45, 4.84, F - 0.14, F, 'liso', 0x606266);
  aviso('frente', 26.3, 28.9, 3.52, 4.6, F - 0.16, 'SPA DE MOTOS', {fondo: 0x606266, tinta: 0xf0f0ee});
  const zs = F - 0.155;
  cuad([24.25, 3.6, zs], [25.7, 3.52, zs], [26.15, 4.15, zs], [24.45, 4.65, zs], 'liso', 0xc9cbca);
  cuad([24.6, 3.75, zs - 0.01], [25.3, 3.7, zs - 0.01], [25.4, 4.2, zs - 0.01], [24.7, 4.35, zs - 0.01], 'liso', 0x7d8083);
  cuad([25.4, 3.75, zs - 0.01], [25.8, 3.8, zs - 0.01], [25.85, 4.05, zs - 0.01], [25.5, 4.15, zs - 0.01], 'liso', 0xa34a3c);
  pano('frente', 28.3, 28.8, 4.62, 4.78, zs - 0.01, 'liso', 0xb03a30);
  caja(26.4, 28.8, 1.95, 3.2, F - 0.05, F, 'liso', 0xc4c5c3);
  pano('frente', 26.55, 27.5, 2.1, 2.75, F - 0.06, 'liso', 0xaeb0b0);
  pano('frente', 27.7, 28.65, 2.75, 3.0, F - 0.06, 'liso', 0x8f9294);

  // ---- Roof: front lean-to, then a white curved vault ----
  const zv = 4.0, yb = 6.45, vx0 = X0, vx1 = 24.6, n = 12, rise = 1.5;
  inclinado(X0, X1, 6.43, F - 0.4, 6.75, zv, 'metal', TECHO);
  cuad([X0, H, F], [X0, H, zv], [X0, 6.75, zv], [X0, 6.46, F], 'metal', BLANCO);
  cuad([X1, H, F], [X1, H, zv], [X1, 6.75, zv], [X1, 6.46, F], 'metal', BLANCO);
  const alt = t => yb + rise * 4 * t * (1 - t);
  for (let i = 0; i < n; i++) {
    const t0 = i / n, t1 = (i + 1) / n;
    const a = vx0 + (vx1 - vx0) * t0, b = vx0 + (vx1 - vx0) * t1;
    const ya = alt(t0), y2 = alt(t1);
    cuad([a, ya, zv], [b, y2, zv], [b, y2, 26.2], [a, ya, 26.2], 'metal', i % 2 ? TECHO : 0xe5e7e5);
    cuad([a, H, zv], [b, H, zv], [b, y2, zv], [a, ya, zv], 'liso', BLANCO);
    cuad([a, H, 26.2], [b, H, 26.2], [b, y2, 26.2], [a, ya, 26.2], 'liso', 0xc9cbc9);
  }
  // low sloped roof beside the vault
  inclinado(24.6, X1, 6.75, zv, 6.45, 12.2, 'metal', 0xc8cbca);
  cuad([X1, H, zv], [X1, H, 12.2], [X1, 6.45, 12.2], [X1, 6.75, zv], 'metal', BLANCO);
  cuad([24.6, H, 12.2], [X1, H, 12.2], [X1, 6.45, 12.2], [24.6, 6.45, 12.2], 'metal', BLANCO);
  // translucent roof sheets
  for (let i = 0; i < 2; i++) {
    const x = 25.7 + i * 1.8;
    inclinado(x, x + 0.7, 6.72, 5.3, 6.51, 11, 'liso', 0xb4c4c8);
  }
  // wing roofs and parapets
  techo(24.6, 32.7, 12.2, 19.0, 5.42, 'metal', 0xb9bcbb);
  techo(0.1, X0, 11.6, 14.9, 5.42, 'metal', 0xb9bcbb);
  techo(2.7, X0, 14.9, 18.6, 5.42, 'metal', 0xb9bcbb);
  techo(10.8, X0, 18.6, 26.2, 5.42, 'metal', 0xb9bcbb);
  caja(X1, 32.7, 5.4, 5.65, 12.2, 12.38, 'concreto', BLANCO);
  caja(32.52, 32.7, 5.4, 5.65, 12.38, 19.0, 'concreto', BLANCO);
  caja(24.6, 32.52, 5.4, 5.65, 18.82, 19.0, 'concreto', BLANCO);
  caja(0.1, X0, 5.4, 5.65, 11.6, 11.78, 'concreto', BLANCO);
  caja(0.1, 0.28, 5.4, 5.65, 11.78, 14.9, 'concreto', BLANCO);

  // ---- Secondary faces: high windows, mostly blank party walls ----
  rejilla(1.0, 12.6, 3.9, 4.9, 6, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 11.6, {vidrio: VID, marco: BLANCO, nx: 2});
  }, {margenX: 0.25, margenY: 0});
  ventana('frente', 29.9, 32.0, 3.9, 4.9, 12.2, {vidrio: VID, marco: BLANCO, nx: 2});
  rejilla(14.2, 24.0, 4.7, 5.8, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 26.2, {vidrio: VID, marco: BLANCO, nx: 2});
  }, {margenX: 0.2, margenY: 0});
  pano('fondo', 17.5, 20.5, 0, 3.2, 26.22, 'metal', PORTON);
  rejilla(25.4, 32.0, 3.8, 4.8, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 19.0, {vidrio: VID, marco: BLANCO, nx: 2});
  }, {margenX: 0.3, margenY: 0});
  // structural pilasters along both sides of the front warehouse
  for (let i = 0; i < 4; i++) {
    const z = 0.6 + i * 3.6;
    pano('izq', z, z + 0.35, 0, H, X0 - 0.01, 'concreto', 0x7f8183);
    pano('der', z, z + 0.35, 0, H, X1 + 0.01, 'concreto', 0x7f8183);
  }
}
