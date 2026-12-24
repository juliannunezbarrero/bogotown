export const medidas = { ancho: 10.2, fondo: 13.6, alto: 11 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10.1;
  const BEIGE = 0xcdb78f, CREMA = 0xd8cdb6, BLANCO = 0xe2e0d9, OSCURO = 0x211d1b;
  const CAFE = 0x352a24, PIEDRA = 0xb5a58c, BORDE = 0x57524a, NEGRO = 0x151517;
  const F = 0.4;   // upper facade plane
  const G = 1.2;   // recessed ground floor plane
  const R = 1.9;   // back of the balcony recess

  // ---------- Massing ----------
  caja(0, W, 0, 3.8, G, 11.8, 'concreto', BEIGE);
  caja(0, 7.1, 0, 3.8, 11.8, 13.45, 'concreto', 0xc4b596);
  caja(0, W, 3.8, 7.15, R, 11.8, 'concreto', CREMA);
  caja(0, 7.1, 3.8, 7.15, 11.8, 13.45, 'concreto', 0xc4b596);
  caja(0, 4.5, 3.8, 7.4, F, R, 'concreto', BEIGE);
  // band and ceiling above the balcony, right end wall, balcony slab
  caja(4.5, W, 6.85, 7.4, F, R, 'concreto', BEIGE);
  caja(W - 0.14, W, 4.2, 6.85, F, R, 'concreto', CREMA);
  caja(4.5, W, 3.8, 4.2, F, R, 'concreto', CREMA);
  // oblique return of the projecting volume
  cuad([4.5, 4.2, F], [5.0, 4.2, R], [5.0, 6.85, R], [4.5, 6.85, F], 'concreto', CREMA);

  // ---------- Entrance platform and steps ----------
  caja(0, W, 0, 0.45, 0.3, G, 'concreto', PIEDRA);
  caja(0, W, 0, 0.3, -0.05, 0.3, 'concreto', 0xaa9a82);
  caja(0, W, 0, 0.15, -0.4, -0.05, 'concreto', PIEDRA);

  // ---------- Roof ----------
  caja(0, W, 7.4, 7.5, 0.3, 0.75, 'concreto', BORDE);
  techo(0, W, 0.75, R, 7.41, 'concreto', 0x85817a);
  techo(0, W, R, 11.8, 7.16, 'concreto', 0x85817a);
  caja(0, 0.15, 7.15, 7.45, R, 8, 'concreto', 0xb3a88f);
  caja(W - 0.15, W, 7.15, 7.45, R, 11.8, 'concreto', 0xb3a88f);
  caja(7.1, W - 0.15, 7.15, 7.45, 11.65, 11.8, 'concreto', 0xb3a88f);

  // rear upper volume
  caja(0, 7.1, 7.15, 9.2, 8, 13.45, 'concreto', 0xd6d3ca);
  pano('fondo', 0, 7.1, 7.15, 9.2, 13.46, 'concreto', 0xb9a783);
  caja(0, 7.1, 9.2, 9.28, 8, 13.48, 'concreto', 0x77736b);
  ventana('izq', 9.6, 10.8, 7.7, 8.4, 0, {vidrio: 0x5d6668, marco: 0x8a8a84, nx: 3, saliente: 0});
  ventana('frente', 1.2, 2.6, 7.75, 8.75, 8, {vidrio: 0x5d6668, marco: 0x6b6862, nx: 2});
  caja(4.0, 4.9, 7.15, 9.0, 7.94, 8, 'metal', 0x6a6259);

  // water tank
  const n = 12;
  const anillo = (r, y) => {
    const q = [];
    for (let i = 0; i < n; i++) {
      const a = i * Math.PI * 2 / n;
      q.push([6.1 + r * Math.cos(a), y, 9.2 + r * Math.sin(a)]);
    }
    return q;
  };
  const muro = (A, B, c) => {
    for (let i = 0; i < n; i++) {
      const k = (i + 1) % n;
      cuad(A[i], A[k], B[k], B[i], 'liso', c);
    }
  };
  const t0 = anillo(0.72, 9.27), t1 = anillo(0.86, 10.55), t2 = anillo(0.92, 10.55);
  const t3 = anillo(0.92, 10.7), t4 = anillo(0.6, 10.9);
  muro(t0, t1, 0x555a5a);
  muro(t1, t2, 0x414646);
  muro(t2, t3, 0x414646);
  muro(t3, t4, 0x606565);
  for (let i = 0; i < 5; i++) cuad(t4[i], t4[i + 1], t4[10 - i], t4[11 - i], 'liso', 0x606565);
  // small roof pipes
  caja(6.75, 6.81, 9.27, 10.4, 8.15, 8.21, 'liso', 0xd5d5d0);
  caja(4.9, 4.96, 9.27, 10.1, 8.15, 8.21, 'liso', 0xd5d5d0);

  // ---------- Upper left window with white surround ----------
  caja(1.0, 1.28, 5.1, 7.0, 0.22, F, 'liso', BLANCO);
  caja(3.1, 3.3, 5.1, 7.0, 0.22, F, 'liso', BLANCO);
  caja(1.28, 3.1, 6.82, 7.0, 0.22, F, 'liso', BLANCO);
  caja(0.95, 3.35, 5.0, 5.12, 0.16, F, 'concreto', 0x8f8b82);
  ventana('frente', 1.28, 2.5, 5.12, 6.82, F, {vidrio: 0x596264, marco: CAFE, grosor: 0.06});
  ventana('frente', 2.5, 3.1, 5.12, 6.45, F, {vidrio: 0x525b5d, marco: CAFE, grosor: 0.06});
  ventana('frente', 2.5, 3.1, 6.45, 6.82, F, {vidrio: 0x626b6d, marco: CAFE, grosor: 0.05});
  // light repair patch on the plaster
  pano('frente', 3.6, 4.35, 5.08, 5.5, F - 0.01, 'liso', 0xd9ccb0);

  // ---------- Balcony recess ----------
  caja(5.1, 6.5, 4.2, 6.8, R - 0.07, R, 'metal', CAFE);
  caja(5.24, 6.36, 4.22, 6.28, R - 0.11, R - 0.07, 'liso', 0x8b412c);
  pano('frente', 5.24, 6.36, 6.36, 6.72, R - 0.08, 'vidrio', 0x2b2e30);
  caja(6.22, 6.28, 5.15, 5.3, R - 0.15, R - 0.11, 'metal', 0xb8a46a);

  caja(6.5, 9.96, 4.2, 5.05, R - 0.05, R, 'liso', BLANCO);
  for (let x = 6.75; x < 9.9; x += 0.27)
    pano('frente', x, x + 0.025, 4.2, 5.02, R - 0.06, 'liso', 0x9b9992);
  const persiana = 0xb8bebd;
  ventana('frente', 6.5, 7.2, 5.05, 6.35, R, {vidrio: persiana, marco: CAFE});
  ventana('frente', 6.5, 7.2, 6.35, 6.8, R, {vidrio: 0xa4abaa, marco: CAFE});
  ventana('frente', 7.2, 8.3, 5.05, 6.8, R, {vidrio: persiana, marco: CAFE});
  ventana('frente', 8.3, 9.45, 5.05, 6.8, R, {vidrio: persiana, marco: CAFE});
  ventana('frente', 9.45, 9.96, 5.05, 6.35, R, {vidrio: persiana, marco: CAFE});
  ventana('frente', 9.45, 9.96, 6.35, 6.8, R, {vidrio: 0xa4abaa, marco: CAFE});

  baranda('frente', 4.52, 9.96, 4.2, 0.5, {alto: 0.95, color: 0xb9b5aa, cada: 0.2});

  // ---------- Main sign ----------
  caja(4.1, W, 3.75, 4.6, 0.24, F, 'liso', NEGRO);
  aviso('frente', 4.12, W - 0.02, 3.77, 4.58, 0.225, 'De LAVALLE', {fondo: 0x151517, tinta: 0xf1f0ec});

  // ---------- Ground floor: gate with poster ----------
  caja(0.6, 2.35, 0.45, 3.65, G - 0.03, G, 'metal', 0x4a4640);
  pano('frente', 0.72, 2.23, 0.55, 3.55, G - 0.04, 'vidrio', 0x4e5252);
  pano('frente', 0.95, 2.1, 0.95, 3.15, G - 0.05, 'liso', 0xa6a7a4);
  // abstract grey portrait of the poster
  cuad([1.05, 0.95, G - 0.06], [2.05, 0.95, G - 0.06], [1.85, 1.75, G - 0.06], [1.25, 1.75, G - 0.06], 'liso', 0x5e6060);
  cuad([1.3, 1.75, G - 0.06], [1.82, 1.75, G - 0.06], [1.9, 2.85, G - 0.06], [1.25, 2.85, G - 0.06], 'liso', 0x6c6e6d);
  cuad([1.4, 1.95, G - 0.07], [1.7, 1.95, G - 0.07], [1.76, 2.65, G - 0.07], [1.36, 2.65, G - 0.07], 'liso', 0xc4c4c0);
  const REJA = 0x81776b;
  for (let i = 0; i <= 10; i++) {
    const x = 0.62 + i * 0.168;
    caja(x, x + 0.03, 0.45, 3.65, G - 0.16, G - 0.13, 'metal', REJA);
  }
  for (const y of [0.55, 0.95, 1.9, 2.75, 3.2, 3.6])
    caja(0.6, 2.35, y, y + 0.04, G - 0.17, G, 'metal', REJA);
  caja(1.72, 1.9, 1.75, 1.98, G - 0.19, G - 0.12, 'metal', 0x5b534b);
  // house number and lamp
  pano('frente', 0.17, 0.47, 3.1, 3.24, G - 0.01, 'liso', 0x2b2927);

  // ---------- Narrow stone/brick cladding ----------
  caja(2.35, 4.78, 0.45, 3.8, G - 0.08, G, 'ladrillo', 0xbfa277);
  for (let i = 0; i < 30; i++) {
    const y = 0.5 + i * 0.109;
    caja(2.35, 4.78, y, y + 0.06, G - 0.105, G - 0.08, 'liso', i % 3 === 0 ? 0xb79a6e : (i % 3 === 1 ? 0xc9ae83 : 0xc0a47a));
  }
  pano('frente', 4.45, 4.7, 3.58, 3.7, G - 0.11, 'liso', 0xe0ded5);

  // ---------- Shopfront ----------
  caja(4.78, W, 3.36, 3.8, G - 0.06, G, 'liso', 0xa99b86);
  for (const x of [6.42, 8.2]) pano('frente', x, x + 0.05, 3.36, 3.8, G - 0.07, 'metal', CAFE);
  caja(4.78, W, 3.26, 3.36, G - 0.12, G, 'metal', CAFE);
  // entrance: dark opening and glazed leaves
  pano('frente', 4.85, 6.45, 0.45, 3.26, G - 0.02, 'liso', OSCURO);
  ventana('frente', 4.88, 5.45, 0.47, 3.24, G - 0.03, {vidrio: 0x292523, marco: CAFE, grosor: 0.09});
  ventana('frente', 5.45, 6.42, 0.47, 3.24, G - 0.03, {vidrio: 0x1e1b1a, marco: CAFE, grosor: 0.06});
  caja(5.36, 5.4, 1.4, 1.85, G - 0.15, G - 0.03, 'metal', 0xa09a90);
  caja(4.76, 4.88, 0.45, 3.36, G - 0.13, G, 'metal', CAFE);
  caja(6.42, 6.56, 0.45, 3.36, G - 0.13, G, 'metal', CAFE);
  // door mat
  caja(4.7, 6.35, 0.45, 0.47, 0.6, 1.08, 'liso', 0x242424);
  // large display window
  caja(6.56, W, 0.45, 0.65, G - 0.1, G, 'liso', CAFE);
  ventana('frente', 6.56, 9.98, 0.65, 3.26, G - 0.02, {vidrio: 0x454c4c, marco: CAFE, grosor: 0.08});
  caja(9.98, W, 0.45, 3.36, G - 0.12, G, 'metal', CAFE);
  aviso('frente', 7.15, 9.35, 1.65, 2.05, G - 0.09, 'All you need is love !', {fondo: 0x454c4c, tinta: 0xee9aa5});

  // ---------- Back (inferred) ----------
  for (const x of [0.9, 4.0]) {
    ventana('fondo', x, x + 1.9, 4.9, 6.3, 13.45, {vidrio: 0x5d6668, marco: 0x5b5148, nx: 2});
    ventana('fondo', x, x + 1.9, 7.8, 8.8, 13.46, {vidrio: 0x5d6668, marco: 0x5b5148, nx: 2});
  }
  ventana('fondo', 0.9, 2.8, 1.3, 2.7, 13.45, {vidrio: 0x4d5557, marco: 0x5b5148, nx: 2});
  caja(4.4, 5.4, 0, 2.2, 13.45, 13.5, 'metal', 0x5b5148);
  ventana('fondo', 7.8, 9.4, 4.9, 6.3, 11.8, {vidrio: 0x5d6668, marco: 0x5b5148, nx: 2});
  ventana('fondo', 7.8, 9.4, 1.2, 2.6, 11.8, {vidrio: 0x4d5557, marco: 0x5b5148, nx: 2});
}
