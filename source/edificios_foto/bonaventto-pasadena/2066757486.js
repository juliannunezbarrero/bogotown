export const medidas = { ancho: 8.9, fondo: 24.4, alto: 6.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe6e6e6, BLANCO2 = 0xd6d7d8, LADR = 0x7d4a3a, MADERA = 0x6f3d28, MADOSC = 0x50291b;
  const VID = 0x59626a, VIDG = 0x85857b, MARCO = 0x4a342b, NEGRO = 0x26262a, TECHO = 0x8c8a86;
  const ZB = 24.28;

  // ---------- MASSING ----------
  // left set-back wing (double-height glazed front)
  caja(0, 4.0, 0, 5.2, 4.4, ZB, 'liso', BLANCO2);
  // right wing: recessed ground floor, cantilevered upper floor, lower rear part
  caja(3.95, 8.9, 0, 2.6, 1.4, ZB, 'ladrillo', LADR);
  caja(3.9, 8.9, 2.6, 5.85, 0.16, 13, 'liso', BLANCO);
  caja(3.95, 8.9, 2.6, 5.3, 13, ZB, 'liso', BLANCO2);

  // ---------- UPPER FLOOR, FRONT ----------
  caja(3.9, 8.9, 2.6, 2.86, 0, 0.16, 'liso', BLANCO);       // lower band
  caja(3.9, 8.9, 3.98, 4.27, 0, 0.16, 'liso', BLANCO);      // sill band
  caja(3.9, 8.9, 5.48, 6.05, 0, 0.16, 'liso', BLANCO);      // top band
  caja(3.9, 4.0, 4.27, 5.48, 0, 0.16, 'liso', BLANCO);
  caja(8.62, 8.9, 4.27, 5.48, 0, 0.16, 'liso', BLANCO);
  caja(3.9, 4.2, 2.86, 3.98, 0, 0.16, 'liso', BLANCO);
  caja(8.78, 8.9, 2.86, 3.98, 0, 0.16, 'liso', BLANCO);

  // ribbon window: wide, narrow, very wide, narrow
  const cortes = [4.0, 5.13, 5.48, 8.24, 8.62];
  for (let i = 0; i < 4; i++) {
    ventana('frente', cortes[i], cortes[i + 1], 4.27, 5.48, 0.14,
      {vidrio: VID, marco: MARCO, grosor: 0.06, saliente: 0.05});
  }

  // stone cladding panel, irregular ashlar pattern
  caja(4.2, 8.78, 2.86, 3.98, 0.07, 0.16, 'concreto', 0x8b867a);
  const tonos = [0xbdb6a2, 0xaaa593, 0xc8c1ad, 0xb3aa93, 0x9f9c8f, 0xc0b498];
  const modulo = 4.58 / 8;
  const g = 0.012;
  const piedra = (a0, a1, y0, y1, k) =>
    pano('frente', a0 + g, a1 - g, y0 + g, y1 - g, 0.06, 'concreto', tonos[k % 6]);
  for (let i = 0; i < 8; i++) {
    const a = 4.2 + i * modulo, b = a + modulo, m = a + modulo * (i % 2 ? 0.42 : 0.6);
    const y0 = 2.86, y3 = 3.98;
    if (i % 4 === 0) {
      piedra(a, b, y0, 3.2, i);
      piedra(a, m, 3.2, y3, i + 2);
      piedra(m, b, 3.2, 3.62, i + 4);
      piedra(m, b, 3.62, y3, i + 1);
    } else if (i % 4 === 1) {
      piedra(a, m, y0, 3.45, i + 3);
      piedra(m, b, y0, 3.45, i + 1);
      piedra(a, b, 3.45, 3.72, i + 4);
      piedra(a, b, 3.72, y3, i);
    } else if (i % 4 === 2) {
      piedra(a, m, y0, 3.12, i);
      piedra(m, b, y0, 3.55, i + 3);
      piedra(a, m, 3.12, 3.55, i + 5);
      piedra(a, b, 3.55, y3, i + 2);
    } else {
      piedra(a, b, y0, 3.3, i + 2);
      piedra(a, m, 3.3, 3.65, i);
      piedra(a, m, 3.65, y3, i + 4);
      piedra(m, b, 3.3, y3, i + 5);
    }
  }

  // ---------- RECESSED GROUND FLOOR ----------
  // entrance door
  caja(4.62, 5.42, 0, 2.3, 1.33, 1.4, 'metal', 0x2b2220);
  ventana('frente', 4.7, 4.95, 0.15, 2.2, 1.33, {vidrio: 0x34393d, marco: 0x2b2220, grosor: 0.04, saliente: 0.03});
  caja(5.02, 5.36, 0.1, 2.2, 1.3, 1.33, 'liso', 0x3b2720);
  caja(5.06, 5.09, 0.95, 1.25, 1.26, 1.3, 'metal', 0xa0a0a0);
  // slatted wooden garage door
  caja(5.72, 8.8, 0.04, 2.5, 1.32, 1.4, 'liso', MADOSC);
  const n = 22, w = 3.0 / n;
  for (let i = 0; i < n; i++) {
    const a = 5.76 + i * w;
    pano('frente', a + 0.008, a + w - 0.008, 0.08, 2.46, 1.31, 'liso', i % 3 === 1 ? 0x7a452e : MADERA);
    // staggered dark slots
    if (i % 2 === 1) {
      const d = ((i * 5) % 4) * 0.13;
      pano('frente', a + 0.035, a + w - 0.03, 0.35 + d, 1.05 + d, 1.3, 'liso', 0x1d1210);
      pano('frente', a + 0.035, a + w - 0.03, 1.4 + d * 0.7, 1.95 + d * 0.7, 1.3, 'liso', 0x1d1210);
    }
  }
  caja(7.24, 7.29, 0.04, 2.5, 1.27, 1.32, 'liso', MADOSC);
  caja(5.66, 8.86, 2.5, 2.6, 1.28, 1.4, 'liso', MADOSC);

  // ---------- LEFT WING: GLASS WALL ----------
  caja(0, 0.12, 0, 4.95, 4.24, 4.4, 'metal', NEGRO);
  caja(0.12, 3.9, 0, 0.2, 4.24, 4.4, 'ladrillo', LADR);
  const ys = [0.2, 1.75, 3.35, 4.95];
  for (let j = 0; j < 3; j++) {
    rejilla(0.12, 3.9, ys[j], ys[j + 1], 5, 1, (a0, a1, y0, y1) => {
      ventana('frente', a0, a1, y0, y1, 4.36,
        {vidrio: VIDG, marco: 0x40382f, grosor: 0.045, saliente: 0.06});
    }, {margenX: 0, margenY: 0});
  }
  // white fascia, gutter and downpipe
  caja(0, 3.9, 4.95, 5.4, 4.22, 4.4, 'liso', BLANCO);
  caja(0, 3.9, 4.93, 5.02, 4.2, 4.24, 'metal', 0x3a3d40);

  // ---------- ROOFS ----------
  inclinado(0, 3.9, 5.38, 4.4, 5.22, ZB, 'metal', TECHO);
  caja(0, 0.12, 5.2, 5.45, 4.4, ZB, 'liso', BLANCO2);
  caja(0.12, 3.95, 5.2, 5.45, ZB - 0.12, ZB, 'liso', BLANCO2);
  // front block parapet
  caja(3.9, 4.04, 5.85, 6.05, 0.16, 13, 'liso', BLANCO);
  caja(8.76, 8.9, 5.85, 6.05, 0.16, 13, 'liso', BLANCO);
  caja(4.04, 8.76, 5.85, 6.05, 12.86, 13, 'liso', BLANCO);
  techo(4.04, 8.76, 0.16, 12.86, 5.87, 'concreto', TECHO);
  // rear block parapet
  caja(3.95, 4.09, 5.3, 5.5, 13, ZB, 'liso', BLANCO2);
  caja(8.76, 8.9, 5.3, 5.5, 13, ZB, 'liso', BLANCO2);
  caja(4.09, 8.76, 5.3, 5.5, ZB - 0.14, ZB, 'liso', BLANCO2);
  techo(4.09, 8.76, 13, ZB - 0.14, 5.32, 'concreto', TECHO);
  // skylight
  caja(5.6, 7.2, 5.85, 6.15, 7.5, 9.3, 'metal', 0x6d7072);
  techo(5.68, 7.12, 7.58, 9.22, 6.17, 'vidrio', 0x8fa0a8);
  // TV antenna on the left wing
  caja(1.5, 1.54, 5.2, 6.45, 6, 6.04, 'metal', 0x77797b);
  caja(1.1, 1.95, 6.3, 6.33, 6, 6.03, 'metal', 0x77797b);
  for (let i = 0; i < 4; i++) {
    const a = 1.13 + i * 0.25;
    caja(a, a + 0.02, 6.2, 6.43, 6, 6.03, 'metal', 0x77797b);
  }

  // ---------- BACK FACADE (inferred) ----------
  const op = {vidrio: VID, marco: MARCO, nx: 3, ny: 1};
  ventana('fondo', 0.8, 3.2, 3.5, 4.7, ZB, op);
  ventana('fondo', 4.8, 8.0, 3.5, 4.7, ZB, op);
  ventana('fondo', 0.8, 3.2, 0.9, 2.2, ZB, op);
  ventana('fondo', 4.8, 8.0, 0.1, 2.3, ZB, {vidrio: VID, marco: MARCO, nx: 4, ny: 1});
}
