export const medidas = { ancho: 9.3, fondo: 42.8, alto: 7.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 9.3, ZF = 5, ZB = 42.6;
  const NEGRO = 0x29282e, NEGRO2 = 0x201f25, JUNTA = 0x18171b;
  const GRIS = 0x9b9f9f, SOFITO = 0x4d5556, MURO = 0x8b8b87, PILAR = 0x77777a;
  const VID = 0x59666a, MARCO = 0xb9bdbd;

  // ---------- Main volumes ----------
  caja(0.1, W - 0.1, 0, 6.8, ZF, ZB, 'concreto', MURO);      // workshop hall
  caja(0, W, 3.6, 6.8, 0, ZF, 'liso', NEGRO);                // upper front band
  caja(0, 0.22, 0, 3.6, 0, ZF, 'liso', NEGRO);               // left pier
  caja(4.72, 5.16, 0, 3.6, 0, ZF, 'liso', NEGRO);            // central pier
  caja(7.12, W, 0, 3.6, 0, ZF, 'liso', NEGRO);               // blank right block

  // Piers slightly proud of the facade
  caja(4.72, 5.16, 0, 5.12, -0.06, 0, 'liso', NEGRO2);
  caja(7.12, 7.36, 0, 5.12, -0.06, 0, 'liso', NEGRO2);
  caja(W - 0.16, W, 0, 5.12, -0.06, 0, 'liso', NEGRO2);

  // ---------- Recessed service bays ----------
  const bahias = [[0.22, 4.72], [5.16, 7.12]];
  for (const [a, b] of bahias) {
    techo(a, b, 0, ZF, 0.02, 'concreto', 0x74797a);
    pano('frente', a, b, 0, 3.6, ZF - 0.02, 'liso', 0x77777b);
    // rolled-up shutter and its slats
    caja(a, b, 3.08, 3.6, 0.14, 0.3, 'metal', 0x35343a);
    for (let k = 0; k < 6; k++) {
      const y = 3.1 + k * 0.083;
      caja(a, b, y, y + 0.035, 0.09, 0.14, 'metal', 0x48474e);
    }
    // shutter guides
    caja(a, a + 0.07, 0, 3.1, 0.12, 0.26, 'metal', 0x3b3a40);
    caja(b - 0.07, b, 0, 3.1, 0.12, 0.26, 'metal', 0x3b3a40);
  }
  // Rear wall of the bays
  ventana('frente', 2.3, 4.5, 0.05, 2.6, ZF - 0.02, {vidrio: 0x25292d, marco: 0x3a3a3e, nx: 3});
  ventana('frente', 0.75, 1.75, 2.0, 2.65, ZF - 0.02, {vidrio: 0x1d2023, marco: 0x29292c});
  ventana('frente', 5.35, 6.35, 0.05, 2.9, ZF - 0.02, {vidrio: 0x1f2226, marco: 0x37373b, ny: 2});
  // light inner side wall of the second bay
  pano('izq', 0.4, ZF - 0.05, 0, 3.08, 7.1, 'liso', 0xb9bcbb);
  // painted floor markings
  techo(1.0, 1.1, 0.3, 4.2, 0.035, 'liso', 0xc3cacb);
  techo(3.85, 3.95, 0.3, 4.2, 0.035, 'liso', 0xc3cacb);
  techo(1.1, 3.85, 0.3, 0.4, 0.035, 'liso', 0xc3cacb);

  // ---------- High window strip ----------
  ventana('frente', 0.12, 4.66, 4.3, 5.08, 0, {vidrio: VID, marco: MARCO, grosor: 0.05, nx: 3});
  ventana('frente', 5.2, 7.08, 4.38, 5.08, 0, {vidrio: VID, marco: MARCO, grosor: 0.06});
  ventana('frente', 7.4, 9.1, 3.72, 5.02, 0, {vidrio: 0x505d57, marco: 0x77807c, grosor: 0.05, nx: 2, ny: 2});

  // ---------- Signs ----------
  caja(0, 4.25, 3.66, 4.5, -0.2, 0, 'liso', NEGRO2);
  aviso('frente', 0.65, 3.75, 3.84, 4.34, -0.215, 'Servicio Inmediato', {fondo: 0x201f25, tinta: 0xe6e8ea});
  aviso('frente', 7.4, 9.15, 5.4, 5.88, -0.02, 'Casa Toro', {fondo: 0x29282e, tinta: 0xd9dcde});

  // ---------- Cladding joints ----------
  for (const y of [5.3, 5.98]) {
    caja(0, W, y, y + 0.025, -0.012, 0, 'liso', JUNTA);
  }
  for (let i = 1; i < 14; i++) {
    const x = 7.36 + i * 0.127;
    caja(x, x + 0.025, 0.12, 3.62, -0.02, 0, 'liso', JUNTA);
  }
  caja(7.36, W - 0.16, 0, 0.12, -0.04, 0, 'liso', 0x3b3a3e);
  caja(7.36, W - 0.16, 3.62, 3.7, -0.05, 0, 'metal', 0x3a393f);

  // ---------- Large projecting eave ----------
  caja(0, W, 6.8, 7.12, 0, 6, 'liso', SOFITO);
  caja(0, W, 7.12, 7.4, -1.4, 6, 'metal', GRIS);
  // sloping soffit and its closed ends
  cuad([0, 6.4, 0], [W, 6.4, 0], [W, 7.1, -1.36], [0, 7.1, -1.36], 'liso', SOFITO);
  for (const x of [0.005, W - 0.005]) {
    cuad([x, 6.4, 0], [x, 7.1, -1.36], [x, 7.13, -1.36], [x, 7.13, 0], 'liso', SOFITO);
  }
  // fascia: thin light edge and panel joints
  caja(0, W, 7.35, 7.43, -1.44, -1.36, 'metal', 0xb9bcbc);
  for (const x of [2.32, 4.65, 6.98]) {
    caja(x, x + 0.02, 7.12, 7.35, -1.41, -1.4, 'liso', 0x707474);
  }

  // ---------- Hall roof: low metal gable ----------
  const xm = W / 2, yA = 6.8, yC = 7.5;
  const alt = x => yA + (yC - yA) * (1 - Math.abs(x - xm) / xm);
  cuad([0, yA, 6], [0, yA, ZB], [xm, yC, ZB], [xm, yC, 6], 'metal', 0x858b8d);
  cuad([xm, yC, 6], [xm, yC, ZB], [W, yA, ZB], [W, yA, 6], 'metal', 0x7d8385);
  for (const z of [6, ZB]) {
    cuad([0, yA, z], [W, yA, z], [xm + 0.03, yC, z], [xm - 0.03, yC, z], 'concreto', MURO);
  }
  // sheet seams
  for (let z = 7; z < ZB; z += 1.2) {
    const h = 0.018;
    cuad([0.05, alt(0.05) + h, z], [0.05, alt(0.05) + h, z + 0.06], [xm, yC + h, z + 0.06], [xm, yC + h, z], 'metal', 0x6c7274);
    cuad([xm, yC + h, z], [xm, yC + h, z + 0.06], [W - 0.05, alt(W - 0.05) + h, z + 0.06], [W - 0.05, alt(W - 0.05) + h, z], 'metal', 0x6c7274);
  }
  // translucent skylights
  for (let z = 10; z < 39; z += 7) {
    for (const [a, b] of [[1.1, 3.5], [5.8, 8.2]]) {
      const h = 0.03;
      cuad([a, alt(a) + h, z], [a, alt(a) + h, z + 1.1], [b, alt(b) + h, z + 1.1], [b, alt(b) + h, z], 'vidrio', 0xa9b9bc);
    }
  }
  // ridge ventilator
  caja(xm - 0.3, xm + 0.3, 7.35, 7.72, 12, 37, 'metal', 0x747a7c);
  caja(xm - 0.42, xm + 0.42, 7.72, 7.8, 11.9, 37.1, 'metal', 0x92989a);

  // ---------- Party walls: pilasters and beams ----------
  for (let i = 0; i <= 7; i++) {
    const z = ZF + 0.02 + i * 5.31;
    caja(0, 0.1, 0, 6.8, z, z + 0.35, 'concreto', PILAR);
    caja(W - 0.1, W, 0, 6.8, z, z + 0.35, 'concreto', PILAR);
  }
  for (const y of [3.35, 6.55]) {
    caja(0.02, 0.1, y, y + 0.25, ZF, ZB, 'concreto', PILAR);
    caja(W - 0.1, W - 0.02, y, y + 0.25, ZF, ZB, 'concreto', PILAR);
  }

  // ---------- Rear facade ----------
  rejilla(0.5, 8.8, 4.3, 5.4, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: VID, marco: 0x55585a, nx: 2});
  }, {margenX: 0.2, margenY: 0.05});
  caja(3.0, 6.3, 0, 3.3, ZB, ZB + 0.06, 'metal', 0x4a4b50);
  for (let k = 1; k < 11; k++) {
    caja(3.0, 6.3, k * 0.3, k * 0.3 + 0.04, ZB + 0.06, ZB + 0.09, 'metal', 0x36373b);
  }
  caja(7.3, 8.2, 0, 2.1, ZB, ZB + 0.05, 'metal', 0x3c3d42);
}
