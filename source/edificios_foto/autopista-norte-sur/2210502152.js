export const medidas = { ancho: 36.8, fondo: 20.3, alto: 9.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e5e3, ROJO = 0xd8281f, NEGRO = 0x2b2d32, GRIS = 0xa4abae, OSCURO = 0x4b5154;
  const X0 = 0.15, X1 = 36.65, Z0 = 0.15, Z1 = 20.15, DIV = 18.4;
  const Y1 = 3.2, Y2 = 4.8, Y3 = 6.4;
  const E0 = 26.05, E1 = 29.1;

  // ---- main volumes, with a recessed entrance in the black half ----
  caja(X0, X1, Y1, 7.9, Z0, Z1, 'liso', BLANCO);
  caja(X0, E0, 0, Y1, Z0, Z1, 'liso', BLANCO);
  caja(E1, X1, 0, Y1, Z0, Z1, 'liso', BLANCO);
  caja(E0, E1, 0, Y1, 1.35, Z1, 'liso', BLANCO);

  // ---- fascias and parapets ----
  caja(0.03, DIV, Y3, 8.7, -0.1, 0.25, 'liso', ROJO);
  caja(DIV, 36.77, Y3, 8.85, -0.1, 0.25, 'liso', NEGRO);
  caja(0.03, 0.3, Y3, 8.7, 0.25, 20.25, 'metal', 0xdcdedd);
  caja(36.5, 36.77, Y3, 8.85, 0.25, 20.25, 'liso', NEGRO);
  caja(0.3, 36.5, Y3, 8.7, 19.98, 20.25, 'metal', 0xcfd2d1);
  // horizontal joints of the white side panels
  for (let k = 1; k < 6; k++) {
    const y = Y3 + k * 0.383;
    pano('izq', 0.25, 20.25, y - 0.018, y + 0.018, 0.018, 'liso', 0x9da2a3);
  }
  // metal copings
  caja(0.03, DIV, 8.7, 8.74, -0.1, 0.25, 'metal', 0xb63a33);
  caja(0.03, 0.3, 8.7, 8.74, 0.25, 20.25, 'metal', 0xbfc3c3);

  // ---- low-pitched metal roof behind the parapet ----
  inclinado(0.3, 36.5, 7.95, 0.25, 8.45, 10.1, 'metal', 0xb4b9ba);
  inclinado(0.3, 36.5, 8.45, 10.1, 7.95, 19.98, 'metal', 0xb4b9ba);
  caja(0.3, 36.5, 7.9, 8.5, 10.0, 10.2, 'metal', 0xa2a8a9);
  for (let k = 1; k < 9; k++) {
    const x = k * 4.09;
    inclinado(x - 0.5, x + 0.5, 8.09, 2.4, 8.43, 9.2, 'liso', 0xd9e0df);
  }

  // ---- front curtain wall: 6 bays, panes 3-4-3 | 3-4-3 ----
  const limites = [0.15, 6.2, 12.3, DIV, 24.5, 30.6, 36.65];
  const paneles = [3, 4, 3, 3, 4, 3];
  const filas = [[0.12, Y1], [Y1, Y2], [Y2, Y3]];
  const tonos = [0x34424a, 0x27333a, 0x2d3a41];
  for (let b = 0; b < 6; b++) {
    const n = paneles[b], w = (limites[b + 1] - limites[b]) / n;
    for (let i = 0; i < n; i++) {
      const a0 = limites[b] + i * w, a1 = a0 + w;
      for (let f = 0; f < 3; f++) {
        if (f === 0 && b === 4 && (i === 1 || i === 2)) continue;
        ventana('frente', a0, a1, filas[f][0], filas[f][1], Z0,
          { vidrio: tonos[(f + (i + b) % 2) % 3], marco: GRIS, grosor: 0.05, saliente: 0.06 });
      }
    }
  }
  // base strip, interrupted at the entrance
  caja(X0, E0, 0, 0.12, 0.04, 0.16, 'concreto', 0x8f9190);
  caja(E1, X1, 0, 0.12, 0.04, 0.16, 'concreto', 0x8f9190);
  // structural columns
  for (let b = 0; b <= 6; b++) {
    const c = b === 0 ? 0.24 : b === 6 ? 36.56 : limites[b];
    const h = b === 3 ? 0.17 : 0.11;
    caja(c - h, c + h, 0, Y3, 0, 0.2, 'metal', b === 3 ? 0xb4babc : GRIS);
  }
  // floor beam and head beam
  caja(X0, X1, Y1 - 0.1, Y1 + 0.1, 0.03, 0.2, 'metal', 0x969da0);
  caja(X0, X1, Y3 - 0.09, Y3, 0.03, 0.2, 'metal', OSCURO);

  // recessed sliding entrance
  ventana('frente', E0, (E0 + E1) / 2, 0.02, 2.45, 1.35, { vidrio: 0x1c2529, marco: 0x7d8588, grosor: 0.06 });
  ventana('frente', (E0 + E1) / 2, E1, 0.02, 2.45, 1.35, { vidrio: 0x1c2529, marco: 0x7d8588, grosor: 0.06 });
  ventana('frente', E0, E1, 2.45, Y1, 1.35, { vidrio: 0x273238, marco: 0x7d8588, grosor: 0.06, nx: 2 });
  caja(E0 - 0.05, E0 + 0.05, 0, Y1, 0.06, 0.3, 'metal', GRIS);
  caja(E1 - 0.05, E1 + 0.05, 0, Y1, 0.06, 0.3, 'metal', GRIS);

  // ---- left side: glazed for its whole length ----
  const wz = (Z1 - Z0) / 12;
  for (let i = 0; i < 12; i++) {
    const a0 = Z0 + i * wz, a1 = a0 + wz;
    for (let f = 0; f < 3; f++) {
      const puerta = f === 0 && (i === 6 || i === 7);
      if (puerta) {
        ventana('izq', a0, a1, 0.03, 2.4, X0, { vidrio: 0x2b373d, marco: 0xc3c8ca, grosor: 0.1 });
        ventana('izq', a0, a1, 2.4, Y1, X0, { vidrio: 0x4d5d64, marco: GRIS, grosor: 0.05 });
      } else {
        ventana('izq', a0, a1, filas[f][0], filas[f][1], X0,
          { vidrio: f === 2 ? 0x71838a : f === 1 ? 0x5d6e75 : 0x47565d, marco: 0xb3b9bb, grosor: 0.05, saliente: 0.06 });
      }
    }
  }
  for (let b = 0; b <= 4; b++) {
    const c = Math.min(Math.max(Z0 + b * 5, 0.26), 20.04);
    caja(0.03, 0.2, 0, Y3, c - 0.1, c + 0.1, 'metal', GRIS);
  }
  caja(0.05, 0.2, Y1 - 0.1, Y1 + 0.1, Z0, Z1, 'metal', 0x969da0);
  caja(0.05, 0.2, 0, 0.12, Z0, Z0 + 6 * wz, 'concreto', 0x8f9190);
  caja(0.05, 0.2, 0, 0.12, Z0 + 8 * wz, Z1, 'concreto', 0x8f9190);

  // ---- right side: white wall with steel lattice columns ----
  caja(36.6, 36.72, 0, 0.35, 0.3, Z1, 'concreto', 0x9b9d9b);
  const celosias = [0.9, 5.7, 10.5, 15.3, 19.3];
  for (const z of celosias) {
    caja(36.63, 36.77, 0, Y3, z - 0.3, z - 0.23, 'metal', 0x555b5e);
    caja(36.63, 36.77, 0, Y3, z + 0.23, z + 0.3, 'metal', 0x555b5e);
    for (let k = 0; k < 10; k++) {
      const y = k * 0.64, s = k % 2 ? 1 : -1;
      cuad([36.72, y, z + s * 0.25], [36.72, y + 0.07, z + s * 0.25],
        [36.72, y + 0.64, z - s * 0.25], [36.72, y + 0.57, z - s * 0.25], 'metal', 0x555b5e);
    }
  }
  for (let k = 1; k < 16; k++) {
    const z = 0.3 + k * 1.24;
    pano('der', z - 0.012, z + 0.012, 0.35, Y3, 36.662, 'liso', 0xc3c6c5);
  }
  caja(36.6, 36.73, 0, 2.3, 17.0, 18.0, 'metal', 0x7d8588);

  // ---- back: plain cladding, high windows, service doors ----
  caja(X0, X1, 0, 0.35, 20.1, 20.22, 'concreto', 0x9b9d9b);
  for (let b = 0; b <= 6; b++) {
    const c = b === 0 ? 0.3 : b === 6 ? 36.5 : limites[b];
    caja(c - 0.12, c + 0.12, 0, Y3, 20.1, 20.25, 'metal', GRIS);
  }
  for (let b = 0; b < 6; b++) {
    ventana('fondo', limites[b] + 0.8, limites[b + 1] - 0.8, 4.7, 5.8, Z1,
      { vidrio: 0x46545b, marco: GRIS, nx: 4 });
  }
  caja(13.6, 17.2, 0, 3.4, 20.1, 20.24, 'metal', 0x8b9295);
  for (let k = 1; k < 9; k++) pano('fondo', 13.6, 17.2, k * 0.37, k * 0.37 + 0.03, 20.25, 'liso', 0x666d70);
  caja(26.5, 27.5, 0, 2.3, 20.1, 20.24, 'metal', 0x7d8588);

  // ---- main facade signs ----
  const PF = -0.125, PS = -0.425;
  const figura = (x, y, w, h, z, pts, color) =>
    cuad(...pts.map(p => [x + p[0] * w, y + p[1] * h, z]), 'liso', color);

  // Dercocenter: hexagonal logo and lettering
  for (let k = 0; k < 6; k++) {
    const t0 = k * Math.PI / 3 + 0.06, t1 = (k + 1) * Math.PI / 3 - 0.06;
    const q = (t, r) => [1.3 + r * Math.cos(t), 7.6 + r * 0.9 * Math.sin(t), PF];
    cuad(q(t0, 0.68), q(t1, 0.68), q(t1, 0.4), q(t0, 0.4), 'liso', k % 2 ? 0xf0f0ef : 0xc9cccd);
  }
  aviso('frente', 2.2, 6.25, 6.62, 7.2, PF, 'DERCOcenter', { fondo: ROJO, tinta: 0xf4f4f2 });

  // raised white sign boxes, standing above the parapet
  caja(6.4, 10.95, 6.95, 9.05, -0.4, -0.1, 'liso', 0xe9ebeb);
  caja(11.5, 16.1, 6.95, 9.05, -0.4, -0.1, 'liso', 0xe9ebeb);
  const S = [
    [[0.5, 1], [0, 0.64], [0.22, 0.48], [0.78, 0.8]],
    [[0, 0.64], [0.28, 0.64], [1, 0.36], [0.72, 0.36]],
    [[0.5, 0], [1, 0.36], [0.78, 0.52], [0.22, 0.2]]
  ];
  for (const s of S) figura(6.62, 7.6, 0.8, 0.85, PS, s, 0xd3202b);
  aviso('frente', 7.5, 10.75, 7.62, 8.42, PS, 'SUZUKI', { fondo: 0xe9ebeb, tinta: 0x24336f });
  for (const t of [1, 0.6]) {
    figura(11.68, 7.55, 0.98, 0.95, PS, [[0.5, t], [0, t - 0.4], [0, t - 0.6], [0.5, t - 0.24]], 0x9b9fa2);
    figura(11.68, 7.55, 0.98, 0.95, PS, [[0.5, t], [1, t - 0.4], [1, t - 0.6], [0.5, t - 0.24]], 0x85898c);
  }
  aviso('frente', 12.75, 15.95, 7.7, 8.35, PS, 'CITROËN', { fondo: 0xe9ebeb, tinta: 0x9c2036 });
  aviso('frente', 15.95, 18.15, 6.52, 6.92, PF, 'AUTONIZA', { fondo: ROJO, tinta: 0xf6f6f4 });

  // black half
  aviso('frente', 19.2, 24.5, 7.62, 8.62, PF, 'Seminuevos', { fondo: NEGRO, tinta: 0xe6e4dc });
  aviso('frente', 21.4, 25.4, 6.55, 7.58, PF, 'Premium', { fondo: NEGRO, tinta: 0xe6e4dc });
  aviso('frente', 28.9, 32.5, 7.35, 7.9, PF, 'JETOUR', { fondo: NEGRO, tinta: 0xdfe1e2 });
  aviso('frente', 33.6, 36.4, 7.3, 8.05, PF, 'JAC', { fondo: NEGRO, tinta: 0xdfe1e2 });

  // right side fascia
  aviso('der', 1.0, 3.2, 7.65, 8.3, 36.79, 'JAC', { fondo: NEGRO, tinta: 0xe0392f });
  aviso('der', 1.0, 3.2, 7.1, 7.62, 36.79, 'MOTORS', { fondo: NEGRO, tinta: 0xf0f0ee });
  aviso('der', 3.7, 7.0, 7.2, 8.2, 36.79, 'JAC', { fondo: NEGRO, tinta: 0xdfe1e2 });
  aviso('der', 7.5, 11.5, 7.25, 8.05, 36.79, 'AUTONIZA', { fondo: NEGRO, tinta: 0xf0f0ee });

  // ---- posters on the glass ----
  const PV = 0.07;
  aviso('frente', 2.3, 6.05, 5.55, 6.28, PV, 'SWIFT', { fondo: 0x17181c, tinta: 0xf0f0f0 });
  pano('frente', 2.3, 6.05, 4.87, 5.55, PV, 'liso', 0x17181c);
  // red car on the poster
  figura(2.6, 4.98, 1.7, 0.55, 0.05, [[0, 0.1], [1, 0.1], [1, 0.5], [0, 0.55]], 0xc8252a);
  figura(2.6, 4.98, 1.7, 0.55, 0.05, [[0.15, 0.5], [0.85, 0.5], [0.65, 1], [0.3, 1]], 0xa51d24);
  aviso('frente', 4.5, 5.95, 5.02, 5.4, 0.05, 'SUZUKI', { fondo: 0xb8232a, tinta: 0xffffff });
  // corner poster at ground level
  pano('frente', 0.45, 2.05, 0.4, 2.95, PV, 'liso', 0xc9ced4);
  figura(0.6, 0.6, 1.4, 1.7, 0.05, [[0.35, 0], [1, 0.5], [0.65, 1], [0, 0.5]], 0xd8483f);
  aviso('frente', 0.55, 1.95, 2.4, 2.85, 0.05, 'AUTONIZA', { fondo: 0xc9ced4, tinta: 0xb8322f });
  // hanging red banner with a pointed end
  aviso('frente', 12.5, 13.4, 2.1, 3.05, -0.02, 'AUTONIZA', { fondo: 0xdc4a40, tinta: 0xffffff });
  caja(12.5, 13.4, 1.45, 3.08, 0, 0.16, 'liso', 0xdc4a40);
  cuad([12.5, 1.45, 0.02], [13.4, 1.45, 0.02], [13.0, 1.2, 0.02], [12.9, 1.2, 0.02], 'liso', 0xdc4a40);

  // ---- floodlights on the black parapet ----
  for (const x of [19.2, 29.6, 34.1]) {
    caja(x - 0.04, x + 0.04, 8.85, 9.05, 0.02, 0.1, 'metal', 0x3a3d40);
    caja(x - 0.2, x + 0.2, 9.0, 9.2, -0.1, 0.12, 'metal', 0x4a4e52);
  }
}
