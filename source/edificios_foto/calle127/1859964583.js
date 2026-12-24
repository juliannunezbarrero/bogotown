export const medidas = { ancho: 16, fondo: 7.5, alto: 10.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa8694a, LAD2 = 0x935a40, BLA = 0xdcdcd8, GRIS = 0x8b8984;
  const VID = 0x27323a, NEG = 0x25272a, CREMA = 0xd9d6cc;

  // Volume with a roof sloping along x
  function inclinadoX(x0, x1, z0, z1, h0, h1, color){
    const b = Math.min(h0, h1) - 0.3;
    caja(x0, x1, 0, b, z0, z1, 'ladrillo', color);
    cuad([x0,b,z0],[x1,b,z0],[x1,h1,z0],[x0,h0,z0],'ladrillo',color);
    cuad([x1,b,z1],[x0,b,z1],[x0,h0,z1],[x1,h1,z1],'ladrillo',color);
    pano('izq', z0, z1, b, h0, x0, 'ladrillo', color);
    pano('der', z0, z1, b, h1, x1, 'ladrillo', color);
    cuad([x0,h0,z0],[x1,h1,z0],[x1,h1,z1],[x0,h0,z1],'concreto',GRIS);
    // coping, front and back
    cuad([x0,h0-0.14,z0-0.03],[x1,h1-0.14,z0-0.03],[x1,h1,z0-0.03],[x0,h0,z0-0.03],'ladrillo',LAD2);
    cuad([x0,h0,z0-0.03],[x1,h1,z0-0.03],[x1,h1,z0],[x0,h0,z0],'ladrillo',LAD2);
  }

  // ---- Rear brick volumes ----
  inclinadoX(2.3, 11.2, 3.5, 7.45, 6.3, 7.4, LAD);
  inclinadoX(11.2, 15.4, 3.5, 7.45, 10.05, 9.3, LAD);
  caja(15.4, 15.95, 0, 4.0, 3.5, 7.45, 'ladrillo', LAD);

  // White vertical strip on the edge and left face of the tall volume
  caja(11.12, 11.42, 4.0, 10.0, 3.42, 3.52, 'liso', BLA);
  caja(11.12, 11.2, 7.3, 10.0, 3.5, 5.3, 'liso', BLA);
  ventana('izq', 4.1, 4.7, 8.5, 9.2, 11.12, {vidrio: VID, marco: NEG, grosor: 0.05});
  // Small high window on the right of the tall wall
  ventana('frente', 14.3, 15.2, 5.6, 6.2, 3.5, {vidrio: VID, marco: NEG, nx: 2});

  // ---- Front pavilion ----
  caja(0.2, 4.7, 0, 2.9, 0.45, 3.5, 'ladrillo', LAD);
  caja(7.7, 15.95, 0, 2.9, 0.65, 3.5, 'ladrillo', LAD);
  // Deep white fascia and flat roof, spanning the recessed entrance
  caja(0.03, 15.97, 2.9, 4.0, 0.05, 3.52, 'liso', BLA);
  caja(0.0, 16.0, 3.92, 4.03, 0.0, 3.52, 'metal', 0xb4b5b3);
  techo(0.15, 15.85, 0.15, 3.45, 4.05, 'concreto', GRIS);

  // Left glazed front with white posts
  ventana('frente', 1.0, 2.7, 0.35, 2.75, 0.45, {vidrio: VID, marco: NEG, nx: 3, ny: 2});
  ventana('frente', 2.95, 4.55, 0.1, 2.75, 0.45, {vidrio: VID, marco: NEG, nx: 2, ny: 2});
  caja(2.74, 2.91, 0, 2.9, 0.3, 0.46, 'liso', BLA);
  caja(4.55, 4.7, 0, 2.9, 0.3, 0.46, 'liso', BLA);

  // Recessed entrance
  caja(4.7, 7.7, 0, 0.12, 0.45, 3.5, 'concreto', 0x9a958b);
  ventana('frente', 4.95, 7.45, 0.12, 2.65, 3.5, {vidrio: VID, marco: NEG, nx: 4, ny: 2});
  caja(6.13, 6.27, 0.12, 2.9, 0.5, 0.64, 'metal', BLA);

  // Right side: dark glazed door, then a barred window
  ventana('frente', 8.7, 11.0, 0.08, 2.7, 0.65, {vidrio: VID, marco: NEG, nx: 3, ny: 2, grosor: 0.09});
  ventana('frente', 12.4, 13.9, 1.1, 2.65, 0.65, {vidrio: 0x4b5357, marco: NEG, nx: 4, ny: 1});
  caja(12.3, 14.0, 0.98, 1.08, 0.55, 0.66, 'concreto', 0xa49c90);
  // Wall lamp
  caja(11.6, 11.8, 2.3, 2.55, 0.5, 0.66, 'metal', CREMA);

  // Terrace railing above the fascia
  baranda('frente', 1.0, 11.0, 4.03, 0.35, {alto: 0.9, color: 0x8d8f8e, cada: 0.3});

  // Left side: glazing and the NIZA VIII sign hung on the fascia
  ventana('izq', 0.8, 3.2, 0.8, 2.6, 0.2, {vidrio: VID, marco: NEG, nx: 3, ny: 1});
  caja(0.0, 0.2, 2.45, 3.85, 0.75, 3.1, 'liso', 0xcfe0d2);
  aviso('izq', 0.8, 3.05, 2.5, 3.35, -0.01 + 0.005, 'NIZA VIII', {fondo: 0xcfe0d2, tinta: 0x3f7d4c});
  // Green hill emblem
  cuad([-0.005,3.37,1.1],[-0.005,3.7,1.75],[-0.005,3.7,2.1],[-0.005,3.37,2.75],'liso',0x5f9f58);

  // Left side of the rear volume
  ventana('izq', 4.5, 5.5, 4.4, 5.5, 2.3, {vidrio: VID, marco: BLA, nx: 2});
  ventana('izq', 4.5, 5.5, 1.1, 2.3, 2.3, {vidrio: VID, marco: BLA, nx: 2});

  // Right side: projecting white bay window
  caja(15.38, 15.9, 6.2, 8.0, 4.5, 6.4, 'liso', BLA);
  ventana('der', 4.65, 6.25, 6.75, 7.75, 15.9, {vidrio: 0x59656b, marco: BLA, nx: 3, saliente: 0.05});

  // Back, inferred: regular openings
  rejilla(2.7, 10.9, 0.6, 6.0, 3, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 7.45, {vidrio: VID, marco: BLA, nx: 2, saliente: 0.04});
  }, {margenX: 0.65, margenY: 0.65});
  rejilla(11.6, 15.0, 0.6, 9.0, 1, 3, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 7.45, {vidrio: VID, marco: BLA, nx: 2, saliente: 0.04});
  }, {margenX: 0.75, margenY: 0.7});
}
