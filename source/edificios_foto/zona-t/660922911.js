export const medidas = { ancho: 19, fondo: 12.8, alto: 30.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 19, D = 12.8;
  const GRIS = 0x4b484a, PANEL = 0x565153, CANTO = 0x413f41, JUNTA = 0x3a383a;
  const MARCO = 0x29292c, V1 = 0x8c9fa9, V2 = 0xb2bec3, V3 = 0x5f707b;
  const PB = 3.4, H = 3.05, N = 8, TOP = PB + N * H;
  const vid = [V1, V2, V1, V3, V2];

  // Row of panes with irregular widths, scaled to fill a0..a1
  function fila(cara, a0, a1, y0, y1, p, pesos, s){
    let t = 0;
    for (const w of pesos) t += w;
    let a = a0;
    for (let k = 0; k < pesos.length; k++){
      const b = a + (a1 - a0) * pesos[k] / t;
      ventana(cara, a, b, y0, y1, p, {
        vidrio: pesos[k] < 1 ? V3 : vid[(k * 2 + s) % 5],
        marco: MARCO, grosor: 0.06, saliente: 0.06
      });
      a = b;
    }
  }
  function losa(x0, x1, y0, y1, z0, z1){
    caja(x0, x1, y0, y1, z0, z1, 'liso', CANTO);
    cuad([x0, y0 - 0.005, z0], [x1, y0 - 0.005, z0], [x1, y0 - 0.005, z1], [x0, y0 - 0.005, z1], 'liso', 0x353436);
  }

  // ---------- Ground floor, set back under the tower ----------
  caja(0.8, 18.2, 0, PB, 1.7, 12.5, 'concreto', GRIS);
  caja(0.15, 18.85, 0, 0.12, 0.3, 12.5, 'concreto', 0x77736f);
  fila('frente', 1.2, 9.6, 0.3, 2.95, 1.7, [2, 2, 0.7, 2, 2], 3);
  caja(9.9, 10.5, 0, PB, 0.5, 1.8, 'concreto', PANEL);
  ventana('frente', 10.8, 13.4, 0.12, 2.75, 1.7, {vidrio: V3, marco: 0x1f1f21, grosor: 0.09, saliente: 0.08, nx: 2, ny: 1});
  losa(10.5, 13.9, 2.85, 3.05, 0.2, 1.75);
  fila('frente', 13.9, 17.8, 0.3, 2.95, 1.7, [2, 0.7, 2], 1);
  fila('izq', 2.2, 11.3, 0.9, 2.9, 0.8, [2, 2, 0.7, 2, 2], 0);
  for (const x of [0.5, 6.2, 14.4, 18]) caja(x, x + 0.5, 0, PB, 0.5, 1.0, 'concreto', GRIS);
  // garage door on the right side
  pano('der', 3, 6.4, 0.12, 2.6, 18.22, 'metal', 0x38383b);
  for (let k = 1; k < 6; k++) pano('der', 3, 6.4, 0.12 + k * 0.41, 0.15 + k * 0.41, 18.235, 'metal', 0x5a5a5e);

  // ---------- Rear corner piers, full height ----------
  caja(0, 1.2, 0, TOP, 11.55, D, 'concreto', PANEL);
  caja(17.8, W, 0, TOP, 11.55, D, 'concreto', PANEL);

  // ---------- Eight upper storeys, alternating solid and glazed corner ----------
  for (let i = 0; i < N; i++){
    const y = PB + i * H, y0 = y + 0.36, y1 = y + H - 0.36;
    const macizo = i % 2 === 1;
    const zf = macizo ? 0.4 : 0.7;
    caja(0.35, 18.65, y, y + H, zf, 12.5, 'liso', GRIS);
    losa(0, W, y - 0.34, y + 0.34, 0, D);

    if (macizo){
      // solid cladding box at the street corner
      caja(0, 0.75, y, y + H, 0, 3.75, 'concreto', PANEL);
      for (let k = 1; k < 4; k++)
        pano('izq', 0, 3.75, y + k * H / 4, y + k * H / 4 + 0.025, -0.0 + 0, 'liso', JUNTA);
      fila('izq', 3.85, 11.5, y0, y1, 0.35, [1.9, 0.6, 2, 2, 1.9], i);
      // street front: framed strip, solid panel, second strip
      fila('frente', 0.85, 8.6, y0, y1, zf, [2, 2, 0.7, 2, 1.6], i + 1);
      caja(8.7, 11.2, y, y + H, 0.05, 0.75, 'concreto', PANEL);
      fila('frente', 11.3, 18.2, y0, y1, zf, [2, 0.7, 2, 2], i);
      caja(18.3, W, y, y + H, 0, 0.8, 'concreto', PANEL);
      fila('der', 1, 5.6, y0, y1, 18.65, [2, 0.7, 2], i);
    } else {
      // glass wraps round the street corner
      fila('izq', 0.75, 11.5, y0, y1, 0.35, [1.3, 0.8, 1.9, 1.9, 0.6, 2, 1.9], i + 2);
      fila('frente', 0.4, 6.6, y0, y1, zf, [1.5, 2, 0.7, 2], i);
      caja(6.7, 7.7, y, y + H, 0.25, 0.9, 'concreto', PANEL);
      fila('frente', 7.8, 15.4, y0, y1, zf, [2, 2, 0.7, 2, 1.6], i + 2);
      // opposite solid box at the right end
      caja(15.5, W, y, y + H, 0, 3.4, 'concreto', PANEL);
      for (let k = 1; k < 4; k++)
        caja(15.5, W, y + k * H / 4, y + k * H / 4 + 0.025, 0, 0.02, 'liso', JUNTA);
      fila('der', 3.5, 5.8, y0, y1, 18.65, [1.5, 0.7], i);
    }
    // right side: blind stretch, then rear windows
    caja(18.5, 18.95, y, y + H, 5.9, 8.4, 'concreto', PANEL);
    fila('der', 8.5, 11.5, y0 + 0.4, y1, 18.65, [1.4, 1.4], i + 1);
    // rear facade
    fila('fondo', 1.5, 7.4, y0 + 0.3, y1, 12.5, [2, 0.7, 2], i);
    caja(7.6, 11.4, y, y + H, 12.4, 12.75, 'concreto', PANEL);
    ventana('fondo', 9, 10, y + 1.3, y + 2.3, 12.75, {vidrio: V3, marco: MARCO});
    fila('fondo', 11.6, 17.5, y0 + 0.3, y1, 12.5, [2, 0.7, 2], i + 1);
  }

  // ---------- Roof ----------
  losa(0, W, TOP - 0.34, TOP + 0.2, 0, D);
  techo(0.25, W - 0.25, 0.25, D - 0.25, TOP + 0.22, 'concreto', 0x858280);
  const t0 = TOP + 0.2, t1 = TOP + 0.55;
  caja(0, W, t0, t1, 0, 0.25, 'liso', CANTO);
  caja(0, W, t0, t1, D - 0.25, D, 'liso', CANTO);
  caja(0, 0.25, t0, t1, 0.25, D - 0.25, 'liso', CANTO);
  caja(W - 0.25, W, t0, t1, 0.25, D - 0.25, 'liso', CANTO);
  baranda('izq', 4.3, 11.8, t1, 0.15, {alto: 0.75, color: 0x55565a, vidrio: 0xa3b1b8});
  baranda('frente', 5, 18.5, t1, 0.15, {alto: 0.75, color: 0x55565a, vidrio: 0xa3b1b8});
  // stair / lift box rising close to the street corner
  caja(0.5, 4.6, t0, 30.1, 1, 4.1, 'concreto', PANEL);
  caja(0.45, 4.65, 30.1, 30.2, 0.95, 4.15, 'liso', CANTO);
  // low rooftop room
  caja(4.6, 13.5, t0, 29.5, 2.6, 9.5, 'liso', GRIS);
  caja(4.5, 13.7, 29.5, 29.65, 2.4, 9.7, 'liso', CANTO);
  fila('frente', 5, 13.2, 28.2, 29.35, 2.6, [2, 2, 0.7, 2, 2], 1);
  fila('izq', 4.4, 9.2, 28.2, 29.35, 4.6, [2, 0.7, 2], 2);
  // services
  caja(15, 16.6, t0, 29.1, 7, 8.8, 'metal', 0x8b8d8f);
  caja(15, 16.2, t0, 28.9, 4, 5.2, 'metal', 0x7c7e80);
}
