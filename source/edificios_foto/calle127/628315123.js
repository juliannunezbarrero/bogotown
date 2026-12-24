export const medidas = { ancho: 17.9, fondo: 37.3, alto: 21 }; // metres
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BANDA = 0x51473f, BANDA2 = 0x453c35, JUNTA = 0x2b2521, NUCLEO = 0x3a332d;
  const MARCO = 0x2c2621, BEIGE = 0xa3917d, OSCURO = 0x2b3238, AZUL = 0x35506e;
  const BRONCE = 0x49351f, VBRONCE = 0x3a2c1e, ORO = 0xd0aa55, LABIO = 0x8a6f60;
  const CREMA = 0xd9d1bf, ROJO = 0xc8202f, LADR = 0x9c6a55, GRIS = 0x8d8a84;

  // ---------- plinth and steps ----------
  caja(0.05, 17.3, 0, 0.75, 0.85, 26.1, 'ladrillo', LADR);
  caja(6.1, 17.3, 0, 0.75, 26.1, 29.7, 'ladrillo', LADR);
  caja(1, 17.3, 0, 0.75, 0.1, 0.85, 'ladrillo', LADR);
  for (let i = 0; i < 4; i++) {
    const h = 0.6 - i * 0.15, z1 = 0.1 - i * 0.36;
    caja(1, 17.3, 0, h, z1 - 0.36, z1, 'ladrillo', i % 2 ? 0x935f4b : 0xa5735e);
  }
  caja(17.3, 17.6, 0, 0.5, 0.5, 29.7, 'ladrillo', 0xa5735e);
  caja(17.6, 17.9, 0, 0.25, 0.5, 29.7, 'ladrillo', 0x935f4b);

  // ---------- podium: ground floor and second floor ----------
  caja(0, 17, 0, 6.9, 0.95, 26.1, 'liso', NUCLEO);
  caja(6.1, 17, 0, 6.9, 26.1, 29.7, 'liso', NUCLEO);
  caja(0, 3.65, 6.9, 8.1, 0.95, 26.1, 'liso', BANDA);
  caja(0.4, 3.8, 0, 8.1, 26.1, 33.9, 'concreto', GRIS);
  caja(0.5, 16.3, 0, 8.1, 33.9, 37.1, 'concreto', GRIS);
  caja(17.2, 17.5, 0, 6.9, 29.7, 33.8, 'liso', BANDA2);
  // party wall on the left
  pano('izq', 0.95, 26.1, 0, 8.1, -0.0, 'concreto', 0x77706a);
  techo(0, 3.6, 0.95, 26.1, 8.12, 'concreto', 0x8b8780);
  techo(0.4, 3.8, 26.1, 33.9, 8.12, 'concreto', 0x8b8780);
  techo(0.5, 16.3, 33.9, 37.1, 8.12, 'concreto', 0x8b8780);
  caja(0, 3.6, 8.1, 8.2, 0.93, 1.15, 'metal', JUNTA);

  // glossy bronze sign band wrapping the corner
  caja(0, 17.08, 3.5, 5.45, 0.87, 0.97, 'liso', BRONCE);
  caja(16.98, 17.08, 3.5, 5.45, 0.97, 29.7, 'liso', BRONCE);
  for (const y of [3.5, 4.1, 5.05, 5.42]) {
    caja(0, 17.1, y, y + 0.04, 0.84, 0.9, 'metal', 0x2a1e12);
    caja(17.06, 17.12, y, y + 0.04, 0.86, 29.7, 'metal', 0x2a1e12);
  }

  // second-floor continuous glass, recessed below the overhang
  rejilla(0.1, 16.95, 5.5, 6.78, 11, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 0.95, { vidrio: 0x26292b, marco: MARCO, grosor: 0.05 });
  });
  rejilla(1.0, 29.6, 5.5, 6.78, 19, 1, (a0, a1, y0, y1, i) => {
    ventana('der', a0, a1, y0, y1, 17, { vidrio: i % 5 === 3 ? 0x5b6468 : 0x26292b, marco: MARCO, grosor: 0.05 });
  });
  // panels above the glass on the left, uncovered part
  pano('frente', 0, 3.6, 6.85, 8.1, 0.93, 'liso', BANDA);
  caja(0, 3.6, 7.45, 7.49, 0.89, 0.96, 'metal', JUNTA);

  // ---------- ground floor, main facade ----------
  caja(0.05, 0.4, 0.75, 3.5, 0.8, 0.97, 'liso', 0xc9c4ba);
  rejilla(0.5, 5.3, 0.8, 3.0, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 0.95, { vidrio: VBRONCE, marco: MARCO, grosor: 0.06 });
  });
  for (let k = 0; k < 4; k++)
    caja(0.5, 5.3, 3.02 + k * 0.12, 3.1 + k * 0.12, 0.88, 0.96, 'metal', 0x4b3727);
  rejilla(5.45, 11.35, 0.8, 2.95, 4, 1, (a0, a1, y0, y1, i) => {
    ventana('frente', a0, a1, y0, y1, 0.95, { vidrio: i === 2 ? 0x15120f : 0x33291f, marco: MARCO, grosor: 0.06, nx: i === 2 ? 2 : 1 });
  });
  rejilla(11.5, 16.7, 0.8, 2.95, 4, 1, (a0, a1, y0, y1, i) => {
    ventana('frente', a0, a1, y0, y1, 0.95, { vidrio: i === 1 ? 0x17130f : VBRONCE, marco: MARCO, grosor: 0.06 });
  });
  caja(11.32, 11.52, 0.75, 3.5, 0.82, 0.97, 'liso', 0xb9b2a6);
  // corner post
  caja(16.72, 17.06, 0.75, 3.5, 0.89, 1.2, 'liso', BRONCE);

  // shop signs
  caja(5.4, 11.3, 2.98, 3.5, 0.76, 0.96, 'liso', 0xdedbd4);
  aviso('frente', 5.45, 11.25, 3.0, 3.48, 0.74, 'Laboratorio de Investigación Hormonal', { fondo: 0xe8e6e0, tinta: 0x2a2a2a });
  caja(11.55, 17.2, 2.95, 3.55, 0.72, 0.96, 'liso', ROJO);
  aviso('frente', 12.4, 16.4, 2.98, 3.52, 0.7, 'envia', { fondo: ROJO, tinta: 0xffffff });
  caja(17.0, 17.2, 2.95, 3.55, 0.96, 8.2, 'liso', ROJO);
  aviso('der', 2, 7, 2.98, 3.52, 17.22, 'envia', { fondo: ROJO, tinta: 0xffffff });

  // gold lettering
  aviso('frente', 3.7, 13.6, 4.2, 5.0, 0.83, 'LA CAROLINA CENTRO MEDICO', { fondo: BRONCE, tinta: ORO });
  aviso('frente', 12.4, 16.2, 3.62, 4.02, 0.83, 'CIRUGIA AMBULATORIA', { fondo: BRONCE, tinta: ORO });
  aviso('der', 7.2, 16.8, 4.2, 5.0, 17.12, 'LA CAROLINA CENTRO MEDICO', { fondo: BRONCE, tinta: ORO });
  // round gold logo
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6, b = (i + 1) * Math.PI / 6, zc = 6.3, yc = 4.6;
    const q = (t, r) => [17.12, yc + Math.sin(t) * r, zc + Math.cos(t) * r];
    cuad(q(a, 0.3), q(b, 0.3), q(b, 0.4), q(a, 0.4), 'liso', ORO);
  }
  cuad([17.12, 4.38, 6.2], [17.12, 4.6, 6.42], [17.12, 4.84, 6.36], [17.12, 4.6, 6.18], 'liso', ORO);

  // ---------- ground floor, side street ----------
  rejilla(1.25, 29.5, 0.8, 2.92, 11, 1, (a0, a1, y0, y1, i) => {
    const puerta = i === 6;
    ventana('der', a0 + 0.1, a1 - 0.1, y0, y1, 17, { vidrio: puerta ? 0x14171a : (i % 3 === 1 ? 0x4a371f : VBRONCE), marco: MARCO, grosor: 0.06, nx: 2 });
    caja(16.98, 17.1, 0.75, 3.5, a1 - 0.1, a1 + 0.08, 'liso', BRONCE);
  });
  caja(16.98, 17.06, 2.94, 3.5, 8.2, 29.6, 'liso', 0x3a2a19);
  caja(17.0, 17.4, 2.95, 3.45, 16.8, 19, 'liso', 0x1d4fa0);
  aviso('der', 16.85, 18.95, 2.98, 3.42, 17.42, 'CENTRO MEDICO', { fondo: 0x1d4fa0, tinta: 0xffffff });

  // ---------- upper volume: three cantilevered storeys ----------
  const Y0 = 6.8, YT = 16.6;
  caja(3.7, 17.5, Y0, 16.4, 0.32, 26.05, 'liso', NUCLEO);
  caja(6.2, 17.5, Y0, 16.4, 26.05, 29.6, 'liso', NUCLEO);
  caja(17.25, 17.5, Y0, 16.4, 29.6, 33.75, 'liso', NUCLEO);
  const filas = [[8.4, 9.7], [11.25, 12.55], [14.1, 15.4]];
  const bandas = [[Y0, 8.4], [9.7, 11.25], [12.55, 14.1], [15.4, YT]];
  const anillo = (y0, y1, e, col, mat) => {
    caja(3.6 - e, 17.6 + e, y0, y1, 0.2 - e, 26.1, mat, col);
    caja(6.1, 17.6 + e, y0, y1, 26.1, 29.7, mat, col);
    caja(17.2, 17.6 + e, y0, y1, 29.7, 33.8, mat, col);
  };
  bandas.forEach((b, k) => {
    anillo(b[0], b[1], 0, k % 2 ? BANDA2 : BANDA, 'liso');
    const ym = k === 3 ? 15.95 : (b[0] + b[1]) / 2 + 0.1;
    // horizontal seam ribs
    for (const y of [ym, b[1] - 0.05]) {
      caja(3.57, 17.63, y, y + 0.05, 0.16, 0.22, 'metal', JUNTA);
      caja(17.58, 17.64, y, y + 0.05, 0.2, 33.8, 'metal', JUNTA);
      caja(3.56, 3.62, y, y + 0.05, 0.2, 26.1, 'metal', JUNTA);
    }
    // vertical panel joints
    for (let i = 1; i < 10; i++) {
      const x = 3.6 + i * 1.4;
      pano('frente', x - 0.015, x + 0.015, b[0], b[1], 0.185, 'liso', JUNTA);
    }
    for (let i = 1; i < 22; i++) {
      const z = 0.2 + i * 33.6 / 22;
      pano('der', z - 0.015, z + 0.015, b[0], b[1], 17.615, 'liso', JUNTA);
    }
  });
  // paler lip around the soffit
  caja(3.56, 17.66, Y0 - 0.02, Y0 + 0.14, 0.14, 0.24, 'liso', LABIO);
  caja(17.56, 17.66, Y0 - 0.02, Y0 + 0.14, 0.24, 33.8, 'liso', LABIO);

  // windows: 0 = blinds drawn (beige), 1 = dark glass
  const patF = ['1101100000', '0100110000', '0010010000'];
  const patD = ['0010110010110101001011', '0011101001100101101001', '0001001011010010110101'];
  filas.forEach((f, j) => {
    rejilla(3.72, 17.48, f[0], f[1], 10, 1, (a0, a1, y0, y1, i) => {
      ventana('frente', a0, a1, y0, y1, 0.32, { vidrio: patF[j][i] === '1' ? OSCURO : BEIGE, marco: MARCO, grosor: 0.05, saliente: 0.05 });
    });
    rejilla(0.34, 33.7, f[0], f[1], 22, 1, (a0, a1, y0, y1, i) => {
      ventana('der', a0, a1, y0, y1, 17.5, { vidrio: patD[j][i] === '1' ? OSCURO : BEIGE, marco: MARCO, grosor: 0.05, saliente: 0.05 });
    });
    rejilla(0.4, 26, f[0], f[1], 15, 1, (a0, a1, y0, y1) => {
      ventana('izq', a0, a1, y0, y1, 3.7, { vidrio: AZUL, marco: MARCO, grosor: 0.05, saliente: 0.05 });
    });
    rejilla(6.4, 17.1, f[0], f[1], 6, 1, (a0, a1, y0, y1, i) => {
      ventana('fondo', a0, a1, y0, y1, 29.6, { vidrio: i % 3 === 1 ? BEIGE : OSCURO, marco: MARCO, grosor: 0.05, saliente: 0.05 });
    });
  });

  // open casements
  const abD = [[3, 7, 12, 16], [2, 6, 11, 18], [4, 9, 14, 19]];
  const abF = [[3], [1, 5], [2]];
  filas.forEach((f, j) => {
    for (const i of abD[j]) {
      const z = 0.34 + i * 33.36 / 22;
      cuad([17.5, f[0] + 0.06, z], [17.87, f[0] + 0.06, z + 0.4], [17.87, f[1] - 0.06, z + 0.4], [17.5, f[1] - 0.06, z], 'vidrio', 0x6f7f88);
    }
    for (const i of abF[j]) {
      const x = 3.72 + i * 1.376;
      cuad([x, f[0] + 0.06, 0.32], [x + 0.4, f[0] + 0.06, -0.1], [x + 0.4, f[1] - 0.06, -0.1], [x, f[1] - 0.06, 0.32], 'vidrio', 0x6f7f88);
    }
  });

  // slim full-height rails on the long side
  for (const z of [4.78, 10.89, 16.99, 23.1, 29.21])
    caja(17.48, 17.68, Y0, YT, z - 0.04, z + 0.04, 'metal', 0x3a3430);

  // ---------- low rear wing ----------
  for (const y of [1.2, 4.9]) {
    rejilla(1.2, 15.6, y, y + 1.6, 6, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 37.1, { vidrio: OSCURO, marco: MARCO, nx: 2 });
    }, { margenX: 0.3 });
  }

  // ---------- roof ----------
  techo(3.6, 17.6, 0.2, 26.1, 16.62, 'concreto', 0x8f8b84);
  techo(6.1, 17.6, 26.1, 29.7, 16.62, 'concreto', 0x8f8b84);
  // metal coping
  caja(3.58, 17.63, 16.6, 16.72, 0.17, 0.4, 'metal', JUNTA);
  caja(17.4, 17.63, 16.6, 16.72, 0.4, 33.8, 'metal', JUNTA);
  caja(3.58, 3.8, 16.6, 16.72, 0.4, 26.1, 'metal', JUNTA);
  // set-back cream rooftop storey
  caja(5.4, 15.4, 16.6, 17.55, 2.4, 19, 'liso', CREMA);
  caja(5.25, 15.55, 17.55, 17.67, 2.25, 19.15, 'concreto', 0xbdb6a7);
  for (let i = 0; i < 8; i++)
    caja(15.38, 15.5, 16.6, 17.55, 3.2 + i * 2.1, 3.35 + i * 2.1, 'liso', 0xb9b09d);
  // blue canopy at the front left
  caja(4.1, 5.4, 16.6, 17.2, 2.6, 5, 'liso', 0x24519a);
  inclinado(4.1, 5.4, 17.2, 2.6, 17.5, 5, 'liso', 0x2a5cad);
  // machine room
  caja(10.5, 15.8, 16.6, 18.4, 19.4, 23.6, 'liso', 0xe2ded3);
  caja(10.4, 15.9, 18.4, 18.5, 19.3, 23.7, 'concreto', 0xb5b0a5);
  ventana('der', 20.6, 22.2, 17.2, 18, 15.8, { vidrio: OSCURO, marco: MARCO });
  caja(12.4, 13.8, 18.5, 19.3, 20.8, 22.2, 'liso', 0x2f3336);
  // glazed volume at the far end
  caja(8, 17.35, 16.6, 17.9, 25, 29.5, 'liso', BANDA2);
  rejilla(25.1, 29.4, 16.8, 17.8, 4, 1, (a0, a1, y0, y1) => {
    ventana('der', a0, a1, y0, y1, 17.35, { vidrio: 0x66757d, marco: MARCO, grosor: 0.05 });
  });
  // mobile-phone antennas
  for (const [x, z, h] of [[10.8, 19.7, 20.6], [12.4, 19.7, 21], [14, 19.7, 20.7], [15.5, 19.7, 21], [15.5, 21.5, 20.5], [15.5, 23.3, 20.9], [11, 23.3, 20.6]]) {
    caja(x - 0.04, x + 0.04, 18.45, h, z - 0.04, z + 0.04, 'metal', 0xb8bcbe);
    caja(x - 0.12, x + 0.12, h - 1.5, h - 0.2, z - 0.13, z - 0.03, 'liso', 0xdfe1e0);
  }
  caja(10.8, 15.5, 19.3, 19.36, 19.67, 19.73, 'metal', 0xb8bcbe);
  caja(15.47, 15.53, 19.3, 19.36, 19.7, 23.3, 'metal', 0xb8bcbe);
}
