export const medidas = { ancho: 6, fondo: 14.5, alto: 6.35 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd9d6cd, ROJO = 0x8f3a30, ROJO2 = 0x7a3029;
  const REJA = 0x2b2e31, REJA2 = 0x45494c, TEJA = 0xb9b7b0, TEJA2 = 0x9c9992;
  const VID = 0x39454c, MARCO = 0xe6e4de, ZOC = 0x77726a;

  // ---- Volumes ----
  caja(0, 6, 0, 2.75, 0.3, 4.2, 'liso', BLANCO);        // front garage body
  caja(0, 6, 0, 5.5, 4.2, 13, 'liso', BLANCO);          // two-storey body, set back
  caja(0, 6, 0, 2.6, 13, 14.5, 'liso', 0xc9c5bb);       // rear service room
  caja(0, 6, 2.6, 2.7, 13, 14.5, 'concreto', TEJA2);

  // ---- Ground floor: red pillars, lintel and plinth ----
  const pil = [[0, 0.32], [2.84, 3.16], [5.68, 6]];
  for (const [a, b] of pil) {
    caja(a, b, 0, 2.4, 0, 0.3, 'ladrillo', ROJO);
    caja(a, b, 0, 0.25, -0.03, 0, 'concreto', ZOC);
  }
  caja(0, 6, 2.4, 2.75, 0, 0.3, 'liso', ROJO);
  caja(0, 6, 2.36, 2.42, -0.04, 0.02, 'liso', BLANCO);

  // ---- Dark grille gates, recessed between the pillars ----
  const porton = (a0, a1, puerta) => {
    pano('frente', a0, a1, 0, 2.4, 0.29, 'metal', REJA);
    const n = 4, w = (a1 - a0) / n;
    for (let i = 0; i < n; i++) {
      const x0 = a0 + i * w, x1 = x0 + w;
      ventana('frente', x0 + 0.04, x1 - 0.04, 0.85, 1.95, 0.28,
        { vidrio: VID, marco: REJA2, grosor: 0.05, saliente: 0.04 });
      pano('frente', x0 + 0.07, x1 - 0.07, 0.12, 0.75, 0.275, 'metal', REJA2);
      for (let k = 1; k < 4; k++) {
        const x = x0 + k * w / 4;
        caja(x - 0.012, x + 0.012, 0.08, 2.32, 0.2, 0.225, 'metal', REJA2);
      }
      caja(x0, x0 + 0.05, 0, 2.4, 0.18, 0.3, 'metal', REJA);
    }
    caja(a1 - 0.05, a1, 0, 2.4, 0.18, 0.3, 'metal', REJA);
    for (const y of [0.04, 0.8, 1.98, 2.32])
      caja(a0, a1, y, y + 0.06, 0.18, 0.3, 'metal', REJA);
    if (puerta) {
      const xm = a0 + w;
      caja(xm + 0.07, xm + 0.15, 1.0, 1.16, 0.14, 0.2, 'metal', 0xa8a8a4);
    }
  };
  porton(0.32, 2.84, true);
  porton(3.16, 5.68, false);

  // ---- Light corrugated lean-to roof over the garage ----
  const yA = 2.78, yB = 3.45, zA = -0.4, zB = 4.2;
  inclinado(0, 6, yA, zA, yB, zB, 'metal', TEJA);
  cuad([0, yA - 0.06, zA], [6, yA - 0.06, zA], [6, 2.72, 0.02], [0, 2.72, 0.02], 'liso', BLANCO);
  caja(0, 6, yA - 0.1, yA, zA, zA + 0.06, 'metal', 0xd0cec7);
  for (const x of [0, 6])
    cuad([x, 2.7, zA], [x, yA, zA], [x, yB, zB], [x, 2.7, zB], 'liso', BLANCO);
  for (let i = 0; i <= 20; i++) {
    const x = 0.02 + i * 5.9 / 20;
    cuad([x, yA + 0.025, zA], [x + 0.06, yA + 0.025, zA],
         [x + 0.06, yB + 0.025, zB], [x, yB + 0.025, zB], 'metal', TEJA2);
  }

  // ---- Upper floor, main facade ----
  for (const [a, b] of [[0.6, 2.6], [3.4, 5.4]]) {
    ventana('frente', a, b, 3.95, 5.05, 4.2, { vidrio: VID, marco: MARCO, nx: 3, ny: 1 });
    caja(a - 0.08, b + 0.08, 3.84, 3.94, 4.08, 4.2, 'concreto', 0xb5b0a5);
  }
  caja(0, 0.2, 3.3, 5.5, 4.12, 4.2, 'ladrillo', ROJO);
  caja(5.8, 6, 3.3, 5.5, 4.12, 4.2, 'ladrillo', ROJO);
  caja(0, 6, 5.3, 5.5, 4.08, 4.2, 'liso', ROJO2);

  // ---- Main pitched roof ----
  const yE = 5.52, yC = 6.3, z0 = 3.8, zc = 8.6, z1 = 13.4;
  cuad([0, yE, z0], [6, yE, z0], [6, yC, zc], [0, yC, zc], 'liso', TEJA2);
  cuad([0, yE, z1], [6, yE, z1], [6, yC, zc], [0, yC, zc], 'liso', TEJA2);
  for (const x of [0, 6])
    cuad([x, 5.46, z0], [x, yC, zc], [x, 5.46, z1], [x, 5.46, zc], 'liso', BLANCO);
  caja(0, 6, 5.42, 5.52, z0, 4.22, 'liso', BLANCO);
  caja(0, 6, 5.42, 5.52, 12.98, z1, 'liso', BLANCO);
  caja(0, 6, 6.24, 6.35, zc - 0.12, zc + 0.12, 'liso', 0x85817a);
  for (let i = 0; i <= 14; i++) {
    const x = 0.02 + i * 5.9 / 14;
    cuad([x, yE + 0.025, z0], [x + 0.06, yE + 0.025, z0],
         [x + 0.06, yC + 0.025, zc], [x, yC + 0.025, zc], 'liso', TEJA);
    cuad([x, yE + 0.025, z1], [x + 0.06, yE + 0.025, z1],
         [x + 0.06, yC + 0.025, zc], [x, yC + 0.025, zc], 'liso', TEJA);
  }

  // ---- Back ----
  ventana('fondo', 0.7, 2.4, 3.7, 4.9, 13, { vidrio: VID, marco: MARCO, nx: 2, ny: 1 });
  ventana('fondo', 3.6, 5.3, 3.7, 4.9, 13, { vidrio: VID, marco: MARCO, nx: 2, ny: 1 });
  ventana('fondo', 3.4, 5.0, 1.0, 2.0, 14.44, { vidrio: VID, marco: MARCO, nx: 2, ny: 1, saliente: 0.06 });
  pano('fondo', 1.0, 1.9, 0, 2.1, 14.5, 'metal', 0x6b6f70);

  // ---- Side party walls: blank, with a floor band ----
  pano('izq', 4.2, 13, 2.75, 2.95, 0, 'concreto', 0xb5b0a5);
  pano('der', 4.2, 13, 2.75, 2.95, 6, 'concreto', 0xb5b0a5);
}
