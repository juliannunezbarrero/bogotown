export const medidas = { ancho: 6, fondo: 6, alto: 7.05 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ROJO = 0x64211f, ROJO_OSC = 0x4a1a1a, ROJO_CLARO = 0x742b27;
  const BLANCO = 0xd9dce0, LAMA = 0xb4b9c0, AZUL = 0x1f4f9c;
  const GRIS = 0x8f8a84, LADRILLO = 0xa3664a;

  // ---------- Massing ----------
  caja(0, 6, 0, 6.35, 0.25, 6, 'concreto', GRIS);
  // front wall: upper blind facade and ground floor piers
  caja(0, 6, 2.85, 6.95, 0, 0.25, 'liso', ROJO);
  caja(0, 0.15, 0, 2.85, 0, 0.25, 'liso', ROJO);
  caja(3.3, 3.65, 0, 2.85, 0, 0.25, 'liso', ROJO_OSC);
  caja(5.83, 6, 0, 2.85, 0, 0.25, 'liso', ROJO);
  // painted plinths and thresholds
  caja(3.28, 3.67, 0, 0.3, -0.03, 0, 'liso', 0x3a1717);
  caja(0.15, 3.3, 0, 0.07, 0, 0.25, 'concreto', 0x8b8782);
  caja(3.65, 5.83, 0, 0.07, 0, 0.25, 'concreto', 0x8b8782);

  // ledge between ground floor and upper facade
  caja(0, 6, 3.12, 3.27, -0.12, 0, 'liso', ROJO_CLARO);
  caja(0, 6, 3.05, 3.12, -0.06, 0, 'liso', ROJO_OSC);
  // top coping
  caja(0, 6, 6.95, 7.05, -0.06, 0.3, 'liso', ROJO_CLARO);
  caja(0, 6, 6.72, 6.78, -0.03, 0, 'liso', ROJO_OSC);

  // ---------- Roof ----------
  caja(0, 0.15, 6.35, 6.8, 0.25, 6, 'ladrillo', LADRILLO);
  caja(5.85, 6, 6.35, 6.8, 0.25, 6, 'ladrillo', LADRILLO);
  caja(0.15, 5.85, 6.35, 6.5, 5.85, 6, 'concreto', GRIS);
  inclinado(0.15, 5.85, 6.68, 0.25, 6.4, 5.85, 'metal', 0x8d9296);
  for (let i = 1; i < 12; i++) {
    const x = 0.15 + i * 5.7 / 12;
    inclinado(x - 0.03, x + 0.03, 6.71, 0.25, 6.43, 5.85, 'metal', 0x74797d);
  }

  // ---------- Large faded glass-like sign panel ----------
  ventana('frente', 0.2, 5.0, 4.62, 6.45, 0, {
    vidrio: 0x8d7f7e, marco: 0x8f7d7b, grosor: 0.05, saliente: 0.05
  });
  const FP = 0x857371, TP = 0xe9e6e0;
  aviso('frente', 0.35, 4.85, 5.95, 6.38, -0.07, 'VIDRIOS & ESPEJOS', {fondo: FP, tinta: TP});
  aviso('frente', 0.6, 4.6, 5.6, 5.88, -0.07, 'DIVISIONES PARA BAÑO', {fondo: FP, tinta: 0xe3d9b0});
  aviso('frente', 0.45, 4.7, 5.22, 5.5, -0.07, 'VENTANERIA EN ALUMINIO', {fondo: FP, tinta: 0xe3d9b0});
  aviso('frente', 0.3, 4.85, 4.7, 5.12, -0.07, 'DOMICILIOS 6263418', {fondo: FP, tinta: TP});

  // ---------- Yellow banner ----------
  const AM = 0xe9d331;
  caja(0.06, 3.95, 3.68, 4.58, -0.04, 0, 'liso', AM);
  aviso('frente', 0.08, 3.93, 4.29, 4.56, -0.055, 'MEGAVIDRIOS Y ESPEJOS', {fondo: AM, tinta: 0x26221c});
  aviso('frente', 0.08, 3.93, 3.98, 4.29, -0.055, 'NOS TRASLADAMOS', {fondo: AM, tinta: 0xc9301f});
  aviso('frente', 0.08, 3.93, 3.7, 3.98, -0.055, 'Calle 143 No. 50-56  305 827 9917', {fondo: AM, tinta: 0x26221c});

  // ---------- Roller shutters ----------
  function persiana(a0, a1) {
    pano('frente', a0, a1, 0.07, 2.85, 0.235, 'metal', BLANCO);
    for (let y = 0.2; y < 2.7; y += 0.125) {
      pano('frente', a0, a1, y, y + 0.02, 0.225, 'metal', LAMA);
    }
    caja(a0, a1, 0.07, 0.16, 0.17, 0.25, 'metal', 0x9298a0);
    caja(a0, a0 + 0.06, 0.07, 2.85, 0.13, 0.25, 'metal', 0x858a92);
    caja(a1 - 0.06, a1, 0.07, 2.85, 0.13, 0.25, 'metal', 0x858a92);
    caja(a0, a1, 2.73, 2.85, 0.1, 0.25, 'liso', ROJO_OSC);
  }
  persiana(0.15, 3.3);
  persiana(3.65, 5.83);

  // left shutter: two columns of repeated lettering
  rejilla(0.25, 2.35, 0.25, 2.68, 2, 5, (a0, a1, y0, y1) => {
    const m = (y0 + y1) / 2;
    aviso('frente', a0, a1, m, y1, 0.21, 'DIVISIONES', {fondo: BLANCO, tinta: AZUL});
    aviso('frente', a0, a1, y0, m, 0.21, 'PARA BAÑO', {fondo: BLANCO, tinta: AZUL});
  }, {margenX: 0.05, margenY: 0.045});

  // third column: the same lettering painted diagonally
  const c = Math.cos(0.8), s = Math.sin(0.8);
  for (let r = 0; r < 4; r++) {
    for (let l = 0; l < 2; l++) {
      const n = l === 0 ? 10 : 8;
      const ox = 2.42 + l * 0.13, oy = 0.42 + r * 0.55 - l * 0.13;
      for (let k = 0; k < n; k++) {
        const u0 = k * 0.092, u1 = u0 + 0.066, h = 0.12;
        const P = (u, v) => [ox + u * c - v * s, oy + u * s + v * c, 0.21];
        cuad(P(u0, 0), P(u1, 0), P(u1, h), P(u0, h), 'liso', AZUL);
      }
    }
  }

  // right shutter: stacked rows
  for (let r = 0; r < 7; r++) {
    const y = 0.3 + r * 0.335;
    aviso('frente', 3.78, 5.7, y, y + 0.26, 0.21, 'FERRELECTRICOS', {fondo: BLANCO, tinta: 0x2b5fae});
  }

  // posters on the central pier
  pano('frente', 3.36, 3.59, 1.25, 1.65, -0.012, 'liso', 0x8f8583);
  pano('frente', 3.38, 3.57, 0.8, 1.15, -0.012, 'liso', 0x77605e);

  // ---------- Party walls ----------
  pano('izq', 0.25, 6, 3.3, 6.35, -0 + 0.0, 'ladrillo', LADRILLO);
  pano('der', 0.25, 6, 3.3, 6.35, 6, 'ladrillo', LADRILLO);

  // ---------- Back ----------
  ventana('fondo', 0.7, 2.4, 4.2, 5.5, 6, {vidrio: 0x53636c, marco: 0xb8bbbd, nx: 2, ny: 1, saliente: 0});
  ventana('fondo', 3.6, 5.3, 4.2, 5.5, 6, {vidrio: 0x53636c, marco: 0xb8bbbd, nx: 2, ny: 1, saliente: 0});
  ventana('fondo', 3.6, 5.3, 1.1, 2.3, 6, {vidrio: 0x53636c, marco: 0xb8bbbd, nx: 2, ny: 1, saliente: 0});
  pano('fondo', 1.0, 1.95, 0, 2.15, 6, 'metal', 0x5b5f63);
}
