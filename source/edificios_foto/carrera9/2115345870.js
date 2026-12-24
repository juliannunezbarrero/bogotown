export const medidas = { ancho: 14.9, fondo: 12.2, alto: 7.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const OCRE = 0xa88a55, OCRE2 = 0x9c7e4b, SOMBRA = 0x86693f, BLANCO = 0xe4e2da;
  const VID = 0x76828a, OSC = 0x4a3a2a, COPING = 0xc9c5ba, CUB = 0x8d8a83;
  const W = 14.8, ZN = 7.7, ZB = 12.1, R = 1.1, YL = 2.65, YT = 6.0;

  // ground floor, recessed under the upper storey
  caja(0, W, 0, YL, R, ZN, 'liso', OCRE2);
  caja(0, 3.6, 0, YL, ZN, ZB, 'liso', OCRE);
  caja(6.4, W, 0, YL, ZN, ZB, 'liso', OCRE);
  // upper storey
  caja(0, W, YL, YT, 0, ZN, 'liso', OCRE);
  caja(0, 3.6, YL, YT, ZN, ZB, 'liso', OCRE);
  caja(6.4, W, YL, YT, ZN, ZB, 'liso', OCRE);

  // flat roof
  techo(0.15, W - 0.15, 0.15, ZN, YT + 0.02, 'concreto', CUB);
  techo(0.15, 3.45, ZN, ZB - 0.15, YT + 0.02, 'concreto', CUB);
  techo(6.55, W - 0.15, ZN, ZB - 0.15, YT + 0.02, 'concreto', CUB);

  // parapets with light flashing
  const murete = (x0, x1, z0, z1) => {
    caja(x0, x1, YT, 6.24, z0, z1, 'liso', OCRE);
    caja(x0, x1, 6.24, 6.3, z0, z1, 'metal', COPING);
  };
  murete(0, W, 0, 0.18);
  murete(0, 0.18, 0.18, ZB);
  murete(W - 0.18, W, 0.18, ZB);
  murete(0.18, 3.6, ZB - 0.18, ZB);
  murete(6.4, W - 0.18, ZB - 0.18, ZB);
  murete(3.42, 3.6, ZN, ZB - 0.18);
  murete(6.4, 6.58, ZN, ZB - 0.18);
  murete(3.42, 6.58, ZN - 0.18, ZN);

  // projecting fascia along the top of the facade
  caja(0, W, 5.5, 6.3, -0.14, 0, 'liso', 0xb09159);
  caja(0, W, 5.44, 5.5, -0.08, 0, 'liso', SOMBRA);
  // lower edge and shaded soffit of the overhang
  caja(0, W, YL, YL + 0.12, -0.04, 0, 'liso', OCRE2);
  caja(0, W, YL - 0.04, YL, 0.02, R, 'liso', SOMBRA);

  // upper windows: narrow one, then two wide ones
  ventana('frente', 1.35, 2.2, 3.4, 5.2, 0, {vidrio: 0x574b40, marco: 0x7a5b36, nx: 1, ny: 1});
  ventana('frente', 4.6, 9.2, 3.45, 5.2, 0, {vidrio: VID, marco: BLANCO, nx: 4, ny: 1});
  pano('frente', 4.67, 9.13, 3.52, 3.95, -0.03, 'liso', 0xb9b5aa);
  ventana('frente', 10.4, 14.15, 3.4, 5.25, 0, {vidrio: VID, marco: BLANCO, nx: 4, ny: 1});
  caja(4.5, 9.3, 3.36, 3.44, -0.12, 0, 'liso', OCRE2);
  caja(10.3, 14.25, 3.31, 3.39, -0.12, 0, 'liso', OCRE2);

  // ground floor: triple white barred gate at the right
  pano('frente', 10.25, 14.2, 0.05, 2.5, R - 0.02, 'liso', 0x55503f);
  const gw = (14.2 - 10.25) / 3;
  for (let i = 0; i < 3; i++) {
    const a = 10.25 + i * gw, b = a + gw;
    caja(a, a + 0.1, 0, 2.5, R - 0.1, R, 'metal', BLANCO);
    caja(b - 0.1, b, 0, 2.5, R - 0.1, R, 'metal', BLANCO);
    caja(a + 0.1, b - 0.1, 2.38, 2.5, R - 0.1, R, 'metal', BLANCO);
    caja(a + 0.1, b - 0.1, 0, 0.35, R - 0.1, R, 'metal', BLANCO);
    caja(a + 0.1, b - 0.1, 1.15, 1.3, R - 0.1, R, 'metal', BLANCO);
    for (let k = 1; k < 6; k++) {
      const c = a + 0.1 + (gw - 0.2) * k / 6;
      caja(c - 0.035, c + 0.035, 0.35, 2.38, R - 0.08, R, 'metal', BLANCO);
    }
  }

  // entrance door and shaded windows at the left of the ground floor
  caja(3.1, 4.2, 0, 2.3, R - 0.05, R, 'liso', OSC);
  caja(4.0, 4.06, 0.95, 1.2, R - 0.1, R - 0.05, 'metal', 0xb8b0a0);
  ventana('frente', 0.7, 2.5, 0.8, 2.2, R, {vidrio: 0x59625f, marco: BLANCO, nx: 2, ny: 1});
  ventana('frente', 5.2, 8.0, 0.8, 2.2, R, {vidrio: 0x59625f, marco: BLANCO, nx: 3, ny: 1});
  // small house-number plate
  pano('frente', 9.2, 9.6, 1.6, 1.85, R - 0.02, 'liso', 0x5b4630);

  // rear facades
  for (const y of [0.9, 3.7]) {
    ventana('fondo', 0.8, 2.8, y, y + 1.35, ZB, {vidrio: VID, marco: BLANCO, nx: 2, ny: 1});
    ventana('fondo', 7.4, 9.8, y, y + 1.35, ZB, {vidrio: VID, marco: BLANCO, nx: 3, ny: 1});
    ventana('fondo', 11.2, 13.6, y, y + 1.35, ZB, {vidrio: VID, marco: BLANCO, nx: 3, ny: 1});
  }
  // inner light court
  caja(4.4, 5.5, 0, 2.2, ZN, ZN + 0.04, 'liso', OSC);
  ventana('fondo', 4.1, 5.9, 3.7, 5.05, ZN, {vidrio: VID, marco: BLANCO, nx: 2, ny: 1});

  // rooftop chimney and small skylight
  caja(12.9, 13.7, YT, 7.2, 4.6, 5.4, 'liso', 0xc39a6c);
  caja(12.82, 13.78, 7.2, 7.4, 4.52, 5.48, 'concreto', 0xb8a68a);
  caja(4.4, 6.2, YT, 6.25, 3.8, 5.4, 'concreto', 0xa39f96);
  techo(4.5, 6.1, 3.9, 5.3, 6.27, 'vidrio', 0x82909a);
}
