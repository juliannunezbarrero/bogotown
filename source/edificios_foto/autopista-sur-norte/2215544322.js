export const medidas = { ancho: 16, fondo: 30, alto: 8.35 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdfe0df, PANEL = 0xd2d5d6, JUNTA = 0xa3a5a4, MARCO = 0xc3c7c9;
  const AZUL = 0x2b56b8, CARTEL = 0xdde1e8, OSCURO = 0x1d2328, ROJO = 0xc8242f;
  const ZOC = 0xb4b3ae;
  const XM = 6.15; // step between low showroom and higher sign block

  // ---------- MAIN VOLUMES ----------
  caja(0.03, XM, 0, 7.55, 0.27, 29.97, 'liso', BLANCO);
  caja(XM, 15.97, 0, 7.75, 0.27, 29.97, 'liso', BLANCO);
  techo(0.3, XM, 0.4, 29.7, 7.57, 'concreto', 0x8f908d);
  techo(XM + 0.25, 15.7, 0.4, 29.7, 7.77, 'concreto', 0x8f908d);

  // ---------- FRONT LAYER: fascia, piers, plinth ----------
  caja(0, XM, 6.65, 8.0, 0, 0.3, 'liso', PANEL);
  caja(XM, 16, 6.55, 8.3, 0, 0.3, 'liso', BLANCO);
  caja(XM, 16, 3.4, 6.55, 0, 0.3, 'liso', BLANCO);
  caja(0, 5.85, 0, 0.28, -0.04, 0.3, 'concreto', ZOC);
  caja(5.85, 6.65, 0, 6.65, 0, 0.3, 'liso', BLANCO);
  caja(8.9, 9.45, 0, 3.4, 0, 0.3, 'liso', BLANCO);
  caja(15.2, 16, 0, 3.4, 0, 0.3, 'liso', BLANCO);
  caja(6.65, 8.9, 0, 0.1, -0.03, 0.3, 'concreto', 0x8d8b86);
  caja(9.45, 15.2, 0, 0.16, -0.05, 0.3, 'concreto', 0x85837e);

  // Fascia panel joints and copings
  for (const x of [1.1, 3.75]) pano('frente', x - 0.015, x + 0.015, 6.65, 7.96, -0.006, 'liso', JUNTA);
  for (const x of [8.5, 11.35, 13.8]) pano('frente', x - 0.012, x + 0.012, 6.9, 8.25, -0.006, 'liso', JUNTA);
  pano('frente', 5.85, 6.45, 3.74, 3.77, -0.006, 'liso', JUNTA);
  pano('frente', 5.85, 6.45, 6.63, 6.66, -0.006, 'liso', JUNTA);
  caja(0, XM, 8.0, 8.05, 0, 0.34, 'metal', 0xb9bab7);
  caja(XM, 16, 8.3, 8.35, 0, 0.34, 'metal', 0xb9bab7);

  // Side and rear parapets
  caja(0, 0.3, 7.5, 8.0, 0.3, 30, 'liso', BLANCO);
  caja(0.3, XM, 7.5, 8.0, 29.7, 30, 'liso', BLANCO);
  caja(XM, XM + 0.25, 7.5, 8.3, 0.3, 30, 'liso', BLANCO);
  caja(15.7, 16, 7.6, 8.3, 0.3, 30, 'liso', BLANCO);
  caja(XM + 0.25, 15.7, 7.6, 8.3, 29.7, 30, 'liso', BLANCO);

  // ---------- SHOWROOM CURTAIN WALL (two tiers) ----------
  const cortes = [0, 0.8, 3.3, 5.85];
  for (let i = 0; i < 3; i++) {
    const a = cortes[i], b = cortes[i + 1];
    pano('frente', a, b, 0.28, 3.72, 0.2, 'vidrio', 0x26302f);
    pano('frente', a, b, 3.72, 6.65, 0.2, 'vidrio', 0x2b3637);
  }
  // Roller blinds seen behind the upper panes
  pano('frente', 0.05, 0.75, 3.86, 6.56, 0.185, 'liso', 0xc3cdd2);
  pano('frente', 0.87, 3.1, 3.98, 6.56, 0.185, 'liso', 0xbfc3b7);
  pano('frente', 3.38, 5.72, 3.98, 6.56, 0.185, 'liso', 0xa9b2b0);
  // Slim aluminium mullions and transoms
  for (const x of [0.04, 0.8, 3.3, 5.81])
    caja(x - 0.04, x + 0.04, 0.28, 6.65, 0.04, 0.28, 'metal', MARCO);
  caja(0, 5.85, 3.68, 3.76, 0.07, 0.28, 'metal', MARCO);
  caja(0, 5.85, 0.28, 0.35, 0.07, 0.28, 'metal', MARCO);
  caja(0, 5.85, 6.57, 6.65, 0.07, 0.28, 'metal', 0x6c7274);

  // ---------- ROLLING GRILLES ----------
  function reja(a, b, y0, y1, guias) {
    pano('frente', a, b, y0, y1, 0.24, 'vidrio', OSCURO);
    const n = Math.floor((y1 - y0 - 0.14) / 0.095);
    for (let i = 0; i < n; i++) {
      const y = y0 + 0.04 + i * 0.095;
      pano('frente', a, b, y, y + 0.026, 0.13, 'metal', 0x9a9d9e);
    }
    for (let i = 1; i < guias; i++) {
      const x = a + (b - a) * i / guias;
      pano('frente', x - 0.01, x + 0.01, y0, y1, 0.125, 'metal', 0x777b7d);
    }
    caja(a, a + 0.06, y0, y1, 0.08, 0.28, 'metal', 0x85898b);
    caja(b - 0.06, b, y0, y1, 0.08, 0.28, 'metal', 0x85898b);
    caja(a, b, y1 - 0.12, y1, 0.08, 0.28, 'metal', 0x50565a);
    caja(a, b, y0, y0 + 0.06, 0.09, 0.28, 'metal', 0x6f7476);
  }
  reja(6.65, 8.9, 0.1, 3.4, 5);
  reja(9.45, 15.2, 0.16, 3.4, 12);

  // Entrance: door leaves, handles, lock and red notice
  pano('frente', 7.74, 7.78, 0.16, 2.6, 0.12, 'metal', 0xa9adaf);
  pano('frente', 7.52, 7.56, 0.65, 1.95, 0.115, 'metal', 0xd2d5d6);
  pano('frente', 7.96, 8.0, 0.65, 1.95, 0.115, 'metal', 0xd2d5d6);
  pano('frente', 7.62, 7.9, 1.24, 1.38, 0.11, 'metal', 0xd8dada);
  pano('frente', 6.82, 7.42, 1.82, 2.36, 0.11, 'liso', ROJO);
  for (let i = 0; i < 4; i++)
    pano('frente', 6.9, 7.34 - (i % 2) * 0.1, 1.93 + i * 0.1, 1.955 + i * 0.1, 0.105, 'liso', 0xe9b5b5);

  // ---------- SIGN BAND ----------
  const ZS = -0.14;
  caja(6.45, 11.1, 3.4, 6.92, ZS, 0.02, 'liso', AZUL);
  caja(11.1, 15.8, 3.4, 6.92, ZS, 0.02, 'liso', CARTEL);
  const zt = ZS - 0.012;
  aviso('frente', 7.45, 8.82, 5.2, 5.6, zt, 'Colwagen', {fondo: AZUL, tinta: 0xffffff});
  aviso('frente', 7.45, 10.1, 4.4, 5.12, zt, 'Usados', {fondo: AZUL, tinta: 0xffffff});

  // Light blue outline: rounded car-like symbol beside the lettering
  function trazo(pts, g, color, cerrado) {
    const n = pts.length;
    for (let i = 0; i < (cerrado ? n : n - 1); i++) {
      const p = pts[i], q = pts[(i + 1) % n];
      const dx = q[0] - p[0], dy = q[1] - p[1], l = Math.sqrt(dx * dx + dy * dy);
      const ux = -dy / l * g / 2, uy = dx / l * g / 2;
      cuad([p[0] + ux, p[1] + uy, zt], [q[0] + ux, q[1] + uy, zt],
           [q[0] - ux, q[1] - uy, zt], [p[0] - ux, p[1] - uy, zt], 'liso', color);
    }
  }
  const CEL = 0x59aee8;
  trazo([[8.98, 5.2], [9.52, 5.2], [9.6, 5.28], [9.6, 5.6], [9.52, 5.68], [9.06, 5.68], [8.94, 5.56], [8.9, 5.28]], 0.07, CEL, true);
  trazo([[9.6, 5.68], [9.88, 5.68], [10.0, 5.56], [10.02, 5.32], [9.92, 5.2], [9.6, 5.2]], 0.07, CEL, false);

  // Ducati shield
  function escudo(cx, cy, s, z, color) {
    const P = [[-0.36, 0.26], [-0.18, 0.34], [0, 0.36], [0.18, 0.34], [0.36, 0.26],
               [0.33, 0.0], [0.2, -0.2], [0, -0.36], [-0.2, -0.2], [-0.33, 0.0]];
    const v = i => [cx + P[i][0] * s, cy + P[i][1] * s, z];
    cuad(v(0), v(1), v(2), v(9), 'liso', color);
    cuad(v(2), v(3), v(4), v(5), 'liso', color);
    cuad(v(9), v(2), v(5), v(8), 'liso', color);
    cuad(v(8), v(5), v(6), v(7), 'liso', color);
  }
  escudo(13.25, 5.82, 1.0, zt, ROJO);
  aviso('frente', 12.98, 13.52, 5.88, 6.03, zt - 0.012, 'DUCATI', {fondo: ROJO, tinta: 0xffffff});
  cuad([12.99, 5.76, zt - 0.01], [13.45, 5.82, zt - 0.01], [13.3, 5.7, zt - 0.01], [13.22, 5.53, zt - 0.01], 'liso', 0xe9dcdc);
  aviso('frente', 12.0, 13.16, 4.6, 4.98, zt, 'Ducati', {fondo: CARTEL, tinta: ROJO});
  aviso('frente', 13.2, 14.85, 4.6, 4.98, zt, 'Certified', {fondo: CARTEL, tinta: 0x34363c});
  pano('frente', 12.05, 14.82, 4.52, 4.545, zt, 'liso', 0x55585f);
  aviso('frente', 12.35, 14.55, 4.18, 4.45, zt, 'Usadas Garantizadas', {fondo: CARTEL, tinta: 0x74777d});

  // ---------- SMALL FACADE FIXTURES ----------
  // Floodlight
  caja(15.0, 15.06, 7.2, 7.5, -0.3, 0.02, 'metal', 0x3a3d40);
  caja(14.83, 15.23, 7.1, 7.4, -0.42, -0.28, 'metal', 0x25282b);
  pano('frente', 14.88, 15.18, 7.15, 7.35, -0.43, 'liso', 0xc9ced0);
  // Security cameras
  caja(15.25, 15.75, 7.98, 8.04, -0.1, 0.02, 'metal', 0xb7b9b8);
  caja(15.2, 15.32, 7.9, 8.05, -0.4, -0.05, 'metal', 0xd4d5d3);
  caja(15.65, 15.77, 7.9, 8.05, -0.4, -0.05, 'metal', 0xd4d5d3);
  // Intercom
  caja(15.46, 15.76, 1.45, 2.2, -0.06, 0.02, 'metal', 0x8b8f91);
  pano('frente', 15.51, 15.71, 1.88, 2.12, -0.07, 'liso', 0x24282b);
  for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++)
    pano('frente', 15.53 + i * 0.06, 15.565 + i * 0.06, 1.55 + j * 0.09, 1.6 + j * 0.09, -0.07, 'liso', 0xd0d2d2);

  // ---------- RIGHT SIDE: white return, then dark cladding ----------
  pano('der', 3.2, 9.5, 0, 6.9, 15.985, 'liso', 0x2d3034);
  for (const z of [5.3, 7.4]) pano('der', z - 0.015, z + 0.015, 0, 6.9, 15.993, 'liso', 0x17191b);
  for (const y of [2.3, 4.6]) pano('der', 3.2, 9.5, y - 0.015, y + 0.015, 15.993, 'liso', 0x17191b);
  for (const y of [3.4, 6.9]) pano('der', 0.3, 3.2, y - 0.012, y + 0.012, 15.985, 'liso', JUNTA);
  for (let z = 13; z < 29; z += 4) pano('der', z - 0.015, z + 0.015, 0, 7.6, 15.985, 'liso', JUNTA);

  // ---------- LEFT SIDE: blank party wall ----------
  for (let z = 4; z < 29; z += 4) pano('izq', z - 0.015, z + 0.015, 0, 7.5, 0.015, 'liso', JUNTA);

  // ---------- BACK ----------
  caja(0, 16, 0, 0.3, 29.9, 30, 'concreto', ZOC);
  rejilla(0.8, 15.2, 4.3, 6.1, 5, 1, (a, b, c, d) => {
    ventana('fondo', a, b, c, d, 29.97, {vidrio: 0x33403f, marco: MARCO, saliente: 0.03, nx: 3});
  }, {margenX: 0.35, margenY: 0});
  caja(2, 5.2, 0.3, 3.4, 29.93, 30, 'metal', 0x8d9294);
  caja(11.2, 12.3, 0.3, 2.5, 29.93, 30, 'metal', 0x6b7073);

  // ---------- ROOF ----------
  // Low raised roof just visible above the left fascia
  caja(0.3, 2.3, 7.5, 8.2, 1.2, 9, 'metal', 0xb5b3a6);
  // Skylights
  for (let k = 0; k < 4; k++) {
    const z = 6 + k * 5.5;
    caja(8.2, 13.6, 7.7, 7.95, z, z + 1.6, 'metal', 0xb4b8b9);
    techo(8.3, 13.5, z + 0.1, z + 1.5, 7.96, 'vidrio', 0x7f979d);
  }
  // Air-conditioning units
  for (const z of [13, 16, 19]) {
    caja(2.4, 3.8, 7.5, 8.2, z, z + 1.2, 'metal', 0xa9adad);
    techo(2.65, 3.55, z + 0.15, z + 1.05, 8.21, 'metal', 0x4a4e50);
  }
}
