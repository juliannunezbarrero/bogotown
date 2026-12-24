export const medidas = { ancho: 16.4, fondo: 23.4, alto: 12.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xe6e8ea, BL2 = 0xd6d9dc, FAS = 0xdfe2e5, SOF = 0xbfc3c6;
  const LAD = 0x9a6248, LAD2 = 0x84513c, NEG = 0x202225, VID = 0x3c474f, MAR = 0x2b2826, REJ = 0xc9cbc8;
  const Y0 = 2.7, YE = 10.95, YT = 11.6;
  const sills = [4.2, 6.85, 9.45], H = 1.42;
  const soffit = (x0, x1, z0, z1, y, c) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', c);

  // ---------- Ground floor (set back under the white volume) ----------
  caja(0.05, 14.9, 0, Y0, 0.7, 7.3, 'ladrillo', LAD);
  caja(0.05, 12.5, 0, Y0, 7.3, 11.2, 'ladrillo', LAD2);
  caja(0.05, 14.0, 0, Y0, 11.2, 12.7, 'ladrillo', LAD);
  caja(4.25, 14.0, 0, Y0, 12.7, 15.7, 'ladrillo', LAD);
  caja(0.1, 14.0, 0, Y0, 15.7, 18.7, 'ladrillo', LAD);
  caja(4.05, 14.1, 0, Y0, 18.7, 23.0, 'concreto', BL2);

  // ---------- Upper white volume, three storeys ----------
  caja(0.05, 15.6, Y0, YE, 0, 6.5, 'liso', BL);
  caja(0.05, 15.3, Y0, YE, 6.5, 12.7, 'liso', BL);
  caja(4.25, 15.3, Y0, YE, 12.7, 15.7, 'liso', BL);
  caja(0.1, 15.3, Y0, YE, 15.7, 18.7, 'liso', BL);
  caja(14.1, 15.3, Y0, YE, 18.7, 19.5, 'liso', BL);
  caja(4.05, 14.1, Y0, YE, 18.7, 23.0, 'liso', BL);
  // soffits of the overhang
  soffit(0.05, 15.6, 0, 0.7, Y0, SOF);
  soffit(14.9, 15.6, 0.7, 6.5, Y0, SOF);
  soffit(14.9, 15.3, 6.5, 7.3, Y0, SOF);
  soffit(12.5, 15.3, 7.3, 11.2, Y0, SOF);
  soffit(14.0, 15.3, 11.2, 19.5, Y0, SOF);

  // ---------- Roof slab with deep projecting fascia ----------
  caja(0, 16.2, YE, YT, -0.6, 12.7, 'liso', FAS);
  caja(4.25, 16.2, YE, YT, 12.7, 15.7, 'liso', FAS);
  caja(0.1, 16.2, YE, YT, 15.7, 18.7, 'liso', FAS);
  caja(14.1, 16.2, YE, YT, 18.7, 19.7, 'liso', FAS);
  caja(4.05, 14.1, YE, YT, 18.7, 23.1, 'liso', FAS);
  soffit(0, 16.2, -0.6, 0, YE, SOF);
  soffit(15.6, 16.2, 0, 6.5, YE, SOF);
  soffit(15.3, 16.2, 6.5, 19.7, YE, SOF);
  // vertical ribbing and metal cap of the fascia
  for (let i = 1; i < 54; i++) pano('frente', i * 0.3, i * 0.3 + 0.025, YE + 0.03, YT - 0.08, -0.61, 'liso', 0xb9bdc1);
  for (let i = 0; i < 67; i++) pano('der', -0.4 + i * 0.3, -0.375 + i * 0.3, YE + 0.03, YT - 0.08, 16.21, 'liso', 0xb9bdc1);
  caja(0, 16.24, YT, YT + 0.07, -0.64, -0.5, 'metal', 0xa9adb0);
  caja(16.1, 16.24, YT, YT + 0.07, -0.5, 19.7, 'metal', 0xa9adb0);
  // roof finish and discreet stair head, set well back
  techo(0.15, 16.05, -0.45, 12.6, YT + 0.02, 'concreto', 0x8f8f8b);
  techo(4.35, 16.05, 12.6, 18.6, YT + 0.02, 'concreto', 0x8f8f8b);
  techo(4.15, 14.0, 18.6, 23.0, YT + 0.02, 'concreto', 0x8f8f8b);
  caja(6.6, 9.6, YT, 12.8, 11.4, 14.6, 'liso', BL2);
  techo(6.6, 9.6, 11.4, 14.6, 12.82, 'concreto', 0x85857f);
  caja(8.0, 8.8, YT, 12.6 - 0.9 + 0.8, 14.6, 14.65, 'metal', 0x6d7072);

  // ---------- Main facade: upper windows ----------
  const frente = [[0.7, 3.2, 3], [3.9, 5.0, 2], [5.9, 8.9, 4], [11.2, 14.4, 3]];
  for (let f = 0; f < 3; f++) {
    const s = sills[f];
    for (const [a0, a1, nx] of frente) {
      ventana('frente', a0, a1, s, s + H, 0, { vidrio: VID, marco: MAR, nx, ny: 1, grosor: 0.06 });
      caja(a0 - 0.15, a1 + 0.15, s - 0.2, s - 0.02, -0.3, 0, 'liso', BL);
      soffit(a0 - 0.15, a1 + 0.15, -0.3, 0, s - 0.2, SOF);
    }
  }
  // diamond security grilles on the first upper floor
  const rombos = (a0, a1, y0, y1, nx, ny, z, c) => {
    const t = 0.022;
    rejilla(a0, a1, y0, y1, nx, ny, (u0, u1, v0, v1) => {
      cuad([u0, v0 - t, z], [u1, v1 - t, z], [u1, v1 + t, z], [u0, v0 + t, z], 'liso', c);
      cuad([u0, v1 - t, z], [u1, v0 - t, z], [u1, v0 + t, z], [u0, v1 + t, z], 'liso', c);
    }, { margenX: 0, margenY: 0 });
  };
  rombos(0.75, 3.15, 4.26, 5.56, 6, 3, -0.055, REJ);
  rombos(3.95, 4.95, 4.26, 5.56, 3, 3, -0.055, REJ);
  rombos(5.95, 8.85, 4.26, 5.56, 8, 3, -0.055, REJ);

  // ---------- Main facade: ground floor ----------
  const G = 0.7;
  // left barred window
  ventana('frente', 0.25, 1.7, 0.65, 2.45, G, { vidrio: VID, marco: REJ, nx: 2, ny: 1 });
  rombos(0.3, 1.65, 0.7, 2.4, 4, 5, G - 0.055, REJ);
  // small sign plates (lettering not legible)
  caja(2.0, 2.65, 2.15, 2.55, G - 0.06, G, 'liso', 0x2d3034);
  caja(2.75, 3.35, 2.15, 2.55, G - 0.06, G, 'liso', 0x9ea6ad);
  // shop entrance
  pano('frente', 3.5, 7.2, 0, 2.6, G - 0.01, 'liso', 0xb9bab6);
  ventana('frente', 3.6, 4.55, 0.35, 2.5, G - 0.01, { vidrio: 0x55636a, marco: REJ, nx: 1, ny: 1 });
  pano('frente', 3.8, 4.3, 1.2, 1.95, G - 0.05, 'liso', 0xd8dad6);
  ventana('frente', 4.65, 6.25, 0.03, 2.5, G - 0.01, { vidrio: 0x20262b, marco: NEG, nx: 2, ny: 1 });
  ventana('frente', 6.35, 7.1, 0.35, 2.5, G - 0.01, { vidrio: 0x55636a, marco: REJ, nx: 1, ny: 1 });
  rombos(6.4, 7.05, 0.45, 2.45, 2, 6, G - 0.065, REJ);
  pano('frente', 6.5, 6.95, 1.2, 1.8, G - 0.075, 'liso', 0xd8dad6);
  caja(3.5, 7.2, 0, 0.06, G - 0.35, G, 'concreto', 0x8d8b86);
  // black garage door with vertical slats
  caja(8.9, 12.6, 0, 2.68, G - 0.05, G, 'metal', NEG);
  for (let i = 1; i < 19; i++) pano('frente', 8.9 + i * 0.195, 8.925 + i * 0.195, 0.05, 2.6, G - 0.06, 'liso', 0x3a3d41);
  pano('frente', 10.73, 10.78, 0.05, 2.65, G - 0.065, 'liso', 0x0d0e10);

  // ---------- Right side facade: upper floors ----------
  const P1 = 15.6, P2 = 15.3;
  for (let f = 0; f < 3; f++) {
    const s = sills[f];
    // wide window with heavy projecting ledge
    ventana('der', 1.8, 5.5, s, s + H, P1, { vidrio: VID, marco: MAR, nx: 4, ny: 1, grosor: 0.06 });
    caja(P1, P1 + 0.38, s - 0.24, s - 0.02, 1.6, 5.7, 'liso', BL);
    soffit(P1, P1 + 0.38, 1.6, 5.7, s - 0.24, SOF);
    // medium window
    ventana('der', 7.4, 9.6, s, s + H - 0.05, P2, { vidrio: VID, marco: MAR, nx: 3, ny: 1, grosor: 0.06 });
    caja(P2, P2 + 0.2, s - 0.16, s - 0.02, 7.3, 9.7, 'liso', BL);
    // small rear window
    ventana('der', 15.9, 17.7, s, s + H - 0.05, P2, { vidrio: VID, marco: MAR, nx: 2, ny: 1, grosor: 0.06 });
    caja(P2, P2 + 0.2, s - 0.16, s - 0.02, 15.8, 17.8, 'liso', BL);
    // balcony bay
    const yb = s - 0.75;
    ventana('der', 10.8, 14.7, yb + 0.05, s + H, P2, { vidrio: 0x2f383e, marco: MAR, nx: 4, ny: 1 });
    const px = f === 0 ? 15.75 : 16.1;
    const h = f === 0 ? 0.22 : 0.42;
    caja(P2, px, yb - h + 0.02, yb + 0.02, 10.5, 15.0, 'liso', BL);
    soffit(P2, px, 10.5, 15.0, yb - h + 0.02, SOF);
    baranda('der', 10.55, 14.95, yb + 0.02, px - 0.06, { alto: 0.85, color: 0x2e2e2e, cada: 0.16 });
    if (f > 0) {
      baranda('frente', P2, px - 0.06, yb + 0.02, 10.55, { alto: 0.85, color: 0x2e2e2e, cada: 0.16 });
      baranda('fondo', P2, px - 0.06, yb + 0.02, 14.95, { alto: 0.85, color: 0x2e2e2e, cada: 0.16 });
      // planter boxes along the balcony edge
      caja(px - 0.36, px - 0.1, yb + 0.02, yb + 0.32, 10.8, 14.7, 'liso', 0x8a5a43);
      for (let i = 0; i < 8; i++) {
        const z = 10.85 + i * 0.48;
        caja(px - 0.38, px - 0.08, yb + 0.3, yb + 0.55 + ((i * 3) % 5) * 0.09, z, z + 0.42, 'liso', i % 2 ? 0x4d6137 : 0x5d7042);
      }
    }
  }
  // rainwater pipe at the step in the wall
  caja(P2, P2 + 0.09, Y0, YE, 6.55, 6.64, 'liso', BL2);
  // house number plate on the corner
  caja(P1, P1 + 0.03, 2.95, 3.3, 0.35, 0.95, 'liso', 0x24282c);

  // ---------- Right side facade: ground floor ----------
  ventana('der', 1.2, 5.3, 0.6, 2.62, 14.9, { vidrio: 0x7d8688, marco: REJ, nx: 4, ny: 1 });
  for (let i = 1; i < 26; i++) pano('der', 1.2 + i * 0.158, 1.22 + i * 0.158, 0.65, 2.58, 14.97, 'liso', REJ);
  for (let j = 1; j < 4; j++) pano('der', 1.25, 5.25, 0.6 + j * 0.5, 0.625 + j * 0.5, 14.975, 'liso', REJ);
  caja(14.9, 15.0, 0.5, 0.6, 1.1, 5.4, 'concreto', 0xa39c92);
  // recessed residential entrance
  caja(12.5, 15.1, 0, 0.14, 7.3, 11.2, 'concreto', 0x8b8781);
  ventana('der', 7.8, 10.2, 0.16, 2.5, 12.5, { vidrio: 0x23292d, marco: MAR, nx: 3, ny: 1 });
  // brick piers with dark brown panels between them
  for (const z of [11.2, 13.7, 16.2, 18.2]) caja(14.0, 14.9, 0, Y0, z, z + 0.5, 'ladrillo', LAD);
  for (const z of [11.7, 14.2, 16.7]) {
    const z1 = z === 16.7 ? 18.2 : z + 2.0;
    pano('der', z, z1, 0, Y0, 14.02, 'liso', 0x5b3527);
    for (let k = 1; k < 5; k++) {
      const q = z + (z1 - z) * k / 5;
      pano('der', q, q + 0.04, 0.05, 2.6, 14.03, 'liso', 0x3d231a);
    }
  }

  // ---------- Rear facade and side light well (inferred) ----------
  for (let f = 0; f < 3; f++) {
    const s = sills[f];
    for (const [a0, a1] of [[4.9, 7.1], [8.0, 9.4], [10.6, 13.2]]) {
      ventana('fondo', a0, a1, s, s + H - 0.1, 23.0, { vidrio: VID, marco: MAR, nx: 2, ny: 1 });
    }
    ventana('fondo', 1.1, 3.0, s, s + H - 0.1, 18.7, { vidrio: VID, marco: MAR, nx: 2, ny: 1 });
    ventana('izq', 13.3, 15.1, s, s + H - 0.1, 4.25, { vidrio: VID, marco: MAR, nx: 2, ny: 1 });
    ventana('fondo', 1.4, 3.0, s, s + H - 0.1, 12.7, { vidrio: VID, marco: MAR, nx: 2, ny: 1 });
    ventana('izq', 20.0, 21.8, s, s + H - 0.1, 4.05, { vidrio: VID, marco: MAR, nx: 2, ny: 1 });
  }
  ventana('fondo', 5.0, 7.0, 0.9, 2.2, 23.0, { vidrio: VID, marco: MAR, nx: 2, ny: 1 });
  ventana('fondo', 10.6, 13.0, 0.9, 2.2, 23.0, { vidrio: VID, marco: MAR, nx: 2, ny: 1 });
  caja(8.2, 9.2, 0, 2.15, 23.0, 23.05, 'metal', 0x4a4d50);
}
