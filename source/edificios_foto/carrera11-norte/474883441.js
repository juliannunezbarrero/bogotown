export const medidas = { ancho: 18.1, fondo: 22.3, alto: 16.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xe2dfd5, CREMA2 = 0xd3cfc3, VERDE = 0x5f7d62, VERDE2 = 0x4f6b53;
  const PIEDRA = 0x9a7a60, PIEDRA2 = 0xb99a7e, ALU = 0x8d9294, BLANCO = 0xe6e8e6;
  const CORTINA = 0xb9bfc0, OSCURO = 0x3d474d, GRIS = 0x8a8a86;
  const Y0 = 4.2, H = 2.6, N = 4, YT = 14.6;

  // ---------- main volumes (with the side patio) ----------
  caja(0, 10.8, 0, 14.7, 2.0, 22.1, 'concreto', CREMA2);
  caja(10.8, 18, 0, 14.7, 2.0, 11.3, 'concreto', CREMA2);
  caja(10.8, 18, 0, 14.7, 15.8, 22.1, 'concreto', CREMA2);
  caja(15.2, 18, 0, 14.7, 13.1, 15.8, 'concreto', CREMA2);
  caja(3.4, 18, 0, 14.7, 1.4, 2.0, 'concreto', CREMA);
  caja(0, 3.4, Y0, 14.7, 1.3, 2.0, 'concreto', VERDE);

  // ---------- ground floor: stone base and garages ----------
  caja(3.4, 18, 0, 1.3, 1.1, 1.4, 'concreto', PIEDRA);
  const garaje = (a, b) => {
    pano('frente', a, b, 0, 1.25, 1.08, 'metal', 0xc9d0d4);
    for (let k = 1; k < 4; k++) caja(a, b, k * 0.31, k * 0.31 + 0.03, 1.05, 1.1, 'metal', 0xa4abb0);
    caja(a - 0.06, a, 0, 1.3, 1.03, 1.1, 'metal', BLANCO);
    caja(b, b + 0.06, 0, 1.3, 1.03, 1.1, 'metal', BLANCO);
  };
  garaje(6.1, 7.4);
  garaje(8.7, 11.1);

  // ground floor cream wall with recessed windows
  caja(3.4, 18, 1.3, 2.3, 1.0, 1.4, 'concreto', CREMA);
  caja(3.4, 18, 3.95, Y0, 1.0, 1.4, 'concreto', CREMA);
  [[3.4, 3.85], [6.95, 8.3], [10.8, 11.7], [14.1, 15.3], [16.0, 18]].forEach(s =>
    caja(s[0], s[1], 2.3, 3.95, 1.0, 1.4, 'concreto', CREMA));
  caja(3.4, 14.3, 2.2, 2.28, 0.92, 1.0, 'concreto', CREMA2);
  ventana('frente', 3.85, 6.95, 2.3, 3.95, 1.4, {vidrio: 0x87928f, marco: ALU, nx: 3, saliente: 0.08});
  ventana('frente', 8.3, 10.8, 2.3, 3.95, 1.4, {vidrio: 0x8f9997, marco: ALU, nx: 1, saliente: 0.08});
  ventana('frente', 11.7, 14.1, 2.3, 3.95, 1.4, {vidrio: 0xa0a7a5, marco: ALU, nx: 2, saliente: 0.08});
  ventana('frente', 15.3, 16.0, 2.3, 3.95, 1.4, {vidrio: 0x9aa2a2, marco: ALU, ny: 2, saliente: 0.08});
  // diamond security grilles at both ends of the large window
  [[3.92, 4.3], [6.5, 6.88]].forEach(r => {
    const a = r[0], b = r[1], t = 0.025, z = 1.31;
    for (let k = 0; k < 4; k++) {
      const u = 2.36 + k * 0.38, v = u + 0.38;
      cuad([a, u, z], [a, u + t, z], [b, v + t, z], [b, v, z], 'metal', BLANCO);
      cuad([a, v, z], [a, v + t, z], [b, u + t, z], [b, u, z], 'metal', BLANCO);
    }
  });

  // ---------- entrance ----------
  caja(0, 0.3, 0, Y0, 0, 2.0, 'concreto', CREMA);
  caja(2.7, 3.4, 0, Y0, 1.0, 2.0, 'concreto', CREMA);
  caja(0.3, 2.7, 0, 1.5, 0.5, 2.0, 'concreto', PIEDRA2);
  for (let k = 0; k < 5; k++)
    caja(0.3, 2.5, 0, 0.25 * (k + 1), -1.25 + k * 0.35, 0.5, 'concreto', k % 2 ? PIEDRA2 : 0xc2a68b);
  // stone planters beside the steps
  caja(2.5, 3.4, 0, 1.4, -0.3, 1.0, 'concreto', PIEDRA);
  caja(2.5, 3.4, 0, 0.9, -1.35, -0.3, 'concreto', PIEDRA);
  caja(2.6, 3.3, 1.4, 1.6, -0.2, 0.85, 'liso', 0x65506b);
  caja(2.6, 3.3, 0.9, 1.12, -1.25, -0.35, 'liso', 0x5f7a50);
  // side grille and double glazed door with horizontal bars
  ventana('frente', 0.3, 0.95, 1.5, 3.95, 2.0, {vidrio: 0x6d6a60, marco: BLANCO, ny: 9, grosor: 0.04});
  ventana('frente', 0.95, 2.7, 1.5, 3.95, 2.0, {vidrio: 0x2f3636, marco: BLANCO, nx: 2, ny: 5, saliente: 0.1});
  caja(1.76, 1.79, 2.3, 3.0, 1.84, 1.95, 'metal', BLANCO);
  aviso('der', 0.45, 1.5, 3.3, 3.55, 0.32, 'EDIFICIO', {fondo: CREMA, tinta: 0x2c2c2a});
  caja(2.95, 3.25, 3.5, 3.62, 0.97, 1.0, 'liso', 0x2f6a55);

  // ---------- upper floors ----------
  for (let i = 0; i < N; i++) {
    const y = Y0 + i * H, yt = y + H;

    // left green balconies
    caja(0, 3.4, y, y + 0.25, 0.15, 1.3, 'concreto', VERDE2);
    caja(0, 3.4, y, y + 0.8, 0, 0.15, 'concreto', VERDE);
    caja(0, 0.3, y + 0.8, yt, 0, 0.15, 'concreto', VERDE);
    caja(0, 0.3, y + 0.25, yt, 0.15, 1.3, 'concreto', VERDE);
    caja(2.7, 3.4, y + 0.8, yt, 0, 0.15, 'concreto', VERDE);
    caja(2.7, 3.4, y + 0.25, yt, 0.15, 1.3, 'concreto', VERDE);
    caja(0.3, 2.7, y + 2.42, yt, 0, 1.3, 'concreto', VERDE);
    caja(0.3, 2.7, y + 0.8, y + 0.84, -0.03, 0.17, 'concreto', VERDE2);
    ventana('frente', 0.5, 1.9, y + 0.7, y + 2.2, 1.3, {vidrio: i === 0 ? OSCURO : 0x7d8787, marco: ALU});
    ventana('frente', 1.9, 2.65, y + 0.25, y + 2.2, 1.3, {vidrio: 0x4a5457, marco: BLANCO});
    // low white railing
    caja(0.3, 2.7, y + 1.1, y + 1.16, 0.04, 0.1, 'metal', BLANCO);
    caja(0.3, 2.7, y + 0.95, y + 0.99, 0.05, 0.09, 'metal', BLANCO);
    for (let k = 0; k < 6; k++)
      caja(0.32 + k * 0.465, 0.36 + k * 0.465, y + 0.8, y + 1.1, 0.05, 0.09, 'metal', BLANCO);
    caja(1.45, 1.6, y + 2.34, y + 2.42, 0.6, 0.75, 'liso', 0x6d7068);
    if (i === 0) {
      [[0.35, 0.75], [0.85, 1.3], [2.2, 2.65]].forEach(m => {
        caja(m[0], m[1], y + 0.84, y + 1.04, -0.08, 0.14, 'liso', 0xb0624a);
        caja(m[0] + 0.04, m[1] - 0.04, y + 1.04, y + 1.24, -0.04, 0.12, 'liso', 0x4c6a40);
      });
    }

    // cream projecting glazed bay
    caja(3.4, 7.5, y, y + 0.88, 0, 1.4, 'concreto', CREMA);
    caja(3.4, 7.54, y + 0.88, y + 0.94, -0.05, 1.0, 'concreto', CREMA2);
    caja(3.5, 7.35, y + 0.94, yt, 0.17, 1.4, 'liso', CREMA2);
    const vb = i === 2 ? 0xc3c8c9 : 0xbfc4c3;
    ventana('frente', 3.5, 7.35, y + 0.94, yt - 0.03, 0.17, {vidrio: vb, marco: ALU, nx: i === 0 ? 4 : (i === 1 ? 2 : 3), grosor: 0.05});
    ventana('der', 0.17, 1.0, y + 0.94, yt - 0.03, 7.35, {vidrio: 0x98a1a3, marco: ALU, grosor: 0.05});

    // recessed cream section: strips, piers and two windows
    caja(7.35, 8.3, y, yt, 1.0, 1.4, 'concreto', CREMA);
    caja(8.3, 14.3, y, y + 0.88, 1.0, 1.4, 'concreto', CREMA);
    caja(8.25, 14.3, y + 0.88, y + 0.94, 0.95, 1.4, 'concreto', CREMA2);
    caja(10.8, 11.7, y + 0.94, yt, 1.1, 1.4, 'concreto', CREMA);
    caja(14.1, 14.3, y + 0.94, yt, 1.1, 1.4, 'concreto', CREMA);
    caja(8.3, 14.3, yt - 0.12, yt, 1.04, 1.4, 'concreto', CREMA2);
    const v1 = [OSCURO, 0x9aa3a6, 0xb4babb, 0x98a09f][i];
    ventana('frente', 8.3, 10.8, y + 0.94, yt - 0.12, 1.4, {vidrio: v1, marco: ALU, nx: i === 2 ? 2 : 1, saliente: 0.08});
    ventana('frente', 11.7, 14.1, y + 0.94, yt - 0.12, 1.4, {vidrio: v1, marco: i === 0 ? BLANCO : ALU, nx: i === 0 ? 3 : 2, saliente: 0.08});
    // horizontal blinds on the fourth storey
    if (i === 2) {
      for (let k = 1; k < 9; k++) {
        const ys = y + 0.98 + k * 0.17;
        pano('frente', 3.58, 7.27, ys, ys + 0.03, 0.13, 'liso', 0x9fa5a6);
        if (ys < yt - 0.22) {
          pano('frente', 8.38, 10.72, ys, ys + 0.03, 1.35, 'liso', 0x9fa5a6);
          pano('frente', 11.78, 14.02, ys, ys + 0.03, 1.35, 'liso', 0x9fa5a6);
        }
      }
    }

    // small windows on the inner side of the green tower
    ventana('izq', 0.2, 0.85, y + 1.0, y + 2.15, 14.3, {vidrio: 0x78848a, marco: ALU, ny: 2, grosor: 0.05});
    caja(14.22, 14.3, y + 0.93, y + 1.0, 0.15, 0.9, 'concreto', VERDE2);
  }

  // ---------- blank green tower on the right ----------
  caja(14.3, 18, Y0, YT, 0, 1.4, 'concreto', VERDE);
  // security camera
  caja(17.7, 17.8, Y0 + 0.15, Y0 + 0.25, -0.2, 0, 'liso', BLANCO);

  // ---------- eave, green crown and roof ----------
  caja(0, 18, YT, 14.8, 0.2, 2.0, 'concreto', CREMA);
  caja(0, 18, YT, 15.1, -0.03, 0.2, 'concreto', VERDE);
  caja(0, 0.2, 14.7, 15.1, 0.2, 22.1, 'concreto', VERDE);
  caja(17.8, 18, 14.7, 15.1, 0.2, 11.3, 'concreto', VERDE);
  caja(17.8, 18, 14.7, 15.1, 13.1, 22.1, 'concreto', CREMA2);
  caja(0.2, 17.8, 14.7, 15.1, 21.9, 22.1, 'concreto', CREMA2);
  caja(10.8, 17.8, 14.7, 15.1, 11.1, 11.3, 'concreto', CREMA2);
  caja(10.6, 10.8, 14.7, 15.1, 11.1, 16.0, 'concreto', CREMA2);
  caja(10.8, 15.2, 14.7, 15.1, 15.8, 16.0, 'concreto', CREMA2);
  caja(15.2, 15.4, 14.7, 15.1, 13.1, 16.0, 'concreto', CREMA2);
  caja(15.4, 17.8, 14.7, 15.1, 13.1, 13.3, 'concreto', CREMA2);
  techo(0.2, 10.6, 2.0, 21.9, 14.73, 'concreto', GRIS);
  techo(10.6, 17.8, 2.0, 11.1, 14.73, 'concreto', GRIS);
  techo(10.6, 17.8, 16.0, 21.9, 14.73, 'concreto', GRIS);
  techo(15.4, 17.8, 13.3, 16.0, 14.73, 'concreto', GRIS);
  // set-back stair and lift housing
  caja(5.2, 8.8, 14.7, 16.45, 10.5, 14.5, 'concreto', CREMA2);
  caja(5.1, 8.9, 16.45, 16.6, 10.4, 14.6, 'concreto', GRIS);
  ventana('fondo', 6.2, 7.6, 15.3, 16.1, 14.5, {vidrio: 0x78848a, marco: ALU});

  // ---------- rear facade and patio ----------
  for (let i = 0; i < 5; i++) {
    const y = i === 0 ? 1.6 : Y0 + (i - 1) * H;
    [[0.9, 3.5], [4.5, 7.1], [8.3, 9.7], [10.9, 13.5], [14.5, 17.1]].forEach(w => {
      ventana('fondo', w[0], w[1], y + 0.9, y + 2.3, 22.1, {vidrio: 0x7f8b90, marco: ALU, nx: 2});
      caja(w[0] - 0.05, w[1] + 0.05, y + 0.82, y + 0.9, 22.1, 22.18, 'concreto', CREMA);
    });
    ventana('fondo', 11.4, 12.8, y + 0.9, y + 2.2, 11.3, {vidrio: 0x7f8b90, marco: ALU, nx: 2});
    ventana('fondo', 13.6, 15.0, y + 0.9, y + 2.2, 11.3, {vidrio: 0x7f8b90, marco: ALU, nx: 2});
    ventana('frente', 11.6, 14.4, y + 0.9, y + 2.2, 15.8, {vidrio: 0x7f8b90, marco: ALU, nx: 2});
    ventana('der', 12.5, 14.6, y + 0.9, y + 2.2, 10.8, {vidrio: 0x7f8b90, marco: ALU, nx: 2});
  }
}
