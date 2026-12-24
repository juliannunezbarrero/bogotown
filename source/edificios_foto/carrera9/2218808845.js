export const medidas = { ancho: 8.9, fondo: 6.0, alto: 8.65 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CON = 0xa39d8c, CON2 = 0x8d887b, CONO = 0x716d64;
  const LAD = 0xa9634a, LADC = 0xb8745a, LADO = 0x87503f;
  const MARCO = 0x2f3a33, VID = 0x66747c, CORT = 0xa9b4bf;
  const W = 8.9, ZP = -0.4;

  // ---------- Massing ----------
  caja(0.1, 8.8, 0, 8.4, 0.2, 5.9, 'ladrillo', LAD);
  caja(0.03, 8.87, 0, 5.35, 0, 0.3, 'concreto', CON);
  // third storey projects over the street
  caja(0.03, 8.87, 5.35, 8.4, ZP, 0.3, 'concreto', CON);
  // projecting sill band, with darker stained edges
  caja(0, W, 5.3, 6.42, ZP - 0.06, 0.3, 'concreto', CON);
  caja(0, W, 5.24, 5.34, ZP - 0.08, 0.3, 'concreto', CON2);
  caja(0, W, 6.4, 6.47, ZP - 0.1, 0.3, 'concreto', CON2);
  // roof slab
  caja(0, W, 8.33, 8.5, ZP - 0.22, 6.0, 'concreto', CON2);
  techo(0.05, 8.85, ZP - 0.15, 5.95, 8.51, 'concreto', CONO);
  // low kerb at the sides and back of the roof
  caja(0, 0.14, 8.5, 8.65, 0.1, 6.0, 'ladrillo', LADO);
  caja(8.76, W, 8.5, 8.65, 0.1, 6.0, 'ladrillo', LAD);
  caja(0.14, 8.76, 8.5, 8.65, 5.86, 6.0, 'ladrillo', LAD);

  // ---------- Windows with narrow / wide / narrow panes ----------
  function ventanal(a0, a1, y0, y1, p, vidrio, f) {
    ventana('frente', a0, a1, y0, y1, p, { vidrio, marco: MARCO, grosor: 0.06, saliente: 0.05 });
    for (const k of f) {
      const x = a0 + (a1 - a0) * k;
      caja(x - 0.03, x + 0.03, y0, y1, p - 0.05, p + 0.02, 'metal', MARCO);
    }
    caja(a0 - 0.05, a1 + 0.05, y0 - 0.07, y0, p - 0.09, p + 0.02, 'concreto', CON2);
  }

  // Third storey
  ventanal(0.42, 2.5, 6.55, 8.03, ZP, CORT, [0.21, 0.78]);
  ventanal(3.25, 5.0, 6.55, 8.03, ZP, CORT, [0.2, 0.75]);
  ventanal(6.4, 8.5, 6.55, 8.03, ZP, CORT, [0.25, 0.75]);
  // exposed brick infill between the windows
  caja(2.56, 2.98, 6.46, 8.05, ZP - 0.025, ZP + 0.05, 'ladrillo', LADC);
  caja(5.07, 6.33, 6.46, 8.05, ZP - 0.025, ZP + 0.05, 'ladrillo', LADC);

  // Second storey
  ventanal(0.35, 2.78, 3.4, 5.12, 0, VID, [0.2, 0.8]);
  ventanal(3.22, 4.9, 3.4, 5.12, 0, VID, [0.22, 0.76]);
  ventanal(6.4, 8.5, 3.4, 5.12, 0, VID, [0.22, 0.75]);

  // ---------- Ground floor (hidden in the photos, plausible) ----------
  caja(0, W, 0, 0.3, -0.05, 0.3, 'concreto', CONO);
  caja(0.03, 8.87, 2.62, 2.74, -0.05, 0.1, 'concreto', CON2);
  // roller shutter
  caja(0.45, 2.85, 0.05, 2.4, -0.07, 0.05, 'metal', 0x7c8184);
  for (let i = 0; i < 11; i++) {
    const y = 0.2 + i * 0.19;
    caja(0.5, 2.8, y, y + 0.04, -0.09, -0.05, 'metal', 0x666b6e);
  }
  caja(0.4, 2.9, 2.36, 2.54, -0.12, 0.05, 'metal', 0x5b5f60);
  // entrance door
  caja(3.4, 4.4, 0.04, 2.35, -0.07, 0.05, 'metal', 0x3d443f);
  ventana('frente', 3.52, 4.28, 1.45, 2.2, -0.07, { vidrio: VID, marco: MARCO, grosor: 0.05, saliente: 0.03, nx: 2 });
  caja(4.2, 4.27, 1.0, 1.2, -0.11, -0.06, 'metal', 0xb5b5b0);
  // shop window and door under the blue sign
  ventana('frente', 5.2, 7.4, 0.75, 2.35, 0, { vidrio: VID, marco: MARCO, nx: 3 });
  ventana('frente', 7.6, 8.5, 0.32, 2.35, 0, { vidrio: VID, marco: MARCO, ny: 2 });
  // blue and white sign
  caja(6.05, 8.8, 2.6, 3.2, -0.12, 0.05, 'liso', 0xd9dde4);
  aviso('frente', 6.75, 8.77, 2.63, 3.17, -0.135, 'CONSULTORIOS', { fondo: 0x3f5794, tinta: 0xffffff });
  pano('frente', 6.08, 6.75, 2.63, 2.76, -0.13, 'liso', 0xd29a45);

  // ---------- Exposed concrete frame on the sides ----------
  const lados = [[0.03, 0.15, CONO], [8.75, 8.87, CON2]];
  for (const [x0, x1, c] of lados) {
    for (const [z0, z1] of [[0.25, 0.5], [3.0, 3.28], [5.68, 5.94]])
      caja(x0, x1, 0, 8.35, z0, z1, 'concreto', c);
    for (const [y0, y1] of [[0, 0.25], [2.55, 2.8], [5.25, 5.5], [8.15, 8.35]])
      caja(x0 + 0.01, x1 - 0.01, y0, y1, 0.3, 5.92, 'concreto', c);
  }
  // darker, stained brick on the left party wall
  for (const [y0, y1, c] of [[0.25, 2.55, LADO], [2.8, 5.25, LADO], [5.5, 8.15, 0x96573f]]) {
    pano('izq', 0.5, 3.0, y0, y1, 0.085, 'ladrillo', c);
    pano('izq', 3.28, 5.68, y0, y1, 0.085, 'ladrillo', c);
  }
  // brighter brick on the right wall, with mortar patches
  for (const [y0, y1, c] of [[0.25, 2.55, LAD], [2.8, 5.25, LADC], [5.5, 8.15, 0xc07658]]) {
    pano('der', 0.5, 3.0, y0, y1, 8.815, 'ladrillo', c);
    pano('der', 3.28, 5.68, y0, y1, 8.815, 'ladrillo', c);
  }
  pano('der', 0.5, 1.3, 6.55, 6.8, 8.83, 'concreto', CON2);
  pano('der', 3.28, 4.4, 4.0, 4.2, 8.83, 'concreto', CON2);

  // downpipe on the left wall
  caja(0.0, 0.1, 0, 8.35, 0.78, 0.89, 'liso', 0xbdb8a8);
  for (const y of [1.5, 4.0, 6.8])
    caja(0.0, 0.12, y, y + 0.06, 0.74, 0.93, 'metal', 0x77756e);

  // ---------- Back ----------
  for (const x of [0.1, 3.0, 5.7, 8.5])
    caja(x, x + 0.28, 0, 8.35, 5.8, 5.95, 'concreto', CON2);
  for (const y of [2.55, 5.25, 8.1])
    caja(0.1, 8.78, y, y + 0.25, 5.8, 5.94, 'concreto', CON2);
  for (const y of [3.7, 6.4]) {
    ventana('fondo', 1.0, 2.4, y, y + 1.2, 5.9, { vidrio: VID, marco: MARCO, nx: 2 });
    ventana('fondo', 4.1, 4.9, y + 0.4, y + 1.1, 5.9, { vidrio: VID, marco: MARCO });
    ventana('fondo', 6.4, 7.8, y, y + 1.2, 5.9, { vidrio: VID, marco: MARCO, nx: 2 });
  }
  caja(4.0, 4.9, 0, 2.1, 5.85, 5.96, 'metal', 0x4b4f4c);

  // ---------- Satellite dishes ----------
  function antena(cx, cy, r, zw, color) {
    const zf = zw - 0.42, zb = zw - 0.3, n = 12, ri = r * 0.4;
    caja(cx - 0.03, cx + 0.03, cy - 0.03, cy + 0.03, zb - 0.02, zw + 0.03, 'metal', 0x6a6c6c);
    caja(cx - ri * 0.72, cx + ri * 0.72, cy - ri * 0.72, cy + ri * 0.72, zb - 0.015, zb + 0.015, 'metal', color);
    for (let i = 0; i < n; i++) {
      const a = i * 2 * Math.PI / n, b = (i + 1) * 2 * Math.PI / n;
      const s = ri * 0.9;
      cuad([cx + s * Math.cos(a), cy + s * Math.sin(a), zb],
           [cx + r * Math.cos(a), cy + r * Math.sin(a), zf],
           [cx + r * Math.cos(b), cy + r * Math.sin(b), zf],
           [cx + s * Math.cos(b), cy + s * Math.sin(b), zb], 'metal', color);
    }
    caja(cx - 0.015, cx + 0.015, cy - 0.015, cy + 0.015, zf - 0.15, zb, 'metal', 0x55585a);
    caja(cx - 0.04, cx + 0.04, cy - 0.04, cy + 0.04, zf - 0.2, zf - 0.12, 'metal', 0x55585a);
  }
  antena(0.42, 6.12, 0.38, ZP - 0.06, 0x5d6062);
  // right-hand dish on its bent mast
  caja(6.2, 6.25, 5.5, 6.3, ZP - 0.12, ZP - 0.04, 'metal', 0xb0b0aa);
  caja(6.2, 6.72, 6.25, 6.3, ZP - 0.12, ZP - 0.04, 'metal', 0xb0b0aa);
  antena(6.7, 6.27, 0.28, ZP - 0.06, 0xa5a8a6);
  // meter box and cable along the band
  caja(6.13, 6.32, 5.42, 5.62, ZP - 0.16, ZP - 0.04, 'liso', 0xc9c9c2);
  caja(2.9, 6.2, 5.46, 5.48, ZP - 0.08, ZP - 0.05, 'liso', 0x2c2c2c);
  // small lamp between the second-storey windows
  caja(2.94, 3.06, 3.2, 3.32, -0.16, 0.02, 'metal', 0x3a3a3a);
}
