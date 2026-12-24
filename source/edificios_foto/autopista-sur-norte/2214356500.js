export const medidas = { ancho: 13.4, fondo: 33.1, alto: 9.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 13.4, D = 33.1, H = 9.2;
  const GRIS = 0xb9b8b2, BLANCO = 0xd2d1cb, NEGRO = 0x24262a, NEGRO2 = 0x2f3237;
  const FASCIA = 0x2a2e31, AMARILLO = 0xd99a1e, VIDRIO = 0x2b3437, CUBIERTA = 0x8d9294;
  const XP = 5.55, XS = 6.85; // pier between the garage bay and the showroom

  // ---- Main massing ----
  caja(0, W, 0, 8.0, 0.6, D, 'concreto', GRIS);
  // side and rear parapets
  caja(0, 0.2, 8.0, H, 0.3, D, 'concreto', GRIS);
  caja(W - 0.2, W, 8.0, H, 0.3, D, 'concreto', GRIS);
  caja(0.2, W - 0.2, 8.0, H, D - 0.2, D, 'concreto', GRIS);

  // ---- Low double-pitched metal roof with skylights ----
  const zf = 0.3, zm = 16.7, zb = D - 0.2, ye = 8.05, yr = 8.95;
  inclinado(0.2, W - 0.2, ye, zf, yr, zm, 'metal', CUBIERTA);
  inclinado(0.2, W - 0.2, yr, zm, ye, zb, 'metal', CUBIERTA);
  caja(0.2, W - 0.2, yr - 0.06, yr + 0.06, zm - 0.2, zm + 0.2, 'metal', 0x7c8184);
  for (let i = 0; i < 5; i++) {
    const x = 1.5 + i * 2.4;
    const s = (yr - ye) / (zm - zf), t = (yr - ye) / (zb - zm);
    inclinado(x, x + 0.8, ye + s * 2 + 0.03, zf + 2, yr - s * 2 + 0.03, zm - 2, 'vidrio', 0xc4d2d6);
    inclinado(x, x + 0.8, yr - t * 2 + 0.03, zm + 2, ye + t * 2 + 0.03, zb - 2, 'vidrio', 0xc4d2d6);
  }

  // ---- Left half: pale upper wall ----
  caja(0, XS, 7.0, H, 0, 0.6, 'concreto', GRIS);
  caja(0, XS, H - 0.07, H + 0.03, -0.05, 0.6, 'liso', 0x8f8f8b);
  for (let i = 1; i < 5; i++) pano('frente', i * 1.37, i * 1.37 + 0.02, 7.05, H - 0.1, -0.006, 'liso', 0xa5a49e);
  pano('frente', 0, XS, 8.08, 8.1, -0.006, 'liso', 0xa5a49e);

  // ---- Bay 7: dark portal ----
  caja(0, XP, 5.8, 7.0, -0.08, 0.6, 'liso', FASCIA);
  caja(0, 0.12, 0, 5.8, 0, 0.6, 'liso', FASCIA);
  caja(0.12, 0.45, 0, 5.8, -0.04, 0.6, 'concreto', BLANCO);
  caja(4.85, XP, 0, 5.8, -0.04, 0.6, 'liso', FASCIA);
  caja(4.62, 4.85, 0, 5.8, -0.1, 0.6, 'metal', AMARILLO);

  // roller shutter, recessed, with slats
  caja(0.45, 4.62, 0, 5.8, 0.45, 0.6, 'metal', 0x1d1f23);
  caja(0.45, 4.62, 5.15, 5.8, 0.3, 0.6, 'metal', 0x17191c);
  caja(0.45, 0.8, 0, 5.15, 0.36, 0.6, 'metal', 0x6d7072);
  caja(4.45, 4.62, 0, 5.15, 0.36, 0.6, 'metal', 0x34373a);
  for (let i = 0; i < 34; i++) {
    const y = 0.08 + i * 0.149;
    caja(0.8, 4.45, y, y + 0.045, 0.425, 0.45, 'metal', 0x3a3d42);
  }
  caja(2.7, 2.86, 0, 5.15, 0.4, 0.45, 'metal', 0x292c30);

  // number 7, thin white strokes
  const z7 = -0.095;
  pano('frente', 0.72, 1.2, 6.77, 6.84, z7, 'liso', 0xe8e8e4);
  cuad([1.13, 6.77, z7], [1.2, 6.77, z7], [0.93, 6.02, z7], [0.86, 6.02, z7], 'liso', 0xe8e8e4);

  // ---- White pier ----
  caja(XP, XS, 0, 7.0, 0, 0.6, 'concreto', BLANCO);
  pano('frente', XP + 0.05, XS - 0.05, 3.7, 3.72, -0.006, 'liso', 0xa9a8a2);
  pano('frente', XP + 0.05, XS - 0.05, 5.0, 5.02, -0.006, 'liso', 0xa9a8a2);
  // meter box
  caja(5.85, 6.25, 1.7, 2.55, -0.1, 0, 'metal', 0xb4b5b0);
  pano('frente', 5.94, 6.16, 2.13, 2.4, -0.106, 'vidrio', 0x4a5052);
  // round plaque
  caja(5.95, 6.23, 3.18, 3.42, -0.03, 0, 'liso', 0x4b4a3c);
  pano('frente', 6.02, 6.16, 3.24, 3.36, -0.036, 'liso', 0xcfc9a8);
  // floodlight / camera on bracket
  caja(6.12, 6.2, 5.55, 5.75, -0.25, 0, 'metal', 0xc8c8c4);
  caja(5.98, 6.36, 5.45, 5.6, -0.42, -0.2, 'metal', 0xdededa);
  // cable bracket and conduit
  caja(5.35, 5.75, 7.12, 7.18, -0.15, 0, 'metal', 0x2c2c2c);
  caja(5.6, 5.65, 0, 0.5, -0.06, 0, 'metal', 0x55585a);

  // ---- Showroom: black upper volume ----
  caja(XS, W, 6.0, H, 0, 0.6, 'liso', NEGRO2);
  caja(XS, W, H - 0.06, H + 0.03, -0.05, 0.6, 'metal', 0x3b3e43);
  // projecting perforated screen
  caja(XS - 0.12, W, 6.0, 8.6, -0.2, 0, 'metal', NEGRO);
  for (let i = 1; i < 26; i++) {
    const y = 6.05 + i * 0.096;
    pano('frente', XS, W - 0.03, y, y + 0.025, -0.207, 'metal', 0x363940);
  }
  for (let i = 1; i < 5; i++) {
    const x = XS + i * 1.31;
    pano('frente', x, x + 0.025, 6.08, 8.52, -0.212, 'metal', 0x191b1e);
  }
  caja(XS - 0.12, W, 8.54, 8.62, -0.25, 0, 'metal', 0x3a3d43);
  caja(XS - 0.12, W, 5.94, 6.04, -0.25, 0, 'metal', 0x3a3d43);
  caja(XS - 0.12, XS - 0.05, 6.0, 8.6, -0.25, 0, 'metal', 0x3a3d43);

  // ---- Showroom: recessed double-height glazing ----
  caja(XS, W, 0, 6.0, 0.32, 0.6, 'liso', 0x1c2022);
  caja(XS, W, 0, 0.16, -0.15, 0.6, 'concreto', 0xb0aea6);
  caja(W - 0.1, W, 0.16, 6.0, 0.05, 0.6, 'metal', 0x2a2d30);
  const XM = 11.15, gx = { vidrio: VIDRIO, marco: 0x24282a, grosor: 0.045, saliente: 0.04 };
  ventana('frente', XS, XM, 3.32, 5.95, 0.3, gx);
  ventana('frente', XM, W - 0.1, 3.32, 5.95, 0.3, gx);
  ventana('frente', 7.8, XM, 0.16, 3.12, 0.3, gx);
  ventana('frente', XM, W - 0.1, 0.16, 3.12, 0.3, gx);
  // intermediate beam
  caja(XS, W - 0.1, 3.12, 3.32, 0.18, 0.34, 'metal', 0x25282b);
  // white-framed glass door
  caja(XS, 7.8, 2.95, 3.12, 0.22, 0.34, 'metal', 0x2a2d30);
  ventana('frente', XS + 0.05, 7.76, 0.16, 2.95, 0.28, { vidrio: 0x3d4a4c, marco: 0xdfe3e0, grosor: 0.11, saliente: 0.08 });
  caja(7.58, 7.62, 1.2, 1.8, 0.14, 0.28, 'metal', 0x9a9d9f);

  // ---- Parapet posts and security wire ----
  for (let i = 0; i < 6; i++) {
    const x = 0.5 + i * 2.46;
    caja(x, x + 0.05, H, 9.6, 0.1, 0.15, 'metal', 0x6c6e6e);
  }
  caja(0.5, 12.85, 9.53, 9.55, 0.115, 0.135, 'metal', 0x606262);

  // ---- Sides: blank party walls with faint structural joints ----
  for (let i = 1; i < 6; i++) {
    const z = i * 5.5;
    pano('izq', z, z + 0.05, 0, H, -0.0, 'concreto', 0xa3a29c);
    pano('der', z, z + 0.05, 0, H, W, 'concreto', 0xa3a29c);
  }

  // ---- Rear (inferred): service door and high industrial windows ----
  pano('fondo', 1.2, 4.8, 0, 4.2, D, 'metal', 0x6f7476);
  pano('fondo', 7.2, 8.2, 0, 2.2, D, 'metal', 0x4a4e50);
  rejilla(1, W - 1, 5.4, 6.8, 4, 1, (a0, a1, y0, y1) => {
    pano('fondo', a0 + 0.2, a1 - 0.2, y0, y1, D, 'vidrio', 0x46545a);
  });
}
