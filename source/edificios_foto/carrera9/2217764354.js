export const medidas = { ancho: 22, fondo: 31.6, alto: 19 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa4583c, LAD2 = 0x8c4932, LOSA = 0x85807a, MARCO = 0x22272b, AZUL = 0x27345c;
  const VID = 0x46525e, CORT = 0x9aa6ad, TUBO = 0x2b3138;
  const N = 5, B0 = 2.9, HP = 2.7, PAR = 0.5, G = 0.2;

  // Solid volume with a parapet on the requested sides (f, b, i, d)
  function bloque(x0, x1, z0, z1, h, lados) {
    const r = h - PAR;
    caja(x0, x1, 0, r, z0, z1, 'ladrillo', LAD);
    techo(x0, x1, z0, z1, r + 0.02, 'concreto', LOSA);
    if (lados.includes('f')) caja(x0, x1, r, h, z0, z0 + G, 'ladrillo', LAD);
    if (lados.includes('b')) caja(x0, x1, r, h, z1 - G, z1, 'ladrillo', LAD);
    if (lados.includes('i')) caja(x0, x0 + G, r, h, z0, z1, 'ladrillo', LAD);
    if (lados.includes('d')) caja(x1 - G, x1, r, h, z0, z1, 'ladrillo', LAD);
  }

  // Long street elevation, stepped in plan
  bloque(14.1, 19.0, 0.1, 1.9, 16.7, 'fi');
  bloque(14.1, 20.9, 1.9, 3.2, 16.7, 'id');
  bloque(14.1, 21.1, 3.2, 9.4, 17.1, 'fid');
  bloque(14.1, 21.6, 9.4, 14.1, 17.6, 'fbid');
  bloque(14.1, 21.2, 14.1, 18.9, 17.1, 'id');
  bloque(14.1, 21.6, 18.9, 24.4, 17.4, 'fbid');
  // Rear wings
  bloque(2.15, 14.1, 10.15, 20.05, 17.1, 'fi');
  bloque(0.05, 2.15, 20.15, 23.95, 16.7, 'fbi');
  bloque(2.15, 10.9, 20.05, 31.45, 17.1, 'bid');
  bloque(10.9, 14.1, 20.05, 21.4, 17.1, 'b');

  // Chamfered corner
  cuad([19.0, 0, 0.1], [20.9, 0, 1.9], [20.9, 16.7, 1.9], [19.0, 16.7, 0.1], 'ladrillo', LAD);
  cuad([18.5, 16.23, 0.1], [19.0, 16.23, 0.1], [20.9, 16.23, 1.9], [18.5, 16.23, 1.9], 'concreto', LOSA);

  // Point on the chamfer: t runs along it, d is the outward offset
  const L = Math.sqrt(1.9 * 1.9 + 1.8 * 1.8);
  const ux = 1.9 / L, uz = 1.8 / L;
  function pt(t, y, d) { return [19.0 + ux * t + uz * d, y, 0.1 + uz * t - ux * d]; }
  function chaflan(t0, t1, y0, y1, d, mat, col) {
    cuad(pt(t0, y0, d), pt(t1, y0, d), pt(t1, y1, d), pt(t0, y1, d), mat, col);
  }

  // Window with a soldier-course lintel and a brick sill
  function hueco(cara, a0, a1, y0, y1, p, nx, col, vid) {
    const s = (cara === 'der' || cara === 'fondo') ? 1 : -1;
    pano(cara, a0 - 0.08, a1 + 0.08, y1, y1 + 0.22, p + s * 0.015, 'ladrillo', LAD2);
    pano(cara, a0 - 0.08, a1 + 0.08, y0 - 0.1, y0, p + s * 0.015, 'ladrillo', LAD2);
    ventana(cara, a0, a1, y0, y1, p, {vidrio: vid || VID, marco: col, grosor: 0.06, saliente: 0.04, nx: nx, ny: 1});
  }

  // Projecting stack of corner bay windows
  caja(21.6, 21.86, 0, 17.6, 9.4, 12.1, 'ladrillo', LAD);

  for (let i = 0; i < N; i++) {
    const b = B0 + i * HP;
    const y0 = b + 0.95, y1 = b + 2.05;
    const t0 = b + 0.6, t1 = b + 2.25;
    const m = i < 2 ? AZUL : MARCO;

    // Chamfer: small bathroom windows
    chaflan(1.0, 1.55, b + 1.1, b + 1.8, 0.02, 'metal', m);
    chaflan(1.06, 1.49, b + 1.16, b + 1.74, 0.035, 'vidrio', VID);

    // Long elevation, left section
    hueco('der', 3.3, 4.5, y0, y1, 21.1, 2, m, i === 4 ? CORT : VID);
    hueco('der', 6.6, 8.15, y0, y1, 21.1, i === 0 ? 3 : 2, m, VID);

    // Bay window: front pane, side return, low transom and offset mullion
    const vb = i === 2 ? VID : CORT;
    pano('der', 9.4, 12.1, t1, t1 + 0.24, 21.875, 'ladrillo', LAD2);
    ventana('der', 9.42, 12.08, t0, t1, 21.86, {vidrio: vb, marco: m, grosor: 0.07, saliente: 0.05, nx: 1, ny: 1});
    ventana('frente', 21.18, 21.86, t0, t1, 9.4, {vidrio: vb, marco: m, grosor: 0.06, saliente: 0.04, nx: 1, ny: 1});
    caja(21.86, 21.91, t0 + 0.42, t0 + 0.47, 9.45, 12.05, 'metal', m);
    caja(21.86, 21.91, t0 + 0.47, t1, 11.38, 11.43, 'metal', m);

    // Right section: tall window and standard window
    hueco('der', 14.55, 16.15, t0, t1, 21.2, 1, m, VID);
    caja(21.2, 21.25, t0 + 0.42, t0 + 0.47, 14.6, 16.1, 'metal', m);
    caja(21.2, 21.25, t0 + 0.47, t1, 15.65, 15.7, 'metal', m);
    hueco('der', 17.2, 18.7, y0, y1, 21.2, 2, m, VID);

    // Projecting right end
    hueco('der', 19.8, 20.4, b + 1.55, y1, 21.6, 1, m, CORT);
    hueco('der', 21.2, 22.8, y0, y1, 21.6, 2, m, VID);

    // Narrow front on the main street
    hueco('frente', 14.7, 16.9, t0, t1, 0.1, 3, m, i % 2 ? CORT : VID);
    hueco('frente', 17.7, 18.3, b + 1.1, b + 1.8, 0.1, 1, m, VID);

    // Recessed front wing (its ground floor holds the entrance)
    hueco('frente', 2.9, 4.4, y0, y1, 10.15, 2, m, VID);
    hueco('frente', 5.7, 7.2, y0, y1, 10.15, 2, m, VID);
    hueco('frente', 8.3, 10.7, t0, t1, 10.15, 3, m, i % 2 ? VID : CORT);
    hueco('frente', 12.0, 13.3, y0, y1, 10.15, 2, m, VID);

    // Left-facing walls
    hueco('izq', 2.2, 3.7, y0, y1, 14.1, 2, m, VID);
    hueco('izq', 6.2, 7.7, y0, y1, 14.1, 2, m, VID);
    hueco('izq', 11.6, 13.1, y0, y1, 2.15, 2, m, VID);
    hueco('izq', 15.8, 17.3, y0, y1, 2.15, 2, m, VID);
    hueco('izq', 21.75, 22.35, b + 1.1, b + 1.8, 0.05, 1, m, VID);
    hueco('izq', 26.6, 28.4, y0, y1, 2.15, 2, m, VID);

    // Rear walls
    hueco('fondo', 3.2, 4.8, y0, y1, 31.45, 2, m, VID);
    hueco('fondo', 7.4, 9.6, t0, t1, 31.45, 3, m, VID);
    hueco('fondo', 15.4, 16.9, y0, y1, 24.4, 2, m, VID);
    hueco('fondo', 18.8, 20.3, y0, y1, 24.4, 2, m, VID);

    // Rear wing, right-facing wall
    hueco('der', 23.2, 24.7, y0, y1, 10.9, 2, m, VID);
    hueco('der', 27.6, 29.1, y0, y1, 10.9, 2, m, VID);
  }

  // Semi-basement: low ventilation slots
  const zs = [4.2, 6.7, 15.0, 17.0, 20.8];
  const ps = [21.1, 21.1, 21.2, 21.2, 21.6];
  for (let k = 0; k < zs.length; k++) {
    pano('der', zs[k], zs[k] + 1.4, 1.5, 1.95, ps[k] + 0.02, 'metal', 0x24272a);
    for (let j = 1; j < 6; j++) {
      const z = zs[k] + j * 1.4 / 6;
      caja(ps[k], ps[k] + 0.05, 1.5, 1.95, z - 0.015, z + 0.015, 'metal', 0x4a4e52);
    }
  }
  ventana('frente', 15.0, 16.6, 1.2, 2.1, 0.1, {vidrio: VID, marco: AZUL, saliente: 0.04, nx: 3, ny: 1});

  // Entrance in the recessed wing
  ventana('frente', 8.5, 10.5, 0, 2.35, 10.15, {vidrio: VID, marco: MARCO, grosor: 0.08, saliente: 0.04, nx: 2, ny: 1});
  pano('frente', 8.2, 10.8, 2.4, 2.65, 10.13, 'concreto', 0xa59d8e);
  ventana('frente', 4.0, 6.5, 1.1, 2.1, 10.15, {vidrio: VID, marco: MARCO, saliente: 0.04, nx: 3, ny: 1});

  // Cluster of dark flue pipes beside the raised central volume
  for (let k = 0; k < 4; k++) {
    const z = 14.12 + k * 0.23;
    const top = 18.45 - k * 0.08;
    caja(21.2, 21.38, 16.65, top, z, z + 0.17, 'metal', TUBO);
    caja(21.17, 21.43, top, top + 0.22, z - 0.015, z + 0.19, 'metal', TUBO);
  }
  caja(21.25, 21.43, 17.6, 18.75, 13.45, 13.63, 'metal', TUBO);
  caja(21.2, 21.48, 18.75, 19.0, 13.4, 13.68, 'metal', TUBO);
  caja(21.27, 21.41, 18.15, 18.3, 13.63, 14.15, 'metal', TUBO);

  // Stair and lift head set back on the roof
  caja(11.5, 14.0, 16.5, 18.6, 13.0, 17.0, 'ladrillo', LAD);
  techo(11.5, 14.0, 13.0, 17.0, 18.62, 'concreto', LOSA);
  pano('izq', 14.4, 15.3, 16.65, 18.45, 11.48, 'metal', 0x4a4e52);
}
