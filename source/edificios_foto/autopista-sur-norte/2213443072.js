export const medidas = { ancho: 23.5, fondo: 13.1, alto: 10.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xd9dcde, JUNTA = 0xb4b9bd, GRIS = 0x9b9fa3, GRISJ = 0x83888c;
  const ZOC = 0x8b8d8d, CUB = 0xaeb2b4, VID = 0x5d6d75, MAR = 0x4b5256;
  const AMA = 0xd9b750, ROJO = 0xb92f3b, VERDE = 0x26402f, BLANCO = 0xf0f0ec;

  // ---------- main volumes ----------
  const HR = 10.35, HP = 10.85;
  caja(0, 5, 0, HR, 0.2, 12.7, 'liso', BL);          // left block, with the big window
  caja(5, 17, 0, HR, 8.2, 10.3, 'liso', BL);         // white sign wall
  caja(17, 23.5, 0, 8.3, 7.35, 10.3, 'liso', GRIS);  // grey Dollarcity wing

  // parapets of the white volume
  caja(0, 5, HR, HP, 0.2, 0.42, 'liso', BL);
  caja(0, 5, HR, HP, 12.48, 12.7, 'liso', BL);
  caja(0, 0.22, HR, HP, 0.42, 12.48, 'liso', BL);
  caja(4.78, 5, HR, HP, 0.42, 8.2, 'liso', BL);
  caja(4.78, 5, HR, HP, 10.3, 12.48, 'liso', BL);
  caja(5, 17, HR, HP, 8.2, 8.42, 'liso', BL);
  caja(5, 17, HR, HP, 10.08, 10.3, 'liso', BL);
  caja(16.78, 17, HR, HP, 8.42, 10.08, 'liso', BL);
  // metal copings
  caja(0, 5, HP, 10.95, 0.16, 0.46, 'metal', 0xc3c8cb);
  caja(0, 5, HP, 10.95, 12.44, 12.7, 'metal', 0xc3c8cb);
  caja(0, 0.26, HP, 10.95, 0.46, 12.44, 'metal', 0xc3c8cb);
  caja(4.74, 5, HP, 10.95, 0.46, 8.16, 'metal', 0xc3c8cb);
  caja(4.74, 5, HP, 10.95, 10.3, 12.44, 'metal', 0xc3c8cb);
  caja(5, 17, HP, 10.95, 8.16, 8.46, 'metal', 0xc3c8cb);
  caja(5, 17, HP, 10.95, 10.04, 10.3, 'metal', 0xc3c8cb);
  caja(16.74, 17, HP, 10.95, 8.46, 10.04, 'metal', 0xc3c8cb);

  // grey wing parapet and brick upstand behind it
  caja(17, 23.5, 8.3, 8.75, 7.35, 7.57, 'liso', GRIS);
  caja(23.28, 23.5, 8.3, 8.75, 7.57, 9.8, 'liso', GRIS);
  caja(17, 23.5, 8.75, 8.83, 7.31, 7.61, 'metal', 0xb9bec1);
  caja(17, 23.5, 8.3, 9.3, 9.8, 10.3, 'ladrillo', 0xa9674a);
  caja(17, 23.5, 9.3, 9.38, 9.76, 10.3, 'metal', 0xb9bec1);

  // ---------- roofs ----------
  techo(0.22, 4.78, 0.42, 12.48, HR + 0.02, 'metal', CUB);
  techo(5, 16.78, 8.42, 10.08, HR + 0.02, 'metal', CUB);
  techo(17, 23.28, 7.57, 9.8, 8.32, 'metal', CUB);
  for (let i = 1; i < 12; i++) caja(0.22, 4.78, HR, HR + 0.07, 0.42 + i, 0.48 + i, 'metal', 0x989da0);
  for (let i = 1; i < 12; i++) caja(4.98 + i, 5.04 + i, HR, HR + 0.07, 8.42, 10.08, 'metal', 0x989da0);
  caja(1.4, 3.2, HR, 10.8, 8.6, 10.1, 'metal', 0x9ca2a5);
  caja(9, 10.6, HR, 10.8, 8.8, 9.8, 'metal', 0x9ca2a5);
  caja(19, 20.5, 8.3, 8.72, 8.1, 9.2, 'metal', 0x9ca2a5);

  // ---------- cladding joints ----------
  const jv = (cara, a, y0, y1, p, c) => pano(cara, a - 0.02, a + 0.02, y0, y1, p, 'liso', c);
  const jh = (cara, a0, a1, y, p, c) => pano(cara, a0, a1, y - 0.02, y + 0.02, p, 'liso', c);
  const HB = [2.4, 4.6, 6.2, 7.8, 9.4];
  for (const y of HB) {
    jh('frente', 0, 5, y, 0.18, JUNTA);
    jh('frente', 5, 17, y, 8.18, JUNTA);
    jh('fondo', 0, 5, y, 12.72, JUNTA);
    jh('fondo', 5, 17, y, 10.32, JUNTA);
    jh('der', 0.2, 8.2, y, 5.02, JUNTA);
    jh('der', 10.3, 12.7, y, 5.02, JUNTA);
  }
  for (const x of [1.25, 2.5, 3.75]) {
    jv('frente', x, 0.4, HP, 0.18, JUNTA);
    jv('fondo', x, 0.4, HP, 12.72, JUNTA);
  }
  for (let x = 6.4; x < 16.9; x += 1.4) {
    jv('frente', x, 0.4, HP, 8.18, JUNTA);
    jv('fondo', x, 0.4, HP, 10.32, JUNTA);
  }
  for (let z = 1.8; z < 8; z += 1.6) jv('der', z, 0.4, HP, 5.02, JUNTA);
  for (const y of [2.2, 4.3, 6.4]) {
    jh('frente', 17, 23.5, y, 7.33, GRISJ);
    jh('fondo', 17, 23.5, y, 10.32, GRISJ);
  }
  for (let x = 18.3; x < 23.4; x += 1.3) {
    jv('frente', x, 0.4, 8.75, 7.33, GRISJ);
    jv('fondo', x, 0.4, 8.3, 10.32, GRISJ);
  }

  // concrete plinths
  caja(0, 5, 0, 0.4, 0.12, 0.2, 'concreto', ZOC);
  caja(5, 17, 0, 0.4, 8.1, 8.2, 'concreto', ZOC);
  caja(17, 23.5, 0, 0.4, 7.31, 7.35, 'concreto', ZOC);
  caja(0, 5, 0, 0.4, 12.7, 12.74, 'concreto', ZOC);
  caja(5, 23.5, 0, 0.4, 10.3, 10.34, 'concreto', ZOC);

  // ---------- large upper window ----------
  ventana('frente', 0.45, 4.7, 4.95, 8.05, 0.2,
    {vidrio: VID, marco: MAR, grosor: 0.1, saliente: 0.09, nx: 4, ny: 2});

  // ---------- exito sign ----------
  const zs = 8.06;
  caja(5.3, 10.95, 4.85, 8.6, zs, 8.2, 'liso', AMA);
  for (let i = 1; i < 5; i++) jv('frente', 5.3 + i * 1.13, 4.85, 8.6, zs - 0.015, 0xc5a445);
  for (let j = 1; j < 3; j++) jh('frente', 5.3, 10.95, 4.85 + j * 1.25, zs - 0.015, 0xc5a445);
  aviso('frente', 5.85, 10.4, 5.85, 7.75, zs - 0.035, 'éxito', {fondo: AMA, tinta: 0x33302a});

  // ---------- easy sign ----------
  caja(11.05, 16.7, 4.85, 8.6, zs, 8.2, 'liso', ROJO);
  for (let i = 1; i < 5; i++) jv('frente', 11.05 + i * 1.13, 4.85, 8.6, zs - 0.015, 0xa52935);
  for (let j = 1; j < 3; j++) jh('frente', 11.05, 16.7, 4.85 + j * 1.25, zs - 0.015, 0xa52935);
  const cx = 13.87, cy = 6.95, N = 32, zr = zs - 0.04;
  for (let i = 0; i < N; i++) {
    const a = i * 2 * Math.PI / N, b = (i + 1) * 2 * Math.PI / N, r = 1.2, R = 1.32;
    cuad([cx + r * Math.cos(a), cy + r * Math.sin(a), zr],
         [cx + R * Math.cos(a), cy + R * Math.sin(a), zr],
         [cx + R * Math.cos(b), cy + R * Math.sin(b), zr],
         [cx + r * Math.cos(b), cy + r * Math.sin(b), zr], 'liso', BLANCO);
  }
  aviso('frente', cx - 0.95, cx + 0.95, 6.65, 7.4, zs - 0.035, 'easy', {fondo: ROJO, tinta: BLANCO});
  pano('frente', cx - 0.55, cx + 0.55, 6.38, 6.46, zs - 0.035, 'liso', BLANCO);
  aviso('frente', cx - 1.3, cx + 1.3, 5.0, 5.4, zs - 0.035, 'easy.com.co', {fondo: ROJO, tinta: 0xf2d25a});

  // ---------- Dollarcity sign and murals ----------
  caja(17.5, 23, 6.1, 8.15, 7.24, 7.35, 'liso', VERDE);
  aviso('frente', 17.65, 22.85, 6.3, 7.95, 7.215, 'Dollarcity', {fondo: VERDE, tinta: 0xe6c92f});
  ventana('frente', 17.5, 19.3, 4.5, 5.85, 7.35, {vidrio: VID, marco: 0xd8d8d4, nx: 2});
  caja(19.5, 21.1, 4.5, 5.85, 7.28, 7.35, 'liso', 0xb59a63);
  pano('frente', 19.7, 20.25, 4.65, 5.45, 7.265, 'liso', 0x6d8a4e);
  pano('frente', 20.35, 20.95, 4.75, 5.7, 7.265, 'liso', 0xe2cfa5);
  ventana('frente', 21.3, 23, 4.5, 5.85, 7.35, {vidrio: VID, marco: 0xd8d8d4, nx: 2});

  // ---------- low entrance canopy with coloured fascia ----------
  caja(0, 5, 3.65, 4.15, -0.8, 0.2, 'metal', BLANCO);
  caja(5, 17, 3.65, 4.15, 7.36, 8.2, 'metal', BLANCO);
  caja(17, 23.5, 3.65, 4.15, 7.31, 7.35, 'metal', BLANCO);
  aviso('frente', 0.4, 2.2, 3.74, 4.06, -0.825, 'ENTRADA', {fondo: 0x3c4144, tinta: BLANCO});
  aviso('frente', 2.8, 4.6, 3.74, 4.06, -0.825, 'éxito', {fondo: AMA, tinta: 0x33302a});
  aviso('frente', 6, 8.2, 3.74, 4.06, 7.335, 'easy', {fondo: ROJO, tinta: BLANCO});
  aviso('frente', 9.6, 11.8, 3.74, 4.06, 7.335, 'éxito', {fondo: AMA, tinta: 0x33302a});
  aviso('frente', 13.4, 15.8, 3.74, 4.06, 7.335, 'Dollarcity', {fondo: 0x3d7a45, tinta: BLANCO});
  for (const x of [0.12, 4.72]) caja(x, x + 0.16, 0, 3.65, -0.7, -0.54, 'metal', 0xc9cdcf);
  for (const x of [5.3, 9, 12.8, 16.6]) caja(x, x + 0.16, 0, 3.65, 7.45, 7.61, 'metal', 0xc9cdcf);

  // ---------- ground floor ----------
  ventana('frente', 0.45, 1.75, 0.4, 3.3, 0.2, {vidrio: VID, marco: MAR, ny: 2});
  ventana('frente', 1.95, 3.45, 0.02, 3.3, 0.12, {vidrio: 0x46545b, marco: 0xb8bdc0, grosor: 0.09, nx: 2});
  ventana('frente', 3.65, 4.7, 0.4, 3.3, 0.2, {vidrio: VID, marco: MAR, ny: 2});
  for (let i = 0; i < 4; i++) {
    const x = 5.5 + i * 2.85;
    if (i === 1 || i === 2) {
      ventana('frente', x, x + 2.5, 0.02, 3.3, 8.1, {vidrio: 0x46545b, marco: 0xb8bdc0, grosor: 0.09, nx: 4});
    } else {
      ventana('frente', x, x + 2.5, 0.5, 3.3, 8.2, {vidrio: VID, marco: MAR, nx: 2, ny: 2});
    }
  }
  ventana('frente', 17.5, 19.3, 0.45, 3.4, 7.35, {vidrio: VID, marco: MAR, nx: 2, ny: 2});
  ventana('frente', 19.5, 21.1, 0.02, 3.4, 7.31, {vidrio: 0x46545b, marco: 0xb8bdc0, grosor: 0.09, nx: 2});
  ventana('frente', 21.3, 23, 0.45, 3.4, 7.35, {vidrio: VID, marco: MAR, nx: 2, ny: 2});

  // ---------- back: service doors and high strip windows ----------
  caja(1.2, 3.8, 0, 3.2, 12.7, 12.76, 'metal', 0x7f868a);
  for (let j = 1; j < 8; j++) jh('fondo', 1.2, 3.8, j * 0.4, 12.775, 0x666d71);
  for (const x of [6.5, 12]) {
    caja(x, x + 3, 0, 3.2, 10.3, 10.36, 'metal', 0x7f868a);
    for (let j = 1; j < 8; j++) jh('fondo', x, x + 3, j * 0.4, 10.375, 0x666d71);
  }
  caja(19.5, 20.5, 0, 2.2, 10.3, 10.36, 'metal', 0x666d71);
  rejilla(6, 16, 7.9, 8.9, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 10.3, {vidrio: VID, marco: MAR});
  }, {margenX: 0.2, margenY: 0.05});
}
