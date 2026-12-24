export const medidas = { ancho: 18, fondo: 10.5, alto: 21.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd9dad8, GRIS = 0xa6abb4, GRISCL = 0xb9bcbe, OSC = 0x2f353b;
  const AZUL = 0x2450b8, LAMA = 0x9a9c9c, BEIGE = 0xb3ab9b, MARCO = 0x8d9194;
  const W = 18, D = 10.5, YB = 3.1, YR = 18.9, YT = 20;

  // ---- main volumes ----
  caja(0.02, W, 0, YB, 1.5, D, 'concreto', 0x9b9c9a);
  caja(0, W, YB, YR, 0.6, D, 'liso', GRIS);
  techo(0.25, W - 0.25, 0.6, D - 0.25, YR + 0.02, 'concreto', 0x8b8c8a);

  // ---- white portal frame around the facade ----
  caja(0, 1.2, YB, YT, 0, 0.6, 'liso', BLANCO);
  caja(17.3, W, YB, YT, 0, 0.6, 'liso', BLANCO);
  caja(1.2, 17.3, 18.6, YT, 0, 0.6, 'liso', BLANCO);
  caja(1.2, 17.3, YB, 3.7, 0, 0.6, 'liso', BLANCO);
  // cladding joints
  for (let i = 1; i < 11; i++) {
    const y = YB + i * 1.5;
    pano('frente', 0, 1.2, y, y + 0.03, -0.01, 'liso', 0xaeb0af);
    pano('frente', 17.3, W, y, y + 0.03, -0.01, 'liso', 0xaeb0af);
  }
  for (let i = 1; i < 8; i++) {
    const x = 1.2 + i * 2.0;
    pano('frente', x, x + 0.03, 18.6, YT, -0.01, 'liso', 0xaeb0af);
  }

  // ---- parapets ----
  caja(0, 0.25, YR, YT, 0.6, D, 'liso', BLANCO);
  caja(W - 0.25, W, YR, YT, 0.6, D, 'liso', GRIS);
  caja(0.25, W - 0.25, YR, YT, D - 0.25, D, 'liso', GRIS);
  caja(W - 0.3, W, YT, YT + 0.06, 0, D, 'liso', 0xc6c8c9);

  // ---- louvred strip with blue hexagons ----
  const L0 = 1.2, L1 = 6.0;
  pano('frente', L0, L1, 3.7, 18.6, 0.58, 'liso', 0x55595c);
  for (let i = 0; i < 53; i++) {
    const y = 3.76 + i * 0.28;
    caja(L0, L1, y, y + 0.14, 0.36, 0.6, 'metal', LAMA);
  }
  caja(L1, L1 + 0.2, 3.7, 18.6, 0.2, 0.6, 'liso', BLANCO);
  const hex = (x, y, r) => {
    const a = r * 0.866, h = r * 0.5, z = 0.33;
    cuad([x, y + r, z], [x - a, y + h, z], [x - a, y - h, z], [x, y - r, z], 'liso', AZUL);
    cuad([x, y + r, z], [x, y - r, z], [x + a, y - h, z], [x + a, y + h, z], 'liso', AZUL);
  };
  const hs = [
    [4.5, 17.5], [2.75, 16.6], [3.6, 14.9], [2.6, 14.4],
    [3.1, 12.5], [4.85, 12.1], [3.95, 9.3],
    [4.9, 7.7], [4.9, 5.9], [3.1, 5.0], [4.0, 4.75]
  ];
  for (const h of hs) hex(h[0], h[1], 0.98);

  // ---- glazed bands ----
  const G0 = 6.2, G1 = 17.3;
  // four floors of dark ribbon windows with light spandrels
  for (let f = 0; f < 4; f++) {
    const y = 3.7 + f * 2.95;
    caja(G0, G1, y, y + 0.75, 0.48, 0.6, 'liso', GRISCL);
    pano('frente', G0, G1, y + 0.36, y + 0.39, 0.47, 'liso', 0x8f9294);
    rejilla(G0, G1, y + 0.75, y + 2.95, 4, 1, (a0, a1, y0, y1, i) => {
      ventana('frente', a0, a1, y0, y1, 0.6, {
        vidrio: (f === 2 && i < 2) ? 0x59605f : 0x343c43,
        marco: MARCO, grosor: 0.06, saliente: 0.07, nx: 2, ny: 1
      });
    });
  }
  // top floor: tall pale panes in two rows
  caja(G0, G1, 15.5, 15.75, 0.48, 0.6, 'liso', GRISCL);
  rejilla(G0, G1, 15.75, 18.6, 5, 2, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 0.6, {
      vidrio: BEIGE, marco: 0xc4c2bb, grosor: 0.05, saliente: 0.06
    });
  });

  // ---- recessed ground floor ----
  caja(0, 0.7, 0, YB, 0.1, 1.5, 'concreto', 0xa7a8a5);
  caja(17.4, W, 0, YB, 0, 1.5, 'liso', GRIS);
  caja(6.0, 6.5, 0, YB, 0.5, 1.5, 'concreto', 0xa7a8a5);
  caja(11.7, 12.2, 0, YB, 0.5, 1.5, 'concreto', 0xa7a8a5);
  caja(0.7, 17.4, 2.55, YB, 1.3, 1.5, 'liso', 0x6d7072);
  // glazed front on the left
  ventana('frente', 1.0, 3.6, 0.5, 2.5, 1.5, { vidrio: OSC, marco: 0x55595c, nx: 3, ny: 1 });
  // entrance
  ventana('frente', 3.9, 5.8, 0.05, 2.5, 1.5, { vidrio: 0x3a444b, marco: 0x4a4e51, nx: 2, ny: 1 });
  caja(3.7, 6.0, 0, 0.12, 0.8, 1.5, 'concreto', 0x8e8f8c);
  // garage doors
  const puerta = (a, b) => {
    caja(a, b, 0, 2.5, 1.4, 1.5, 'metal', 0x54494a);
    for (let k = 1; k < 8; k++) {
      pano('frente', a, b, k * 0.31, k * 0.31 + 0.035, 1.39, 'metal', 0x352f31);
    }
  };
  puerta(6.8, 11.4);
  puerta(12.5, 15.5);
  ventana('frente', 15.9, 17.1, 0.05, 2.5, 1.5, { vidrio: OSC, marco: 0x55595c, nx: 1, ny: 1 });
  // planter by the left corner
  caja(0.8, 3.6, 0, 0.45, 0.9, 1.5, 'concreto', 0x77736c);
  caja(0.9, 3.5, 0.45, 0.95, 1.0, 1.42, 'liso', 0x4c5b35);

  // ---- right side: blank grey party wall with faint slab lines ----
  for (let f = 0; f < 6; f++) {
    const y = YB + f * 3.0;
    pano('der', 0.6, D, y, y + 0.05, W - 0.0, 'liso', 0x979ca5);
  }

  // ---- left side: mostly blank, small service windows ----
  pano('izq', 0.6, D, YB, YR, 0, 'liso', 0xc3c5c5);
  for (let f = 0; f < 5; f++) {
    const y = 4.6 + f * 2.95;
    ventana('izq', 6.2, 7.6, y, y + 1.2, 0, { vidrio: 0x3b444b, marco: MARCO, nx: 2 });
  }

  // ---- back: regular windows ----
  for (let f = 0; f < 5; f++) {
    const y = 4.4 + f * 2.95;
    rejilla(0.8, 17.2, y, y + 1.6, 5, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, D - 0.07 + 0.07, {
        vidrio: 0x3b444b, marco: MARCO, saliente: 0, nx: 3
      });
    }, { margenX: 0.4, margenY: 0 });
  }
  pano('fondo', 8.2, 9.3, 0, 2.2, D, 'metal', 0x5a5d5f);

  // ---- roof: set-back penthouse, equipment, wall spikes ----
  caja(0.8, 8.2, YR, 21.6, 3.6, 9.9, 'liso', 0xc9cbca);
  caja(0.65, 8.35, 21.6, 21.8, 3.45, 10.05, 'concreto', 0xb0b1af);
  ventana('frente', 1.4, 4.4, 19.6, 21.2, 3.6, { vidrio: 0x46505a, marco: MARCO, nx: 3 });
  ventana('frente', 5.0, 7.6, 19.6, 21.2, 3.6, { vidrio: 0x46505a, marco: MARCO, nx: 3 });
  ventana('der', 5.2, 6.2, YR + 0.05, 21.0, 8.2, { vidrio: 0x46505a, marco: MARCO });
  caja(11.0, 12.6, YR, 20.2, 7.0, 8.4, 'metal', 0xa9acad);
  caja(13.4, 14.6, YR, 19.9, 7.2, 8.2, 'metal', 0x9da0a1);
  for (let k = 0; k < 9; k++) {
    const z = 0.5 + k * 1.2;
    caja(W - 0.17, W - 0.13, YT, YT + 0.55, z, z + 0.04, 'metal', 0x6e7275);
  }
  caja(W - 0.16, W - 0.14, YT + 0.45, YT + 0.47, 0.5, 10.14, 'metal', 0x6e7275);
  caja(W - 0.17, W - 0.13, YT + 0.25, YT + 0.27, 0.5, 10.14, 'metal', 0x6e7275);
  // antenna mast near the front corner
  caja(16.5, 16.56, YT, 21.7, 0.3, 0.36, 'metal', 0x55595c);
  caja(16.3, 16.76, 21.5, 21.54, 0.31, 0.35, 'metal', 0x55595c);
}
