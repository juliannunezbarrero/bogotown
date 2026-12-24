export const medidas = { ancho: 19, fondo: 17.1, alto: 36.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PANEL = 0x464950, PANEL2 = 0x3c3f46, BANDA = 0x555b69, FIN = 0x1b1d25;
  const OSC = 0x24262b, JUNTA = 0x23252a, GLASS = 0xa7acb8, GLASS2 = 0x9aa1af, VOSC = 0x3a434a;
  const L = 0.12, R = 18.88, B = 16.98;
  // irregular curtain wall rhythm read from the photos
  const xs = [L, 1.3, 2.6, 4.2, 5.1, 6.1, 7.25, 8.85, 10.5, 12.2, 14.0, 15.1, 16.3, 17.5, R];

  // ---------- massing ----------
  caja(L, R, 0, 5.4, 2.0, B, 'liso', PANEL2);            // recessed ground floor
  caja(L, R, 5.4, 7.0, 1.4, B, 'liso', PANEL);           // panel band over it
  caja(L, R, 7.0, 23.6, 0.12, B, 'liso', BANDA);         // middle volume
  caja(1.2, 17.8, 23.6, 26.2, 1.7, 15.9, 'liso', OSC);   // recessed terrace floor
  caja(L, R, 26.2, 33.6, -1.08, B, 'liso', BANDA);       // projecting top volume

  // ---------- curtain wall floors ----------
  function piso(y0, y1, zf) {
    for (let i = 0; i < xs.length - 1; i++) {
      ventana('frente', xs[i], xs[i + 1], y0, y1, zf,
        { vidrio: i % 3 === 1 ? GLASS2 : GLASS, marco: 0x30333b, grosor: 0.025, saliente: 0.03 });
    }
    // low transom line
    pano('frente', L, R, y0 + 0.2, y0 + 0.225, zf - 0.04, 'liso', 0x30333b);
    const n = 9, d = (B - zf) / n;
    for (let i = 0; i < n; i++) {
      const o = { vidrio: i % 3 === 1 ? GLASS2 : GLASS, marco: 0x30333b, grosor: 0.03, saliente: 0.03 };
      ventana('izq', zf + i * d, zf + (i + 1) * d, y0, y1, L, o);
      ventana('der', zf + i * d, zf + (i + 1) * d, y0, y1, R, o);
    }
    rejilla(L, R, y0, y1, 11, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, B, { vidrio: GLASS2, marco: 0x30333b, grosor: 0.03, saliente: 0.03 });
    });
  }
  function aleta(y, zf) {
    caja(0, 19, y - 0.05, y + 0.05, zf - 0.12, 17.1, 'metal', FIN);
  }
  function juntas(y0, y1, z, color) {
    for (let i = 1; i < xs.length - 1; i++) {
      pano('frente', xs[i] - 0.013, xs[i] + 0.013, y0, y1, z - 0.012, 'liso', color);
    }
  }

  // middle volume: four office floors
  const f0 = 8.95, paso = 3.7, hv = 2.4;
  for (let k = 0; k < 4; k++) {
    const y0 = f0 + k * paso, y1 = y0 + hv;
    piso(y0, y1, 0.12);
    aleta(y1, 0.12);
    if (k < 3) {
      aleta(y1 + 0.65, 0.12);
      aleta(y1 + 1.3, 0.12);
      juntas(y1, y1 + 1.3, 0.12, 0x3a3f4a);
    }
  }
  aleta(23.0, 0.12);
  aleta(23.58, 0.12);
  juntas(22.45, 23.58, 0.12, 0x3a3f4a);

  // lower edge: metal panel skirt and dark glass strip
  pano('frente', L, R, 7.0, 8.2, 0.105, 'liso', PANEL);
  pano('izq', 0.12, B, 7.0, 8.2, L - 0.015, 'liso', PANEL);
  pano('der', 0.12, B, 7.0, 8.2, R + 0.015, 'liso', PANEL);
  pano('fondo', L, R, 7.0, 8.2, B + 0.015, 'liso', PANEL);
  juntas(7.0, 8.2, 0.105, JUNTA);
  pano('frente', L, R, 7.0, 7.05, 0.085, 'metal', FIN);
  for (let i = 0; i < xs.length - 1; i++) {
    ventana('frente', xs[i], xs[i + 1], 8.2, 8.9, 0.12,
      { vidrio: 0x5b6575, marco: 0x30333b, grosor: 0.02, saliente: 0.03 });
  }
  aleta(8.92, 0.12);

  // ---------- recessed terrace storey ----------
  rejilla(1.4, 17.6, 23.75, 26.05, 11, 1, (a0, a1, b0, b1) => {
    ventana('frente', a0, a1, b0, b1, 1.7, { vidrio: 0x343a43, marco: 0x17181c, grosor: 0.05 });
    ventana('fondo', a0, a1, b0, b1, 15.9, { vidrio: 0x343a43, marco: 0x17181c, grosor: 0.05 });
  });
  rejilla(1.9, 15.7, 23.75, 26.05, 8, 1, (a0, a1, b0, b1) => {
    ventana('izq', a0, a1, b0, b1, 1.2, { vidrio: 0x343a43, marco: 0x17181c, grosor: 0.05 });
    ventana('der', a0, a1, b0, b1, 17.8, { vidrio: 0x343a43, marco: 0x17181c, grosor: 0.05 });
  });
  // dark soffit edge of the top volume
  caja(0.02, 18.98, 26.15, 26.3, -1.18, 17.08, 'metal', 0x202228);

  // ---------- top volume: two floors ----------
  const zt = -1.08;
  juntas(26.3, 26.8, zt, 0x3a3f4a);
  aleta(26.8, zt);
  piso(26.85, 29.2, zt);
  aleta(29.2, zt); aleta(29.85, zt); aleta(30.5, zt);
  juntas(29.2, 30.5, zt, 0x3a3f4a);
  piso(30.5, 32.9, zt);
  aleta(32.9, zt); aleta(33.5, zt);
  juntas(32.9, 33.5, zt, 0x3a3f4a);

  // ---------- parapet and roof ----------
  caja(L, R, 33.6, 34.2, zt, zt + 0.25, 'liso', BANDA);
  caja(L, R, 33.6, 34.2, B - 0.25, B, 'liso', BANDA);
  caja(L, L + 0.25, 33.6, 34.2, zt, B, 'liso', BANDA);
  caja(R - 0.25, R, 33.6, 34.2, zt, B, 'liso', BANDA);
  caja(0, 19, 34.2, 34.3, -1.2, -0.8, 'metal', FIN);
  caja(0, 19, 34.2, 34.3, 16.7, 17.1, 'metal', FIN);
  caja(0, 0.4, 34.2, 34.3, -0.8, 16.7, 'metal', FIN);
  caja(18.6, 19, 34.2, 34.3, -0.8, 16.7, 'metal', FIN);
  techo(0.37, 18.63, -0.83, 16.73, 33.63, 'concreto', 0x85868a);
  caja(6.5, 12.5, 33.6, 36.1, 8.5, 13.5, 'liso', 0x5a5d64);
  caja(6.4, 12.6, 36.1, 36.2, 8.4, 13.6, 'metal', 0x33363c);
  for (let i = 0; i < 6; i++) {
    pano('frente', 7, 9.2, 34.2 + i * 0.25, 34.3 + i * 0.25, 8.48, 'metal', 0x2a2c31);
  }
  ventana('frente', 10.4, 11.4, 33.65, 35.7, 8.5, { vidrio: VOSC, marco: OSC });
  for (let i = 0; i < 3; i++) {
    caja(2.2, 4.2, 33.6, 34.9, 6 + i * 2.6, 7.8 + i * 2.6, 'metal', 0x9a9da1);
    techo(2.5, 3.9, 6.2 + i * 2.6, 7.6 + i * 2.6, 34.92, 'metal', 0x3b3d42);
  }
  caja(14.5, 16.5, 33.6, 34.7, 9, 12, 'metal', 0x92959a);

  // ---------- panel band over the ground floor ----------
  juntas(5.4, 7.0, 1.4, JUNTA);
  pano('frente', L, R, 5.4, 5.46, 1.385, 'metal', FIN);

  // ---------- ground floor ----------
  const GF = 2.0, M = 0x1d2023;
  caja(L, R, 0, 0.14, 0.7, 2.0, 'concreto', 0x64666a);   // entrance platform
  caja(L, R, 0.14, 0.28, 1.15, 2.0, 'concreto', 0x6d6f73);
  // pillars
  caja(5.0, 5.6, 0, 5.4, 1.4, 2.0, 'liso', PANEL);
  caja(15.4, 16.65, 0, 5.4, 1.4, 2.0, 'liso', PANEL);
  caja(L, 0.32, 0, 5.4, 1.4, 2.0, 'liso', PANEL);
  caja(18.7, R, 0, 5.4, 1.4, 2.0, 'liso', PANEL);
  pano('frente', 5.0, 5.6, 2.85, 2.875, 1.385, 'liso', JUNTA);
  pano('frente', 15.4, 16.65, 2.85, 2.875, 1.385, 'liso', JUNTA);

  // cafe with blinds (left)
  const cx = [0.32, 1.4, 2.7, 4.3, 5.0];
  for (let i = 0; i < 4; i++) {
    ventana('frente', cx[i], cx[i + 1], 0.3, 2.82, GF, { vidrio: VOSC, marco: M, grosor: 0.05 });
    ventana('frente', cx[i], cx[i + 1], 2.88, 5.38, GF, { vidrio: VOSC, marco: M, grosor: 0.05 });
    const yb = i === 3 ? 2.95 : 4.05 - (i % 2) * 0.12;
    pano('frente', cx[i] + 0.06, cx[i + 1] - 0.06, yb, 5.32, GF - 0.045, 'liso', 0xb8a36f);
    for (let y = yb + 0.3; y < 5.25; y += 0.3) {
      pano('frente', cx[i] + 0.06, cx[i + 1] - 0.06, y, y + 0.02, GF - 0.053, 'liso', 0xa28d5b);
    }
  }

  // entrance: upper glazing
  const ea = [5.6, 7.1, 8.4], eb = [12.2, 13.4, 14.5, 15.4];
  for (let i = 0; i < 2; i++) {
    ventana('frente', ea[i], ea[i + 1], 3.42, 5.38, GF, { vidrio: 0x4a545c, marco: M, grosor: 0.06 });
  }
  for (let i = 0; i < 3; i++) {
    ventana('frente', eb[i], eb[i + 1], 3.42, 5.38, GF, { vidrio: 0x4a545c, marco: M, grosor: 0.06 });
  }
  // solid panels above the canopy
  caja(8.4, 12.2, 3.35, 5.4, 1.88, 2.0, 'liso', PANEL2);
  pano('frente', 9.66, 9.68, 3.9, 5.4, 1.868, 'liso', JUNTA);
  pano('frente', 10.92, 10.94, 3.9, 5.4, 1.868, 'liso', JUNTA);
  // louvre strip
  pano('frente', 5.6, 15.4, 2.8, 3.42, GF - 0.015, 'metal', M);
  for (let i = 0; i < 5; i++) {
    caja(5.6, 15.4, 2.88 + i * 0.1, 2.92 + i * 0.1, 1.93, 2.0, 'metal', 0x6a6d72);
  }
  for (const x of [7.1, 8.4, 9.6, 12.2, 13.4, 14.5]) {
    caja(x - 0.03, x + 0.03, 2.8, 3.42, 1.9, 2.0, 'metal', M);
  }
  // lower glazing and doors
  const da = [5.6, 6.3, 7.5, 8.7, 9.4];
  for (let i = 0; i < 4; i++) {
    ventana('frente', da[i], da[i + 1], 0.3, 2.8, GF, { vidrio: VOSC, marco: M, grosor: 0.05 });
  }
  ventana('frente', 9.4, 12.1, 0.3, 2.8, GF, { vidrio: 0x24282b, marco: M, grosor: 0.09, saliente: 0.08, nx: 2 });
  caja(10.62, 10.66, 1.0, 1.9, 1.86, 2.0, 'metal', 0xb5b7ba);
  caja(10.84, 10.88, 1.0, 1.9, 1.86, 2.0, 'metal', 0xb5b7ba);
  caja(12.1, 12.35, 0.28, 2.8, 1.9, 2.0, 'metal', M);
  ventana('frente', 12.35, 14.7, 0.3, 2.8, GF, { vidrio: 0x465057, marco: M, grosor: 0.06 });
  ventana('frente', 14.7, 15.4, 0.3, 2.8, GF, { vidrio: VOSC, marco: M, grosor: 0.05 });
  aviso('frente', 12.75, 14.15, 2.45, 2.7, 1.925, 'CARRERA 11', { fondo: 0x465057, tinta: 0xf0f0f0 });
  aviso('frente', 12.75, 14.15, 2.0, 2.45, 1.925, '91-42', { fondo: 0x465057, tinta: 0xf0f0f0 });

  // entrance canopy with its splayed left side
  const c0 = 3.4, c1 = 3.95, cz = -0.7;
  caja(9.5, 15.2, c0, c1, cz, 2.0, 'liso', PANEL);
  cuad([9.5, c0, cz], [8.4, c0, 2.0], [8.4, c1, 2.0], [9.5, c1, cz], 'liso', PANEL);
  cuad([9.5, c1, cz], [9.5, c1, 2.0], [8.95, c1, 2.0], [8.4, c1, 2.0], 'liso', PANEL);
  cuad([9.5, c0, cz], [9.5, c0, 2.0], [8.95, c0, 2.0], [8.4, c0, 2.0], 'liso', PANEL2);
  pano('frente', 9.5, 15.2, c0, c0 + 0.04, cz - 0.012, 'metal', FIN);
  aviso('frente', 11.0, 13.6, c0 + 0.08, c1 - 0.05, cz - 0.015, 'FIC9211', { fondo: PANEL, tinta: 0xd9dadc });

  // right bay: perforated screens above, frosted glass and louvres below
  const sx = [16.65, 17.67, 18.7];
  for (let i = 0; i < 2; i++) {
    const a = sx[i], b = sx[i + 1];
    ventana('frente', a, b, 2.88, 5.38, GF, { vidrio: 0x78857f, marco: M, grosor: 0.07 });
    caja(a + 0.1, b - 0.1, 2.98, 5.3, 1.95, 2.0, 'liso', 0x9ba8a1);
    rejilla(a + 0.13, b - 0.13, 3.02, 5.26, 8, 20, (a0, a1, b0, b1, p, q) => {
      if ((p * 3 + q * 5 + ((p * q) % 4)) % 5 < 3) {
        pano('frente', a0 + 0.022, a1 - 0.022, b0 + 0.025, b1 - 0.025, 1.938, 'liso', 0x3c4643);
      }
    });
  }
  ventana('frente', 16.65, 17.67, 0.3, 2.82, GF, { vidrio: VOSC, marco: M, grosor: 0.07 });
  for (let i = 0; i < 16; i++) {
    caja(16.74, 17.58, 0.45 + i * 0.145, 0.5 + i * 0.145, 1.92, 2.0, 'metal', 0x4a4e50);
  }
  ventana('frente', 17.67, 18.7, 0.3, 2.82, GF, { vidrio: 0x93a09b, marco: M, grosor: 0.07 });

  // sides and back at ground level (inferred)
  for (const cara of ['izq', 'der']) {
    const p = cara === 'izq' ? L : R, s = cara === 'izq' ? -0.012 : 0.012;
    rejilla(2.4, 9.6, 0.4, 5.2, 5, 1, (a0, a1, b0, b1) => {
      ventana(cara, a0, a1, b0, b1, p, { vidrio: VOSC, marco: M, grosor: 0.05, ny: 2 });
    });
    for (let z = 10.8; z < 16.5; z += 1.5) {
      pano(cara, z, z + 0.025, 0, 7.0, p + s, 'liso', JUNTA);
    }
  }
  rejilla(1.0, 12.0, 3.2, 5.0, 6, 1, (a0, a1, b0, b1) => {
    ventana('fondo', a0, a1, b0, b1, B, { vidrio: VOSC, marco: M });
  }, { margenX: 0.15 });
  pano('fondo', 13.2, 17.4, 0, 3.2, B + 0.015, 'metal', 0x5d6065);
  for (let i = 1; i < 10; i++) {
    pano('fondo', 13.2, 17.4, i * 0.32, i * 0.32 + 0.03, B + 0.03, 'metal', 0x3a3c40);
  }
  pano('fondo', 2, 3.1, 0, 2.3, B + 0.015, 'metal', 0x33363b);
}
