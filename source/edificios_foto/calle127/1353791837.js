export const medidas = { ancho: 13.1, fondo: 22.6, alto: 9.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x85776a, LAD2 = 0x7d6250, BLANCO = 0xe4e4df, GRIS = 0x9b9a94;
  const NEGRO = 0x222325, OSCURO = 0x2c2e30, VID = 0x46545c, ZINC = 0x8d8f8d;
  const XM = 6.0;    // boundary between the two modules
  const XP = 11.8;   // right brick pier
  const ZB = 15;     // end of the two-storey volume
  const ZF = 22.4;   // back wall

  // ---------- MASSING ----------
  caja(0, XM, 0, 3.2, 0.5, ZB, 'liso', 0xb9b6ae);
  caja(XM, XP, 0, 3.2, 1.6, ZB, 'liso', 0x34332f);
  caja(XP, 13.1, 0, 3.2, 0, ZB, 'ladrillo', LAD2);
  caja(0, XM, 3.2, 6.3, 0, ZB, 'ladrillo', LAD);
  caja(XM, XP, 3.2, 6.3, 0, ZB, 'liso', BLANCO);
  caja(XP, 13.1, 3.2, 6.3, 0, ZB, 'ladrillo', LAD2);
  // lower rear volume
  caja(0, 13.1, 0, 3.6, ZB, ZF, 'ladrillo', 0x8a6f5e);

  // ---------- PARAPETS AND ROOF ----------
  caja(0, XM, 6.3, 6.9, 0, 0.25, 'ladrillo', LAD);
  caja(XM, XP, 6.3, 6.9, 0, 0.25, 'liso', BLANCO);
  caja(XP, 13.1, 6.3, 7.0, 0, 0.25, 'ladrillo', LAD2);
  caja(0, 0.2, 6.3, 6.9, 0.25, ZB, 'ladrillo', LAD);
  caja(12.9, 13.1, 6.3, 6.9, 0.25, ZB, 'ladrillo', LAD2);
  caja(XM - 0.1, XM + 0.1, 6.3, 6.9, 0.25, ZB, 'ladrillo', LAD);
  caja(0, XM, 6.9, 6.98, 0, 0.3, 'concreto', GRIS);
  caja(XP, 13.1, 7.0, 7.08, 0, 0.3, 'concreto', GRIS);
  inclinado(0.2, XM - 0.1, 6.75, 0.25, 6.36, ZB, 'metal', ZINC);
  inclinado(XM + 0.1, 12.9, 6.75, 0.25, 6.36, ZB, 'metal', 0x969590);
  // translucent roof sheets
  for (let i = 0; i < 4; i++) {
    const x = 1.4 + i * 3.1;
    inclinado(x, x + 0.8, 6.68, 4, 6.47, 11, 'liso', 0xc3cac8);
  }
  // rear low roof
  techo(0, 13.1, ZB, ZF, 3.63, 'metal', ZINC);
  caja(0, 13.1, 3.6, 3.95, ZF - 0.2, ZF, 'concreto', GRIS);
  caja(0, 0.2, 3.6, 3.95, ZB, ZF - 0.2, 'concreto', GRIS);
  caja(12.9, 13.1, 3.6, 3.95, ZB, ZF - 0.2, 'concreto', GRIS);

  // ---------- LEFT MODULE: upper floor ----------
  // white panel band holding two windows, brick to its right
  caja(0.1, 4.5, 3.75, 5.85, -0.08, 0, 'liso', BLANCO);
  ventana('frente', 0.35, 1.95, 4.05, 5.65, -0.08, {vidrio: VID, marco: 0xf2f2ee, grosor: 0.08, nx: 3, ny: 1});
  ventana('frente', 2.65, 4.3, 4.05, 5.65, -0.08, {vidrio: VID, marco: 0xf2f2ee, grosor: 0.08, nx: 3, ny: 1});
  caja(0.1, 4.5, 3.65, 3.77, -0.16, 0, 'concreto', 0xc9c7c0);
  // slab edge
  caja(0, XM, 3.05, 3.3, -0.1, 0.5, 'concreto', 0xb4b1a9);

  // ---------- LEFT MODULE: ground floor ----------
  caja(0, 0.3, 0, 3.05, 0, 0.5, 'liso', BLANCO);
  caja(2.85, 3.1, 0, 3.05, 0, 0.5, 'liso', BLANCO);
  caja(5.7, XM, 0, 3.05, 0, 0.5, 'ladrillo', LAD);
  caja(0.3, 2.85, 2.5, 3.05, 0.25, 0.5, 'liso', 0xd6d5cf);
  caja(3.1, 5.7, 2.5, 3.05, 0.25, 0.5, 'liso', 0xd6d5cf);
  // shop window with door
  caja(0.3, 1.8, 0, 0.45, 0.4, 0.5, 'liso', 0x77756f);
  ventana('frente', 0.35, 1.75, 0.5, 2.45, 0.5, {vidrio: 0x333d42, marco: 0xe8e8e4, nx: 2, ny: 1});
  ventana('frente', 1.85, 2.8, 0.05, 2.45, 0.5, {vidrio: 0x333d42, marco: 0xe8e8e4, nx: 1, ny: 2});
  // second bay: glazed front with bars
  ventana('frente', 3.15, 4.65, 0.05, 2.45, 0.5, {vidrio: 0x2f383d, marco: 0x3a3c3e, nx: 3, ny: 2});
  ventana('frente', 4.7, 5.65, 0.05, 2.45, 0.5, {vidrio: 0x2f383d, marco: 0x3a3c3e, nx: 1, ny: 2});

  // ---------- RIGHT MODULE: upper floor ----------
  // blue sign between the window groups
  ventana('frente', 6.2, 7.75, 3.95, 5.4, 0, {vidrio: VID, marco: 0xf4f4f0, grosor: 0.08, nx: 3, ny: 2});
  ventana('frente', 8.75, 11.65, 3.95, 5.4, 0, {vidrio: VID, marco: 0xf4f4f0, grosor: 0.08, nx: 6, ny: 2});
  caja(7.85, 8.65, 3.95, 5.3, -0.12, 0, 'liso', 0x2f78b7);
  pano('frente', 7.92, 8.58, 4.7, 5.2, -0.15, 'liso', 0xdfe9ef);
  cuad([7.95, 4.05, -0.15], [8.55, 4.05, -0.15], [8.55, 4.55, -0.15], [7.95, 4.25, -0.15], 'liso', 0x79b7dc);
  caja(XM, XP, 3.72, 3.84, -0.1, 0, 'liso', 0xd2d2cc);
  // large fascia signs forming the skyline
  caja(XM + 0.05, 8.3, 5.6, 7.1, -0.2, 0, 'liso', 0x78b3bd);
  pano('frente', XM + 0.12, 8.23, 5.67, 7.03, -0.23, 'liso', 0x8cc3cb);
  pano('frente', XM + 0.35, 8.0, 6.45, 6.75, -0.26, 'liso', 0xe4eeee);
  pano('frente', XM + 0.35, 7.5, 6.05, 6.2, -0.26, 'liso', 0x3d7f94);
  caja(8.3, XP, 5.6, 7.25, -0.24, 0, 'liso', 0x4d8a45);
  aviso('frente', 8.38, 10.5, 5.7, 7.15, -0.27, 'Consao', {fondo: 0x5b9a62, tinta: 0xf3f6ee});
  pano('frente', 10.5, 11.72, 5.7, 7.15, -0.27, 'liso', 0x6fa945);
  pano('frente', 10.65, 11.55, 6.5, 6.62, -0.3, 'liso', 0xe6efd8);
  pano('frente', 10.65, 11.35, 6.2, 6.3, -0.3, 'liso', 0xe6efd8);
  // sign back bracing on the roof
  for (let i = 0; i < 4; i++) {
    const x = 6.6 + i * 1.5;
    caja(x, x + 0.06, 6.9, 7.05, -0.05, 0.25, 'metal', 0x6a6c6c);
  }

  // ---------- RIGHT MODULE: black canopy and open workshop ----------
  caja(XM, XP + 0.2, 2.95, 3.5, -0.75, 0, 'liso', NEGRO);
  aviso('frente', XM + 0.15, XP + 0.05, 3.02, 3.43, -0.78, 'REPUESTOS Y ACCESORIOS', {fondo: NEGRO, tinta: 0xe8e8e4});
  inclinado(XM, XP + 0.2, 3.5, -0.75, 3.68, 0, 'metal', 0x3b3d3f);
  caja(XM, XM + 0.25, 0, 3.2, 0, 1.6, 'liso', 0xcfcdc6);
  caja(XM + 0.25, XP, 2.75, 3.2, 0, 0.2, 'metal', 0x4a4c4e);
  // recessed workshop front
  ventana('frente', 6.4, 8.3, 0.7, 2.5, 1.6, {vidrio: 0x20272b, marco: 0x4b4d4e, nx: 3, ny: 1});
  pano('frente', 8.5, 11.6, 0.02, 2.7, 1.56, 'liso', 0x191a1b);
  for (let i = 0; i < 5; i++) {
    caja(8.5, 11.6, 2.0 + i * 0.15, 2.05 + i * 0.15, 1.5, 1.6, 'metal', 0x55585a);
  }
  // red/orange sign on the brick pier
  caja(12.05, 12.95, 3.65, 4.25, -0.15, 0, 'liso', 0xc8482f);
  pano('frente', 12.15, 12.85, 3.88, 4.02, -0.18, 'liso', 0xf0e6dc);
  // service door in the pier
  caja(12.05, 12.9, 0, 2.2, -0.05, 0, 'metal', 0x55504a);
  // brick pier floor band
  caja(XP + 0.2, 13.1, 3.1, 3.3, -0.05, 0, 'concreto', GRIS);

  // ---------- ROOFTOP: black water tanks, antenna ----------
  caja(0.6, 4.0, 6.3, 6.95, 1.3, 2.7, 'concreto', GRIS);
  for (let i = 0; i < 3; i++) {
    const x = 0.7 + i * 1.1;
    caja(x, x + 0.9, 6.95, 7.65, 1.65, 2.35, 'liso', 0x1d1f21);
    caja(x + 0.1, x + 0.8, 6.95, 7.65, 1.55, 2.45, 'liso', 0x1d1f21);
    caja(x + 0.2, x + 0.7, 7.65, 7.8, 1.75, 2.25, 'liso', 0x292b2d);
  }
  caja(10.9, 10.96, 6.3, 9.7, 3, 3.06, 'metal', 0x8a8c8e);
  caja(10.5, 11.36, 9.35, 9.39, 3, 3.06, 'metal', 0x8a8c8e);
  caja(10.65, 11.21, 9.05, 9.09, 3, 3.06, 'metal', 0x8a8c8e);
  // satellite dish
  caja(9.9, 9.95, 6.3, 7.4, 2, 2.05, 'metal', 0x777a7c);
  cuad([9.6, 7.25, 1.98], [10.25, 7.25, 1.98], [10.25, 7.8, 2.12], [9.6, 7.8, 2.12], 'metal', 0xb9bcbd);

  // ---------- BACK ----------
  rejilla(0.8, 12.3, 4.4, 5.7, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: VID, marco: 0xdcdcd6, nx: 2, ny: 1});
  }, {margenX: 0.5, margenY: 0.05});
  ventana('fondo', 1.2, 3.2, 1.2, 2.5, ZF, {vidrio: VID, marco: 0xdcdcd6, nx: 2, ny: 1});
  ventana('fondo', 9.6, 11.6, 1.2, 2.5, ZF, {vidrio: VID, marco: 0xdcdcd6, nx: 2, ny: 1});
  caja(5.9, 6.9, 0, 2.2, ZF, ZF + 0.06, 'metal', 0x5b5e60);
}
