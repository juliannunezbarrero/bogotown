export const medidas = { ancho: 9.1, fondo: 24, alto: 7.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xecebe8, RUGOSO = 0xe4e3df, REJA = 0xe6e5e1, MADERA = 0x7a4128;
  const PERSIANA = 0x9a6238, TEJA = [0xb5684a, 0xa85c40, 0xc07757, 0xad6549];
  const PIEDRA = [0xa89f8c, 0x968d7b, 0xb5ac98, 0x9f9480, 0x8b8373];
  const X0 = 0.25, X1 = 8.6, ZF = 3.4, ZG = 4.6, ZB = 15;

  // ---------- Ground slabs ----------
  caja(0, 9.1, 0, 0.06, 0, ZG, 'ladrillo', 0xa8614c);
  caja(0, 9.1, 0, 0.05, ZG, 24, 'concreto', 0x9a958a);

  // ---------- Main massing ----------
  caja(X0, X1, 0, 2.75, ZG, ZB, 'liso', BLANCO);
  caja(X0, X1, 2.75, 5.15, ZF, ZB, 'liso', BLANCO);
  // rough plaster band under the upper windows
  caja(X0 - 0.03, X1 + 0.05, 2.7, 3.72, ZF - 0.07, ZF + 0.1, 'concreto', RUGOSO);
  caja(X1 - 0.05, X1 + 0.05, 2.7, 3.72, ZF, ZB, 'concreto', RUGOSO);
  // low rear volume
  caja(X0, X1, 0, 2.8, ZB, 19, 'liso', 0xe2e0db);
  caja(X0 - 0.08, X1 + 0.08, 2.8, 2.95, ZB, 19.1, 'concreto', 0xb9b4aa);

  // ---------- Pitched tile roof, ridge parallel to the street ----------
  const RX0 = 0, RX1 = 9.1, ZE = 2.6, ZR = 9.2, ZT = 15.8, YE = 5.2, YR = 6.9, G = 0.1;
  const yTecho = z => z <= ZR ? YE + (YR - YE) * (z - ZE) / (ZR - ZE) : YR - (YR - YE) * (z - ZR) / (ZT - ZR);
  for (const ze of [ZE, ZT]) {
    cuad([RX0, YE, ze], [RX1, YE, ze], [RX1, YR, ZR], [RX0, YR, ZR], 'liso', 0xa65d43);
    cuad([RX0, YE - G, ze], [RX1, YE - G, ze], [RX1, YR - G, ZR], [RX0, YR - G, ZR], 'liso', 0xd8d3ca);
    cuad([RX0, YE - G, ze], [RX1, YE - G, ze], [RX1, YE, ze], [RX0, YE, ze], 'liso', 0xe6e3dd);
    for (const x of [RX0, RX1]) {
      cuad([x, YE - G, ze], [x, YE, ze], [x, YR, ZR], [x, YR - G, ZR], 'liso', 0xe6e3dd);
    }
    // rows of clay barrel tiles
    const n = 40, w = (RX1 - RX0) / n;
    for (let i = 0; i < n; i++) {
      const a = RX0 + i * w, m = a + w / 2, b = a + w, c = TEJA[(i * 7 + (i >> 2)) % 4];
      cuad([a, YE, ze], [m, YE + 0.08, ze], [m, YR + 0.08, ZR], [a, YR, ZR], 'liso', c);
      cuad([m, YE + 0.08, ze], [b, YE, ze], [b, YR, ZR], [m, YR + 0.08, ZR], 'liso', c);
    }
  }
  caja(RX0, RX1, YR - 0.03, YR + 0.12, ZR - 0.12, ZR + 0.12, 'liso', 0xa85c40);

  // gable walls
  for (const x of [X0, X1]) {
    cuad([x, 5.15, ZF], [x, 5.15, ZR], [x, YR - G, ZR], [x, yTecho(ZF) - G, ZF], 'liso', BLANCO);
    cuad([x, 5.15, ZR], [x, 5.15, ZB], [x, yTecho(ZB) - G, ZB], [x, YR - G, ZR], 'liso', BLANCO);
  }
  for (const z of [ZF, ZB]) pano(z === ZF ? 'frente' : 'fondo', X0, X1, 5.13, yTecho(z) - G, z, 'liso', BLANCO);

  // timber rafter ends, front and back
  for (let i = 0; i < 13; i++) {
    const x = 0.55 + i * 0.645;
    caja(x, x + 0.17, 4.97, 5.15, 2.78, ZF + 0.02, 'liso', MADERA);
    caja(x, x + 0.17, 4.97, 5.15, ZB - 0.02, 15.6, 'liso', MADERA);
  }
  // timber purlins carrying the right-hand verge
  for (const z of [3.5, 4.9, 6.3, 7.7, 9.12, 10.6, 12, 13.4, 14.7]) {
    const y = yTecho(z) - G;
    caja(X1 - 0.02, 9.02, y - 0.17, y + 0.02, z, z + 0.16, 'liso', MADERA);
  }

  // gutter and downpipe
  caja(0, 9.1, 5.07, 5.22, 2.49, 2.62, 'liso', 0xf0efeb);
  caja(0.3, 0.38, 5.0, 5.12, 2.55, ZF, 'liso', 0xe8e6e1);
  caja(0.3, 0.38, 2.7, 5.1, ZF - 0.14, ZF - 0.05, 'liso', 0xe8e6e1);
  caja(0.3, 0.38, 3.7, 5.1, ZF - 0.08, ZF + 0.01, 'liso', 0xe8e6e1);

  // ---------- Upper floor front windows with timber blinds ----------
  ventana('frente', 2.07, 3.3, 3.8, 4.88, ZF, {vidrio: PERSIANA, marco: 0x68371f, nx: 2, saliente: 0.05});
  pano('frente', 2.16, 2.65, 3.89, 4.79, ZF - 0.035, 'liso', 0x74412a);
  for (let k = 0; k < 7; k++) pano('frente', 2.19, 2.62, 3.93 + k * 0.12, 3.96 + k * 0.12, ZF - 0.042, 'liso', 0x552c1a);
  caja(2.0, 3.37, 3.72, 3.8, ZF - 0.1, ZF + 0.02, 'liso', 0xdedbd5);

  ventana('frente', 6.7, 8.43, 3.8, 5.0, ZF, {vidrio: 0xa56c3d, marco: 0x68371f, saliente: 0.05});
  pano('frente', 6.79, 7.2, 3.89, 4.91, ZF - 0.035, 'liso', 0x7d472c);
  for (let k = 0; k < 8; k++) pano('frente', 6.82, 7.17, 3.93 + k * 0.12, 3.96 + k * 0.12, ZF - 0.042, 'liso', 0x552c1a);
  caja(7.2, 7.27, 3.85, 4.95, ZF - 0.05, ZF + 0.01, 'liso', 0x68371f);
  caja(6.62, X1 + 0.08, 3.71, 3.8, ZF - 0.16, ZF + 0.02, 'liso', 0xf0efeb);

  // green street-name plate
  caja(8.03, 8.5, 3.1, 3.34, ZF - 0.09, ZF - 0.06, 'liso', 0x3d8a70);
  pano('frente', 8.08, 8.45, 3.24, 3.28, ZF - 0.095, 'liso', 0xd5e6dd);
  pano('frente', 8.12, 8.4, 3.16, 3.19, ZF - 0.095, 'liso', 0xd5e6dd);

  // corner lantern
  caja(X1 - 0.02, 8.8, 4.72, 4.76, 3.5, 3.54, 'metal', 0x2a2a2a);
  caja(8.7, 8.86, 4.45, 4.73, 3.44, 3.6, 'metal', 0x2e2d2b);

  // ---------- Recessed ground floor ----------
  caja(3.3, 8.4, 0.05, 2.5, ZG - 0.06, ZG + 0.02, 'liso', 0xd2cfca);
  caja(3.4, 8.3, 0.06, 2.42, ZG - 0.1, ZG, 'liso', 0xdedbd7);
  for (let k = 1; k < 9; k++) {
    pano('frente', 3.4, 8.3, 0.06 + k * 0.262, 0.085 + k * 0.262, ZG - 0.106, 'liso', 0xaaa6a1);
  }
  caja(5.83, 5.87, 0.06, 2.42, ZG - 0.12, ZG, 'liso', 0xbdb9b4);
  ventana('frente', 0.9, 2.7, 1.65, 2.45, ZG, {vidrio: 0x4a4c4c, marco: 0x5e3a28, nx: 3});
  caja(0.5, 3.0, 0, 0.4, ZG - 0.35, ZG, 'concreto', 0xd8d5cf);
  caja(0.5, 3.0, 0.4, 0.46, ZG - 0.38, ZG, 'ladrillo', 0x9a5a48);

  // ---------- Right side: timber bay and windows ----------
  caja(X1 - 0.02, 8.86, 3.62, 3.76, 6.0, 9.0, 'liso', MADERA);
  caja(X1 - 0.02, 8.8, 3.76, 5.1, 6.1, 8.9, 'liso', 0x8a3d2a);
  ventana('der', 6.2, 8.8, 4.0, 5.0, 8.8, {vidrio: 0x5d6260, marco: 0x68301f, nx: 4, ny: 2, saliente: 0.05});
  ventana('der', 3.95, 5.1, 3.8, 5.0, X1, {vidrio: PERSIANA, marco: 0x68371f, nx: 2});
  ventana('der', 10.2, 11.5, 3.85, 4.95, X1, {vidrio: 0x5d6260, marco: 0x68371f, nx: 2});
  ventana('der', 12.8, 14.0, 3.85, 4.95, X1, {vidrio: 0x5d6260, marco: 0x68371f, nx: 2});
  for (const z of [5.6, 8.6, 11.8]) {
    ventana('der', z, z + 1.6, 0.9, 2.2, X1, {vidrio: 0x5d6260, marco: 0x68371f, nx: 2});
  }

  // ---------- Back ----------
  for (const x of [1.2, 3.8, 6.4]) {
    ventana('fondo', x, x + 1.4, 3.75, 4.85, ZB, {vidrio: 0x66706f, marco: 0x68371f, nx: 2});
  }
  ventana('fondo', 0.9, 2.6, 0.9, 2.2, 19, {vidrio: 0x66706f, marco: 0x68371f, nx: 2});
  ventana('fondo', 3.5, 5.7, 0.08, 2.25, 19, {vidrio: 0x66706f, marco: 0x68371f, nx: 3});
  ventana('fondo', 6.5, 7.9, 0.9, 2.2, 19, {vidrio: 0x66706f, marco: 0x68371f, nx: 2});

  // ---------- Perimeter walls ----------
  caja(0, 0.12, 0, 2.3, 0.3, 24, 'concreto', RUGOSO);
  caja(0.12, 8.92, 0, 2.3, 23.85, 24, 'concreto', RUGOSO);
  caja(8.92, 9.04, 0, 2.3, 0.3, 24, 'concreto', RUGOSO);
  caja(8.9, 9.07, 0, 0.6, 0.3, 24, 'concreto', 0xa19784);
  for (let i = 0; i < 7; i++) {
    const z = 3 + i * 3.35;
    caja(8.88, 9.1, 0, 2.3, z, z + 0.5, 'concreto', PIEDRA[i % 5]);
  }
  caja(8.86, 9.1, 2.3, 2.4, 0.4, 24, 'liso', 0xb06548);

  // stone facing helper: slightly projecting irregular blocks
  const piedras = (a, b, y0, y1, semilla) => {
    caja(a, b, y0, y1, 0, 0.36, 'concreto', 0x8f8674);
    const filas = Math.max(1, Math.round((y1 - y0) / 0.23)), h = (y1 - y0) / filas;
    for (let j = 0; j < filas; j++) {
      const s = 0.35 + 0.1 * ((j * 3 + semilla) % 4), c = a + (b - a) * s;
      const y = y0 + j * h;
      const p = 0.02 + 0.012 * ((j + semilla) % 3);
      caja(a + 0.01, c - 0.012, y + 0.012, y + h - 0.012, -p, 0.02, 'concreto', PIEDRA[(j * 2 + semilla) % 5]);
      caja(c + 0.012, b - 0.01, y + 0.012, y + h - 0.012, -0.055 + p, 0.02, 'concreto', PIEDRA[(j * 3 + semilla + 1) % 5]);
    }
  };
  // left end: barred slot and pillar
  piedras(0, 0.32, 0, 0.62, 1);
  piedras(0.32, 0.9, 0, 2.3, 2);
  // right end: pillar and barred slot
  piedras(7.85, 8.45, 0, 2.3, 3);
  piedras(8.45, 9.1, 0, 0.62, 0);
  caja(9.02, 9.1, 0.6, 2.3, 0, 0.36, 'concreto', RUGOSO);
  caja(0, 0.05, 0.6, 2.3, 0, 0.36, 'concreto', RUGOSO);
  const ranura = (a, b, n) => {
    caja(a, b, 0.6, 0.68, 0.02, 0.2, 'liso', REJA);
    caja(a, b, 2.1, 2.15, 0.09, 0.14, 'metal', REJA);
    for (let i = 0; i < n; i++) {
      const x = a + (b - a) * (i + 0.5) / n;
      caja(x - 0.02, x + 0.02, 0.62, 2.32, 0.09, 0.13, 'metal', REJA);
    }
  };
  ranura(0.05, 0.32, 2);
  ranura(8.45, 9.02, 4);
  // letter box plate on the left pillar
  caja(0.48, 0.78, 1.72, 1.95, -0.06, 0.02, 'liso', 0xb3a48c);

  // clay tile coping
  const albardilla = (a, b) => {
    caja(a, b, 2.28, 2.36, -0.08, 0.44, 'liso', 0xcfc6b8);
    const n = Math.round((b - a) / 0.2), w = (b - a) / n;
    for (let i = 0; i < n; i++) {
      const l = a + i * w, m = l + w / 2, r = l + w, c = TEJA[(i * 3 + 1) % 4];
      for (const z of [-0.16, 0.52]) {
        cuad([l, 2.34, z], [m, 2.43, z], [m, 2.57, 0.18], [l, 2.48, 0.18], 'liso', c);
        cuad([m, 2.43, z], [r, 2.34, z], [r, 2.48, 0.18], [m, 2.57, 0.18], 'liso', c);
        cuad([l, 2.34, z], [m, 2.34, z], [r, 2.34, z], [m, 2.43, z], 'liso', 0x8e4d37);
      }
    }
    caja(a, b, 2.36, 2.47, 0.1, 0.26, 'liso', 0xa85c40);
  };
  albardilla(0, 0.95);
  albardilla(7.8, 9.1);

  // ---------- White barred vehicle gate ----------
  const ga = 0.9, gb = 7.85;
  caja(ga, ga + 0.08, 0, 2.55, 0.08, 0.18, 'metal', REJA);
  caja(gb - 0.08, gb, 0, 2.55, 0.08, 0.18, 'metal', REJA);
  caja(4.31, 4.37, 0.05, 2.55, 0.09, 0.17, 'metal', REJA);
  caja(4.4, 4.46, 0.05, 2.55, 0.09, 0.17, 'metal', REJA);
  for (const y of [0.08, 0.9, 1.9]) caja(ga, gb, y, y + 0.07, 0.11, 0.16, 'metal', REJA);
  caja(4.25, 4.52, 0.86, 1.0, 0.07, 0.17, 'metal', 0x8f8d88);
  const nb = 36;
  for (let i = 1; i < nb; i++) {
    const x = ga + (gb - ga) * i / nb;
    caja(x - 0.022, x + 0.022, 0.06, 2.55, 0.09, 0.13, 'metal', REJA);
  }

  // ---------- Rooftop: water tank and TV antenna ----------
  caja(4.4, 5.6, 6.35, 6.75, 10.0, 11.2, 'concreto', 0xc9c4ba);
  caja(4.55, 5.45, 6.75, 7.6, 10.15, 11.05, 'liso', 0x232527);
  caja(4.47, 5.53, 7.5, 7.62, 10.3, 10.9, 'liso', 0x1d1f21);
  caja(4.8, 5.2, 7.6, 7.72, 10.4, 10.8, 'liso', 0x1d1f21);
  caja(2.3, 2.34, 5.9, 7.45, 6.0, 6.04, 'metal', 0x77787a);
  caja(1.75, 2.9, 7.38, 7.41, 6.0, 6.03, 'metal', 0x77787a);
  for (let i = 0; i < 6; i++) {
    const x = 1.8 + i * 0.2;
    caja(x, x + 0.02, 7.38, 7.41, 5.75, 6.28, 'metal', 0x77787a);
  }
}
