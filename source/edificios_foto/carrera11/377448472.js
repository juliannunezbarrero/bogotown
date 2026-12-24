export const medidas = { ancho: 8.0, fondo: 20.5, alto: 19.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x2b2f35, PIZARRA = 0x41464f, JUNTA = 0x23262b, MARCO = 0x24272b;
  const LADR = 0xb8a288, LADR2 = 0xa38d74, VID = 0x3a444b, VIDCLARO = 0x8d9ba3;
  const CONC = 0x9c978d;

  // ---------- Main volumes ----------
  caja(0, 8, 0, 3.15, 1.2, 20.4, 'concreto', 0x55565a);
  caja(0, 8, 3.15, 11.2, 0.5, 20.4, 'concreto', 0x77756f);
  cuad([0, 3.14, 0], [8, 3.14, 0], [8, 3.14, 1.2], [0, 3.14, 1.2], 'liso', 0x2a2c30);
  techo(0.05, 7.95, 0.5, 20.35, 11.22, 'concreto', 0x8a857c);

  // ---------- Dark portal frame, z 0 to 0.5 ----------
  caja(0, 1.0, 3.15, 9.6, 0, 0.5, 'metal', JUNTA);
  caja(7.0, 8, 3.15, 9.6, 0, 0.5, 'metal', JUNTA);
  caja(0, 8, 9.6, 11.2, 0, 0.5, 'metal', JUNTA);
  caja(1.0, 7.0, 3.15, 4.15, 0, 0.5, 'metal', NEGRO);

  // Horizontal convex cladding boards
  const tabla = (x0, x1, y0, h) => {
    const a = y0 + 0.02, b = y0 + h - 0.03, t = (b - a) / 3;
    inclinado(x0, x1, a, 0, a + t, -0.09, 'metal', 0x353a42);
    pano('frente', x0, x1, a + t, a + 2 * t, -0.09, 'metal', PIZARRA);
    inclinado(x0, x1, a + 2 * t, -0.09, b, 0, 'metal', 0x4c525c);
    caja(x0, x1, a + t * 0.6, a + 2.4 * t, -0.07, 0.02, 'metal', PIZARRA);
  };
  const hs = 5.45 / 14;
  for (let i = 0; i < 14; i++) {
    tabla(0, 1.0, 4.15 + i * hs, hs);
    tabla(7.0, 8, 4.15 + i * hs, hs);
  }
  for (let i = 0; i < 4; i++) tabla(0, 8, 9.6 + i * 0.4, 0.4);

  // Lower beam panels
  for (let i = 0; i < 6; i++) {
    const a = i * 8 / 6;
    caja(a + 0.015, a + 8 / 6 - 0.015, 3.2, 4.1, -0.05, 0.02, 'metal', 0x363a41);
  }
  caja(0, 8, 3.12, 3.2, -0.07, 0.1, 'metal', 0x1f2125);

  // ---------- Third storey: woven screen in the recess ----------
  pano('frente', 1.0, 7.0, 7.1, 9.6, 0.48, 'vidrio', 0x20262b);
  const nc = 24, nr = 7;
  rejilla(1.04, 6.96, 7.14, 9.56, nc, nr, (a0, a1, y0, y1, i, j) => {
    const fuera = (i + j) % 2 === 0;
    if (fuera) caja(a0 + 0.015, a1 - 0.015, y0 - 0.04 < 7.1 ? 7.1 : y0 - 0.04, y1 + 0.03, 0.2, 0.3, 'metal', 0x5d646d);
    else caja(a0 + 0.045, a1 - 0.045, y0 + 0.03, y1 - 0.03, 0.31, 0.38, 'metal', 0x3d434a);
  }, { margenX: 0, margenY: 0 });
  for (let j = 0; j <= nr; j++) {
    const y = 7.12 + j * 2.44 / nr;
    caja(1.0, 7.0, y - 0.015, y + 0.015, 0.29, 0.49, 'metal', JUNTA);
  }
  for (let i = 0; i <= 4; i++) {
    const x = 1.03 + i * 5.94 / 4;
    caja(x - 0.03, x + 0.03, 7.1, 9.6, 0.17, 0.49, 'metal', 0x24282d);
  }

  // Plain spandrel between both recessed storeys
  caja(1.0, 7.0, 6.65, 7.1, 0.12, 0.5, 'metal', 0x353940);
  // Small light fixture on the spandrel
  caja(3.2, 4.5, 6.9, 7.25, 0.02, 0.14, 'metal', 0x7d8388);

  // ---------- Second storey: large shop window ----------
  ventana('frente', 1.0, 7.0, 4.15, 6.65, 0.46, { vidrio: 0x30383c, marco: MARCO, grosor: 0.07, saliente: 0.06, nx: 4, ny: 1 });
  aviso('frente', 2.35, 6.15, 5.2, 6.12, 0.36, 'citizens', { fondo: 0x30383c, tinta: 0xffffff });
  caja(2.4, 6.1, 5.25, 6.07, 0.37, 0.46, 'liso', 0x30383c);
  aviso('frente', 4.5, 6.1, 4.86, 5.18, 0.36, 'Your Office', { fondo: 0x30383c, tinta: 0xf2f2f2 });
  caja(4.55, 6.05, 4.9, 5.15, 0.37, 0.46, 'liso', 0x30383c);

  // Neighbouring shop sign fixed on the beam
  caja(0.3, 3.7, 3.2, 4.2, -0.18, 0.02, 'metal', 0x4a90c4);
  aviso('frente', 0.3, 3.7, 3.62, 4.2, -0.2, 'PRINNTECH', { fondo: 0x62b4e4, tinta: 0xc23a78 });
  aviso('frente', 0.3, 3.7, 3.2, 3.62, -0.2, 'CENTRO DE SOLUCIONES GRAFICAS', { fondo: 0x3f8fca, tinta: 0xffffff });

  // ---------- Ground floor, recessed ----------
  caja(0, 0.3, 0, 3.15, 0.05, 1.2, 'liso', 0x34373c);
  caja(7.75, 8, 0, 3.15, 0.05, 1.2, 'liso', 0x34373c);
  // Left shop with dark glazing
  ventana('frente', 0.35, 2.1, 0.1, 3.0, 1.18, { vidrio: 0x2c3438, marco: MARCO, nx: 2, ny: 1 });
  // Main entrance
  ventana('frente', 2.15, 3.55, 0.03, 2.5, 1.18, { vidrio: 0x262c30, marco: MARCO, nx: 2, ny: 1 });
  aviso('frente', 2.2, 3.5, 2.6, 2.98, 1.13, 'citizens', { fondo: 0x1d1f22, tinta: 0xffffff });
  caja(2.2, 3.5, 2.6, 2.98, 1.14, 1.22, 'liso', 0x1d1f22);
  caja(2.8, 2.84, 0.85, 1.5, 1.07, 1.2, 'metal', 0xb8bcc0);
  // White vinyl-covered glazing
  ventana('frente', 3.6, 6.65, 0.1, 3.05, 1.0, { vidrio: 0xb9cbc7, marco: 0x777d80, grosor: 0.05, nx: 2, ny: 1 });
  caja(3.6, 6.65, 0, 3.12, 1.0, 1.21, 'liso', 0xcfd9d6);
  aviso('frente', 3.78, 4.98, 2.35, 2.72, 0.92, 'TU OFICINA', { fondo: 0xc8d5d1, tinta: 0x202326 });
  aviso('frente', 3.78, 4.98, 1.98, 2.35, 0.92, 'EN LA MESA', { fondo: 0xc8d5d1, tinta: 0x202326 });
  aviso('frente', 3.78, 4.98, 1.72, 1.94, 0.92, 'COMEDOR?', { fondo: 0x202326, tinta: 0xffffff });
  aviso('frente', 4.2, 6.1, 1.0, 1.42, 0.92, 'YA ABRIMOS', { fondo: 0xc8d5d1, tinta: 0x202326 });
  for (let j = 0; j < 5; j++)
    pano('frente', 5.3, 6.4, 1.68 + j * 0.24, 1.84 + j * 0.24, 0.93, 'liso', 0x4b5153);
  // Brick and timber-toned pier
  caja(6.7, 7.75, 0, 3.15, 0.7, 1.21, 'ladrillo', 0xa67a50);
  for (let j = 0; j < 10; j++)
    caja(6.72, 7.3, 0.12 + j * 0.3, 0.36 + j * 0.3, 0.66, 0.72, 'liso', 0x9a7148);
  // Folded security grille
  for (let i = 0; i < 9; i++) {
    const z = 0.02 + i * 0.085;
    caja(7.42, 7.45, 0.05, 3.1, z, z + 0.02, 'metal', 0x25282b);
  }
  for (let j = 0; j < 6; j++)
    caja(7.415, 7.455, 0.05 + j * 0.6, 0.09 + j * 0.6, 0.02, 0.72, 'metal', 0x25282b);
  caja(0, 8, 0, 0.04, 0.05, 1.25, 'concreto', 0x8f8c86);

  // ---------- Glazed terrace parapet ----------
  caja(0, 8, 11.2, 11.32, -0.08, 0.2, 'metal', 0x24272c);
  for (let i = 0; i < 8; i++)
    caja(0.04 + i * 0.99, 0.04 + (i + 1) * 0.99, 11.3, 12.12, 0.04, 0.07, 'vidrio', i % 3 === 1 ? 0xa4afb4 : VIDCLARO);
  for (let i = 0; i <= 8; i++) {
    const x = i * 0.99;
    caja(x, x + 0.07, 11.3, 12.15, 0, 0.1, 'metal', MARCO);
  }
  caja(0, 8, 12.12, 12.24, -0.05, 0.14, 'metal', 0x24272c);
  for (const x of [0.02, 7.94]) {
    caja(x, x + 0.04, 11.2, 12.12, 0.1, 2.5, 'vidrio', VIDCLARO);
    caja(x - 0.02, x + 0.06, 12.12, 12.22, 0.1, 2.5, 'metal', MARCO);
  }

  // ---------- Set-back upper brick volume ----------
  caja(2.5, 7.95, 11.2, 18.6, 2.5, 16.5, 'ladrillo', LADR);
  caja(2.44, 7.98, 18.6, 18.75, 2.42, 16.56, 'concreto', 0xa89a86);
  techo(2.6, 7.85, 2.6, 16.4, 18.77, 'concreto', CONC);
  // Fourth storey: tall glazing above the terrace; fifth: strip window
  ventana('frente', 3.35, 7.3, 11.4, 15.0, 2.5, { vidrio: 0x7e8d95, marco: 0x43474a, nx: 4, ny: 3 });
  ventana('frente', 3.35, 7.3, 16.15, 17.85, 2.5, { vidrio: 0x7e8d95, marco: 0x43474a, nx: 4, ny: 2 });
  caja(3.25, 7.4, 16.02, 16.12, 2.42, 2.52, 'concreto', LADR2);
  caja(2.5, 7.95, 15.45, 15.55, 2.46, 2.52, 'concreto', LADR2);

  // ---------- Metal and glass enclosure, upper left ----------
  caja(0.1, 2.5, 11.2, 13.7, 2.5, 7.0, 'vidrio', 0x76868d);
  inclinado(0.1, 2.5, 13.7, 2.5, 14.7, 4.6, 'vidrio', 0x92a1a7);
  inclinado(0.1, 2.5, 14.7, 4.6, 13.7, 7.0, 'metal', 0x73787b);
  cuad([0.1, 13.7, 2.5], [0.1, 14.7, 4.6], [0.1, 13.7, 7.0], [0.1, 13.7, 4.6], 'liso', 0x6c7274);
  for (let i = 0; i < 5; i++) {
    const x = 0.1 + i * 0.585;
    caja(x, x + 0.05, 11.2, 14.0, 2.4, 2.52, 'metal', 0x303438);
  }
  for (let j = 0; j < 9; j++)
    caja(0.1, 2.5, 12.3 + j * 0.2, 12.33 + j * 0.2, 2.42, 2.51, 'metal', 0x3a3f43);
  caja(0.1, 2.5, 13.95, 14.05, 2.38, 2.52, 'metal', 0x303438);

  // ---------- Upper sides and back ----------
  for (const z of [8.2, 11.0, 13.8]) {
    ventana('izq', z, z + 1.4, 12.4, 14.0, 2.5, { vidrio: 0x6c7b83, marco: 0x43474a, nx: 2 });
    ventana('izq', z, z + 1.4, 16.2, 17.7, 2.5, { vidrio: 0x6c7b83, marco: 0x43474a, nx: 2 });
  }
  for (const y of [12.3, 16.1])
    rejilla(3.1, 7.4, y, y + 1.6, 2, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 16.5, { vidrio: 0x6c7b83, marco: 0x43474a, nx: 2 });
    }, { margenX: 0.2, margenY: 0 });

  // Rear of the lower body
  for (const y of [4.5, 8.0])
    rejilla(0.6, 7.4, y, y + 1.7, 3, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 20.4, { vidrio: VID, marco: MARCO, nx: 2 });
    }, { margenX: 0.2, margenY: 0 });
  pano('fondo', 3.4, 4.5, 0, 2.3, 20.43, 'metal', 0x4a4e52);
  ventana('fondo', 5.1, 7.2, 1.0, 2.5, 20.4, { vidrio: VID, marco: MARCO, nx: 2 });
  baranda('fondo', 0.1, 7.9, 11.2, 20.3, { alto: 1.0, color: 0x3a3e42, cada: 0.25 });
  // Party-wall parapets
  caja(0, 0.15, 11.2, 11.7, 7.0, 20.4, 'concreto', 0x77756f);
  caja(7.85, 8, 11.2, 11.7, 16.5, 20.4, 'concreto', 0x77756f);

  // ---------- Rooftop ----------
  caja(5.4, 7.6, 18.7, 19.45, 4.0, 6.6, 'metal', 0x60676b);
  ventana('frente', 5.5, 7.5, 18.82, 19.4, 4.0, { vidrio: 0x87969d, marco: 0x43474a, nx: 4 });
  caja(3.2, 5.6, 18.7, 19.4, 11.0, 14.0, 'concreto', 0x8d877d);
}
