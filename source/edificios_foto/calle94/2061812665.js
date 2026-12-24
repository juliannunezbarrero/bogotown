export const medidas = { ancho: 32.1, fondo: 15.3, alto: 23.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa9664c, LAD2 = 0x9a5a43, PIEDRA = 0xb79d70, OSC = 0x2b2a2a, VID = 0x8d9ca4, VOSC = 0x4c575d;
  const GRIS = 0x9b958c, CLARO = 0xc9c5bc;
  const X0 = 1.3, X1 = 32.0, ZF = 0.5, ZV = 0.75, ZR = 2.2, ZB = 15.2;
  const B0 = 4.7, H = 2.8, N = 5, TOP = 18.7, PAR = 19.4, POD = 2.0;
  const S = 0.75, D = 2.35; // sill and head within each storey
  const C0 = 15.1, C1 = 18.9;
  const base = f => B0 + H * f;

  // ---------- Volumes ----------
  caja(X0, X1, 0, B0, 2.6, ZB, 'ladrillo', LAD2);            // recessed ground floor
  caja(X0, X1, B0, TOP, ZR, ZB, 'ladrillo', LAD);            // main body
  caja(X0, C0, B0, TOP, ZV, ZR, 'ladrillo', LAD);
  caja(C1, X1, B0, TOP, ZV, ZR, 'ladrillo', LAD);
  // centre strip with two recessed balconies (storeys 2 and 3)
  caja(C0, C1, B0, base(2) + S, ZV, ZR, 'ladrillo', LAD);
  caja(C0, C1, base(2) + D, base(3) + S, ZV, ZR, 'ladrillo', LAD);
  caja(C0, C1, base(3) + D, TOP, ZV, ZR, 'ladrillo', LAD);
  // soffit of the overhang
  cuad([X0, B0, ZF], [X1, B0, ZF], [X1, B0, 2.6], [X0, B0, 2.6], 'concreto', GRIS);
  // projecting volume on the left side
  caja(0.1, X0, 0, PAR, 1.8, 11.7, 'ladrillo', LAD);

  // ---------- Main facade: brick skin with real openings ----------
  for (let f = 0; f <= N; f++) {
    const y0 = f === 0 ? B0 : base(f - 1) + D;
    const y1 = f === N ? PAR : base(f) + S;
    caja(X0, X1, y0, y1, ZF, ZV, 'ladrillo', LAD);
  }
  for (let f = 0; f < N; f++) {
    const b = base(f), y0 = b + S, y1 = b + D;
    const a0 = f >= 3 ? 3.4 : 6.1;
    const huecos = [[a0, 8.9, f >= 3 ? 4 : 2], [C0, C1, 3], [25.2, 27.7, 2], [28.5, 31.0, 2]];
    let x = X0;
    for (const [h0, h1, nx] of huecos) {
      caja(x, h0, y0, y1, ZF, ZV, 'ladrillo', LAD);
      const balcon = h0 === C0 && (f === 2 || f === 3);
      if (!balcon) {
        ventana('frente', h0, h1, y0, y1, ZV, { vidrio: VID, marco: OSC, nx, ny: 1 });
      } else {
        ventana('frente', h0 + 0.1, h1 - 0.1, y0, y1 - 0.05, ZR, { vidrio: VOSC, marco: OSC, nx: 3, ny: 1 });
        cuad([h0, y1, ZF], [h1, y1, ZF], [h1, y1, ZR], [h0, y1, ZR], 'concreto', 0x6e5a50);
        baranda('frente', h0, h1, y0, ZF + 0.1, { alto: 0.75, color: 0x1d1d1d, cada: 0.2 });
        if (f === 3) caja(h0 + 0.1, h1 - 0.1, y0, y0 + 0.4, 0.8, 1.15, 'liso', 0x3f5a2c);
      }
      // soldier-course sill
      caja(h0 - 0.05, h1 + 0.05, y0 - 0.1, y0, ZF - 0.05, ZF, 'ladrillo', LAD2);
      x = h1;
    }
    caja(x, X1, y0, y1, ZF, ZV, 'ladrillo', LAD);
  }

  // ---------- Two faceted bays ----------
  const ZP = -0.25, CH = 0.6;
  for (const [b0, b1] of [[9.3, 14.5], [19.4, 24.8]]) {
    const i0 = b0 + CH, i1 = b1 - CH;
    for (let f = 0; f <= N; f++) {
      const y0 = f === 0 ? B0 : base(f - 1) + D;
      const y1 = f === N ? PAR : base(f) + S;
      pano('frente', i0, i1, y0, y1, ZP, 'ladrillo', LAD);
      cuad([b0, y0, ZF], [i0, y0, ZP], [i0, y1, ZP], [b0, y1, ZF], 'ladrillo', LAD);
      cuad([i1, y0, ZP], [b1, y0, ZF], [b1, y1, ZF], [i1, y1, ZP], 'ladrillo', LAD);
      cuad([b0, y1, ZF], [i0, y1, ZP], [i1, y1, ZP], [b1, y1, ZF], 'ladrillo', LAD2);
      cuad([b0, y0, ZF], [i0, y0, ZP], [i1, y0, ZP], [b1, y0, ZF], 'concreto', 0x8a6a5a);
    }
    for (let f = 0; f < N; f++) {
      const y0 = base(f) + S, y1 = base(f) + D, zg = ZP + 0.12;
      ventana('frente', i0, i1, y0, y1, zg, { vidrio: VID, marco: OSC, nx: 3, ny: 1 });
      cuad([b0 + 0.1, y0, ZF], [i0, y0, zg], [i0, y1, zg], [b0 + 0.1, y1, ZF], 'vidrio', VID);
      cuad([i1, y0, zg], [b1 - 0.1, y0, ZF], [b1 - 0.1, y1, ZF], [i1, y1, zg], 'vidrio', VID);
    }
  }

  // ---------- Stone plinth, stairs and fence ----------
  const E0 = 14.6, E1 = 19.4;
  for (const [p0, p1] of [[0.1, E0], [E1, X1]]) {
    caja(p0, p1, 0, POD, -1.4, p0 < 1 ? 1.8 : 2.6, 'concreto', PIEDRA);
    caja(p0, p1, POD, POD + 0.12, -1.45, -1.1, 'concreto', 0xc4ae84);
    baranda('frente', p0, p1, POD + 0.12, -1.25, { alto: 1.3, color: 0x1c1c1c, cada: 0.22 });
    caja(p0 + 0.2, p1 - 0.2, POD, POD + 0.6, -0.95, -0.45, 'liso', 0x46602f);
    // stone joints
    for (const y of [0.5, 1.0, 1.5]) pano('frente', p0, p1, y, y + 0.03, -1.41, 'liso', 0x8f7850);
  }
  caja(X0, E0, 0, POD, 1.8, 2.6, 'concreto', PIEDRA);
  for (let i = 0; i < 10; i++) {
    caja(E0, E1, i * 0.2, (i + 1) * 0.2, -1.4 + i * 0.27, 2.6, 'concreto', i % 2 ? 0x45474a : 0x3b3d40);
  }
  baranda('izq', -1.2, 1.2, POD, E0 - 0.08, { alto: 0.9, color: 0x1c1c1c, cada: 0.3 });
  baranda('der', -1.2, 1.2, POD, E1 + 0.08, { alto: 0.9, color: 0x1c1c1c, cada: 0.3 });

  // ---------- Recessed ground floor ----------
  for (const [g0, g1, nx] of [[3.2, 5.6, 2], [6.3, 8.9, 2], [9.7, 13.9, 4], [20.1, 24.3, 4], [25.2, 27.7, 2], [28.5, 31.0, 2]])
    ventana('frente', g0, g1, 2.5, 4.4, 2.6, { vidrio: VOSC, marco: OSC, nx, ny: 1 });
  ventana('frente', 15.1, 18.9, POD + 0.02, 4.5, 2.6, { vidrio: 0x39444a, marco: 0x8b8e90, nx: 4, ny: 2 });
  for (const x of [E0, E1 - 0.4]) caja(x, x + 0.4, POD, B0, 0.6, 2.6, 'ladrillo', LAD);
  for (const x of [X0, 8.95, 24.6, X1 - 0.45]) caja(x, x + 0.45, POD, B0, 0.7, 2.6, 'ladrillo', LAD2);
  // Lettering is partly illegible in the photos: best reading of the name
  aviso('frente', 15.5, 18.5, 4.82, 5.28, ZF - 0.02, 'Edificio Siena', { fondo: LAD, tinta: 0x2a201c });

  // ---------- Right side ----------
  for (let f = 0; f < N; f++) {
    const y0 = base(f) + S, y1 = base(f) + D;
    ventana('der', 7.7, 8.5, y0 + 0.2, y1, X1, { vidrio: VOSC, marco: OSC });
    ventana('der', 10.0, 13.2, y0, y1, X1, { vidrio: VID, marco: OSC, nx: 2 });
  }
  ventana('der', 10.0, 13.2, 2.5, 4.2, X1, { vidrio: VOSC, marco: OSC, nx: 2 });

  // ---------- Left side ----------
  for (let f = 0; f < N; f++) {
    const y0 = base(f) + S, y1 = base(f) + D;
    ventana('izq', 2.6, 5.6, y0, y1, 0.1, { vidrio: VID, marco: OSC, nx: 2 });
    ventana('izq', 7.6, 10.8, y0, y1, 0.1, { vidrio: VID, marco: OSC, nx: 2 });
    ventana('izq', 12.8, 14.2, y0, y1, X0, { vidrio: VOSC, marco: OSC });
  }

  // ---------- Back ----------
  rejilla(2.2, 31.2, B0, B0 + H * N, 7, N, (a0, a1, y0, y1, i) => {
    const m = i % 2 ? 1.1 : 0.6;
    ventana('fondo', a0 + m, a1 - m, y0 + S, y0 + D, ZB, { vidrio: VID, marco: OSC, nx: i % 2 ? 2 : 3 });
  }, { margenX: 0, margenY: 0 });
  rejilla(2.2, 31.2, 2.0, 4.4, 5, 1, (a0, a1) => {
    ventana('fondo', a0 + 1.4, a1 - 1.4, 2.4, 4.2, ZB, { vidrio: VOSC, marco: OSC, nx: 2 });
  }, { margenX: 0, margenY: 0 });

  // ---------- Roof: parapets and terrace ----------
  techo(X0, X1, ZV, ZB, TOP + 0.02, 'concreto', 0x9c7663);
  caja(X0, X0 + 0.25, TOP, PAR, ZV, ZB, 'ladrillo', LAD);
  caja(X1 - 0.25, X1, TOP, PAR, ZV, ZB, 'ladrillo', LAD);
  caja(X0, X1, TOP, PAR, ZB - 0.25, ZB, 'ladrillo', LAD);

  // Set-back penthouse
  caja(3.0, 18.6, TOP, 21.6, 3.0, 13.2, 'ladrillo', LAD2);
  caja(2.8, 18.8, 21.6, 21.85, 2.7, 13.4, 'concreto', GRIS);
  caja(18.6, 27.5, TOP, 21.3, 7.5, 13.2, 'ladrillo', LAD2);
  caja(18.6, 27.7, 21.3, 21.55, 7.2, 13.4, 'concreto', GRIS);
  for (const [a, b] of [[3.6, 7.0], [7.6, 11.0], [11.6, 14.6], [15.2, 18.0]])
    ventana('frente', a, b, 19.3, 21.3, 3.0, { vidrio: VID, marco: CLARO, nx: 3 });
  for (const [a, b] of [[19.4, 23.0], [23.6, 27.0]])
    ventana('frente', a, b, 18.9, 21.0, 7.5, { vidrio: VID, marco: OSC, nx: 3 });
  for (const [a, b] of [[4.5, 8.5], [10, 14], [15.5, 18], [20, 24]])
    ventana('fondo', a, b, 19.5, 21.1, 13.2, { vidrio: VID, marco: OSC, nx: 3 });
  ventana('izq', 5, 9, 19.5, 21.2, 3.0, { vidrio: VID, marco: OSC, nx: 3 });
  ventana('der', 8.6, 12, 19.0, 21.0, 27.5, { vidrio: VID, marco: OSC, nx: 3 });

  // Brick chimneys and stair core
  for (const [x, z] of [[4.2, 4.2], [10.3, 4.6], [21.5, 9.2]]) {
    caja(x, x + 1.2, 21.3, 23.05, z, z + 0.9, 'ladrillo', LAD);
    caja(x - 0.06, x + 1.26, 23.05, 23.2, z - 0.06, z + 0.96, 'concreto', GRIS);
  }
  caja(13.5, 17.0, 21.8, 22.9, 8.0, 11.5, 'ladrillo', LAD2);
  // White dividing screen between the terraces
  caja(18.6, 18.95, TOP, 21.3, 0.8, 3.1, 'liso', 0xd6d5cf);

  // Tall glazed windbreak along the right-hand terrace
  const GV = 0xa9bac0, MT = 0x4d5254, GH = 21.1;
  pano('frente', 18.95, 31.85, PAR, GH - 0.15, 0.63, 'vidrio', GV);
  pano('der', 0.63, 7.5, PAR, GH - 0.15, 31.87, 'vidrio', GV);
  for (let i = 0; i <= 9; i++) {
    const x = 18.95 + i * 1.425;
    caja(x, x + 0.06, PAR, GH, 0.58, 0.66, 'metal', MT);
  }
  for (let i = 0; i <= 9; i++) {
    const z = 0.6 + i * 1.58;
    caja(31.84, 31.92, PAR, GH, z, z + 0.06, 'metal', MT);
  }
  caja(18.95, 31.92, GH - 0.07, GH, 0.58, 0.66, 'metal', MT);
  caja(31.84, 31.92, GH - 0.07, GH, 0.6, 14.88, 'metal', MT);
  caja(31.84, 31.92, 20.2, 20.25, 7.5, 14.88, 'metal', MT);
  // Low railing over the left-hand parapet
  baranda('frente', X0 + 0.1, 18.6, PAR, 0.65, { alto: 0.45, color: MT, cada: 0.6 });
}
