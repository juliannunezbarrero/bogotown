export const medidas = { ancho: 35.1, fondo: 9.5, alto: 6.8 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe6e8ea, BLANCO2 = 0xd6d9db, CONC = 0x8d8a80, CONC2 = 0x77746b;
  const LAMA = 0x8d9aa6, LAMA2 = 0x6f7c88, OSCURO = 0x3c4650, PISO = 0x85857f;
  const F = 0.15;   // main facade wall plane
  const B = 9.4;    // back wall plane
  const R = 35.0;   // right wall plane

  // ---------- left closed wing: long blank white wall ----------
  caja(0.1, 12, 0, 4.4, F, B, 'liso', BLANCO);
  caja(0.1, 12, 4.4, 4.6, F, F + 0.25, 'liso', BLANCO);
  caja(0.1, 0.35, 4.4, 4.6, F + 0.25, B, 'liso', BLANCO);
  techo(0.35, 12, F + 0.25, B, 4.42, 'concreto', PISO);
  // set-back raised concrete strip behind the parapet
  caja(0.5, 12, 4.4, 5.2, 5.2, B, 'concreto', CONC);
  caja(0.4, 12, 5.2, 5.3, 5.1, B, 'concreto', CONC2);
  for (let i = 1; i < 5; i++) {
    const x = 0.5 + i * 2.3;
    caja(x, x + 0.18, 4.4, 5.2, 5.12, 5.2, 'concreto', CONC2);
  }
  caja(1.2, 2.2, 4.4, 5.1, 2.2, 3.2, 'metal', 0xc4c8ca);

  // ---------- open equipment yards behind the louvres ----------
  caja(12, 33.2, 0, 0.3, F + 0.1, B, 'concreto', PISO);
  caja(12, 33.2, 0, 4.4, B - 0.25, B, 'liso', BLANCO2);
  caja(12, 33.2, 4.4, 5.3, B - 0.25, B, 'concreto', CONC);

  // white base, pillars and end pier
  caja(12, 33.2, 0, 1.0, F, F + 0.3, 'liso', BLANCO);
  caja(11.9, 12.4, 0, 4.7, F - 0.05, F + 0.45, 'liso', BLANCO);
  caja(20.7, 22.3, 0, 4.8, F - 0.07, F + 0.55, 'liso', BLANCO);
  caja(20.65, 22.35, 4.8, 4.88, F - 0.1, F + 0.6, 'liso', BLANCO2);

  // louvred bays: glass-dark backing, frame, posts and slats
  const bahia = (a, b, n) => {
    pano('frente', a, b, 1.0, 4.35, F + 0.2, 'vidrio', OSCURO);
    pano('fondo', a, b, 1.0, 4.35, F + 0.22, 'metal', LAMA2);
    caja(a, b, 4.3, 4.42, F + 0.02, F + 0.24, 'metal', LAMA);
    caja(a, b, 1.0, 1.08, F + 0.02, F + 0.24, 'metal', LAMA);
    const paso = (b - a) / n;
    for (let i = 0; i <= n; i++) {
      const c = Math.min(b - 0.05, Math.max(a + 0.05, a + i * paso));
      caja(c - 0.05, c + 0.05, 1.0, 4.4, F, F + 0.22, 'metal', LAMA2);
    }
    const filas = 18;
    for (let j = 0; j < filas; j++) {
      const y = 1.14 + j * (3.12 / filas);
      caja(a, b, y, y + 0.09, F + 0.04, F + 0.2, 'metal', LAMA);
    }
  };
  bahia(12.4, 20.7, 4);
  bahia(22.3, 32.6, 5);

  // tall concrete fire walls, perpendicular to the facade
  const muro = (x) => {
    caja(x, x + 0.35, 0, 6.2, F + 0.45, B, 'concreto', CONC);
    caja(x - 0.03, x + 0.38, 6.2, 6.3, F + 0.42, B, 'concreto', CONC2);
    for (let k = 0; k < 4; k++) {
      const z = 1.9 + k * 1.95;
      caja(x + 0.35, x + 0.41, 0.3, 6.2, z, z + 0.16, 'concreto', CONC2);
    }
  };
  muro(12.0);
  muro(21.6);

  // equipment (transformers) showing above the louvres
  const equipo = (cx) => {
    caja(cx - 1.5, cx + 1.5, 0.3, 3.7, 3.2, 6.2, 'metal', 0x8b9296);
    for (let i = 0; i < 7; i++) {
      const x = cx - 1.35 + i * 0.42;
      caja(x, x + 0.12, 0.7, 3.4, 2.8, 3.2, 'metal', 0x7b8387);
    }
    caja(cx - 0.9, cx + 0.9, 3.7, 4.2, 4.2, 5.2, 'metal', 0x8b9296);
    caja(cx - 1.2, cx + 1.2, 4.2, 4.95, 4.3, 5.1, 'metal', 0x9ba2a5);
    for (let i = 0; i < 3; i++) {
      const x = cx - 0.9 + i * 0.8;
      caja(x, x + 0.16, 3.7, 4.6, 3.5, 3.66, 'liso', 0x6b4a3c);
    }
  };
  equipo(17.2);
  equipo(27.6);

  // ---------- right end: corner pier, side wall and tall white volume ----------
  caja(32.6, R, 0, 4.7, F, B, 'liso', BLANCO);
  caja(32.6, R, 4.7, 4.78, F, 1.7, 'liso', BLANCO2);
  caja(33.0, 34.75, 4.7, 6.7, 1.7, B, 'liso', BLANCO);
  caja(32.95, 34.8, 6.7, 6.8, 1.65, B, 'liso', BLANCO2);
  techo(33.2, 34.6, 1.9, B - 0.2, 6.8, 'concreto', PISO);
  // projecting flat roof slab toward the rear of the side facade
  caja(32.4, 35.1, 5.5, 5.8, 6.6, 9.5, 'concreto', 0xa5a59f);
  caja(34.75, 35.0, 4.7, 5.5, 8.9, B, 'liso', BLANCO2);

  // side facade: small plaque and joints
  caja(R, R + 0.05, 2.1, 2.6, 1.3, 1.9, 'metal', 0x8f9698);
  pano('der', 1.36, 1.84, 2.16, 2.54, R + 0.06, 'liso', 0xc9cdcf);
  caja(R, R + 0.03, 0, 0.18, F, B, 'concreto', 0xa9aaa6);

  // ---------- grey plinth along the main facade ----------
  caja(0.1, R, 0, 0.16, F - 0.04, F, 'concreto', 0xa9aaa6);

  // ---------- back: service doors and high vents ----------
  caja(4.8, 6.6, 0, 2.5, B, B + 0.05, 'metal', LAMA2);
  caja(5.67, 5.73, 0, 2.5, B + 0.05, B + 0.08, 'metal', OSCURO);
  for (const x of [1.6, 8.6]) {
    caja(x, x + 1.6, 2.9, 3.7, B, B + 0.03, 'metal', OSCURO);
    for (let j = 0; j < 5; j++) {
      caja(x, x + 1.6, 2.95 + j * 0.15, 3.03 + j * 0.15, B + 0.03, B + 0.08, 'metal', LAMA);
    }
  }
  for (let i = 0; i < 6; i++) {
    const x = 13.5 + i * 3.6;
    caja(x, x + 0.25, 0, 5.3, B, B + 0.08, 'concreto', CONC);
  }
}
