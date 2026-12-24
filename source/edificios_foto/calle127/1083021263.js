export const medidas = { ancho: 19, fondo: 49.6, alto: 17.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xad7552, BR2 = 0x9c6748, OLIVA = 0x5b4d2e, MARCO = 0x25231f;
  const VID = 0x6c7880, CORT = 0xa9b0b0, REJ = 0x7f8474, LOSA = 0xd3d0c8, CUB = 0x77736c;
  const H = 16.3, PISO = 2.55;
  const XI = 1.6, XD = 17.6;
  const y0 = k => 0.85 + k * PISO;
  const y1 = k => 2.3 + k * PISO;
  const signo = { frente: -1, izq: -1, der: 1, fondo: 1 };

  // solid volume with parapet and sunken roof
  function volumen(x0, x1, z0, z1, h) {
    const b = h - 0.45, t = 0.2;
    caja(x0, x1, 0, b, z0, z1, 'ladrillo', BR);
    caja(x0, x1, b, h, z0, z0 + t, 'ladrillo', BR);
    caja(x0, x1, b, h, z1 - t, z1, 'ladrillo', BR);
    caja(x0, x0 + t, b, h, z0 + t, z1 - t, 'ladrillo', BR);
    caja(x1 - t, x1, b, h, z0 + t, z1 - t, 'ladrillo', BR);
    techo(x0 + t, x1 - t, z0 + t, z1 - t, b + 0.02, 'concreto', CUB);
  }

  // ---- massing ----
  volumen(XI, XD, 1.2, 19, H);
  volumen(XI, XD, 19, 35, H - 0.2);
  volumen(XI, XD, 35, 49.3, H - 0.4);
  // projecting left half of the main facade
  caja(XI, 8.8, 0, H, 0, 1.2, 'ladrillo', BR);
  // tall brick piers on the left side, continuing over the roof
  caja(0.3, XI, 0, 17.6, 10.5, 13, 'ladrillo', BR2);
  caja(XI, 8.2, H - 0.45, 17.6, 10.5, 13, 'ladrillo', BR2);
  techo(0.3, 8.2, 10.5, 13, 17.62, 'concreto', CUB);
  caja(0.3, XI, 0, 17.3, 30.5, 33, 'ladrillo', BR2);
  caja(XI, 8.2, H - 0.65, 17.3, 30.5, 33, 'ladrillo', BR2);
  techo(0.3, 8.2, 30.5, 33, 17.32, 'concreto', CUB);
  // far wing stepping out to the left
  caja(0.1, XI, 0, H - 0.4, 42, 49.3, 'ladrillo', BR);
  techo(0.1, XI, 42, 49.3, H - 0.38, 'concreto', CUB);

  // ---- helpers ----
  function vent(cara, a0, a1, b0, b1, p, n, claro) {
    ventana(cara, a0, a1, b0, b1, p, { vidrio: claro ? CORT : VID, marco: MARCO, nx: n, ny: 1, grosor: 0.06 });
  }
  function panel(cara, a0, a1, b0, b1, p) {
    pano(cara, a0, a1, b0, b1, p + signo[cara] * 0.025, 'liso', OLIVA);
  }
  function celosia(cara, a0, a1, b0, b1, p) {
    const s = signo[cara];
    pano(cara, a0, a1, b0, b1, p + s * 0.02, 'liso', 0x35352f);
    const n = 6, w = (a1 - a0) / n;
    const xa = s < 0 ? p - 0.1 : p, xb = s < 0 ? p : p + 0.1;
    for (let i = 0; i < n; i++) {
      caja(xa, xb, b0, b1, a0 + i * w + w * 0.18, a0 + i * w + w * 0.82, 'metal', REJ);
    }
  }
  // two-storey unit: long upper window, olive panel, short lower window, louvre
  function unidad(cara, p, u0, u1, l0, l1, v0, v1, semilla) {
    for (let q = 0; q < 3; q++) {
      const k = q * 2;
      vent(cara, u0, u1, y0(k + 1), y1(k + 1), p, Math.max(3, Math.round((u1 - u0) / 0.75)), (q + semilla) % 3 === 0);
      vent(cara, l0, l1, y0(k), y1(k), p, Math.max(2, Math.round((l1 - l0) / 0.8)), (q + semilla) % 2 === 0);
      panel(cara, l0, l1, y1(k), y0(k + 1), p);
      celosia(cara, v0, v1, y0(k) + 0.05, y1(k) - 0.1, p);
    }
  }

  // ---- main facade ----
  for (let q = 0; q < 3; q++) {
    const k = q * 2;
    // corner windows at the edge of the projection, glass return included
    vent('frente', 5.5, 8.8, y0(k), y1(k), 0, 4, q === 0);
    vent('der', 0.02, 1.15, y0(k), y1(k), 8.8, 1, q === 0);
    // right-hand column, stacked in pairs with olive spandrels
    vent('frente', 13.6, 16.2, y0(k), y1(k), 1.2, 4, q !== 1);
    vent('frente', 13.6, 16.2, y0(k + 1), y1(k + 1), 1.2, 4, q !== 1);
    panel('frente', 13.6, 16.2, y1(k), y0(k + 1), 1.2);
  }
  // white diamond security grille, ground floor left window
  {
    const a = y0(0) + 0.06, b = y1(0) - 0.06, z = -0.08, t = 0.03, d = 0.66;
    for (let x = 5.56; x + d + t <= 8.76; x += 0.33) {
      cuad([x, a, z], [x + t, a, z], [x + d + t, b, z], [x + d, b, z], 'liso', 0xd8d8d2);
      cuad([x + d, a, z], [x + d + t, a, z], [x + t, b, z], [x, b, z], 'liso', 0xd8d8d2);
    }
  }
  // horizontal blinds / bars, ground floor right window
  for (let i = 1; i < 7; i++) {
    const y = y0(0) + i * 0.2;
    pano('frente', 13.68, 16.12, y, y + 0.035, 1.12, 'liso', 0xd8d8d2);
  }
  // small plates
  pano('frente', 16.8, 17.35, 3.9, 4.15, 1.17, 'liso', 0x2f7f7c);
  pano('frente', 1.75, 2.2, 2.4, 2.6, -0.03, 'liso', 0xd9dcda);

  // ---- right side ----
  unidad('der', XD, 2.0, 6.4, 2.0, 4.5, 5.2, 6.6, 0);
  unidad('der', XD, 11.0, 17.4, 11.0, 14.6, 16.4, 17.9, 1);
  unidad('der', XD, 23.8, 30.4, 26.8, 30.4, 23.8, 25.3, 2);
  unidad('der', XD, 36.4, 41.8, 36.4, 39.2, 40.4, 41.8, 0);
  for (let q = 0; q < 3; q++) {
    const k = q * 2;
    if (q > 0) vent('der', 9.0, 9.9, y0(k), y1(k), XD, 1, false);
    vent('der', 32.8, 33.7, y0(k), y1(k), XD, 1, false);
    celosia('der', 21.2, 22.6, y0(k) + 0.05, y1(k) - 0.1, XD);
    vent('der', 44.6, 47.4, y0(k), y1(k), XD, 4, q === 1);
    vent('der', 44.6, 47.4, y0(k + 1), y1(k + 1), XD, 4, q === 2);
    panel('der', 44.6, 47.4, y1(k), y0(k + 1), XD);
  }
  // entrance porch with white slab
  caja(XD, 18.7, 0, 2.7, 7.5, 10.3, 'ladrillo', BR);
  caja(XD, 19, 2.7, 3.1, 7.1, 10.7, 'concreto', LOSA);
  vent('der', 7.8, 8.8, 0.1, 2.4, 18.7, 1, false);
  vent('der', 9.1, 10.1, 1.0, 2.4, 18.7, 2, false);
  vent('frente', 17.75, 18.55, 1.0, 2.4, 7.5, 1, false);

  // ---- left side ----
  unidad('izq', XI, 3.2, 8.4, 3.2, 5.8, 7.2, 8.5, 1);
  unidad('izq', XI, 15.2, 20.8, 15.2, 18.2, 19.6, 21.1, 0);
  unidad('izq', XI, 24.4, 29.6, 26.6, 29.6, 23.9, 25.3, 2);
  unidad('izq', XI, 35.6, 40.6, 37.8, 40.6, 35.4, 36.8, 1);
  unidad('izq', 0.1, 43.2, 48.2, 43.2, 46.0, 46.9, 48.2, 0);
  // stair slots next to the piers
  for (let k = 0; k < 6; k++) {
    vent('izq', 13.15, 14.2, y0(k), y1(k), XI, 1, false);
    vent('izq', 33.15, 34.2, y0(k), y1(k), XI, 1, false);
    if (k < 5) {
      panel('izq', 13.15, 14.2, y1(k), y0(k + 1), XI);
      panel('izq', 33.15, 34.2, y1(k), y0(k + 1), XI);
    }
  }

  // ---- back ----
  for (let q = 0; q < 3; q++) {
    const k = q * 2;
    for (const a of [2.4, 13.4]) {
      vent('fondo', a, a + 2.6, y0(k), y1(k), 49.3, 4, q === 1);
      vent('fondo', a, a + 2.6, y0(k + 1), y1(k + 1), 49.3, 4, q === 0);
      panel('fondo', a, a + 2.6, y1(k), y0(k + 1), 49.3);
    }
    vent('fondo', 7.6, 10.8, y0(k), y1(k), 49.3, 4, false);
  }
}
