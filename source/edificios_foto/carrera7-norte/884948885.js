// NOTE: the hedge hides the building in all five photos. Only the lot outline is
// known; the single low storey, tiled roofs, openings and colours are inferred.
export const medidas = { ancho: 33.0, fondo: 11.4, alto: 5.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xd9d2c1, ZOCALO = 0x857a6c, TEJA = 0x94563f, TEJA2 = 0x7d4633;
  const MADERA = 0x5a4030, MARCO = 0xe6e2d8, VIDRIO = 0x3d4c52, GRIS = 0x9a968d;
  const H = 2.9, R = 4.6;

  // ---- Main volumes, following the lot outline ----
  caja(2.3, 16.6, 0, H, 1.25, 9.05, 'liso', MURO);
  caja(5.8, 16.5, 0, 2.6, 9.05, 10.85, 'liso', MURO);
  caja(16.6, 18.6, 0, 2.75, 3.45, 7.9, 'liso', MURO);
  caja(18.6, 32.4, 0, H, 1.35, 8.2, 'liso', MURO);

  // Oblique left end
  pano('frente', 0.25, 2.3, 0, H, 1.25, 'liso', MURO);
  cuad([0.25, 0, 1.25], [2.25, 0, 9.05], [2.25, H, 9.05], [0.25, H, 1.25], 'liso', MURO);
  cuad([0.25, H, 1.25], [2.3, H, 1.25], [2.3, H, 9.05], [2.25, H, 9.05], 'concreto', GRIS);

  // Plinths
  caja(0.25, 16.6, 0, 0.35, 1.19, 1.25, 'concreto', ZOCALO);
  caja(18.6, 32.4, 0, 0.35, 1.29, 1.35, 'concreto', ZOCALO);

  // ---- Left wing: gabled tile roof ----
  const zm = 5.15;
  cuad([0.25, H, 1.0], [16.7, H, 1.0], [16.7, R, zm], [1.25, R, zm], 'ladrillo', TEJA);
  cuad([2.25, H, 9.1], [16.7, H, 9.1], [16.7, R, zm], [1.25, R, zm], 'ladrillo', TEJA);
  cuad([0.25, H, 1.25], [1.25, R, zm], [2.25, H, 9.05], [1.25, H, zm], 'liso', MURO);
  cuad([16.6, H, 1.0], [16.6, R, zm], [16.6, H, 9.1], [16.6, H, zm], 'liso', MURO);
  caja(0.25, 16.7, H - 0.16, H + 0.02, 1.0, 1.26, 'liso', MADERA);
  caja(1.25, 16.7, R - 0.06, R + 0.07, zm - 0.12, zm + 0.12, 'ladrillo', TEJA2);

  // ---- Right wing: gabled tile roof ----
  const zr = 4.75;
  cuad([18.5, H, 1.1], [32.45, H, 1.1], [32.45, R, zr], [18.5, R, zr], 'ladrillo', TEJA);
  cuad([18.5, H, 8.25], [32.45, H, 8.25], [32.45, R, zr], [18.5, R, zr], 'ladrillo', TEJA);
  for (const x of [18.6, 32.4]) {
    cuad([x, H, 1.1], [x, R, zr], [x, H, 8.25], [x, H, zr], 'liso', MURO);
  }
  caja(18.5, 32.45, H - 0.16, H + 0.02, 1.1, 1.36, 'liso', MADERA);
  caja(18.5, 32.45, R - 0.06, R + 0.07, zr - 0.12, zr + 0.12, 'ladrillo', TEJA2);

  // Tile ribs on the street-facing slopes
  for (let x = 1.6; x < 16.6; x += 0.6) {
    cuad([x, H + 0.03, 1.0], [x + 0.09, H + 0.03, 1.0],
         [x + 0.09, R + 0.03, zm], [x, R + 0.03, zm], 'ladrillo', TEJA2);
  }
  for (let x = 18.8; x < 32.3; x += 0.6) {
    cuad([x, H + 0.03, 1.1], [x + 0.09, H + 0.03, 1.1],
         [x + 0.09, R + 0.03, zr], [x, R + 0.03, zr], 'ladrillo', TEJA2);
  }

  // ---- Flat roofs: link and rear service wing ----
  caja(16.6, 18.6, 2.75, 2.9, 3.4, 7.9, 'concreto', GRIS);
  caja(5.8, 16.5, 2.6, 2.75, 9.05, 10.85, 'concreto', GRIS);

  // ---- Chimney ----
  caja(12.2, 13.0, 3.6, 5.05, 5.6, 6.3, 'ladrillo', 0x8b5a45);
  caja(12.1, 13.1, 5.05, 5.2, 5.5, 6.4, 'concreto', GRIS);

  // ---- Main facade openings ----
  const fila = (x0, x1, n, p, m) => rejilla(x0, x1, 0.95, 2.35, n, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, p, { vidrio: VIDRIO, marco: MARCO, nx: 3 });
    caja(a0 - 0.08, a1 + 0.08, y0 - 0.1, y0, p - 0.1, p, 'concreto', GRIS);
  }, { margenX: m, margenY: 0 });
  fila(1.0, 16.2, 5, 1.25, 0.5);
  fila(19.0, 32.0, 4, 1.35, 0.55);

  // Recessed entrance in the link
  caja(16.75, 17.75, 0, 2.2, 3.39, 3.45, 'liso', MADERA);
  caja(17.58, 17.64, 0.95, 1.15, 3.34, 3.39, 'metal', 0xb8b4aa);
  ventana('frente', 17.88, 18.45, 0.3, 2.2, 3.45, { vidrio: VIDRIO, marco: MARCO });
  caja(16.6, 18.6, 0, 0.12, 3.3, 3.45, 'concreto', GRIS);

  // ---- Right side ----
  ventana('der', 2.6, 4.0, 0.95, 2.35, 32.4, { vidrio: VIDRIO, marco: MARCO, nx: 2 });
  ventana('der', 5.6, 7.0, 0.95, 2.35, 32.4, { vidrio: VIDRIO, marco: MARCO, nx: 2 });

  // ---- Back ----
  rejilla(6.2, 16.2, 1.1, 2.15, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 10.85, { vidrio: VIDRIO, marco: MARCO, nx: 2 });
  }, { margenX: 0.55, margenY: 0 });
  rejilla(19.0, 32.0, 0.95, 2.35, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 8.2, { vidrio: VIDRIO, marco: MARCO, nx: 2 });
  }, { margenX: 0.7, margenY: 0 });
  ventana('fondo', 3.2, 4.8, 0.95, 2.35, 9.05, { vidrio: VIDRIO, marco: MARCO, nx: 2 });
  pano('fondo', 17.1, 18.0, 0, 2.1, 7.92, 'liso', MADERA);
}
