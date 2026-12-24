export const medidas = { ancho: 14.9, fondo: 21.4, alto: 9.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0xb4b8bb, GRIS2 = 0xa3a8ab, OSC = 0x34373a, PIEDRA = 0x5c5f60;
  const TEAL = 0x1f8583, TEALB = 0x2a9c98, VID = 0x5d7476, MARCO = 0x73797c;
  const X0 = 0.1, X1 = 14.8, ZB = 21.3;

  // ---------- Main volumes ----------
  caja(X0, X1, 0, 8.2, 1.0, ZB, 'liso', 0xa9aaa8);          // main body
  caja(X0, X1, 4.9, 8.2, 0, 1.0, 'liso', GRIS);             // upper front, over the recess
  caja(X0, X1, 0, 0.3, 0.1, 1.0, 'concreto', 0x85847f);     // shopfront plinth

  // ---------- Facade bands ----------
  caja(0, 14.9, 7.65, 9.0, -0.3, 0.3, 'liso', 0xbcc0c3);    // tall parapet fascia
  caja(0, 14.9, 9.0, 9.1, -0.34, 0.36, 'metal', 0xd0d3d5);  // coping
  caja(X0, X1, 4.9, 6.2, -0.18, 0, 'liso', GRIS);           // lower fascia
  caja(X0, X1, 4.82, 4.92, -0.22, 0.2, 'metal', 0x888e91);  // drip edge
  // panel joints
  for (let i = 1; i < 6; i++) {
    const x = i * 14.9 / 6;
    pano('frente', x - 0.015, x + 0.015, 7.67, 8.98, -0.31, 'liso', 0x868b8e);
    if (x < 10.8) pano('frente', x - 0.015, x + 0.015, 4.94, 6.18, -0.19, 'liso', 0x868b8e);
  }
  // dark ribbon between the fascias
  pano('frente', X0, X1, 6.2, 7.65, -0.02, 'liso', OSC);
  rejilla(0.4, 14.6, 6.27, 7.58, 9, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, -0.03, {vidrio: 0x2f3539, marco: 0x43474a, grosor: 0.05, saliente: 0.04});
  }, {margenX: 0.03, margenY: 0});

  // ---------- Recessed glazed ground floor ----------
  rejilla(3.6, 11.0, 0.3, 4.85, 5, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 0.98, {vidrio: VID, marco: MARCO, grosor: 0.06, saliente: 0.06, nx: 1, ny: 3});
  }, {margenX: 0.02, margenY: 0});
  caja(3.4, 3.65, 0, 4.9, 0.15, 1.0, 'concreto', 0x8f9190);
  caja(7.2, 7.45, 0, 4.9, 0.3, 0.6, 'metal', 0x8f9496);

  // ---------- Entrance portal, left end ----------
  caja(0.1, 0.5, 0, 3.9, -0.45, 1.0, 'concreto', PIEDRA);
  caja(3.0, 3.4, 0, 3.9, -0.45, 1.0, 'concreto', PIEDRA);
  caja(0.1, 3.4, 3.0, 3.9, -0.45, 1.0, 'concreto', PIEDRA);
  ventana('frente', 0.5, 3.0, 0.3, 3.0, 0.7, {vidrio: 0x7fa3a8, marco: 0x9aa1a4, grosor: 0.06, nx: 3, ny: 1});
  caja(0.5, 3.0, 0, 0.3, 0.1, 1.0, 'concreto', 0x85847f);
  caja(0.5, 0.55, 0.3, 3.0, 0.68, 1.0, 'metal', 0x9aa1a4);
  caja(2.95, 3.0, 0.3, 3.0, 0.68, 1.0, 'metal', 0x9aa1a4);
  caja(1.68, 1.72, 1.0, 1.9, 0.56, 0.7, 'metal', 0xd5d8da);
  caja(1.80, 1.84, 1.0, 1.9, 0.56, 0.7, 'metal', 0xd5d8da);
  ventana('frente', 0.3, 3.3, 3.95, 4.82, 0.98, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});

  // ---------- Projecting ribbed metal box, right side ----------
  caja(11.0, 13.6, 2.6, 6.3, -0.55, 1.0, 'metal', 0xa9b2b5);
  for (let i = 0; i < 14; i++) {
    const x = 11.03 + i * 0.188;
    caja(x, x + 0.07, 2.62, 6.28, -0.61, -0.55, 'metal', 0xbcc5c8);
  }
  for (let i = 0; i < 5; i++) {
    const z = -0.5 + i * 0.13;
    caja(10.95, 11.0, 2.62, 4.8, z, z + 0.05, 'metal', 0xbcc5c8);
  }
  caja(10.95, 13.65, 6.28, 6.36, -0.63, 0.1, 'metal', 0x92999c);
  caja(10.95, 13.65, 2.54, 2.62, -0.63, 1.0, 'metal', 0x92999c);
  // shopfront below the box
  ventana('frente', 11.1, 13.5, 0.3, 2.52, 0.98, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});

  // ---------- Teal banner at the right corner ----------
  caja(13.6, 14.8, 0, 6.2, -0.2, 1.0, 'liso', GRIS2);
  pano('frente', 13.65, 14.75, 1.6, 6.15, -0.22, 'liso', TEAL);
  aviso('frente', 13.7, 14.7, 4.3, 5.0, -0.24, 'EGLO', {fondo: TEAL, tinta: 0xffffff});
  pano('frente', 13.85, 14.55, 3.75, 3.82, -0.24, 'liso', 0xe6efee);
  pano('frente', 13.85, 14.55, 3.5, 3.57, -0.24, 'liso', 0xe6efee);
  pano('frente', 13.85, 14.55, 2.5, 3.0, -0.24, 'liso', 0xe6efee);

  // ---------- Raised EGLO logo, left part of the facade ----------
  const zf = -0.42, zt = -0.02;
  const L = (x0, x1, y0, y1) => caja(x0, x1, y0, y1, zf, zt, 'liso', TEALB);
  // white emblem with a teal diagonal
  caja(0.75, 1.95, 5.4, 7.2, -0.32, zt, 'liso', 0xe4e9e9);
  cuad([0.8, 7.15, -0.335], [1.9, 7.15, -0.335], [0.8, 5.9, -0.335], [0.8, 5.9, -0.335], 'liso', TEALB);
  // E
  L(2.15, 2.4, 5.5, 7.1);
  L(2.4, 3.0, 5.5, 5.75); L(2.4, 2.9, 6.18, 6.42); L(2.4, 3.0, 6.85, 7.1);
  // G
  L(3.2, 3.45, 5.65, 6.95);
  L(3.3, 4.2, 6.85, 7.1); L(3.3, 4.2, 5.5, 5.75);
  L(3.97, 4.22, 5.75, 6.35); L(3.75, 3.97, 6.15, 6.35);
  // L
  L(4.42, 4.67, 5.5, 7.1); L(4.67, 5.2, 5.5, 5.75);
  // O
  L(5.35, 5.6, 5.68, 6.92); L(6.15, 6.4, 5.68, 6.92);
  L(5.48, 6.27, 6.85, 7.1); L(5.48, 6.27, 5.5, 5.75);

  // ---------- Right side: party wall with panel joints ----------
  for (let i = 1; i < 6; i++) {
    const z = 1 + i * 3.4;
    caja(X1, 14.85, 0, 8.2, z - 0.12, z + 0.12, 'concreto', 0x949591);
    caja(0.05, X0, 0, 8.2, z - 0.12, z + 0.12, 'concreto', 0x949591);
  }
  pano('der', 1.2, 4.1, 2.6, 6.2, 14.83, 'liso', TEAL);
  aviso('der', 1.4, 3.9, 4.4, 5.6, 14.85, 'EGLO', {fondo: TEAL, tinta: 0xffffff});
  pano('der', 1.8, 3.5, 3.5, 3.62, 14.85, 'liso', 0xe6efee);

  // ---------- Back ----------
  rejilla(0.8, 14.1, 5.4, 6.8, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: 0x55666b, marco: MARCO, nx: 3});
  }, {margenX: 0.35, margenY: 0});
  pano('fondo', 5.2, 9.2, 0, 3.6, ZB + 0.02, 'metal', 0x858b8e);
  for (let i = 1; i < 12; i++) {
    pano('fondo', 5.2, 9.2, i * 0.3 - 0.015, i * 0.3 + 0.015, ZB + 0.035, 'liso', 0x62686b);
  }
  pano('fondo', 11.4, 12.4, 0, 2.2, ZB + 0.02, 'metal', 0x5c6265);

  // ---------- Roof: perimeter parapets and low metal gable ----------
  caja(X0, 0.35, 8.2, 8.9, 0.3, ZB, 'liso', GRIS2);
  caja(14.55, X1, 8.2, 8.9, 0.3, ZB, 'liso', GRIS2);
  caja(0.35, 14.55, 8.2, 8.9, 21.05, ZB, 'liso', GRIS2);
  techo(0.35, 14.55, 0.3, 21.05, 8.22, 'concreto', 0x8b8c89);
  inclinado(0.35, 14.55, 8.22, 4.5, 8.85, 12.7, 'metal', 0xb9bec0);
  inclinado(0.35, 14.55, 8.85, 12.7, 8.22, 20.9, 'metal', 0xb0b5b7);
  for (let i = 0; i < 18; i++) {
    const x = 0.8 + i * 0.78;
    inclinado(x, x + 0.06, 8.25, 4.5, 8.88, 12.7, 'metal', 0x92999c);
    inclinado(x, x + 0.06, 8.88, 12.7, 8.25, 20.9, 'metal', 0x92999c);
  }
  // translucent roof sheets
  for (let i = 0; i < 3; i++) {
    const x = 2.42 + i * 4.68;
    inclinado(x, x + 0.7, 8.24, 4.5, 8.87, 12.7, 'liso', 0xd9dfdc);
    inclinado(x, x + 0.7, 8.87, 12.7, 8.24, 20.9, 'liso', 0xd9dfdc);
  }
  // rooftop equipment hidden behind the parapet
  caja(10.4, 11.8, 8.2, 8.95, 1.6, 2.8, 'metal', 0x9da3a5);
  caja(12.2, 13.4, 8.2, 8.85, 1.6, 2.8, 'metal', 0x9da3a5);
}
