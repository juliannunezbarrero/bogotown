export const medidas = { ancho: 13.6, fondo: 20.8, alto: 7.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x202126, NEGRO2 = 0x292a30, JUNTA = 0x3b3c43, ROJO = 0xc3202f;
  const VID = 0x222a30, VIDCLARO = 0x6f8588, BLANCO = 0xf0f0ee, CONC = 0x9b968b;
  const H = 7.0, R = 0.5; // front parapet height, depth of facade recesses

  // ---------- Main volumes ----------
  caja(0, 13.6, 0, 6.6, R, 9, 'liso', NEGRO);
  caja(0, 13.6, 0, 5.4, 9, 20.8, 'concreto', CONC);

  // ---------- Facade skin, with real openings ----------
  caja(0, 0.9, 0, H, 0, R, 'liso', NEGRO);
  caja(0.9, 3.5, 2.65, 3.2, 0, R, 'liso', NEGRO);
  caja(3.1, 3.5, 0, 2.65, 0, R, 'liso', NEGRO);
  caja(0.9, 3.5, 5.6, H, 0, R, 'liso', NEGRO);
  caja(3.5, 6.3, 0, H, 0, R, 'liso', NEGRO);
  caja(6.3, 12.7, 5.0, H, 0, R, 'liso', NEGRO);
  caja(12.7, 13.6, 3.3, H, 0, R, 'liso', NEGRO);
  caja(13.1, 13.6, 0, 3.3, 0, R, 'liso', NEGRO);
  caja(6.5, 13.1, 3.0, 3.3, 0, R, 'liso', NEGRO2);
  caja(10.6, 11.2, 0, 3.0, -0.05, R, 'liso', NEGRO);

  // Parapets around the front volume and metal coping
  caja(0, 0.2, 6.6, H, R, 9, 'liso', NEGRO);
  caja(13.4, 13.6, 6.6, H, R, 9, 'liso', NEGRO);
  caja(0.2, 13.4, 6.6, H, 8.8, 9, 'liso', NEGRO);
  caja(0, 13.6, H, H + 0.05, -0.04, 0.25, 'metal', 0x34353b);
  techo(0.2, 13.4, R, 8.8, 6.62, 'concreto', 0x77766f);

  // Cladding joints
  const jv = (x, y0, y1) => pano('frente', x - 0.012, x + 0.012, y0, y1, -0.008, 'liso', JUNTA);
  const jh = (x0, x1, y) => pano('frente', x0, x1, y - 0.012, y + 0.012, -0.008, 'liso', JUNTA);
  jv(3.5, 0, H);
  jv(4.9, 0, H);
  jv(6.3, 5.0, H);
  jv(8.4, 5.0, H);
  jv(10.5, 5.0, H);
  jv(12.7, 3.3, H);
  jh(0, 13.6, 6.0);
  jh(3.5, 6.3, 4.6);
  jh(3.5, 6.3, 3.2);
  jh(3.5, 6.3, 1.6);
  jh(12.7, 13.6, 4.6);

  // ---------- Left bay: upper display window and glass door ----------
  ventana('frente', 0.9, 3.5, 3.2, 5.6, R, {vidrio: VIDCLARO, marco: 0x17181b, nx: 2, ny: 1});
  ventana('frente', 0.9, 3.1, 0.05, 2.65, R, {vidrio: VID, marco: 0x17181b, nx: 2, ny: 1});
  caja(1.9, 1.94, 0.9, 1.6, R - 0.1, R, 'metal', 0xa9abad);

  // ---------- Large red portal ----------
  caja(6.3, 6.52, 0, 5.0, -0.06, R, 'liso', ROJO);
  caja(6.52, 12.7, 4.84, 5.0, -0.06, R, 'liso', ROJO);
  // Upper glazing
  ventana('frente', 6.52, 12.7, 3.3, 4.84, R, {vidrio: VID, marco: 0x141518, nx: 4, ny: 1});
  // Ground floor glazing
  ventana('frente', 6.52, 8.3, 0.05, 3.0, R, {vidrio: VID, marco: 0x141518, nx: 2, ny: 1});
  caja(8.3, 8.7, 0, 3.0, 0, R, 'liso', ROJO);
  ventana('frente', 8.7, 10.6, 0.05, 3.0, R, {vidrio: 0x2b3035, marco: 0x141518, nx: 2, ny: 1});
  caja(9.55, 9.58, 0.9, 1.7, R - 0.12, R, 'metal', 0xb4b6b8);
  caja(9.72, 9.75, 0.9, 1.7, R - 0.12, R, 'metal', 0xb4b6b8);
  ventana('frente', 11.2, 13.1, 0.05, 3.0, R, {vidrio: VID, marco: 0x141518, nx: 2, ny: 1});

  // Entrance canopy
  caja(5.7, 11.3, 3.08, 3.3, -1.1, 0, 'metal', 0x25262b);
  caja(5.7, 11.3, 3.27, 3.33, -1.14, -1.08, 'metal', 0x44454c);

  // Promotional graphics on the glass
  aviso('frente', 8.95, 9.4, 1.05, 2.0, R - 0.07, '-50%', {fondo: ROJO, tinta: 0xffffff});
  aviso('frente', 11.55, 12.75, 2.45, 2.75, R - 0.07, 'PUMA', {fondo: 0x15161a, tinta: 0xffffff});
  pano('frente', 11.45, 12.0, 0.3, 1.0, R - 0.07, 'liso', 0xa82a30);

  // ---------- PUMA block letters ----------
  const z0 = 0.34, z1 = R;
  const b = (x0, x1, y0, y1) => caja(x0, x1, y0, y1, z0, z1, 'liso', BLANCO);
  const yb = 3.45, yt = 4.1, ym = 3.7;
  // P
  b(7.65, 7.84, yb, yt);
  b(7.84, 8.2, yt - 0.13, yt);
  b(7.84, 8.2, ym, ym + 0.13);
  b(8.03, 8.2, ym + 0.13, yt - 0.13);
  // U
  b(8.3, 8.48, yb, yt);
  b(8.68, 8.86, yb, yt);
  b(8.48, 8.68, yb, yb + 0.14);
  // M
  b(8.96, 9.13, yb, yt);
  b(9.49, 9.66, yb, yt);
  cuad([9.13, yt, z0], [9.31, yb + 0.22, z0], [9.31, yb, z0], [9.13, yt - 0.25, z0], 'liso', BLANCO);
  cuad([9.49, yt, z0], [9.31, yb + 0.22, z0], [9.31, yb, z0], [9.49, yt - 0.25, z0], 'liso', BLANCO);
  // A
  b(9.76, 9.94, yb, yt);
  b(10.14, 10.32, yb, yt);
  b(9.94, 10.14, yt - 0.13, yt);
  b(9.94, 10.14, ym - 0.05, ym + 0.08);

  // Leaping cat, white silhouette fixed to the glass
  const zc = R - 0.07;
  const q = (a, c, d, e) => cuad([a[0], a[1], zc], [c[0], c[1], zc], [d[0], d[1], zc], [e[0], e[1], zc], 'liso', BLANCO);
  q([10.78, 4.16], [11.18, 4.15], [11.22, 3.98], [10.84, 3.92]);  // back
  q([11.15, 4.16], [11.43, 4.32], [11.5, 4.16], [11.2, 3.96]);    // shoulders
  q([11.4, 4.3], [11.53, 4.4], [11.64, 4.24], [11.48, 4.15]);     // head
  q([11.5, 4.36], [11.55, 4.47], [11.58, 4.36], [11.54, 4.32]);   // ear
  q([11.14, 4.04], [11.26, 4.02], [11.46, 3.8], [11.38, 3.78]);   // front leg
  q([11.36, 3.82], [11.46, 3.82], [11.56, 3.9], [11.52, 3.95]);   // front paw
  q([10.78, 4.14], [10.98, 3.98], [10.88, 3.78], [10.75, 3.86]);  // haunch
  q([10.76, 3.87], [10.88, 3.8], [10.76, 3.6], [10.69, 3.62]);    // hind leg
  q([10.8, 4.16], [10.8, 4.07], [10.6, 4.18], [10.58, 4.24]);     // tail
  q([10.6, 4.24], [10.62, 4.16], [10.44, 4.27], [10.45, 4.32]);   // tail tip

  // Entrance threshold
  caja(0, 13.6, 0, 0.1, -0.6, 0, 'concreto', 0xaaa69b);

  // ---------- Left side: dark front return, concrete and brick party wall ----------
  for (let z = 2; z < 9; z += 2.3) {
    pano('izq', z, z + 0.025, 0, H, -0.0, 'liso', JUNTA);
  }
  caja(0, 0.2, 5.4, 5.75, 9, 20.8, 'concreto', 0x8d897f);
  caja(13.4, 13.6, 5.4, 5.75, 9, 20.8, 'concreto', 0x8d897f);
  caja(0.2, 13.4, 5.4, 5.75, 20.6, 20.8, 'concreto', 0x8d897f);
  pano('izq', 10, 15.2, 0, 2.7, 0, 'ladrillo', 0x9a5b43);

  // ---------- Rear roof ----------
  inclinado(0.2, 13.4, 5.95, 9, 5.45, 20.6, 'metal', 0x85888a);
  for (let i = 0; i < 3; i++) {
    const x = 2.2 + i * 3.8;
    caja(x, x + 1.3, 5.4, 6.05, 12.5, 15.5, 'metal', 0x9da3a5);
    techo(x + 0.1, x + 1.2, 12.6, 15.4, 6.07, 'vidrio', 0x8fa3aa);
  }
  // Mechanical units on the front roof
  caja(9.2, 11.0, 6.6, 7.1, 5.6, 7.0, 'metal', 0xa3a5a4);
  caja(3.0, 4.2, 6.6, 7.05, 6.0, 7.2, 'metal', 0x929594);

  // ---------- Back facade ----------
  rejilla(0.6, 13.0, 3.3, 4.7, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 20.74, {vidrio: 0x56666d, marco: 0x4b4d50, saliente: 0.05, nx: 2, ny: 1});
    // The rear glass sits on a slim lintel and sill flush with the wall
    pano('fondo', a0, a1, y0, y1, 20.8, 'vidrio', 0x56666d);
  }, {margenX: 0.6, margenY: 0.05});
  pano('fondo', 5.8, 7.8, 0, 2.5, 20.8, 'metal', 0x55585b);
}
