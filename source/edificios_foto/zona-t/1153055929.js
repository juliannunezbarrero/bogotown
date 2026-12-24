export const medidas = { ancho: 8.1, fondo: 17.0, alto: 15.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x85858a, GRIS2 = 0x74747a, BLANCO = 0xd9d6cd, CREMA = 0xe4dfd0;
  const MARCO = 0xe2dfd6, OSCURO = 0x2c3033, CORTINA = 0xa9a198, HUECO = 0x77746b;
  const W = 8.1, F = 17, G = 3.5;

  // ---------- Grey concrete tower (left) ----------
  caja(0.12, G, 0, 15.6, 0.3, F, 'concreto', GRIS);
  caja(0.12, 0.7, 0, 15.6, 0, 0.3, 'concreto', GRIS);
  caja(3.2, G, 0, 15.6, 0, 0.3, 'concreto', GRIS);
  caja(0.7, 3.2, 3.2, 15.6, 0, 0.3, 'concreto', GRIS);
  caja(0.7, 3.2, 0, 0.9, 0, 0.3, 'concreto', GRIS);
  // formwork joints
  for (let y = 3.9; y < 15.3; y += 1.15) {
    pano('frente', 0.12, G, y, y + 0.03, -0.012, 'concreto', GRIS2);
    pano('izq', 0, F, y, y + 0.03, 0.108, 'concreto', GRIS2);
  }
  // garage door, recessed
  for (let i = 0; i < 4; i++) {
    const a = 0.78 + i * 0.585;
    caja(a, a + 0.565, 0.9, 3.12, 0.22, 0.3, 'liso', 0xd2d2d6);
  }
  pano('frente', 0.7, 3.2, 0.9, 3.2, 0.29, 'metal', 0x8d8d92);
  // staggered vertical fins on the left side
  for (let k = 0; k < 5; k++) {
    const y = 4.4 + k * 2.15;
    caja(0, 0.12, y, y + 1.95, 0.5 + k * 0.35, 0.8 + k * 0.35, 'concreto', 0x68686d);
    caja(0, 0.12, y, y + 1.95, 8 + k * 0.35, 8.3 + k * 0.35, 'concreto', 0x68686d);
  }
  caja(0.12, G, 15.5, 15.6, 0, 0.3, 'concreto', GRIS2);

  // ---------- White body, two lower storeys ----------
  caja(G, W, 0, 7.2, 0.35, F, 'liso', BLANCO);
  caja(G, 4.2, 0, 7.2, 0, 0.35, 'liso', BLANCO);
  caja(4.2, W, 0, 1.0, 0, 0.35, 'liso', BLANCO);
  caja(4.2, W, 3.6, 4.7, 0, 0.35, 'liso', BLANCO);
  caja(4.2, W, 6.95, 7.2, 0, 0.35, 'liso', BLANCO);
  // ground floor: shop window, post, glazed doors
  ventana('frente', 4.2, 5.0, 1.0, 3.6, 0.35, {vidrio: CORTINA, marco: MARCO});
  ventana('frente', 5.0, 5.7, 1.0, 3.6, 0.35, {vidrio: OSCURO, marco: MARCO});
  caja(5.7, 5.9, 1.0, 3.6, 0.05, 0.35, 'liso', BLANCO);
  caja(5.9, W, 3.05, 3.6, 0.08, 0.35, 'liso', BLANCO);
  for (let i = 0; i < 4; i++) {
    const a = 5.9 + i * 0.55;
    ventana('frente', a, a + 0.55, 1.0, 3.05, 0.35, {vidrio: OSCURO, marco: MARCO, grosor: 0.06});
    caja(a + (i % 2 ? 0.08 : 0.44), a + (i % 2 ? 0.11 : 0.47), 1.75, 2.3, 0.24, 0.35, 'metal', 0xb8b8b8);
  }
  // second floor: continuous glazing with curtains
  ventana('frente', 4.2, 5.75, 4.7, 6.95, 0.35, {vidrio: CORTINA, marco: MARCO, grosor: 0.05});
  ventana('frente', 5.75, 6.95, 4.7, 6.95, 0.35, {vidrio: OSCURO, marco: MARCO, grosor: 0.05, nx: 2});
  ventana('frente', 6.95, W, 4.7, 6.95, 0.35, {vidrio: CORTINA, marco: MARCO, grosor: 0.05});
  baranda('frente', 5.8, 6.9, 4.7, 0.2, {alto: 0.9, color: 0xdedbd2, cada: 0.2});

  // ---------- Projecting upper volume ----------
  caja(G, W, 7.2, 14.6, -0.7, F, 'liso', BLANCO);
  caja(G, 4.0, 7.2, 15.0, -0.9, -0.7, 'liso', BLANCO);
  caja(4.0, W, 7.2, 12.2, -0.9, -0.7, 'liso', BLANCO);
  caja(4.0, W, 14.2, 15.0, -0.9, -0.7, 'liso', BLANCO);
  ventana('frente', 4.0, W, 12.2, 14.2, -0.7, {vidrio: 0x7f8d96, marco: 0xb9bab8, nx: 3, grosor: 0.05});

  // ---------- Undulating perforated screen ----------
  const X0 = 3.55, X1 = 8.1, N = 40, Y0 = 7.25, Y1 = 12.45, R = 40;
  const dx = (X1 - X0) / N, dy = (Y1 - Y0) / R;
  const zf = x => -1.24 - 0.18 * Math.cos(2 * Math.PI * (x - X0) / 1.1375);
  for (let i = 0; i < N; i++) {
    const a = X0 + i * dx, b = i === N - 1 ? X1 : a + dx;
    const za = zf(a), zb = zf(b);
    cuad([a, Y0, za], [b, Y0, zb], [b, Y1, zb], [a, Y1, za], 'liso', CREMA);
    cuad([a, Y0, za], [b, Y0, zb], [b, Y0, -0.9], [a, Y0, -0.9], 'liso', 0xcfcabd);
    cuad([a, Y1, za], [b, Y1, zb], [b, Y1, -0.9], [a, Y1, -0.9], 'liso', CREMA);
    // panel joints
    for (let j = 1; j < 4; j++) {
      const y = Y0 + j * 1.3;
      cuad([a, y - 0.025, za - 0.02], [b, y - 0.025, zb - 0.02],
           [b, y + 0.025, zb - 0.02], [a, y + 0.025, za - 0.02], 'liso', 0xf0ecdf);
    }
    // perforations: diamonds, staggered by column
    const m = (a + b) / 2, zm = (za + zb) / 2 - 0.012;
    const l = a + dx * 0.12, r = b - dx * 0.12;
    const zl = za + (zb - za) * 0.12 - 0.012, zr = zb - (zb - za) * 0.12 - 0.012;
    for (let k = 0; k < R; k++) {
      if (i % 2 && k % 10 === 0) continue;
      const y = Y0 + (k + (i % 2 ? 0 : 0.5)) * dy;
      cuad([m, y - 0.048, zm], [r, y, zr], [m, y + 0.048, zm], [l, y, zl], 'liso', HUECO);
    }
  }
  pano('izq', zf(X0), -0.9, Y0, Y1, X0, 'liso', CREMA);
  pano('der', zf(X1), -0.9, Y0, Y1, X1, 'liso', CREMA);

  // ---------- Roof ----------
  caja(G, W, 14.6, 15.0, F - 0.2, F, 'liso', BLANCO);
  caja(W - 0.2, W, 14.6, 15.0, -0.7, F - 0.2, 'liso', BLANCO);
  techo(G, W - 0.2, -0.7, F - 0.2, 14.62, 'concreto', 0x8f8f8c);
  techo(0.12, G, 0.3, F, 15.6, 'concreto', 0x7c7c7e);
  baranda('frente', G + 0.05, W - 0.05, 15.0, -0.8, {alto: 0.5, color: 0x8b9094, cada: 0.6});
  caja(5.0, 6.6, 14.6, 15.4, 9, 11, 'metal', 0xa5a8a9);
  caja(5.2, 6.2, 14.6, 15.2, 12.5, 13.5, 'metal', 0x989b9c);

  // ---------- Rear facade (inferred) ----------
  for (const y of [1.2, 4.7, 8.2, 11.6]) {
    ventana('fondo', 4.2, 7.5, y, y + 1.9, F, {vidrio: 0x59666d, marco: 0xb9bab8, nx: 3});
    ventana('fondo', 1.3, 2.3, y + 0.6, y + 1.7, F, {vidrio: 0x59666d, marco: 0x6d6d72});
  }

  // ---------- Raised entrance terrace and garage ramp ----------
  caja(G, W, 0, 1.0, -1.5, 0, 'concreto', 0x8d847e);
  techo(G, W, -1.5, 0, 1.01, 'concreto', 0xb3aca2);
  baranda('frente', G + 0.05, W - 0.05, 1.0, -1.42, {alto: 0.9, color: 0xe6e4dd, cada: 0.16});
  pano('izq', -0.75, -0.3, 0.6, 0.88, G - 0.012, 'metal', 0x2b2b2b);
  inclinado(0.25, G, 0.02, -1.5, 0.9, 0, 'ladrillo', 0xc99a93);
  // white sloped side wall of the ramp
  caja(0, 0.25, 0, 1.5, -0.8, 0.3, 'liso', 0xdcdcdc);
  pano('frente', 0, 0.25, 0, 0.8, -1.5, 'liso', 0xdcdcdc);
  cuad([0, 0, -1.5], [0, 0, -0.8], [0, 1.5, -0.8], [0, 0.8, -1.5], 'liso', 0xdcdcdc);
  cuad([0.25, 0, -1.5], [0.25, 0, -0.8], [0.25, 1.5, -0.8], [0.25, 0.8, -1.5], 'liso', 0xdcdcdc);
  inclinado(0, 0.25, 0.8, -1.5, 1.5, -0.8, 'liso', 0xe4e4e4);
}
