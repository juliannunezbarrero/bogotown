export const medidas = { ancho: 18.0, fondo: 28.7, alto: 7.25 }; // metres
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x26272b, GATE = 0x1f2023, PLINTO = 0x1b1c1e;
  const ACERO = 0xc3c6c9, ACERO2 = 0x85888a, JUNTA = 0x5d6063;
  const VID = 0x2c343a, MARCO = 0x8d9194, REJA = 0xc9cccc;
  const MURO = 0xc9c6bd, TECHO = 0x8b8d8c;
  const PX0 = 3.1, PX1 = 14.3, LI = 4.3, LD = 13.1;
  const ZS = 1.0;

  // ---------- main volumes ----------
  caja(0.2, PX0, 0, 4.2, 0.9, 13.1, 'liso', NEGRO);
  caja(PX1, 17.95, 0, 4.2, 0.9, 13.4, 'liso', NEGRO);
  caja(PX0, PX1, 0, 5.6, ZS, 13.2, 'liso', MURO);
  // rear wings around the courtyard
  caja(3.55, 10.35, 0, 4.6, 13.1, 24.35, 'liso', MURO);
  caja(14.5, 17.95, 0, 4.2, 13.3, 28.2, 'liso', MURO);

  // ---------- steel portal ----------
  caja(PX0, LI, 0.12, 5.0, 0, 1.3, 'metal', ACERO2);
  caja(LD, PX1, 0.12, 5.0, 0, 1.3, 'metal', ACERO2);
  caja(PX0, PX1, 5.0, 7.2, 0, 1.6, 'metal', ACERO);
  caja(PX0 - 0.02, PX1 + 0.02, 7.2, 7.25, 0, 1.62, 'metal', 0xd2d4d6);
  caja(PX0 - 0.03, LI + 0.03, 0, 0.12, -0.03, 1.3, 'liso', PLINTO);
  caja(LD - 0.03, PX1 + 0.03, 0, 0.12, -0.03, 1.3, 'liso', PLINTO);
  // darker reflection along the bottom of the fascia
  pano('frente', PX0, PX1, 5.0, 5.3, -0.006, 'metal', 0xa4a7aa);
  // panel joints
  for (let i = 1; i < 11; i++) {
    const x = PX0 + (PX1 - PX0) * i / 11;
    pano('frente', x - 0.008, x + 0.008, 5.0, 7.2, -0.012, 'liso', 0x94979a);
  }
  pano('frente', PX0, PX1, 4.99, 5.02, -0.014, 'liso', JUNTA);
  for (const y of [1.25, 2.5, 3.75]) {
    pano('frente', PX0, LI, y - 0.01, y + 0.01, -0.012, 'liso', JUNTA);
    pano('frente', LD, PX1, y - 0.01, y + 0.01, -0.012, 'liso', JUNTA);
    pano('izq', 0, 0.9, y - 0.01, y + 0.01, PX0 - 0.01, 'liso', JUNTA);
    pano('der', 0, 0.9, y - 0.01, y + 0.01, PX1 + 0.01, 'liso', JUNTA);
    pano('der', 0, 0.98, y - 0.01, y + 0.01, LI + 0.01, 'liso', JUNTA);
    pano('izq', 0, 0.98, y - 0.01, y + 0.01, LD - 0.01, 'liso', JUNTA);
  }

  // ---------- fascia logos ----------
  caja(4.2, 6.2, 5.43, 6.75, -0.1, 0, 'liso', 0xd9dbdd);
  aviso('frente', 4.27, 6.13, 6.1, 6.69, -0.115, 'LIQUI', {fondo: 0x25306e, tinta: 0xffffff});
  aviso('frente', 4.27, 6.13, 5.49, 6.08, -0.115, 'MOLY', {fondo: 0xb5222f, tinta: 0xffffff});
  aviso('frente', 9.85, 13.9, 5.8, 6.6, -0.03, 'SRAM', {fondo: 0xc3c6c9, tinta: 0xb01e2b});

  // ---------- clerestory and sign band ----------
  ventana('frente', LI, LD, 4.3, 5.0, ZS, {vidrio: 0x3b444a, marco: 0x4a4d50, grosor: 0.05, nx: 4, ny: 1});
  caja(LI, LD, 2.5, 4.3, 0.75, ZS, 'liso', NEGRO);
  aviso('frente', 6.45, 10.75, 3.12, 3.92, 0.735, 'Propartes', {fondo: NEGRO, tinta: 0xf1f1f1});
  aviso('frente', 8.05, 10.75, 2.88, 3.08, 0.735, 'Promotora Internacional de Partes', {fondo: NEGRO, tinta: 0xe4e4e4});

  // ---------- shopfront ----------
  const reja = (a0, a1, y0, y1, p) => {
    const n = Math.round((a1 - a0) / 0.2), m = Math.round((y1 - y0) / 0.17);
    for (let i = 1; i < n; i++) {
      const x = a0 + (a1 - a0) * i / n;
      pano('frente', x - 0.007, x + 0.007, y0, y1, p, 'liso', REJA);
    }
    for (let j = 1; j < m; j++) {
      const y = y0 + (y1 - y0) * j / m;
      pano('frente', a0, a1, y - 0.007, y + 0.007, p, 'liso', REJA);
    }
  };
  caja(LI, LD, 0, 0.14, 0.88, ZS, 'liso', PLINTO);
  const vit = {vidrio: VID, marco: MARCO, grosor: 0.05};
  ventana('frente', LI, 8.05, 0.14, 2.5, ZS, {...vit, nx: 2, ny: 1});
  reja(LI + 0.05, 8.0, 0.19, 2.45, ZS - 0.055);
  caja(8.05, 8.4, 0.14, 2.5, 0.88, ZS, 'liso', 0xb9bab6);
  ventana('frente', 8.4, 9.5, 0.14, 2.5, ZS, vit);
  reja(8.45, 9.45, 0.19, 2.45, ZS - 0.055);
  // glazed double entrance door
  ventana('frente', 9.5, 10.6, 0.14, 2.5, ZS, vit);
  ventana('frente', 10.6, 11.7, 0.14, 2.5, ZS, vit);
  reja(9.55, 10.55, 0.19, 2.45, ZS - 0.055);
  caja(10.44, 10.48, 0.8, 1.8, 0.86, ZS, 'metal', 0xd5d7d8);
  caja(10.72, 10.76, 0.8, 1.8, 0.86, ZS, 'metal', 0xd5d7d8);
  caja(10.38, 10.6, 1.2, 1.36, 0.9, ZS, 'metal', 0xc5c7c8);
  caja(9.5, 11.9, 0, 0.1, 0.55, 0.9, 'concreto', 0xb3aa9b);
  ventana('frente', 11.7, LD, 0.14, 2.5, ZS, vit);
  reja(11.75, LD - 0.05, 0.19, 2.45, ZS - 0.055);
  // small security notices and camera
  pano('frente', 4.4, 4.65, 2.25, 2.43, 0.92, 'liso', 0xd9b52a);
  caja(4.3, 4.5, 3.55, 3.65, 0.6, 0.76, 'liso', 0xe6e6e4);

  // ---------- left wing: garage ----------
  caja(0.2, PX0, 2.4, 4.2, 0.7, 0.9, 'liso', 0x292a2e);
  caja(0.18, PX0, 4.2, 4.26, 0.66, 1.0, 'liso', 0x3f5a50);
  caja(0.2, 0.36, 0, 2.4, 0.74, 0.9, 'liso', NEGRO);
  pano('frente', 0.36, PX0, 0.04, 2.4, 0.885, 'metal', GATE);
  for (const x of [1.0, 1.95, 2.6])
    pano('frente', x - 0.012, x + 0.012, 0.04, 2.4, 0.872, 'liso', 0x0e0f10);
  caja(1.98, 2.18, 1.1, 1.5, 0.82, 0.9, 'metal', 0x111214);
  caja(1.15, 1.7, 1.72, 2.32, 0.85, 0.9, 'liso', 0xeceae0);
  aviso('frente', 1.19, 1.66, 1.92, 2.28, 0.84, 'P', {fondo: 0xf2efe4, tinta: 0xc98a1c});
  pano('frente', 1.15, 1.7, 1.72, 1.9, 0.838, 'liso', 0xe0c32c);

  // ---------- right wing: display window ----------
  caja(PX1, 17.95, 2.4, 4.2, 0.7, 0.9, 'liso', 0x292a2e);
  caja(PX1, 17.97, 4.2, 4.26, 0.66, 1.0, 'liso', 0x3a4446);
  caja(PX1, 17.95, 0, 0.3, 0.78, 0.9, 'liso', PLINTO);
  ventana('frente', PX1 + 0.05, 17.55, 0.3, 2.4, 0.9, {...vit, nx: 2, ny: 1});
  reja(PX1 + 0.1, 17.5, 0.35, 2.35, 0.845);
  caja(17.55, 17.95, 0.3, 2.4, 0.76, 0.9, 'liso', NEGRO);
  caja(17.72, 17.82, 0, 2.4, 0.68, 0.78, 'liso', 0xd8d9d6);
  pano('frente', 17.2, 17.42, 2.15, 2.33, 0.83, 'liso', 0xd9b52a);

  // ---------- roofs, parapets ----------
  const azotea = (x0, x1, z0, z1, y) => {
    techo(x0 + 0.1, x1 - 0.1, z0 + 0.1, z1 - 0.1, y + 0.02, 'concreto', TECHO);
    const h = y + 0.25, t = 0.15, c = 0xb9b7b0;
    caja(x0, x0 + t, y, h, z0, z1, 'liso', c);
    caja(x1 - t, x1, y, h, z0, z1, 'liso', c);
    caja(x0 + t, x1 - t, y, h, z1 - t, z1, 'liso', c);
  };
  azotea(PX0, PX1, 1.6, 13.2, 5.6);
  azotea(3.55, 10.35, 13.2, 24.35, 4.6);
  azotea(14.5, 17.95, 13.4, 28.2, 4.2);
  techo(0.25, PX0, 1.0, 13.05, 4.22, 'concreto', TECHO);
  techo(PX1, 17.9, 1.0, 13.3, 4.22, 'concreto', TECHO);
  // skylights and equipment
  for (const z of [4, 7.2, 10.4]) {
    caja(5.2, 7.6, 5.6, 5.85, z, z + 1.3, 'metal', 0x9a9d9f);
    techo(5.3, 7.5, z + 0.1, z + 1.2, 5.87, 'vidrio', 0x6f8791);
  }
  caja(10.6, 11.9, 5.6, 6.4, 5.5, 6.5, 'metal', 0xb4b7b8);
  caja(10.6, 11.9, 5.6, 6.4, 7.2, 8.2, 'metal', 0xb4b7b8);
  // portal bracing behind the fascia
  for (const x of [4.6, 8.6, 12.6])
    caja(x, x + 0.1, 5.6, 6.6, 1.55, 2.3, 'metal', 0x6d7072);

  // ---------- rear and courtyard faces ----------
  const op = {vidrio: 0x46535a, marco: 0xd0d1ce, nx: 2, ny: 1};
  rejilla(3.9, 10.0, 1.1, 2.9, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 24.35, op);
  }, {margenX: 0.25, margenY: 0.1});
  rejilla(14.0, 24.0, 1.1, 2.9, 4, 1, (a0, a1, y0, y1) => {
    ventana('der', a0, a1, y0, y1, 10.35, op);
  }, {margenX: 0.4, margenY: 0.1});
  rejilla(14.2, 27.6, 1.1, 2.9, 5, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0, y1, 14.5, op);
  }, {margenX: 0.5, margenY: 0.1});
  ventana('fondo', 15.2, 17.2, 1.1, 2.9, 28.2, op);
  ventana('fondo', 10.8, 13.9, 0.1, 2.5, 13.2, {vidrio: 0x46535a, marco: 0xd0d1ce, nx: 3, ny: 1});
}
