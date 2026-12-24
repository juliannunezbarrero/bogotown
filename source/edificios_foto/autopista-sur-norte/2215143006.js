export const medidas = { ancho: 22.4, fondo: 11.1, alto: 13.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const OR = 0xd98338, OR2 = 0xc97530, GR = 0x62666b, GO = 0x4b4c51, CL = 0x8b8f92;
  const VI = 0x8d999d, VO = 0x59656b, MA = 0xb9bab5, MO = 0x55585a;
  const H = 2.6, T = 10.6, A = 13.0;
  const v = (c, a0, a1, y0, y1, p, nx = 1, ny = 1, g = VI) =>
    ventana(c, a0, a1, y0, y1, p, {vidrio: g, marco: MA, nx, ny, grosor: 0.06});

  // ---------- main volumes ----------
  caja(0.3, 5.8, 0, A, 2.1, 9.8, 'concreto', OR);       // left wing, tall
  caja(5.8, 11, 0, A, 0, 10.5, 'concreto', OR);         // centre, tall half
  caja(11, 17.2, 0, T, 0, 10.5, 'concreto', OR);        // centre, terrace half
  caja(17.2, 22.3, 0, T, 2.4, 10.5, 'concreto', OR);    // right wing

  // ---------- left wing: orange pier and stacked grey bays ----------
  caja(0.3, 1.5, 0, A, 1.3, 2.1, 'concreto', OR);
  for (let k = 0; k < 5; k++) {
    const y = k * H;
    caja(1.5, 5.8, y, y + 0.95, 1.3, 2.1, 'concreto', GO);
    caja(1.5, 5.8, y + 0.95, y + 2.35, 1.55, 2.1, 'liso', GR);
    v('frente', 1.6, 5.7, y + 0.97, y + 2.33, 1.55, 4, 1, VO);
    caja(1.5, 5.8, y + 2.35, y + H, 1.3, 2.1, 'concreto', GO);
  }

  // ---------- centre: window rhythm ----------
  // left column: narrow windows, a pair of small ones at the top
  for (let k = 1; k < 4; k++) v('frente', 7.5, 9.0, k * H + 0.75, k * H + 2.15, 0, 2, 2);
  v('frente', 6.6, 8.0, 4 * H + 1.0, 4 * H + 1.8, 0, 2, 1, VO);
  v('frente', 8.3, 9.7, 4 * H + 1.0, 4 * H + 1.8, 0, 2, 1, VO);
  // right column: wide / two small / wide
  v('frente', 11.4, 15.6, 3 * H + 0.6, 3 * H + 2.2, 0, 4, 2);
  v('frente', 11.6, 13.5, 2 * H + 1.0, 2 * H + 1.8, 0, 2, 1, VO);
  v('frente', 14.4, 15.5, 2 * H + 1.0, 2 * H + 1.8, 0, 1, 1, VO);
  v('frente', 11.4, 15.6, H + 0.6, H + 2.2, 0, 4, 1);
  v('frente', 11.4, 15.6, 0.7, 2.15, 0, 4, 1);
  // grey vertical strip at the right corner of the centre block
  caja(16.3, 17.2, 0, T, -0.06, 0, 'concreto', GR);
  pano('der', 0, 2.4, 0, T, 17.215, 'concreto', GR);
  // entrance
  ventana('frente', 7.2, 9.4, 0.05, 2.25, 0, {vidrio: VO, marco: MO, nx: 3, ny: 1, grosor: 0.08});
  caja(6.9, 9.7, 2.35, 2.5, -0.6, 0, 'concreto', GO);
  // subtle storey joints
  for (let k = 1; k < 4; k++) pano('frente', 5.8, 16.3, k * H - 0.02, k * H + 0.02, -0.012, 'liso', OR2);

  // ---------- right wing: grey balconies and recessed windows ----------
  caja(21.2, 22.3, 0, T, 1.75, 2.4, 'concreto', OR);
  for (let k = 0; k < 4; k++) {
    const y = k * H;
    caja(17.2, 21.2, y, y + 1.0, 1.75, 2.4, 'concreto', GO);
    v('frente', 17.35, 21.05, y + 1.02, y + 2.33, 2.4, 4, 1, VO);
    caja(17.2, 21.2, y + 2.38, y + H, 1.75, 2.4, 'concreto', GR);
  }

  // ---------- left side: large blank wall, grey strip, few windows ----------
  caja(0.22, 0.3, 0, A, 6.9, 7.7, 'concreto', GR);
  for (let k = 0; k < 5; k++) v('izq', 8.1, 9.3, k * H + 0.8, k * H + 2.15, 0.3, 2, 1);
  pano('izq', 2.4, 5.2, A - 0.75, A - 0.6, 0.285, 'liso', OR2);

  // ---------- right side: blank orange wall with grey service strip ----------
  caja(22.3, 22.36, 0, T, 7.0, 7.9, 'concreto', GR);
  for (let k = 0; k < 4; k++) v('der', 8.3, 9.7, k * H + 0.8, k * H + 2.15, 22.3, 2, 1);
  pano('der', 3.0, 4.6, T - 0.75, T - 0.6, 22.315, 'liso', OR2);

  // ---------- back ----------
  for (let k = 0; k < 5; k++) {
    const y = k * H;
    v('fondo', 1.2, 4.6, y + 0.7, y + 2.2, 9.8, 3, 1);
    v('fondo', 6.7, 9.9, y + 0.7, y + 2.2, 10.5, 3, 1);
    if (k < 4) {
      v('fondo', 11.8, 13.0, y + 1.1, y + 1.9, 10.5, 1, 1, VO);
      v('fondo', 14.0, 16.8, y + 0.7, y + 2.2, 10.5, 3, 1);
      v('fondo', 18.2, 21.3, y + 0.7, y + 2.2, 10.5, 3, 1);
    }
  }

  // ---------- tall roof: slab and grey parapet ----------
  techo(0.3, 5.8, 1.3, 9.8, A + 0.02, 'concreto', CL);
  techo(5.8, 11, 0, 10.5, A + 0.02, 'concreto', CL);
  caja(0.3, 5.8, A, A + 0.3, 1.3, 1.5, 'concreto', GR);
  caja(5.8, 11, A, A + 0.3, -0.06, 0.16, 'concreto', GR);
  caja(5.8, 6.0, A, A + 0.3, 0.16, 1.5, 'concreto', GR);
  caja(0.3, 0.5, A, A + 0.3, 1.5, 9.6, 'concreto', GR);
  caja(0.3, 5.8, A, A + 0.3, 9.6, 9.8, 'concreto', GR);
  caja(5.8, 11, A, A + 0.3, 10.3, 10.5, 'concreto', GR);
  caja(10.8, 11, A, A + 0.3, 0.16, 10.3, 'concreto', GR);
  caja(5.8, 6.0, A, A + 0.3, 9.6, 10.3, 'concreto', GR);
  caja(3.2, 5.4, A, A + 0.6, 5.5, 7.8, 'concreto', GR);

  // ---------- terrace and set-back grey penthouse ----------
  techo(11, 17.2, 0, 10.5, T + 0.02, 'concreto', CL);
  techo(17.2, 22.3, 1.75, 10.5, T + 0.02, 'concreto', CL);
  caja(11, 17.2, T, T + 0.25, -0.06, 0.16, 'concreto', GR);
  caja(17.0, 17.2, T, T + 0.25, 0.16, 1.95, 'concreto', GR);
  caja(17.2, 22.3, T, T + 0.25, 1.75, 1.95, 'concreto', GR);
  caja(22.1, 22.3, T, T + 0.25, 1.95, 10.3, 'concreto', GR);
  caja(11, 22.3, T, T + 0.25, 10.3, 10.5, 'concreto', GR);
  baranda('frente', 11.1, 17.1, T + 0.25, 0.06, {alto: 0.75, color: MA, cada: 0.6});
  baranda('frente', 17.3, 22.2, T + 0.25, 1.85, {alto: 0.75, color: MA, cada: 0.6});
  baranda('der', 2.0, 10.2, T + 0.25, 22.2, {alto: 0.75, color: MA, cada: 0.8});

  caja(11, 19.6, T, 12.7, 3.6, 9.6, 'concreto', GR);
  // gently sloped grey roof with closed sides
  inclinado(11, 19.6, 12.72, 3.6, 13.3, 9.6, 'concreto', GO);
  cuad([19.6, 12.7, 3.6], [19.6, 12.7, 9.6], [19.6, 13.3, 9.6], [19.6, 12.72, 3.6], 'concreto', GR);
  cuad([11, 12.7, 9.6], [19.6, 12.7, 9.6], [19.6, 13.3, 9.6], [11, 13.3, 9.6], 'concreto', GR);
  v('frente', 12.4, 15.4, T + 0.3, T + 1.85, 3.6, 3, 1, VO);
  v('frente', 16.2, 18.8, T + 0.3, T + 1.85, 3.6, 3, 1, VO);
  v('der', 5.0, 7.6, T + 0.6, T + 1.8, 19.6, 2, 1);
  v('fondo', 13.0, 17.0, T + 0.7, T + 1.8, 9.6, 4, 1);
  // slanted grey wall stepping down from the tall block to the terrace
  cuad([11, T, 0.9], [14.4, T, 0.9], [14.4, T + 0.5, 0.9], [11, A, 0.9], 'concreto', GR);
  cuad([11, T, 1.1], [14.4, T, 1.1], [14.4, T + 0.5, 1.1], [11, A, 1.1], 'concreto', GR);
  cuad([11, A, 0.9], [14.4, T + 0.5, 0.9], [14.4, T + 0.5, 1.1], [11, A, 1.1], 'concreto', GO);
  cuad([14.4, T, 0.9], [14.4, T, 1.1], [14.4, T + 0.5, 1.1], [14.4, T + 0.5, 0.9], 'concreto', GR);
}
