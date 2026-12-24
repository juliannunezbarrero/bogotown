export const medidas = { ancho: 10.3, fondo: 24.7, alto: 6.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10.3, ZB = 17, ZF = 24.7;
  const beige = 0xc6b18f, claro = 0xd2c1a2, oscuro = 0xa8957a, junta = 0x9c8a6e;
  const blanco = 0xe6e6e2, vid = 0x4d5a62, marco = 0xd9d8d2, rojo = 0x6e3a30;

  // ---------- Volumes ----------
  caja(0, W, 0, 3.2, 1.3, ZB, 'concreto', beige);          // recessed ground floor
  caja(0, 0.2, 0, 3.2, 0, 1.3, 'concreto', beige);         // party wall ends
  caja(W - 0.2, W, 0, 3.2, 0, 1.3, 'concreto', beige);
  caja(0, W, 3.2, 5.92, 0.3, ZB, 'concreto', beige);       // upper floor
  caja(0, W, 0, 3.1, ZB, ZF, 'concreto', oscuro);          // low rear volume
  caja(0, W, 3.1, 3.25, ZB, ZF, 'concreto', 0x8d8a83);

  // ---------- Upper floor relief ----------
  caja(0, 0.42, 3.2, 5.92, 0, 0.3, 'concreto', oscuro);    // left pier
  caja(4.33, 6.3, 3.2, 5.92, 0, 0.3, 'concreto', claro);   // central panelled wall
  caja(6.3, W, 3.2, 5.92, 0.12, 0.3, 'concreto', beige);   // right bay
  caja(10.08, W, 3.2, 5.92, 0, 0.12, 'concreto', oscuro);
  caja(0.42, 4.4, 3.58, 4.12, -0.15, 0.3, 'concreto', claro);   // ledge under left window
  caja(0.42, 4.4, 4.12, 4.18, -0.2, 0.3, 'concreto', oscuro);
  caja(0.42, 4.33, 3.2, 3.58, 0.08, 0.3, 'concreto', beige);
  caja(0, W, 3.12, 3.24, -0.1, 1.3, 'concreto', 0xb49c80); // lower lip of the slab

  // Panel joints
  for (const y of [3.85, 4.55, 5.25]) pano('frente', 4.35, 6.28, y, y + 0.018, -0.008, 'liso', junta);
  pano('frente', 5.3, 5.318, 3.24, 5.92, -0.008, 'liso', junta);
  pano('frente', 6.31, 6.35, 3.24, 5.92, 0.11, 'liso', 0x5d5143);
  for (const x of [7.6, 8.8]) pano('frente', x, x + 0.018, 3.24, 4.22, 0.11, 'liso', junta);
  pano('frente', 6.35, 10.08, 3.72, 3.738, 0.11, 'liso', junta);

  // ---------- Upper windows: narrow / wide / narrow ----------
  const triple = (a, b, c, d, y0, y1, p) => {
    ventana('frente', a, b, y0, y1, p, {vidrio: 0x7c8585, marco, grosor: 0.05});
    ventana('frente', b, c, y0, y1, p, {vidrio: vid, marco, grosor: 0.05});
    ventana('frente', c, d, y0, y1, p, {vidrio: 0x7c8585, marco, grosor: 0.05});
    caja(a - 0.07, d + 0.07, y0 - 0.08, y0, p - 0.12, p, 'liso', marco);
    caja(a - 0.07, a, y0, y1, p - 0.09, p, 'liso', marco);
    caja(d, d + 0.07, y0, y1, p - 0.09, p, 'liso', marco);
  };
  triple(0.92, 1.32, 3.34, 3.74, 4.3, 5.74, 0.3);
  triple(6.58, 6.95, 9.25, 9.75, 4.36, 5.82, 0.12);
  // Letting sign behind the left window
  aviso('frente', 2.28, 3.26, 5.42, 5.68, 0.22, 'SE ARRIENDA', {fondo: 0xe5ded2, tinta: 0xd6502c});
  aviso('frente', 2.28, 3.26, 5.2, 5.42, 0.22, '321 601 57 57', {fondo: 0xe5ded2, tinta: 0x222222});
  aviso('frente', 2.28, 3.26, 4.98, 5.2, 0.22, '601 746 94 48', {fondo: 0xe5ded2, tinta: 0x222222});

  // ---------- Roof ----------
  caja(0, W, 5.92, 6.08, -0.45, ZB, 'concreto', 0xa3937c);
  caja(0, W, 6.08, 6.2, -0.52, ZB, 'concreto', 0x77736b);
  inclinado(0, W, 6.2, 0.2, 6.68, 8.5, 'concreto', 0x9a9891);
  inclinado(0, W, 6.68, 8.5, 6.2, ZB, 'concreto', 0x9a9891);
  for (const x of [0, W]) {
    cuad([x, 6.15, 0.2], [x, 6.2, 0.2], [x, 6.68, 8.5], [x, 6.15, 8.5], 'concreto', oscuro);
    cuad([x, 6.15, 8.5], [x, 6.68, 8.5], [x, 6.2, ZB], [x, 6.15, ZB], 'concreto', oscuro);
  }
  caja(0, W, 6.6, 6.7, 8.4, 8.6, 'concreto', 0x85827b);

  // ---------- Ground floor (plane z = 1.3) ----------
  const G = 1.3;
  pano('frente', 0.2, W - 0.2, 2.75, 3.12, G - 0.01, 'ladrillo', rojo);
  // Entrance door
  caja(0.55, 1.6, 0.1, 2.5, G - 0.06, G, 'liso', 0x8a6b50);
  caja(1.45, 1.5, 1.1, 1.35, G - 0.11, G - 0.05, 'metal', 0xb9b9b5);
  // White louvred door
  caja(1.95, 3.1, 0.1, 2.7, G - 0.06, G, 'metal', 0xd8d5cd);
  for (let i = 0; i < 16; i++)
    pano('frente', 2.03, 3.02, 0.25 + i * 0.15, 0.29 + i * 0.15, G - 0.068, 'liso', 0x9b9890);
  // Brick piers
  caja(3.15, 3.75, 0.1, 2.75, G - 0.08, G, 'ladrillo', rojo);
  caja(5.85, 6.95, 0.1, 2.75, G - 0.08, G, 'ladrillo', rojo);
  caja(9.75, 10.1, 0.1, 2.75, G - 0.08, G, 'ladrillo', rojo);
  // Glazing with white security grilles
  const reja = (a, b, y0, y1, n) => {
    ventana('frente', a, b, y0, y1, G, {vidrio: 0x2f383d, marco: blanco, nx: 3, ny: 2});
    for (let i = 0; i <= n; i++) {
      const x = a + (b - a - 0.03) * i / n;
      caja(x, x + 0.03, y0, y1, G - 0.11, G - 0.05, 'metal', blanco);
    }
    for (const t of [0.33, 0.66]) {
      const y = y0 + (y1 - y0) * t;
      caja(a, b, y, y + 0.035, G - 0.12, G - 0.05, 'metal', blanco);
    }
  };
  reja(3.8, 5.8, 0.15, 2.7, 13);
  reja(7.0, 9.7, 0.75, 2.7, 17);
  caja(7.0, 9.7, 0.1, 0.72, G - 0.06, G, 'ladrillo', rojo);

  // ---------- Forecourt and front fence ----------
  caja(0, W, 0, 0.1, -1.45, 1.3, 'ladrillo', 0xa3695a);
  const f0 = -1.36, f1 = -1.32;
  // White masonry meter pillar
  caja(0, 1.0, 0, 2.55, -1.45, -1.05, 'concreto', 0xdeddd8);
  caja(0, 1.0, 2.55, 2.62, -1.48, -1.02, 'concreto', 0xc4c2bb);
  caja(0.25, 0.85, 1.5, 2.3, -1.48, -1.45, 'metal', 0xa9aba7);
  rejilla(0.29, 0.81, 1.54, 2.26, 3, 3, (a, b, c, d) => {
    pano('frente', a, b, c, d, -1.486, 'liso', 0x666a68);
  }, {margenX: 0.03, margenY: 0.03});
  caja(0.35, 0.85, 0.2, 0.85, -1.48, -1.45, 'metal', 0x8f918b);
  for (let i = 0; i < 5; i++) pano('frente', 0.4, 0.8, 0.27 + i * 0.11, 0.32 + i * 0.11, -1.486, 'liso', 0x55584f);
  // Pickets and rails
  for (let i = 0; i < 50; i++) {
    const x = 1.08 + i * 0.184;
    caja(x, x + 0.045, 0.1, 2.4, f0, f1, 'metal', blanco);
    caja(x - 0.012, x + 0.057, 2.4, 2.46, f0 - 0.01, f1 + 0.01, 'metal', blanco);
  }
  for (const y of [0.25, 1.25, 2.2]) caja(1.0, W, y, y + 0.06, f0 + 0.01, f1 + 0.03, 'metal', blanco);
  // Posts
  for (const [x, h] of [[1.0, 2.9], [2.7, 2.9], [6.05, 2.6], [7.8, 2.9], [W - 0.1, 2.7]])
    caja(x, x + 0.1, 0.05, h, -1.4, -1.28, 'metal', 0xe9e9e6);
  caja(6.15, 6.4, 1.0, 1.4, -1.4, -1.3, 'metal', 0xcfcfca);
  // RENTA banner fixed to the fence
  caja(3.4, 4.95, 1.3, 2.32, -1.39, -1.35, 'liso', 0xe9e4dc);
  aviso('frente', 3.4, 4.95, 1.98, 2.32, -1.4, 'RENTA', {fondo: 0xe9e4dc, tinta: 0xcf2a22});
  aviso('frente', 3.4, 4.95, 1.72, 1.98, -1.4, '321 6315 727', {fondo: 0xe9e4dc, tinta: 0x1c1c1c});
  aviso('frente', 3.4, 4.95, 1.46, 1.72, -1.4, '319 3166 481', {fondo: 0xe9e4dc, tinta: 0x1c1c1c});
  aviso('frente', 3.4, 4.95, 1.3, 1.46, -1.4, 'VENTAS COMISIONES Y SERVICIOS', {fondo: 0xcf2a22, tinta: 0xffffff});

  // ---------- Party walls: blank, with subtle slab line ----------
  pano('izq', 0.3, ZB, 3.12, 3.24, -0.005, 'concreto', oscuro);
  pano('der', 0.3, ZB, 3.12, 3.24, W + 0.005, 'concreto', oscuro);

  // ---------- Back ----------
  for (const [a, b] of [[1.0, 3.4], [4.3, 6.0], [6.9, 9.3]])
    ventana('fondo', a, b, 4.2, 5.55, ZB, {vidrio: vid, marco, nx: 3});
  ventana('fondo', 1.0, 3.6, 1.0, 2.4, ZF, {vidrio: vid, marco, nx: 3});
  ventana('fondo', 6.4, 9.2, 1.0, 2.4, ZF, {vidrio: vid, marco, nx: 3});
  pano('fondo', 4.5, 5.5, 0.05, 2.3, ZF + 0.005, 'metal', 0x8b8e8c);
}
