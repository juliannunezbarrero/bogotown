export const medidas = { ancho: 18.9, fondo: 24.8, alto: 7.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRANITO = 0x6e4c42, GRANITO2 = 0x5c3f37, ROJO = 0x9a3a33, ROJO2 = 0x7f2c28;
  const PANEL = 0x594c48, CREMA = 0xcfccc0, NEGRO = 0x1d1d20, OSCURO = 0x24272a;
  const MARCO = 0x35302e, VID = 0x4a585c, VIDOSC = 0x2b3337, MURO = 0xa08d80, GRIS = 0x8d8c88;
  const T = 6.75, R = 6.3, XB = 6.0, XN = 14.6;
  const zb = x => 21.7 + (x - 0.6) * 3 / 18.3;

  // ---------- main mass, following the lot outline ----------
  caja(0.65, 18.9, 0, 6.27, 0.9, 21.65, 'concreto', MURO);
  cuad([0.03, 0, 0.9], [0.6, 0, 21.7], [0.6, T, 21.7], [0.03, T, 0.9], 'concreto', MURO);
  cuad([0.6, 0, zb(0.6)], [18.9, 0, zb(18.9)], [18.9, T, zb(18.9)], [0.6, T, zb(0.6)], 'concreto', MURO);
  cuad([18.9, 0, 21.6], [18.9, 0, zb(18.9)], [18.9, T, zb(18.9)], [18.9, T, 21.6], 'concreto', MURO);
  cuad([0.03, R, 0.2], [18.9, R, 0.2], [18.9, R, zb(18.9)], [0.6, R, zb(0.6)], 'concreto', GRIS);

  // parapets and dividing wall
  caja(18.7, 18.9, 6.2, T, 0.2, 24.5, 'concreto', MURO);
  caja(XB - 0.1, XB + 0.1, 6.2, T, 0.2, 22.4, 'concreto', MURO);
  // low sheet roofs behind the parapets
  inclinado(0.7, 5.88, R, 1.0, 6.65, 11, 'metal', 0x9a9b98);
  inclinado(0.7, 5.88, 6.65, 11, R, 21.5, 'metal', 0x8f908d);
  inclinado(6.15, 18.65, R, 1.0, 6.7, 11.5, 'metal', 0x94908b);
  inclinado(6.15, 18.65, 6.7, 11.5, R, 22.3, 'metal', 0x8a8682);
  // water tanks
  caja(6.9, 8.0, 6.2, 7.6, 7, 8.1, 'liso', 0x232426);
  caja(8.3, 9.4, 6.2, 7.6, 7, 8.1, 'liso', 0x232426);

  // rear windows, parallel to the oblique back wall
  for (let f = 0; f < 2; f++) {
    for (let i = 0; i < 6; i++) {
      const a = 1.8 + i * 2.9, b = a + 1.6, y0 = f ? 4.2 : 1.1, y1 = y0 + 1.3;
      cuad([a - 0.07, y0 - 0.07, zb(a - 0.07) + 0.03], [b + 0.07, y0 - 0.07, zb(b + 0.07) + 0.03],
        [b + 0.07, y1 + 0.07, zb(b + 0.07) + 0.03], [a - 0.07, y1 + 0.07, zb(a - 0.07) + 0.03], 'metal', MARCO);
      cuad([a, y0, zb(a) + 0.06], [b, y0, zb(b) + 0.06], [b, y1, zb(b) + 0.06], [a, y1, zb(a) + 0.06], 'vidrio', VID);
    }
  }

  // ---------- LEFT PART: brown granite frame ----------
  caja(0, 0.85, 0, 6.0, 0, 0.92, 'liso', GRANITO);
  caja(5.2, XB, 0, 6.0, 0, 0.92, 'liso', GRANITO);
  caja(0, XB, 6.0, R, 0, 0.92, 'liso', GRANITO);
  caja(0, XB, R, T, 0, 0.3, 'liso', GRANITO);
  // granite joints
  for (let i = 1; i < 8; i++) {
    const y = i * 0.8;
    if (y < 6) {
      pano('frente', 0, 0.85, y, y + 0.02, -0.006, 'liso', GRANITO2);
      pano('frente', 5.2, XB, y, y + 0.02, -0.006, 'liso', GRANITO2);
    }
  }
  for (let i = 1; i < 7; i++) pano('frente', i * 0.857, i * 0.857 + 0.02, 6.0, T, -0.006, 'liso', GRANITO2);
  // row of small fixings of the old sign
  for (let i = 0; i < 12; i++) caja(1.3 + i * 0.36, 1.35 + i * 0.36, 6.36, 6.41, -0.05, 0.02, 'metal', 0x2e2422);

  // upper strip of windows
  caja(0.85, 5.2, 4.6, 6.0, 0.18, 0.92, 'liso', OSCURO);
  const vx = [0.87, 1.4, 2.4, 3.7, 5.18];
  for (let i = 0; i < 4; i++)
    ventana('frente', vx[i], vx[i + 1], 4.68, 5.98, 0.18, { vidrio: VID, marco: NEGRO, grosor: 0.06 });
  caja(0.8, 5.25, 4.42, 4.62, -0.1, 0.92, 'metal', NEGRO);
  aviso('frente', 2.5, 3.65, 4.78, 5.3, 0.1, 'VIEJOTECA DEL NORTE', { fondo: 0xe6e9ee, tinta: 0x2f62a8 });
  pano('frente', 1.95, 2.35, 4.78, 5.1, 0.1, 'liso', 0xe4e4df);

  // cream panels between floors
  caja(0.85, 5.2, 2.95, 4.42, 0.25, 0.92, 'liso', CREMA);
  for (const x of [1.75, 2.95, 4.1]) caja(x, x + 0.05, 2.95, 4.42, 0.21, 0.26, 'metal', 0x77736b);
  caja(0.85, 5.2, 2.62, 2.97, 0.15, 0.92, 'liso', 0xb9b3a4);

  // ground floor: open dark entrance + big shop window
  pano('frente', 0.85, 1.9, 0, 2.62, 0.88, 'liso', 0x121214);
  caja(1.9, 5.2, 0, 2.62, 0.35, 0.92, 'liso', OSCURO);
  ventana('frente', 1.92, 4.95, 0.12, 2.6, 0.35, { vidrio: VIDOSC, marco: 0x4b443d, nx: 2, ny: 1 });
  caja(4.95, 5.2, 0, 2.62, 0.05, 0.4, 'liso', 0xdcdad2);
  aviso('frente', 3.1, 4.45, 1.85, 2.55, 0.26, 'ARRIENDA', { fondo: 0xf2f0ee, tinta: 0xc0282c });
  aviso('frente', 3.1, 4.45, 1.57, 1.85, 0.26, '3123067068', { fondo: 0xf2f0ee, tinta: 0xc0282c });
  aviso('frente', 3.1, 4.45, 1.28, 1.57, 0.26, '3115382962', { fondo: 0xf2f0ee, tinta: 0xc0282c });

  // ---------- RIGHT PART: red building ----------
  caja(XB, XN, 3.2, R, 0, 0.92, 'liso', PANEL);
  caja(XN, 18.9, 3.2, R, 0, 0.92, 'liso', ROJO);
  caja(XB, 6.3, 3.95, 6.05, -0.06, 0.1, 'liso', ROJO2);
  caja(14.35, 14.9, 3.2, 6.05, -0.12, 0.1, 'liso', ROJO);

  // projecting cornices, deeper over the first two bays
  caja(XB, XN, 6.05, T, -0.55, 0.3, 'liso', ROJO);
  caja(XB, XN, 6.67, T + 0.04, -0.6, 0.3, 'liso', ROJO2);
  caja(XN, 18.9, 6.05, T, -0.4, 0.3, 'liso', ROJO);
  caja(XN, 18.9, 6.67, T + 0.04, -0.45, 0.3, 'liso', ROJO2);
  for (let i = 0; i < 20; i++) {
    const x = 6.3 + i * 0.64, p = x < XN - 0.1 ? -0.55 : -0.4;
    caja(x, x + 0.07, 6.42, 6.5, p - 0.1, p + 0.02, 'metal', 0x3a2523);
  }

  // projecting bay windows with splayed sides
  const mirador = (a0, a1, s, d, nx) => {
    const y0 = 3.95, y1 = 6.05, b0 = a0 + s, b1 = a1 - s;
    cuad([a0, y0, 0], [b0, y0, -d], [b0, y1, -d], [a0, y1, 0], 'vidrio', VID);
    cuad([b1, y0, -d], [a1, y0, 0], [a1, y1, 0], [b1, y1, -d], 'vidrio', VID);
    caja(b0, b1, y0, y1, -d, 0.02, 'liso', OSCURO);
    ventana('frente', b0, b1, y0 + 0.04, y1 - 0.02, -d, { vidrio: VID, marco: 0x6d675f, grosor: 0.06, saliente: 0.04, nx: nx });
    for (const x of [b0, b1]) caja(x - 0.04, x + 0.04, y0, y1, -d - 0.04, -d + 0.05, 'metal', MARCO);
    caja(a0 - 0.05, a0 + 0.04, y0, y1, -0.07, 0.03, 'metal', MARCO);
    caja(a1 - 0.04, a1 + 0.05, y0, y1, -0.07, 0.03, 'metal', MARCO);
    // horizontal bars of the side casements
    for (const y of [y0 + 0.02, y0 + 0.6, y1 - 0.07]) {
      cuad([a0, y, -0.02], [b0, y, -d - 0.02], [b0, y + 0.05, -d - 0.02], [a0, y + 0.05, -0.02], 'metal', MARCO);
      cuad([b1, y, -d - 0.02], [a1, y, -0.02], [a1, y + 0.05, -0.02], [b1, y + 0.05, -d - 0.02], 'metal', MARCO);
    }
  };
  mirador(6.4, 10.3, 0.45, 0.36, 2);
  mirador(11.1, 14.05, 0.45, 0.36, 2);
  mirador(15.15, 18.2, 0.4, 0.26, 2);
  aviso('frente', 7.0, 8.3, 4.03, 4.42, -0.43, 'VIEJOTECA', { fondo: 0xcfe0ea, tinta: 0x2c5f9e });
  aviso('frente', 8.45, 9.7, 4.03, 4.42, -0.43, 'NORTE', { fondo: 0xcfe0ea, tinta: 0x2c5f9e });
  pano('frente', 7.15, 7.38, 4.95, 5.18, -0.43, 'liso', 0xe6dc8a);
  pano('frente', 11.9, 12.13, 5.0, 5.23, -0.43, 'liso', 0xe6dc8a);
  pano('frente', 17.2, 17.43, 5.0, 5.23, -0.33, 'liso', 0xe6dc8a);

  // rooftop banner
  caja(8.1, 11.1, 6.15, 7.2, -0.7, -0.58, 'liso', 0xe9edf2);
  aviso('frente', 8.13, 11.07, 6.18, 7.17, -0.715, 'VIEJOTECA DEL NORTE', { fondo: 0xeef1f5, tinta: 0x2468b4 });
  for (const x of [8.5, 10.6]) caja(x, x + 0.06, T, 7.15, -0.6, -0.5, 'metal', 0x55504c);

  // shop sign band
  caja(6.05, 8.3, 3.2, 3.95, -0.42, 0.02, 'liso', 0xc5dde2);
  aviso('frente', 6.08, 8.28, 3.23, 3.92, -0.435, 'Danza y Fitness', { fondo: 0xd3e7ea, tinta: 0x2b7a8c });
  caja(8.3, 10.5, 3.2, 3.95, -0.42, 0.02, 'liso', 0x3a1c18);
  aviso('frente', 8.34, 10.46, 3.45, 3.91, -0.435, 'Gatillo Parrilla', { fondo: 0x3a1c18, tinta: 0xe8633a });
  aviso('frente', 8.34, 10.46, 3.23, 3.45, -0.435, 'RESTAURANTE BAR', { fondo: 0x3a1c18, tinta: 0xf0d9a0 });
  caja(10.5, 14.4, 3.15, 3.95, -0.46, 0.02, 'liso', 0x25262e);
  aviso('frente', 11.95, 13.75, 3.45, 3.91, -0.475, 'mobulaa', { fondo: 0x25262e, tinta: 0xf07a50 });
  aviso('frente', 11.95, 13.75, 3.2, 3.45, -0.475, 'Motos eléctricas', { fondo: 0x25262e, tinta: 0xf07a50 });
  // round mobulaa logo
  const cx = 11.6, cy = 3.56;
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6, b = (i + 1) * Math.PI / 6, r = 0.25, q = 0.2, z = -0.475;
    cuad([cx + r * Math.cos(a), cy + r * Math.sin(a), z], [cx + r * Math.cos(b), cy + r * Math.sin(b), z],
      [cx + q * Math.cos(b), cy + q * Math.sin(b), z], [cx + q * Math.cos(a), cy + q * Math.sin(a), z], 'liso', 0xf07a50);
  }
  cuad([cx - 0.15, cy, -0.475], [cx, cy - 0.12, -0.475], [cx + 0.15, cy, -0.475], [cx, cy + 0.12, -0.475], 'liso', 0xf07a50);
  caja(14.65, 18.8, 3.1, 3.92, -0.34, 0.02, 'liso', NEGRO);
  aviso('frente', 15.7, 17.8, 3.66, 3.9, -0.355, 'ALQUILER', { fondo: NEGRO, tinta: 0xf4f4f4 });
  aviso('frente', 14.7, 18.75, 3.3, 3.66, -0.355, 'NOVIOS & NOVIAS', { fondo: NEGRO, tinta: 0xffffff });
  aviso('frente', 15.1, 18.35, 3.12, 3.3, -0.355, 'SMOKING   TRAJES', { fondo: NEGRO, tinta: 0xe4e4e4 });

  // recessed ground floor with red piers
  caja(XB, 18.9, 0, 3.2, 0.6, 0.92, 'liso', OSCURO);
  for (const [a, b] of [[XB, 6.2], [10.35, 10.62], [14.38, 14.75], [18.5, 18.9]])
    caja(a, b, 0, 3.2, 0, 0.92, 'liso', ROJO);

  // dark shop and restaurant
  caja(6.2, 8.75, 0, 0.35, 0.3, 0.62, 'liso', ROJO2);
  ventana('frente', 6.22, 8.65, 0.36, 2.6, 0.6, { vidrio: VIDOSC, marco: NEGRO, nx: 3, ny: 2 });
  ventana('frente', 6.22, 8.65, 2.62, 3.18, 0.6, { vidrio: VIDOSC, marco: NEGRO });
  aviso('frente', 6.4, 7.4, 2.72, 3.05, 0.5, 'LAMY', { fondo: 0x18191b, tinta: 0xe8e8e8 });
  caja(8.65, 8.8, 0, 3.2, 0.3, 0.62, 'metal', 0x2c2726);
  ventana('frente', 8.82, 10.33, 0.04, 2.4, 0.6, { vidrio: VIDOSC, marco: 0x4a2a22, nx: 2 });
  ventana('frente', 8.82, 10.33, 2.44, 3.18, 0.6, { vidrio: VIDOSC, marco: 0x4a2a22 });

  // mobulaa showroom with folding lattice gates
  ventana('frente', 10.64, 11.9, 0.06, 3.12, 0.6, { vidrio: 0x5d6766, marco: 0x9a9a94 });
  ventana('frente', 11.92, 13.1, 0.04, 3.12, 0.6, { vidrio: 0x5d6766, marco: 0x9a9a94 });
  ventana('frente', 13.12, 14.36, 0.06, 3.12, 0.6, { vidrio: 0x5d6766, marco: 0x9a9a94 });
  baranda('frente', 10.64, 11.4, 0, 0.2, { alto: 2.7, color: 0x8d918c, cada: 0.12 });
  baranda('frente', 13.6, 14.36, 0, 0.2, { alto: 2.7, color: 0x8d918c, cada: 0.12 });

  // bridal shop
  ventana('frente', 14.77, 15.9, 0.06, 3.08, 0.6, { vidrio: 0x6b7472, marco: 0xb8b8b2 });
  ventana('frente', 15.92, 17.2, 0.04, 2.4, 0.6, { vidrio: 0x6b7472, marco: 0xb8b8b2, nx: 2 });
  ventana('frente', 15.92, 17.2, 2.42, 3.08, 0.6, { vidrio: 0x6b7472, marco: 0xb8b8b2 });
  ventana('frente', 17.22, 18.48, 0.06, 3.08, 0.6, { vidrio: 0x6b7472, marco: 0xb8b8b2 });
  baranda('frente', 14.77, 15.6, 0, 0.2, { alto: 2.6, color: 0x7f857f, cada: 0.12 });
}
