export const medidas = { ancho: 12.0, fondo: 6.9, alto: 5.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0xa3a2a1, GRIS_OSC = 0x8d8d8e, ROJO = 0xb5323d, ROJO_OSC = 0xa42c37;
  const CUBIERTA = 0x85827d, NEGRO = 0x25272a, CHAPA = 0xb4bcc3;
  const L = 0.1, A = 1.9, B = 4.55, R = 9.0, F = 6.85;
  const H1 = 3.55, HR = 4.75, HT = 5.2, ZR = 1.4;

  // Grey ground-floor volumes: left block, recessed centre, right block
  caja(L + 0.03, A, 0, H1, 0.03, ZR, 'concreto', GRIS);
  caja(B, R - 0.03, 0, H1, 0.03, ZR, 'concreto', GRIS);
  caja(L + 0.03, R - 0.03, 0, H1, ZR, F - 0.03, 'concreto', GRIS);
  pano('frente', A, B, 0, H1, ZR - 0.01, 'concreto', GRIS_OSC);

  // Red upper band
  caja(L, A, H1, HR, 0, ZR, 'liso', ROJO);
  caja(B, R, H1, HR, 0, ZR, 'liso', ROJO);
  caja(L, R, H1, HR, ZR, F, 'liso', ROJO);

  // Undersides of the slightly projecting band
  cuad([L, H1, 0], [A, H1, 0], [A, H1, 0.05], [L, H1, 0.05], 'liso', ROJO_OSC);
  cuad([B, H1, 0], [R, H1, 0], [R, H1, 0.05], [B, H1, 0.05], 'liso', ROJO_OSC);

  // Recess: lower red beam, set-back upper parapet and soffit
  caja(A, B, H1, 4.25, 0.12, ZR, 'liso', ROJO);
  caja(A, B, 4.25, HR, 0.9, ZR, 'liso', ROJO_OSC);
  caja(A, B, HR, 5.0, 0.9, 1.05, 'liso', ROJO_OSC);
  cuad([A, H1 - 0.01, 0.12], [B, H1 - 0.01, 0.12], [B, H1 - 0.01, ZR], [A, H1 - 0.01, ZR], 'liso', 0x8f8d8b);

  // Parapets
  const e = 0.16;
  caja(L, A, HR, HT, 0, e, 'liso', ROJO);
  caja(B, R, HR, HT, 0, e, 'liso', ROJO);
  caja(L, L + e, HR, HT, e, F - e, 'liso', ROJO);
  caja(R - e, R, HR, HT, e, F - e, 'liso', ROJO);
  caja(L, R, HR, HT, F - e, F, 'liso', ROJO);
  caja(A - e, A, HR, HT, e, ZR, 'liso', ROJO);
  caja(B, B + e, HR, HT, e, ZR, 'liso', ROJO);

  // Flat roof
  techo(L + e, A - e, e, ZR, HR + 0.02, 'concreto', CUBIERTA);
  techo(B + e, R - e, e, ZR, HR + 0.02, 'concreto', CUBIERTA);
  techo(L + e, R - e, ZR, F - e, HR + 0.02, 'concreto', CUBIERTA);
  caja(6.3, 7.1, HR, 5.08, 3.8, 4.6, 'metal', 0x9a9c9c);
  caja(2.6, 3.3, HR, 5.05, 4.2, 4.9, 'metal', 0x9a9c9c);

  // Fine panel joints in the red band
  pano('frente', L, A, 4.3, 4.315, -0.005, 'liso', ROJO_OSC);
  pano('frente', B, R, 4.3, 4.315, -0.005, 'liso', ROJO_OSC);

  // Muted glazing inside the recess
  ventana('frente', 2.35, 4.15, 0.25, 2.55, ZR - 0.01, {vidrio: 0x7f878b, marco: 0x77797a, grosor: 0.05, saliente: 0.04, nx: 2, ny: 1});

  // Rear openings (inferred)
  ventana('fondo', 1.4, 2.6, 1.1, 2.4, F - 0.03, {vidrio: 0x5d6a72, marco: 0x303336, nx: 2});
  ventana('fondo', 6.4, 7.6, 1.1, 2.4, F - 0.03, {vidrio: 0x5d6a72, marco: 0x303336, nx: 2});
  caja(4.1, 5.0, 0, 2.2, F - 0.05, F + 0.02, 'metal', 0x4b4e50);

  // Black planter along the left part of the facade
  caja(L, 5.2, 0, 0.36, -0.42, 0.05, 'liso', NEGRO);
  techo(L + 0.04, 5.16, -0.38, 0.02, 0.365, 'concreto', 0x4a3b2c);
  const hojas = [0x5e7a3c, 0x7f9a83, 0x9a5a38, 0x496b34, 0x8aa0a0, 0x6f7f3a];
  for (let i = 0; i < 24; i++) {
    const x = L + 0.08 + i * 0.207;
    const h = 0.2 + 0.05 * ((i * 7) % 5);
    const z = -0.34 + 0.05 * (i % 3);
    const c = hojas[(i * 5 + (i % 4)) % 6];
    cuad([x, 0.34, z], [x + 0.2, 0.34, z + 0.18], [x + 0.23, 0.36 + h, z + 0.2], [x - 0.02, 0.36 + h * 0.8, z - 0.02], 'liso', c);
    cuad([x, 0.34, z + 0.18], [x + 0.2, 0.34, z], [x + 0.18, 0.36 + h * 0.8, z], [x + 0.01, 0.36 + h, z + 0.2], 'liso', c);
  }

  // Potted sword-leaf plants in the recess
  const maceta = (cx, cz, alto, n) => {
    caja(cx - 0.25, cx + 0.25, 0, 0.5, cz - 0.22, cz + 0.22, 'liso', NEGRO);
    for (let i = 0; i < n; i++) {
      const u = i / (n - 1) - 0.5;
      const bx = cx + u * 0.3, tx = cx + u * 0.95;
      const bz = cz + ((i % 3) - 1) * 0.08;
      const h = 0.5 + alto * (1 - Math.abs(u) * 0.6);
      cuad([bx - 0.04, 0.48, bz], [bx + 0.04, 0.48, bz], [tx + 0.012, h, bz - 0.05], [tx - 0.012, h, bz - 0.05], 'liso', i % 2 ? 0x4c6137 : 0x71834a);
    }
  };
  maceta(2.55, 0.75, 1.65, 11);
  maceta(3.95, 0.8, 1.35, 9);

  // Gravel side passage, set back as in the lot outline
  caja(8.95, 11.72, 0, 0.06, 1.75, 5.4, 'concreto', 0xb7a68a);

  // Oblique hoarding with the printed mural, closing the passage
  const P = (t, y, o) => [9.7 + 2 * t - 0.874 * o, y, 5.4 - 3.6 * t - 0.486 * o];
  const placa = (t0, t1, y0, y1, o, mat, c) =>
    cuad(P(t0, y0, o), P(t1, y0, o), P(t1, y1, o), P(t0, y1, o), mat, c);
  const HV = 4.85;
  placa(0, 1, 0, HV, 0, 'metal', CHAPA);
  placa(0, 1, 0, HV, -0.07, 'metal', CHAPA);
  cuad(P(0, HV, 0), P(1, HV, 0), P(1, HV, -0.07), P(0, HV, -0.07), 'metal', CHAPA);
  cuad(P(1, 0, 0), P(1, 0, -0.07), P(1, HV, -0.07), P(1, HV, 0), 'metal', CHAPA);
  cuad(P(0, 0, 0), P(0, 0, -0.07), P(0, HV, -0.07), P(0, HV, 0), 'metal', CHAPA);
  for (let i = 0; i < 22; i++) {
    const y = 0.12 + i * 0.215;
    placa(0, 0.2, y, y + 0.05, 0.012, 'metal', 0x8b949b);
    placa(0, 1, y, y + 0.05, -0.082, 'metal', 0x8b949b);
  }
  // Forest print
  placa(0.2, 0.55, 0.08, HV - 0.03, 0.015, 'liso', 0x5f6e48);
  for (let i = 0; i < 8; i++) {
    const t = 0.215 + i * 0.041;
    placa(t, t + 0.012, 0.9, HV - 0.1, 0.022, 'liso', i % 2 ? 0x39432f : 0x8c9871);
  }
  placa(0.2, 0.55, 0.08, 0.9, 0.024, 'liso', 0x414d30);
  // Dark panel with the couple's photo
  placa(0.55, 1, 0.05, HV, 0.018, 'liso', 0x37353a);
  placa(0.59, 0.97, 0.25, 3.85, 0.026, 'liso', 0x66753f);
  placa(0.59, 0.69, 2.2, 3.85, 0.03, 'liso', 0x83925a);
  placa(0.88, 0.97, 0.25, 3.0, 0.03, 'liso', 0x3e4d2c);
  // Woman
  placa(0.67, 0.75, 0.3, 1.5, 0.036, 'liso', 0x394454);
  placa(0.665, 0.755, 1.5, 2.6, 0.036, 'liso', 0x66717c);
  placa(0.69, 0.735, 2.6, 3.0, 0.036, 'liso', 0xb58a70);
  // Man
  placa(0.77, 0.87, 0.3, 1.5, 0.042, 'liso', 0x2c4262);
  placa(0.755, 0.885, 1.5, 2.85, 0.042, 'liso', 0x1f2838);
  placa(0.795, 0.845, 2.85, 3.3, 0.042, 'liso', 0xa87b61);
  placa(0.793, 0.847, 3.22, 3.38, 0.046, 'liso', 0x2a211d);
  placa(0.8, 0.84, 2.85, 2.98, 0.046, 'liso', 0x35271f);
  placa(0.75, 0.79, 1.9, 2.05, 0.048, 'liso', 0xb0846a);
  // Simplified white "alTTo" logo
  const W = 0xe9e9e7;
  placa(0.81, 0.83, 4.2, 4.36, 0.026, 'liso', W);
  placa(0.838, 0.844, 4.2, 4.46, 0.026, 'liso', W);
  placa(0.85, 0.895, 4.42, 4.46, 0.026, 'liso', W);
  placa(0.859, 0.866, 4.2, 4.42, 0.026, 'liso', W);
  placa(0.879, 0.886, 4.2, 4.42, 0.026, 'liso', W);
  placa(0.902, 0.922, 4.2, 4.36, 0.026, 'liso', W);
  placa(0.835, 0.9, 4.07, 4.1, 0.026, 'liso', W);
}
