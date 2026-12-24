export const medidas = { ancho: 12.3, fondo: 12.1, alto: 9.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x9c5a43, BRD = 0x7c4234, WH = 0xdcdcda, WH2 = 0xe6e5e1, GR = 0x9a9a98;
  const GL = 0x3b4854, GLD = 0x2b333b, MK = 0xd6d5d0, BL = 0xc3c4c4, BLD = 0xa9abac;
  const ZW = 0.2, ZB = 1.7, ZP = 4.5;

  // ---------- volumes ----------
  // ground floor, set back under the white volume
  caja(0, 9.6, 0, 3.7, ZB, 10.3, 'ladrillo', BR);
  caja(9.6, 11.6, 0, 3.7, ZP, 10.3, 'ladrillo', BRD);
  caja(6.25, 11.6, 0, 3.7, 10.3, 11.95, 'ladrillo', BR);
  // upper floors, brick body
  caja(0, 2.8, 3.7, 8.9, ZB, 10.3, 'ladrillo', BR);
  caja(2.8, 11.6, 3.7, 8.9, 2.2, 10.3, 'ladrillo', BR);
  caja(6.25, 11.6, 3.7, 8.9, 10.3, 11.95, 'ladrillo', BR);
  // the lot widens towards the back on the right
  caja(11.6, 11.9, 0, 8.9, 6.2, 11.95, 'ladrillo', BR);
  // projecting white volume
  caja(2.8, 11.6, 3.7, 9.3, ZW, 2.2, 'liso', WH);
  // soffit and entrance ceiling
  caja(2.85, 11.55, 3.64, 3.7, ZW + 0.05, ZB, 'liso', 0xb9b8b4);
  caja(9.6, 11.55, 3.64, 3.7, ZB, ZP, 'liso', 0xb9b8b4);
  // thin metal flashing on the white parapet
  caja(2.8, 11.6, 9.3, 9.36, ZW, ZW + 0.18, 'metal', 0x85888c);
  caja(11.42, 11.6, 9.3, 9.36, ZW + 0.18, 2.2, 'metal', 0x85888c);
  caja(2.8, 2.98, 9.3, 9.36, ZW + 0.18, 2.2, 'metal', 0x85888c);

  // ---------- roof ----------
  techo(0.15, 6.25, 2.2, 10.15, 8.93, 'concreto', 0x8b8780);
  techo(6.25, 11.75, 2.2, 11.8, 8.93, 'concreto', 0x8b8780);
  techo(3.0, 11.4, 0.4, 2.2, 9.32, 'concreto', 0x9b9892);
  caja(0, 2.8, 8.9, 9.1, ZB, ZB + 0.18, 'ladrillo', BRD);
  caja(0, 0.18, 8.9, 9.1, ZB + 0.18, 10.3, 'ladrillo', BRD);
  caja(0.18, 6.25, 8.9, 9.1, 10.12, 10.3, 'ladrillo', BRD);
  caja(6.25, 6.43, 8.9, 9.1, 10.3, 11.95, 'ladrillo', BRD);
  caja(6.43, 11.9, 8.9, 9.1, 11.77, 11.95, 'ladrillo', BRD);
  caja(11.72, 11.9, 8.9, 9.1, 6.2, 11.77, 'ladrillo', BRD);
  caja(11.42, 11.6, 8.9, 9.1, 2.2, 6.2, 'ladrillo', BRD);
  caja(7.6, 9.0, 8.9, 9.3, 6.0, 7.4, 'concreto', 0xa29f98);
  techo(7.75, 8.85, 6.15, 7.25, 9.33, 'vidrio', GL);

  // ---------- corner ribbon windows of the white volume ----------
  const xs = [5.95, 6.4, 8.55, 9.1, 9.7, 11.58];
  const floors = [[4.83, 6.2], [7.4, 8.62]];
  for (let f = 0; f < 2; f++) {
    const y0 = floors[f][0], y1 = floors[f][1];
    for (let i = 0; i < 5; i++) {
      ventana('frente', xs[i], xs[i + 1], y0, y1, ZW,
        {vidrio: i === 2 ? GLD : GL, marco: MK, grosor: 0.055, saliente: 0.06});
    }
    // return of the window around the corner
    ventana('der', ZW + 0.02, 1.5, y0, y1, 11.6,
      {vidrio: GL, marco: MK, grosor: 0.05, saliente: 0.05});
    // sills
    caja(5.9, 11.6, y0 - 0.07, y0, ZW - 0.09, ZW, 'liso', 0xb2b1ad);
    caja(11.6, 11.66, y0 - 0.07, y0, ZW, 1.55, 'liso', 0xb2b1ad);
  }
  // roller blinds on the first upper floor
  const blind = (a0, a1, y0, y1) => {
    const n = Math.max(2, Math.round((y1 - y0) / 0.14));
    const h = (y1 - y0) / n;
    for (let k = 0; k < n; k++) {
      pano('frente', a0, a1, y0 + k * h, y0 + (k + 1) * h, ZW - 0.045, 'liso', k % 2 ? BL : BLD);
    }
  };
  blind(6.02, 6.33, 4.9, 6.13);
  blind(6.47, 8.48, 4.9, 6.13);
  blind(8.62, 9.03, 5.5, 6.13);
  blind(9.17, 9.63, 5.45, 6.13);
  blind(9.77, 11.5, 5.5, 6.13);
  for (let k = 0; k < 8; k++) {
    const h = 1.23 / 8;
    pano('der', 0.3, 1.43, 4.9 + k * h, 4.9 + (k + 1) * h, 11.64, 'liso', k % 2 ? 0xaaa9a5 : 0x979691);
  }

  // small window on the left return of the white volume
  ventana('izq', 0.7, 1.4, 5.0, 6.15, 2.8, {vidrio: GLD, marco: 0x6d7072, grosor: 0.05});

  // ---------- brick strip on the left ----------
  for (let f = 0; f < 2; f++) {
    const y0 = f ? 7.2 : 4.75, y1 = f ? 8.4 : 5.95;
    ventana('frente', 0.95, 1.4, y0, y1, ZB, {vidrio: GL, marco: MK, grosor: 0.06});
    ventana('frente', 1.4, 2.6, y0, y1, ZB, {vidrio: f ? GL : 0x9ba1a4, marco: MK, grosor: 0.06});
    caja(0.92, 2.63, y1, y1 + 0.2, ZB - 0.08, ZB, 'liso', WH2);
    caja(0.92, 2.63, y0 - 0.06, y0, ZB - 0.09, ZB, 'liso', 0xbab8b2);
  }

  // ---------- ground floor ----------
  ventana('frente', 0.6, 3.1, 2.0, 3.3, ZB, {vidrio: GLD, marco: MK, grosor: 0.07, nx: 4});
  caja(0.55, 3.15, 3.3, 3.46, ZB - 0.08, ZB, 'liso', WH2);
  caja(0.55, 3.15, 1.93, 2.0, ZB - 0.1, ZB, 'liso', 0xbab8b2);
  const gx = [4.5, 5.0, 7.1, 7.7, 9.35];
  for (let i = 0; i < 4; i++) {
    ventana('frente', gx[i], gx[i + 1], 1.95, 3.42, ZB, {vidrio: GLD, marco: MK, grosor: 0.06});
  }
  caja(4.45, 9.4, 1.88, 1.95, ZB - 0.1, ZB, 'liso', 0xbab8b2);
  // louvred top light of the last pane
  for (let k = 0; k < 6; k++) {
    pano('frente', 7.77, 9.28, 2.92 + k * 0.073, 2.92 + (k + 1) * 0.073, ZB - 0.045, 'liso', k % 2 ? 0xc6c5c0 : 0x8f8f8c);
  }
  // security bars
  for (let k = 0; k < 11; k++) {
    const x = 5.15 + k * 0.18;
    pano('frente', x, x + 0.025, 2.0, 3.36, ZB - 0.05, 'metal', 0x6c7074);
  }
  for (let k = 0; k < 12; k++) {
    const x = 0.75 + k * 0.19;
    pano('frente', x, x + 0.025, 2.06, 3.24, ZB - 0.05, 'metal', 0x6c7074);
  }
  // wall lantern
  caja(3.72, 3.78, 3.0, 3.06, ZB - 0.25, ZB, 'metal', 0x222222);
  caja(3.64, 3.86, 2.68, 3.02, ZB - 0.36, ZB - 0.14, 'metal', 0x2a2a2a);

  // ---------- covered entrance on the right ----------
  const n = 6;
  for (let i = 0; i < n; i++) {
    caja(9.6, 11.3, 0, (i + 1) * 0.16, 1.0 + i * 0.3, i === n - 1 ? ZP : 1.3 + i * 0.3, 'concreto', 0xa9a49b);
  }
  // brick side wall of the stairs
  caja(11.3, 11.6, 0, 1.15, 1.0, ZP, 'ladrillo', BR);
  caja(11.28, 11.6, 1.15, 1.22, 1.0, ZP, 'concreto', GR);
  // slender white column supporting the overhang
  caja(11.36, 11.58, 1.22, 3.7, 1.85, 2.1, 'liso', 0xc4c6c8);
  // entrance door with white grille and side light
  ventana('frente', 9.75, 10.75, 0.96, 3.2, ZP, {vidrio: GLD, marco: WH2, grosor: 0.09, nx: 4});
  ventana('frente', 10.8, 11.5, 1.75, 3.2, ZP, {vidrio: GLD, marco: WH2, grosor: 0.07, nx: 3, ny: 3});
  // ceiling lamp
  caja(10.85, 11.0, 3.5, 3.64, 1.2, 1.35, 'metal', 0xb08a3c);

  // ---------- back (inferred) ----------
  for (let f = 0; f < 3; f++) {
    const y0 = [1.7, 4.8, 7.3][f], y1 = [3.2, 6.1, 8.5][f];
    ventana('fondo', 0.9, 2.5, y0, y1, 10.3, {vidrio: GL, marco: MK, nx: 2});
    ventana('fondo', 3.6, 5.4, y0, y1, 10.3, {vidrio: GL, marco: MK, nx: 2});
    ventana('fondo', 7.0, 8.8, y0, y1, 11.95, {vidrio: GL, marco: MK, nx: 3});
    ventana('fondo', 9.6, 11.2, y0, y1, 11.95, {vidrio: GL, marco: MK, nx: 2});
  }
  // concrete slab lines on the back
  for (const y of [3.7, 6.5]) {
    caja(0, 6.25, y, y + 0.18, 10.3, 10.34, 'concreto', GR);
    caja(6.25, 11.9, y, y + 0.18, 11.95, 11.99, 'concreto', GR);
  }
}
