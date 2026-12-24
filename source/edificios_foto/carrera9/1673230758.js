export const medidas = { ancho: 16.7, fondo: 13.1, alto: 8.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e2db, SOMBRA = 0xc9c6bd, ZOCALO = 0x8d8880;
  const TEJA = 0xa9694a, TEJA2 = 0x8a5039, TEJA3 = 0xb98362;
  const MADERA = 0x4a3428, MADERA2 = 0x5d4332, VID = 0x39454b;
  const op = { vidrio: VID, marco: MADERA, grosor: 0.08 };
  const V = (cara, a0, a1, y0, y1, p, nx, ny) =>
    ventana(cara, a0, a1, y0, y1, p, { ...op, nx: nx || 1, ny: ny || 1 });

  // ---------- Main volumes ----------
  // left body, set back from the street
  caja(0.1, 5.2, 0, 5.5, 1.3, 12.6, 'liso', BLANCO);
  // right body, forward, with a recessed ground-floor entrance
  caja(5.2, 11.2, 0, 2.7, 1.4, 12.6, 'liso', BLANCO);
  caja(5.2, 11.2, 2.7, 5.77, 0, 12.6, 'liso', BLANCO);
  caja(5.2, 7.3, 0, 2.7, 0, 1.4, 'liso', BLANCO);
  caja(10.9, 11.2, 0, 2.7, 0, 1.4, 'liso', BLANCO);
  // rear wing
  caja(11.2, 16.6, 0, 5.2, 9.3, 12.6, 'liso', BLANCO);
  techo(11.2, 16.6, 9.3, 12.6, 5.21, 'concreto', 0x8f8a82);
  caja(11.2, 16.6, 5.2, 5.5, 9.3, 9.45, 'liso', SOMBRA);
  caja(11.2, 16.6, 5.2, 5.5, 12.45, 12.6, 'liso', SOMBRA);
  caja(16.45, 16.6, 5.2, 5.5, 9.45, 12.45, 'liso', SOMBRA);

  // ---------- Clay tile roofs ----------
  function tejado(x0, x1, ye, zf, yr, zr, zb) {
    cuad([x0, ye, zf], [x1, ye, zf], [x1, yr, zr], [x0, yr, zr], 'liso', TEJA);
    cuad([x0, ye, zb], [x1, ye, zb], [x1, yr, zr], [x0, yr, zr], 'liso', TEJA);
    const n = Math.round((x1 - x0) / 0.3);
    const w = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      const a = x0 + i * w + w * 0.3, b = a + w * 0.36;
      const c = i % 4 === 1 ? TEJA3 : TEJA2;
      cuad([a, ye + 0.03, zf], [b, ye + 0.03, zf], [b, yr + 0.03, zr], [a, yr + 0.03, zr], 'liso', c);
      cuad([a, ye + 0.03, zb], [b, ye + 0.03, zb], [b, yr + 0.03, zr], [a, yr + 0.03, zr], 'liso', c);
    }
    caja(x0, x1, yr - 0.08, yr + 0.1, zr - 0.13, zr + 0.13, 'liso', TEJA2);
  }
  tejado(0, 5.2, 5.3, 0.7, 7.4, 6.8, 13.1);
  tejado(5.1, 11.3, 5.6, -0.6, 7.9, 6.5, 13.1);

  // gable walls (triangles closing the roofs)
  function hastial(x, y, z0, z1, yr, zr) {
    cuad([x, y, zr], [x, y, z1], [x, yr, zr], [x, y, z0], 'liso', BLANCO);
  }
  hastial(0.1, 5.48, 1.3, 12.6, 7.38, 6.8);
  hastial(5.2, 5.75, 0, 12.6, 7.88, 6.5);
  hastial(11.2, 5.75, 0, 12.6, 7.88, 6.5);

  // eaves: soffits and white fascias
  caja(0, 5.2, 5.12, 5.24, 0.7, 1.3, 'liso', SOMBRA);
  caja(0, 5.2, 5.12, 5.31, 0.7, 0.8, 'liso', BLANCO);
  caja(5.1, 11.3, 5.42, 5.54, -0.6, 0, 'liso', SOMBRA);
  caja(5.1, 11.3, 5.42, 5.61, -0.6, -0.5, 'liso', BLANCO);
  caja(0, 5.2, 5.12, 5.3, 12.6, 13.1, 'liso', SOMBRA);
  caja(5.2, 11.3, 5.42, 5.6, 12.6, 13.1, 'liso', SOMBRA);

  // chimney
  caja(8.3, 9.3, 6.4, 8.35, 3.9, 4.7, 'liso', BLANCO);
  caja(8.18, 9.42, 8.35, 8.5, 3.78, 4.82, 'liso', SOMBRA);
  caja(8.45, 9.15, 8.5, 8.68, 4.05, 4.55, 'liso', TEJA2);

  // ---------- Main facade ----------
  // upper floor
  V('frente', 0.9, 4.3, 3.1, 4.85, 1.3, 4, 1);
  caja(0.8, 4.4, 2.98, 3.08, 1.18, 1.3, 'liso', SOMBRA);
  V('frente', 5.85, 6.5, 3.15, 4.95, 0, 1, 2);
  V('frente', 7.8, 10.6, 3.15, 5.05, 0, 3, 1);
  caja(7.7, 10.7, 3.02, 3.12, -0.12, 0, 'liso', SOMBRA);

  // left ground floor: timber garage door and side window
  caja(0.6, 3.4, 0, 2.35, 1.22, 1.3, 'liso', MADERA);
  for (let i = 0; i < 8; i++) {
    caja(0.68 + i * 0.34, 0.94 + i * 0.34, 0.1, 2.25, 1.18, 1.22, 'liso', MADERA2);
  }
  V('frente', 3.8, 4.8, 0.9, 2.3, 1.3, 2, 1);
  // slab line over the garage
  caja(0.1, 5.2, 2.6, 2.75, 1.05, 1.3, 'liso', SOMBRA);

  // right ground floor
  V('frente', 5.75, 6.8, 0.9, 2.3, 0, 2, 1);
  V('frente', 7.5, 9.3, 0.4, 2.45, 1.4, 3, 1);
  caja(9.55, 10.6, 0, 2.3, 1.32, 1.4, 'liso', MADERA);
  caja(9.67, 10.48, 0.15, 2.15, 1.28, 1.32, 'liso', MADERA2);
  caja(10.32, 10.4, 1.0, 1.15, 1.23, 1.28, 'metal', 0xb8b0a0);
  caja(7.3, 10.9, 0, 0.12, 0.1, 1.4, 'concreto', 0x9a958c);

  // plinths
  caja(5.2, 7.3, 0, 0.35, -0.04, 0, 'concreto', ZOCALO);
  caja(10.9, 11.2, 0, 0.35, -0.04, 0, 'concreto', ZOCALO);
  caja(3.4, 5.2, 0, 0.35, 1.26, 1.3, 'concreto', ZOCALO);

  // ---------- Right side ----------
  V('der', 2.2, 3.4, 3.2, 4.8, 11.2, 2, 1);
  V('der', 5.4, 7.0, 3.2, 4.8, 11.2, 2, 1);
  V('der', 2.4, 3.6, 0.95, 2.3, 11.2, 2, 1);
  V('der', 5.4, 7.0, 0.95, 2.3, 11.2, 2, 1);

  // rear wing, side facing the street
  V('frente', 12.2, 13.8, 3.1, 4.6, 9.3, 2, 1);
  V('frente', 14.6, 15.8, 3.1, 4.6, 9.3, 2, 1);
  V('frente', 14.4, 15.8, 0.95, 2.3, 9.3, 2, 1);
  caja(12.4, 13.4, 0, 2.2, 9.24, 9.3, 'liso', MADERA);

  // ---------- Left side: almost blank, small windows ----------
  V('izq', 4.0, 4.9, 3.4, 4.6, 0.1, 1, 1);
  V('izq', 8.6, 9.5, 3.4, 4.6, 0.1, 1, 1);

  // ---------- Back ----------
  const xs = [[0.9, 2.3], [3.1, 4.5], [6.0, 7.6], [8.8, 10.4], [12.3, 13.7], [14.6, 15.9]];
  for (let i = 0; i < xs.length; i++) {
    V('fondo', xs[i][0], xs[i][1], 3.2, 4.7, 12.6, 2, 1);
    if (i !== 2) V('fondo', xs[i][0], xs[i][1], 0.95, 2.3, 12.6, 2, 1);
  }
  caja(6.2, 7.2, 0, 2.2, 12.6, 12.66, 'liso', MADERA);
}
