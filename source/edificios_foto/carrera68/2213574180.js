export const medidas = { ancho: 9.0, fondo: 18.2, alto: 14.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 9.0, D = 18.2, DU = 16.4;
  const LAD = 0x7d5a4d, LADOSC = 0x6b4a40, ROJO = 0xa54a35, GRIS = 0xa3a19b;
  const MARCO = 0x7f8a87, PUERTA = 0x88938f, BLANCO = 0xdfe2de, CORTINA = 0x979a94, OSCURO = 0x2e3436;
  const ZG = 0.45;      // recessed ground floor plane
  const Y1 = 2.95;      // underside of upper floors
  const YR = 11.0;      // roof slab

  // ---------- Massing ----------
  caja(0, W, 0, Y1, ZG + 0.3, D, 'concreto', GRIS);
  caja(0, W, 0, Y1, ZG, ZG + 0.3, 'ladrillo', LAD);
  caja(0, W, Y1, YR, 0.35, DU, 'concreto', GRIS);
  caja(0, W, Y1, YR, 0, 0.35, 'ladrillo', LAD);
  cuad([0, Y1, 0], [W, Y1, 0], [W, Y1, ZG + 0.02], [0, Y1, ZG + 0.02], 'liso', 0x8d8880);
  techo(0.15, W - 0.15, 0.3, DU - 0.15, YR + 0.02, 'concreto', 0x8f8b84);
  techo(0, W, DU, D, Y1 + 0.02, 'concreto', 0x8f8b84);

  // ---------- Red brick bands ----------
  for (const [a, b] of [[2.95, 3.27], [5.72, 5.98], [8.38, 8.66], [10.98, 11.16]]) {
    caja(0, W, a, b, -0.04, 0.1, 'ladrillo', ROJO);
  }

  // ---------- Upper windows: 3 floors x 2 bays ----------
  const pisos = [[3.55, 5.5], [6.25, 8.15], [8.93, 10.75]];
  const vanos = [[0.95, 4.25], [5.0, 8.35]];
  pisos.forEach(([y0, y1], f) => {
    vanos.forEach(([a0, a1], c) => {
      const reja = f === 0 && c === 1;
      const vid = reja ? OSCURO : CORTINA;
      const s = 0.34;
      ventana('frente', a0 + s, a1 - s, y0, y1, 0, {vidrio: vid, marco: MARCO, grosor: 0.07, saliente: 0.12, nx: 2, ny: 1});
      ventana('frente', a0, a0 + s, y0, y1, 0, {vidrio: reja ? OSCURO : 0x6f7774, marco: MARCO, grosor: 0.05, saliente: 0.1});
      ventana('frente', a1 - s, a1, y0, y1, 0, {vidrio: reja ? OSCURO : 0x6f7774, marco: MARCO, grosor: 0.05, saliente: 0.1});
      // projecting sill and head
      caja(a0 - 0.05, a1 + 0.05, y0 - 0.08, y0, -0.17, 0.02, 'metal', MARCO);
      caja(a0 - 0.05, a1 + 0.05, y1, y1 + 0.06, -0.17, 0.02, 'metal', MARCO);
      // slim side guards
      for (const x of [a0 + 0.17, a1 - 0.17]) {
        caja(x - 0.015, x + 0.015, y0, y1, -0.13, 0, 'metal', MARCO);
      }
      if (reja) {
        const n = 17;
        for (let i = 1; i < n; i++) {
          const x = a0 + s + (a1 - a0 - 2 * s) * i / n;
          caja(x - 0.013, x + 0.013, y0, y1, -0.15, 0, 'metal', 0xb9bfbb);
        }
        for (let j = 1; j < 5; j++) {
          const y = y0 + (y1 - y0) * j / 5;
          caja(a0 + s, a1 - s, y - 0.013, y + 0.013, -0.155, 0, 'metal', 0xb9bfbb);
        }
      }
      if (f === 0 && c === 0) {
        caja(a0 + s, a1 - s, y0 + 0.95, y0 + 0.99, -0.13, 0, 'metal', 0x5d6462);
      }
    });
  });

  // ---------- Ground floor ----------
  // glazed panel with a staggered white grille
  const vidrioReja = (a0, a1, y0, y1, cols, filas) => {
    ventana('frente', a0, a1, y0, y1, ZG, {vidrio: 0x3b4444, marco: PUERTA, grosor: 0.06, saliente: 0.08});
    const w = (a1 - a0 - 0.12) / cols, h = (y1 - y0 - 0.12) / filas;
    for (let i = 1; i < cols; i++) {
      const x = a0 + 0.06 + w * i;
      caja(x - 0.015, x + 0.015, y0 + 0.05, y1 - 0.05, ZG - 0.07, ZG, 'metal', BLANCO);
    }
    for (let i = 0; i < cols; i++) {
      for (let j = 1; j < filas; j++) {
        const y = y0 + 0.06 + h * (j + (i % 2 ? 0.35 : -0.15));
        const x = a0 + 0.06 + w * i;
        caja(x, x + w, y - 0.015, y + 0.015, ZG - 0.07, ZG, 'metal', BLANCO);
      }
    }
  };
  const hoja = (a0, a1, yv) => {
    caja(a0 + 0.01, a1 - 0.01, 0.04, yv, ZG - 0.06, ZG, 'metal', PUERTA);
    caja(a0 + 0.1, a1 - 0.1, 0.16, yv - 0.12, ZG - 0.085, ZG, 'metal', 0x7b8683);
    vidrioReja(a0 + 0.01, a1 - 0.01, yv, 2.72, 3, 5);
  };

  // left window over a brick base, with a white vent
  vidrioReja(0.35, 1.02, 0.85, 2.72, 3, 5);
  vidrioReja(1.02, 1.7, 0.85, 2.72, 3, 5);
  caja(0.3, 1.75, 0.77, 0.85, ZG - 0.1, ZG, 'concreto', 0x9a958c);
  caja(0.7, 1.45, 0.22, 0.6, ZG - 0.04, ZG, 'metal', BLANCO);
  for (let i = 0; i < 5; i++) {
    caja(0.76 + i * 0.13, 0.84 + i * 0.13, 0.27, 0.55, ZG - 0.05, ZG, 'metal', 0x6d7270);
  }

  // left shop door, three leaves
  for (let i = 0; i < 3; i++) hoja(1.95 + i * 0.86, 1.95 + (i + 1) * 0.86, 1.15);
  caja(1.88, 4.6, 2.72, 2.88, ZG - 0.09, ZG, 'metal', PUERTA);

  // white projecting grille in front of the left door
  {
    const a0 = 2.05, a1 = 3.65, y0 = 0.35, y1 = 1.95, z0 = ZG - 0.35;
    for (const x of [a0, a1 - 0.05]) {
      caja(x, x + 0.05, y0, y1, z0, z0 + 0.05, 'metal', BLANCO);
      for (const y of [y0, y1 - 0.05]) caja(x, x + 0.05, y, y + 0.05, z0, ZG, 'metal', BLANCO);
    }
    for (const y of [y0, y1 - 0.05]) caja(a0, a1, y, y + 0.05, z0, z0 + 0.05, 'metal', BLANCO);
    for (let i = 1; i < 9; i++) {
      const x = a0 + (a1 - a0) * i / 9;
      caja(x - 0.015, x + 0.015, y0, y1, z0, z0 + 0.03, 'metal', BLANCO);
    }
    for (let j = 1; j < 7; j++) {
      const y = y0 + (y1 - y0) * j / 7;
      caja(a0, a1, y - 0.015, y + 0.015, z0, z0 + 0.03, 'metal', BLANCO);
    }
    caja(2.5, 3.2, 1.0, 1.3, z0 - 0.01, z0 + 0.03, 'liso', 0xe6e6e0);
  }

  // narrow dark entrance and small sign
  caja(4.72, 5.1, 0.04, 2.1, ZG - 0.03, ZG, 'metal', 0x3a302c);
  for (let j = 0; j < 4; j++) {
    caja(4.77, 5.05, 0.25 + j * 0.45, 0.6 + j * 0.45, ZG - 0.05, ZG, 'metal', 0x55504b);
  }
  caja(4.74, 5.08, 2.2, 2.68, ZG - 0.06, ZG, 'liso', 0xb98a5c);

  // right folding gate, four leaves
  for (let i = 0; i < 4; i++) hoja(5.2 + i * 0.78, 5.2 + (i + 1) * 0.78, 0.95);
  caja(5.14, 8.38, 2.72, 2.88, ZG - 0.09, ZG, 'metal', PUERTA);
  caja(7.0, 7.5, 1.6, 1.95, ZG - 0.1, ZG, 'liso', 0xcfc69a);

  // plinth on the end piers
  caja(0, 0.3, 0, 0.3, ZG - 0.03, ZG, 'concreto', 0x85807a);
  caja(8.42, W, 0, 0.3, ZG - 0.03, ZG, 'concreto', 0x85807a);

  // small lamp / camera under the first band
  caja(4.55, 4.75, 3.32, 3.42, -0.2, 0, 'metal', 0xd0d0cc);

  // ---------- Roof terrace: parapet, piers, railings ----------
  caja(0, W, YR, 11.5, 0, 0.25, 'ladrillo', LADOSC);
  for (const [a, b] of [[0, 0.72], [3.95, 4.75], [8.25, W]]) {
    caja(a, b, 11.5, 12.15, 0, 0.45, 'ladrillo', LAD);
    caja(a, b, 12.15, 12.22, -0.03, 0.48, 'concreto', 0x8a7a70);
  }
  baranda('frente', 0.72, 3.95, 11.5, 0.12, {alto: 0.62, color: 0xa9aeaa, cada: 0.16});
  baranda('frente', 4.75, 8.25, 11.5, 0.12, {alto: 0.62, color: 0xa9aeaa, cada: 0.16});
  caja(0, 0.15, YR, 12.1, 0.45, DU, 'concreto', GRIS);
  caja(W - 0.15, W, YR, 11.9, 0.45, DU, 'ladrillo', LAD);
  caja(0.15, W - 0.15, YR, 11.9, DU - 0.15, DU, 'concreto', GRIS);

  // ---------- Set-back rooftop room ----------
  caja(2.7, 8.0, YR, 13.75, 4.0, 11.5, 'liso', 0xc3c4ba);
  caja(2.4, 8.3, 13.75, 13.95, 3.6, 11.9, 'concreto', 0xa9b09c);
  cuad([2.4, 13.75, 3.6], [8.3, 13.75, 3.6], [8.3, 13.75, 11.9], [2.4, 13.75, 11.9], 'liso', 0xb0b3a6);
  techo(2.4, 8.3, 3.6, 11.9, 13.96, 'concreto', 0x949a8c);
  ventana('frente', 3.1, 5.2, 12.0, 13.4, 4.0, {vidrio: 0x59666a, marco: 0xd5d8d2, nx: 3});
  ventana('frente', 6.6, 7.7, 12.0, 13.4, 4.0, {vidrio: 0x59666a, marco: 0xd5d8d2, nx: 2});
  caja(5.55, 6.35, YR, 13.2, 3.95, 4.0, 'metal', PUERTA);
  ventana('der', 5.5, 7.5, 12.0, 13.3, 8.0, {vidrio: 0x59666a, marco: 0xd5d8d2, nx: 2});
  ventana('izq', 5.5, 7.5, 12.0, 13.3, 2.7, {vidrio: 0x59666a, marco: 0xd5d8d2, nx: 2});
  caja(6.2, 6.28, 13.95, 14.2, 5.0, 5.08, 'metal', 0x6a6d6b);

  // ---------- Back facade (inferred) ----------
  pisos.forEach(([y0, y1]) => {
    ventana('fondo', 1.1, 3.6, y0 + 0.35, y1, DU, {vidrio: 0x566266, marco: MARCO, nx: 3});
    ventana('fondo', 5.4, 7.9, y0 + 0.35, y1, DU, {vidrio: 0x566266, marco: MARCO, nx: 3});
    ventana('fondo', 4.2, 4.8, y1 - 0.7, y1, DU, {vidrio: 0x566266, marco: MARCO});
  });
  caja(1.2, 2.1, 0.04, 2.15, D - 0.04, D, 'metal', PUERTA);
  ventana('fondo', 4.8, 7.4, 1.0, 2.3, D - 0.08, {vidrio: 0x566266, marco: MARCO, nx: 3, saliente: 0.06});
}
