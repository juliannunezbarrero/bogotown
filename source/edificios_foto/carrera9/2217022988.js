export const medidas = { ancho: 5.1, fondo: 23.1, alto: 12.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa8644c, LADV = 0x9a543c, CREMA = 0xb3a679, BLANCO = 0xe2e0d8;
  const CONC = 0x9b958a, NARANJA = 0xb0603f, TEJA = 0xb9b3a2, OSC = 0x2c2a29;
  const F = 3.5, B = 17, X0 = 0.03, X1 = 5.07, R = 10.4;

  // ---------- main volumes ----------
  caja(X0, X1, 0, R, F, B, 'ladrillo', LAD);
  caja(X0, X1, 0, 2.7, B, 23.05, 'ladrillo', LADV);
  techo(X0, X1, B, 23.05, 2.72, 'concreto', CONC);
  techo(X0, X1, F, B, R + 0.02, 'concreto', 0x8f8a80);

  // right side: cream render below, raw brick above, concrete ring beam
  pano('der', F, B, 0, 8.4, 5.085, 'liso', CREMA);
  pano('der', F, B, 8.4, R, 5.085, 'ladrillo', LADV);
  pano('der', F, B, 10.2, 10.4, 5.095, 'concreto', CONC);
  // left side: blank party wall
  pano('izq', F, B, 0, R, 0.015, 'liso', NARANJA);
  // smooth strip at the left end of the facade
  pano('frente', X0, 0.2, 2.7, R, F - 0.015, 'liso', NARANJA);

  // ---------- upper facade: three storeys of wide windows ----------
  const pisos = [
    { y0: 3.15, y1: 4.75, v: [0xa9aca6, 0xb0b0a8] },
    { y0: 5.75, y1: 7.35, v: [0xb4b7b5, 0xa58d98] },
    { y0: 8.35, y1: 9.95, v: [0xb9bcba, 0xb3b5b3] }
  ];
  pisos.forEach((p, i) => {
    ventana('frente', 0.3, 2.52, p.y0, p.y1, F, { vidrio: p.v[0], marco: BLANCO, nx: 2, grosor: 0.07 });
    ventana('frente', 2.64, 4.86, p.y0, p.y1, F, { vidrio: p.v[1], marco: BLANCO, nx: 2, grosor: 0.07 });
    caja(2.5, 2.66, p.y0, p.y1, F - 0.07, F + 0.02, 'liso', BLANCO);
    caja(0.24, 4.92, p.y0 - 0.09, p.y0, F - 0.1, F + 0.02, 'concreto', 0xb8aea0);
    if (i === 0) {
      // security bars on the first upper storey
      for (let k = 1; k < 20; k++) {
        const x = 0.3 + k * 0.228;
        caja(x - 0.01, x + 0.01, p.y0, p.y1, F - 0.1, F - 0.07, 'metal', BLANCO);
      }
      for (let k = 0; k < 3; k++) {
        const y = p.y0 + 0.04 + k * 0.74;
        caja(0.3, 4.86, y, y + 0.03, F - 0.1, F - 0.04, 'metal', BLANCO);
      }
    }
  });
  // awning tube over the top windows
  caja(0.2, 4.95, 10.02, 10.07, F - 0.28, F - 0.23, 'metal', 0xc9c7c0);
  [0.3, 2.58, 4.85].forEach(x => caja(x - 0.02, x + 0.02, 10.02, 10.07, F - 0.25, F + 0.02, 'metal', 0xc9c7c0));

  // ---------- roof terrace ----------
  caja(X0, X1, R, 10.6, F, F + 0.15, 'ladrillo', LAD);
  caja(X0, X1, 10.6, 10.65, F - 0.03, F + 0.18, 'concreto', 0xb3a99b);
  baranda('frente', 0.1, 4.9, 10.65, F + 0.07, { alto: 1.05, color: BLANCO, cada: 0.13 });
  caja(X0, 0.18, R, 10.75, F + 0.15, 9, 'ladrillo', LAD);
  baranda('izq', F + 0.15, 9, 10.75, 0.1, { alto: 0.95, color: BLANCO, cada: 0.2 });
  // stepped brick wall along the right side
  caja(4.92, X1, R, 11.7, F + 0.02, F + 0.75, 'ladrillo', LADV);
  caja(4.92, X1, R, 12.35, F + 0.75, B, 'ladrillo', LADV);
  caja(4.9, 5.09, 12.35, 12.4, F + 0.75, B, 'concreto', CONC);
  // rear rooftop room
  caja(X0, 4.92, R, 11.95, 9, B, 'ladrillo', LADV);
  inclinado(X0, 4.92, 12.0, 8.8, 12.25, B, 'metal', 0x9c9a94);
  caja(X0, 4.92, 11.93, 12.02, 8.8, 9.05, 'concreto', CONC);
  caja(X0, 4.92, 11.95, 12.24, B - 0.12, B, 'ladrillo', LADV);
  ventana('frente', 0.6, 2.2, 11.0, 11.8, 9, { vidrio: 0x59636a, marco: BLANCO, nx: 2 });
  pano('frente', 3.1, 3.95, R + 0.02, 11.88, 8.98, 'metal', 0x77716a);

  // ---------- ground floor facade under the covered front yard ----------
  pano('frente', X0, X1, 0, 2.7, F - 0.02, 'liso', 0xa69c8a);
  caja(3.4, 4.4, 0, 2.15, F - 0.07, F, 'metal', 0x5a4a40);
  ventana('frente', 0.6, 2.8, 0.9, 2.15, F - 0.02, { vidrio: 0x4d565a, marco: BLANCO, nx: 3 });

  // ---------- front yard: side walls, slab, white gates ----------
  caja(X0, X1, 0, 0.05, 0.02, F, 'concreto', 0x8d857a);
  caja(X0, 0.13, 0, 2.5, 0.12, F, 'ladrillo', LADV);
  caja(4.97, X1, 0, 2.5, 0.12, F, 'liso', 0x23379a);
  // infill between the walls and the sloping roof
  [0.08, 5.02].forEach(x =>
    cuad([x, 2.45, 0.1], [x, 2.45, F], [x, 2.95, F], [x, 2.55, 0.1], 'liso', 0xa69c8a));

  const xs = [0.03, 1.28, 2.53, 3.78, 4.99];
  xs.forEach(x => caja(x, x + 0.08, 0, 2.52, 0.02, 0.12, 'metal', BLANCO));
  caja(0.03, 5.07, 2.42, 2.54, 0.02, 0.12, 'metal', BLANCO);
  caja(0.03, 5.07, 0.05, 0.13, 0.03, 0.11, 'metal', BLANCO);
  caja(0.03, 5.07, 1.2, 1.27, 0.03, 0.11, 'metal', BLANCO);
  for (let k = 1; k < 42; k++) {
    const x = 0.05 + k * 0.12;
    caja(x - 0.022, x + 0.022, 0.08, 2.45, 0.05, 0.09, 'metal', BLANCO);
  }
  // diagonal braces on the gate leaves
  for (let i = 0; i < 4; i++) {
    const a = xs[i] + 0.08, b = xs[i + 1];
    const l = i % 2 ? a : b, r = i % 2 ? b : a;
    cuad([l, 0.1, 0.035], [l, 0.19, 0.035], [r, 2.48, 0.035], [r, 2.39, 0.035], 'metal', BLANCO);
  }
  // lock plate
  caja(2.42, 2.66, 1.05, 1.4, 0.015, 0.1, 'metal', 0xc4c2ba);

  // ---------- corrugated lean-to roof ----------
  const n = 26, w = 5.04 / n, zf = -0.35;
  for (let i = 0; i < n; i++) {
    const a = X0 + i * w, m = a + w / 2, b = a + w;
    const c = i % 7 === 3 ? 0xa39a86 : TEJA;
    cuad([a, 2.5, zf], [m, 2.56, zf], [m, 3.01, F], [a, 2.95, F], 'concreto', c);
    cuad([m, 2.56, zf], [b, 2.5, zf], [b, 2.95, F], [m, 3.01, F], 'concreto', c);
  }
  caja(X0, X1, 2.92, 3.04, F - 0.08, F + 0.02, 'concreto', 0xa9a294);
  // rafters under the sheets
  [0.6, 2.55, 4.5].forEach(x =>
    cuad([x, 2.42, 0.05], [x, 2.55, 0.05], [x, 2.96, F], [x, 2.83, F], 'metal', OSC));

  // ---------- rear elevation ----------
  pisos.forEach(p => {
    ventana('fondo', 0.6, 2.2, p.y0 + 0.2, p.y1, B, { vidrio: 0x5f6a70, marco: BLANCO, nx: 2 });
    ventana('fondo', 3.2, 4.4, p.y0 + 0.2, p.y1, B, { vidrio: 0x5f6a70, marco: BLANCO, nx: 2 });
  });
}
