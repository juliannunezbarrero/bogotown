export const medidas = { ancho: 11.3, fondo: 22.4, alto: 17.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x9a9ea8, LADO = 0xa9adb5, NEGRO = 0x24252b, TAPA = 0x191a20;
  const TIRA = 0x686b73, BLANCO = 0xd9dbdc, VID = 0x59636b, CORT = 0xb9b8b0;
  const GRANITO = 0x9c5a48, MURO = 0xc3c8cd, AZOTEA = 0x77777a;
  const Y0 = 3.7, P = 2.7, BH = 1.25, FB = Y0 + 4 * P; // underside of the top fascia
  const op = (vidrio, nx, ny) => ({ vidrio: vidrio, marco: BLANCO, grosor: 0.05, nx: nx || 1, ny: ny || 1 });

  // ===== Main volumes =====
  caja(0.05, 11.2, 0, 15.6, 2.05, 9.5, 'concreto', LADO);
  caja(0.1, 10.4, 0, 15.6, 9.5, 13.0, 'concreto', LADO);
  caja(5.4, 11.1, 0, 15.3, 13.0, 22.35, 'concreto', LADO);
  // oblique left side of the rear wing
  cuad([5.4, 0, 13], [4.4, 0, 22.35], [4.4, 15.3, 22.35], [5.4, 15.3, 13], 'concreto', LADO);
  cuad([4.4, 0, 22.35], [5.4, 0, 22.35], [5.4, 15.3, 22.35], [4.4, 15.3, 22.35], 'concreto', LADO);
  cuad([5.4, 15.3, 13], [5.4, 15.3, 22.35], [4.4, 15.3, 22.35], [4.9, 15.3, 17.675], 'concreto', AZOTEA);

  // dark set-back front walls at both ends
  pano('frente', 0.05, 11.2, 0, 15.6, 2.0, 'liso', NEGRO);
  caja(0.05, 11.2, 15.6, 15.7, 1.98, 9.5, 'liso', TAPA);
  caja(0.1, 10.4, 15.6, 15.7, 9.5, 13.0, 'liso', TAPA);
  techo(0.3, 11.0, 2.3, 9.4, 15.72, 'concreto', AZOTEA);

  // ===== Projecting front body =====
  caja(2.6, 5.0, Y0, FB, 0.08, 2.05, 'concreto', GRIS);
  caja(6.2, 9.0, Y0, FB, 0.08, 2.05, 'concreto', GRIS);
  caja(5.0, 6.2, Y0, FB + 0.1, 0.55, 2.05, 'liso', NEGRO);
  caja(4.7, 5.0, Y0, FB, 0.02, 0.4, 'concreto', GRIS);
  caja(6.2, 6.5, Y0, FB, 0.02, 0.4, 'concreto', GRIS);
  pano('der', 0.02, 0.55, Y0, FB, 5.01, 'concreto', 0x7d818b);
  pano('izq', 0.02, 0.55, Y0, FB, 6.19, 'concreto', 0x7d818b);

  // Tapered parapet bands, each one wider than the one above
  const banda = (xe, xi, y0, y1, s) => { // s: -1 left, 1 right
    const xt = xe - s * 0.12;
    cuad([xe, y0, 0], [xi, y0, 0], [xi, y1, 0], [xt, y1, 0], 'concreto', GRIS);
    cuad([xe, y0, 0], [xe, y0, 2.05], [xt, y1, 2.05], [xt, y1, 0], 'concreto', GRIS);
    cuad([xe, y0, 0], [xi, y0, 0], [xi, y0, 2.05], [xe, y0, 2.05], 'concreto', 0x6f727a);
    const a = Math.min(xt, xi), b = Math.max(xt, xi);
    caja(a, b, y1 - 0.02, y1 + 0.05, -0.03, 2.05, 'liso', TAPA);
  };
  const L = [0.1, 0.6, 1.0, 1.35, 1.7];
  const R = [11.2, 10.75, 10.35, 10.0, 9.6];
  for (let k = 0; k < 4; k++) {
    const b = Y0 + P * k, s = b + BH + 0.05, t = b + P;
    banda(L[k], 4.72, b, b + BH, -1);
    banda(R[k], 6.48, b, b + BH, 1);
    // small round lamps on the bands
    caja(L[k] + 0.95, L[k] + 1.07, b + 0.5, b + 0.62, -0.08, 0.02, 'metal', 0x303136);
    caja(R[k] - 0.97, R[k] - 0.85, b + 0.5, b + 0.62, -0.08, 0.02, 'metal', 0x303136);
    // picture windows: wide pane + narrow sash
    const vi = k === 0 ? CORT : VID;
    ventana('frente', 2.6, 4.2, s, t, 0.07, op(vi, k === 0 ? 3 : 1));
    ventana('frente', 4.2, 4.7, s, t, 0.07, op(vi));
    ventana('frente', 6.5, 7.05, s, t, 0.07, op(VID));
    ventana('frente', 7.05, 9.0, s, t, 0.07, op(VID));
    if (k === 0) pano('frente', 7.12, 8.93, s + 0.65, t - 0.06, 0.04, 'liso', CORT);
    if (k === 3) pano('frente', 7.12, 7.75, s + 0.25, t - 0.06, 0.04, 'liso', CORT);
    // returns of the glass box onto the corner balconies
    ventana('izq', 0.12, 1.1, s, t, 2.6, op(VID));
    ventana('der', 0.12, 1.1, s, t, 9.0, op(VID));
    pano('izq', 1.12, 2.0, s, t, 2.59, 'liso', NEGRO);
    pano('der', 1.12, 2.0, s, t, 9.01, 'liso', NEGRO);
    // windows in the set-back dark walls
    ventana('frente', 0.25, 1.75, b + 1.4, b + 2.45, 2.0, op(VID, 3));
    ventana('frente', 9.55, 11.05, b + 1.4, b + 2.5, 2.0, op(VID, 3));
  }

  // Top fascia
  const FT = 15.95;
  cuad([L[4], FB, 0], [R[4], FB, 0], [R[4] - 0.1, FT, 0], [L[4] + 0.1, FT, 0], 'concreto', GRIS);
  cuad([L[4], FB, 0], [L[4], FB, 2.05], [L[4] + 0.1, FT, 2.05], [L[4] + 0.1, FT, 0], 'concreto', GRIS);
  cuad([R[4], FB, 0], [R[4], FB, 2.05], [R[4] - 0.1, FT, 2.05], [R[4] - 0.1, FT, 0], 'concreto', GRIS);
  cuad([L[4], FB, 0], [R[4], FB, 0], [R[4], FB, 2.05], [L[4], FB, 2.05], 'concreto', 0x6f727a);
  caja(L[4] + 0.08, R[4] - 0.08, FT - 0.05, FT + 0.08, -0.04, 2.1, 'liso', TAPA);

  // Raised roof slab behind the fascia, and chimney
  caja(1.9, 9.6, 15.65, 16.35, 1.6, 12.0, 'concreto', 0x858993);
  caja(1.8, 9.7, 16.35, 16.5, 1.5, 12.1, 'liso', TAPA);
  caja(0.05, 1.9, 15.65, 16.1, 2.0, 7.0, 'concreto', 0x858993);
  caja(0.05, 1.95, 16.1, 16.22, 1.95, 7.05, 'liso', TAPA);
  techo(2.0, 9.5, 1.7, 11.9, 16.52, 'concreto', AZOTEA);
  caja(5.9, 6.2, 16.4, 17.4, 2.2, 2.5, 'metal', 0x2c2d31);
  caja(5.78, 6.32, 17.4, 17.6, 2.1, 2.6, 'metal', 0x2c2d31);

  // Building name
  aviso('frente', 8.5, 9.5, 4.18, 4.36, -0.02, 'EDIFICIO', { fondo: GRIS, tinta: 0x202126 });
  aviso('frente', 8.3, 9.7, 3.86, 4.15, -0.02, 'RUTHMY', { fondo: GRIS, tinta: 0x202126 });

  // ===== Front ground floor =====
  caja(1.7, 6.2, 0, Y0, 1.2, 2.05, 'liso', NEGRO);
  ventana('frente', 2.9, 5.4, 1.75, 3.5, 1.2, op(CORT));
  ventana('frente', 5.4, 5.8, 1.75, 3.5, 1.2, op(VID, 1, 4));
  ventana('frente', 0.3, 1.4, 2.2, 3.4, 2.0, op(VID, 2, 3));
  // oblique window beside the entrance
  const ob = (u, y, d) => [6.2 + 2.2 * u - d * 0.3, y, 1.2 + 0.7 * u - d];
  const po = (u0, u1, y0, y1, d, m, c) =>
    cuad(ob(u0, y0, d), ob(u1, y0, d), ob(u1, y1, d), ob(u0, y1, d), m, c);
  po(0, 1, 0, Y0, 0, 'liso', NEGRO);
  po(0.45, 1, 0.9, 1.7, 0.02, 'liso', 0x8f949c);
  po(0.04, 0.98, 1.75, 3.5, 0.03, 'vidrio', CORT);
  [0.04, 0.2, 0.8, 0.96].forEach(u => po(u, u + 0.025, 1.75, 3.5, 0.05, 'metal', BLANCO));
  po(0.04, 0.985, 1.72, 1.78, 0.05, 'metal', BLANCO);
  po(0.04, 0.985, 3.46, 3.52, 0.05, 'metal', BLANCO);
  caja(8.36, 8.44, 0, Y0, 1.85, 2.05, 'liso', NEGRO);
  // recessed door, pier and right-hand window
  ventana('frente', 8.5, 9.25, 0.9, 3.2, 2.0, { vidrio: 0x30363b, marco: 0xa4a7a9, grosor: 0.06, nx: 2 });
  caja(9.3, 9.85, 0, Y0, 0.6, 2.05, 'liso', NEGRO);
  aviso('frente', 9.42, 9.72, 3.4, 3.55, 0.58, '28-37', { fondo: NEGRO, tinta: 0xd8d8d8 });
  ventana('frente', 10.05, 11.0, 2.0, 3.3, 2.0, op(VID, 2));

  // Brick-tiled stairs with stepped white cheek walls
  for (let i = 0; i < 6; i++) {
    const z = -1.5 + 0.3 * i, y = 0.15 * (i + 1), a = 5.6 + 0.2 * i, b = 10.4 - 0.2 * i;
    caja(a, b, 0, y, z, z + 0.3, 'ladrillo', GRANITO);
    pano('frente', a, b, y - 0.03, y, z - 0.0, 'liso', 0x55362f);
    caja(5.4, a, 0, Math.max(0.55, y + 0.12), z, z + 0.3, 'liso', MURO);
    caja(b, 10.6, 0, Math.max(0.45, y + 0.12), z, z + 0.3, 'liso', MURO);
  }
  caja(5.4, 9.85, 0, 0.9, 0.3, 2.05, 'ladrillo', GRANITO);
  // Planters with clipped hedge
  caja(0.05, 5.4, 0, 0.7, -1.4, 2.05, 'liso', MURO);
  caja(0.15, 5.3, 0.7, 1.0, -1.2, -0.5, 'liso', 0x47602c);
  pano('frente', 0.05, 5.4, 0, 0.08, -1.42, 'liso', TAPA);
  caja(10.6, 11.25, 0, 0.6, -1.4, 2.05, 'liso', MURO);
  caja(10.68, 11.18, 0.6, 0.9, -1.2, 0.8, 'liso', 0x47602c);
  caja(9.85, 10.6, 0, 1.2, 0.3, 2.05, 'liso', NEGRO);
  // white handrail
  caja(9.3, 9.36, 0.8, 1.8, 0.1, 0.16, 'metal', BLANCO);
  caja(9.88, 9.94, 0.4, 1.4, -0.66, -0.6, 'metal', BLANCO);
  caja(10.46, 10.52, 0.3, 1.0, -1.42, -1.36, 'metal', BLANCO);
  cuad([9.33, 1.73, 0.13], [10.49, 0.93, -1.39], [10.49, 1.0, -1.39], [9.33, 1.8, 0.13], 'metal', BLANCO);

  // ===== Right side, front block =====
  const XD = 11.2, XR = 11.1, XN = 10.4;
  pano('der', 2.0, 9.5, 0, Y0, XD + 0.01, 'liso', NEGRO);
  pano('der', 5.4, 6.25, Y0, 15.6, XD + 0.01, 'liso', TIRA);
  pano('der', 2.4, 9.3, 0.1, 1.4, XD + 0.02, 'liso', 0x0f1012);
  baranda('der', 2.4, 9.3, 0.05, XD + 0.03, { alto: 1.35, color: 0x4a4038, cada: 0.2 });
  ventana('der', 3.2, 4.5, 2.1, 3.3, XD + 0.01, op(VID, 2));
  ventana('der', 7.0, 8.3, 2.1, 3.3, XD + 0.01, op(VID, 2));
  // ===== Right side, rear block =====
  pano('der', 13.0, 17.0, 0, Y0, XR + 0.01, 'liso', NEGRO);
  pano('der', 17.0, 22.35, 0, Y0, XR + 0.01, 'liso', 0x55534f);
  pano('der', 18.85, 19.7, Y0, 15.3, XR + 0.01, 'liso', TIRA);
  pano('der', 13.3, 22.1, 0.1, 1.4, XR + 0.02, 'liso', 0x0f1012);
  baranda('der', 13.3, 22.1, 0.05, XR + 0.03, { alto: 1.35, color: 0x4a4038, cada: 0.2 });
  [[13.7, 15.2], [16.0, 16.9], [17.4, 18.5], [20.2, 21.5]].forEach(w =>
    ventana('der', w[0], w[1], 2.0, 3.2, XR + 0.01, op(CORT, 2)));
  // dark recess between both blocks
  pano('der', 9.5, 13.0, 0, 15.6, XN + 0.01, 'liso', NEGRO);
  pano('fondo', XN, XD, 0, 15.6, 9.51, 'liso', NEGRO);
  pano('frente', XN, XR, 0, 15.3, 12.99, 'liso', NEGRO);
  ventana('der', 9.8, 11.2, 2.0, 3.3, XN + 0.01, op(VID, 1, 2));

  for (let k = 0; k < 4; k++) {
    const b = Y0 + P * k;
    ventana('der', 3.2, 4.5, b + 1.25, b + 2.3, XD, op(k === 1 ? CORT : VID, 2));
    ventana('der', 5.5, 6.15, b + 1.55, b + 2.3, XD + 0.01, op(VID));
    ventana('der', 7.0, 8.3, b + 0.95, b + 2.35, XD, op(k < 2 ? CORT : VID, 2, k < 2 ? 4 : 1));
    ventana('der', 13.7, 15.2, b + 0.95, b + 2.3, XR, op(VID, 3));
    ventana('der', 16.0, 16.9, b + 0.95, b + 2.3, XR, op(VID));
    ventana('der', 17.4, 18.5, b + 0.95, b + 2.3, XR, op(VID, 2));
    ventana('der', 18.95, 19.6, b + 1.55, b + 2.3, XR + 0.01, op(VID));
    ventana('der', 20.2, 21.5, b + 0.95, b + 2.3, XR, op(VID, 2));
    // recess: stair windows and grey balconies
    ventana('der', 9.8, 11.2, b + 1.0, b + 2.3, XN + 0.01, op(VID, 1, 2));
    caja(XN, 11.0, b, b + 1.1, 11.5, 13.0, 'concreto', GRIS);
    caja(XN, 11.03, b + 1.1, b + 1.16, 11.47, 13.0, 'liso', TAPA);
    ventana('der', 11.7, 12.8, b + 1.2, b + 2.5, XN + 0.01, op(VID, 2));
    // back elevations
    ventana('fondo', 5.6, 7.2, b + 0.95, b + 2.3, 22.35, op(VID, 2));
    ventana('fondo', 8.4, 10.0, b + 0.95, b + 2.3, 22.35, op(VID, 2));
    ventana('fondo', 0.8, 2.2, b + 0.95, b + 2.3, 13.0, op(VID, 2));
    ventana('fondo', 3.2, 4.5, b + 0.95, b + 2.3, 13.0, op(VID, 2));
  }
  pano('fondo', 4.4, 11.1, 0, Y0, 22.37, 'liso', 0x55534f);
  ventana('fondo', 5.6, 7.2, 1.9, 3.1, 22.37, op(VID, 2));
  ventana('fondo', 8.4, 10.0, 1.9, 3.1, 22.37, op(VID, 2));

  // ===== Glazed attic on the rear block =====
  caja(5.4, 11.12, 15.3, 15.4, 13.0, 22.37, 'liso', TAPA);
  techo(5.5, 11.0, 13.1, 22.25, 15.41, 'concreto', AZOTEA);
  caja(6.6, 10.95, 15.35, 16.5, 13.1, 22.2, 'liso', 0x6d6254);
  caja(6.5, 11.05, 16.5, 16.62, 13.0, 22.3, 'liso', 0x3a3734);
  techo(6.6, 10.95, 13.1, 22.2, 16.64, 'concreto', AZOTEA);
  for (let i = 0; i < 6; i++) {
    const z = 13.25 + i * 1.48;
    ventana('der', z, z + 1.36, 15.55, 16.42, 10.95,
      { vidrio: i % 2 ? 0x8a7f6c : 0x6a6f70, marco: 0x4b443c, grosor: 0.05, nx: 2 });
  }
  ventana('fondo', 7.0, 8.6, 15.55, 16.42, 22.2, { vidrio: 0x6a6f70, marco: 0x4b443c, nx: 2 });
  ventana('fondo', 9.0, 10.6, 15.55, 16.42, 22.2, { vidrio: 0x6a6f70, marco: 0x4b443c, nx: 2 });
}
