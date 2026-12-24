export const medidas = { ancho: 23.9, fondo: 9.2, alto: 7.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const blanco = 0xe9e8e3, sombra = 0xd2d0c9, teja = 0xa9694c, tejaOsc = 0x8a5039;
  const ladr = 0x9c5f48, madera = 0x4a382d, vid = 0x39444a, zoc = 0x8d8880;

  // ---- main volumes ----
  caja(0.3, 23.6, 0, 5.2, 0, 8.9, 'liso', blanco);
  // upper floor projecting over the ground floor (right part)
  caja(10.2, 23.6, 2.65, 5.2, -0.6, 0, 'liso', blanco);
  caja(10.2, 23.6, 2.55, 2.72, -0.66, 0, 'liso', sombra);
  // projecting white gabled bay
  caja(6.2, 10.2, 0, 5.2, -1.0, 0, 'liso', blanco);
  // brick section at the left end
  caja(0.3, 6.2, 0, 5.18, -0.15, 0, 'ladrillo', ladr);
  pano('izq', 0, 8.9, 0, 5.15, 0.28, 'ladrillo', ladr);
  // plinths
  caja(0.3, 6.2, 0, 0.35, -0.2, -0.15, 'concreto', zoc);
  caja(6.2, 10.2, 0, 0.35, -1.05, -1.0, 'concreto', zoc);
  caja(12.7, 16.7, 0, 0.35, -0.05, 0, 'concreto', zoc);

  // ---- main tiled roof, ridge parallel to the street ----
  const yE = 5.3, yR = 7.2, zF = -0.9, zR = 4.3, zB = 9.2;
  caja(0, 23.9, 5.12, yE, zF, zB, 'liso', 0xd8d4ca);
  inclinado(0, 23.9, yE, zF, yR, zR, 'liso', teja);
  cuad([0, yE, zB], [23.9, yE, zB], [23.9, yR, zR], [0, yR, zR], 'liso', teja);
  // gable ends
  for (const x of [0.3, 23.6]) {
    cuad([x, yE, zF + 0.05], [x, yE, zB - 0.05], [x, yR - 0.05, zR + 0.1], [x, yR - 0.05, zR - 0.1],
      x < 1 ? 'ladrillo' : 'liso', x < 1 ? ladr : blanco);
  }
  // tile courses
  for (let i = 0; i < 48; i++) {
    const x = 0.1 + i * 0.5;
    const b = Math.min(x + 0.16, 23.9);
    if (x < 5.9 || x > 10.4) {
      cuad([x, yE + 0.03, zF], [b, yE + 0.03, zF], [b, yR + 0.03, zR], [x, yR + 0.03, zR], 'liso', tejaOsc);
    }
    cuad([x, yE + 0.03, zB], [b, yE + 0.03, zB], [b, yR + 0.03, zR], [x, yR + 0.03, zR], 'liso', tejaOsc);
  }
  caja(0, 23.9, yR - 0.08, yR + 0.09, zR - 0.13, zR + 0.13, 'liso', tejaOsc);
  // gutter
  caja(10.4, 23.9, 5.16, 5.32, zF - 0.1, zF, 'metal', 0x6b5145);
  caja(0, 6.0, 5.16, 5.32, zF - 0.1, zF, 'metal', 0x6b5145);

  // ---- cross gable over the projecting bay ----
  const gy = 6.7, gz = 2.93, gf = -1.35;
  caja(6.0, 10.4, 5.12, yE, gf, -0.85, 'liso', 0xd8d4ca);
  cuad([6.0, yE, gf], [8.2, gy, gf], [8.2, gy, gz], [6.0, yE, zF], 'liso', teja);
  cuad([10.4, yE, gf], [8.2, gy, gf], [8.2, gy, gz], [10.4, yE, zF], 'liso', teja);
  cuad([6.1, yE, -1.0], [10.3, yE, -1.0], [8.25, gy - 0.04, -1.0], [8.15, gy - 0.04, -1.0], 'liso', blanco);
  // white verge boards
  cuad([6.0, yE - 0.12, gf], [6.0, yE + 0.04, gf], [8.2, gy + 0.04, gf], [8.2, gy - 0.14, gf], 'liso', 0xf0eee8);
  cuad([10.4, yE - 0.12, gf], [10.4, yE + 0.04, gf], [8.2, gy + 0.04, gf], [8.2, gy - 0.14, gf], 'liso', 0xf0eee8);
  caja(8.1, 8.3, gy - 0.06, gy + 0.08, gf, gz, 'liso', tejaOsc);

  // ---- chimney ----
  caja(3.6, 4.6, 5.8, 7.7, 4.9, 5.7, 'ladrillo', ladr);
  caja(3.5, 4.7, 7.7, 7.9, 4.8, 5.8, 'concreto', zoc);

  // ---- front windows ----
  const op = { vidrio: vid, marco: madera, grosor: 0.09, nx: 2 };
  const win = (a, b, c, d, p, o) => {
    ventana('frente', a, b, c, d, p, o);
    caja(a - 0.1, b + 0.1, c - 0.12, c, p - 0.12, p, 'liso', sombra);
  };
  // upper row, right part
  rejilla(10.5, 23.3, 3.45, 4.8, 5, 1, (a0, a1, y0, y1) => {
    win(a0, a1, y0, y1, -0.6, op);
  }, { margenX: 0.4, margenY: 0 });
  // gabled bay
  win(7.1, 9.3, 3.35, 4.75, -1.0, { vidrio: vid, marco: madera, grosor: 0.09, nx: 3 });
  win(7.1, 9.3, 0.95, 2.25, -1.0, { vidrio: vid, marco: madera, grosor: 0.09, nx: 3 });
  // brick section
  for (const x of [1.1, 3.8]) {
    win(x, x + 1.6, 3.4, 4.75, -0.15, op);
    win(x, x + 1.6, 0.95, 2.25, -0.15, op);
  }

  // ---- recessed ground floor, right part ----
  caja(10.9, 12.0, 0, 2.2, -0.07, 0, 'liso', madera);
  ventana('frente', 12.05, 12.45, 0.1, 2.2, 0, { vidrio: vid, marco: madera, ny: 3 });
  caja(11.75, 11.85, 0.95, 1.15, -0.13, -0.07, 'metal', 0xb0a890);
  caja(10.7, 12.6, 0, 0.12, -0.6, 0, 'concreto', zoc);
  win(13.2, 16.2, 0.95, 2.2, 0, { vidrio: vid, marco: madera, grosor: 0.09, nx: 4 });
  // dark slatted garage gate
  pano('frente', 17.2, 23.0, 0, 2.4, -0.03, 'liso', 0x2f2723);
  for (let i = 0; i <= 29; i++) {
    const x = 17.2 + i * 0.196;
    caja(x, x + 0.09, 0, 2.4, -0.09, 0, 'liso', 0x57463b);
  }
  for (const y of [0.05, 1.2, 2.32]) caja(17.2, 23.0, y, y + 0.1, -0.12, 0, 'metal', 0x41342c);
  caja(16.8, 17.15, 0, 2.6, -0.55, 0, 'liso', blanco);
  caja(23.2, 23.6, 0, 2.6, -0.55, 0, 'liso', blanco);

  // ---- right side ----
  for (const z of [1.3, 5.5]) {
    ventana('der', z, z + 1.7, 3.45, 4.8, 23.6, op);
    ventana('der', z, z + 1.7, 1.0, 2.2, 23.6, op);
  }
  // ---- left side ----
  ventana('izq', 3.6, 5.0, 3.5, 4.7, 0.28, op);

  // ---- back ----
  rejilla(0.9, 23.0, 3.45, 4.75, 7, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 8.9, op);
  }, { margenX: 0.7, margenY: 0 });
  rejilla(0.9, 23.0, 0.95, 2.25, 7, 1, (a0, a1, y0, y1, i) => {
    if (i === 3) caja(a0 + 0.3, a0 + 1.3, 0, 2.2, 8.9, 8.97, 'liso', madera);
    else ventana('fondo', a0, a1, y0, y1, 8.9, op);
  }, { margenX: 0.7, margenY: 0 });
}
