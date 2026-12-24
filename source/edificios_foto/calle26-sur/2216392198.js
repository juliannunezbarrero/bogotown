export const medidas = { ancho: 10, fondo: 23.4, alto: 14 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xe4e4e6, AZ = 0x2348a4, LAT = 0xc9c8c5, GR = 0x8d8c89;
  const MARCO = 0xe9e9e7, OSC = 0x2b2d30, LAD = 0x9c6550;
  const YB = 3.3, YR = 12.1, YT = 12.55, ZG = 2.2;
  // three staggered bodies, each one stepping towards the street
  const S = [
    { a: 0,   b: 3.4, z: 2.0 },
    { a: 3.4, b: 6.9, z: 1.35 },
    { a: 6.9, b: 10,  z: 0.7 }
  ];
  const vidrios = [0xa39a96, 0x9b9c9c, 0x8b959c];

  // ---------- massing ----------
  // ground floor, with the entrance recess at the left
  caja(1.7, 10, 0, YB, ZG, 11.9, 'liso', BL);
  caja(0, 1.7, 0, YB, 4.6, 11.9, 'liso', BL);
  // upper floors
  for (const s of S) {
    caja(s.a, s.b, YB, YR, s.z, 11.9, 'liso', BL);
    const zi = s.a === 0 ? 4.6 : ZG;
    cuad([s.a, YB - 0.005, s.z], [s.b, YB - 0.005, s.z], [s.b, YB - 0.005, zi], [s.a, YB - 0.005, zi], 'liso', 0xd2d2d2);
  }
  // middle body beside the light well, and rear body
  caja(0, 7, 0, YR, 11.9, 15, 'liso', LAT);
  caja(0, 10, 0, YR, 15, 22.9, 'liso', LAT);

  // ---------- parapets ----------
  const e = 0.16;
  for (const s of S) caja(s.a, s.b, YR, YT, s.z, s.z + e, 'liso', BL);
  caja(3.4, 3.4 + e, YR, YT, 1.35, 2.0 + e, 'liso', BL);
  caja(6.9, 6.9 + e, YR, YT, 0.7, 1.35 + e, 'liso', BL);
  caja(0, e, YR, YT, 2.0, 22.9, 'liso', BL);
  caja(10 - e, 10, YR, YT, 0.7, 11.9, 'liso', BL);
  caja(10 - e, 10, YR, YT, 15, 22.9, 'liso', LAT);
  caja(7, 10, YR, YT, 11.9 - e, 11.9, 'liso', LAT);
  caja(7, 10, YR, YT, 15, 15 + e, 'liso', LAT);
  caja(7 - e, 7, YR, YT, 11.9, 15, 'liso', LAT);
  caja(0, 10, YR, YT, 22.9 - e, 22.9, 'liso', LAT);
  // roof surfaces
  techo(e, 3.4, 2.0 + e, 11.9, YR + 0.02, 'concreto', GR);
  techo(3.4, 6.9, 1.35 + e, 11.9, YR + 0.02, 'concreto', GR);
  techo(6.9, 10 - e, 0.7 + e, 11.9 - e, YR + 0.02, 'concreto', GR);
  techo(e, 7 - e, 11.9, 15, YR + 0.02, 'concreto', GR);
  techo(e, 10 - e, 15 + e, 22.9 - e, YR + 0.02, 'concreto', GR);

  // ---------- blue bands on the central body ----------
  const bandas = [[3.3, 4.55], [6.0, 7.15], [8.6, 9.75], [11.2, YT + 0.02]];
  for (const [y0, y1] of bandas) {
    caja(3.36, 6.9, y0, y1, 1.31, 1.35, 'liso', AZ);
    caja(3.36, 3.4, y0, y1, 1.35, 2.0, 'liso', AZ);
    caja(6.86, 6.9, y0, y1, 0.7, 1.31, 'liso', AZ);
  }
  // little drain slits in the top blue band
  for (let i = 0; i < 7; i++) {
    const x = 3.85 + i * 0.45;
    pano('frente', x, x + 0.03, 11.85, 12.15, 1.3, 'liso', 0x8fa3d4);
  }

  // ---------- facade windows: narrow / wide / narrow ----------
  const triple = (a0, a1, y0, y1, z, v) => {
    const n = 0.42, g = 0.05;
    ventana('frente', a0, a0 + n, y0, y1, z, { vidrio: 0x6f7678, marco: MARCO, grosor: 0.06 });
    ventana('frente', a0 + n + g, a1 - n - g, y0, y1, z, { vidrio: v, marco: MARCO, grosor: 0.06 });
    ventana('frente', a1 - n, a1, y0, y1, z, { vidrio: 0x6f7678, marco: MARCO, grosor: 0.06 });
    caja(a0 + n, a0 + n + g, y0, y1, z - 0.07, z, 'liso', MARCO);
    caja(a1 - n - g, a1 - n, y0, y1, z - 0.07, z, 'liso', MARCO);
    caja(a0 - 0.03, a1 + 0.03, y0 - 0.06, y0, z - 0.08, z, 'liso', 0xd6d6d6);
  };
  for (let k = 0; k < 3; k++) {
    const y0 = 4.57 + 2.6 * k, y1 = 5.98 + 2.6 * k;
    triple(0.4, 3.12, y0, y1, 2.0, vidrios[k]);
    triple(3.58, 6.66, y0, y1, 1.35, vidrios[k]);
    triple(7.08, 9.6, y0, y1, 0.7, vidrios[k]);
    // narrow windows on the returns, facing left
    ventana('izq', 1.43, 1.93, y0, y1, 3.4, { vidrio: 0x565d60, marco: MARCO, grosor: 0.05 });
    ventana('izq', 0.78, 1.28, y0, y1, 6.9, { vidrio: 0x565d60, marco: MARCO, grosor: 0.05 });
  }

  // ---------- raised ground floor ----------
  triple(2.1, 4.95, 1.95, 3.22, ZG, 0x7d7f7f);
  ventana('frente', 5.2, 6.75, 1.95, 3.22, ZG, { vidrio: 0x7d7f7f, marco: MARCO, nx: 2 });
  triple(7.0, 9.65, 1.95, 3.22, ZG, 0x7d7f7f);

  // entrance: steps, landing and door inside the recess
  for (let i = 0; i < 7; i++) {
    caja(0, 1.7, i * 0.17, (i + 1) * 0.17, 2.1 + i * 0.24, 4.6, 'concreto', i % 2 ? 0xb5b0a8 : 0xa9a49c);
  }
  ventana('frente', 0.3, 1.4, 1.19, 3.15, 4.6, { vidrio: 0x3c4245, marco: OSC, nx: 2, grosor: 0.08 });
  // address lettering
  aviso('frente', 0.12, 1.75, 3.93, 4.23, 1.98, 'AV. CALLE 26', { fondo: BL, tinta: 0x25262a });
  aviso('frente', 0.3, 1.57, 3.58, 3.88, 1.98, 'Nº 43-37', { fondo: BL, tinta: 0x25262a });

  // front planters
  caja(4.9, 7.6, 0, 0.7, 1.15, ZG, 'ladrillo', LAD);
  caja(4.9, 7.6, 0.7, 0.77, 1.12, ZG, 'concreto', 0xb39a88);
  techo(5.05, 7.5, 1.3, ZG, 0.785, 'liso', 0x40502f);
  caja(7.6, 10, 0, 0.65, 0.75, ZG, 'liso', 0xdcdcda);
  techo(7.75, 9.85, 0.9, ZG, 0.665, 'liso', 0x40502f);
  aviso('frente', 5.7, 6.9, 0.18, 0.6, 1.13, '43-37', { fondo: 0x2c2624, tinta: 0xb9a78f });

  // ---------- roof volumes ----------
  caja(2.0, 7.0, YR, 13.6, 4.6, 11.0, 'liso', 0xd5d5d4);
  caja(1.9, 7.1, 13.6, 13.75, 4.5, 11.1, 'concreto', 0xb8b7b4);
  ventana('frente', 2.8, 4.2, 12.6, 13.4, 4.6, { vidrio: 0x7d8488, marco: MARCO, nx: 2 });
  ventana('frente', 4.8, 6.2, 12.6, 13.4, 4.6, { vidrio: 0x7d8488, marco: MARCO, nx: 2 });
  pano('der', 6.0, 6.9, 12.12, 13.4, 7.01, 'metal', 0x6a6d70);
  caja(2.5, 5.0, YR, 13.9, 16.5, 19.5, 'concreto', 0xbdbbb6);
  // dark lean-to shelter at the front right
  for (const x of [7.2, 9.5]) {
    caja(x, x + 0.08, YR, 12.86, 1.55, 1.63, 'metal', OSC);
    caja(x, x + 0.08, YR, 13.1, 3.92, 4.0, 'metal', OSC);
  }
  cuad([7.0, 12.84, 1.4], [9.75, 12.84, 1.4], [9.75, 13.12, 4.1], [7.0, 13.12, 4.1], 'metal', 0x34363a);
  caja(7.0, 9.75, 12.78, 12.87, 1.4, 1.48, 'metal', OSC);
  // antenna
  caja(6.3, 6.34, 13.75, 14.0, 5.0, 5.04, 'metal', 0x77797c);

  // ---------- party walls: slab lines ----------
  for (const y of [3.3, 5.9, 8.5, 11.1]) {
    pano('izq', 4.7, 22.9, y, y + 0.18, -0.0 + 0.0, 'concreto', 0xb4b2ae);
    pano('der', ZG, 11.9, y, y + 0.18, 10, 'concreto', 0xb4b2ae);
    pano('der', 15, 22.9, y, y + 0.18, 10, 'concreto', 0xb4b2ae);
  }

  // ---------- light well and rear facade ----------
  for (let k = 0; k < 4; k++) {
    const y0 = 1.95 + 2.6 * k, y1 = y0 + 1.3;
    ventana('der', 12.6, 14.3, y0, y1, 7, { vidrio: 0x6f787c, marco: MARCO, nx: 2 });
    ventana('fondo', 7.8, 9.2, y0, y1, 11.9, { vidrio: 0x6f787c, marco: MARCO, nx: 2 });
    ventana('frente', 7.8, 9.2, y0, y1, 15, { vidrio: 0x6f787c, marco: MARCO, nx: 2 });
    rejilla(0.5, 9.5, y0, y1, 3, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, 22.9, { vidrio: 0x7b8488, marco: MARCO, nx: 3 });
    }, { margenX: 0.35, margenY: 0 });
  }
  pano('fondo', 4.5, 5.5, 0, 1.85, 22.92, 'metal', 0x5b5e61);
}
