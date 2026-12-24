export const medidas = { ancho: 10, fondo: 34.2, alto: 16.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const FIN = 0x82462f, FINL = 0x92543b, WALL = 0x65301f, WALL2 = 0x54271b, JUNTA = 0x3a1a13;
  const BLANCO = 0xe4e3e0, MARCO = 0x2a2422, GRIS = 0x8f8a84;
  const L = 0.06, R = 9.94, B = 34.1;
  const yB = 3.8, yR = 14.9, yP = 15.5;

  // ---- Main volumes ----
  caja(L, R, 0, yB, 0.8, B, 'concreto', 0xb5b1aa);           // recessed ground floor
  caja(L, R, yB, yR, 0.3, 14, 'metal', WALL);                // front body, weathered steel
  caja(L, R, yB, yR, 14, B, 'concreto', 0x9b8f86);           // rear body

  // ---- Facade frame: spandrels and piers, windows are recessed between them ----
  const bandas = [[3.8, 4.6], [7.3, 8.2], [10.7, 11.5], [13.9, yP]];
  for (const [a, b] of bandas) caja(L, R, a, b, 0, 0.3, 'metal', WALL);
  const pisos = [[4.6, 7.3, 0x34383a], [8.2, 10.7, 0x465056], [11.5, 13.9, 0x8d979b]];
  for (const [a, b, v] of pisos) {
    caja(L, 0.22, a, b, 0, 0.3, 'metal', WALL);
    caja(8.66, 9.4, a, b, 0, 0.3, 'metal', WALL);
    ventana('frente', 0.22, 8.66, a, b, 0.3, {vidrio: v, marco: MARCO, grosor: 0.08, saliente: 0.08, nx: 6, ny: 1});
    ventana('frente', 9.4, R, a, b, 0.3, {vidrio: v, marco: MARCO, grosor: 0.06, saliente: 0.08, nx: 1, ny: 1});
  }
  // Panel joints of the cladding
  for (const y of [4.55, 7.72, 11.1, 14.62]) pano('frente', L, R, y, y + 0.03, -0.006, 'liso', JUNTA);
  for (const x of [8.68, 9.02, 9.37]) pano('frente', x, x + 0.02, yB, yP, -0.008, 'liso', JUNTA);
  for (const x of [1.63, 3.04, 4.44, 5.85, 7.26]) {
    for (const [a, b] of bandas) pano('frente', x, x + 0.02, a, b, -0.008, 'liso', JUNTA);
  }

  // ---- Vertical fins with slanted tips ----
  const zf = -0.42;
  for (let i = 0; i < 31; i++) {
    const x0 = 0.01 + i * 0.33, x1 = x0 + 0.07;
    const c = i % 3 === 1 ? FINL : FIN;
    caja(x0, x1, 3.76, yP, zf, 0, 'metal', c);
    cuad([x0, yP, 0], [x0, yP, zf], [x0, 16.1, zf], [x0, 15.56, 0], 'metal', c);
    cuad([x1, yP, 0], [x1, yP, zf], [x1, 16.1, zf], [x1, 15.56, 0], 'metal', c);
    cuad([x0, yP, zf], [x1, yP, zf], [x1, 16.1, zf], [x0, 16.1, zf], 'metal', c);
    cuad([x0, 16.1, zf], [x1, 16.1, zf], [x1, 15.56, 0], [x0, 15.56, 0], 'metal', c);
  }

  // ---- Ground floor ----
  caja(L, R, 3.62, yB, 0.02, 0.8, 'metal', WALL2);           // soffit under the overhang
  caja(8.66, 9.46, 0, 3.62, 0.08, 0.8, 'liso', BLANCO);      // white column
  caja(L, 8.66, 0, 0.1, 0.62, 0.8, 'concreto', GRIS);        // threshold
  caja(9.46, R, 0, 0.35, 0.5, 0.8, 'liso', BLANCO);
  ventana('frente', L, 2.3, 0.1, 3.62, 0.8, {vidrio: 0x3a3532, marco: 0x77736e, grosor: 0.05, nx: 2, ny: 1});
  ventana('frente', 2.3, 5.5, 0.1, 3.62, 0.8, {vidrio: 0x2f2b2a, marco: 0x77736e, grosor: 0.05, nx: 3, ny: 1});
  ventana('frente', 5.5, 8.66, 0.1, 3.62, 0.8, {vidrio: 0x3a3532, marco: 0x77736e, grosor: 0.05, nx: 2, ny: 1});
  ventana('frente', 9.46, R, 0.35, 3.62, 0.8, {vidrio: 0x3a3532, marco: MARCO, grosor: 0.05, nx: 1, ny: 1});
  // Steel posts and entrance door handles
  for (const x of [2.25, 7.55]) caja(x, x + 0.12, 0, 3.62, 0.5, 0.64, 'metal', 0xaaa7a2);
  for (const x of [3.75, 3.98]) caja(x, x + 0.04, 0.9, 1.9, 0.68, 0.8, 'metal', 0xc4c2be);
  // White vertical sale sign beside the column
  caja(7.82, 8.5, 0.08, 2.95, 0.6, 0.8, 'liso', 0xf0f0ed);
  const letras = 'REBAJAS';
  for (let i = 0; i < 7; i++) {
    const y1 = 2.82 - i * 0.36;
    aviso('frente', 7.98, 8.34, y1 - 0.34, y1, 0.59, letras[i], {fondo: 0xf0f0ed, tinta: 0x4b4b4b});
  }

  // ---- Blank side walls with panel joints ----
  for (const [cara, p] of [['izq', L - 0.01], ['der', R + 0.01]]) {
    for (const y of [4.6, 7.72, 11.1, 14.6]) pano(cara, 0.3, 14, y, y + 0.03, p, 'liso', JUNTA);
    for (let z = 2; z < 14; z += 2) pano(cara, z, z + 0.03, yB, yR, p, 'liso', JUNTA);
    for (const y of [3.8, 7.4, 11]) pano(cara, 14, B, y, y + 0.22, p, 'concreto', 0x857b73);
    for (let z = 14; z < 34; z += 5) pano(cara, z, z + 0.3, 0, yR, p, 'concreto', 0x857b73);
  }

  // ---- Back facade ----
  for (const [a, b] of pisos) {
    rejilla(0.7, 9.3, a + 0.3, b - 0.1, 4, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, B, {vidrio: 0x4b555b, marco: MARCO, nx: 2, ny: 1});
    }, {margenX: 0.2, margenY: 0});
  }
  for (const y of [3.8, 7.4, 11]) pano('fondo', L, R, y, y + 0.22, B + 0.01, 'concreto', 0x857b73);
  pano('fondo', 1, 4.2, 0, 3.1, B + 0.02, 'metal', 0x6d6f70);
  for (let y = 0.4; y < 3; y += 0.4) pano('fondo', 1, 4.2, y, y + 0.03, B + 0.03, 'metal', 0x4d4f50);
  pano('fondo', 5.6, 6.6, 0, 2.2, B + 0.02, 'metal', 0x54271b);
  ventana('fondo', 7.2, 9.2, 1.4, 2.7, B, {vidrio: 0x4b555b, marco: MARCO, nx: 2, ny: 1});

  // ---- Roof: parapets, stair core, skylights, equipment ----
  techo(L + 0.2, R - 0.2, 0.3, B - 0.2, yR + 0.02, 'concreto', 0x8c8984);
  caja(L, L + 0.2, yR, yP, 0.3, B, 'metal', WALL);
  caja(R - 0.2, R, yR, yP, 0.3, B, 'metal', WALL);
  caja(L + 0.2, R - 0.2, yR, yP, B - 0.2, B, 'concreto', 0x9b8f86);
  caja(6.2, 9.5, yR, 16.05, 24, 29, 'concreto', 0xa29d96);
  for (const z of [7, 11, 15]) {
    caja(3, 7, yR, 15.2, z, z + 2.2, 'metal', 0x777777);
    techo(3.12, 6.88, z + 0.12, z + 2.08, 15.22, 'vidrio', 0x6d7f88);
  }
  for (const z of [20, 22.4, 24.8]) {
    caja(1.4, 3.4, yR, 15.9, z, z + 1.6, 'metal', 0xb3b5b4);
    techo(1.7, 3.1, z + 0.2, z + 1.4, 15.92, 'metal', 0x444647);
  }
  caja(2.2, 2.6, yR, 15.3, 17.5, 20, 'metal', 0xa5a7a6);
}
