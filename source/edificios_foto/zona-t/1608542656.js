export const medidas = { ancho: 19.7, fondo: 27.8, alto: 21.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const OSC = 0x474c52, OSC2 = 0x3d4248, GRIS = 0xa5a19b, LAD = 0xa8694c, LAD2 = 0x8f543c;
  const NEG = 0x202225, VID = 0x59646b, CORT = 0x8b877c, MARCO = 0x2b2d30;
  const S = f => 2.3 + 2.8 * f; // window sill of each storey
  const H = 2.0, W = 0.8;       // window height, main wall plane

  // ---------- MASSING ----------
  caja(2.7, 15.8, 0, 18.9, 1.1, 27.7, 'ladrillo', LAD);
  caja(2.7, 15.8, 0, 19.3, W, 1.3, 'liso', OSC);
  caja(0.12, 2.75, 0, 17.9, 16.6, 21.9, 'ladrillo', LAD);
  caja(15.7, 19.6, 0, 17.9, 13.02, 17.0, 'ladrillo', LAD);

  // ---------- ROOF ----------
  techo(2.9, 15.6, 1.4, 27.5, 18.93, 'concreto', 0x77756f);
  caja(2.7, 2.9, 18.9, 19.35, 1.3, 27.7, 'ladrillo', LAD);
  caja(15.6, 15.8, 18.9, 19.35, 1.3, 27.7, 'ladrillo', LAD);
  caja(2.9, 15.6, 18.9, 19.35, 27.5, 27.7, 'ladrillo', LAD);
  caja(0.12, 2.75, 17.9, 18.05, 16.6, 21.9, 'concreto', 0x77756f);
  caja(15.7, 19.6, 17.9, 18.05, 13.02, 17.0, 'concreto', 0x77756f);
  caja(7.4, 11, 18.9, 21.0, 13, 17.5, 'ladrillo', LAD);
  caja(7.3, 11.1, 21.0, 21.2, 12.9, 17.6, 'concreto', 0x77756f);
  pano('frente', 8.7, 9.6, 18.95, 20.8, 12.98, 'metal', OSC2);
  caja(2.7, 3.5, 18.9, 20.5, 8.2, 9.6, 'ladrillo', LAD);
  caja(2.68, 3.55, 20.5, 20.65, 8.15, 9.65, 'concreto', OSC);

  // ---------- FRONT: PROJECTING ELEMENTS ----------
  // top fascia
  caja(2.62, 13.5, 18.5, 19.7, 0, 1.6, 'liso', OSC);
  // podium band
  caja(2.62, 9.95, 4.4, 5.5, 0, W + 0.1, 'liso', OSC);
  // rounded corner column
  const cx = 3.09, cz = 0.76, r = 0.45, n = 16;
  for (let i = 0; i < n; i++) {
    const a = i * 2 * Math.PI / n, b = (i + 1) * 2 * Math.PI / n;
    const xa = cx + r * Math.cos(a), za = cz + r * Math.sin(a);
    const xb = cx + r * Math.cos(b), zb = cz + r * Math.sin(b);
    cuad([xa, 5.45, za], [xb, 5.45, zb], [xb, 18.55, zb], [xa, 18.55, za], 'liso', 0x50565d);
  }
  // light grey slab with vertical slot
  caja(5.1, 6.05, 5.5, 15.6, 0.15, W + 0.1, 'concreto', GRIS);
  caja(7.2, 9.9, 5.5, 15.6, 0.15, W + 0.1, 'concreto', GRIS);
  caja(5.1, 9.9, 15.6, 16.85, 0.15, W + 0.1, 'concreto', GRIS);
  caja(5.07, 9.93, 16.85, 16.92, 0.12, W + 0.1, 'liso', 0x6b6b6a);
  // brick piers
  caja(11.75, 13.5, 0, 18.5, 0.2, W + 0.2, 'ladrillo', LAD);
  caja(15.15, 16.05, 0, 19.65, 0.2, 2.6, 'ladrillo', LAD);
  caja(15.13, 16.07, 19.65, 19.75, 0.17, 2.6, 'liso', OSC2);
  // protruding brick courses
  for (let i = 0; i < 5; i++) {
    const y = 4.3 + i * 0.17;
    caja(11.71, 13.54, y, y + 0.08, 0.14, W, 'ladrillo', LAD2);
    caja(15.11, 16.07, y, y + 0.08, 0.14, W, 'ladrillo', LAD2);
  }
  for (let i = 0; i < 3; i++) {
    const y = 17.95 + i * 0.17;
    caja(11.71, 13.54, y, y + 0.08, 0.14, W, 'ladrillo', LAD2);
  }

  // ---------- FRONT: WINDOWS ----------
  const op = (nx, ny, v) => ({ vidrio: v, marco: MARCO, grosor: 0.06, saliente: 0.05, nx: nx, ny: ny });
  function barras(a0, a1, y) { // horizontal steel rails
    for (let k = 0; k < 4; k++) {
      const yy = y + 0.08 + k * 0.2;
      caja(a0, a1, yy, yy + 0.055, 0.56, 0.61, 'metal', NEG);
    }
    for (const x of [a0, (a0 + a1) / 2 - 0.025, a1 - 0.05])
      caja(x, x + 0.05, y + 0.02, y + 0.76, 0.56, W + 0.02, 'metal', NEG);
  }
  for (let f = 0; f < 6; f++) {
    const y = S(f), v = (f === 0 || f === 1) ? CORT : (f === 3 ? 0x3c444a : VID);
    // bay between slab and brick pier
    ventana('frente', 9.95, 11.72, y, y + H, W, op(2, 1, v));
    barras(9.93, 11.75, y);
    // bay between the two brick piers
    ventana('frente', 13.53, 15.12, y, y + H, W, op(2, 1, f === 2 ? CORT : v));
    caja(13.5, 15.15, y + 0.42, y + 0.48, W - 0.08, W + 0.02, 'metal', MARCO);
    // spandrel lines
    caja(9.9, 11.75, y - 0.1, y - 0.03, W - 0.05, W + 0.02, 'liso', OSC2);
    caja(13.5, 15.15, y - 0.1, y - 0.03, W - 0.05, W + 0.02, 'liso', OSC2);
    // left bay
    if (f > 0) {
      const y0 = f === 1 ? 5.52 : y;
      ventana('frente', 3.5, 5.08, y0, y + H, W, op(2, 1, v));
      if (f > 1) barras(3.5, 5.1, y);
    }
    // windows inside the slot
    if (f > 0 && f < 5) {
      const y0 = f === 1 ? 5.52 : y + 0.1;
      ventana('frente', 6.08, 7.17, y0, y + H, W, op(2, 1, v));
    }
  }
  // clerestory strip above the grey slab
  ventana('frente', 5.12, 9.9, 16.95, 18.3, W, op(6, 1, 0x3c444a));

  // ---------- FRONT: GROUND LEVEL ----------
  ventana('frente', 3.2, 5.2, S(0), S(0) + H, W, op(3, 1, CORT));
  barras(3.2, 5.2, S(0));
  ventana('frente', 5.9, 7.2, S(0) + 0.4, S(0) + H, W, op(2, 1, CORT));
  caja(5.85, 7.25, S(0) + 0.3, S(0) + 0.39, W - 0.1, W + 0.02, 'liso', OSC2);
  // garage gate
  pano('frente', 3.3, 5.8, 0, 1.95, W - 0.02, 'metal', 0x16181a);
  for (let i = 0; i <= 14; i++) {
    const x = 3.3 + i * 2.44 / 14;
    caja(x, x + 0.06, 0, 1.95, W - 0.1, W, 'metal', 0x30353b);
  }
  for (const y of [0.05, 0.95, 1.87]) caja(3.3, 5.8, y, y + 0.08, W - 0.11, W, 'metal', 0x30353b);
  aviso('frente', 5.88, 6.28, 1.45, 1.75, W - 0.03, 'GARAJE', { fondo: 0xe6e6df, tinta: 0x26352c });
  // garage ramp side wall
  caja(6.35, 6.55, 0, 1.05, -1.2, W + 0.05, 'liso', OSC);
  // brick base and semi-basement grilles
  caja(9.6, 11.75, 0, 0.85, W - 0.08, W + 0.05, 'ladrillo', LAD);
  caja(13.5, 15.15, 0, 0.85, W - 0.08, W + 0.05, 'ladrillo', LAD);
  for (const g of [[6.8, 8.2], [9.95, 11.72], [13.53, 15.12]]) {
    pano('frente', g[0], g[1], 0.9, 1.65, W - 0.02, 'liso', 0x0f1011);
    const m = Math.round((g[1] - g[0]) / 0.16);
    for (let i = 0; i <= m; i++) {
      const x = g[0] + i * (g[1] - g[0] - 0.04) / m;
      caja(x, x + 0.04, 0.9, 1.65, W - 0.08, W, 'metal', 0x3a3f45);
    }
    caja(g[0], g[1], 1.6, 1.66, W - 0.09, W, 'metal', 0x3a3f45);
  }
  // wall lamps
  caja(9.0, 9.25, 4.0, 4.1, W - 0.14, W + 0.02, 'metal', 0xd8d8d2);
  caja(15.5, 15.75, 4.05, 4.15, 0.06, 0.22, 'metal', 0xd8d8d2);

  // ---------- LEFT SIDE ----------
  const os = (nx, v) => ({ vidrio: v, marco: MARCO, grosor: 0.06, saliente: 0.05, nx: nx, ny: 1 });
  for (let f = 0; f < 6; f++) {
    const y = S(f);
    ventana('izq', 5.0, 7.4, y, y + H, 2.7, os(3, VID));
    for (const z of [10.4, 12.4, 14.4]) ventana('izq', z, z + 1.1, y + 0.6, y + H, 2.7, os(2, VID));
    ventana('izq', 23.6, 25.8, y + 0.4, y + H, 2.7, os(2, VID));
    // right side: smaller windows
    for (const z of [5.0, 9.5]) ventana('der', z, z + 1.2, y + 0.6, y + H, 15.8, os(2, VID));
    for (const z of [19.0, 23.5]) ventana('der', z, z + 1.8, y + 0.4, y + H, 15.8, os(2, VID));
    // back
    if (f > 0) rejilla(3.3, 15.2, y + 0.1, y + H, 4, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 27.7, os(3, VID));
    }, { margenX: 0.45, margenY: 0 });
    pano('fondo', 2.7, 15.8, y - 0.5, y - 0.3, 27.72, 'concreto', 0x8d8a83);
    // side wings
    if (f < 5) {
      ventana('frente', 0.5, 2.3, y + 0.2, y + H, 16.6, os(2, VID));
      for (let k = 0; k < 3; k++)
        caja(0.5, 2.3, y + 0.3 + k * 0.22, y + 0.35 + k * 0.22, 16.5, 16.62, 'metal', NEG);
      ventana('fondo', 0.6, 2.2, y + 0.4, y + H, 21.9, os(2, VID));
      ventana('frente', 16.9, 18.7, y + 0.4, y + H, 13.02, os(2, VID));
      ventana('fondo', 16.9, 18.7, y + 0.4, y + H, 17.0, os(2, VID));
    }
  }

  // ---------- BACK GROUND LEVEL ----------
  pano('fondo', 2.75, 15.75, 0, 1.75, 27.72, 'liso', OSC);
  for (const x of [3.6, 6.4, 11.0, 13.4])
    ventana('fondo', x, x + 1.8, 2.3, 4.2, 27.7, os(2, VID));
  ventana('fondo', 8.7, 10.3, 0, 2.3, 27.7, os(2, VID));
}
