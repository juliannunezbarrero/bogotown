export const medidas = { ancho: 11.9, fondo: 18.0, alto: 8.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xad6a4c, BR2 = 0xa36146, AZ = 0x2b3568, TEJA = 0x8b8f8e, BORDE = 0x4a5058;
  const BLANCO = 0xdcdcd6, MARCO = 0xc9c7bf, VID = 0x55616a, CORT = 0xb9bcb6;
  const B1 = 2.35, B2 = 4.6, HB = 0.15;
  const EAVE = 7.0, PEAK = 8.2, ZF = 0, ZB = 17.9;

  // ---- Side volumes with single-pitch roofs rising toward the centre ----
  // xo: outer wall, xi: inner wall, xr: outer roof edge
  function volumen(xo, xi, xr, caraOut, caraIn){
    const x0 = Math.min(xo, xi), x1 = Math.max(xo, xi);
    const s = caraOut === 'der' ? 1 : -1;
    const yAt = x => EAVE + (PEAK - EAVE) * (x - xo) / (xi - xo);
    caja(x0, x1, 0, 6.2, ZF, ZB, 'ladrillo', BR);
    // sloping top of the walls
    for (const z of [ZF, ZB]) {
      cuad([xo, 6.2, z], [xi, 6.2, z], [xi, PEAK, z], [xo, EAVE, z], 'ladrillo', BR);
    }
    pano(caraOut, ZF, ZB, 6.2, EAVE, xo, 'ladrillo', BR);
    pano(caraIn, ZF, ZB, 6.2, PEAK, xi, 'ladrillo', BR2);

    // roof slab with thin dark edge
    const za = -0.1, zb = 18.0, t = 0.14;
    const yo = yAt(xr) + 0.12, yi = PEAK + 0.12;
    cuad([xr, yo, za], [xi, yi, za], [xi, yi, zb], [xr, yo, zb], 'liso', TEJA);
    cuad([xr, yo - t, za], [xi, yi - t, za], [xi, yi - t, zb], [xr, yo - t, zb], 'liso', BORDE);
    for (const z of [za, zb]) {
      cuad([xr, yo - t, z], [xi, yi - t, z], [xi, yi, z], [xr, yo, z], 'liso', BORDE);
    }
    cuad([xr, yo - t, za], [xr, yo - t, zb], [xr, yo, zb], [xr, yo, za], 'liso', BORDE);
    cuad([xi, yi - t, za], [xi, yi - t, zb], [xi, yi, zb], [xi, yi, za], 'liso', BORDE);
    // sheet joints on the roof
    for (let z = 1.5; z < 17.5; z += 1.5) {
      cuad([xr, yo + 0.015, z], [xi, yi + 0.015, z], [xi, yi + 0.015, z + 0.07], [xr, yo + 0.015, z + 0.07], 'liso', 0x6f7474);
    }

    // blue slab bands
    for (const y of [B1, B2]) {
      caja(x0, x1, y, y + HB, -0.035, 0.02, 'liso', AZ);
      caja(x0, x1, y, y + HB, ZB - 0.02, ZB + 0.035, 'liso', AZ);
      caja(Math.min(xo - s * 0.02, xo + s * 0.035), Math.max(xo - s * 0.02, xo + s * 0.035), y, y + HB, ZF, ZB, 'liso', AZ);
      // return into the front and rear recesses
      const a = Math.min(xi + s * 0.02, xi - s * 0.035), b = Math.max(xi + s * 0.02, xi - s * 0.035);
      caja(a, b, y, y + HB, 0, 1.5, 'liso', AZ);
      caja(a, b, y, y + HB, 16.5, ZB, 'liso', AZ);
    }

    // shallow brick piers on the outer side
    const pa = Math.min(xo - s * 0.02, xo + s * 0.12), pb = Math.max(xo - s * 0.02, xo + s * 0.12);
    for (const [z0, z1] of [[2.9, 4.4], [13.5, 15.0]]) {
      caja(pa, pb, 0, EAVE - 0.05, z0, z1, 'ladrillo', BR2);
      for (const y of [B1, B2]) {
        caja(Math.min(xo, xo + s * 0.15), Math.max(xo, xo + s * 0.15), y, y + HB, z0, z1, 'liso', AZ);
      }
    }

    // windows of the outer side, three storeys
    const cols = [[0.8, 2.4], [5.0, 6.5], [8.3, 9.6], [11.4, 12.9], [15.5, 17.1]];
    cols.forEach(([z0, z1], i) => {
      ventana(caraOut, z0, z1, 5.25, 6.45, xo, {vidrio: i % 2 ? CORT : VID, marco: MARCO, nx: 2, ny: 1});
      ventana(caraOut, z0, z1, 3.1, 4.35, xo, {vidrio: i % 2 ? CORT : VID, marco: BLANCO, nx: i === 0 ? 6 : 2, ny: i === 0 ? 2 : 1});
      if (i !== 2) {
        ventana(caraOut, z0, z1, 0.75, 2.05, xo, {vidrio: CORT, marco: BLANCO, nx: 5, ny: 1});
      }
    });
    // white entrance doors with a glazed upper light
    for (const z of [7.1, 8.5, 9.9]) {
      const da = Math.min(xo - s * 0.02, xo + s * 0.05), db = Math.max(xo - s * 0.02, xo + s * 0.05);
      caja(da, db, 0, 2.1, z, z + 0.95, 'metal', BLANCO);
      ventana(caraOut, z + 0.2, z + 0.75, 1.25, 1.9, xo + s * 0.05, {vidrio: VID, marco: BLANCO, grosor: 0.04, saliente: 0.03});
    }

    // white downpipes at the street and rear corners
    const px = xo - s * 0.14;
    caja(px - 0.05, px + 0.05, 0, yAt(px) - 0.02, -0.1, 0.01, 'liso', BLANCO);
    caja(px - 0.05, px + 0.05, 0, yAt(px) - 0.02, ZB - 0.01, ZB + 0.09, 'liso', BLANCO);
  }
  volumen(0.2, 4.5, 0.0, 'izq', 'der');
  volumen(11.7, 7.4, 11.9, 'der', 'izq');

  // small windows on the side wall of the front recess
  for (const [y0, y1] of [[5.5, 6.15], [3.3, 3.95]]) {
    ventana('der', 0.5, 1.1, y0, y1, 4.5, {vidrio: VID, marco: MARCO, grosor: 0.05});
  }

  // ---- Recessed central volume ----
  caja(4.5, 7.4, 0, 6.5, 1.5, 16.5, 'ladrillo', BR2);
  for (const y of [B1, B2]) {
    caja(4.5, 7.4, y, y + HB, 1.465, 1.52, 'liso', AZ);
    caja(4.5, 7.4, y, y + HB, 16.48, 16.535, 'liso', AZ);
  }
  for (const [cara, p] of [['frente', 1.5], ['fondo', 16.5]]) {
    ventana(cara, 4.75, 5.6, 5.15, 6.2, p, {vidrio: CORT, marco: BLANCO, nx: 2, ny: 1});
    ventana(cara, 6.2, 7.15, 5.15, 6.2, p, {vidrio: VID, marco: BLANCO, nx: 2, ny: 1});
    ventana(cara, 4.75, 5.6, 3.0, 4.2, p, {vidrio: CORT, marco: BLANCO, nx: 2, ny: 1});
    ventana(cara, 6.2, 7.15, 3.0, 4.2, p, {vidrio: VID, marco: BLANCO, nx: 2, ny: 1});
    ventana(cara, 4.75, 5.6, 0.8, 2.0, p, {vidrio: CORT, marco: BLANCO, nx: 4, ny: 1});
    ventana(cara, 6.2, 7.15, 0.8, 2.0, p, {vidrio: VID, marco: BLANCO, nx: 4, ny: 1});
  }

  // corrugated roofs falling to the front and rear recesses
  inclinado(4.5, 7.4, 6.52, 1.1, 7.2, 6.0, 'liso', TEJA);
  inclinado(4.5, 7.4, 7.2, 12.0, 6.52, 16.9, 'liso', TEJA);
  caja(4.5, 7.4, 6.36, 6.51, 1.12, 1.56, 'liso', BORDE);
  caja(4.5, 7.4, 6.36, 6.51, 16.44, 16.88, 'liso', BORDE);
  const n = 10, w = 2.9 / n;
  for (let i = 0; i < n; i++) {
    const a = 4.5 + i * w + 0.05, b = a + w * 0.5;
    caja(a, b, 6.45, 6.58, 1.06, 1.3, 'liso', 0xb4b7b3);
    caja(a, b, 6.45, 6.58, 16.7, 16.94, 'liso', 0xb4b7b3);
    inclinado(a, b, 6.575, 1.1, 7.25, 6.0, 'liso', 0xa5a9a6);
    inclinado(a, b, 7.25, 12.0, 6.575, 16.9, 'liso', 0xa5a9a6);
  }

  // raised central core visible above the front roof
  caja(4.5, 7.4, 6.45, 8.05, 6.0, 12.0, 'ladrillo', BR);
  caja(4.5, 7.4, 8.05, 8.17, 5.88, 12.12, 'liso', BORDE);
  techo(4.55, 7.35, 5.95, 12.05, 8.18, 'liso', TEJA);
  for (const [cara, p] of [['frente', 6.0], ['fondo', 12.0]]) {
    ventana(cara, 4.9, 5.7, 7.38, 7.88, p, {vidrio: VID, marco: BLANCO, nx: 2, ny: 1});
    ventana(cara, 6.2, 7.0, 7.38, 7.88, p, {vidrio: VID, marco: BLANCO, nx: 2, ny: 1});
  }
}
