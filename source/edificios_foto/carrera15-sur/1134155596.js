export const medidas = { ancho: 20.9, fondo: 16.0, alto: 17.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e6e6, JUNTA = 0xbfc3c4, MURO = 0xd3d2cc, LOSA = 0xd9dad7;
  const VID = 0x39444a, VOSC = 0x232b2f, ALU = 0xa9adae, NEGRO = 0x24262a;
  const ROSA = 0xc9b3b8, ROSA2 = 0xb39aa2;
  const ZF = 15.9, XI = 0.1, XD = 20.8;
  const XA = 11.2, XB = 12.0, ZA = 0.1, ZB = 0.8;

  // ---------- Main volumes ----------
  caja(XI, 16.6, 0, 2.8, 1.5, ZF, 'liso', MURO);
  caja(16.6, 20.0, 0, 2.8, 2.6, ZF, 'liso', MURO);
  caja(XI, XD, 2.8, 3.2, -0.2, ZF, 'liso', LOSA);
  caja(XI, 19.7, 3.2, 6.4, 1.4, ZF, 'liso', MURO);

  // ---------- White bands with the angled step ----------
  function banda(y0, y1){
    caja(XI, XA, y0, y1, ZA, ZF, 'liso', BLANCO);
    caja(XA, XB, y0, y1, ZB, ZF, 'liso', BLANCO);
    caja(XB, XD, y0, y1, ZB, ZF, 'liso', BLANCO);
    cuad([XA, y0, ZA], [XB, y0, ZB], [XB, y1, ZB], [XA, y1, ZA], 'liso', BLANCO);
    cuad([XA, y0, ZA], [XB, y0, ZB], [XB, y0, 1.2], [XA, y0, 1.2], 'liso', 0xc9cbca);
    cuad([XA, y1, ZA], [XB, y1, ZB], [XB, y1, 1.2], [XA, y1, 1.2], 'liso', BLANCO);
    for (let i = 1; i < 5; i++){
      const x = XI + i * 2.22;
      pano('frente', x - 0.012, x + 0.012, y0, y1, ZA - 0.012, 'liso', JUNTA);
    }
    for (let i = 1; i < 4; i++){
      const x = XB + i * 2.2;
      pano('frente', x - 0.012, x + 0.012, y0, y1, ZB - 0.012, 'liso', JUNTA);
    }
    for (let i = 1; i < 6; i++){
      const z = ZB + i * 2.5;
      pano('der', z - 0.012, z + 0.012, y0, y1, XD + 0.012, 'liso', JUNTA);
    }
  }

  // ---------- Recessed strip windows ----------
  function cinta(y0, y1){
    caja(XI, 20.4, y0, y1, 1.2, ZF, 'liso', BLANCO);
    caja(XI, XA, y0, y1, 0.25, 1.2, 'liso', NEGRO);
    caja(XB, 20.65, y0, y1, 0.95, 6.5, 'liso', NEGRO);
    caja(XB, XD, y0, y1, 6.5, ZF, 'liso', BLANCO);
    ventana('frente', 0.15, 5.65, y0, y1, 0.25, {vidrio: VID, marco: ALU, nx: 5, ny: 1, grosor: 0.06});
    ventana('frente', 5.65, XA, y0, y1, 0.25, {vidrio: VID, marco: ALU, nx: 5, ny: 1, grosor: 0.06});
    cuad([XA, y0, 0.22], [XB, y0, 0.92], [XB, y1, 0.92], [XA, y1, 0.22], 'vidrio', VID);
    caja(XA - 0.05, XA + 0.05, y0, y1, 0.17, 0.32, 'metal', ALU);
    caja(XB - 0.05, XB + 0.05, y0, y1, 0.87, 1.02, 'metal', ALU);
    ventana('frente', XB, 16.3, y0, y1, 0.95, {vidrio: VID, marco: ALU, nx: 4, ny: 1, grosor: 0.06});
    ventana('frente', 16.3, 20.6, y0, y1, 0.95, {vidrio: VID, marco: ALU, nx: 4, ny: 1, grosor: 0.06});
    ventana('der', 1.0, 6.45, y0, y1, 20.65, {vidrio: VID, marco: ALU, nx: 4, ny: 1, grosor: 0.06});
    rejilla(0.8, 20.1, y0, y1, 6, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, ZF, {vidrio: VID, marco: ALU, nx: 2, ny: 1});
    }, {margenX: 0.45, margenY: 0});
  }

  banda(6.4, 8.0);   cinta(8.0, 9.2);
  banda(9.2, 10.75); cinta(10.75, 11.95);
  banda(11.95, 13.5); cinta(13.5, 14.7);
  banda(14.7, 15.6);

  // ---------- Parapet and roof ----------
  const PY = 16.0;
  caja(XI, XA, 15.6, PY, ZA, ZA + 0.2, 'liso', BLANCO);
  caja(XB, XD, 15.6, PY, ZB, ZB + 0.2, 'liso', BLANCO);
  cuad([XA, 15.6, ZA], [XB, 15.6, ZB], [XB, PY, ZB], [XA, PY, ZA], 'liso', BLANCO);
  cuad([XA, 15.6, ZA + 0.2], [XB, 15.6, ZB + 0.2], [XB, PY, ZB + 0.2], [XA, PY, ZA + 0.2], 'liso', BLANCO);
  cuad([XA, PY, ZA], [XB, PY, ZB], [XB, PY, ZB + 0.2], [XA, PY, ZA + 0.2], 'liso', BLANCO);
  caja(XI, XI + 0.2, 15.6, PY, ZA + 0.2, ZF, 'liso', BLANCO);
  caja(XD - 0.2, XD, 15.6, PY, ZB + 0.2, ZF, 'liso', BLANCO);
  caja(XI + 0.2, XD - 0.2, 15.6, PY, ZF - 0.2, ZF, 'liso', BLANCO);
  techo(XI + 0.2, XD - 0.2, 1.05, ZF - 0.2, 15.62, 'concreto', 0x8d8e8b);
  caja(7.5, 11.5, 15.6, 17.4, 10, 13.5, 'liso', 0xd6d8d7);
  pano('frente', 8.2, 9.1, 15.62, 17.2, 9.98, 'metal', 0x7d8285);

  // ---------- Balcony railing ----------
  baranda('frente', 0.15, 20.7, 3.2, -0.1, {alto: 0.95, color: 0x9da1a3, cada: 0.9});
  baranda('der', -0.1, 15.7, 3.2, 20.7, {alto: 0.95, color: 0x9da1a3, cada: 0.9});
  for (const h of [3.5, 3.8]){
    caja(0.15, 20.7, h, h + 0.035, -0.115, -0.085, 'metal', 0x9da1a3);
    caja(20.685, 20.715, h, h + 0.035, -0.1, 15.7, 'metal', 0x9da1a3);
  }

  // ---------- Second floor: shops ----------
  const P2 = 1.4;
  for (const x of [0.1, 3.95, 7.75, 13.2])
    caja(x, x + 0.22, 3.2, 6.4, 1.05, P2, 'liso', 0xdcdcd8);

  // left shop
  ventana('frente', 0.35, 3.9, 3.25, 6.3, P2, {vidrio: 0x4a4a35, marco: NEGRO, nx: 3, ny: 1});
  pano('frente', 0.45, 1.35, 4.1, 6.2, P2 - 0.08, 'liso', 0xb8962c);
  pano('frente', 2.75, 3.3, 4.2, 5.4, P2 - 0.08, 'liso', 0x7a2b2b);

  // technical lab
  ventana('frente', 4.2, 6.45, 3.25, 5.7, P2, {vidrio: VOSC, marco: NEGRO, nx: 2, ny: 1});
  ventana('frente', 6.45, 7.72, 3.25, 5.7, P2, {vidrio: VOSC, marco: NEGRO, nx: 1, ny: 1});
  caja(4.2, 7.72, 5.7, 6.35, P2 - 0.12, P2, 'liso', NEGRO);
  aviso('frente', 4.25, 6.15, 5.76, 6.3, P2 - 0.14, 'Q Tecnología', {fondo: 0xe6edf2, tinta: 0x1e4f96});
  aviso('frente', 6.25, 7.67, 5.76, 6.3, P2 - 0.14, 'Q-tech', {fondo: 0xe6edf2, tinta: 0x1e4f96});
  aviso('frente', 4.3, 6.3, 4.65, 5.5, P2 - 0.09, 'Expertos para Impresoras', {fondo: 0x1c242b, tinta: 0xdfe6ea});
  aviso('frente', 4.3, 6.3, 3.75, 4.6, P2 - 0.09, 'Laboratorio Técnico', {fondo: 0x1c242b, tinta: 0xffffff});
  aviso('frente', 6.6, 7.6, 4.9, 5.5, P2 - 0.09, 'Servicio', {fondo: 0x2f78b0, tinta: 0xffffff});
  pano('frente', 6.6, 7.6, 3.6, 4.85, P2 - 0.09, 'liso', 0x20486a);

  // Glam Spa
  ventana('frente', 8.0, 9.15, 3.25, 5.6, P2, {vidrio: 0x5a4032, marco: 0xb9b5ac, nx: 1, ny: 1});
  ventana('frente', 9.15, 11.95, 3.25, 5.6, P2, {vidrio: 0x6b452f, marco: 0x4a3a32, nx: 3, ny: 1});
  ventana('frente', 11.95, 13.18, 3.25, 5.6, P2, {vidrio: 0x5a4032, marco: 0xb9b5ac, nx: 1, ny: 1});
  caja(8.0, 13.18, 5.6, 6.35, P2 - 0.12, P2, 'liso', 0x2c2826);
  aviso('frente', 8.1, 9.9, 5.68, 6.28, P2 - 0.14, 'Agenda tu cita', {fondo: 0xb9b1a2, tinta: 0x3b352f});
  aviso('frente', 10.4, 13.05, 5.68, 6.28, P2 - 0.14, 'GLAM SPA BOGOTA', {fondo: 0xc0b6a3, tinta: 0x33291f});
  // small warm lamps
  for (let i = 0; i < 12; i++){
    const x = 9.4 + i * 0.2, y = 4.65 + ((i * 5) % 7) * 0.11;
    pano('frente', x, x + 0.06, y, y + 0.06, P2 - 0.04, 'liso', 0xffd79a);
  }

  // Super Kiut, wrapping the corner
  ventana('frente', 13.5, 15.45, 3.25, 5.5, P2, {vidrio: 0x8fb0b0, marco: 0xd8c3c6, nx: 1, ny: 1});
  pano('frente', 13.75, 15.2, 3.7, 4.9, P2 - 0.08, 'liso', 0xd993ab);
  pano('frente', 14.1, 14.85, 4.1, 5.2, P2 - 0.09, 'liso', 0xefd0d8);
  caja(15.45, 15.85, 3.2, 5.5, P2 - 0.1, P2, 'liso', 0xd9c5c6);
  ventana('frente', 15.85, 19.3, 3.45, 5.5, P2, {vidrio: 0x86a9ab, marco: 0xe3d5d5, nx: 2, ny: 1});
  pano('frente', 16.0, 16.2, 3.8, 5.2, P2 - 0.08, 'liso', 0x8fe07c);
  pano('frente', 16.7, 17.4, 3.6, 4.3, P2 - 0.08, 'liso', 0xe7b1c4);
  pano('frente', 18.0, 19.0, 3.6, 4.1, P2 - 0.08, 'liso', 0x8cc3dc);
  caja(19.35, 19.8, 3.2, 5.5, P2 - 0.1, 1.85, 'liso', 0xd9c5c6);
  caja(13.42, 20.0, 5.5, 6.4, 1.1, P2, 'liso', ROSA);
  caja(19.7, 20.0, 5.5, 6.4, P2, 10.2, 'liso', ROSA);
  for (let i = 0; i < 22; i++){
    const x = 13.5 + i * 0.295;
    pano('frente', x, x + 0.12, 5.5, 6.4, 1.085, 'liso', ROSA2);
  }
  for (let i = 0; i < 30; i++){
    const z = 1.2 + i * 0.3;
    pano('der', z, z + 0.12, 5.5, 6.4, 20.015, 'liso', ROSA2);
  }
  aviso('frente', 14.5, 18.2, 5.6, 6.3, 1.06, 'SUPER KIUT', {fondo: 0xc4adb6, tinta: 0x8a5fd0});
  aviso('der', 2.6, 5.8, 5.6, 6.3, 20.04, 'SUPER KIUT', {fondo: 0xc4adb6, tinta: 0x8a5fd0});
  ventana('der', 1.95, 3.0, 3.25, 5.5, 19.7, {vidrio: 0x86a9ab, marco: 0xe3d5d5, nx: 1, ny: 1});
  pano('der', 2.2, 2.7, 3.5, 4.3, 19.79, 'liso', 0xb53a3a);
  ventana('der', 3.2, 6.4, 3.45, 5.5, 19.7, {vidrio: 0x86a9ab, marco: 0xe3d5d5, nx: 2, ny: 1});
  pano('der', 3.6, 4.6, 3.7, 4.6, 19.79, 'liso', 0xe3b4c6);
  ventana('der', 6.7, 9.9, 3.45, 5.5, 19.7, {vidrio: 0x7d9496, marco: 0xe3d5d5, nx: 2, ny: 1});
  aviso('der', 7.0, 8.2, 3.8, 4.5, 19.79, 'SUPER', {fondo: 0xf0e8ec, tinta: 0xb23a78});
  ventana('der', 10.7, 12.7, 3.9, 5.7, 19.7, {vidrio: VID, marco: ALU, nx: 2, ny: 1});
  ventana('der', 13.2, 15.2, 3.9, 5.7, 19.7, {vidrio: VID, marco: ALU, nx: 2, ny: 1});

  // ---------- Ground floor ----------
  const P1 = 1.5;
  for (const x of [0.1, 2.88, 4.05, 5.28, 8.32, 11.28, 12.45])
    caja(x, x + 0.14, 0, 2.8, P1 - 0.15, P1, 'liso', 0xdededa);

  // Dra. Monica
  caja(0.24, 2.88, 0, 0.4, P1 - 0.1, P1, 'liso', 0xc9c9c4);
  ventana('frente', 0.26, 1.9, 0.4, 2.2, P1, {vidrio: 0x52646c, marco: ALU, nx: 2, ny: 1});
  ventana('frente', 1.9, 2.86, 0.4, 2.2, P1, {vidrio: 0x52646c, marco: ALU});
  aviso('frente', 0.26, 2.86, 2.22, 2.76, P1 - 0.05, 'DRA. MONICA', {fondo: 0x26355c, tinta: 0xe8b9a8});
  // doors
  ventana('frente', 3.04, 4.03, 0.05, 2.6, P1, {vidrio: VOSC, marco: 0x6f7375, nx: 2, ny: 1});
  ventana('frente', 4.22, 5.26, 0.05, 2.6, P1, {vidrio: 0x3b4649, marco: 0xeeeeea, grosor: 0.13});
  aviso('frente', 4.4, 5.1, 2.62, 2.79, P1 - 0.04, '79-16', {fondo: 0xdededa, tinta: 0x333333});
  // vacant shop
  caja(5.42, 8.32, 0, 0.4, P1 - 0.12, P1, 'liso', 0xc4c5c0);
  ventana('frente', 5.44, 8.3, 0.4, 2.72, P1, {vidrio: 0x5b6664, marco: ALU, nx: 2, ny: 1});
  aviso('frente', 6.3, 7.45, 1.7, 2.6, P1 - 0.09, 'ARRIENDO', {fondo: 0xd9d84a, tinta: 0x20221c});
  // bakery
  caja(8.46, 11.28, 0, 0.42, P1 - 0.12, P1, 'liso', 0xcfcac0);
  ventana('frente', 8.48, 9.8, 0.42, 2.3, P1, {vidrio: 0x6a5a48, marco: 0xd9d6cd});
  ventana('frente', 9.8, 11.26, 0.42, 2.3, P1, {vidrio: 0x6a5a48, marco: 0xd9d6cd});
  pano('frente', 8.6, 11.15, 0.5, 0.95, P1 - 0.08, 'liso', 0xb99c74);
  aviso('frente', 8.46, 11.28, 2.32, 2.76, P1 - 0.1, 'Pastelería Bolonia', {fondo: 0xc98232, tinta: 0x5a2412});
  // dark door
  ventana('frente', 11.44, 12.43, 0.05, 2.7, P1, {vidrio: 0x1d2022, marco: 0x2c2d2f, nx: 2, ny: 1});
  // shop for rent
  caja(12.6, 16.5, 0, 0.3, P1 - 0.1, P1, 'liso', 0xb9bab6);
  ventana('frente', 12.62, 16.45, 0.3, 2.72, P1, {vidrio: 0x687371, marco: ALU, nx: 3, ny: 1});
  aviso('frente', 14.0, 15.15, 1.75, 2.55, P1 - 0.09, 'SE ARRIENDA', {fondo: 0xeeeeea, tinta: 0xc22a2a});
  aviso('frente', 12.8, 13.6, 1.1, 1.7, P1 - 0.09, 'SE ARRIENDA', {fondo: 0xeeeeea, tinta: 0xc22a2a});
  // white column under the balcony
  caja(16.4, 16.7, 0, 2.8, 0.5, 0.85, 'liso', 0xe6e6e2);

  // Subway, recessed under the slab
  const PS = 2.6;
  ventana('frente', 16.7, 17.7, 0.05, 2.65, PS, {vidrio: 0x2f4a40, marco: 0x8fa79a});
  caja(17.75, 20.0, 0, 0.95, PS - 0.08, PS, 'liso', 0xa88b6c);
  ventana('frente', 17.78, 19.95, 0.95, 2.72, PS, {vidrio: 0x26312a, marco: NEGRO, nx: 2, ny: 1});
  aviso('frente', 17.9, 19.85, 2.02, 2.66, PS - 0.09, 'SUBWAY', {fondo: 0x1c3a26, tinta: 0xf6c915});
  aviso('frente', 18.45, 19.35, 1.5, 1.85, PS - 0.09, 'ABIERTO', {fondo: 0x15221a, tinta: 0x5fe07a});

  // right side, ground floor
  aviso('der', 2.75, 3.75, 1.55, 2.6, 20.03, 'SUPER COMBO', {fondo: 0xe9dfc4, tinta: 0x2f6b35});
  pano('der', 2.75, 3.75, 0.0, 1.5, 20.03, 'liso', 0xa88b6c);
  ventana('der', 4.0, 7.4, 0.35, 2.6, 20.0, {vidrio: VOSC, marco: 0x55595b, nx: 3, ny: 1});
  pano('der', 7.8, 8.8, 0.02, 2.4, 20.03, 'metal', 0xc9cbc9);
  pano('der', 8.05, 8.5, 1.3, 2.0, 20.04, 'liso', 0x3a3a3a);

  // ---------- Rear facade ----------
  rejilla(0.8, 19.4, 4.2, 5.7, 6, 1, (a0, a1, b0, b1) => {
    ventana('fondo', a0, a1, b0, b1, ZF, {vidrio: VID, marco: ALU, nx: 2, ny: 1});
  }, {margenX: 0.45, margenY: 0});
  rejilla(3.9, 19.4, 1.5, 2.4, 5, 1, (a0, a1, b0, b1) => {
    ventana('fondo', a0, a1, b0, b1, ZF, {vidrio: VID, marco: ALU, nx: 2, ny: 1});
  }, {margenX: 0.7, margenY: 0});
  pano('fondo', 1.6, 2.7, 0.02, 2.3, ZF + 0.02, 'metal', 0x74797b);
}
