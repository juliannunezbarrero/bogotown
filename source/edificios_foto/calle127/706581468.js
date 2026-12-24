export const medidas = { ancho: 10.2, fondo: 8.3, alto: 3.85 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x9a5540, LAD2 = 0x86462f, OSC = 0x4a3830, CON = 0x8d877c;
  const ZINC = 0xb4b6b3, ZINC2 = 0x979a98, BLANCO = 0xd6d6d0, VID = 0x2f3a40, MAD = 0x4b372b;
  const X0 = 0.15, X1 = 10.05, ZB = 8.1, H = 2.8;
  const PA = 3.5, PB = 7.3, ZP = 1.2;

  // Main volumes: brick wings either side of a recessed porch
  caja(X0, PA, 0, H, 0, ZB, 'ladrillo', LAD);
  caja(PA, PB, 0, H, ZP, ZB, 'ladrillo', LAD2);
  caja(PB, X1, 0, H, 0, ZB, 'ladrillo', LAD);

  // Porch: floor slab, beam and posts
  caja(PA, PB, 0, 0.12, 0, ZP, 'concreto', CON);
  caja(PA, PB, 2.5, H, 0, 0.2, 'liso', MAD);
  caja(4.72, 4.9, 0.12, 2.5, 0.02, 0.2, 'ladrillo', LAD);
  caja(6.0, 6.18, 0.12, 2.5, 0.02, 0.2, 'ladrillo', LAD);

  // Concrete plinths
  caja(X0, PA, 0, 0.3, -0.05, 0, 'concreto', CON);
  caja(PB, X1, 0, 0.3, -0.05, 0, 'concreto', CON);
  caja(X0 - 0.05, X0, 0, 0.3, 0, ZB, 'concreto', CON);
  caja(X1, X1 + 0.05, 0, 0.3, 0, ZB, 'concreto', CON);
  caja(X0, X1, 0, 0.3, ZB, ZB + 0.05, 'concreto', CON);

  // Projecting brick pilasters
  const pil = [X0, PA - 0.3, PB, 8.55, X1 - 0.3];
  for (let i = 0; i < pil.length; i++) {
    caja(pil[i], pil[i] + 0.3, 0, H, -0.12, 0, 'ladrillo', 0xa65d45);
  }

  // Barred window: glass, sill, lintel and light-coloured security bars
  function reja(cara, a0, a1, y0, y1, p, s) {
    ventana(cara, a0, a1, y0, y1, p, {vidrio: VID, marco: BLANCO, grosor: 0.06, saliente: 0.05, nx: 3, ny: 2});
    const n = 6;
    for (let i = 1; i < n; i++) {
      const a = a0 + (a1 - a0) * i / n;
      if (cara === 'frente' || cara === 'fondo') {
        caja(a - 0.012, a + 0.012, y0, y1, Math.min(p, p + s * 0.07), Math.max(p, p + s * 0.07), 'metal', BLANCO);
      }
    }
    if (cara === 'frente' || cara === 'fondo') {
      const z0 = Math.min(p, p + s * 0.1), z1 = Math.max(p, p + s * 0.1);
      caja(a0 - 0.08, a1 + 0.08, y0 - 0.09, y0, z0, z1, 'concreto', CON);
      caja(a0 - 0.08, a1 + 0.08, y1, y1 + 0.1, z0, z1, 'concreto', CON);
    } else {
      const x0 = Math.min(p, p + s * 0.08), x1 = Math.max(p, p + s * 0.08);
      caja(x0, x1, y0 - 0.09, y0, a0 - 0.08, a1 + 0.08, 'concreto', CON);
    }
  }

  // Main facade windows
  reja('frente', 0.65, 1.65, 1.05, 2.2, 0, -1);
  reja('frente', 1.98, 2.98, 1.05, 2.2, 0, -1);
  reja('frente', 7.75, 8.4, 1.05, 2.2, 0, -1);
  reja('frente', 8.98, 9.62, 1.05, 2.2, 0, -1);

  // Inside the porch: dark timber front, door and windows
  pano('frente', PA + 0.02, PB - 0.02, 0.12, H, ZP - 0.01, 'liso', OSC);
  ventana('frente', 3.7, 4.65, 0.95, 2.25, ZP - 0.02, {vidrio: VID, marco: MAD, nx: 2, ny: 2});
  caja(4.95, 5.95, 0.12, 2.3, ZP - 0.07, ZP, 'liso', MAD);
  caja(5.03, 5.43, 0.2, 2.22, ZP - 0.1, ZP - 0.07, 'liso', 0x5d4535);
  caja(5.47, 5.87, 0.2, 2.22, ZP - 0.1, ZP - 0.07, 'liso', 0x5d4535);
  caja(5.38, 5.42, 1.05, 1.25, ZP - 0.14, ZP - 0.1, 'metal', 0xa0a0a0);
  ventana('frente', 6.2, 7.1, 0.95, 2.25, ZP - 0.02, {vidrio: VID, marco: MAD, nx: 2, ny: 2});

  // Side facades
  reja('izq', 1.3, 2.5, 1.05, 2.2, X0, -1);
  reja('izq', 5.3, 6.5, 1.05, 2.2, X0, -1);
  reja('der', 1.3, 2.5, 1.05, 2.2, X1, 1);
  reja('der', 5.3, 6.5, 1.05, 2.2, X1, 1);

  // Back facade
  reja('fondo', 1.0, 2.2, 1.05, 2.2, ZB, 1);
  reja('fondo', 3.6, 4.8, 1.05, 2.2, ZB, 1);
  reja('fondo', 8.0, 9.2, 1.05, 2.2, ZB, 1);
  caja(6.1, 7.0, 0, 2.15, ZB, ZB + 0.06, 'metal', 0x5b5f60);

  // Low gabled corrugated-sheet roof
  const ZR = 3.9, YR = 3.75, ZF = -0.6, ZT = 8.3, k = 1 / 4.5;
  const yF = YR - (ZR - ZF) * k, yT = YR - (ZT - ZR) * k;
  cuad([X0, YR, ZR], [X0, H, 0], [X0, H, ZR], [X0, H, ZB], 'ladrillo', LAD);
  cuad([X1, YR, ZR], [X1, H, 0], [X1, H, ZR], [X1, H, ZB], 'ladrillo', LAD);

  const n = 12, w = 10.2 / n;
  for (let i = 0; i < n; i++) {
    const a = i * w, b = (i + 1) * w;
    const c1 = i % 5 === 2 ? 0xcfd1cd : (i % 3 === 0 ? ZINC2 : ZINC);
    const c2 = i % 4 === 1 ? ZINC2 : ZINC;
    cuad([a, yF, ZF], [b, yF, ZF], [b, YR, ZR], [a, YR, ZR], 'metal', c1);
    cuad([a, YR, ZR], [b, YR, ZR], [b, yT, ZT], [a, yT, ZT], 'metal', c2);
  }
  // Raised corrugation ribs
  const m = 40;
  for (let i = 0; i < m; i++) {
    const c = (i + 0.5) * 10.2 / m, r = 0.05, h = 0.03;
    for (let s = -1; s <= 1; s += 2) {
      const e = c + s * r;
      cuad([e, yF, ZF], [c, yF + h, ZF], [c, YR + h, ZR], [e, YR, ZR], 'metal', ZINC2);
      cuad([e, YR, ZR], [c, YR + h, ZR], [c, yT + h, ZT], [e, yT, ZT], 'metal', ZINC2);
    }
  }
  caja(0, 10.2, YR - 0.05, 3.85, ZR - 0.14, ZR + 0.14, 'metal', ZINC2);

  // Pale eaves edge and gable-end fascias
  caja(0, 10.2, yF - 0.1, yF + 0.02, ZF, ZF + 0.05, 'liso', BLANCO);
  caja(0, 10.2, yT - 0.1, yT + 0.01, ZT - 0.05, ZT, 'liso', BLANCO);
  const lados = [0.01, 10.19];
  for (let i = 0; i < 2; i++) {
    const x = lados[i];
    cuad([x, yF - 0.14, ZF], [x, yF, ZF], [x, YR, ZR], [x, YR - 0.14, ZR], 'liso', BLANCO);
    cuad([x, YR - 0.14, ZR], [x, YR, ZR], [x, yT, ZT], [x, yT - 0.14, ZT], 'liso', BLANCO);
  }

  // Rafters carrying the front overhang
  for (let i = 0; i < 9; i++) {
    const x = 0.3 + i * 1.19;
    caja(x, x + 0.08, 2.65, 2.77, ZF + 0.03, 0.02, 'liso', MAD);
  }
}
