export const medidas = { ancho: 10.8, fondo: 25.5, alto: 8.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x242427, NEGRO2 = 0x1b1b1e, GRIS = 0xa9a69e, BLANCO = 0xd9d9d6;
  const ROJO = 0xb5323c, AZUL = 0x3a3b5e, MARCO = 0x6d6048, TINTA = 0xf2f0ee;

  // ---------- massing ----------
  caja(0, 10.8, 0, 6.6, 7, 25.5, 'concreto', GRIS);            // rear workshop
  caja(0, 10.8, 3.0, 6.6, 0.3, 7, 'concreto', GRIS);           // upper floor
  caja(0, 0.3, 0, 3.0, 0.3, 7, 'concreto', GRIS);              // garage side walls
  caja(10.5, 10.8, 0, 3.0, 0.3, 7, 'concreto', GRIS);
  caja(0.3, 10.5, 0, 0.04, 0, 7, 'concreto', 0x77756f);        // garage floor
  caja(1.0, 9.8, 3.0, 7.9, 0, 0.3, 'liso', NEGRO);             // front wall

  // projecting end piers
  caja(0.05, 1.0, 0, 8.5, -0.9, 0.3, 'liso', NEGRO);
  caja(0, 0.05, 0, 8.5, -0.9, 0.3, 'liso', BLANCO);
  caja(9.8, 10.8, 0, 8.1, -0.9, 0.3, 'liso', NEGRO);

  // fascias above and below the graphic window band
  caja(1.0, 9.8, 3.0, 4.0, -0.15, 0, 'liso', NEGRO);
  caja(1.0, 9.8, 6.1, 7.9, -0.15, 0, 'liso', NEGRO);
  caja(1.0, 9.8, 3.0, 3.1, -0.19, -0.15, 'liso', NEGRO2);
  caja(1.0, 9.8, 3.93, 4.0, -0.2, -0.15, 'metal', 0x3a3a3d);
  caja(1.0, 9.8, 7.84, 7.9, -0.19, -0.15, 'metal', 0x38383b);

  // ---------- graphic window band ----------
  const w = 1.76, y0 = 4.0, y1 = 6.1, ty = 4.38;
  const vid = [0x59645f, ROJO, AZUL, ROJO, 0x7d878c];
  for (let i = 0; i < 5; i++) {
    const a = 1.0 + i * w, b = a + w;
    ventana('frente', a, b, ty, y1, 0, {vidrio: vid[i], marco: MARCO, grosor: 0.05, saliente: 0.06, nx: i === 0 ? 2 : 1, ny: 1});
    ventana('frente', a, b, y0, ty, 0, {vidrio: vid[i], marco: MARCO, grosor: 0.04, saliente: 0.06, nx: i === 0 ? 2 : 1, ny: 1});
  }
  const q = (pts, z, c) => cuad(
    [pts[0], pts[1], z], [pts[2], pts[3], z], [pts[4], pts[5], z], [pts[6], pts[7], z], 'liso', c);

  // panel 1: mechanic's arms photograph
  q([1.06, 4.45, 1.5, 4.45, 1.42, 5.95, 1.06, 5.9], -0.02, 0x3c4a45);
  q([1.95, 4.95, 2.7, 4.6, 2.7, 6.03, 2.1, 6.03], -0.02, 0xc9cccb);
  q([1.1, 5.0, 1.3, 4.85, 1.8, 5.75, 1.62, 5.9], -0.03, 0xb98f78);
  q([1.95, 4.9, 2.15, 4.75, 2.55, 5.6, 2.35, 5.72], -0.03, 0xc49a83);
  q([1.95, 4.9, 2.1, 4.65, 2.5, 4.55, 2.45, 4.78], -0.035, 0xb98f78);

  // panel 2: PARA TODOS
  {
    const a = 1.0 + w + 0.06, b = 1.0 + 2 * w - 0.06;
    pano('frente', a, b, ty + 0.06, y1 - 0.06, -0.015, 'liso', ROJO);
    aviso('frente', a + 0.2, b - 0.2, 5.3, 5.58, -0.025, 'PARA TODOS', {fondo: ROJO, tinta: TINTA});
    aviso('frente', a + 0.12, b - 0.12, 5.08, 5.28, -0.025, 'LOS QUE BUSCAN UN', {fondo: ROJO, tinta: TINTA});
    aviso('frente', a + 0.12, b - 0.12, 4.86, 5.07, -0.025, 'TALLER MULTIMARCA', {fondo: ROJO, tinta: TINTA});
  }
  // panels 3 and 4: service lists
  const listas = [
    ['MECÁNICA BÁSICA', 'CAMBIO DE ACEITE', 'CAMBIO DE PASTILLAS', 'CAMBIO DE BATERÍA', 'REVISIÓN DE MOTOR'],
    ['REV. DE SUSPENSIÓN', 'REV. DE TRANSMISIÓN', 'REV. DE DIRECCIÓN', 'CAMBIO DE FILTROS', 'CHASIS']
  ];
  for (let k = 0; k < 2; k++) {
    const a = 1.0 + (2 + k) * w + 0.06, b = a + w - 0.12, c = k ? ROJO : AZUL;
    pano('frente', a, b, ty + 0.06, y1 - 0.06, -0.015, 'liso', c);
    for (let j = 0; j < 5; j++) {
      const t = 5.98 - j * 0.31;
      aviso('frente', a + 0.12, b - 0.12, t - 0.19, t, -0.025, listas[k][j], {fondo: c, tinta: TINTA});
    }
    aviso('frente', a + 0.2, b - 0.2, 4.1, 4.29, -0.025, k ? 'Y MUCHO MÁS...' : 'PUESTA A PUNTO', {fondo: c, tinta: TINTA});
  }
  // panel 5: mechanic photograph with headline
  {
    const a = 1.0 + 4 * w + 0.06, b = 9.74;
    pano('frente', a, b, ty + 0.06, y1 - 0.06, -0.015, 'liso', 0x8d969a);
    aviso('frente', a + 0.1, b - 0.1, 5.83, 6.02, -0.025, 'LLEGÓ BONAPARTE', {fondo: 0x8d969a, tinta: 0xb02a35});
    aviso('frente', a + 0.1, b - 0.1, 5.62, 5.81, -0.025, 'EL TALLER PARA TODOS!', {fondo: 0x8d969a, tinta: 0xb02a35});
    q([8.65, 4.75, 9.35, 4.65, 9.3, 5.4, 8.85, 5.45], -0.025, 0xe0e2e2);
    q([8.9, 5.3, 9.16, 5.3, 9.14, 5.59, 8.92, 5.59], -0.03, 0x4a3a33);
    q([8.25, 4.75, 8.4, 4.62, 8.95, 5.1, 8.8, 5.25], -0.03, 0xc09a86);
    q([8.12, 4.46, 9.6, 4.46, 9.45, 4.78, 8.2, 4.85], -0.035, 0x2f3438);
  }

  // ---------- logo ----------
  const zb = -0.30, zf = -0.31;
  caja(4.72, 6.05, 7.5, 7.88, zb, -0.15, 'liso', 0xe9e9ea);
  caja(4.55, 6.72, 6.92, 7.54, zb, -0.15, 'liso', 0xe9e9ea);
  caja(4.45, 6.85, 6.36, 6.94, zb, -0.15, 'liso', 0xe9e9ea);
  caja(3.6, 6.85, 6.18, 6.37, zb, -0.15, 'liso', 0xe9e9ea);
  aviso('frente', 4.8, 6.0, 7.55, 7.84, zf, 'TALLERES', {fondo: 0xe9e9ea, tinta: 0x2c3f7c});
  aviso('frente', 4.62, 6.66, 6.95, 7.52, zf, 'BONA', {fondo: 0xe9e9ea, tinta: 0x2c3f7c});
  aviso('frente', 4.52, 6.78, 6.39, 6.93, zf, 'PARTE', {fondo: 0xe9e9ea, tinta: 0xc93640});
  pano('frente', 3.66, 6.79, 6.29, 6.34, zf, 'liso', 0xc93640);
  pano('frente', 3.66, 6.79, 6.21, 6.26, zf, 'liso', 0x2c3f7c);
  // mascot, on a white cut-out
  caja(3.82, 4.5, 6.36, 7.1, zb, -0.15, 'liso', 0xe9e9ea);
  caja(3.72, 4.6, 7.08, 7.8, zb, -0.15, 'liso', 0xe9e9ea);
  q([3.32, 7.62, 3.48, 7.86, 4.68, 7.14, 4.52, 6.9], zb - 0.002, 0xe9e9ea);
  q([3.42, 7.63, 3.52, 7.78, 4.6, 7.13, 4.5, 6.98], zf, 0x7f9db4);      // wrench
  q([3.3, 7.6, 3.46, 7.52, 3.66, 7.82, 3.5, 7.92], zf - 0.005, 0x7f9db4);
  q([4.42, 6.95, 4.58, 6.87, 4.74, 7.14, 4.58, 7.24], zf - 0.005, 0x7f9db4);
  q([3.98, 7.12, 4.38, 7.12, 4.44, 7.45, 3.94, 7.45], zf - 0.01, 0xd9a88c); // face
  q([3.88, 7.43, 4.5, 7.43, 4.4, 7.72, 3.98, 7.72], zf - 0.015, 0x27376e);  // cap
  q([3.84, 7.4, 4.2, 7.4, 4.2, 7.47, 3.84, 7.47], zf - 0.02, 0xc93640);
  q([4.04, 7.2, 4.32, 7.2, 4.3, 7.26, 4.06, 7.26], zf - 0.015, 0x3a2a24);   // moustache
  q([3.9, 6.72, 4.42, 6.72, 4.4, 7.1, 3.94, 7.1], zf - 0.005, 0xc93640);    // shirt
  q([4.0, 6.6, 4.34, 6.6, 4.32, 7.02, 4.02, 7.02], zf - 0.01, 0x2b4a9a);    // overalls
  q([3.94, 6.44, 4.14, 6.44, 4.17, 6.62, 4.0, 6.62], zf - 0.01, 0x2b4a9a);
  q([4.2, 6.44, 4.4, 6.44, 4.34, 6.62, 4.17, 6.62], zf - 0.01, 0x2b4a9a);
  pano('frente', 3.86, 4.14, 6.38, 6.45, zf - 0.015, 'liso', 0x222226);
  pano('frente', 4.2, 4.48, 6.38, 6.45, zf - 0.015, 'liso', 0x222226);

  // ---------- open garage on the ground floor ----------
  pano('frente', 0.3, 10.5, 0.04, 3.0, 6.98, 'ladrillo', 0x8b8982);
  pano('der', 0.3, 7, 0.04, 3.0, 0.32, 'ladrillo', 0xa8a69f);
  pano('izq', 0.3, 7, 0.04, 3.0, 10.48, 'liso', 0x3a3a3c);
  pano('frente', 5.6, 10.48, 0.04, 3.0, 6.95, 'liso', 0x29292c);
  caja(5.5, 5.75, 0.04, 3.0, 3.2, 3.45, 'liso', 0x343437);      // inner column
  for (let i = 0; i < 3; i++) caja(0.33, 10.47, 2.78, 3.0, 1.6 + i * 1.9, 1.78 + i * 1.9, 'metal', 0x2a2a2d);
  // stair along the back wall
  for (let i = 0; i < 12; i++) {
    const x = 1.4 + i * 0.27, h = 3.0 - i * 0.245;
    caja(x, x + 0.27, Math.max(0.04, h - 0.4), h, 6.0, 6.98, 'concreto', 0x55534f);
  }
  // two-post lift
  caja(6.6, 6.82, 0.04, 2.78, 4.9, 5.15, 'metal', 0x8e2b2b);
  caja(9.2, 9.42, 0.04, 2.78, 4.9, 5.15, 'metal', 0x8e2b2b);
  caja(6.6, 9.42, 2.6, 2.78, 4.9, 5.15, 'metal', 0x8e2b2b);
  // office door and window at the back of the bay
  ventana('frente', 6.0, 7.6, 1.0, 2.3, 6.94, {vidrio: 0x46545a, marco: 0x77777a, nx: 2, ny: 1});
  caja(8.0, 8.95, 0.04, 2.2, 6.9, 6.98, 'metal', 0x55575a);
  // rolled-up shutter housing and guides
  caja(1.0, 9.8, 2.72, 3.0, 0.02, 0.3, 'metal', 0x303033);
  caja(1.0, 1.1, 0, 2.72, 0.05, 0.25, 'metal', 0x3a3a3d);
  caja(9.7, 9.8, 0, 2.72, 0.05, 0.25, 'metal', 0x3a3a3d);

  // ---------- parapets and roof ----------
  caja(0, 0.25, 6.6, 7.4, 0.3, 25.5, 'concreto', GRIS);
  caja(10.55, 10.8, 6.6, 7.4, 0.3, 25.5, 'concreto', GRIS);
  caja(0.25, 10.55, 6.6, 7.4, 25.25, 25.5, 'concreto', GRIS);
  caja(0, 0.3, 7.4, 7.45, 0.3, 25.5, 'metal', 0x6d6e70);
  caja(10.5, 10.8, 7.4, 7.45, 0.3, 25.5, 'metal', 0x6d6e70);
  caja(0.3, 10.5, 7.4, 7.45, 25.2, 25.5, 'metal', 0x6d6e70);
  inclinado(0.25, 10.55, 7.15, 0.3, 6.65, 25.25, 'metal', 0x8b8f91);
  const yr = z => 7.15 - (z - 0.3) * 0.5 / 24.95;
  for (let i = 1; i < 14; i++) {                                // standing seams
    const x = 0.25 + i * 10.3 / 14;
    inclinado(x - 0.03, x + 0.03, 7.17, 0.3, 6.67, 25.25, 'metal', 0x6f7376);
  }
  for (let r = 0; r < 3; r++) for (let c = 0; c < 2; c++) {     // translucent sheets
    const x = 2.4 + c * 4.6, z = 4 + r * 7;
    inclinado(x, x + 1.4, yr(z) + 0.03, z, yr(z + 3) + 0.03, z + 3, 'vidrio', 0xb9c6c8);
  }
  caja(5.0, 5.7, 6.6, 7.6, 12, 12.7, 'metal', 0x9a9c9d);        // roof vents
  caja(4.9, 5.8, 7.6, 7.68, 11.9, 12.8, 'metal', 0x7d8082);
  caja(5.0, 5.7, 6.6, 7.5, 19, 19.7, 'metal', 0x9a9c9d);
  caja(4.9, 5.8, 7.5, 7.58, 18.9, 19.8, 'metal', 0x7d8082);

  // ---------- back facade ----------
  rejilla(0.9, 9.9, 4.1, 5.6, 4, 1, (a0, a1, b0, b1) => {
    ventana('fondo', a0, a1, b0, b1, 25.5, {vidrio: 0x55656c, marco: 0x4a4b4d, nx: 2, ny: 1});
  }, {margenX: 0.3, margenY: 0.05});
  ventana('fondo', 5.8, 9.2, 1.4, 2.5, 25.5, {vidrio: 0x55656c, marco: 0x4a4b4d, nx: 4, ny: 1});
  pano('fondo', 1.6, 2.6, 0, 2.2, 25.51, 'metal', 0x4b4d50);
  pano('fondo', 0, 10.8, 3.0, 3.2, 25.51, 'liso', 0x8b8983);
}
