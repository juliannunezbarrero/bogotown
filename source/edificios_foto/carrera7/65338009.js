export const medidas = { ancho: 25.8, fondo: 22.0, alto: 42.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xcfc3a8, CREMA2 = 0xc4b597, PIEDRA = 0xcdb688, GRIS = 0x8b8a86;
  const MARCO = 0x24292c, VT = 0x93a7b1, VS = 0x7b8f98, BRONCE = 0x2c2724, MB = 0x43342c;
  const NEGRO = 0x2b2b2e, ROJO = 0xc62f36;
  const T = 1.85, S = 1.25;

  // helpers: u runs along the facade, d is depth from the street
  const bloque = (f, u0, u1, y0, y1, d0, d1, m, c) => f === 'frente'
    ? caja(u0, u1, y0, y1, d0, d1, m, c)
    : caja(d0, d1, y0, y1, u0, u1, m, c);
  const sofito = (f, u0, u1, d0, d1, y, c) => f === 'frente'
    ? cuad([u0, y, d0], [u1, y, d0], [u1, y, d1], [u0, y, d1], 'liso', c)
    : cuad([d0, y, u0], [d0, y, u1], [d1, y, u1], [d1, y, u0], 'liso', c);

  // ---------- main solid volumes ----------
  caja(5.4, 18.5, 6.8, 39.4, 3.2, 20, 'concreto', CREMA2);
  caja(2.0, 5.4, 6.8, 39.4, 4.6, 20, 'concreto', CREMA2);
  caja(3.4, 5.4, 0, 41.4, 2.0, 4.6, 'concreto', CREMA);
  caja(2.9, 18.5, 0, 6.8, 4.2, 21.8, 'concreto', CREMA2);
  caja(5.4, 8.1, 0, 6.8, 2.6, 4.2, 'concreto', CREMA);
  caja(2.0, 2.9, 0, 6.8, 4.6, 8.4, 'concreto', CREMA);
  techo(5.4, 18.2, 3.5, 19.7, 39.43, 'concreto', 0x85827b);
  techo(2.3, 5.4, 4.9, 19.7, 39.43, 'concreto', 0x85827b);
  caja(18.2, 18.5, 39.4, 40.0, 3.2, 20, 'concreto', CREMA);
  caja(2.0, 18.5, 39.4, 40.0, 19.7, 20, 'concreto', CREMA);
  caja(8, 14, 39.4, 42.2, 9, 15.5, 'concreto', CREMA2);
  caja(14.6, 16.6, 39.4, 40.7, 10, 13, 'metal', 0x9a9c9c);

  // ---------- stepped ribs flanking the glazed corner ----------
  bloque('frente', 4.0, 4.3, 0, 41.8, 1.2, 2.6, 'concreto', CREMA);
  bloque('frente', 3.7, 4.0, 0, 42.0, 1.45, 2.6, 'concreto', CREMA2);
  bloque('frente', 3.4, 3.7, 0, 42.2, 1.7, 2.6, 'concreto', CREMA);
  bloque('izq', 4.3, 4.6, 0, 41.8, 0.8, 2.6, 'concreto', CREMA);
  bloque('izq', 4.0, 4.3, 0, 42.0, 1.05, 2.6, 'concreto', CREMA2);
  bloque('izq', 3.7, 4.0, 0, 42.2, 1.3, 2.6, 'concreto', CREMA);

  // large piers, corbelled over the ground floors
  const pilar = (f, u0, u1, d, dBase, dFin) => {
    bloque(f, u0, u1, 7.2, 41.5, d, dFin, 'concreto', CREMA);
    sofito(f, u0, u1, d, dBase, 7.2, CREMA2);
    bloque(f, u0, u1, 6.8, 7.2, d + 0.22, dFin, 'concreto', CREMA2);
    sofito(f, u0, u1, d + 0.22, dBase, 6.8, CREMA2);
    bloque(f, u0, u1, 6.4, 6.8, d + 0.45, dFin, 'concreto', CREMA2);
    sofito(f, u0, u1, d + 0.45, dBase, 6.4, CREMA2);
    bloque(f, u0, u1, 0, 6.4, dBase, dFin, 'concreto', CREMA);
  };
  pilar('frente', 4.3, 5.35, 0.9, 1.6, 2.6);
  pilar('izq', 4.6, 6.4, 0.5, 1.2, 2.1);

  // front: two slim glass strips between pilasters
  caja(5.35, 7.3, 0, 40.8, 2.35, 3.3, 'concreto', CREMA2);
  ventana('frente', 5.38, 5.95, 0.4, 40.4, 2.35, {vidrio: 0x8fa5a8, marco: 0x8f9490, grosor: 0.04, saliente: 0.04, nx: 1, ny: 20});
  ventana('frente', 6.7, 7.3, 0.4, 40.2, 2.35, {vidrio: 0x8fa5a8, marco: 0x8f9490, grosor: 0.04, saliente: 0.04, nx: 1, ny: 20});
  caja(5.95, 6.7, 0, 41.1, 1.92, 2.5, 'concreto', CREMA);
  caja(7.3, 8.1, 0, 40.7, 2.02, 3.3, 'concreto', CREMA);
  // side street: broad plain pier
  caja(0.85, 2.1, 0, 40.7, 6.4, 8.4, 'concreto', CREMA);

  // ---------- glazed bronze corner bay (three facets) ----------
  const A = [3.4, 1.8], B = [2.55, 1.65], C = [1.25, 2.85], D = [1.4, 3.7];
  const faceta = (p, q, nx) => {
    const dx = q[0] - p[0], dz = q[1] - p[1], L = Math.sqrt(dx * dx + dz * dz);
    let ox = -dz / L, oz = dx / L;
    if (ox + oz > 0) { ox = -ox; oz = -oz; }
    const P = (t, y, o) => [p[0] + dx * t + ox * o, y, p[1] + dz * t + oz * o];
    const q4 = (t0, t1, y0, y1, o, m, c) =>
      cuad(P(t0, y0, o), P(t1, y0, o), P(t1, y1, o), P(t0, y1, o), m, c);
    q4(0, 1, 0, 38.5, 0, 'vidrio', BRONCE);
    q4(0, 1, 38.5, 42.3, 0, 'concreto', CREMA);
    const g = 0.05 / L;
    for (let i = 0; i <= nx; i++) {
      const t = Math.min(1 - g, Math.max(g, i / nx));
      q4(t - g, t + g, 0, 38.5, 0.03, 'metal', MB);
    }
    for (let k = 0; k <= 5; k++) {
      const y = 7 + k * 6.3;
      q4(0, 1, y - 0.14, y + 0.14, 0.035, 'metal', MB);
      if (k < 5) q4(0, 1, y + 3.12, y + 3.18, 0.03, 'metal', MB);
    }
    [0.1, 2.5, 4.6].forEach(y => q4(0, 1, y - 0.06, y + 0.06, 0.035, 'metal', MB));
    return q4;
  };
  faceta(A, B, 1);
  const q4 = faceta(B, C, 2);
  faceta(C, D, 1);
  const pt = (p, y) => [p[0], y, p[1]];
  cuad(pt(A, 41.4), pt(B, 41.4), pt(C, 41.4), pt(D, 41.4), 'concreto', 0x85827b);
  cuad(pt(A, 41.4), pt(D, 41.4), [1.4, 41.4, 4.6], [3.4, 41.4, 4.6], 'concreto', 0x85827b);

  // KOE sign on the chamfer (t decreases from left to right for the viewer)
  q4(0.1, 0.9, 39.0, 42.4, 0.05, 'liso', 0x27508c);
  const W = 0xf1f3f5;
  const trazo = (s0, s1, y0, y1) => q4(0.82 - s1 * 0.64, 0.82 - s0 * 0.64, y0, y1, 0.08, 'liso', W);
  const y0k = 39.5, y1k = 40.2;
  trazo(0, 0.07, y0k, y1k);
  trazo(0.07, 0.16, 39.78, 39.92);
  trazo(0.16, 0.26, 39.92, y1k);
  trazo(0.16, 0.26, y0k, 39.78);
  trazo(0.36, 0.43, y0k, y1k);
  trazo(0.57, 0.64, y0k, y1k);
  trazo(0.43, 0.57, y0k, 39.62);
  trazo(0.43, 0.57, 40.08, y1k);
  trazo(0.74, 0.81, y0k, y1k);
  trazo(0.81, 1.0, y0k, 39.62);
  trazo(0.81, 0.97, 39.79, 39.91);
  trazo(0.81, 1.0, 40.08, y1k);
  q4(0.4, 0.6, 40.7, 41.6, 0.08, 'liso', 0x4f8fd0);

  // ---------- curtain wall composition (front and side street) ----------
  const cortina = (f, u0, cw, dL, dM, dU, core, dBase) => {
    const u = n => u0 + n * cw;
    const op = (n, alto) => ({vidrio: alto ? VT : VS, marco: MARCO, grosor: 0.05, saliente: 0.05, nx: n, ny: 1});

    // lower block: three floors framed in stone
    bloque(f, u(0), u(8), 6.8, 17.2, dL, core, 'concreto', CREMA);
    bloque(f, u(6), u(8), 6.8, 17.3, dL - 0.06, core, 'concreto', PIEDRA);
    sofito(f, u(0), u(8), dL - 0.06, dBase, 6.8, CREMA2);
    let y = 7.9;
    for (let r = 0; r < 6; r++) {
      const h = r % 2 ? S : T;
      ventana(f, u(0), u(6), y, y + h, dL, op(6, r % 2 === 0));
      y += h;
    }
    // middle block, set back, last bay further back
    bloque(f, u(0), u(7), 17.2, 25.25, dM, core, 'liso', 0x3a4145);
    bloque(f, u(7), u(8), 17.2, 25.25, dM + 0.25, core, 'liso', 0x3a4145);
    y = 17.2;
    for (let r = 0; r < 5; r++) {
      const h = r % 2 ? S : T;
      ventana(f, u(0), u(7), y, y + h, dM, op(7, r % 2 === 0));
      ventana(f, u(7), u(8), y, y + h, dM + 0.25, op(1, r % 2 === 0));
      y += h;
    }
    // dark recessed slot
    pano(f, u(0), u(8), 25.25, 26.15, core - 0.03, 'vidrio', 0x15191c);
    // upper projecting block
    const dC = dU - 0.12;
    bloque(f, u(0), u(8), 26.15, 38.55, dU, core, 'liso', 0x3a4145);
    sofito(f, u(0), u(8), dU, core, 26.15, 0x4b5256);
    bloque(f, u(2), u(4), 32.35, 39.6, dC, core, 'liso', 0x3a4145);
    sofito(f, u(2), u(4), dC, dU, 32.35, 0x3a4145);
    bloque(f, u(0), u(2), 38.55, 40.2, dU - 0.05, core + 0.1, 'concreto', CREMA);
    bloque(f, u(4), u(6), 38.55, 39.4, dU + 0.1, core + 0.1, 'liso', 0x596064);
    bloque(f, u(6), u(8), 32.35, 40.2, dC, core + 0.1, 'concreto', PIEDRA);
    sofito(f, u(6), u(8), dC, dU, 32.35, CREMA2);
    y = 26.15;
    for (let r = 0; r < 8; r++) {
      const h = r % 2 ? T : S, alto = r % 2 === 1;
      if (r < 4) {
        ventana(f, u(0), u(8), y, y + h, dU, op(8, alto));
      } else {
        ventana(f, u(0), u(2), y, y + h, dU, op(2, alto));
        ventana(f, u(2), u(4), y, y + h, dC, op(2, alto));
        ventana(f, u(4), u(6), y, y + h, dU, op(2, alto));
      }
      y += h;
    }
    ventana(f, u(2), u(4), 38.55, 39.55, dC, op(2, true));
  };
  cortina('frente', 8.1, 1.3, 2.3, 2.7, 2.2, 3.2, 4.2);
  cortina('izq', 8.4, 1.45, 1.1, 1.5, 1.0, 2.0, 2.9);
  aviso('frente', 8.8, 11.2, 14.55, 15.65, 2.22, 'SE ARRIENDA 318 240 4416', {fondo: 0xe9e9e6, tinta: 0xb3262b});

  // ---------- ground floors, main street ----------
  for (let i = 0; i < 7; i++)
    caja(8.1, 18.5, 0, (i + 1) * 0.17, 2.1 + i * 0.2, 4.25, 'liso', i % 2 ? NEGRO : 0x37373a);
  caja(11.9, 12.75, 1.19, 6.8, 3.75, 4.2, 'concreto', 0x9b968b);
  caja(17.1, 18.5, 1.19, 6.8, 3.75, 4.2, 'concreto', PIEDRA);
  const osc = {vidrio: 0x55646a, marco: MARCO, grosor: 0.06, saliente: 0.05};
  ventana('frente', 8.2, 11.85, 4.55, 6.65, 4.2, {...osc, nx: 4, ny: 2});
  ventana('frente', 12.8, 17.05, 4.55, 6.65, 4.2, {...osc, nx: 4, ny: 2});
  ventana('frente', 8.2, 9.2, 1.2, 3.75, 4.2, {vidrio: 0x5d3a3a, marco: 0x8e2a2e, nx: 1, ny: 1});
  aviso('frente', 8.3, 9.1, 3.3, 3.65, 4.1, 'CAJERO', {fondo: ROJO, tinta: 0xffffff});
  ventana('frente', 9.3, 11.85, 1.2, 3.75, 4.2, {vidrio: 0x9fb3ba, marco: 0xb8bcbc, nx: 3, ny: 1});
  ventana('frente', 12.8, 14.9, 1.2, 3.75, 4.2, {vidrio: 0x343c40, marco: MARCO, nx: 2, ny: 1});
  ventana('frente', 14.95, 17.05, 1.2, 3.75, 4.2, {vidrio: 0x46525a, marco: MARCO, nx: 2, ny: 1});

  // red bank fascia running over tower and annex
  caja(8.1, 25.3, 3.78, 4.5, 3.55, 4.25, 'liso', ROJO);
  sofito('frente', 8.1, 25.3, 3.55, 4.2, 3.78, 0x8e2428);
  caja(8.35, 8.95, 3.86, 4.42, 3.5, 3.56, 'liso', 0x24458f);
  cuad([8.45, 4.12, 3.48], [8.62, 3.95, 3.48], [8.88, 4.35, 3.48], [8.62, 4.1, 3.48], 'liso', 0xffffff);
  aviso('frente', 9.05, 13.0, 3.84, 4.44, 3.52, 'Banco AV Villas', {fondo: ROJO, tinta: 0xffffff});
  aviso('frente', 23.9, 25.1, 3.95, 4.3, 3.52, 'AV Villas', {fondo: ROJO, tinta: 0xffffff});

  // ---------- low annex on the right ----------
  caja(18.5, 25.3, 0, 6.3, 4.0, 21.8, 'concreto', CREMA);
  caja(18.5, 25.3, 0, 1.2, 2.3, 4.05, 'concreto', 0x77787a);
  for (let i = 1; i < 6; i++)
    pano('frente', 18.5 + i * 1.13, 18.53 + i * 1.13, 0, 1.2, 2.28, 'liso', 0x505154);
  pano('frente', 18.5, 25.3, 0.58, 0.61, 2.28, 'liso', 0x505154);
  // access ramp face and handrail
  cuad([18.5, 1.2, 2.32], [25.3, 1.2, 2.32], [25.3, 1.2, 2.45], [18.5, 1.75, 2.45], 'concreto', 0x8a8b8d);
  baranda('frente', 18.6, 25.2, 1.2, 2.6, {alto: 0.85, color: 0x55585a, cada: 0.8});
  ventana('frente', 18.7, 24.9, 1.35, 3.75, 4.0, {vidrio: 0x4a565b, marco: MARCO, nx: 6, ny: 1});
  ventana('frente', 18.6, 25.2, 4.75, 6.25, 4.0, {vidrio: 0x6b7f88, marco: MARCO, nx: 7, ny: 2});
  // sloping glazed top
  cuad([18.5, 6.3, 3.95], [25.3, 6.3, 3.95], [25.3, 6.45, 3.95], [18.5, 7.2, 3.95], 'vidrio', 0x6b7f88);
  cuad([18.5, 7.2, 3.93], [25.3, 6.45, 3.93], [25.3, 6.3, 3.93], [18.5, 7.05, 3.93], 'metal', MARCO);
  cuad([18.5, 7.2, 3.93], [25.3, 6.45, 3.93], [25.3, 6.45, 10], [18.5, 7.2, 10], 'metal', 0x6c7072);
  cuad([18.5, 6.3, 10], [25.3, 6.3, 10], [25.3, 6.45, 10], [18.5, 7.2, 10], 'liso', CREMA2);
  cuad([25.3, 6.3, 3.93], [25.3, 6.3, 10], [25.3, 6.45, 10], [25.3, 6.45, 3.93], 'liso', CREMA2);
  techo(18.5, 25.3, 10, 21.8, 6.33, 'concreto', 0x85827b);

  // ---------- ground floors, side street ----------
  for (let i = 0; i < 7; i++)
    caja(0.95 + i * 0.2, 2.95, 0, (i + 1) * 0.17, 8.4, 20, 'liso', i % 2 ? NEGRO : 0x37373a);
  [11.9, 15.6, 19.1].forEach(z =>
    caja(2.4, 2.95, 1.19, 6.8, z, z + 0.9, 'concreto', CREMA2));
  [[8.5, 11.85], [12.85, 15.55], [16.55, 19.05]].forEach(([a, b]) => {
    ventana('izq', a, b, 1.2, 3.75, 2.9, {...osc, nx: 3, ny: 1});
    ventana('izq', a, b, 4.55, 6.65, 2.9, {...osc, nx: 3, ny: 2});
  });
  caja(2.6, 2.95, 3.78, 4.5, 8.4, 20, 'liso', 0x4a4f53);

  // ---------- back and party wall ----------
  for (let k = 0; k < 10; k++) {
    const y = 8.2 + k * 3.1;
    ventana('fondo', 3.6, 9.2, y, y + 1.6, 20, {vidrio: VS, marco: MARCO, nx: 4, ny: 1});
    ventana('fondo', 11.2, 16.8, y, y + 1.6, 20, {vidrio: VS, marco: MARCO, nx: 4, ny: 1});
    ventana('der', 9, 14.2, y, y + 1.6, 18.5, {vidrio: VS, marco: MARCO, nx: 4, ny: 1});
  }
  for (let i = 0; i < 5; i++) {
    const x = 4.2 + i * 4.2;
    ventana('fondo', x, x + 2.4, 1.2, 2.9, 21.8, {vidrio: 0x55646a, marco: MARCO, nx: 2, ny: 1});
    ventana('fondo', x, x + 2.4, 4.3, 5.8, 21.8, {vidrio: 0x55646a, marco: MARCO, nx: 2, ny: 1});
  }
  techo(2.9, 18.5, 20, 21.8, 6.83, 'concreto', 0x85827b);
}
