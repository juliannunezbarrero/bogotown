export const medidas = { ancho: 13.3, fondo: 26.0, alto: 15.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd6d3cb, MURO = 0xc4c0b6, ALU = 0xc6c7c5, NAVY = 0x14274f,
        VID = 0x3b475a, NEGRO = 0x25272b, PORTON = 0x9a958a, LOSA = 0x8d8b86;
  const W = 13.28, YB = 2.9, YT = 12.85, YR = 12.0;

  // ---------- Volumes ----------
  caja(0.1, 13.08, 0, YB, 0.6, 9.3, 'liso', BLANCO);          // recessed ground floor
  caja(0, W, YB, YR, 0, 1.0, 'liso', MURO);                   // front body behind the curtain wall
  caja(0.1, 13.1, YB, YR, 1.0, 9.3, 'concreto', MURO);
  caja(4.92, 12.98, 0, YR, 9.3, 14.8, 'concreto', MURO);      // beside the light well
  caja(0.12, 12.82, 0, YR, 14.8, 23.55, 'concreto', MURO);    // rear body
  caja(10.25, 12.78, 0, 3.0, 23.55, 25.9, 'concreto', MURO);  // low rear annex

  // Roof decks
  techo(0.12, 13.08, 0.25, 9.28, YR + 0.02, 'concreto', LOSA);
  techo(4.95, 12.95, 9.28, 14.8, YR + 0.02, 'concreto', LOSA);
  techo(0.15, 12.8, 14.8, 23.5, YR + 0.02, 'concreto', LOSA);
  techo(10.27, 12.76, 23.57, 25.88, 3.02, 'concreto', LOSA);

  // Parapets
  caja(0, W, YR, YT, 0, 0.22, 'liso', MURO);
  caja(0.1, 0.25, YR, 12.6, 0.22, 9.3, 'liso', MURO);
  caja(12.93, 13.08, YR, 12.6, 0.22, 9.3, 'liso', MURO);
  caja(0.1, 4.92, YR, 12.5, 9.15, 9.3, 'liso', MURO);
  caja(4.92, 5.07, YR, 12.5, 9.3, 14.8, 'liso', MURO);
  caja(12.83, 12.98, YR, 12.5, 9.3, 14.8, 'liso', MURO);
  caja(0.12, 4.92, YR, 12.5, 14.8, 14.95, 'liso', MURO);
  caja(0.12, 0.27, YR, 12.5, 14.95, 23.55, 'liso', MURO);
  caja(12.67, 12.82, YR, 12.5, 14.8, 23.55, 'liso', MURO);
  caja(0.12, 12.82, YR, 12.5, 23.4, 23.55, 'liso', MURO);

  // ---------- Curtain wall ----------
  const cols = 6, cw = W / cols;
  const navy = (y0, y1) => {
    for (let i = 0; i < cols; i++) {
      pano('frente', i * cw, (i + 1) * cw, y0, y1, -0.02, 'vidrio', NAVY);
      if (i) caja(i * cw - 0.01, i * cw + 0.01, y0, y1, -0.03, 0, 'metal', 0x1b2a48);
    }
  };
  const linea = (y, h) => caja(0, W, y - h / 2, y + h / 2, -0.09, 0, 'metal', ALU);

  // [spandrel base, strip base, vision glass base, vision glass top]
  const pisos = [
    [2.9, 3.70, 4.04, 5.66],
    [5.66, 6.70, 7.04, 8.63],
    [8.63, 9.70, 10.04, 11.62]
  ];
  for (let f = 0; f < 3; f++) {
    const [a, b, c, d] = pisos[f];
    navy(a, b);
    // low strip of small awning windows, two per bay
    rejilla(0, W, b, c, 12, 1, (x0, x1, y0, y1, i) => {
      if (i % 2 === 1) {
        ventana('frente', x0 + 0.02, x1 - 0.02, y0 + 0.03, y1 - 0.03, 0,
          {vidrio: 0x354052, marco: 0xdadad6, grosor: 0.05, saliente: 0.11});
      } else {
        pano('frente', x0, x1, y0, y1, -0.02, 'vidrio', VID);
      }
      if (i) caja(x0 - 0.02, x0 + 0.02, y0, y1, -0.08, 0, 'metal', ALU);
    });
    // large panes
    for (let i = 0; i < cols; i++) {
      pano('frente', i * cw, (i + 1) * cw, c, d, -0.02, 'vidrio', VID);
      if (i) caja(i * cw - 0.02, i * cw + 0.02, c, d, -0.06, 0, 'metal', 0xa4a7aa);
    }
    linea(b, 0.06);
    linea(c, 0.06);
    linea(d, 0.07);
  }
  navy(11.62, YT);
  linea(YT - 0.03, 0.07);
  caja(0, 0.07, YB, YT, -0.09, 0, 'metal', ALU);
  caja(W - 0.07, W, YB, YT, -0.09, 0, 'metal', ALU);

  // White edge under the glass, with a deeper beam above the garage
  caja(0, W, 2.8, 2.94, -0.12, 0.6, 'liso', BLANCO);
  caja(0, 6.2, 2.64, 2.8, -0.12, 0.6, 'liso', BLANCO);
  caja(6.2, W, 2.7, 2.8, 0.05, 0.6, 'liso', BLANCO);

  // ---------- Ground floor ----------
  caja(0, 0.55, 0, 2.7, 0, 0.6, 'liso', BLANCO);
  caja(4.3, 4.8, 0, 2.7, 0.2, 0.6, 'liso', BLANCO);
  caja(12.5, W, 0, 2.75, 0, 0.6, 'liso', BLANCO);

  // Garage gate and pedestrian door
  caja(0.55, 3.3, 0.04, 2.64, 0.48, 0.6, 'metal', PORTON);
  caja(3.36, 4.3, 0.04, 2.64, 0.48, 0.6, 'metal', PORTON);
  caja(3.3, 3.36, 0, 2.64, 0.44, 0.6, 'metal', 0x6f6b64);
  caja(1.9, 1.94, 0.04, 2.64, 0.45, 0.48, 'metal', 0x77736b);
  for (let r = 0; r < 4; r++) {
    const y = 0.55 + r * 0.52;
    pano('frente', 0.68, 1.16, y, y + 0.07, 0.47, 'liso', NEGRO);
    pano('frente', 1.28, 1.8, y, y + 0.07, 0.47, 'liso', NEGRO);
    pano('frente', 2.04, 2.54, y, y + 0.07, 0.47, 'liso', NEGRO);
    pano('frente', 2.66, 3.18, y, y + 0.07, 0.47, 'liso', NEGRO);
    pano('frente', 3.5, 4.16, y, y + 0.07, 0.47, 'liso', NEGRO);
    caja(0.55, 3.3, y + 0.28, y + 0.295, 0.465, 0.48, 'metal', 0x807b72);
  }
  caja(3.44, 3.48, 1.0, 1.25, 0.42, 0.48, 'metal', 0x4a4a4a);

  // Shopfront
  caja(4.8, 12.5, 0, 0.3, 0.3, 0.6, 'liso', BLANCO);
  ventana('frente', 4.8, 6.55, 0.3, 2.7, 0.55, {vidrio: 0x59605c, marco: BLANCO, grosor: 0.07, saliente: 0.08});
  ventana('frente', 6.65, 11.1, 0.3, 2.7, 0.55, {vidrio: 0x59605c, marco: BLANCO, grosor: 0.07, saliente: 0.08});
  ventana('frente', 11.26, 12.5, 0.3, 2.7, 0.55, {vidrio: 0x4c524f, marco: BLANCO, grosor: 0.06, saliente: 0.08});
  caja(6.55, 6.65, 0.3, 2.7, 0.44, 0.6, 'liso', BLANCO);
  caja(11.1, 11.26, 0.3, 2.7, 0.4, 0.6, 'liso', BLANCO);
  // Horizontal security bars
  for (let k = 0; k < 13; k++) {
    const y = 0.48 + k * 0.165;
    for (const [x0, x1] of [[4.87, 6.48], [6.72, 11.03], [11.32, 12.44]]) {
      caja(x0, x1, y, y + 0.016, 0.525, 0.55, 'metal', 0xa5a69f);
    }
  }
  caja(7.4, 10.3, 1.62, 2.62, 0.44, 0.55, 'liso', 0xd8cfc0);
  aviso('frente', 7.4, 10.3, 2.12, 2.62, 0.43, 'SE ARRIENDA ESTE EDIFICIO', {fondo: 0xd8cfc0, tinta: 0xa8322c});
  aviso('frente', 7.4, 10.3, 1.62, 2.12, 0.43, '673 3778 - 315 382 4275', {fondo: 0xd8cfc0, tinta: 0xa8322c});

  // ---------- Roof terrace ----------
  // Tubular railing on the parapet
  for (let i = 0; i <= 8; i++) {
    const x = 0.06 + i * (W - 0.16) / 8;
    caja(x, x + 0.04, YT, 13.6, 0.08, 0.12, 'metal', 0x6d737b);
  }
  for (const y of [13.08, 13.32, 13.56]) {
    caja(0.06, W - 0.06, y, y + 0.04, 0.08, 0.12, 'metal', 0x858b92);
    caja(13.0, 13.04, y, y + 0.04, 0.12, 6.0, 'metal', 0x858b92);
    caja(0.14, 0.18, y, y + 0.04, 0.12, 6.0, 'metal', 0x858b92);
  }
  for (const z of [1.6, 3.1, 4.6, 5.9]) {
    caja(13.0, 13.04, 12.6, 13.6, z, z + 0.04, 'metal', 0x6d737b);
    caja(0.14, 0.18, 12.6, 13.6, z, z + 0.04, 'metal', 0x6d737b);
  }

  // Dark steel pergola with a pale corrugated ceiling
  for (let i = 0; i < 7; i++) {
    const x = 0.3 + i * 2.08;
    caja(x, x + 0.14, YR, 14.72, 1.1, 1.24, 'metal', NEGRO);
    caja(x, x + 0.14, 14.56, 14.72, 1.24, 6.0, 'metal', NEGRO);
  }
  caja(0.15, 13.05, 14.72, 14.82, 1.05, 9.1, 'liso', 0xd3d5d2);
  caja(0.12, 13.07, 14.82, 14.96, 1.0, 9.15, 'metal', 0x34373b);
  caja(0.12, 13.07, 14.7, 14.82, 0.97, 1.05, 'metal', NEGRO);
  for (let i = 1; i < 32; i++) {
    const x = 0.15 + i * 0.4;
    caja(x, x + 0.04, 14.69, 14.72, 1.24, 6.0, 'metal', 0xb4b8b8);
  }
  // Set-back rooftop room
  caja(0.3, 12.9, YR, 14.72, 6.0, 9.1, 'liso', 0xc9cac5);
  rejilla(0.5, 12.7, 12.2, 14.4, 6, 1, (a, b, c, d) => {
    ventana('frente', a + 0.08, b - 0.08, c, d, 6.0, {vidrio: 0x7d8b94, marco: 0x3a3d42, nx: 2});
  });
  ventana('fondo', 1.0, 4.2, 12.9, 14.3, 9.1, {vidrio: VID, marco: ALU, nx: 3});

  // ---------- Light well and rear windows (inferred) ----------
  for (let f = 0; f < 4; f++) {
    const y = f === 0 ? 1.0 : 4.0 + (f - 1) * 3.0;
    const o = {vidrio: VID, marco: ALU, nx: 2};
    ventana('fondo', 0.8, 4.2, y, y + 1.5, 9.3, {vidrio: VID, marco: ALU, nx: 3});
    ventana('izq', 9.8, 11.8, y, y + 1.5, 4.92, o);
    ventana('izq', 12.4, 14.3, y, y + 1.5, 4.92, o);
    ventana('frente', 0.8, 4.2, y, y + 1.5, 14.8, {vidrio: VID, marco: ALU, nx: 3});
    rejilla(0.5, 9.9, y, y + 1.5, 4, 1, (a, b, c, d) => {
      ventana('fondo', a + 0.15, b - 0.15, c, d, 23.55, o);
    });
    if (f > 0) ventana('fondo', 10.5, 12.4, y, y + 1.5, 23.55, o);
  }
  caja(10.9, 11.9, 0.02, 2.2, 25.9, 25.95, 'metal', 0x6f6b64);

  // Slab lines on the rear face
  for (const y of [2.9, 5.9, 8.9]) {
    caja(0.12, 10.2, y, y + 0.12, 23.55, 23.59, 'liso', BLANCO);
  }
}
