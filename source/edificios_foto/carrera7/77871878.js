export const medidas = { ancho: 22.4, fondo: 16.0, alto: 16.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ROJO = 0x9a5257, ROJO_OSC = 0x7c3f44, MURO = 0x9c786a, MURO_OSC = 0x856558;
  const PILAR = 0xaa8877, CORONA = 0xa58d76, VERDE = 0x1f4a42, VERDE_OSC = 0x17382f;
  const GRIETA = 0x2c1d1e, MARCO = 0xc4c4c0, VID = 0x5f6c74, CORTINA = 0xb4bcc0, REJA = 0xd8cfcb;

  // ---------- PODIUM (garages at street level) ----------
  caja(0.6, 22.4, 0, 4.0, 0.3, 12.8, 'concreto', ROJO);
  const garajes = [[0.85,3.35],[4.0,6.45],[7.05,9.6],[12.35,15.0],[15.6,18.15],[18.75,21.6]];
  const huecos = [[0.85,3.35],[4.0,6.45],[7.05,9.6],[10.15,11.95],[12.35,15.0],[15.6,18.15],[18.75,21.6]];
  let cx = 0.6;
  for (const h of huecos) {
    caja(cx, h[0], 0, 2.45, 0, 0.3, 'concreto', ROJO);
    cx = h[1];
  }
  caja(cx, 22.4, 0, 2.45, 0, 0.3, 'concreto', ROJO);
  // lintel over the garages; the entrance opening is slightly taller
  caja(0.6, 10.15, 2.45, 3.42, 0, 0.3, 'concreto', ROJO);
  caja(11.95, 22.4, 2.45, 3.42, 0, 0.3, 'concreto', ROJO);
  caja(10.15, 11.95, 2.75, 3.42, 0, 0.3, 'concreto', ROJO);
  // shadow groove, upper band and coping
  caja(0.6, 22.4, 3.42, 3.5, 0.06, 0.3, 'liso', GRIETA);
  caja(0.6, 22.4, 3.5, 3.92, -0.05, 0.3, 'concreto', ROJO);
  caja(0.6, 22.4, 3.92, 4.0, -0.12, 0.3, 'concreto', ROJO_OSC);

  // ribbed green garage doors
  for (const g of garajes) {
    const a = g[0], b = g[1], m = (a + b) / 2;
    caja(a, b, 0, 2.45, 0.2, 0.3, 'metal', VERDE);
    const n = 14, w = (b - a) / n;
    for (let i = 0; i < n; i++) {
      caja(a + i * w + 0.025, a + (i + 1) * w - 0.025, 0.05, 2.38, 0.17, 0.2, 'metal', VERDE);
    }
    pano('frente', m - 0.015, m + 0.015, 0.03, 2.42, 0.165, 'liso', 0x0c1a17);
    caja(m + 0.05, m + 0.09, 1.18, 1.4, 0.12, 0.18, 'metal', 0xa9a28c);
    pano('frente', a, b, 2.38, 2.45, 0.19, 'liso', VERDE_OSC);
  }

  // pedestrian entrance: barred double door over dark glass
  pano('frente', 10.15, 11.95, 0.15, 2.75, 0.28, 'vidrio', 0x26302f);
  caja(10.15, 11.95, 0, 0.15, 0.02, 0.3, 'concreto', 0x8a5a50);
  for (const x of [10.15, 10.97, 11.05, 11.87]) caja(x, x + 0.08, 0.15, 2.75, 0.14, 0.28, 'metal', VERDE);
  for (const y of [0.15, 1.35, 2.65]) caja(10.15, 11.95, y, y + (y === 1.35 ? 0.14 : 0.1), 0.14, 0.28, 'metal', VERDE);
  for (let i = 0; i < 5; i++) {
    for (const x0 of [10.23, 11.13]) {
      const x = x0 + 0.09 + i * 0.137;
      caja(x, x + 0.05, 0.25, 2.65, 0.17, 0.28, 'metal', VERDE);
    }
  }
  caja(10.95, 11.07, 1.33, 1.51, 0.1, 0.15, 'metal', 0xb8b4a4);
  caja(9.95, 12.3, 0, 0.14, -0.45, 0, 'concreto', 0x93685c);

  // building name and number
  aviso('frente', 9.85, 12.15, 3.19, 3.38, -0.02, 'EDIFICIO MONTEVERDE', {fondo: ROJO, tinta: 0x2b1f22});
  aviso('frente', 10.6, 11.4, 2.99, 3.17, -0.02, '87-80', {fondo: ROJO, tinta: 0x2b1f22});
  // wall lanterns
  for (const x of [9.92, 12.08]) {
    caja(x - 0.03, x + 0.03, 2.92, 2.98, -0.12, 0, 'metal', 0x1c1c1c);
    caja(x - 0.08, x + 0.08, 2.7, 2.92, -0.18, -0.03, 'vidrio', 0x4a4640);
    caja(x - 0.1, x + 0.1, 2.9, 2.95, -0.2, -0.01, 'metal', 0x1c1c1c);
  }
  // downpipes and meter box
  caja(21.95, 22.03, 0, 3.5, -0.08, 0, 'metal', ROJO_OSC);
  caja(0.62, 0.7, 0, 3.5, -0.08, 0, 'metal', ROJO_OSC);
  caja(21.3, 21.5, 3.55, 3.9, -0.15, -0.05, 'metal', 0x25282a);

  // ---------- FRONT TERRACE ----------
  techo(0.8, 22.0, 0.3, 4.75, 4.01, 'liso', 0x8d6a5d);
  baranda('frente', 0.8, 22.0, 4.0, 0.08, {alto: 0.78, color: REJA, cada: 0.17});
  caja(0.6, 0.8, 4.0, 5.2, 0, 5.1, 'concreto', ROJO);
  caja(0.8, 0.9, 4.0, 5.2, 4.6, 5.1, 'concreto', ROJO);
  caja(22.0, 22.4, 4.0, 4.9, 0, 5.1, 'concreto', ROJO);
  // right side wall rising towards the building
  cuad([22.4,4.9,1.4],[22.4,4.9,5.1],[22.4,7.2,5.1],[22.4,7.2,4.6], 'concreto', ROJO);
  cuad([22.0,4.9,1.4],[22.0,4.9,5.1],[22.0,7.2,5.1],[22.0,7.2,4.6], 'concreto', ROJO);
  inclinado(22.0, 22.4, 4.9, 1.4, 7.2, 4.6, 'concreto', ROJO_OSC);
  techo(22.0, 22.4, 4.6, 5.1, 7.2, 'concreto', ROJO_OSC);
  pano('fondo', 22.0, 22.4, 4.9, 7.2, 5.1, 'concreto', ROJO);
  // security fence posts
  for (const x of [0.9, 7.4, 14.6, 21.8]) caja(x, x + 0.05, 4.0, 5.9, 0.14, 0.19, 'metal', 0xcfcfca);

  // ---------- UPPER BUILDING ----------
  caja(0.9, 22.0, 4.0, 15.0, 5.1, 12.8, 'concreto', MURO);
  caja(6.4, 10.2, 0, 15.0, 12.8, 15.7, 'concreto', MURO);
  caja(13.2, 17.9, 0, 15.0, 12.8, 15.8, 'concreto', MURO);

  // wall with vertically stacked, recessed openings
  function muro(x0, x1, w0, w1, y0, y1, filas, color) {
    caja(x0, x1, y0, y1, 4.78, 5.1, 'concreto', color);
    if (w0 > x0) caja(x0, w0, y0, y1, 4.6, 4.78, 'concreto', color);
    if (x1 > w1) caja(w1, x1, y0, y1, 4.6, 4.78, 'concreto', color);
    let y = y0;
    for (const f of filas) {
      if (f[0] > y) caja(w0, w1, y, f[0], 4.6, 4.78, 'concreto', color);
      ventana('frente', w0, w1, f[0], f[1], 4.78, {vidrio: f[2], marco: MARCO, grosor: 0.05, saliente: 0.06, nx: f[3], ny: 1});
      y = f[1];
    }
    if (y1 > y) caja(w0, w1, y, y1, 4.6, 4.78, 'concreto', color);
  }

  // three lower levels: side bays
  const laterales = [
    [0.9, 4.25, 1.15, 3.95, VID, VID],
    [7.05, 10.2, 7.35, 10.1, 0x776b64, VID],
    [12.4, 15.6, 12.55, 15.4, VID, 0x6f7a7f],
    [18.5, 22.0, 18.85, 21.75, 0x9a9e9c, 0xa4aaa8]
  ];
  for (const b of laterales) {
    muro(b[0], b[1], b[2], b[3], 4.0, 11.2, [
      [4.6, 6.0, VID, 3], [7.1, 8.3, b[4], 3], [9.6, 10.8, b[5], 3]
    ], MURO);
  }
  // three lower levels: recessed middle bays with French windows and railings
  for (const b of [[4.25, 7.05, 0x7b706a, VID], [15.6, 18.5, VID, 0x98a09f]]) {
    caja(b[0], b[1], 6.0, 6.6, 4.65, 5.1, 'concreto', MURO_OSC);
    caja(b[0], b[1], 8.3, 9.1, 4.65, 5.1, 'concreto', MURO_OSC);
    caja(b[0], b[1], 10.8, 11.2, 4.65, 5.1, 'concreto', MURO_OSC);
    ventana('frente', b[0] + 0.05, b[1] - 0.05, 4.05, 6.0, 5.1, {vidrio: VID, marco: MARCO, grosor: 0.05, nx: 3, ny: 1});
    ventana('frente', b[0] + 0.05, b[1] - 0.05, 6.6, 8.3, 5.1, {vidrio: b[2], marco: MARCO, grosor: 0.05, nx: 3, ny: 1});
    ventana('frente', b[0] + 0.05, b[1] - 0.05, 9.1, 10.8, 5.1, {vidrio: b[3], marco: MARCO, grosor: 0.05, nx: 3, ny: 1});
    baranda('frente', b[0], b[1], 6.6, 4.7, {alto: 0.62, color: 0xb9bcba, cada: 0.14});
    baranda('frente', b[0], b[1], 9.1, 4.7, {alto: 0.62, color: 0xb9bcba, cada: 0.14});
  }

  // central solid pier
  caja(10.2, 12.4, 4.0, 15.0, 4.35, 5.1, 'concreto', PILAR);

  // top floor: stacked small windows plus double-height glazing
  muro(0.9, 4.6, 1.3, 3.95, 11.2, 15.0, [[12.1, 12.85, VID, 3], [13.65, 14.75, 0x8f999d, 3]], MURO);
  muro(4.6, 10.2, 4.6, 10.12, 11.2, 15.0, [[12.1, 14.92, 0x8d9ca8, 4]], MURO);
  muro(12.4, 18.2, 12.48, 18.15, 11.2, 15.0, [[12.1, 14.92, CORTINA, 6]], MURO);
  muro(18.2, 22.0, 18.85, 21.6, 11.2, 15.0, [[12.1, 12.85, CORTINA, 3], [13.65, 14.75, CORTINA, 3]], MURO);
  for (const r of [[4.6, 10.12], [12.48, 18.15]]) {
    caja(r[0], r[1], 12.72, 12.76, 4.68, 4.78, 'metal', 0x8f9292);
    caja(r[0], r[1], 13.0, 13.04, 4.68, 4.78, 'metal', 0x8f9292);
  }

  // large projecting planters below the top floor
  for (const j of [[0.6, 10.45, 0x80504d, 0x6b403f], [12.15, 22.4, 0x8d444a, 0x763539]]) {
    const a = j[0], b = j[1];
    caja(a + 0.25, b - 0.25, 11.05, 11.2, 3.6, 4.7, 'liso', 0xb3aca2);
    caja(a + 0.1, b - 0.1, 11.2, 11.38, 3.4, 4.9, 'concreto', j[3]);
    caja(a + 0.04, b - 0.04, 11.38, 11.62, 3.3, 5.0, 'concreto', j[2]);
    caja(a + 0.1, b - 0.1, 11.62, 11.69, 3.38, 5.0, 'liso', GRIETA);
    caja(a, b, 11.69, 11.98, 3.22, 5.0, 'concreto', j[2]);
    caja(a, b, 11.98, 12.04, 3.18, 5.0, 'concreto', j[3]);
    techo(a + 0.18, b - 0.18, 3.4, 4.55, 12.05, 'liso', 0x4b3a2c);
  }

  // ---------- CROWN AND ROOF ----------
  caja(0.75, 22.15, 15.0, 15.3, 4.0, 12.8, 'concreto', CORONA);
  caja(0.75, 22.15, 15.3, 16.54, 4.0, 4.28, 'concreto', CORONA);
  caja(0.75, 22.15, 15.3, 16.54, 12.52, 12.8, 'concreto', CORONA);
  caja(0.75, 1.03, 15.3, 16.54, 4.28, 12.52, 'concreto', CORONA);
  caja(21.87, 22.15, 15.3, 16.54, 4.28, 12.52, 'concreto', CORONA);
  // bluish waterproofing on the parapet edge
  caja(0.75, 22.15, 16.54, 16.6, 3.97, 4.3, 'liso', 0x343a68);
  caja(0.75, 22.15, 16.54, 16.6, 12.5, 12.8, 'liso', 0x55505a);
  caja(0.75, 1.05, 16.54, 16.6, 4.3, 12.5, 'liso', 0x55505a);
  caja(21.85, 22.15, 16.54, 16.6, 4.3, 12.5, 'liso', 0x55505a);
  techo(1.03, 21.87, 4.28, 12.52, 15.32, 'concreto', 0x77736d);
  // stair head and skylights
  caja(9.8, 12.8, 15.3, 16.5, 8.6, 11.6, 'concreto', MURO);
  caja(4.5, 6.3, 15.3, 15.65, 8.0, 9.6, 'vidrio', 0x7d8b92);
  caja(16.2, 18.0, 15.3, 15.65, 8.0, 9.6, 'vidrio', 0x7d8b92);
  // caps of the rear wings
  caja(6.4, 10.2, 15.0, 15.25, 12.8, 15.7, 'concreto', CORONA);
  caja(13.2, 17.9, 15.0, 15.25, 12.8, 15.8, 'concreto', CORONA);

  // ---------- BACK AND SIDES ----------
  const pisos = [[4.9, 6.1], [7.2, 8.4], [9.7, 10.9], [12.4, 14.2]];
  for (const f of pisos) {
    const o = {vidrio: VID, marco: MARCO, grosor: 0.05, nx: 3, ny: 1};
    ventana('fondo', 1.6, 3.4, f[0], f[1], 12.8, o);
    ventana('fondo', 4.1, 5.9, f[0], f[1], 12.8, o);
    ventana('fondo', 10.8, 12.6, f[0], f[1], 12.8, o);
    ventana('fondo', 18.7, 21.2, f[0], f[1], 12.8, o);
    ventana('fondo', 7.1, 9.5, f[0], f[1], 15.7, o);
    ventana('fondo', 14.2, 16.9, f[0], f[1], 15.8, o);
    // small service windows on otherwise blank side walls
    const s = {vidrio: VID, marco: MARCO, grosor: 0.05, nx: 2, ny: 1};
    ventana('izq', 9.2, 10.4, f[0] + 0.2, f[1], 0.9, s);
    ventana('der', 9.2, 10.4, f[0] + 0.2, f[1], 22.0, s);
  }
  // subtle floor lines on the back
  for (const y of [6.5, 9.0, 11.4]) {
    pano('fondo', 6.4, 10.2, y, y + 0.12, 15.72, 'concreto', MURO_OSC);
    pano('fondo', 13.2, 17.9, y, y + 0.12, 15.82, 'concreto', MURO_OSC);
  }
}
