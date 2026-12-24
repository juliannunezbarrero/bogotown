export const medidas = { ancho: 9.0, fondo: 22.8, alto: 6.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe9e8e6, MARCO = 0xf1f0ec, GRIS = 0x99958c, GRISOSC = 0x77746d;
  const VID = 0x8f8c7c, PIEDRA = 0xb9ac93, OSCURO = 0x26282b;
  const W = 9.0, R = 0.9;      // width, ground floor recess
  const H1 = 2.55, H2 = 5.45;  // underside of upper floor, top of wall
  const ZB = 17.0;             // back of the main volume

  // ---------- volumes ----------
  caja(0, W, 0, H1, R, ZB, 'liso', BLANCO);
  caja(0, W, H1, H2, 0, ZB, 'liso', BLANCO);
  cuad([0, H1, 0], [W, H1, 0], [W, H1, R], [0, H1, R], 'liso', 0xd9d7d2);
  // rear wing, one storey
  caja(0.1, 3.98, 0, 2.8, ZB, 22.72, 'liso', 0xdedcd6);
  caja(0.1, 3.98, 2.8, 2.98, ZB, 22.78, 'concreto', GRIS);

  // ---------- roof ----------
  caja(0, W, H2, 5.72, -0.32, ZB, 'concreto', GRIS);
  cuad([0, H2, -0.32], [W, H2, -0.32], [W, H2, 0], [0, H2, 0], 'concreto', GRISOSC);
  caja(0, W, 5.72, 5.79, -0.37, -0.15, 'concreto', GRISOSC);
  techo(0.15, W - 0.15, -0.1, ZB - 0.15, 5.735, 'concreto', 0x85817a);
  caja(0, 0.15, 5.72, 5.82, -0.15, ZB, 'concreto', GRISOSC);
  caja(W - 0.15, W, 5.72, 5.82, -0.15, ZB, 'concreto', GRISOSC);
  caja(0, W, 5.72, 5.82, ZB - 0.15, ZB, 'concreto', GRISOSC);

  // black water tank
  const tx = 3.9, tz = 3.2, n = 12;
  const anillo = (r0, y0, r1, y1, c) => {
    for (let i = 0; i < n; i++) {
      const a = i / n * Math.PI * 2, b = (i + 1) / n * Math.PI * 2;
      cuad([tx + r0 * Math.cos(a), y0, tz + r0 * Math.sin(a)],
           [tx + r0 * Math.cos(b), y0, tz + r0 * Math.sin(b)],
           [tx + r1 * Math.cos(b), y1, tz + r1 * Math.sin(b)],
           [tx + r1 * Math.cos(a), y1, tz + r1 * Math.sin(a)], 'liso', c);
    }
  };
  anillo(0.5, 5.72, 0.6, 6.5, 0x25272a);
  anillo(0.66, 6.5, 0.66, 6.6, 0x1b1d20);
  anillo(0.6, 6.5, 0.66, 6.5, 0x1b1d20);
  anillo(0.66, 6.6, 0.12, 6.74, 0x2d3033);

  // ---------- four-light windows: split narrow / wide / wide / split narrow ----------
  const ventanal = (a, b, y0, y1, p) => {
    const w = b - a;
    const x = [a, a + w * 0.21, a + w * 0.5, a + w * 0.79, b];
    const yt = y0 + (y1 - y0) * 0.62;
    const o = { vidrio: VID, marco: MARCO, grosor: 0.05, saliente: 0.06 };
    for (let i = 0; i < 4; i++) {
      if (i === 0 || i === 3) {
        ventana('frente', x[i], x[i + 1], y0, yt, p, o);
        ventana('frente', x[i], x[i + 1], yt, y1, p, o);
      } else {
        ventana('frente', x[i], x[i + 1], y0, y1, p, o);
      }
    }
    caja(a - 0.08, b + 0.08, y0 - 0.08, y0, p - 0.12, p, 'liso', MARCO);
  };
  ventanal(0.32, 3.82, 3.65, 5.18, 0);
  ventanal(4.88, 8.38, 3.65, 5.18, 0);

  // for-sale sign in the left window
  aviso('frente', 2.1, 3.04, 4.3, 4.62, -0.08, 'SE VENDE', { fondo: 0xf4f2ee, tinta: 0xd0251f });
  aviso('frente', 2.1, 3.04, 4.08, 4.3, -0.08, '312 521 0946', { fondo: 0xf4f2ee, tinta: 0x1c1c1c });

  // wall fixture and electric box
  caja(4.68, 4.86, 3.2, 3.45, -0.12, 0, 'metal', 0xb9b8b3);
  caja(8.58, 8.8, 3.0, 3.25, -0.13, 0, 'metal', 0x6d6f70);
  caja(8.67, 8.7, 3.25, H2, -0.03, 0, 'liso', 0x55565a);

  // ---------- ground floor ----------
  // porch in red tile and planter kerb
  caja(0, 4.5, 0, 0.12, 0, R, 'liso', 0x9c5145);
  caja(4.5, W, 0, 0.3, 0.05, 0.17, 'concreto', 0xa8a399);
  caja(4.5, W, 0, 0.2, 0.17, R, 'liso', 0x5c6b3c);

  // garage door: white with dark vertical slits
  caja(0.2, 3.02, 0.12, 2.45, R - 0.06, R, 'liso', 0xeeedea);
  for (let i = 0; i < 11; i++) {
    const x = 0.32 + i * 0.242;
    pano('frente', x, x + 0.125, 0.68, 2.36, R - 0.07, 'vidrio', OSCURO);
  }
  pano('frente', 1.6, 1.62, 0.12, 2.45, R - 0.075, 'liso', 0x8c8c8a);
  // entrance door
  caja(3.06, 4.14, 0.12, 2.45, R - 0.08, R, 'liso', 0xf0efec);
  for (let i = 1; i < 7; i++) {
    const x = 3.06 + i * 0.154;
    pano('frente', x, x + 0.015, 0.2, 2.38, R - 0.088, 'liso', 0xbcbbb8);
  }
  caja(3.14, 3.19, 1.0, 1.35, R - 0.14, R - 0.08, 'metal', 0x3a3a3a);
  pano('frente', 3.44, 3.74, 1.98, 2.08, R - 0.093, 'liso', 0x33342f);

  // stone cladding around the living-room window
  const zp = R - 0.05;
  caja(4.2, 4.88, 0, H1, zp, R, 'concreto', PIEDRA);
  caja(8.3, W, 0, H1, zp, R, 'concreto', PIEDRA);
  caja(4.88, 8.3, 0, 0.75, zp, R, 'concreto', PIEDRA);
  const tonos = [0xc8bca3, 0xa89a80, 0xbfb196, 0x9f927b, 0xd0c5ae];
  const piedras = (a, b, y0, y1, nx, ny, s) => {
    rejilla(a, b, y0, y1, nx, ny, (u0, u1, v0, v1, i, j) => {
      const k = (i * 3 + j * 7 + s) % 5;
      pano('frente', u0, u1, v0, v1, zp - 0.012, 'concreto', tonos[k]);
    }, { margenX: 0.012, margenY: 0.012 });
  };
  piedras(4.2, 4.88, 0.2, 2.5, 2, 11, 0);
  piedras(8.3, W, 0.2, 2.5, 2, 11, 2);
  piedras(4.88, 8.3, 0.2, 0.66, 9, 2, 1);
  ventanal(4.9, 8.28, 0.78, 2.46, R - 0.01);

  // house number and lamp
  caja(4.3, 4.68, 2.2, 2.36, zp - 0.04, zp, 'liso', 0x2c2b29);
  caja(8.48, 8.7, 2.0, 2.35, zp - 0.2, zp, 'metal', 0x3b3a38);

  // ---------- side: stone return on the ground floor ----------
  pano('der', R, 2.4, 0, H1, W - 0.001 + 0.001, 'concreto', PIEDRA);

  // ---------- back ----------
  const of = { vidrio: 0x7f858a, marco: MARCO, nx: 3 };
  ventana('fondo', 0.7, 3.4, 3.7, 5.0, ZB, of);
  ventana('fondo', 5.0, 8.2, 3.7, 5.0, ZB, of);
  ventana('fondo', 4.6, 7.0, 0.15, 2.25, ZB, of);
  caja(7.5, 8.4, 0, 2.15, ZB, ZB + 0.05, 'liso', 0xcfcdc7);
  ventana('fondo', 1.0, 3.1, 1.0, 2.2, 22.72, { vidrio: 0x7f858a, marco: MARCO, nx: 2, saliente: 0.05 });
  ventana('der', 18.2, 20.6, 0.95, 2.2, 3.98, { vidrio: 0x7f858a, marco: MARCO, nx: 3, saliente: 0.05 });
}
