export const medidas = { ancho: 8.0, fondo: 22.6, alto: 7.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ROJO = 0xc23a3c, ROJO_LETRERO = 0xd2434a, ROJO_OSC = 0x9c2f33;
  const BLANCO = 0xdedcd6, JUNTA = 0xb9b7b2, MARRON = 0x6b5148;
  const REJA = 0x8d9194, REJA_OSC = 0x6d7275, VIDRIO = 0x2b3338;
  const TEJA = 0xa06a4c, CREMA = 0xb8a88a, MURO = 0xbdb8ae;

  // ---------- Main volumes ----------
  caja(0.03, 7.97, 0, 5.0, 0.6, 22.4, 'concreto', MURO);
  caja(0, 8, 2.5, 5.0, 0, 0.62, 'liso', BLANCO);          // white fascia
  caja(0, 8, 5.0, 5.75, -0.2, 0.5, 'liso', ROJO);         // red crown
  caja(0, 8, 4.94, 5.0, -0.1, 0.5, 'liso', ROJO_OSC);     // shadow line
  caja(0, 0.2, 5.0, 5.6, 0.5, 5, 'liso', ROJO);           // side parapets
  caja(7.8, 8, 5.0, 5.6, 0.5, 5, 'liso', ROJO);
  // underside of the fascia
  cuad([0, 2.495, 0], [8, 2.495, 0], [8, 2.495, 0.6], [0, 2.495, 0.6], 'liso', JUNTA);

  // ---------- Ground floor supports ----------
  caja(0, 0.22, 0, 5.0, -0.05, 0.62, 'liso', ROJO);
  caja(0.22, 0.32, 0, 2.5, 0, 0.62, 'liso', BLANCO);
  caja(3.85, 4.3, 0, 2.5, 0, 0.62, 'liso', BLANCO);
  caja(7.72, 8, 0, 2.5, 0, 0.62, 'liso', MARRON);
  pano('der', 0.05, 0.6, 0, 2.5, 8.0, 'liso', ROJO);
  caja(7.62, 7.72, 0, 2.5, 0.05, 0.6, 'metal', 0x82695d);
  caja(4.3, 7.72, 2.38, 2.52, -0.04, 0.3, 'metal', MARRON);
  caja(0.32, 3.85, 2.42, 2.5, 0.02, 0.2, 'metal', REJA_OSC);

  // Intercom box and vent on the central pillar
  caja(3.96, 4.18, 1.3, 1.9, -0.06, 0, 'metal', 0xc9cac7);
  pano('frente', 4.02, 4.12, 1.62, 1.74, -0.07, 'liso', 0x55585a);
  caja(3.92, 4.23, 0.48, 0.88, -0.02, 0, 'metal', 0x6a6459);
  for (let k = 0; k < 5; k++) {
    pano('frente', 3.94, 4.21, 0.52 + k * 0.07, 0.55 + k * 0.07, -0.03, 'metal', 0x34322e);
  }

  // ---------- Glazed shopfronts behind the grilles ----------
  ventana('frente', 0.32, 3.85, 0.08, 2.42, 0.59, {vidrio: VIDRIO, marco: 0x5d6265, nx: 4, ny: 1});
  ventana('frente', 4.3, 7.62, 0.08, 2.38, 0.59, {vidrio: VIDRIO, marco: 0x5d6265, nx: 4, ny: 1});

  // ---------- Security grilles ----------
  function reja(a0, a1, alto, z, hojas) {
    caja(a0, a1, 0, 0.08, z - 0.03, z + 0.03, 'metal', REJA_OSC);
    caja(a0, a1, alto - 0.07, alto, z - 0.03, z + 0.03, 'metal', REJA);
    const n = 26, paso = (a1 - a0) / n;
    for (let i = 1; i < n; i++) {
      const x = a0 + i * paso;
      caja(x - 0.011, x + 0.011, 0.06, alto - 0.05, z - 0.011, z + 0.011, 'metal', REJA);
    }
    // staggered short crossbars
    for (let i = 0; i < n; i++) {
      const x = a0 + i * paso;
      for (let j = 0; j < 6; j++) {
        const y = 0.25 + j * 0.36 + (i % 2) * 0.18;
        if (y < alto - 0.1) {
          pano('frente', x, x + paso, y, y + 0.025, z - 0.012, 'metal', REJA);
        }
      }
    }
    // leaf posts
    for (let h = 0; h <= hojas; h++) {
      const x = a0 + 0.03 + (a1 - a0 - 0.06) * h / hojas;
      caja(x - 0.03, x + 0.03, 0, alto, z - 0.035, z + 0.035, 'metal', 0xa0a4a6);
    }
  }
  reja(0.32, 3.85, 2.42, 0.1, 6);
  reja(4.3, 7.62, 2.38, 0.24, 5);
  caja(5.9, 6.04, 0.95, 1.15, 0.17, 0.24, 'metal', 0x4d5052); // lock

  // ---------- Panel joints ----------
  for (let i = 1; i < 8; i++) {
    pano('frente', i - 0.008, i + 0.008, 2.55, 4.94, -0.01, 'liso', JUNTA);
    pano('frente', i - 0.008, i + 0.008, 5.0, 5.75, -0.21, 'liso', ROJO_OSC);
  }
  caja(0, 8, 5.7, 5.75, -0.23, 0.52, 'metal', 0xb04446);

  // ---------- COLCHONES DORMILON sign ----------
  caja(0.6, 7.6, 3.02, 4.62, -0.12, 0, 'liso', ROJO_LETRERO);
  for (let i = 1; i < 6; i++) {
    const x = 0.6 + i * 7 / 6;
    pano('frente', x - 0.006, x + 0.006, 3.02, 3.36, -0.125, 'liso', 0xb8383f);
  }
  aviso('frente', 1.85, 5.8, 4.22, 4.54, -0.13, 'C O L C H O N E S', {fondo: ROJO_LETRERO, tinta: 0xf0eeea});
  const letras = [
    ['D', 1.02, 1.56], ['R', 2.72, 3.26], ['M', 3.4, 4.0],
    ['I', 4.1, 4.4], ['L', 4.58, 5.12], ['N', 6.55, 7.15]
  ];
  for (const [t, a, b] of letras) {
    aviso('frente', a, b, 3.4, 4.14, -0.13, t, {fondo: ROJO_LETRERO, tinta: 0xf4f2ee});
  }
  for (const a of [1.78, 5.5]) {
    caja(a, a + 0.74, 3.4, 4.14, -0.17, -0.12, 'liso', 0xefece6);
    aviso('frente', a + 0.05, a + 0.69, 3.45, 4.09, -0.18, 'O', {fondo: 0xefece6, tinta: 0xb5353b});
    pano('frente', a + 0.33, a + 0.41, 3.73, 3.81, -0.19, 'liso', 0xb5353b);
  }

  // ---------- Clay tile roofs over the shop ----------
  inclinado(0.03, 7.97, 5.05, 0.5, 6.0, 8, 'ladrillo', TEJA);
  inclinado(0.03, 7.97, 6.0, 15, 5.05, 22.4, 'ladrillo', TEJA);
  for (const x of [0.03, 7.97]) {
    cuad([x, 5, 0.5], [x, 5.05, 0.5], [x, 6, 8], [x, 5, 8], 'concreto', MURO);
    cuad([x, 5, 15], [x, 6, 15], [x, 5.05, 22.4], [x, 5, 22.4], 'concreto', MURO);
  }
  pano('fondo', 0.03, 7.97, 5, 5.05, 22.4, 'concreto', MURO);
  caja(0.03, 7.97, 5, 6.0, 8, 15, 'concreto', MURO);

  // ---------- Set-back upper volume with gabled roof ----------
  caja(1.5, 7.97, 6.0, 7.0, 8, 15, 'liso', CREMA);
  rejilla(1.8, 7.7, 6.25, 6.85, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 8, {vidrio: 0x353d42, marco: 0x8a7c66, nx: 2});
  }, {margenX: 0.15, margenY: 0});
  rejilla(1.8, 7.7, 6.25, 6.85, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 15, {vidrio: 0x353d42, marco: 0x8a7c66, nx: 2});
  }, {margenX: 0.25, margenY: 0});
  caja(1.4, 8, 6.94, 7.02, 7.7, 15.3, 'liso', 0x8c6047);
  inclinado(1.4, 8, 7.02, 7.7, 7.7, 11.5, 'ladrillo', TEJA);
  inclinado(1.4, 8, 7.7, 11.5, 7.02, 15.3, 'ladrillo', TEJA);
  for (const x of [1.5, 7.97]) {
    cuad([x, 7.0, 7.75], [x, 7.69, 11.5], [x, 7.0, 15.25], [x, 7.0, 11.5], 'liso', CREMA);
  }
  caja(1.4, 8, 7.64, 7.75, 11.4, 11.6, 'ladrillo', 0x8c5a42);

  // ---------- Rear facade ----------
  ventana('fondo', 1.0, 3.2, 1.0, 2.3, 22.4, {vidrio: VIDRIO, marco: 0x8d9194, nx: 3});
  ventana('fondo', 5.4, 7.0, 1.0, 2.3, 22.4, {vidrio: VIDRIO, marco: 0x8d9194, nx: 2});
  caja(3.9, 4.8, 0, 2.15, 22.38, 22.45, 'metal', 0x6d7275);
}
