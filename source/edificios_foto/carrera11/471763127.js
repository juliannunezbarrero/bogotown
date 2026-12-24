export const medidas = { ancho: 29.4, fondo: 19.0, alto: 22.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xe4e2dc, BL2 = 0xcfccc4, LAD = 0xa9633f, LAD2 = 0x8f5134;
  const GRIS = 0x8d8b86, VID = 0x46525a, VBR = 0x5d4f45, CORT = 0x8f9a9e, OSC = 0x35332f;
  const Y = [0, 3.2, 6.0, 8.8, 11.6, 14.4, 17.2, 20.0];

  // ---------- rear brick body, up to the penthouse level ----------
  caja(0, 29.4, 0, 17.2, 5.5, 16.1, 'ladrillo', LAD);
  caja(8.4, 28.4, 0, 17.2, 16.1, 18.9, 'ladrillo', LAD);

  // ---------- ground floor, recessed ----------
  const segs = [
    { x0: 0, x1: 9, z: 3.6 },
    { x0: 9, x1: 18, z: 2.2 },
    { x0: 18, x1: 28.4, z: 0.15 }
  ];
  caja(0, 9, 0, 3.2, 4.6, 5.5, 'concreto', GRIS);
  caja(9, 18, 0, 3.2, 3.6, 5.5, 'concreto', GRIS);
  caja(18, 28.4, 0, 3.2, 1.8, 5.5, 'concreto', GRIS);
  // windows, entrance and garage
  rejilla(0.5, 8.7, 0.8, 2.7, 3, 1, (a, b, c, d) => {
    ventana('frente', a, b, c, d, 4.6, { vidrio: VID, marco: OSC, nx: 2 });
  }, { margenX: 0.15, margenY: 0 });
  ventana('frente', 9.5, 11.8, 0.8, 2.7, 3.6, { vidrio: VID, marco: OSC, nx: 2 });
  ventana('frente', 12.4, 15.0, 0.05, 2.7, 3.6, { vidrio: VID, marco: OSC, nx: 3 });
  ventana('frente', 15.5, 17.7, 0.8, 2.7, 3.6, { vidrio: VID, marco: OSC, nx: 2 });
  caja(12.1, 15.3, 2.75, 2.95, 1.9, 3.6, 'concreto', BL2);
  caja(12.1, 15.3, 0, 0.12, 2.4, 3.6, 'concreto', 0x9a978f);
  ventana('frente', 18.5, 21.6, 0.8, 2.7, 1.8, { vidrio: VBR, marco: OSC, nx: 3 });
  caja(22.4, 27.6, 0, 2.6, 1.7, 1.8, 'metal', 0x5b5a57);
  for (let i = 1; i < 6; i++) {
    caja(22.4, 27.6, i * 0.43, i * 0.43 + 0.04, 1.66, 1.7, 'metal', 0x3f3e3c);
  }
  // columns carrying the projecting floors
  [[0.0, 3.7], [8.55, 3.7], [9.05, 2.3], [17.5, 2.3], [18.05, 0.3], [21.8, 0.3], [27.95, 0.3]].forEach(c => {
    caja(c[0], c[0] + 0.45, 0, 3.2, c[1], c[1] + 0.45, 'concreto', BL2);
  });
  // low front planters
  caja(0.5, 8.5, 0, 0.75, 3.75, 4.6, 'concreto', 0x9b978c);
  caja(0.6, 8.4, 0.75, 1.0, 3.85, 4.5, 'liso', 0x4d6335);
  caja(18.5, 21.7, 0, 0.75, 0.9, 1.8, 'concreto', 0x9b978c);
  caja(18.6, 21.6, 0.75, 1.0, 1.0, 1.7, 'liso', 0x4d6335);

  // ---------- white storeys: spandrel, recessed ribbon window, slab ----------
  function planta(x0, x1, y0, y1, z, partes, vid) {
    const w = z + 0.4;
    caja(x0, x1, y0, y1, w, 5.5, 'liso', BL);
    caja(x0, x1, y0, y0 + 0.98, z, w, 'liso', BL);
    caja(x0, x1, y1 - 0.32, y1, z, w, 'liso', BL);
    // thin projecting sill
    caja(x0, x1, y0 + 0.98, y0 + 1.06, z - 0.08, w, 'concreto', BL2);
    // end piers
    caja(x0, x0 + 0.35, y0 + 1.06, y1 - 0.32, z, w, 'liso', BL);
    caja(x1 - 0.35, x1, y0 + 1.06, y1 - 0.32, z, w, 'liso', BL);
    const a = x0 + 0.4, b = x1 - 0.4, s = (b - a) / partes;
    for (let i = 0; i < partes; i++) {
      ventana('frente', a + i * s, a + (i + 1) * s, y0 + 1.08, y1 - 0.34, w,
        { vidrio: i % 3 === 1 ? CORT : vid, marco: 0x6b6964, grosor: 0.06, nx: 2 });
    }
  }
  for (let f = 1; f <= 5; f++) {
    planta(segs[0].x0, segs[0].x1, Y[f], Y[f + 1], segs[0].z, 3, VID);
    planta(segs[1].x0, segs[1].x1, Y[f], Y[f + 1], f <= 2 ? 1.7 : 2.2, 3, VID);
    if (f <= 4) {
      planta(18, 28.4, Y[f], Y[f + 1], f <= 2 ? 0.15 : 1.2, 4, f <= 2 ? VBR : VID);
    }
  }
  // fifth floor on the right, set back behind a terrace
  planta(18, 28.4, Y[5], Y[6], 3.9, 4, VID);
  caja(18, 28.4, 14.4, 14.85, 1.2, 1.4, 'liso', BL);
  caja(18, 18.2, 14.4, 14.85, 1.4, 2.6, 'liso', BL);
  caja(28.2, 28.4, 14.4, 14.85, 1.4, 3.9, 'liso', BL);
  baranda('frente', 18.1, 28.3, 14.85, 1.3, { alto: 0.55, color: 0x77756f, vidrio: 0x9fb0b5 });
  techo(18.2, 28.2, 1.4, 3.9, 14.42, 'concreto', 0xa39c90);

  // slab edges and white cornice over the fifth floor
  caja(0, 9, 17.2, 17.55, 3.45, 3.75, 'liso', BL);
  caja(9, 18, 17.2, 17.55, 2.05, 2.35, 'liso', BL);
  caja(18, 28.4, 17.2, 17.55, 3.75, 4.05, 'liso', BL);
  caja(9, 9.25, 17.2, 17.55, 2.35, 3.75, 'liso', BL);
  caja(17.75, 18, 17.2, 17.55, 2.35, 4.05, 'liso', BL);
  caja(0, 0.25, 17.2, 17.55, 3.75, 5.2, 'liso', BL);
  baranda('frente', 9.1, 17.9, 17.55, 2.2, { alto: 0.55, color: 0x77756f, vidrio: 0x9fb0b5 });
  techo(0.25, 9, 3.75, 5.2, 17.22, 'concreto', 0xa39c90);
  techo(9.25, 17.75, 2.35, 5.2, 17.22, 'concreto', 0xa39c90);
  techo(18, 28.4, 4.05, 5.2, 17.22, 'concreto', 0xa39c90);

  // ---------- brick penthouse ----------
  caja(0, 28.4, 17.2, 20, 5.2, 16.1, 'ladrillo', LAD);
  caja(8.4, 28.4, 17.2, 20, 16.1, 18.4, 'ladrillo', LAD);
  [[1.6, 4.4], [5.4, 8.2], [10, 13.2], [14, 17.2], [19, 22.6], [23.8, 27.4]].forEach(v => {
    ventana('frente', v[0], v[1], 17.5, 19.4, 5.2, { vidrio: VID, marco: BL, nx: 3 });
  });
  // parapet with white coping
  caja(0, 28.4, 20, 20.35, 5.1, 5.35, 'liso', BL);
  caja(0, 0.25, 20, 20.35, 5.35, 16.1, 'liso', BL);
  caja(28.15, 28.4, 20, 20.35, 5.35, 18.4, 'liso', BL);
  caja(0, 8.4, 20, 20.35, 15.85, 16.1, 'liso', BL);
  caja(8.4, 28.15, 20, 20.35, 18.15, 18.4, 'liso', BL);
  caja(8.4, 8.65, 20, 20.35, 16.1, 18.15, 'liso', BL);
  techo(0.25, 28.15, 5.35, 15.85, 20.03, 'concreto', 0x99948a);
  techo(8.65, 28.15, 15.85, 18.15, 20.03, 'concreto', 0x99948a);
  // concave white parapet at the upper left corner
  for (let i = 0; i < 10; i++) {
    const t = (i + 0.5) / 10;
    const h = 0.35 + 1.25 * (1 - Math.sqrt(1 - (1 - t) * (1 - t)));
    caja(i * 0.3, (i + 1) * 0.3, 20, 20 + h, 5.1, 5.35, 'liso', BL);
  }
  // rooftop railing, skylight, stair core and services
  baranda('frente', 3.2, 17.8, 20.35, 5.22, { alto: 0.8, color: 0x6c6d6b, vidrio: 0x9fb0b5 });
  caja(5, 11, 20, 20.9, 8, 11.2, 'liso', BL);
  inclinado(5, 11, 20.9, 8, 21.7, 11.2, 'vidrio', 0x7d9198);
  cuad([5, 20.9, 11.2], [11, 20.9, 11.2], [11, 21.7, 11.2], [5, 21.7, 11.2], 'liso', BL);
  cuad([5, 20.9, 8], [5, 20.9, 11.2], [5, 21.7, 11.2], [5, 20.9, 8], 'liso', BL);
  cuad([11, 20.9, 8], [11, 20.9, 11.2], [11, 21.7, 11.2], [11, 20.9, 8], 'liso', BL);
  caja(14, 19, 20, 22.05, 10, 14.5, 'ladrillo', LAD);
  caja(13.9, 19.1, 22.05, 22.2, 9.9, 14.6, 'concreto', BL2);
  ventana('izq', 11.4, 12.4, 20.1, 21.8, 14, { vidrio: VID, marco: OSC });
  caja(23, 25.2, 20, 21.1, 13, 15, 'metal', 0x8b8d8c);

  // ---------- left side: brick wall with a few white-framed windows ----------
  for (let f = 1; f <= 6; f++) {
    const y = Y[f];
    ventana('izq', 7.0, 8.7, y + 0.95, y + 2.3, 0, { vidrio: VID, marco: BL, grosor: 0.1, nx: 2 });
    ventana('izq', 11.8, 13.9, y + 0.95, y + 2.3, 0, { vidrio: VID, marco: BL, grosor: 0.1, nx: 2 });
  }

  // ---------- right side: mostly blank brick wall ----------
  for (let f = 1; f <= 5; f++) {
    const y = Y[f];
    ventana('der', 9.6, 11.0, y + 1.0, y + 2.2, 29.4, { vidrio: VID, marco: BL2, nx: 2 });
  }
  caja(28.4, 29.4, 17.2, 17.4, 5.5, 16.1, 'liso', BL2);

  // ---------- back ----------
  for (let f = 0; f <= 6; f++) {
    const y = Y[f], zf = f === 6 ? 18.4 : 18.9;
    rejilla(9, 27.8, y + 0.95, y + 2.35, 5, 1, (a, b, c, d) => {
      ventana('fondo', a, b, c, d, zf, { vidrio: VID, marco: BL2, nx: 2 });
    }, { margenX: 0.6, margenY: 0 });
    rejilla(0.6, 7.8, y + 0.95, y + 2.35, 2, 1, (a, b, c, d) => {
      ventana('fondo', a, b, c, d, 16.1, { vidrio: VID, marco: BL2, nx: 2 });
    }, { margenX: 0.6, margenY: 0 });
    if (f > 0) {
      pano('fondo', 8.4, 28.4, y - 0.1, y + 0.1, zf + 0.02, 'concreto', LAD2);
      pano('fondo', 0, 8.4, y - 0.1, y + 0.1, 16.12, 'concreto', LAD2);
    }
  }
}
