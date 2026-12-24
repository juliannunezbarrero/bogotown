export const medidas = { ancho: 22, fondo: 31.6, alto: 18.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa3573d, BR2 = 0x87432f, BR3 = 0x96503a;
  const MARCO = 0x2b2a2b, GRIS = 0x77736c, MURO = 0x8f7b6a, AZUL = 0x2a3c74;
  const VID = [0x3f4d5e, 0x55626f, 0x35404d, 0x8d979c, 0x465768];
  const NF = 5, PB = 2.6;
  const ys = i => 3.2 + 2.7 * i;

  // Solid block with recessed roof and brick parapet
  function bloque(x0, x1, z0, z1, h, col) {
    const r = h - 0.6, t = 0.2;
    caja(x0, x1, 0, r, z0, z1, 'ladrillo', col);
    techo(x0 + t, x1 - t, z0 + t, z1 - t, r + 0.02, 'concreto', GRIS);
    caja(x0, x1, r, h, z0, z0 + t, 'ladrillo', col);
    caja(x0, x1, r, h, z1 - t, z1, 'ladrillo', col);
    caja(x0, x0 + t, r, h, z0 + t, z1 - t, 'ladrillo', col);
    caja(x1 - t, x1, r, h, z0 + t, z1 - t, 'ladrillo', col);
  }

  // Window with brick soldier courses above and below
  function vent(cara, a0, a1, y0, y1, p, nx, ny, k) {
    const s = (cara === 'frente' || cara === 'izq') ? -1 : 1;
    pano(cara, a0 - 0.08, a1 + 0.08, y1, y1 + 0.22, p + s * 0.012, 'ladrillo', BR2);
    pano(cara, a0 - 0.08, a1 + 0.08, y0 - 0.12, y0, p + s * 0.012, 'ladrillo', BR2);
    ventana(cara, a0, a1, y0, y1, p, { vidrio: VID[k % VID.length], marco: MARCO, grosor: 0.06, saliente: 0.05, nx: nx, ny: ny });
  }

  // ---------- Massing ----------
  bloque(0, 1.3, 2.6, 10, 16.4, BR);
  bloque(1.3, 2.6, 1.15, 10, 16.4, BR);
  bloque(2.6, 8.0, 0.8, 10, 16.9, BR);
  bloque(8.0, 11.4, 0.45, 10, 17.5, BR);
  bloque(11.4, 12.4, 0.6, 21.4, 16.9, BR);
  bloque(12.4, 16.6, 1.0, 21.4, 16.9, BR);
  bloque(14.05, 16.6, 21.4, 24.4, 16.9, BR);
  bloque(16.6, 21.2, 0.7, 24.4, 17.15, BR);
  bloque(21.2, 22, 1.0, 24.4, 13.8, BR3);
  bloque(1.95, 11.4, 10, 21.4, 16.9, BR);
  bloque(2.15, 10.85, 21.4, 31.4, 16.9, BR);
  bloque(0.05, 2.3, 20.2, 24.0, 16.5, BR3);

  // Chamfered left corner
  cuad([0, 0, 2.6], [1.3, 0, 1.15], [1.3, 16.4, 1.15], [0, 16.4, 2.6], 'ladrillo', BR3);
  cuad([0, 16.4, 2.6], [1.3, 16.4, 1.15], [1.3, 16.4, 2.6], [0, 16.4, 2.6], 'concreto', GRIS);
  function chaflan(t0, t1, y0, y1, d, mat, col) {
    const nx = -0.745, nz = -0.667;
    const P = (t, y) => [1.3 * t + nx * d, y, 2.6 - 1.45 * t + nz * d];
    cuad(P(t0, y0), P(t1, y0), P(t1, y1), P(t0, y1), mat, col);
  }
  for (let i = 0; i < NF; i++) {
    const y = ys(i) + 0.3;
    chaflan(0.36, 0.68, y - 0.06, y + 0.66, 0.02, 'metal', MARCO);
    chaflan(0.40, 0.64, y, y + 0.6, 0.04, 'vidrio', VID[0]);
  }

  // ---------- Semi-basement wall and fence ----------
  caja(0, 22, 0, 2.15, -0.9, 1.1, 'concreto', MURO);
  caja(0, 22, 2.15, PB, -0.9, 1.1, 'ladrillo', 0x7d4a39);
  caja(0, 1.3, 0, PB, 1.1, 2.6, 'concreto', MURO);
  const vents = [[1.0, 2.6], [6.9, 8.3], [13.4, 15.5], [19.6, 21.7]];
  for (const v of vents) {
    ventana('frente', v[0], v[1], 0.95, 1.5, -0.9, { vidrio: 0x15171a, marco: 0x1c1c1e, grosor: 0.05, saliente: 0.04, nx: 8, ny: 1 });
  }
  aviso('frente', 17.3, 19.5, 0.75, 2.1, -0.92, 'VAS', { fondo: 0x9a9a8e, tinta: 0x2f4f80 });
  baranda('frente', 0.05, 21.95, PB, -0.75, { alto: 1.6, color: 0x242c42, cada: 0.2 });
  caja(0.05, 21.95, PB + 0.18, PB + 0.3, -0.79, -0.71, 'metal', AZUL);
  caja(0.05, 21.95, PB + 1.3, PB + 1.42, -0.79, -0.71, 'metal', AZUL);
  for (let i = 0; i <= 8; i++) {
    const x = 0.05 + i * 2.7275;
    caja(x, x + 0.08, PB, PB + 1.65, -0.8, -0.7, 'metal', AZUL);
  }

  // ---------- Main facade ----------
  for (let i = 0; i < NF; i++) {
    const y = ys(i);
    vent('frente', 2.8, 3.85, y, y + 1.1, 0.8, 2, 1, i);
    vent('frente', 5.7, 7.05, y, y + 1.1, 0.8, 2, 1, i + 3);

    if (i === 0) {
      vent('frente', 8.4, 10.3, y - 0.2, y + 1.2, 0.45, 3, 1, 2);
    } else {
      // Projecting glazed bay on a stepped brick base
      const a = 8.2, b = 10.4, f = -0.1, y0 = y - 0.4, y1 = y + 1.3;
      caja(a + 0.1, b - 0.1, y0 - 0.44, y0 - 0.22, 0.15, 0.45, 'ladrillo', BR2);
      caja(a, b, y0 - 0.22, y0, f, 0.45, 'ladrillo', BR2);
      caja(a + 0.05, b - 0.05, y0, y1, f + 0.05, 0.45, 'vidrio', VID[(i + 1) % 5]);
      caja(a, b, y1, y1 + 0.2, f, 0.45, 'ladrillo', BR2);
      ventana('frente', a + 0.05, b - 0.05, y0, y1, f + 0.05, { vidrio: VID[(i + 1) % 5], marco: MARCO, grosor: 0.06, saliente: 0.04, nx: 2, ny: 1 });
      ventana('izq', f + 0.08, 0.44, y0, y1, a + 0.05, { vidrio: VID[0], marco: MARCO, grosor: 0.05, saliente: 0.04 });
      ventana('der', f + 0.08, 0.44, y0, y1, b - 0.05, { vidrio: VID[0], marco: MARCO, grosor: 0.05, saliente: 0.04 });
      caja(a + 0.05, b - 0.05, y0 + 0.42, y0 + 0.47, f, f + 0.06, 'metal', MARCO);
    }

    // Tall window with low transom
    vent('frente', 12.7, 14.15, y - 0.4, y + 1.15, 1.0, 2, 1, i + 2);
    caja(12.7, 14.15, y - 0.03, y + 0.02, 0.94, 1.0, 'metal', MARCO);
    vent('frente', 15.1, 16.4, y, y + 1.1, 1.0, 2, 1, i + 1);
    vent('frente', 17.2, 17.8, y + 0.52, y + 1.1, 0.7, 1, 1, 2);
    vent('frente', 18.45, 19.85, y, y + 1.1, 0.7, 2, 1, i * 2);
  }
  // One small casement tilted open
  inclinado(17.22, 17.78, ys(2) + 0.7, 0.4, ys(2) + 1.08, 0.66, 'vidrio', 0xa9b4ba);

  // ---------- Left side ----------
  for (let i = 0; i < NF; i++) {
    const y = ys(i);
    vent('izq', 3.3, 4.0, y + 0.4, y + 1.05, 0, 1, 1, 0);
    vent('izq', 4.9, 5.6, y + 0.4, y + 1.05, 0, 1, 1, 2);
    vent('izq', 11.6, 13.0, y, y + 1.1, 1.95, 2, 1, i);
    vent('izq', 14.6, 15.3, y + 0.45, y + 1.1, 1.95, 1, 1, 2);
    vent('izq', 17.0, 18.4, y, y + 1.1, 1.95, 2, 1, i + 1);
    vent('izq', 25.6, 27.0, y, y + 1.1, 2.15, 2, 1, i + 2);
    vent('izq', 28.6, 30.0, y, y + 1.1, 2.15, 2, 1, i + 4);
  }

  // ---------- Right side ----------
  for (let i = 0; i < NF; i++) {
    const y = ys(i), p = i === 4 ? 21.2 : 22;
    vent('der', 4.2, 4.9, y + 0.45, y + 1.1, p, 1, 1, 2);
    vent('der', 8.0, 9.4, y, y + 1.1, p, 2, 1, i);
    vent('der', 12.0, 13.4, y, y + 1.1, p, 2, 1, i + 1);
    vent('der', 16.0, 16.7, y + 0.45, y + 1.1, p, 1, 1, 2);
    vent('der', 19.6, 21.0, y, y + 1.1, p, 2, 1, i + 3);
    vent('der', 24.6, 26.0, y, y + 1.1, 10.85, 2, 1, i);
    vent('der', 28.2, 29.6, y, y + 1.1, 10.85, 2, 1, i + 2);
  }

  // ---------- Back ----------
  for (let i = 0; i < NF; i++) {
    const y = ys(i);
    vent('fondo', 3.2, 4.6, y, y + 1.1, 31.4, 2, 1, i);
    vent('fondo', 5.7, 7.3, y - 0.3, y + 1.1, 31.4, 2, 1, i + 2);
    vent('fondo', 8.5, 9.9, y, y + 1.1, 31.4, 2, 1, i + 1);
    vent('fondo', 14.7, 16.0, y, y + 1.1, 24.4, 2, 1, i + 3);
    vent('fondo', 17.4, 18.0, y + 0.45, y + 1.1, 24.4, 1, 1, 2);
    vent('fondo', 18.9, 20.3, y, y + 1.1, 24.4, 2, 1, i);
  }
  // Rear entrance door
  caja(12.0, 13.6, 2.35, 2.5, 21.4, 22.0 - 0.55, 'concreto', 0x9a948a);
  ventana('fondo', 12.1, 13.5, 0.05, 2.3, 21.4, { vidrio: VID[2], marco: MARCO, nx: 2, ny: 1 });

  // ---------- Roof: dark flue cluster and stair volume ----------
  for (let i = 0; i < 5; i++) {
    const x = 11.45 + i * 0.18;
    const h = 18.1 - (i % 2) * 0.12;
    caja(x, x + 0.13, 16.3, h, 1.1 + (i % 2) * 0.2, 1.25 + (i % 2) * 0.2, 'metal', 0x2c3138);
    caja(x - 0.02, x + 0.15, h, h + 0.12, 1.08 + (i % 2) * 0.2, 1.27 + (i % 2) * 0.2, 'metal', 0x23272d);
  }
  caja(11.05, 11.17, 16.9, 18.45, 1.1, 1.22, 'metal', 0x2c3138);
  caja(11.02, 11.2, 18.45, 18.58, 1.07, 1.25, 'metal', 0x23272d);
  caja(7.0, 10.4, 16.3, 17.9, 13.0, 17.0, 'ladrillo', BR3);
  techo(7.0, 10.4, 13.0, 17.0, 17.92, 'concreto', GRIS);
}
