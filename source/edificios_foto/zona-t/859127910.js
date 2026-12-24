export const medidas = { ancho: 16, fondo: 34.5, alto: 17.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xd3d1cb, BL2 = 0xc4c2bc, OSC = 0x26282b, MAR = 0xc9c9c4;
  const PANT = 0xd6d2c6, HUE = 0x858277, ROJO = 0xc22f3d, ZB = 34.3;

  // ---------- MASSING ----------
  // ground floor: shopfront, recessed entrance, deeper recessed right bay
  caja(0, 16, 0, 4, 2.5, ZB, 'liso', BL2);
  caja(0, 7, 0, 4, 0.2, 2.5, 'liso', OSC);
  caja(7, 12.2, 0, 4, 1.2, 2.5, 'liso', OSC);
  // band between ground and first floor
  caja(0, 16, 4, 5.1, 0, ZB, 'liso', BL);
  // glazed first floor
  caja(0, 16, 5.1, 8, 0.4, ZB, 'liso', BL2);
  // block behind the perforated screen
  caja(0, 16, 8, 14.2, 0, ZB, 'liso', BL);
  // dark recess above the screen
  caja(0, 16, 14.2, 15.2, 0.9, ZB, 'liso', BL);
  pano('frente', 0, 15.2, 14.2, 15.2, 0.88, 'liso', 0x1f2126);
  // upper white fascia and parapets
  caja(0, 16, 15.2, 16.6, 0, 1.2, 'liso', BL);
  caja(0, 0.25, 15.2, 16.2, 1.2, ZB, 'liso', BL);
  caja(15.75, 16, 15.2, 16.2, 1.2, ZB, 'liso', BL);
  caja(0.25, 15.75, 15.2, 16.2, ZB - 0.25, ZB, 'liso', BL);
  // white pier closing the right end
  caja(15.2, 16, 0, 4, 0, 2.5, 'liso', BL);
  caja(15.2, 16, 5.1, 8, 0, 0.4, 'liso', BL);
  caja(15.2, 16, 14.2, 15.2, 0, 0.9, 'liso', BL);

  // ---------- GROUND FLOOR ----------
  const cols = [[0, 0.75], [6.65, 7.5], [11.75, 12.75]];
  for (const [a, b] of cols) {
    caja(a, b, 0, 4, -0.03, 1.2, 'liso', BL);
    caja(a, b, 0, 0.18, -0.06, -0.03, 'liso', 0x8d8b86);
  }
  // shopfront
  caja(0.75, 6.65, 0, 0.3, 0, 0.2, 'concreto', 0x8a8883);
  ventana('frente', 0.75, 2.15, 0.3, 3.95, 0.18, {vidrio: 0x30383c, marco: 0x55575a, grosor: 0.04, saliente: 0.04});
  ventana('frente', 2.15, 5.35, 0.3, 3.3, 0.18, {vidrio: 0x9a9a95, marco: 0x55575a, grosor: 0.03, saliente: 0.04, nx: 2});
  ventana('frente', 2.15, 5.35, 3.3, 3.95, 0.18, {vidrio: 0x2c3236, marco: 0x55575a, grosor: 0.03, saliente: 0.04});
  ventana('frente', 5.35, 6.65, 0.3, 3.95, 0.18, {vidrio: 0x30383c, marco: 0x55575a, grosor: 0.04, saliente: 0.04});
  aviso('frente', 5.75, 6.5, 2.35, 3.05, 0.12, 'MUJERES BEBÉ HOMBRES NIÑOS', {fondo: 0x22262c, tinta: 0xe8eef5});

  // entrance: transom, double doors, side glazing
  caja(7.5, 11.75, 0, 0.06, 0.1, 1.2, 'concreto', 0x7e7c78);
  ventana('frente', 7.5, 11.75, 3.15, 3.95, 1.18, {vidrio: 0x353b3e, marco: MAR, grosor: 0.07, nx: 3});
  ventana('frente', 7.5, 7.85, 0.06, 3.15, 1.18, {vidrio: 0x3a4245, marco: MAR, grosor: 0.05});
  ventana('frente', 7.85, 10.65, 0.06, 3.15, 1.18, {vidrio: 0x2a2f32, marco: MAR, grosor: 0.1, saliente: 0.1, nx: 2});
  ventana('frente', 10.65, 11.75, 0.06, 3.15, 1.18, {vidrio: 0x3a4245, marco: MAR, grosor: 0.09, saliente: 0.08});
  // open door leaves, perpendicular to the facade
  for (const x of [7.95, 9.85, 10.55]) {
    caja(x, x + 0.05, 0.06, 3.05, 0.45, 0.52, 'metal', MAR);
    caja(x, x + 0.05, 2.97, 3.05, 0.52, 1.2, 'metal', MAR);
    caja(x, x + 0.05, 0.06, 0.2, 0.52, 1.2, 'metal', MAR);
    cuad([x + 0.025, 0.2, 0.52], [x + 0.025, 0.2, 1.2], [x + 0.025, 2.97, 1.2], [x + 0.025, 2.97, 0.52], 'vidrio', 0x6b7678);
  }

  // recessed right bay: beige slatted wall, planter
  pano('frente', 12.2, 15.2, 0, 4, 2.47, 'liso', 0xb7a08d);
  for (let x = 12.3; x < 15.15; x += 0.16) caja(x, x + 0.06, 0, 4, 2.41, 2.47, 'liso', 0xc8b4a1);
  for (const y of [1.3, 2.6]) caja(12.2, 15.2, y, y + 0.03, 2.39, 2.42, 'liso', 0x9c8878);
  caja(12.75, 15.2, 0, 0.75, 0.25, 1.0, 'concreto', 0x8b8a84);
  for (let i = 0; i < 8; i++) {
    const x = 12.8 + i * 0.29, h = 1.15 + ((i * 7) % 5) * 0.08;
    cuad([x, 0.72, 0.35], [x + 0.34, 0.72, 0.85], [x + 0.42, h, 0.95], [x - 0.02, h + 0.08, 0.3], 'liso', 0x35522f);
    cuad([x, 0.72, 0.85], [x + 0.34, 0.72, 0.35], [x + 0.4, h + 0.05, 0.25], [x - 0.02, h, 0.95], 'liso', 0x446539);
  }
  // linear soffit lights
  for (let i = 0; i < 4; i++) caja(12.95 + i * 0.58, 13.02 + i * 0.58, 3.93, 4, 0.3, 2.2, 'liso', 0xf2eee0);
  for (let i = 0; i < 5; i++) caja(7.8 + i * 0.85, 7.87 + i * 0.85, 3.93, 4, 0.15, 1.05, 'liso', 0xf2eee0);

  // ---------- FIRST FLOOR GLAZING ----------
  // lighter panes are the curtains seen behind the glass
  const G = 0x39444b, C = 0xa7a49d;
  const panes = [
    [0.4, 1.25, C], [1.25, 3.9, G], [3.9, 6.5, G],
    [6.8, 8.95, C], [8.95, 10.1, G], [10.1, 11.6, C],
    [11.9, 12.7, C], [12.7, 13.6, G], [13.6, 15.2, C]
  ];
  for (const [a, b, c] of panes) {
    ventana('frente', a, b, 5.15, 7.95, 0.38, {vidrio: c, marco: 0x6d7072, grosor: 0.03, saliente: 0.03});
    if (c === C) for (let x = a + 0.15; x < b - 0.08; x += 0.2)
      pano('frente', x, x + 0.05, 5.2, 7.9, 0.365, 'vidrio', 0x8b8983);
  }
  for (const [a, b] of [[0, 0.4], [6.5, 6.8], [11.6, 11.9]]) caja(a, b, 5.1, 8, 0.08, 0.4, 'liso', BL);
  caja(0, 16, 5.1, 5.15, -0.04, 0.4, 'metal', 0xa9a9a5);

  // ---------- WAVY PERFORATED SCREEN ----------
  const W = 15.2, NW = 10, NS = 8, Y0 = 7.85, Y1 = 14.25, lam = W / NW, dx = lam / NS;
  const zw = i => -0.36 - 0.18 * Math.cos((i / NS) * Math.PI * 2);
  const filas = 3, hf = (Y1 - Y0) / filas;
  for (let i = 0; i < NW * NS; i++) {
    const a = i * dx, b = a + dx, za = zw(i), zb = zw(i + 1), k = i % NS;
    for (let f = 0; f < filas; f++) {
      const y0 = Y0 + f * hf, y1 = y0 + hf;
      cuad([a, y0, za], [b, y0, zb], [b, y1, zb], [a, y1, za], 'liso', PANT);
      // horizontal seams between sheets
      if (f > 0) cuad([a, y0 - 0.035, za - 0.025], [b, y0 - 0.035, zb - 0.025], [b, y0 + 0.035, zb - 0.025], [a, y0 + 0.035, za - 0.025], 'liso', 0xe4e0d5);
    }
    // underside and top return
    cuad([a, Y0, za], [b, Y0, zb], [b, Y0, 0.05], [a, Y0, 0.05], 'liso', 0xa9a69c);
    cuad([a, Y1, za], [b, Y1, zb], [b, Y1, 0.05], [a, Y1, 0.05], 'liso', 0x55555a);
    // perforations, leaving the crests plain
    if (k !== 0 && k !== NS - 1) {
      const xm = (a + b) / 2, zm = (za + zb) / 2 - 0.02, s = (zb - za) / dx;
      const r = (k === 1 || k === NS - 2) ? 0.05 : 0.072;
      for (let j = 0; j < 27; j++) {
        const y = Y0 + 0.16 + j * 0.23 + (k % 2) * 0.115;
        if (y > Y1 - 0.1) continue;
        let costura = false;
        for (let f = 1; f < filas; f++) if (Math.abs(y - (Y0 + f * hf)) < 0.1) costura = true;
        if (costura) continue;
        cuad([xm - r, y, zm - r * s], [xm, y - r * 1.2, zm], [xm + r, y, zm + r * s], [xm, y + r * 1.2, zm], 'liso', HUE);
      }
    }
  }
  cuad([0, Y0, zw(0)], [0, Y0, 0.05], [0, Y1, 0.05], [0, Y1, zw(0)], 'liso', PANT);
  cuad([W, Y0, zw(0)], [W, Y0, 0.05], [W, Y1, 0.05], [W, Y1, zw(0)], 'liso', PANT);

  // ---------- H&M LOGO (extruded letters) ----------
  const X = p => 6.7 + (p - 525) / 52, Y = q => 10.95 + (250 - q) / 50;
  const pieza = (pts, zf) => {
    const P = pts.map(([p, q]) => [X(p), Y(q)]);
    const F = P.map(([x, y]) => [x, y, zf]), B = P.map(([x, y]) => [x, y, -0.3]);
    cuad(F[0], F[1], F[2], F[3], 'liso', ROJO);
    for (let i = 0; i < 4; i++) {
      const n = (i + 1) % 4;
      cuad(F[i], F[n], B[n], B[i], 'liso', 0xd9cfc4);
    }
  };
  // H
  pieza([[528, 247], [541, 247], [576, 139], [562, 141]], -0.78);
  pieza([[564, 250], [584, 250], [615, 136], [594, 138]], -0.78);
  pieza([[523, 205], [523, 193], [619, 178], [617, 191]], -0.79);
  // M
  pieza([[632, 244], [642, 244], [668, 137], [653, 139]], -0.78);
  pieza([[653, 139], [676, 136], [692, 228], [674, 232]], -0.79);
  pieza([[674, 232], [692, 228], [722, 128], [708, 130]], -0.80);
  pieza([[702, 245], [724, 243], [729, 127], [708, 130]], -0.78);
  // &
  const amp = [[624, 235], [605, 208], [611, 198], [618, 205], [602, 222], [607, 234], [616, 231], [625, 216]];
  for (let i = 0; i < amp.length - 1; i++) {
    const [p, q] = amp[i], [u, v] = amp[i + 1];
    const L = Math.hypot(u - p, v - q), nx = -(v - q) / L * 2.6, ny = (u - p) / L * 2.6;
    pieza([[p + nx, q + ny], [u + nx, v + ny], [u - nx, v - ny], [p - nx, q - ny]], -0.74 - i * 0.004);
  }

  // ---------- ROOF ----------
  techo(0.25, 15.75, 1.2, ZB - 0.25, 15.22, 'concreto', 0x8f8d88);
  caja(0, 16, 16.6, 16.65, 0, 1.2, 'metal', 0xb4b5b3);
  baranda('frente', 0.1, 15.9, 16.65, 0.9, {alto: 0.85, color: 0x8b9093, vidrio: 0x9fb0b8});
  baranda('der', 1.3, 14, 16.2, 15.87, {alto: 1.1, color: 0x7d8285, cada: 0.6});
  baranda('izq', 1.3, 14, 16.2, 0.13, {alto: 1.1, color: 0x7d8285, cada: 0.6});
  // stair and lift housing, set well back
  caja(1.5, 6, 15.2, 17.5, 22, 28, 'liso', BL2);
  caja(1.4, 6.1, 17.5, 17.6, 21.9, 28.1, 'concreto', 0x9a9893);
  ventana('frente', 4.4, 5.4, 15.25, 17.2, 22, {vidrio: 0x4a5356, marco: 0x777a7c});
  // air-conditioning units
  for (let i = 0; i < 3; i++) {
    const z = 17 + i * 4;
    caja(9.5, 12, 15.2, 16.7, z, z + 2, 'metal', 0xa8abaa);
    techo(9.8, 11.7, z + 0.3, z + 1.7, 16.72, 'metal', 0x4c5052);
  }

  // ---------- SIDES (party walls with panel joints) AND BACK ----------
  for (const y of [5.1, 8, 11.1, 14.2]) {
    pano('der', 2.6, ZB, y - 0.02, y + 0.02, 15.995 + 0.004, 'liso', 0xaaa8a2);
    pano('izq', 2.6, ZB, y - 0.02, y + 0.02, 0.001 - 0.001, 'liso', 0xaaa8a2);
  }
  for (const [y0, y1] of [[5.8, 7.5], [8.9, 10.6], [12, 13.7]]) {
    rejilla(0.8, 15.2, y0, y1, 5, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, ZB, {vidrio: 0x46525a, marco: 0x808386, nx: 2});
    }, {margenX: 0.4, margenY: 0});
  }
  ventana('fondo', 1.2, 2.4, 0.05, 2.4, ZB, {vidrio: 0x3b4448, marco: 0x808386});
  caja(10, 14, 0, 3.2, ZB, ZB + 0.06, 'metal', 0x8a8d8e);
  for (let y = 0.3; y < 3.1; y += 0.3) caja(10, 14, y, y + 0.03, ZB + 0.06, ZB + 0.09, 'metal', 0x6f7273);
}
