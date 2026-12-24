export const medidas = { ancho: 15.7, fondo: 30.8, alto: 8.7 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e4e2, MURO = 0xd9d9d6, JUNTA = 0xb4b5b5, GRIS = 0x8d9296;
  const AZUL = 0x123f58, AZUL2 = 0x185870, TINTA = 0xf2f5f6;
  const VID = 0x3a3836, VIDOSC = 0x25292c, MARCO = 0x9b9fa1, OSC = 0x44484b;
  const TEJA = 0xb0655a, CUBIERTA = 0x8f908d;

  // ---------- FRONT TWO-STOREY VOLUME ----------
  caja(0, 14.2, 0, 5.7, 0.1, 4.7, 'liso', MURO);
  caja(0, 14.78, 0, 6.7, 4.7, 8.2, 'liso', MURO);

  // deep projecting white fascia and flat roof
  caja(0, 14.9, 5.65, 6.7, -0.8, 4.7, 'liso', BLANCO);
  techo(0.15, 14.7, -0.6, 8.05, 6.72, 'concreto', CUBIERTA);
  caja(0, 14.9, 6.7, 7.12, -0.8, -0.62, 'liso', BLANCO);
  caja(14.72, 14.9, 6.7, 7.12, -0.62, 4.7, 'liso', BLANCO);
  caja(14.6, 14.78, 6.7, 7.0, 4.7, 8.2, 'liso', BLANCO);
  caja(0, 0.18, 6.7, 7.12, -0.62, 8.2, 'liso', BLANCO);
  caja(0.18, 14.6, 6.7, 7.0, 8.02, 8.2, 'liso', BLANCO);
  // metal coping
  caja(0, 14.92, 7.12, 7.18, -0.84, -0.58, 'metal', GRIS);
  caja(14.68, 14.92, 7.12, 7.18, -0.58, 4.7, 'metal', GRIS);
  caja(0, 0.2, 7.12, 7.18, -0.58, 8.2, 'metal', GRIS);

  // fascia panel joints and small fixings
  for (let i = 1; i < 13; i++) {
    const x = i * 1.147;
    pano('frente', x - 0.012, x + 0.012, 5.65, 7.12, -0.81, 'liso', JUNTA);
    for (const y of [5.85, 6.9]) {
      pano('frente', x - 0.12, x - 0.08, y, y + 0.04, -0.81, 'liso', GRIS);
      pano('frente', x + 0.08, x + 0.12, y, y + 0.04, -0.81, 'liso', GRIS);
    }
  }
  for (let i = 1; i < 5; i++) {
    const z = -0.8 + i * 1.1;
    pano('der', z - 0.012, z + 0.012, 5.65, 7.12, 14.91, 'liso', JUNTA);
  }

  // ---------- BLUE SIGN BAND ----------
  caja(0, 14.75, 2.4, 3.6, -0.5, 0.1, 'liso', AZUL);
  caja(14.2, 14.75, 2.4, 3.6, 0.1, 4.7, 'liso', AZUL);
  for (let i = 0; i < 6; i++) {
    const x = 8.6 + i * 1.02;
    pano('frente', x, x + 0.5, 2.4, 3.6, -0.51, 'liso', i % 2 ? AZUL2 : 0x154c65);
  }
  aviso('frente', 2.45, 3.95, 2.98, 3.3, -0.53, 'ANALIZAR', { fondo: AZUL, tinta: TINTA });
  aviso('frente', 2.45, 3.95, 2.76, 2.95, -0.53, 'MIEMBRO DEL GRUPO', { fondo: AZUL, tinta: TINTA });
  aviso('frente', 4.0, 6.25, 2.65, 3.35, -0.53, 'SYNLAB', { fondo: AZUL, tinta: TINTA });
  // V-shaped leaf logo, front
  const hojaF = (x0, x1) => cuad([x0, 3.4, -0.53], [x0 + (x1 > x0 ? 0.09 : -0.09), 3.18, -0.53],
    [x1, 2.62, -0.53], [x0, 3.05, -0.53], 'liso', TINTA);
  hojaF(6.35, 6.6);
  hojaF(6.88, 6.63);

  aviso('der', 0.2, 1.55, 2.98, 3.3, 14.78, 'ANALIZAR', { fondo: AZUL, tinta: TINTA });
  aviso('der', 0.2, 1.55, 2.76, 2.95, 14.78, 'MIEMBRO DEL GRUPO', { fondo: AZUL, tinta: TINTA });
  aviso('der', 1.6, 3.6, 2.65, 3.35, 14.78, 'SYNLAB', { fondo: AZUL, tinta: TINTA });
  cuad([14.78, 3.4, 3.7], [14.78, 3.18, 3.79], [14.78, 2.62, 3.93], [14.78, 3.05, 3.7], 'liso', TINTA);
  cuad([14.78, 3.4, 4.2], [14.78, 3.18, 4.11], [14.78, 2.62, 3.96], [14.78, 3.05, 4.2], 'liso', TINTA);

  // ---------- UPPER FLOOR WINDOWS, FRONT ----------
  const Y0 = 3.82, Y1 = 5.48;
  const ventanal = (a0, a1, divs) => {
    ventana('frente', a0, a1, Y0, Y1, 0.1, { vidrio: VID, marco: MARCO, grosor: 0.08 });
    for (const d of divs) caja(d - 0.04, d + 0.04, Y0, Y1, 0.03, 0.1, 'metal', MARCO);
    caja(a0 - 0.05, a1 + 0.05, Y0 - 0.08, Y0, -0.02, 0.1, 'liso', BLANCO);
  };
  ventanal(0.35, 3.65, [1.75, 2.35]);
  ventanal(3.9, 7.3, [5.35, 5.95]);
  ventanal(9.45, 13.5, [10.05, 11.45, 12.1]);
  // letting posters behind the panes
  for (const [a, b] of [[0.45, 1.69], [4.0, 5.29]]) {
    aviso('frente', a, b, 5.02, 5.38, 0.05, 'ARRIENDO', { fondo: 0x9a6c25, tinta: 0xc0502c });
    aviso('frente', a, b, 4.68, 5.02, 0.05, '310 8780 719', { fondo: 0xb08a35, tinta: 0x1d1a16 });
    aviso('frente', a, b, 4.34, 4.68, 0.05, '310 8779 044', { fondo: 0xb08a35, tinta: 0x1d1a16 });
  }
  // wall cladding joints
  for (const x of [3.78, 7.75, 8.4, 9.05, 13.85]) {
    pano('frente', x - 0.01, x + 0.01, 3.6, 5.65, 0.09, 'liso', JUNTA);
  }
  pano('frente', 7.4, 9.35, 4.63, 4.65, 0.09, 'liso', JUNTA);

  // ---------- GROUND FLOOR, FRONT ----------
  const rejas = (a0, a1, y0, y1) => {
    const n = Math.round((a1 - a0) / 0.2);
    for (let i = 0; i <= n; i++) {
      const x = a0 + (a1 - a0) * i / n;
      caja(x - 0.018, x + 0.018, y0, y1, 0.0, 0.1, 'metal', 0xd2d5d5);
    }
    caja(a0, a1, y0 + 0.85, y0 + 0.9, 0.0, 0.1, 'metal', 0xd2d5d5);
  };
  ventana('frente', 0.15, 3.05, 0.12, 2.35, 0.1, { vidrio: VIDOSC, marco: MARCO, nx: 2 });
  rejas(0.25, 2.95, 0.15, 2.3);
  pano('frente', 3.1, 4.6, 0, 2.4, 0.08, 'liso', 0xb9b9b1);
  for (let i = 1; i < 5; i++) pano('frente', 3.1 + i * 0.3, 3.115 + i * 0.3, 0, 2.4, 0.07, 'liso', 0x96978f);
  // roller shutter with glazed strip above
  pano('frente', 4.7, 6.7, 0.25, 1.95, 0.08, 'metal', 0xa4a9aa);
  for (let i = 1; i < 12; i++) pano('frente', 4.7, 6.7, 0.25 + i * 0.14, 0.27 + i * 0.14, 0.07, 'metal', 0x808688);
  ventana('frente', 4.7, 6.7, 1.97, 2.37, 0.1, { vidrio: VIDOSC, marco: MARCO, nx: 3 });
  ventana('frente', 7.5, 13.4, 0.35, 2.37, 0.1, { vidrio: VIDOSC, marco: MARCO, nx: 4 });
  rejas(7.6, 13.3, 0.38, 2.33);

  // ---------- RIGHT SIDE, FRONT PART ----------
  ventana('der', 0.8, 3.3, Y0, Y1, 14.2, { vidrio: VID, marco: MARCO, grosor: 0.08, nx: 3 });
  ventana('der', 0.45, 4.4, 0.32, 2.37, 14.2, { vidrio: VIDOSC, marco: MARCO, grosor: 0.08, nx: 4 });
  for (let k = 0; k < 4; k++) {
    if (k === 1) continue; // glass entrance door stays clear
    const z0 = 0.58 + k * 0.98;
    for (const y of [0.85, 1.2, 1.55]) pano('der', z0, z0 + 0.76, y, y + 0.1, 14.24, 'liso', 0xaeb4b6);
  }
  caja(14.2, 14.32, 1.05, 1.6, 2.2, 2.25, 'metal', 0xd5d8d9); // door handle
  // white blank wall towards the garden, with low vent
  pano('der', 5.1, 5.9, 0.6, 0.95, 14.79, 'metal', OSC);
  for (let i = 0; i < 4; i++) pano('der', 5.1, 5.9, 0.65 + i * 0.08, 0.68 + i * 0.08, 14.795, 'metal', GRIS);
  pano('der', 6.4, 6.42, 0, 6.7, 14.79, 'liso', JUNTA);

  // ---------- ACCESS RAMP / LANDING WITH RAILINGS ----------
  caja(7.5, 14.75, 0, 0.28, -1.35, 0.1, 'concreto', 0xa3a5a3);
  caja(14.2, 14.75, 0, 0.28, 0.1, 4.7, 'concreto', 0xa3a5a3);
  cuad([4.7, 0.01, -1.35], [7.5, 0.28, -1.35], [7.5, 0.28, 0.1], [4.7, 0.01, 0.1], 'concreto', 0xa3a5a3);
  cuad([4.7, 0, -1.35], [7.5, 0, -1.35], [7.5, 0.28, -1.35], [4.7, 0.01, -1.35], 'concreto', 0x969896);
  for (let i = 0; i <= 6; i++) {
    const x = 7.55 + i * 1.18;
    caja(x - 0.025, x + 0.025, 0.26, 1.2, -1.32, -1.27, 'metal', GRIS);
  }
  for (const y of [0.55, 0.85, 1.17]) caja(7.52, 14.68, y, y + 0.045, -1.32, -1.27, 'metal', GRIS);
  caja(4.75, 4.8, 0, 0.95, -1.32, -1.27, 'metal', GRIS);
  for (const h of [0.35, 0.65, 0.92]) {
    cuad([4.75, h - 0.02, -1.3], [7.55, h + 0.23, -1.3], [7.55, h + 0.28, -1.3], [4.75, h + 0.03, -1.3], 'metal', GRIS);
  }

  // ---------- BACK OF FRONT VOLUME (courtyard) ----------
  for (const a of [0.8, 3.8, 6.8]) {
    ventana('fondo', a, a + 2, 3.9, 5.3, 8.2, { vidrio: VID, marco: MARCO, nx: 2 });
    ventana('fondo', a, a + 2, 0.95, 2.35, 8.2, { vidrio: VID, marco: MARCO, nx: 2 });
  }

  // ---------- LINK AND REAR SINGLE-STOREY VOLUME ----------
  caja(9.75, 14.95, 0, 3.7, 8.2, 14.15, 'liso', MURO);
  techo(9.75, 14.95, 8.2, 14.15, 3.72, 'concreto', CUBIERTA);
  caja(14.8, 15.05, 3.6, 4.0, 8.3, 14.15, 'liso', BLANCO);
  caja(0.05, 15.05, 0, 3.9, 14.15, 30.4, 'liso', MURO);

  // reddish pitched roof, ridge running to the back
  const xr = 7.5, yr = 5.75, ye = 3.95, za = 14.15, zb = 30.4;
  cuad([14.85, ye, za], [14.85, ye, zb], [xr, yr, zb], [xr, yr, za], 'liso', TEJA);
  cuad([0.05, ye, za], [0.05, ye, zb], [xr, yr, zb], [xr, yr, za], 'liso', TEJA);
  for (const z of [za, zb]) {
    cuad([0.05, 3.88, z], [xr, 3.88, z], [14.85, 3.88, z], [xr, yr, z], 'liso', MURO);
  }
  for (let i = 1; i < 14; i++) {
    const z = za + i * (zb - za) / 14;
    cuad([14.85, ye + 0.02, z], [14.85, ye + 0.02, z + 0.06], [xr, yr + 0.02, z + 0.06], [xr, yr + 0.02, z], 'liso', 0x96524a);
    cuad([0.05, ye + 0.02, z], [0.05, ye + 0.02, z + 0.06], [xr, yr + 0.02, z + 0.06], [xr, yr + 0.02, z], 'liso', 0x96524a);
  }
  caja(xr - 0.12, xr + 0.12, yr - 0.08, yr + 0.06, za, zb, 'liso', 0x96524a);
  caja(14.85, 15.05, 3.85, 4.2, 14.15, 30.4, 'liso', BLANCO);

  // side-street elevation of the rear volume
  ventana('der', 9.4, 11.0, 1.1, 2.5, 14.95, { vidrio: VID, marco: MARCO, nx: 2 });
  ventana('der', 11.8, 13.4, 1.1, 2.5, 14.95, { vidrio: VID, marco: MARCO, nx: 2 });
  caja(15.05, 15.28, 0, 3.3, 16.0, 16.3, 'liso', BLANCO);
  caja(15.05, 15.28, 0, 3.3, 19.1, 19.4, 'liso', BLANCO);
  caja(15.05, 15.28, 2.7, 3.5, 16.0, 19.4, 'liso', BLANCO);
  pano('der', 16.4, 19.0, 2.95, 3.2, 15.29, 'liso', 0x2c6684);
  ventana('der', 16.4, 19.0, 0.05, 2.6, 15.05, { vidrio: VIDOSC, marco: MARCO, nx: 3 });
  for (let i = 0; i < 4; i++) {
    const z = 20.2 + i * 2.5;
    ventana('der', z, z + 1.6, 1.1, 2.6, 15.05, { vidrio: VID, marco: MARCO, nx: 2 });
  }

  // courtyard and rear elevations
  ventana('izq', 9.4, 12.8, 0.9, 2.5, 9.75, { vidrio: VID, marco: MARCO, nx: 4 });
  for (const a of [1.2, 4.0, 6.8]) ventana('frente', a, a + 1.8, 0.9, 2.5, 14.15, { vidrio: VID, marco: MARCO, nx: 2 });
  rejilla(0.8, 14.3, 1.1, 2.6, 4, 1, (a0, a1, y0, y1) =>
    ventana('fondo', a0, a1, y0, y1, 30.4, { vidrio: VID, marco: MARCO, nx: 2 }), { margenX: 0.7, margenY: 0 });

  // ---------- ROOFTOP TV ANTENNA ----------
  caja(13.68, 13.72, 6.7, 8.66, 3.48, 3.52, 'metal', OSC);
  caja(12.8, 14.6, 8.4, 8.43, 3.485, 3.515, 'metal', OSC);
  for (let i = 0; i < 7; i++) {
    const x = 12.85 + i * 0.28, h = 0.3 + i * 0.05;
    caja(x - 0.01, x + 0.01, 8.41, 8.44, 3.5 - h, 3.5 + h, 'metal', OSC);
  }
}
