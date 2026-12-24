export const medidas = { ancho: 15.2, fondo: 8.3, alto: 7.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x9ba0a6, GRIS2 = 0x979ca2, JUNTA = 0x8b9096, REMATE = 0xa9adb1;
  const CUB = 0x7d7f80, PLAT = 0xb3b5b4, ZOC = 0x7f8386;
  const MADERA = 0x77716a, MADERA2 = 0x67615b, OSCURO = 0x2f2d2b;

  // Volume with a recessed flat roof behind a low parapet
  function bloque(x0, x1, z0, z1, h, color) {
    const t = 0.16, r = h - 0.28;
    caja(x0, x1, 0, r, z0, z1, 'liso', color);
    caja(x0, x1, r, h, z0, z0 + t, 'liso', color);
    caja(x0, x1, r, h, z1 - t, z1, 'liso', color);
    caja(x0, x0 + t, r, h, z0 + t, z1 - t, 'liso', color);
    caja(x1 - t, x1, r, h, z0 + t, z1 - t, 'liso', color);
    techo(x0 + t, x1 - t, z0 + t, z1 - t, r + 0.02, 'concreto', CUB);
    // thin light coping
    techo(x0, x1, z0, z0 + t, h + 0.01, 'liso', REMATE);
    techo(x0, x1, z1 - t, z1, h + 0.01, 'liso', REMATE);
    techo(x0, x0 + t, z0 + t, z1 - t, h + 0.01, 'liso', REMATE);
    techo(x1 - t, x1, z0 + t, z1 - t, h + 0.01, 'liso', REMATE);
  }

  const XR = 14.85, ZA = 0.15, ZB = 2.5;
  const HA = 5.4, HB = 5.55, HC = 5.0;

  // Stepped massing: large blind block, set-back right block, rear left block
  bloque(2.75, 11.2, ZA, 8.3, HA, GRIS);
  bloque(11.2, XR, ZB, 8.3, HB, GRIS2);
  bloque(0.1, 2.75, 5.25, 8.3, HC, GRIS);

  // Faint render joints
  for (const y of [1.8, 3.6]) {
    pano('frente', 2.75, 11.2, y, y + 0.025, ZA - 0.012, 'liso', JUNTA);
    pano('der', ZA, ZB, y, y + 0.025, 11.212, 'liso', JUNTA);
    pano('frente', 11.2, XR, y, y + 0.025, ZB - 0.012, 'liso', JUNTA);
    pano('der', ZB, 8.3, y, y + 0.025, XR + 0.012, 'liso', JUNTA);
    pano('izq', ZA, 5.25, y, y + 0.025, 2.738, 'liso', JUNTA);
    pano('izq', 5.25, 8.3, y, y + 0.025, 0.088, 'liso', JUNTA);
  }

  // Weathered base strip
  pano('frente', 2.75, 11.2, 0, 0.14, ZA - 0.015, 'concreto', ZOC);
  pano('izq', ZA, 5.25, 0, 0.14, 2.735, 'concreto', ZOC);
  pano('frente', 0.1, 2.75, 0, 0.14, 5.235, 'concreto', ZOC);
  pano('izq', 5.25, 8.3, 0, 0.14, 0.085, 'concreto', ZOC);
  // Small drain opening in the blind wall
  pano('frente', 6.7, 6.95, 0.14, 0.28, ZA - 0.02, 'liso', 0x35383a);

  // INFERRED, not seen in any photo: glazed entrance and window above it on the
  // set-back left block, which the large block hides. Added to meet the
  // facade glass requirement without altering the walls that are visibly blind.
  ventana('frente', 0.4, 2.45, 0.14, 2.4, 5.25, {vidrio: 0x5f6f78, marco: 0x8c9195, nx: 2, ny: 1});
  ventana('frente', 0.4, 2.45, 3.0, 4.3, 5.25, {vidrio: 0x5f6f78, marco: 0x8c9195, nx: 2, ny: 1});

  // Low concrete platform in front of the recess
  caja(9.9, 14.2, 0, 0.62, -1.3, ZA, 'concreto', 0x9fa2a3);
  caja(11.2, 14.2, 0, 0.62, ZA, ZB, 'concreto', 0x9fa2a3);
  caja(9.85, 14.25, 0.62, 0.74, -1.35, ZA, 'concreto', PLAT);
  caja(11.2, 14.25, 0.62, 0.74, ZA, ZB, 'concreto', PLAT);
  // Block at the right end of the platform
  caja(14.25, 15.15, 0, 0.95, 0.9, ZB, 'liso', 0xa1a5a9);

  // Double louvred opening: panes behind horizontal slats
  const v0 = 12.0, v1 = 13.7, y0 = 0.84, y1 = 2.75, vm = (v0 + v1) / 2;
  for (const [a, b] of [[v0, vm], [vm, v1]]) {
    ventana('frente', a, b, y0, y1, ZB, {vidrio: 0x6f726f, marco: 0xa5a59f, grosor: 0.06, saliente: 0.08});
    const n = 15, paso = (y1 - y0 - 0.12) / n;
    for (let i = 0; i < n; i++) {
      const y = y0 + 0.06 + i * paso;
      caja(a + 0.05, b - 0.05, y, y + paso * 0.5, ZB - 0.06, ZB, 'metal', 0x9b9b94);
    }
  }
  // Small electrical box beside it
  caja(13.95, 14.15, 0.74, 1.2, ZB - 0.12, ZB, 'metal', 0x8c9195);

  // Light fitting high on the return wall
  caja(11.2, 11.42, 4.85, 5.0, 1.75, 1.95, 'metal', 0x5c6064);

  // Slatted timber equipment screen against the right side
  const s0 = 3.6, s1 = 8.25, sh = 2.85;
  caja(XR, 15.02, 0, sh, s0, s1, 'liso', OSCURO);
  const ns = 17, ps = sh / ns;
  for (let i = 0; i < ns; i++) {
    const y = i * ps + 0.03;
    caja(15.0, 15.13, y, y + ps * 0.62, s0, s1, 'liso', i % 3 === 1 ? MADERA2 : MADERA);
    // slats returning on the end facing the street
    caja(XR, 15.13, y, y + ps * 0.62, s0 - 0.06, s0, 'liso', MADERA);
  }
  for (let i = 0; i <= 4; i++) {
    const z = s0 + (s1 - s0 - 0.1) * i / 4;
    caja(15.0, 15.18, 0, sh, z, z + 0.1, 'liso', MADERA2);
  }
  caja(XR, 15.19, sh, sh + 0.07, s0 - 0.08, s1, 'metal', 0xc3c4c1);

  // Unseen rear wall: blank wall with joints
  for (const y of [1.8, 3.6]) {
    pano('fondo', 0.1, XR, y, y + 0.025, 8.3, 'liso', JUNTA);
  }

  // White camera mast and thin aerial on the roof
  const rb = HB - 0.28;
  caja(13.2, 13.6, rb, rb + 0.12, 6.8, 7.2, 'concreto', 0x9a9c9c);
  caja(13.31, 13.49, rb, 7.25, 6.91, 7.09, 'metal', 0xd9dad6);
  caja(13.25, 13.75, 7.25, 7.38, 6.88, 7.12, 'metal', 0xe2e2de);
  caja(13.62, 13.76, 7.12, 7.25, 6.93, 7.07, 'metal', 0x45494c);
  caja(12.1, 12.14, rb, 7.6, 6.3, 6.34, 'metal', 0x868b8f);
}
