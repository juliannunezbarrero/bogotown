export const medidas = { ancho: 6, fondo: 20, alto: 7.2 }; // metres: x extent, z extent, total height

// The trees hide almost all of this building in the photos. Only reddish
// fragments of a low volume are visible, so storeys, openings and roof are inferred.
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x9a5a42, TEJA = 0x8f4a35, CON = 0xa59d8e, BLANCO = 0xd8d2c4;
  const VID = 0x34424a, MARCO = 0xe0ddd4, MADERA = 0x5a3b28;
  const h = z => z < 10 ? 5.2 + 0.16 * z : 5.2 + 0.16 * (20 - z);

  // Solid core and front / back walls
  caja(0.03, 2.9, 0, 5.15, 0.3, 19.3, 'ladrillo', LAD);
  caja(0, 2.95, 0, 5.2, 0.1, 0.3, 'ladrillo', LAD);
  caja(0, 5.85, 0, 5.26, 19.3, 19.5, 'ladrillo', LAD);

  // Right side follows the oblique lot outline
  const der = [[2.95, 0.1], [3.55, 6.8], [4.57, 10], [5.92, 14.3], [5.85, 19.5]];
  for (let i = 0; i < der.length - 1; i++) {
    const [xa, za] = der[i], [xb, zb] = der[i + 1];
    cuad([xa, 0, za], [xb, 0, zb], [xb, h(zb), zb], [xa, h(za), za], 'ladrillo', LAD);
    // Tiled roof strip above this section
    cuad([0, h(za), za], [xa, h(za), za], [xb, h(zb), zb], [0, h(zb), zb], 'ladrillo', TEJA);

    // Panel placed on the oblique wall, pushed out by d
    const dx = xb - xa, dz = zb - za, L = Math.sqrt(dx * dx + dz * dz);
    const nx = dz / L, nz = -dx / L;
    const panel = (s0, s1, y0, y1, d, mat, col) => {
      const P = (s, y) => [xa + dx * s / L + nx * d, y, za + dz * s / L + nz * d];
      cuad(P(s0, y0), P(s1, y0), P(s1, y1), P(s0, y1), mat, col);
    };
    panel(0, L, 0, 0.35, 0.02, 'concreto', CON);
    panel(0, L, 2.55, 2.75, 0.02, 'concreto', CON);
    const m = L / 2;
    for (const y of [1.1, 3.6]) {
      panel(m - 0.67, m + 0.67, y - 0.07, y + 1.17, 0.02, 'liso', MARCO);
      panel(m - 0.6, m - 0.03, y, y + 1.1, 0.035, 'vidrio', VID);
      panel(m + 0.03, m + 0.6, y, y + 1.1, 0.035, 'vidrio', VID);
    }
  }

  // Left party wall, blank
  cuad([0, 0, 0.1], [0, 0, 10], [0, h(10), 10], [0, h(0.1), 0.1], 'ladrillo', LAD);
  cuad([0, 0, 10], [0, 0, 19.5], [0, h(19.5), 19.5], [0, h(10), 10], 'ladrillo', LAD);

  // Front and back eaves with fascias
  inclinado(0, 2.95, h(-0.35), -0.35, h(0.1), 0.1, 'ladrillo', TEJA);
  caja(0, 2.95, 5.0, 5.14, -0.35, 0.1, 'liso', BLANCO);
  caja(0, 5.85, 5.08, 5.27, 19.5, 19.6, 'liso', BLANCO);

  // Ridge cap and chimney
  caja(0, 4.55, 6.74, 6.86, 9.88, 10.12, 'ladrillo', TEJA);
  caja(0.4, 1.0, 5.1, 7.1, 11.5, 12.1, 'ladrillo', LAD);
  caja(0.34, 1.06, 7.1, 7.2, 11.44, 12.16, 'concreto', CON);

  // Main facade
  caja(0, 2.95, 0, 0.35, 0.05, 0.1, 'concreto', CON);
  caja(0, 2.95, 2.55, 2.75, 0.03, 0.1, 'concreto', CON);
  caja(0.2, 1.2, 0, 2.2, 0.03, 0.1, 'liso', MARCO);
  caja(0.28, 1.12, 0.02, 2.12, 0.0, 0.04, 'liso', MADERA);
  caja(0.1, 1.3, 2.3, 2.4, -0.5, 0.1, 'concreto', CON);
  ventana('frente', 1.5, 2.7, 0.9, 2.1, 0.1, {vidrio: VID, marco: MARCO, nx: 2});
  caja(1.42, 2.78, 0.8, 0.88, 0.0, 0.1, 'concreto', CON);
  ventana('frente', 0.4, 2.55, 3.4, 4.7, 0.1, {vidrio: VID, marco: MARCO, nx: 3});
  caja(0.32, 2.63, 3.3, 3.38, 0.0, 0.1, 'concreto', CON);

  // Back facade
  caja(0, 5.85, 0, 0.35, 19.5, 19.53, 'concreto', CON);
  caja(0, 5.85, 2.55, 2.75, 19.5, 19.54, 'concreto', CON);
  caja(0.4, 1.3, 0, 2.1, 19.5, 19.56, 'metal', 0x6b6f70);
  ventana('fondo', 2.1, 3.4, 1.0, 2.1, 19.5, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 4.1, 5.3, 1.0, 2.1, 19.5, {vidrio: VID, marco: MARCO, nx: 2});
  rejilla(0.3, 5.5, 3.5, 4.7, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 19.5, {vidrio: VID, marco: MARCO, nx: 2});
  }, {margenX: 0.25, margenY: 0.02});
}
