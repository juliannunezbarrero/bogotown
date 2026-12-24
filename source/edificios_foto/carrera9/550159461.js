export const medidas = { ancho: 10.6, fondo: 13.5, alto: 7.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe9e9e7, SOFITO = 0xdedfdd, TEAL = 0x1f414b, TEAL2 = 0x2a4c55;
  const MADERA = 0x4b302a, MADERA2 = 0x2f1d1a, MARCO = 0x8d9698, OSCURO = 0x3a4042;
  const ESMERIL = 0xa3bfc1, VID = 0x52666c, VIDCLARO = 0x8fa5aa, JUNTA = 0xb9bbba, GRIS = 0xa8a9a5;

  // ---------- Volumes ----------
  // left wing (set back) and main corner block
  caja(0, 5.0, 0, 5.15, 1.5, 12.9, 'liso', BLANCO);
  caja(5.0, 9.7, 0, 5.45, 0.9, 12.9, 'liso', BLANCO);
  // tall pillar between both volumes
  caja(4.6, 5.4, 0, 7.5, 0.7, 1.8, 'liso', BLANCO);
  for (const y of [0.95, 1.9, 2.85, 3.8, 4.75]) {
    pano('frente', 4.6, 5.4, y, y + 0.025, 0.69, 'liso', JUNTA);
    pano('izq', 0.7, 1.5, y, y + 0.025, 4.59, 'liso', JUNTA);
  }

  // ---------- Main teal fascia: slab, parapet, roof ----------
  caja(4.9, 10.6, 5.4, 6.7, 0, 13.5, 'liso', TEAL);
  caja(4.9, 10.6, 6.7, 7.2, 0, 0.2, 'liso', TEAL);
  caja(4.9, 10.6, 6.7, 7.2, 13.3, 13.5, 'liso', TEAL);
  caja(4.9, 5.1, 6.7, 7.2, 0.2, 13.3, 'liso', TEAL);
  caja(10.4, 10.6, 6.7, 7.2, 0.2, 13.3, 'liso', TEAL);
  techo(5.1, 10.4, 0.2, 13.3, 6.72, 'concreto', GRIS);
  // white soffit
  caja(4.92, 10.58, 5.36, 5.4, 0.02, 13.48, 'liso', SOFITO);

  // ---------- Wing teal fascia ----------
  caja(0, 4.1, 5.1, 6.4, 0.6, 1.5, 'liso', TEAL);
  caja(0, 4.9, 5.1, 6.4, 1.4, 13.5, 'liso', TEAL);
  caja(0, 4.1, 6.4, 6.8, 0.6, 0.8, 'liso', TEAL);
  caja(3.9, 4.1, 6.4, 6.8, 0.8, 1.6, 'liso', TEAL);
  caja(4.1, 4.9, 6.4, 6.8, 1.4, 1.6, 'liso', TEAL);
  caja(0, 0.2, 6.4, 6.8, 0.8, 13.3, 'liso', TEAL);
  caja(0, 4.9, 6.4, 6.8, 13.3, 13.5, 'liso', TEAL);
  techo(0.2, 3.9, 0.8, 1.6, 6.42, 'concreto', GRIS);
  techo(0.2, 4.9, 1.6, 13.3, 6.42, 'concreto', GRIS);
  caja(0.02, 4.08, 5.06, 5.1, 0.62, 1.5, 'liso', SOFITO);
  aviso('frente', 0.65, 3.35, 5.5, 6.2, 0.58, 'well:done', {fondo: TEAL, tinta: 0xf4f6f5});

  // ---------- Wing openings ----------
  ventana('frente', 0.8, 3.8, 3.45, 5.06, 1.5, {vidrio: VIDCLARO, marco: MARCO, grosor: 0.06});
  pano('frente', 0.92, 0.96, 3.5, 5.0, 1.43, 'metal', OSCURO);
  ventana('frente', 1.15, 4.55, 0.2, 2.65, 1.5, {vidrio: ESMERIL, marco: MARCO, grosor: 0.05, nx: 4});
  caja(2.78, 2.82, 1.0, 1.5, 1.38, 1.46, 'metal', 0xc8cccc);
  // entrance step
  caja(0.6, 4.6, 0, 0.16, 0.95, 1.5, 'concreto', 0x99958c);
  // ventilation grille
  pano('frente', 0.25, 0.9, 1.45, 2.0, 1.48, 'metal', 0x8b9092);
  rejilla(0.28, 0.87, 1.48, 1.97, 4, 3, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, 1.465, 'metal', 0x565d60);
  }, {margenX: 0.025, margenY: 0.025});

  // ---------- Glazed corner, upper floor ----------
  ventana('frente', 5.95, 9.76, 3.6, 5.36, 0.9, {vidrio: VID, marco: OSCURO, grosor: 0.06});
  ventana('der', 0.84, 2.35, 3.6, 5.36, 9.7, {vidrio: VID, marco: OSCURO, grosor: 0.06});
  pano('frente', 6.18, 6.23, 3.66, 5.3, 0.83, 'metal', MARCO);
  pano('der', 2.05, 2.1, 3.66, 5.3, 9.77, 'metal', MARCO);
  // ---------- Glazed corner, ground floor ----------
  ventana('frente', 5.8, 9.76, 0.4, 2.83, 0.9, {vidrio: ESMERIL, marco: MARCO, grosor: 0.06});
  ventana('der', 0.84, 2.45, 0.4, 2.83, 9.7, {vidrio: ESMERIL, marco: MARCO, grosor: 0.06});
  pano('frente', 6.08, 6.13, 0.46, 2.77, 0.83, 'metal', MARCO);
  pano('der', 1.85, 1.9, 0.46, 2.77, 9.77, 'metal', MARCO);
  pano('der', 1.9, 2.39, 0.95, 1.0, 9.77, 'metal', MARCO);

  // traffic arrow and street plate
  aviso('der', 1.35, 2.05, 3.2, 3.45, 9.73, '←', {fondo: 0x17191a, tinta: 0xffffff});
  pano('der', 1.45, 1.95, 2.92, 3.14, 9.73, 'metal', 0x4d7d70);

  // ---------- Right side: slim windows ----------
  ventana('der', 3.4, 4.15, 3.2, 5.36, 9.7, {vidrio: 0x3d4b50, marco: OSCURO, grosor: 0.05});
  ventana('der', 3.7, 4.55, 0.3, 2.65, 9.7, {vidrio: ESMERIL, marco: MARCO, grosor: 0.05});

  // ---------- Right side: projecting glass box ----------
  caja(9.6, 10.05, 3.44, 5.37, 4.8, 7.7, 'vidrio', VIDCLARO);
  ventana('der', 4.8, 7.7, 3.44, 5.37, 10.05, {vidrio: VIDCLARO, marco: MARCO, grosor: 0.05, saliente: 0.03});
  ventana('frente', 9.7, 10.05, 3.44, 5.37, 4.8, {vidrio: VIDCLARO, marco: MARCO, grosor: 0.04, saliente: 0.03});
  ventana('fondo', 9.7, 10.05, 3.44, 5.37, 7.7, {vidrio: VIDCLARO, marco: MARCO, grosor: 0.04, saliente: 0.03});
  // last upper window
  ventana('der', 8.5, 11.8, 3.44, 5.36, 9.7, {vidrio: VID, marco: OSCURO, grosor: 0.06, nx: 2});

  // ---------- Timber portal ----------
  const PX = 10.48;
  caja(9.68, PX, 2.6, 3.44, 4.75, 12.4, 'liso', MADERA);
  caja(9.68, PX, 0, 2.6, 4.75, 6.0, 'liso', MADERA);
  for (let i = 0; i < 63; i++) {
    const z = 4.8 + i * 0.12;
    pano('der', z, z + 0.035, z < 5.95 ? 0.02 : 2.62, 3.42, PX + 0.01, 'liso', MADERA2);
  }
  for (let i = 0; i < 7; i++) {
    const x = 9.74 + i * 0.105;
    pano('frente', x, x + 0.035, 0.02, 3.42, 4.74, 'liso', MADERA2);
  }
  aviso('der', 5.6, 7.9, 2.74, 3.3, PX + 0.03, 'well:done', {fondo: MADERA, tinta: 0xf4f6f5});
  // entrance under the canopy
  ventana('der', 7.25, 11.5, 0.04, 2.58, 9.7, {vidrio: 0x74888b, marco: MARCO, grosor: 0.06, nx: 4});
  caja(9.75, 9.83, 0.8, 1.7, 9.26, 9.3, 'metal', 0xd0d4d4);
  caja(9.75, 9.83, 0.8, 1.7, 9.45, 9.49, 'metal', 0xd0d4d4);

  // cameras under the corner soffit
  caja(10.2, 10.32, 5.24, 5.37, 0.3, 0.5, 'metal', 0x4a4d4e);
  caja(9.95, 10.07, 5.24, 5.37, 0.25, 0.45, 'metal', 0x4a4d4e);

  // ---------- Back (inferred) ----------
  ventana('fondo', 6.2, 8.6, 3.7, 4.9, 12.9, {vidrio: VID, marco: OSCURO, nx: 2});
  ventana('fondo', 1.2, 3.2, 3.7, 4.8, 12.9, {vidrio: VID, marco: OSCURO, nx: 2});
  pano('fondo', 7.0, 7.95, 0, 2.15, 12.92, 'metal', 0x767d7f);

  // ---------- Roof details ----------
  caja(7.0, 8.1, 6.7, 7.15, 9.0, 10.1, 'metal', 0xb4b8b8);
  caja(1.8, 2.8, 6.4, 6.78, 8.5, 9.4, 'metal', 0xb4b8b8);
  // light coping on the parapets
  techo(4.9, 10.6, 0, 0.2, 7.21, 'liso', TEAL2);
  techo(10.4, 10.6, 0.2, 13.3, 7.21, 'liso', TEAL2);
  techo(4.9, 10.6, 13.3, 13.5, 7.21, 'liso', TEAL2);
  techo(0, 4.1, 0.6, 0.8, 6.81, 'liso', TEAL2);
}
