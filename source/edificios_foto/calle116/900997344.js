export const medidas = { ancho: 14.2, fondo: 24.5, alto: 10.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd3d6d8, JUNTA = 0x9da2a6, AZUL = 0x2b4a92, AZULOSC = 0x22315a;
  const GRIS = 0x85898c, REMATE = 0xb4b7b6, MURO = 0xbdbdb8, BEIGE = 0xbf9a6e;
  const VID = 0x2c3a42, MARCO = 0x6d7478, PERSIANA = 0xb3bdbb;
  const zR = 8.7;

  // ---------- Ground volumes ----------
  caja(0, 9.2, 0, 5, 1.0, zR, 'liso', MURO);
  caja(9.2, 13.3, 0, 5, 1.7, zR, 'liso', MURO);
  caja(0, 12.3, 0, 5, zR, 24.05, 'concreto', MURO);

  // ---------- Upper volume, overhanging the front and right side ----------
  caja(0, 14.1, 5, 7.0, 0.15, zR, 'liso', BLANCO);
  caja(0, 12.6, 5, 7.0, zR, 24.1, 'liso', BLANCO);
  // Parapet ring
  caja(0, 14.1, 7.0, 7.42, 0.15, 0.4, 'liso', BLANCO);
  caja(13.85, 14.1, 7.0, 7.42, 0.4, zR, 'liso', BLANCO);
  caja(12.35, 13.85, 7.0, 7.42, zR - 0.25, zR, 'liso', BLANCO);
  caja(12.35, 12.6, 7.0, 7.42, zR, 24.1, 'liso', BLANCO);
  caja(0, 12.35, 7.0, 7.42, 23.85, 24.1, 'liso', BLANCO);
  caja(0, 0.25, 7.0, 7.42, 0.4, 23.85, 'liso', BLANCO);
  // Metal coping
  caja(0, 14.18, 7.42, 7.52, 0.07, 0.45, 'metal', REMATE);
  caja(13.8, 14.18, 7.42, 7.52, 0.45, zR, 'metal', REMATE);
  caja(12.3, 13.8, 7.42, 7.52, zR - 0.3, zR, 'metal', REMATE);
  caja(12.3, 12.68, 7.42, 7.52, zR, 24.1, 'metal', REMATE);
  caja(0, 12.3, 7.42, 7.52, 23.8, 24.1, 'metal', REMATE);
  caja(0, 0.3, 7.42, 7.52, 0.45, 23.8, 'metal', REMATE);

  // ---------- Blue fascia wrapping the corner ----------
  caja(0, 14.18, 4.95, 5.45, -0.05, 0.2, 'liso', AZUL);
  caja(14.05, 14.18, 4.95, 5.45, 0.2, zR, 'liso', AZUL);
  caja(12.55, 12.68, 4.95, 5.45, zR, 24.1, 'liso', AZUL);

  // ---------- Louvre band ----------
  const xEsq = 12.9;
  pano('frente', 0, xEsq, 5.45, 5.98, 0.135, 'liso', AZULOSC);
  pano('der', 1.0, zR, 5.45, 5.98, 14.115, 'liso', AZULOSC);
  pano('der', zR, 24.0, 5.45, 5.98, 12.615, 'liso', AZULOSC);
  for (let i = 0; i < 5; i++) {
    const y = 5.49 + i * 0.1;
    caja(0, xEsq, y, y + 0.04, 0.09, 0.15, 'metal', 0x3c5284);
    caja(14.1, 14.16, y, y + 0.04, 1.0, zR, 'metal', 0x3c5284);
    caja(12.6, 12.66, y, y + 0.04, zR, 24.0, 'metal', 0x3c5284);
  }

  // ---------- Parapet panel joints ----------
  for (let x = 2.15; x < 12.9; x += 2.15) pano('frente', x - 0.015, x + 0.015, 5.98, 7.42, 0.14, 'liso', JUNTA);
  pano('frente', xEsq - 0.02, xEsq + 0.02, 5.45, 7.42, 0.138, 'liso', JUNTA);
  pano('frente', 0, xEsq, 6.69, 6.715, 0.14, 'liso', JUNTA);
  pano('der', 0.98, 1.02, 5.45, 7.42, 14.112, 'liso', JUNTA);
  pano('der', 1.0, zR, 6.69, 6.715, 14.11, 'liso', JUNTA);
  for (let z = 2.9; z < zR - 0.3; z += 1.9) pano('der', z - 0.015, z + 0.015, 5.98, 7.42, 14.11, 'liso', JUNTA);
  pano('der', zR, 24.1, 6.69, 6.715, 12.61, 'liso', JUNTA);
  for (let z = 10.6; z < 24; z += 1.9) pano('der', z - 0.015, z + 0.015, 5.98, 7.42, 12.61, 'liso', JUNTA);

  // ---------- Four-petal logo ----------
  function flor(P, cu, cv, r, color) {
    const angs = [0.62, 2.52, 3.85, 5.57];
    for (let k = 0; k < 4; k++) {
      const R = k < 2 ? r : r * 0.74;
      const c = Math.cos(angs[k]), s = Math.sin(angs[k]);
      const pts = [];
      for (let i = 0; i < 8; i++) {
        const t = i * Math.PI / 4;
        const l = R * (0.55 - 0.47 * Math.cos(t));
        const w = R * 0.31 * Math.sin(t);
        pts.push(P(cu + l * c - w * s, cv + l * s + w * c));
      }
      cuad(pts[0], pts[1], pts[2], pts[3], 'liso', color);
      cuad(pts[0], pts[3], pts[4], pts[7], 'liso', color);
      cuad(pts[4], pts[5], pts[6], pts[7], 'liso', color);
    }
  }

  // ---------- Main facade sign ----------
  caja(0.5, 8.7, 6.08, 7.2, 0.0, 0.15, 'liso', 0x2a427c);
  flor((u, v) => [u, v, -0.02], 1.25, 6.64, 0.55, 0xf0f2f4);
  aviso('frente', 1.95, 6.5, 6.2, 7.08, -0.015, 'FARMATODO', {fondo: 0x2a427c, tinta: 0xf4f5f6});
  pano('frente', 6.7, 8.6, 6.16, 7.12, -0.015, 'liso', 0x2450a8);
  pano('frente', 6.9, 8.4, 6.68, 6.82, -0.022, 'liso', 0xc8364a);
  pano('frente', 7.75, 8.4, 6.36, 6.43, -0.022, 'liso', 0xe8ebee);

  // ---------- Main glazing: five tall bays with blinds and vinyl ----------
  const bw = 8.7 / 5;
  const bajo = [2.75, 2.45, 2.7, 2.4, 2.85];
  const vin = [0x2f6ea8, 0x9cc7dc, 0x1f3f63, 0x5ca3c9];
  for (let i = 0; i < 5; i++) {
    const a = 0.2 + i * bw, b = a + bw;
    ventana('frente', a, b, 0.12, 4.95, 1.0, {vidrio: VID, marco: MARCO, grosor: 0.06, saliente: 0.1});
    pano('frente', a + 0.08, b - 0.08, bajo[i], 4.87, 0.945, 'liso', PERSIANA);
    pano('frente', a + 0.07, b - 0.07, 0.19, 1.2, 0.945, 'liso', 0x35556f);
    rejilla(a + 0.07, b - 0.07, 0.19, 1.2, 4, 5, (a0, a1, y0, y1, c, f) => {
      const d = (f % 2) * 0.1;
      pano('frente', a0 + d, a1 - 0.1 + d, y0 + 0.03, y1 - 0.03, 0.935, 'liso', vin[(c + f * 2 + i) % 4]);
    }, {margenX: 0, margenY: 0});
  }
  caja(0, 9.2, 0, 0.12, 0.88, 1.0, 'concreto', 0x8b8a85);
  caja(0, 0.2, 0, 4.95, 0.7, 1.0, 'liso', GRIS);

  // ---------- Entrance portal and columns ----------
  caja(8.9, 9.45, 0, 4.98, 0.45, 1.72, 'liso', GRIS);
  caja(12.85, 13.35, 0, 4.98, 0.8, 1.75, 'liso', GRIS);
  caja(9.45, 12.85, 0, 0.06, 0.8, 1.7, 'concreto', 0x9a9993);
  ventana('frente', 9.45, 12.85, 2.95, 4.95, 1.7, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  caja(9.45, 12.85, 2.76, 2.95, 1.55, 1.7, 'metal', 0xa9adaf);
  ventana('frente', 9.45, 10.35, 0.06, 2.76, 1.7, {vidrio: VID, marco: MARCO});
  ventana('frente', 10.35, 11.95, 0.06, 2.76, 1.7, {vidrio: 0x34444c, marco: 0x8d9396, nx: 2, ny: 1});
  ventana('frente', 11.95, 12.85, 0.06, 2.76, 1.7, {vidrio: VID, marco: MARCO});
  // Yellow promotional posters
  const afiches = [[9.55, 10.27], [12.03, 12.75]];
  for (let i = 0; i < 2; i++) {
    const a = afiches[i][0], b = afiches[i][1];
    pano('frente', a, b, 0.2, 1.4, 1.63, 'liso', 0xe6bd35);
    pano('frente', a + 0.08, b - 0.08, 0.95, 1.25, 1.62, 'liso', 0x2f4fa0);
    pano('frente', a + 0.08, b - 0.25, 0.35, 0.75, 1.62, 'liso', 0xd86a3a);
  }

  // ---------- Right side, front block ----------
  for (let i = 0; i < 3; i++) {
    const a = 1.8 + i * 1.12;
    ventana('der', a, a + 1.12, 0.12, 4.95, 13.3, {vidrio: VID, marco: MARCO, grosor: 0.06, saliente: 0.1});
    if (i < 2) pano('der', a + 0.08, a + 1.04, 2.6, 4.87, 13.355, 'liso', PERSIANA);
    else pano('der', a + 0.08, a + 1.04, 2.9, 4.87, 13.355, 'liso', 0xc9ad8c);
  }
  caja(13.3, 13.36, 0, 4.98, 5.16, 5.3, 'metal', GRIS);
  for (let i = 0; i < 2; i++) {
    const a = 5.3 + i * 1.7;
    pano('der', a + 0.02, a + 1.67, 0.15, 4.95, 13.32, 'liso', BEIGE);
    pano('der', a + 0.02, a + 1.67, 2.5, 2.53, 13.33, 'liso', 0x94744f);
  }
  // Blue cash-machine unit
  caja(13.3, 13.6, 0, 2.6, 5.5, 6.5, 'liso', 0x24509c);
  pano('der', 5.65, 6.35, 1.0, 1.75, 13.61, 'vidrio', 0x27323a);
  pano('der', 5.6, 6.4, 2.15, 2.42, 13.61, 'liso', 0xdfe5ea);

  // ---------- Right side, rear block ----------
  for (let i = 0; i < 6; i++) {
    const a = zR + 0.1 + i * 2.52;
    pano('der', a + 0.02, a + 2.48, 0.3, 4.93, 12.315, 'liso', i < 2 ? BEIGE : 0xc6c7c2);
  }
  for (let i = 2; i < 5; i++) {
    const a = zR + 0.5 + i * 2.52;
    ventana('der', a, a + 1.7, 3.5, 4.4, 12.32, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  }
  caja(12.3, 12.38, 0, 2.4, 21.8, 23.2, 'metal', 0x6f777c);
  pano('der', 22.49, 22.51, 0.05, 2.35, 12.39, 'liso', 0x3d4448);

  // ---------- Back: service wall ----------
  caja(4.2, 7.2, 0, 3.0, 24.05, 24.12, 'metal', 0x7d8488);
  for (let i = 1; i < 10; i++) pano('fondo', 4.25, 7.15, i * 0.3, i * 0.3 + 0.025, 24.13, 'liso', 0x596064);
  ventana('fondo', 1.2, 2.8, 3.4, 4.3, 24.05, {vidrio: VID, marco: MARCO, saliente: 0.05, nx: 2, ny: 1});
  ventana('fondo', 8.8, 10.4, 3.4, 4.3, 24.05, {vidrio: VID, marco: MARCO, saliente: 0.05, nx: 2, ny: 1});

  // ---------- Roof ----------
  techo(0.25, 13.85, 0.4, zR - 0.25, 7.015, 'metal', 0x9b9fa0);
  techo(0.25, 12.35, zR - 0.25, 23.85, 7.015, 'metal', 0x9b9fa0);
  for (let x = 1.2; x < 12.2; x += 1.1) caja(x, x + 0.05, 7.0, 7.06, 0.4, 23.85, 'metal', 0x868b8d);
  const eq = [[2.2, 13.5], [5.2, 13.5], [8.2, 17.5]];
  for (let i = 0; i < eq.length; i++) {
    const x = eq[i][0], z = eq[i][1];
    caja(x, x + 1.7, 7.0, 7.95, z, z + 1.3, 'metal', 0xb9bdbd);
    techo(x + 0.35, x + 1.35, z + 0.2, z + 1.1, 7.96, 'liso', 0x3c4245);
  }

  // ---------- Rooftop sign, perpendicular to the main street ----------
  caja(11.15, 11.31, 7.0, 8.15, 4.05, 4.21, 'metal', 0x4c5662);
  caja(11.15, 11.31, 7.0, 8.15, 4.79, 4.95, 'metal', 0x4c5662);
  caja(11.0, 11.46, 8.1, 10.5, 3.5, 5.5, 'liso', 0x294580);
  const lados = [['der', 11.46, 1], ['izq', 11.0, -1]];
  for (let i = 0; i < 2; i++) {
    const cara = lados[i][0], p = lados[i][1], s = lados[i][2];
    pano(cara, 3.62, 5.38, 8.85, 10.38, p + s * 0.012, 'liso', 0x6f86ad);
    flor((u, v) => [p + s * 0.03, v, u], 4.5, 9.6, 0.82, 0xf1f3f5);
    aviso(cara, 3.6, 5.4, 8.3, 8.75, p + s * 0.015, 'FARMATODO', {fondo: 0x294580, tinta: 0xf4f5f6});
  }
}
