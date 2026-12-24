export const medidas = { ancho: 12.2, fondo: 15.6, alto: 6.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdcdcda, BLANCO2 = 0xcfd0cf, GRIS = 0xa3a5a4, PORTON = 0x34343c, JUNTA = 0x202026;
  const VID = 0x7d8886, MARCO = 0xd2d3d0, NEGRO = 0x1d1d20, REJA = 0xe4e4e0;
  const F = 4.5;   // set-back plane of the two-storey house
  const X1 = 12.08;

  // ---------- main volumes ----------
  caja(0.02, X1, 0, 5.8, F, 12.75, 'liso', BLANCO);
  caja(4.66, X1, 0, 5.8, 12.7, 15.4, 'liso', BLANCO);
  // roof slab with front overhang
  caja(0.02, X1, 5.72, 5.95, F - 0.35, 12.75, 'liso', BLANCO2);
  caja(4.66, X1, 5.72, 5.95, 12.7, 15.4, 'liso', BLANCO2);
  caja(0.02, X1, 5.93, 6.0, F - 0.4, F - 0.1, 'concreto', GRIS);
  techo(0.1, X1 - 0.08, F - 0.05, 12.65, 5.97, 'concreto', 0x8d8d89);
  techo(4.75, X1 - 0.08, 12.65, 15.3, 5.97, 'concreto', 0x8d8d89);
  // party wall copings
  caja(0.02, 0.17, 5.9, 6.08, F - 0.1, 12.75, 'liso', BLANCO2);
  caja(X1 - 0.15, X1, 5.9, 6.08, F - 0.1, 15.4, 'liso', BLANCO2);

  // ---------- upper floor window band ----------
  const wy0 = 3.95, wy1 = 5.5;
  const bars = (a0, a1, y0, y1, p, n, m, col) => {
    for (let i = 0; i <= n; i++) {
      const x = a0 + (a1 - a0) * i / n;
      caja(x - 0.011, x + 0.011, y0, y1, p - 0.1, p, 'metal', col);
    }
    for (let j = 0; j <= m; j++) {
      const y = y0 + (y1 - y0) * j / m;
      caja(a0, a1, y - 0.011, y + 0.011, p - 0.1, p, 'metal', col);
    }
  };
  const grupos = [
    { a: 1.3, b: 4.9, cortes: [0, 0.34, 0.7, 1], reja: 1 },
    { a: 5.2, b: 8.4, cortes: [0, 0.42, 0.8, 1], reja: 0 },
    { a: 8.7, b: 11.8, cortes: [0, 0.3, 0.7, 1], reja: 1 }
  ];
  for (const g of grupos) {
    const w = g.b - g.a;
    for (let i = 0; i < 3; i++) {
      const a0 = g.a + w * g.cortes[i], a1 = g.a + w * g.cortes[i + 1];
      const r = i === g.reja;
      ventana('frente', a0, a1, wy0, wy1, F, { vidrio: r ? 0x3d4648 : VID, marco: MARCO, grosor: 0.05, nx: r ? 2 : 1, ny: 1 });
      if (r) bars(a0 + 0.06, a1 - 0.06, wy0 + 0.06, wy1 - 0.06, F, 8, 6, 0xd8d8d4);
    }
    caja(g.a - 0.08, g.b + 0.08, wy0 - 0.09, wy0, F - 0.15, F, 'concreto', 0x8f8c86);
  }
  // white piers standing between the windows
  caja(0.02, 1.2, wy0 - 0.09, 5.75, F - 0.12, F, 'liso', BLANCO);
  caja(4.98, 5.12, wy0 - 0.09, 5.75, F - 0.16, F, 'liso', BLANCO);
  caja(8.48, 8.62, wy0 - 0.09, 5.75, F - 0.16, F, 'liso', BLANCO);
  caja(11.88, X1, wy0 - 0.09, 5.75, F - 0.16, F, 'liso', BLANCO);

  // ---------- garage, projecting to the street line ----------
  const GX = 6.6, GZ = 0.4;
  caja(0.02, GX, 0, 2.95, GZ, F, 'liso', BLANCO2);
  caja(0.02, 0.3, 0, 2.95, 0, GZ, 'liso', BLANCO);
  caja(5.9, GX, 0, 2.95, 0, GZ, 'concreto', 0xd3d4d4);
  caja(0.3, 5.9, 2.72, 2.95, 0, GZ, 'liso', BLANCO);
  caja(0.02, GX + 0.08, 2.95, 3.17, -0.12, F, 'liso', BLANCO);
  techo(0.1, GX, 0, F - 0.05, 3.19, 'concreto', 0xa09f9a);
  // dark sheet-metal gate, four plank leaves
  caja(0.3, 5.9, 0.03, 2.62, GZ - 0.08, GZ, 'metal', PORTON);
  pano('frente', 0.3, 5.9, 2.62, 2.72, GZ - 0.01, 'liso', JUNTA);
  pano('frente', 0.9, 2.2, 2.63, 2.71, GZ - 0.02, 'liso', 0xc9c9bd);
  pano('frente', 4.7, 5.7, 2.63, 2.71, GZ - 0.02, 'liso', 0xc9c9bd);
  const hoja = 5.6 / 4;
  for (let i = 0; i < 4; i++) {
    const a = 0.3 + i * hoja;
    for (let k = 1; k < 7; k++) {
      const x = a + hoja * k / 7;
      pano('frente', x - 0.008, x + 0.008, 0.06, 2.6, GZ - 0.09, 'liso', 0x25252b);
    }
    if (i > 0) {
      pano('frente', a - 0.02, a + 0.02, 0.03, 2.62, GZ - 0.092, 'liso', 0x141418);
      caja(a + 0.03, a + 0.08, 0.05, 0.4, GZ - 0.12, GZ - 0.07, 'metal', 0x55555b);
    }
  }
  caja(0.3, 5.9, 2.54, 2.62, GZ - 0.11, GZ - 0.07, 'metal', JUNTA);

  // ---------- electric fence on the garage ----------
  const postes = [0.25, 2.6, 6.2];
  for (const x of postes) {
    caja(x - 0.025, x + 0.025, 3.15, 4.25, 0.1, 0.15, 'metal', NEGRO);
    for (let k = 0; k < 5; k++) {
      const y = 3.4 + k * 0.19;
      caja(x - 0.05, x + 0.05, y - 0.025, y + 0.025, 0.07, 0.16, 'liso', NEGRO);
    }
  }
  for (let k = 0; k < 5; k++) {
    const y = 3.4 + k * 0.19;
    caja(0.25, 6.2, y - 0.004, y + 0.004, 0.115, 0.125, 'metal', 0x8a8c8e);
  }
  // diagonal braces at the right-hand post
  cuad([5.4, 3.16, 0.125], [5.48, 3.16, 0.125], [6.22, 4.2, 0.125], [6.16, 4.24, 0.125], 'metal', NEGRO);
  cuad([5.75, 3.16, 0.14], [5.8, 3.16, 0.14], [6.22, 3.8, 0.14], [6.18, 3.84, 0.14], 'metal', 0xc9c9c9);
  caja(5.55, 5.95, 3.93, 4.15, 0.1, 0.13, 'liso', 0xd8b93c);
  aviso('frente', 5.55, 5.95, 3.93, 4.15, 0.09, 'PELIGRO', { fondo: 0xd8b93c, tinta: 0x222222 });

  // ---------- white barred gate closing the driveway ----------
  const R0 = GX, R1 = 12.0, zr = 0.12;
  caja(R0, R0 + 0.12, 0, 2.95, zr - 0.05, zr + 0.07, 'metal', REJA);
  caja(R1 - 0.1, R1, 0, 2.95, zr - 0.05, zr + 0.07, 'metal', REJA);
  caja(9.26, 9.36, 0, 2.6, zr - 0.04, zr + 0.05, 'metal', REJA);
  caja(R0, R1, 0, 0.1, zr - 0.04, zr + 0.08, 'concreto', 0xb9b6ae);
  for (const y of [0.14, 0.42, 1.3, 2.35]) {
    caja(R0, R1, y, y + 0.06, zr - 0.03, zr + 0.03, 'metal', REJA);
  }
  caja(R0, R1, 2.5, 2.62, zr - 0.05, zr + 0.06, 'metal', REJA);
  caja(R0, R1, 2.86, 2.91, zr - 0.03, zr + 0.03, 'metal', REJA);
  const nb = 42;
  for (let i = 1; i < nb; i++) {
    const x = R0 + (R1 - R0) * i / nb;
    caja(x - 0.016, x + 0.016, 0.08, 2.95, zr - 0.016, zr + 0.016, 'metal', REJA);
  }
  caja(9.2, 9.42, 1.15, 1.4, zr - 0.07, zr, 'metal', 0xc4c4c0);

  // razor-wire coil resting on the gate
  const vueltas = 15, seg = 12, rad = 0.27;
  const px = t => R0 + 0.35 + (R1 - R0 - 0.7) * t / (vueltas * seg) + rad * Math.cos(t * 2 * Math.PI / seg);
  const py = t => 3.14 + rad * Math.sin(t * 2 * Math.PI / seg);
  const pz = t => zr + 0.06 * Math.cos(t * Math.PI / seg);
  for (let t = 0; t < vueltas * seg; t++) {
    cuad([px(t), py(t), pz(t)], [px(t + 1), py(t + 1), pz(t + 1)],
         [px(t + 1), py(t + 1) + 0.022, pz(t + 1)], [px(t), py(t) + 0.022, pz(t)], 'metal', 0x85888a);
  }
  for (const x of [R0 + 0.06, 9.31, R1 - 0.05]) {
    caja(x - 0.02, x + 0.02, 2.55, 3.5, zr - 0.02, zr + 0.02, 'metal', 0xbfc0be);
  }

  // ---------- ground floor behind the driveway ----------
  caja(GX, X1, 2.85, 3.05, F - 0.3, F, 'liso', BLANCO2);
  caja(7.0, 8.0, 0, 2.25, F - 0.05, F, 'liso', 0x5a4030);
  pano('frente', 7.1, 7.9, 0.15, 2.12, F - 0.06, 'liso', 0x6b4c38);
  caja(7.78, 7.84, 1.0, 1.15, F - 0.1, F - 0.04, 'metal', 0xb8b09a);
  ventana('frente', 8.08, 8.5, 0.2, 2.25, F, { vidrio: VID, marco: MARCO, ny: 3 });
  ventana('frente', 9.0, 11.6, 0.75, 2.4, F, { vidrio: 0x5e6a6b, marco: MARCO, nx: 4, ny: 1 });
  bars(9.07, 11.53, 0.82, 2.33, F, 16, 4, 0xd8d8d4);
  caja(8.92, 11.68, 0.66, 0.75, F - 0.14, F, 'concreto', 0x8f8c86);

  // ---------- back facade ----------
  const B = 15.4;
  rejilla(5.0, 11.8, 3.75, 5.6, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, B, { vidrio: VID, marco: MARCO, nx: 3 });
  }, { margenX: 0.25, margenY: 0.15 });
  ventana('fondo', 5.4, 8.4, 0.1, 2.35, B, { vidrio: 0x5e6a6b, marco: MARCO, nx: 4 });
  ventana('fondo', 9.4, 11.4, 1.0, 2.35, B, { vidrio: VID, marco: MARCO, nx: 2 });
  ventana('fondo', 0.9, 3.6, 3.9, 5.4, 12.75, { vidrio: VID, marco: MARCO, nx: 3 });
  ventana('fondo', 0.9, 1.9, 0.05, 2.2, 12.75, { vidrio: 0x5e6a6b, marco: MARCO, ny: 2 });
  ventana('fondo', 2.3, 3.8, 1.0, 2.2, 12.75, { vidrio: VID, marco: MARCO, nx: 2 });
}
