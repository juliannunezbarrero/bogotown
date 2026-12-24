export const medidas = { ancho: 14.6, fondo: 32, alto: 7.45 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BEIGE = 0xc2b498, BEIGE2 = 0xb3a589, OSC = 0x2a2624, MARCO = 0x37302b;
  const VID = 0x2c3136, GRIS = 0x8f8d86, MURO = 0xaaa294;
  const W = 14.6, D = 32;

  // ---------- Massing ----------
  caja(0, W, 0, 3.1, 1.6, D, 'concreto', MURO);
  caja(0, W, 3.1, 6.85, 0.7, D, 'concreto', MURO);
  techo(0.2, W - 0.2, 1.0, D - 0.2, 6.87, 'concreto', 0x77756f);
  // parapets
  caja(0, 0.2, 6.85, 7.15, 0.7, D, 'concreto', BEIGE2);
  caja(W - 0.2, W, 6.85, 7.15, 0.7, D, 'concreto', BEIGE2);
  caja(0.2, W - 0.2, 6.85, 7.15, D - 0.2, D, 'concreto', BEIGE2);
  caja(0.2, W - 0.2, 6.85, 7.15, 0.7, 0.95, 'concreto', BEIGE2);
  // roof lights and ridges
  for (let i = 0; i < 3; i++) {
    const z = 7 + i * 8;
    caja(5.6, 9.0, 6.85, 7.1, z, z + 2.4, 'metal', 0x8b8d8c);
    techo(5.75, 8.85, z + 0.15, z + 2.25, 7.12, 'vidrio', 0x8fa3aa);
  }

  // ---------- Battered concrete piers ----------
  const pil = [[0, 0.8], [4.15, 5.1], [9.4, 10.4], [13.6, 14.6]];
  const zb = -0.75, zt = -0.12, yt = 7.45;
  for (const [a, b] of pil) {
    caja(a, b, 0, yt, -0.1, 1.6, 'concreto', BEIGE);
    cuad([a, 0, zb], [b, 0, zb], [b, yt, zt], [a, yt, zt], 'concreto', BEIGE);
    cuad([a, 0, zb], [a, 0, -0.1], [a, yt, -0.1], [a, yt, zt], 'concreto', BEIGE2);
    cuad([b, 0, zb], [b, 0, -0.1], [b, yt, -0.1], [b, yt, zt], 'concreto', BEIGE2);
    cuad([a, yt, zt], [b, yt, zt], [b, yt, -0.1], [a, yt, -0.1], 'concreto', BEIGE2);
  }

  // ---------- Upper floor bays ----------
  const bays = [[0.8, 4.15], [5.1, 9.4], [10.4, 13.6]];
  for (const [a, b] of bays) {
    caja(a, b, 3.1, 7.1, 0.3, 0.7, 'liso', OSC);
    cuad([a, 3.09, 0.3], [b, 3.09, 0.3], [b, 3.09, 1.6], [a, 3.09, 1.6], 'liso', 0x5a5650);
  }

  // Bay 1: four tall dark panes
  ventana('frente', 0.85, 4.1, 4.35, 7.0, 0.29, {vidrio: 0x292a2c, marco: MARCO, nx: 4, ny: 1, grosor: 0.08});
  for (let i = 0; i <= 4; i++) {
    const x = 0.85 + i * 0.795;
    caja(x, x + 0.07, 4.35, 7.2, 0.12, 0.32, 'metal', MARCO);
  }
  caja(0.8, 4.15, 7.05, 7.2, 0.2, 0.7, 'liso', 0x3b342e);

  // Bay 2: large dark glazing with beige top beam
  ventana('frente', 5.15, 9.35, 4.4, 7.0, 0.29, {vidrio: VID, marco: MARCO, nx: 4, ny: 2, grosor: 0.08});
  caja(5.1, 9.4, 7.05, 7.32, 0.05, 0.7, 'concreto', 0xb9a67c);
  for (let i = 1; i < 4; i++) {
    const x = 5.15 + i * 1.05;
    caja(x - 0.04, x + 0.04, 4.4, 7.05, 0.16, 0.32, 'metal', MARCO);
  }
  // white panel in the glazing
  caja(7.55, 8.45, 4.95, 5.9, 0.12, 0.3, 'liso', 0xd3d6d8);

  // Bay 3: three-row grid, opaque lower band
  ventana('frente', 10.45, 13.55, 4.3, 7.05, 0.29, {vidrio: VID, marco: MARCO, nx: 4, ny: 2, grosor: 0.08});
  rejilla(10.45, 13.55, 3.55, 4.25, 4, 1, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, 0.28, 'vidrio', 0x1f2022);
  }, {margenX: 0.05, margenY: 0.03});
  for (let i = 0; i <= 4; i++) {
    const x = 10.42 + i * 0.773;
    caja(x, x + 0.07, 3.5, 7.2, 0.12, 0.32, 'metal', MARCO);
  }
  // slim security bars behind the lower panes' line
  for (let i = 0; i < 12; i++) {
    const x = 10.6 + i * 0.25;
    pano('frente', x, x + 0.03, 4.4, 5.65, 0.25, 'metal', 0x81735d);
  }
  caja(10.4, 13.6, 7.05, 7.2, 0.2, 0.7, 'liso', 0x3b342e);

  // ---------- Ground floor, bay 1: hardware store ----------
  caja(0.85, 4.12, 3.15, 4.3, -0.15, 0.32, 'metal', 0xb9bab7);
  aviso('frente', 1.75, 4.05, 3.72, 4.2, -0.17, 'FERRELÉCTRICOS', {fondo: 0xe2e2df, tinta: 0xb8322b});
  aviso('frente', 1.75, 4.05, 3.45, 3.72, -0.17, 'EL PROVEEDOR DEL NORTE S.A.S', {fondo: 0xe2e2df, tinta: 0x55585c});
  aviso('frente', 1.75, 4.05, 3.2, 3.45, -0.17, 'SERVICIO A DOMICILIO', {fondo: 0xe2e2df, tinta: 0x55585c});
  pano('frente', 0.92, 1.75, 3.2, 4.2, -0.17, 'liso', 0xe2e2df);
  pano('frente', 1.0, 1.65, 3.42, 4.02, -0.18, 'liso', 0xc8372c);
  cuad([1.35, 3.42, -0.19], [1.65, 3.42, -0.19], [1.65, 3.72, -0.19], [1.5, 3.72, -0.19], 'liso', 0xe2e2df);
  inclinado(0.85, 4.12, 2.95, -0.35, 3.17, 0.3, 'metal', 0x77776f);
  pano('frente', 0.8, 4.15, 0, 3.1, 1.58, 'liso', 0x25211d);
  aviso('frente', 0.9, 4.05, 2.62, 2.95, 1.55, 'CERRAJERÍA  PLOMERÍA  PINTURAS', {fondo: 0x2b2518, tinta: 0xe0b43a});
  ventana('frente', 0.9, 1.65, 0.75, 2.58, 1.57, {vidrio: 0x3b372c, marco: 0xa98a35, nx: 2, ny: 3});
  ventana('frente', 1.75, 3.15, 0.05, 2.58, 1.57, {vidrio: 0x24262a, marco: 0x3b3833, nx: 2});
  ventana('frente', 3.25, 4.05, 0.05, 2.58, 1.57, {vidrio: 0x353126, marco: 0xa98a35, nx: 2, ny: 5});
  caja(0.9, 1.65, 0, 0.75, 1.3, 1.6, 'liso', 0xb18a3a);

  // ---------- Ground floor, bay 2: restaurants ----------
  caja(5.6, 9.0, 3.3, 4.4, -0.12, 0.32, 'metal', 0x6f7d2c);
  aviso('frente', 5.63, 8.97, 3.33, 4.37, -0.14, 'Restaurantes', {fondo: 0xa9bd35, tinta: 0x26301a});
  inclinado(5.1, 9.4, 2.75, -0.7, 3.28, 0.3, 'metal', 0x6f756a);
  pano('frente', 5.1, 9.4, 2.62, 2.76, -0.7, 'metal', 0x5c6258);
  for (const x of [5.11, 9.39]) {
    cuad([x, 2.75, -0.7], [x, 2.75, 0.3], [x, 3.28, 0.3], [x, 3.27, 0.28], 'metal', 0x5c6258);
  }
  pano('frente', 5.1, 9.4, 0, 3.1, 1.58, 'liso', 0x211f1e);
  ventana('frente', 5.2, 6.6, 0.9, 2.75, 1.57, {vidrio: 0x34383a, marco: 0x4a4742, nx: 2});
  caja(5.1, 6.65, 0, 0.88, 1.45, 1.6, 'concreto', GRIS);
  ventana('frente', 6.75, 8.15, 0.03, 2.75, 1.57, {vidrio: 0x1d2023, marco: 0x4a4742, nx: 2});
  ventana('frente', 8.25, 9.3, 0.03, 2.75, 1.57, {vidrio: 0x303335, marco: 0x4a4742, ny: 2});
  // paper notices
  pano('frente', 5.45, 6.0, 1.95, 2.5, 1.49, 'liso', 0xd5d6d2);
  pano('frente', 8.5, 9.05, 1.75, 2.4, 1.49, 'liso', 0xd5d6d2);
  // unpainted render at the foot of the second pier
  caja(4.17, 5.08, 0, 2.6, -0.77, -0.1, 'concreto', 0x8c877c);

  // ---------- Ground floor, bay 3: corner shop ----------
  caja(10.42, 13.58, 2.95, 3.5, 0.05, 0.32, 'liso', 0x2b2a2c);
  aviso('frente', 10.5, 11.45, 2.98, 3.47, 0.03, 'PEPSI', {fondo: 0xc22c33, tinta: 0xffffff});
  aviso('frente', 11.45, 12.1, 2.98, 3.47, 0.03, 'TIENDA', {fondo: 0x274a9a, tinta: 0xffffff});
  inclinado(10.42, 13.58, 2.5, -0.75, 2.97, 0.06, 'liso', 0xc3323a);
  pano('frente', 10.42, 13.58, 2.32, 2.52, -0.75, 'liso', 0xa9262f);
  pano('frente', 10.4, 13.6, 0, 3.1, 1.58, 'liso', 0x7e2a2a);
  // red shop frame
  caja(10.4, 10.55, 0, 2.95, 0.3, 1.6, 'liso', 0xb42f33);
  caja(11.85, 12.0, 0, 2.95, 1.2, 1.6, 'liso', 0xb42f33);
  ventana('frente', 10.6, 11.8, 1.05, 2.6, 1.57, {vidrio: 0x4b5358, marco: 0xb42f33, nx: 2});
  caja(10.6, 11.8, 0, 1.03, 1.1, 1.6, 'liso', 0x27468c);
  aviso('frente', 10.7, 11.7, 0.25, 0.8, 1.08, 'TODO RICO', {fondo: 0xc22c33, tinta: 0xffffff});
  ventana('frente', 12.05, 13.5, 0.03, 2.6, 1.57, {vidrio: 0x2a2c2e, marco: 0x4b3b36, nx: 2, ny: 2});

  // black light box on the last pier
  caja(13.95, 14.25, 3.35, 3.95, -0.62, -0.1, 'metal', 0x1f1f20);

  // ---------- Party walls: blank, with structural joints ----------
  for (let i = 1; i < 6; i++) {
    const z = 1.6 + i * 5;
    pano('izq', z, z + 0.25, 0, 6.85, 0, 'concreto', BEIGE2);
    pano('der', z, z + 0.25, 0, 6.85, W, 'concreto', BEIGE2);
  }

  // ---------- Back facade (inferred) ----------
  rejilla(0.6, 14.0, 4.2, 6.0, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D - 0.07, {vidrio: 0x3a4247, marco: MARCO, nx: 4});
    ventana('fondo', a0, a1, 1.1, 2.5, D - 0.07, {vidrio: 0x3a4247, marco: MARCO, nx: 4});
  }, {margenX: 0.6, margenY: 0});
  pano('fondo', 6.75, 7.75, 0, 2.2, D, 'metal', 0x55524d);
}
