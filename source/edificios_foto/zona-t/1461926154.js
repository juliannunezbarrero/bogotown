export const medidas = { ancho: 14.9, fondo: 25.3, alto: 15.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa0664e, LAD2 = 0x945a45, REMATE = 0x6e4a3c, MARCO = 0x2e2b29;
  const BLANCO = 0xd6d2c8, CORTINA = 0xc6cdcd, GRIS = 0x87929a, OSCURO = 0x3a4247;
  const XR = 11.6, ZR = 1.6, SOF = 2.7, H = 14.3, HW = 15.3, PISO = 2.7, V0 = 3.6, VH = 1.6;

  // parapet, coping and roof slab over a rectangular volume
  function remate(x0, x1, z0, z1, h){
    const t = 0.2, b = h - 0.45, c = h - 0.06;
    const muros = [
      [x0, x1, z0, z0 + t], [x0, x1, z1 - t, z1],
      [x0, x0 + t, z0 + t, z1 - t], [x1 - t, x1, z0 + t, z1 - t]
    ];
    for (const m of muros){
      caja(m[0], m[1], b, c, m[2], m[3], 'ladrillo', LAD);
      caja(m[0], m[1], c, h, m[2], m[3], 'liso', REMATE);
    }
    techo(x0 + t, x1 - t, z0 + t, z1 - t, b + 0.02, 'concreto', 0x8b8780);
  }

  // ---------- main volumes ----------
  caja(0, XR, 0, H - 0.45, ZR, 15.35, 'ladrillo', LAD);
  remate(0, XR, 0, 15.35, H);
  caja(0, 4.55, 0, H - 0.45, 15.35, 22.5, 'ladrillo', LAD2);
  remate(0, 4.55, 15.35, 22.5, H);
  caja(4.55, 10.35, 0, H - 0.45, 15.35, 18.6, 'ladrillo', LAD2);
  remate(4.55, 10.35, 15.35, 18.6, H);
  // stepped rear wing, on the right
  caja(10.35, 13.3, 0, HW - 0.45, 15.35, 20.25, 'ladrillo', LAD);
  remate(10.35, 13.3, 15.35, 20.25, HW);
  caja(10.35, 14.7, 0, HW - 0.45, 20.25, 25.05, 'ladrillo', LAD);
  remate(10.35, 14.7, 20.25, 25.05, HW);
  // stair / lift housing
  caja(4.8, 7.8, H - 0.45, 15.6, 10.8, 14, 'ladrillo', LAD2);
  caja(4.7, 7.9, 15.6, 15.7, 10.7, 14.1, 'concreto', 0x8b8780);

  // ---------- cantilevered main facade ----------
  const A0 = 1.0, A1 = 3.6, B0 = 6.0, B1 = 10.7;
  // brick spandrel bands
  caja(0, XR, SOF, V0, 0, ZR, 'ladrillo', LAD);
  for (let i = 0; i < 4; i++){
    const y0 = V0 + i * PISO, y1 = y0 + VH;
    const sig = i < 3 ? y0 + PISO : H - 0.45;
    caja(0, XR, y1, sig, 0, ZR, 'ladrillo', LAD);
    // brick end piers
    caja(0, A0, y0, y1, 0, ZR, 'ladrillo', LAD);
    caja(B1, XR, y0, y1, 0, ZR, 'ladrillo', LAD);
    // window bays, with the open loggia between them
    caja(A0, A1, y0, y1, 0.14, ZR, 'liso', BLANCO);
    caja(B0, B1, y0, y1, 0.14, ZR, 'liso', BLANCO);
    ventana('frente', A0, A0 + 0.42, y0, y1, 0.14, {vidrio: CORTINA, marco: MARCO, grosor: 0.05});
    ventana('frente', A0 + 0.42, A1, y0, y1, 0.14, {vidrio: CORTINA, marco: MARCO, grosor: 0.05});
    ventana('frente', B0, B1, y0, y1, 0.14, {vidrio: i === 0 ? 0xaeb4b3 : GRIS, marco: MARCO, grosor: 0.06, nx: 3});
    // side glass of the left bay, facing the loggia
    ventana('der', 0.3, 1.3, y0 + 0.1, y1 - 0.08, A1, {vidrio: GRIS, marco: MARCO, grosor: 0.05, saliente: 0.04});
    // recessed glazing and railing of the loggia
    ventana('frente', A1 + 0.08, B0 - 0.05, y0 + 0.02, y1 - 0.05, ZR, {vidrio: OSCURO, marco: MARCO, nx: 3});
    caja(A1, B0, y0, y0 + 0.06, 0, 0.25, 'concreto', 0xaaa397);
    baranda('frente', A1, B0, y0 + 0.06, 0.12, {alto: 0.5, color: MARCO, vidrio: 0x69757a});
  }
  // light soffit under the overhang
  caja(0.35, XR - 0.05, SOF - 0.06, SOF, 0.08, ZR, 'liso', 0xb9ab98);

  // ---------- recessed ground floor ----------
  caja(0, 0.35, 0, SOF, 0, ZR, 'ladrillo', LAD);
  // cafe
  caja(0.45, 3.35, 2.1, SOF - 0.06, ZR - 0.14, ZR, 'liso', 0x171615);
  aviso('frente', 0.5, 3.3, 2.13, 2.6, ZR - 0.16, 'Hakimi', {fondo: 0x171615, tinta: 0xf2efe6});
  ventana('frente', 0.45, 2.25, 0.1, 2.1, ZR, {vidrio: 0x3d3830, marco: 0x1c1a18, nx: 2});
  ventana('frente', 2.3, 3.35, 0.02, 2.1, ZR, {vidrio: 0x332e28, marco: 0x1c1a18});
  // residential entrance
  ventana('frente', 4.15, 5.05, 0.02, 2.55, ZR, {vidrio: 0x31383a, marco: 0x2c211c});
  ventana('frente', 5.05, 6.2, 0.02, 2.55, ZR, {vidrio: 0x31383a, marco: 0x2c211c, nx: 2});
  caja(6.25, 6.45, 0, SOF - 0.06, ZR - 0.3, ZR, 'liso', 0x4b3026);
  // warm brick wall with the street number
  pano('frente', 6.45, XR, 0, SOF - 0.06, ZR - 0.02, 'ladrillo', 0xa9734d);
  aviso('frente', 6.75, 8.15, 1.85, 2.3, ZR - 0.05, '8-84', {fondo: 0xa06c49, tinta: 0x241c18});

  // ---------- right side facade ----------
  // side door under a brick lintel
  caja(XR, 11.78, 2.55, 3.05, 1.65, 5.2, 'ladrillo', 0xa8705c);
  caja(XR, 11.79, 3.05, 3.12, 1.65, 5.2, 'concreto', 0xb09a8c);
  ventana('der', 2.1, 4.9, 0.02, 2.5, XR, {vidrio: 0x2b2a29, marco: 0x3a2822, nx: 4});
  // projecting vertical brick shaft with its corbel
  caja(XR, 11.79, 4.3, H - 0.05, 5.3, 6.1, 'ladrillo', LAD);
  caja(XR, 11.7, 4.05, 4.3, 5.35, 6.05, 'ladrillo', LAD2);
  for (let i = 0; i < 4; i++){
    const y0 = V0 + i * PISO, y1 = y0 + 1.45;
    ventana('der', 0.55, 1.4, y0, y1, XR, {vidrio: 0xa9afac, marco: MARCO, grosor: 0.06, ny: 5});
    ventana('der', 7.3, 8.1, y0 + 0.2, y1 - 0.1, XR, {vidrio: 0xa4aaa8, marco: MARCO, grosor: 0.06});
    ventana('der', 8.5, 10.7, y0 + 0.2, y1 - 0.1, XR, {vidrio: GRIS, marco: MARCO, grosor: 0.06, nx: 3});
    ventana('der', 12.6, 13.5, y0 + 0.2, y1 - 0.1, XR, {vidrio: OSCURO, marco: MARCO, grosor: 0.06, nx: 2});
  }

  // ---------- rear wing ----------
  for (let i = 0; i < 5; i++){
    const y0 = 1.7 + i * PISO, y1 = y0 + 1.35;
    ventana('frente', 11.95, 12.95, y0, y1, 15.35, {vidrio: 0x9fb0b8, marco: MARCO, nx: 2});
    ventana('der', 16.1, 17.9, y0, y1, 13.3, {vidrio: GRIS, marco: MARCO, nx: 2});
    ventana('der', 18.5, 19.5, y0, y1, 13.3, {vidrio: OSCURO, marco: MARCO});
    ventana('frente', 13.55, 14.45, y0, y1, 20.25, {vidrio: 0x9fb0b8, marco: MARCO});
    ventana('der', 21, 22.8, y0, y1, 14.7, {vidrio: GRIS, marco: MARCO, nx: 2});
    ventana('der', 23.4, 24.3, y0, y1, 14.7, {vidrio: OSCURO, marco: MARCO});
    ventana('fondo', 11.1, 13.9, y0, y1, 25.05, {vidrio: GRIS, marco: MARCO, nx: 3});
    ventana('izq', 21.4, 23.4, y0, y1, 10.35, {vidrio: GRIS, marco: MARCO, nx: 2});
  }

  // ---------- inferred back facades ----------
  for (let i = 0; i < 5; i++){
    const y0 = 0.95 + i * PISO, y1 = y0 + 1.45;
    ventana('fondo', 0.8, 3.7, y0, y1, 22.5, {vidrio: GRIS, marco: MARCO, nx: 3});
    ventana('fondo', 5.3, 7.1, y0, y1, 18.6, {vidrio: GRIS, marco: MARCO, nx: 2});
    ventana('fondo', 7.8, 9.6, y0, y1, 18.6, {vidrio: OSCURO, marco: MARCO, nx: 2});
    ventana('der', 19.7, 21.3, y0, y1, 4.55, {vidrio: OSCURO, marco: MARCO, nx: 2});
  }
}
