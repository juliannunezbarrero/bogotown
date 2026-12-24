export const medidas = { ancho: 12.9, fondo: 6.9, alto: 3.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0xa9a6a1, ROJO = 0xb92f3a, ROJO_OSC = 0xa32833, CUB = 0x8b8a87;
  const NEGRO = 0x25272a, MADERA = 0x6b4a35, ZOC = 0x77756f, BLANCO = 0xd8d5cc;
  const yb = 2.45, yr = 3.5, yt = 3.8;

  // two-tone solid: grey wall below, red band above, flat roof
  const cuerpo = (x0, x1, z0, z1) => {
    caja(x0, x1, 0, yb, z0, z1, 'liso', GRIS);
    caja(x0, x1, yb, yr, z0, z1, 'liso', ROJO);
    techo(x0, x1, z0, z1, yr + 0.01, 'concreto', CUB);
  };
  const pret = (x0, x1, z0, z1, h) => caja(x0, x1, yr, h, z0, z1, 'liso', ROJO);

  // ---------- LEFT VOLUME ----------
  cuerpo(0.1, 2.6, 1.0, 5.7);
  cuerpo(2.6, 5.0, 0.0, 5.7);
  cuerpo(2.9, 5.0, 5.7, 6.9);

  // oblique part, receding towards the planted gap
  const muro = (a, b, y0, y1, col) =>
    cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], 'liso', col);
  const P = [5.0, 0.0], Q = [7.4, 1.4], R = [7.4, 6.9], S = [5.0, 6.9];
  for (const [a, b] of [[P, Q], [Q, R], [R, S]]) {
    muro(a, b, 0, yb, GRIS);
    muro(a, b, yb, yt, ROJO);
  }
  cuad([5.0, yr + 0.01, 0], [7.4, yr + 0.01, 1.4], [7.4, yr + 0.01, 6.9], [5.0, yr + 0.01, 6.9], 'concreto', CUB);
  // oblique parapet thickness
  muro([5.0, 0.17], [7.25, 1.49], yr, yt, ROJO_OSC);
  cuad([5.0, yt, 0], [7.4, yt, 1.4], [7.25, yt, 1.49], [5.0, yt, 0.17], 'liso', ROJO);
  pret(7.25, 7.39, 1.49, 6.75, yt);
  pret(5.0, 7.39, 6.75, 6.89, yt);

  // parapets of the left volume
  pret(0.1, 2.6, 1.0, 1.15, yt);
  pret(0.1, 0.25, 1.15, 5.55, yt);
  pret(0.1, 2.9, 5.55, 5.7, yt);
  pret(2.6, 5.0, 0.0, 0.15, yt);
  pret(2.6, 2.75, 0.15, 1.15, yt);
  pret(2.9, 3.05, 5.55, 6.9, yt);
  pret(3.05, 5.0, 6.75, 6.9, yt);

  // narrow slot windows and service door
  const v = {vidrio: 0x38434a, marco: 0x55575a, grosor: 0.05, saliente: 0.04};
  ventana('frente', 0.75, 1.1, 1.2, 2.1, 1.0, v);
  ventana('frente', 1.6, 1.95, 1.2, 2.1, 1.0, v);
  ventana('frente', 2.85, 3.2, 1.2, 2.1, 0.0, v);
  caja(3.6, 4.5, 0, 2.15, -0.05, 0.02, 'metal', 0x8c8981);
  caja(3.67, 4.43, 0.02, 2.08, -0.07, 0, 'liso', BLANCO);
  caja(4.3, 4.35, 0.95, 1.12, -0.12, -0.05, 'metal', NEGRO);
  caja(3.5, 4.7, yb - 0.03, yb + 0.04, -0.3, 0.02, 'liso', BLANCO);

  // left side
  ventana('izq', 1.5, 2.1, 1.2, 2.15, 0.1, v);
  ventana('izq', 3.9, 4.5, 1.2, 2.15, 0.1, v);

  // ---------- PLANTED GAP WITH GREEN GLASS SCREEN ----------
  caja(7.4, 8.3, 0, 3.3, 2.2, 6.9, 'liso', GRIS);
  techo(7.4, 8.3, 2.2, 6.9, 3.31, 'concreto', CUB);
  ventana('frente', 7.42, 8.28, 0.1, 3.28, 2.2,
    {vidrio: 0x48634a, marco: 0x343a36, grosor: 0.05, saliente: 0.05, nx: 3, ny: 2});

  // ---------- RIGHT VOLUME ----------
  const X0 = 8.3, X1 = 12.6, H = 3.88;
  const e0 = 10.1, e1 = 11.7, ez = 0.9;
  caja(X0, e0, 0, yb, 0, 6.9, 'liso', GRIS);
  caja(e1, X1, 0, yb, 0, 6.9, 'liso', GRIS);
  caja(e0, e1, 0, yb, ez, 6.9, 'liso', GRIS);
  caja(X0, X1, yb, yr, 0, 6.9, 'liso', ROJO);
  techo(X0, X1, 0, 6.9, yr + 0.01, 'concreto', CUB);
  pret(X0, X1, 0, 0.15, H);
  pret(X0, X1, 6.75, 6.9, H);
  pret(X0, X0 + 0.15, 0.15, 6.75, H);
  pret(X1 - 0.15, X1, 0.15, 6.75, H);

  // thin slab over the entrance
  caja(9.75, 11.75, yb - 0.02, yb + 0.05, -0.22, 0.02, 'liso', 0xc9c2bb);

  // recessed entrance with timber door
  caja(e0, e1, 0, 0.06, 0, ez, 'concreto', 0x96928a);
  caja(10.4, e1, 0.06, 2.4, ez - 0.05, ez + 0.02, 'liso', 0x47362b);
  for (let i = 0; i < 6; i++) {
    const a = 10.45 + i * 0.2;
    caja(a, a + 0.185, 0.08, 2.34, ez - 0.08, ez - 0.03, 'liso', i % 2 ? MADERA : 0x735039);
  }
  caja(10.56, 10.6, 0.85, 1.45, ez - 0.14, ez - 0.07, 'metal', NEGRO);

  // dark louvred opening
  caja(8.52, 9.62, 1.75, 2.2, -0.03, 0.02, 'metal', 0x303336);
  for (let i = 0; i < 5; i++) {
    const y = 1.79 + i * 0.08;
    caja(8.56, 9.58, y, y + 0.035, -0.06, -0.02, 'metal', 0x4b4f52);
  }

  // plaque beside the door
  caja(11.88, 12.28, 1.3, 2.0, -0.05, 0.01, 'liso', 0xd6d7d6);
  pano('frente', 11.92, 12.24, 1.34, 1.76, -0.055, 'liso', 0x33363a);
  for (let i = 0; i < 4; i++) {
    pano('frente', 11.96, 12.2 - (i % 2) * 0.05, 1.42 + i * 0.075, 1.44 + i * 0.075, -0.06, 'liso', 0xc8c8c8);
  }
  pano('frente', 12.02, 12.14, 1.82, 1.93, -0.055, 'liso', ROJO);

  // ---------- BACK ----------
  ventana('fondo', 0.9, 1.7, 1.4, 2.1, 5.7, v);
  ventana('fondo', 3.6, 4.4, 1.4, 2.1, 6.9, v);
  ventana('fondo', 5.6, 6.4, 1.4, 2.1, 6.9, v);
  ventana('fondo', 9.4, 10.6, 1.4, 2.1, 6.9, {...v, nx: 2});

  // ---------- PLINTH ----------
  const zy = 0.12, g = 0.02;
  caja(0.1, 2.6, 0, zy, 1.0 - g, 1.0, 'concreto', ZOC);
  caja(2.6, 3.6, 0, zy, -g, 0, 'concreto', ZOC);
  caja(4.5, 5.0, 0, zy, -g, 0, 'concreto', ZOC);
  caja(X0, e0, 0, zy, -g, 0, 'concreto', ZOC);
  caja(e1, X1, 0, zy, -g, 0, 'concreto', ZOC);

  // ---------- ROOF DETAILS ----------
  caja(3.6, 4.3, yr, yr + 0.22, 3.4, 4.1, 'metal', 0x9a9c9c);
  caja(10.2, 10.9, yr, yr + 0.25, 3.6, 4.3, 'metal', 0x9a9c9c);
}
