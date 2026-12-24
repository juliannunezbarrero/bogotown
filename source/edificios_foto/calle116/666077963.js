export const medidas = { ancho: 14.1, fondo: 24.4, alto: 8.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const VERDE = 0x465c36, VERDE_OSC = 0x384b2b;
  const GRIS = 0x383a43, GRIS_CL = 0x474953, GRIS_OSC = 0x292b32;
  const MARCO = 0x1b1c20, VID = 0x36424b, CUB = 0xc6c7c5, LOSA = 0x85868a;

  // ---------- Main volumes ----------
  caja(0, 4.1, 0, 7.3, 0, 4.2, 'liso', VERDE);
  caja(0, 4.1, 0, 6.0, 4.2, 24.4, 'concreto', 0xb9b8b1);
  caja(4.1, 13.3, 0, 6.0, 1.5, 24.4, 'liso', GRIS);
  caja(9.4, 13.3, 0, 5.0, 0.6, 1.5, 'liso', GRIS_CL);
  techo(0, 13.3, 4.2, 24.4, 6.01, 'concreto', LOSA);

  // Green wall: panel joints and coping
  for (let i = 1; i < 8; i++) {
    const y = i * 0.9;
    pano('frente', 0, 4.1, y, y + 0.025, -0.012, 'liso', VERDE_OSC);
    pano('izq', 0, 4.2, y, y + 0.025, -0.0 + 0.0, 'liso', VERDE_OSC);
  }
  caja(0, 4.1, 7.24, 7.32, -0.04, 4.2, 'metal', 0x34432b);
  caja(0, 4.1, 0, 0.12, -0.04, 0.05, 'liso', GRIS_OSC);

  // ---------- Diamond logo ----------
  const lx = 2.05, ly = 6.0;
  caja(lx - 0.6, lx + 0.6, ly - 0.15, ly + 0.15, -0.06, 0.02, 'liso', 0x17181a);
  const rombo = (w, h, z, c) => cuad([lx - w, ly, z], [lx, ly - h, z], [lx + w, ly, z], [lx, ly + h, z], 'liso', c);
  rombo(1.32, 0.5, -0.07, 0x15171a);
  rombo(1.18, 0.42, -0.085, 0xe9ebee);
  aviso('frente', lx - 0.7, lx + 0.7, ly - 0.16, ly + 0.16, -0.1, 'Haceb', { fondo: 0xe9ebee, tinta: 0x15171a });

  // ---------- Dark projecting fascia ----------
  caja(4.0, 14.1, 5.0, 6.4, -0.6, 1.5, 'liso', GRIS);
  caja(13.2, 14.1, 5.0, 6.4, 1.5, 14, 'liso', GRIS);
  cuad([4.0, 4.99, -0.6], [14.1, 4.99, -0.6], [14.1, 4.99, 1.5], [4.0, 4.99, 1.5], 'liso', GRIS_OSC);
  cuad([13.2, 4.99, 1.5], [14.1, 4.99, 1.5], [14.1, 4.99, 14], [13.2, 4.99, 14], 'liso', GRIS_OSC);
  caja(4.0, 14.1, 6.38, 6.44, -0.63, -0.5, 'metal', GRIS_OSC);
  caja(14.0, 14.1, 6.38, 6.44, -0.6, 14, 'metal', GRIS_OSC);
  caja(4.0, 13.3, 6.0, 6.35, 1.5, 1.7, 'liso', GRIS);

  // ---------- Slanted portal ----------
  const XB = 4.85, XT = 5.5, YT = 3.65, XR = 13.3, YR = 4.9;
  const borde = x => x <= XB ? 0 : x < XT ? (x - XB) / (XT - XB) * YT : YT + (x - XT) * (YR - YT) / (XR - XT);
  cuad([4.1, 0, 0], [XB, 0, 0], [XT, YT, 0], [4.1, 5, 0], 'liso', GRIS);
  cuad([4.1, 5, 0], [XT, YT, 0], [XR, YR, 0], [XR, 5, 0], 'liso', GRIS);
  // jamb, sloped soffit and right-hand closing piece
  cuad([XB, 0, 0], [XB, 0, 1.5], [XT, YT, 1.5], [XT, YT, 0], 'liso', GRIS_OSC);
  cuad([XT, YT, 0], [XR, YR, 0], [XR, YR, 1.5], [XT, YT, 1.5], 'liso', GRIS_OSC);
  cuad([XR, YR, 0], [XR, 5, 0], [XR, 5, 1.5], [XR, YR, 1.5], 'liso', GRIS);
  // vertical ribbed cladding
  for (let i = 0; i < 61; i++) {
    const x = 4.17 + i * 0.15;
    const y0 = Math.max(borde(x), borde(x + 0.03)) + 0.01;
    if (y0 < 4.97) pano('frente', x, x + 0.03, y0, 4.99, -0.015, 'liso', GRIS_OSC);
  }

  // ---------- Recessed entrance ----------
  caja(4.1, 9.5, 0, 0.1, 0, 1.5, 'concreto', 0x77787a);
  ventana('frente', 4.95, 7.2, 0.12, 2.75, 1.5, { vidrio: VID, marco: MARCO, nx: 3, ny: 1, grosor: 0.08 });
  ventana('frente', 4.95, 7.2, 2.8, 4.1, 1.5, { vidrio: VID, marco: MARCO, nx: 3, ny: 1, grosor: 0.08 });
  ventana('frente', 7.25, 9.3, 0.12, 2.75, 1.5, { vidrio: 0x222a30, marco: MARCO, nx: 2, ny: 1, grosor: 0.1, saliente: 0.1 });
  ventana('frente', 7.25, 9.3, 2.8, 4.3, 1.5, { vidrio: VID, marco: MARCO, nx: 2, ny: 1, grosor: 0.08 });
  caja(8.1, 8.14, 0.9, 1.7, 1.34, 1.5, 'metal', 0xa9abad);
  caja(8.41, 8.45, 0.9, 1.7, 1.34, 1.5, 'metal', 0xa9abad);

  // ---------- Right-hand display window ----------
  ventana('frente', 10.45, 12.65, 0.6, 2.8, 0.6, { vidrio: VID, marco: MARCO, nx: 1, ny: 1, grosor: 0.09 });
  ventana('frente', 10.45, 12.15, 3.2, 4.75, 0.6, { vidrio: VID, marco: MARCO, grosor: 0.08 });
  ventana('frente', 12.15, 12.65, 3.2, 4.75, 0.6, { vidrio: VID, marco: MARCO, grosor: 0.08 });
  caja(10.45, 12.65, 2.8, 3.2, 0.54, 0.6, 'liso', GRIS_OSC);
  // corner pillar siding and small green sign
  for (let i = 1; i < 16; i++) {
    pano('frente', 12.7, 13.3, i * 0.3, i * 0.3 + 0.02, 0.588, 'liso', GRIS_OSC);
  }
  pano('frente', 12.8, 13.2, 4.05, 4.3, 0.575, 'liso', 0x3f7d63);
  // spotlight under the fascia
  caja(11.4, 11.6, 4.88, 5.0, -0.3, -0.12, 'metal', 0xf3f3ee);

  // ---------- Planter ----------
  caja(9.5, 14.1, 0, 0.45, -1.1, -0.95, 'liso', GRIS_CL);
  caja(9.5, 9.65, 0, 0.45, -0.95, 0.6, 'liso', GRIS_CL);
  caja(13.95, 14.1, 0, 0.45, -0.95, 4, 'liso', GRIS_CL);
  caja(13.3, 13.95, 0, 0.45, 3.85, 4, 'liso', GRIS_CL);
  caja(9.65, 13.95, 0, 0.38, -0.95, 0.6, 'liso', 0x33291f);
  caja(13.3, 13.95, 0, 0.38, 0.6, 3.85, 'liso', 0x33291f);
  for (let i = 0; i < 14; i++) {
    const x = 9.72 + i * 0.3, h = 0.6 + ((i * 7) % 5) * 0.055;
    caja(x, x + 0.27, 0.36, h, -0.85 + (i % 3) * 0.1, 0.1 + (i % 2) * 0.15, 'liso', i % 2 ? 0x3c5a2b : 0x2f4a24);
  }
  for (let i = 0; i < 9; i++) {
    const z = 0.7 + i * 0.34;
    caja(13.38, 13.88, 0.36, 0.62 + ((i * 3) % 4) * 0.06, z, z + 0.3, 'liso', i % 2 ? 0x3c5a2b : 0x2f4a24);
  }

  // ---------- Hipped light-coloured roofs ----------
  const cubierta = (x0, x1, z0, z1, y0, y1) => {
    const xm = (x0 + x1) / 2, zm = (z0 + z1) / 2, t = [xm, y1, zm];
    const e = [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]];
    const tonos = [CUB, 0xb4b6b6, 0xbcbdbc, 0xd0d1ce];
    for (let k = 0; k < 4; k++) {
      const a = e[k], b = e[(k + 1) % 4];
      const mez = (p, s) => [p[0] + (t[0] - p[0]) * s, p[1] + (t[1] - p[1]) * s, p[2] + (t[2] - p[2]) * s];
      // stepped sheet courses
      const n = 6;
      for (let j = 0; j < n; j++) {
        const s0 = j / n, s1 = j === n - 1 ? 0.995 : (j + 1) / n;
        cuad(mez(a, s0), mez(b, s0), mez(b, s1), mez(a, s1), 'liso', j % 2 ? tonos[k] : tonos[k] - 0x080808);
      }
    }
  };
  caja(2.7, 10.3, 6.0, 6.2, 4.3, 11.3, 'liso', 0x9a9c9c);
  cubierta(2.6, 10.4, 4.25, 11.4, 6.2, 8.3);
  caja(7.4, 13.0, 6.0, 6.2, 11.6, 17.4, 'liso', 0x9a9c9c);
  cubierta(7.3, 13.1, 11.5, 17.5, 6.2, 7.8);

  // Perimeter parapets at the rear
  caja(0, 0.18, 6.0, 6.35, 4.2, 24.4, 'concreto', 0xb0afa8);
  caja(0, 13.3, 6.0, 6.35, 24.2, 24.4, 'concreto', 0xb0afa8);
  caja(13.1, 13.3, 6.0, 6.35, 14, 24.4, 'liso', GRIS);

  // ---------- Right side ----------
  for (let i = 0; i < 3; i++) {
    const z = 5 + i * 3.2;
    ventana('der', z, z + 2.2, 0.9, 2.8, 13.3, { vidrio: VID, marco: MARCO, nx: 2 });
    ventana('der', z, z + 2.2, 3.2, 4.5, 13.3, { vidrio: VID, marco: MARCO, nx: 2 });
  }
  for (let i = 1; i < 10; i++) {
    pano('der', 14.5, 24.4, i * 0.6, i * 0.6 + 0.025, 13.312, 'liso', GRIS_OSC);
  }

  // ---------- Back ----------
  pano('fondo', 4.1, 13.3, 0, 6.0, 24.4, 'concreto', 0xaaa9a3);
  ventana('fondo', 1.2, 3.2, 3.4, 4.6, 24.34, { vidrio: VID, marco: MARCO, nx: 2, saliente: 0.05 });
  ventana('fondo', 5.6, 7.6, 3.4, 4.6, 24.34, { vidrio: VID, marco: MARCO, nx: 2, saliente: 0.05 });
  ventana('fondo', 9.8, 11.8, 3.4, 4.6, 24.34, { vidrio: VID, marco: MARCO, nx: 2, saliente: 0.05 });
}
