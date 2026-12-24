export const medidas = { ancho: 13.9, fondo: 29.3, alto: 32.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa9623f, BR2 = 0xa05a3a, BE = 0xb3aa8e, WH = 0xe6e6e0, DK = 0x2b2b2d, GR = 0x8b8880;
  const GL = [0x8f9ca3, 0xb9bfbd, 0x64727b, 0xa6afb1, 0x55636c];
  const g = (i) => GL[((i % 5) + 5) % 5];
  const F = (n) => 3.6 + (n - 2) * 2.65; // floor level of storey n (n >= 2)
  const B = (x0, x1, y0, y1, z0, z1, c) => caja(x0, x1, y0, y1, z0, z1, 'ladrillo', c || BR);
  const soffit = (x0, x1, z0, z1, y) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', BE);
  // brick parapet with beige coping, plus the roof surface
  const parapeto = (x0, x1, z0, z1, y, h) => {
    const t = 0.2;
    const lados = [
      [x0, x1, z0, z0 + t], [x0, x1, z1 - t, z1],
      [x0, x0 + t, z0 + t, z1 - t], [x1 - t, x1, z0 + t, z1 - t]
    ];
    for (const l of lados) {
      B(l[0], l[1], y, y + h, l[2], l[3]);
      caja(l[0], l[1], y + h, y + h + 0.1, l[2], l[3], 'concreto', BE);
    }
    techo(x0 + t, x1 - t, z0 + t, z1 - t, y + 0.03, 'concreto', GR);
  };

  // ---------- MASSING ----------
  // corner block
  B(1.8, 5.6, 0, F(8), 0.5, 8.6);
  B(1.8, 5.6, F(8), F(10), 1.5, 8.6);
  B(1.8, 2.2, F(8), F(10), 0.5, 1.5);
  B(1.8, 5.6, F(10), F(11), 4.8, 8.6);
  // front right part of the tower
  B(5.6, 10.6, 0, F(11), 2.0, 8.6);
  // central body and rear bodies
  B(0.95, 10.6, 0, F(12), 8.6, 16.3);
  B(0.95, 10.6, 0, F(12), 16.3, 23.2);
  B(1.65, 10.6, 0, F(11), 23.2, 25.6);
  B(1.65, 10.6, 0, F(10), 25.6, 28.7);
  // four-storey wing on the right
  B(10.6, 13.9, 0, F(5) + 0.1, 2.15, 28.7);

  // parapets and roofs
  parapeto(1.8, 5.6, 1.5, 4.8, F(10), 0.45);
  parapeto(1.8, 5.6, 4.8, 8.6, F(11), 0.4);
  parapeto(5.6, 10.6, 2.0, 8.6, F(11), 0.6);
  parapeto(0.95, 10.6, 8.6, 23.2, F(12), 0.45);
  parapeto(1.65, 10.6, 23.2, 25.6, F(11), 0.4);
  parapeto(1.65, 10.6, 25.6, 28.7, F(10), 0.4);
  parapeto(10.6, 13.9, 2.15, 28.7, F(5) + 0.1, 0.45);

  // tall brick fin rising above the front
  B(5.6, 6.1, F(9), 31.1, 1.95, 6.2, BR2);
  caja(5.6, 6.1, 31.1, 31.18, 1.95, 6.2, 'concreto', BE);
  // tall pier on the side street
  B(0.35, 1.2, 3.4, 31.0, 15.2, 16.25, BR2);
  caja(0.35, 1.2, 31.0, 31.08, 15.2, 16.25, 'concreto', BE);
  // stair and lift housing, antenna
  B(4.8, 8.8, F(12), 31.9, 11.5, 16.5, BR2);
  caja(4.7, 8.9, 31.9, 32.05, 11.4, 16.6, 'concreto', BE);
  caja(6.0, 6.05, 32.05, 32.4, 13.0, 13.05, 'metal', 0x777777);
  caja(5.5, 6.6, 32.3, 32.34, 13.0, 13.04, 'metal', 0x777777);

  // ---------- FRONT CORNER BAY ----------
  B(2.2, 5.6, 3.3, F(8), 0, 0.5);
  soffit(2.2, 5.6, 0, 0.5, 3.29);
  for (let n = 2; n <= 7; n++) {
    const y = F(n);
    caja(2.16, 5.62, y + 0.66, y + 0.74, -0.06, 0.5, 'concreto', BE);
    caja(2.16, 5.62, y + 2.24, y + 2.3, -0.04, 0.5, 'concreto', BE);
    ventana('frente', 2.24, 5.56, y + 0.74, y + 2.24, 0, { vidrio: n % 3 === 1 ? 0x75828a : 0xb4bbba, marco: WH, nx: n % 2 ? 5 : 4, ny: 1 });
    ventana('izq', 0.04, 0.46, y + 0.74, y + 2.24, 2.2, { vidrio: g(n), marco: WH });
  }
  // storey 8: glazed balcony with railing
  caja(2.2, 5.6, F(8), F(8) + 0.12, 0, 1.5, 'concreto', BE);
  B(2.2, 5.6, F(8) + 0.12, F(9), 0.3, 1.5);
  ventana('frente', 2.25, 5.55, F(8) + 0.2, F(9) - 0.2, 0.3, { vidrio: 0x59666e, marco: WH, nx: 5, ny: 1 });
  baranda('frente', 2.22, 5.58, F(8) + 0.12, 0.05, { alto: 0.95, color: WH, cada: 0.16 });
  caja(2.2, 5.6, F(9), F(9) + 0.1, 0.2, 1.5, 'concreto', BE);
  // storey 9: recessed window
  ventana('frente', 2.35, 5.45, F(9) + 0.35, F(9) + 2.25, 1.5, { vidrio: 0x3f4c55, marco: WH, nx: 4, ny: 1 });
  // storey 10: set back behind the terrace
  ventana('frente', 2.3, 5.1, F(10) + 0.5, F(10) + 2.2, 4.8, { vidrio: 0x64727b, marco: WH, nx: 3, ny: 1 });

  // ---------- FRONT, RIGHT OF THE BAY ----------
  pano('frente', 6.2, 6.65, 3.4, F(10), 1.98, 'concreto', BE);
  for (let n = 2; n <= 9; n++) {
    const y = F(n);
    ventana('frente', 6.24, 6.61, y + 0.9, y + 2.1, 1.97, { vidrio: 0x4d5a62, marco: 0xb9b9b0, grosor: 0.04 });
    ventana('frente', 8.3, 9.6, y + 0.8, y + 2.15, 2.0, { vidrio: g(n + 1), marco: WH, nx: n % 3 === 0 ? 2 : 1, ny: 1 });
    caja(8.26, 9.64, y + 0.72, y + 0.8, 1.93, 2.0, 'concreto', BE);
  }
  caja(6.13, 6.19, 3.4, F(11), 1.92, 2.0, 'metal', 0x77736a); // downpipe
  ventana('frente', 6.6, 9.9, F(10) + 0.9, F(10) + 2.15, 2.0, { vidrio: 0x46535b, marco: 0xb9b9b0, nx: 3, ny: 1 });
  caja(6.5, 10.0, F(10) + 2.15, F(10) + 2.27, 1.9, 2.0, 'concreto', BE);

  // low wing
  pano('frente', 10.75, 12.15, 3.4, F(4) + 0.7, 2.13, 'concreto', BE);
  for (let n = 2; n <= 3; n++)
    ventana('frente', 10.8, 12.1, F(n) + 0.7, F(n) + 2.15, 2.12, { vidrio: n === 2 ? 0xb4bbba : 0x4d5a62, marco: WH, nx: 2, ny: 1 });
  ventana('frente', 10.75, 13.2, F(4) + 0.75, F(4) + 2.2, 2.15, { vidrio: 0x8f9ca3, marco: WH, nx: 4, ny: 1 });

  // ---------- FRONT GROUND FLOOR ----------
  pano('frente', 2.3, 5.5, 0.1, 3.2, 0.48, 'liso', DK);
  aviso('frente', 2.4, 5.4, 2.45, 3.15, 0.45, 'TRUCCO PELUQUERIA', { fondo: 0x231d1b, tinta: 0xb98a55 });
  ventana('frente', 2.4, 4.3, 0.35, 2.4, 0.47, { vidrio: 0x39434a, marco: 0x3a3a3a, nx: 2, ny: 1 });
  ventana('frente', 4.4, 5.4, 0.1, 2.4, 0.47, { vidrio: 0x2f383e, marco: 0x3a3a3a });
  aviso('frente', 6.7, 10.2, 2.5, 3.2, 1.94, "D'Cristian's", { fondo: 0x1f2421, tinta: 0xf0f0ea });
  ventana('frente', 6.7, 8.9, 0.4, 2.45, 2.0, { vidrio: 0x7d8a90, marco: WH, nx: 3, ny: 2 });
  ventana('frente', 9.0, 10.2, 0.08, 2.45, 2.0, { vidrio: 0x56636b, marco: WH, nx: 2, ny: 1 });
  aviso('frente', 10.8, 13.7, 2.6, 3.2, 2.09, 'CERRAJERIA', { fondo: 0xd8d2c4, tinta: 0xa03028 });
  ventana('frente', 10.8, 12.2, 0.08, 2.5, 2.15, { vidrio: 0x5b666c, marco: WH, nx: 5, ny: 2 });
  ventana('frente', 12.35, 13.6, 0.4, 2.5, 2.15, { vidrio: 0x4a555b, marco: WH, nx: 2, ny: 1 });

  // ---------- LEFT FACADE (side street) ----------
  // projecting brick body, storeys 2-7
  B(0.1, 0.95, 3.4, F(8), 8.6, 16.25);
  soffit(0.1, 0.95, 8.6, 16.25, 3.39);
  caja(0.07, 0.95, F(8), F(8) + 0.12, 8.56, 16.27, 'concreto', BE);
  caja(0.07, 0.95, 3.3, 3.55, 8.56, 16.27, 'concreto', BE);
  for (let n = 2; n <= 7; n++) {
    const y = F(n);
    ventana('izq', 8.65, 11.3, y + 0.6, y + 2.2, 0.1, { vidrio: g(n), marco: WH, nx: 2, ny: n === 2 ? 5 : 1 });
    ventana('frente', 0.16, 0.9, y + 0.6, y + 2.2, 8.6, { vidrio: g(n + 2), marco: WH });
    caja(0.05, 0.95, y + 0.52, y + 0.6, 8.54, 11.4, 'concreto', BE);
  }
  for (let n = 8; n <= 11; n++) {
    const y = F(n);
    ventana('izq', 9.0, 11.9, y + 0.65, y + 2.2, 0.95, { vidrio: g(n + 1), marco: WH, nx: 2, ny: 1 });
    caja(0.88, 0.95, y + 0.57, y + 0.65, 8.9, 12.0, 'concreto', BE);
  }
  // second window column
  for (let n = 2; n <= 11; n++) {
    const y = F(n);
    ventana('izq', 17.6, 19.8, y + 0.75, y + 2.2, 0.95, { vidrio: g(n * 2 + 1), marco: WH, nx: n % 3 === 2 ? 2 : 1, ny: 1 });
    caja(0.88, 0.95, y + 0.67, y + 0.75, 17.5, 19.9, 'concreto', BE);
  }
  // concrete strip with vertical windows near the corner
  caja(1.58, 1.8, 0, F(11), 5.7, 7.6, 'concreto', BE);
  for (let n = 2; n <= 10; n++) {
    const y = F(n);
    ventana('izq', 5.76, 7.54, y + 0.4, y + 2.3, 1.58, { vidrio: g(n + 3), marco: WH, nx: 2, ny: n === 2 ? 5 : 1 });
  }
  ventana('izq', 5.76, 7.54, 0.3, 3.0, 1.58, { vidrio: 0xaab2b2, marco: WH, nx: 2, ny: 1 });
  // narrow strip with small windows
  pano('izq', 3.9, 4.65, 0, F(10), 1.78, 'concreto', BE);
  for (let n = 1; n <= 9; n++) {
    const y = n === 1 ? 0.5 : F(n);
    ventana('izq', 3.95, 4.6, y + 0.8, y + 2.15, 1.77, { vidrio: 0x5c6970, marco: 0xd0d0c8, grosor: 0.05 });
  }
  // rear strips
  pano('izq', 23.7, 25.0, 3.4, F(11), 1.63, 'concreto', BE);
  for (let n = 2; n <= 10; n++) {
    const y = F(n);
    ventana('izq', 23.75, 24.95, y + 0.5, y + 2.2, 1.62, { vidrio: g(n), marco: WH });
    if (n < 10) ventana('izq', 26.4, 27.3, y + 0.8, y + 2.1, 1.65, { vidrio: 0x64727b, marco: WH });
  }
  // rear part of the projecting line: recessed slot by the side wall
  pano('izq', 21.6, 22.3, 3.4, F(12), 0.93, 'concreto', BE);
  for (let n = 2; n <= 11; n++)
    ventana('izq', 21.64, 22.26, F(n) + 0.7, F(n) + 2.15, 0.92, { vidrio: 0x5c6970, marco: 0xd0d0c8, grosor: 0.05 });

  // left ground floor: lobby, door, shops and pillars
  caja(0.88, 0.95, 3.1, 3.4, 16.3, 23.2, 'concreto', BE);
  ventana('izq', 8.9, 11.4, 0.6, 2.9, 0.95, { vidrio: 0x47545c, marco: WH, nx: 2, ny: 2 });
  ventana('izq', 12.3, 14.0, 0.1, 2.8, 0.95, { vidrio: 0x8b979c, marco: WH, nx: 3, ny: 1 });
  B(0.2, 0.95, 0, 3.4, 11.6, 12.0);
  B(0.2, 0.95, 0, 3.4, 15.5, 16.2);
  pano('izq', 16.6, 22.8, 0.1, 3.0, 0.93, 'liso', DK);
  ventana('izq', 16.8, 19.2, 0.15, 2.4, 0.92, { vidrio: 0x3d464b, marco: 0x4a3a2c, nx: 3, ny: 1 });
  ventana('izq', 19.9, 22.6, 0.15, 2.4, 0.92, { vidrio: 0x343d42, marco: 0x3a3a3a, nx: 3, ny: 1 });
  B(0.88, 0.95, 0, 3.1, 19.35, 19.75);
  ventana('izq', 24.0, 25.0, 0.1, 2.5, 1.65, { vidrio: 0x4d5a62, marco: 0x55524c });

  // ---------- RIGHT SIDE (mostly blank party wall) ----------
  for (let n = 6; n <= 11; n++) {
    const y = F(n);
    ventana('der', 11.0, 12.2, y + 0.85, y + 2.1, 10.6, { vidrio: 0x5c6970, marco: WH });
    ventana('der', 18.5, 20.3, y + 0.8, y + 2.15, 10.6, { vidrio: g(n), marco: WH, nx: 2, ny: 1 });
  }

  // ---------- BACK ----------
  for (let n = 2; n <= 9; n++) {
    rejilla(2.2, 10.2, F(n) + 0.75, F(n) + 2.2, 4, 1, (a0, a1, y0, y1, i) => {
      ventana('fondo', a0 + 0.3, a1 - 0.3, y0, y1, 28.7, { vidrio: g(n + i), marco: WH, nx: 2, ny: 1 });
    });
  }
  for (let n = 2; n <= 4; n++)
    ventana('fondo', 11.3, 13.2, F(n) + 0.75, F(n) + 2.2, 28.7, { vidrio: g(n), marco: WH, nx: 2, ny: 1 });
  for (let i = 0; i < 3; i++) {
    ventana('fondo', 2.5 + i * 2.7, 4.3 + i * 2.7, F(10) + 0.75, F(10) + 2.2, 25.6, { vidrio: g(i), marco: WH, nx: 2, ny: 1 });
    ventana('fondo', 2.5 + i * 2.7, 4.3 + i * 2.7, F(11) + 0.75, F(11) + 2.2, 23.2, { vidrio: g(i + 2), marco: WH, nx: 2, ny: 1 });
  }
  ventana('fondo', 4.5, 5.5, 0.08, 2.4, 28.7, { vidrio: 0x4a555b, marco: 0x55524c });
}
