export const medidas = { ancho: 8.9, fondo: 14.3, alto: 10.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 8.9;
  const BRICK = 0xa3583f, BRICK_D = 0x8a4a37, BRICK_S = 0x94584a;
  const CONC = 0x9a968b, CONC_D = 0x7f7b72, DARK = 0x39332f;
  const GATE = 0x8c8065, GATE_D = 0x5f5642;
  const ZB = 0.3;   // ground floor plane, slightly recessed
  const Y1 = 2.95, Y2 = 5.8, YR = 8.75, YP = 9.1;

  // ---------- Massing, with the rear light well ----------
  caja(0, W, 0, Y1, ZB, 11.2, 'ladrillo', BRICK_D);
  caja(0, W, Y1, YR, 0, 11.2, 'ladrillo', BRICK);
  caja(0, 2.6, 0, YR, 11.2, 14.2, 'ladrillo', BRICK_S);
  caja(3.7, W, 0, YR, 11.2, 14.2, 'ladrillo', BRICK_S);

  // ---------- Parapets and roof ----------
  caja(0, W, YR, YP, 0, 0.18, 'ladrillo', BRICK);
  caja(0, 0.15, YR, YP, 0.18, 14.2, 'ladrillo', BRICK_S);
  caja(W - 0.15, W, YR, YP, 0.18, 14.2, 'ladrillo', BRICK_S);
  caja(0.15, 2.6, YR, YP, 14.05, 14.2, 'ladrillo', BRICK_S);
  caja(3.7, W - 0.15, YR, YP, 14.05, 14.2, 'ladrillo', BRICK_S);
  caja(0, W, YP, YP + 0.14, -0.14, 0.24, 'concreto', CONC_D);
  caja(0, 0.18, YP, YP + 0.06, 0.24, 14.2, 'concreto', CONC_D);
  caja(W - 0.18, W, YP, YP + 0.06, 0.24, 14.2, 'concreto', CONC_D);
  inclinado(0.15, W - 0.15, YP - 0.04, 0.18, YR + 0.04, 11.2, 'concreto', 0x85837d);
  techo(0.15, 2.6, 11.2, 14.05, YR + 0.03, 'concreto', 0x77756f);
  techo(3.7, W - 0.15, 11.2, 14.05, YR + 0.03, 'concreto', 0x77756f);
  // sheet joints
  for (let i = 1; i < 9; i++) {
    const x = 0.15 + i * 0.955;
    inclinado(x - 0.03, x + 0.03, YP - 0.02, 0.18, YR + 0.06, 11.2, 'concreto', 0x6b6964);
  }
  // thin mast at the left of the roof
  caja(1.68, 1.72, YR, 10.9, 0.6, 0.64, 'metal', 0x77777a);

  // ---------- Slab bands ----------
  caja(0, W, Y1, Y1 + 0.24, -0.14, 0.02, 'concreto', CONC);
  caja(0, W, Y1 - 0.06, Y1, -0.08, ZB + 0.02, 'concreto', CONC_D);
  caja(0, W, Y2, Y2 + 0.22, -0.09, 0.02, 'concreto', CONC);
  // worn paint and tags on the lower band
  pano('frente', 0.35, 1.0, Y1 + 0.05, Y1 + 0.2, -0.15, 'liso', 0xc9c8c2);
  pano('frente', 7.75, 8.6, Y1 + 0.04, Y1 + 0.21, -0.15, 'liso', 0xc4c6c6);

  // ---------- Upper floor windows ----------
  const marco = 0x4a3a32;
  const BLUE = 0x2c3f80, CURT = 0x8d857a, GLASS = 0x59605f;
  const xa0 = 0.85, xa1 = 2.8, xb0 = 3.5, xb1 = 8.15, xm = 5.5;

  // third floor
  const t0 = 7.0, t1 = 8.32;
  ventana('frente', xa0, xa1, t0, t1, 0, {vidrio: BLUE, marco, nx: 3, ny: 1});
  ventana('frente', xb0, xm, t0, t1, 0, {vidrio: CURT, marco, nx: 2, ny: 1});
  ventana('frente', xm, xb1, t0, t1, 0, {vidrio: 0x7f786f, marco, nx: 3, ny: 1});
  // second floor
  const s0 = 4.28, s1 = 5.7;
  ventana('frente', xa0, xa1, s0, s1, 0, {vidrio: GLASS, marco, nx: 3, ny: 1});
  ventana('frente', xb0, xm, s0, s1, 0, {vidrio: 0x6b6d68, marco, nx: 2, ny: 1});
  ventana('frente', xm, xb1, s0, s1, 0, {vidrio: GLASS, marco, nx: 3, ny: 1});

  // sills and lintels
  for (const [a, b] of [[xa0, xa1], [xb0, xb1]]) {
    for (const y of [t0, s0]) {
      caja(a - 0.08, b + 0.08, y - 0.12, y, -0.08, 0.02, 'ladrillo', BRICK_D);
    }
    caja(a - 0.05, b + 0.05, t1, t1 + 0.08, -0.07, 0.02, 'concreto', 0x6d5a4e);
  }

  // security grilles, second floor
  const reja = (a, b, n) => {
    for (let i = 0; i <= n; i++) {
      const x = a + 0.04 + (b - a - 0.08) * i / n;
      caja(x - 0.012, x + 0.012, s0, s1, -0.1, -0.05, 'metal', 0x8b8a82);
    }
    for (const f of [0.04, 0.36, 0.68, 0.96]) {
      const y = s0 + (s1 - s0) * f;
      caja(a, b, y - 0.015, y + 0.015, -0.11, -0.05, 'metal', 0x77766f);
    }
  };
  reja(xa0, xa1, 14);
  reja(xb0, xb1, 34);

  // ---------- Ground floor ----------
  // edge piers, flush with the upper facade
  caja(0, 0.2, 0, Y1, 0.02, ZB + 0.02, 'ladrillo', BRICK_D);
  caja(8.35, W, 0, Y1, 0.02, ZB + 0.02, 'ladrillo', BRICK);
  // low plinth between openings
  caja(4.3, 4.65, 0, 0.25, ZB - 0.05, ZB + 0.02, 'concreto', CONC_D);
  caja(7.8, 8.35, 0, 0.25, ZB - 0.05, ZB + 0.02, 'concreto', CONC_D);

  // ribbed metal gates with glazed upper lights
  const porton = (a, b, hojas, ribs) => {
    caja(a, b, 0, 2.75, ZB - 0.05, ZB + 0.02, 'metal', GATE_D);
    const w = (b - a) / hojas;
    for (let i = 0; i < hojas; i++) {
      const l = a + i * w + 0.04, r = a + (i + 1) * w - 0.04;
      caja(l, r, 0.06, 1.72, ZB - 0.08, ZB - 0.04, 'metal', GATE);
      ventana('frente', l, r, 1.78, 2.68, ZB - 0.05,
        {vidrio: 0x37393a, marco: GATE, grosor: 0.05, saliente: 0.04, nx: ribs, ny: 1});
      for (let k = 1; k < ribs * 2; k++) {
        const x = l + (r - l) * k / (ribs * 2);
        caja(x - 0.018, x + 0.018, 0.1, 1.68, ZB - 0.105, ZB - 0.07, 'metal', k % 2 ? GATE_D : 0xa19576);
      }
      caja(l, r, 0.85, 0.92, ZB - 0.11, ZB - 0.07, 'metal', GATE_D);
    }
  };
  porton(0.22, 3.02, 4, 3);
  porton(3.42, 4.28, 1, 4);
  porton(7.02, 7.78, 1, 3);
  // door handles
  caja(1.66, 1.7, 1.0, 1.25, ZB - 0.14, ZB - 0.07, 'metal', 0x33302b);
  caja(3.52, 3.56, 1.0, 1.25, ZB - 0.14, ZB - 0.07, 'metal', 0x33302b);

  // utility meter column between the garage gate and the door
  caja(3.04, 3.4, 0, 2.75, ZB - 0.06, ZB + 0.02, 'concreto', 0x8f8b82);
  for (let i = 0; i < 3; i++) {
    const y = 0.95 + i * 0.52;
    caja(3.08, 3.36, y, y + 0.42, ZB - 0.12, ZB - 0.05, 'metal', 0xb3b1a8);
    pano('frente', 3.15, 3.29, y + 0.2, y + 0.34, ZB - 0.125, 'vidrio', 0x3a4144);
  }

  // roller shutter
  const p0 = 4.68, p1 = 6.95;
  caja(p0, p1, 0, 2.75, ZB - 0.03, ZB + 0.02, 'metal', 0x73695b);
  for (let i = 0; i < 18; i++) {
    const y = 0.08 + i * 0.135;
    caja(p0 + 0.06, p1 - 0.06, y, y + 0.1, ZB - 0.05, ZB - 0.02, 'metal', 0x857a69);
  }
  caja(p0, p1, 2.5, 2.75, ZB - 0.14, ZB, 'metal', 0x5b5046);
  caja(p0, p0 + 0.07, 0, 2.5, ZB - 0.08, ZB, 'metal', DARK);
  caja(p1 - 0.07, p1, 0, 2.5, ZB - 0.08, ZB, 'metal', DARK);

  // graffiti lettering on the shutter
  const trazo = (xa, ya, xb, yb, g, z, c) => {
    const dx = xb - xa, dy = yb - ya, L = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / L * g / 2, ny = dx / L * g / 2;
    cuad([xa + nx, ya + ny, z], [xb + nx, yb + ny, z],
         [xb - nx, yb - ny, z], [xa - nx, ya - ny, z], 'liso', c);
  };
  const letras = [
    [4.88, 0.75, 5.02, 2.1], [5.02, 2.1, 5.22, 1.3], [5.22, 1.3, 5.45, 2.1], [5.45, 2.1, 5.52, 0.85],
    [5.62, 1.45, 5.82, 1.95], [5.82, 1.95, 6.06, 1.5], [6.06, 1.5, 5.86, 0.95], [5.86, 0.95, 5.62, 1.45],
    [6.18, 2.1, 6.2, 0.85], [6.2, 1.45, 6.6, 1.55], [6.6, 2.15, 6.66, 0.8]
  ];
  for (const [a, b, c, d] of letras) trazo(a, b, c, d, 0.23, ZB - 0.058, 0x26262a);
  for (const [a, b, c, d] of letras) trazo(a, b, c, d, 0.09, ZB - 0.066, 0xb9b7b2);

  // small tags on the brick piers
  trazo(4.38, 1.3, 4.55, 1.85, 0.04, ZB - 0.008, 0xc7b9b0);
  trazo(4.55, 1.85, 4.58, 1.25, 0.04, ZB - 0.008, 0xc7b9b0);

  // ---------- Rear facade and light well ----------
  for (let f = 0; f < 3; f++) {
    const y = [1.0, 4.1, 6.95][f];
    ventana('fondo', 0.6, 2.0, y, y + 1.3, 14.2, {vidrio: 0x5b6465, marco, nx: 2, ny: 1});
    ventana('fondo', 6.4, 8.2, y, y + 1.3, 14.2, {vidrio: 0x5b6465, marco, nx: 3, ny: 1});
    if (f > 0) ventana('fondo', 4.3, 5.7, y, y + 1.3, 14.2, {vidrio: 0x5b6465, marco, nx: 2, ny: 1});
    ventana('der', 12.1, 13.3, y, y + 1.2, 2.6, {vidrio: 0x5b6465, marco, nx: 2, ny: 1});
    ventana('izq', 12.1, 13.3, y, y + 1.2, 3.7, {vidrio: 0x5b6465, marco, nx: 2, ny: 1});
  }
  caja(4.4, 5.3, 0, 2.1, 14.18, 14.24, 'metal', GATE_D);
  for (const y of [Y1, Y2]) {
    caja(0, 2.6, y, y + 0.2, 14.18, 14.23, 'concreto', CONC_D);
    caja(3.7, W, y, y + 0.2, 14.18, 14.23, 'concreto', CONC_D);
  }
}
