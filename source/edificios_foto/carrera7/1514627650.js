export const medidas = { ancho: 20.4, fondo: 25.2, alto: 33.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd3cdc4, REVES = 0xc6beb3, JUNTA = 0x9c958b;
  const GRIS = 0x9ba1a8, GRISJ = 0x747a81, OSCURO = 0x545a60;
  const VID = 0x28303a, MARCO = 0x1c1d20, AMARILLO = 0xd09a2c, NEGRO = 0x34363a;
  const Y0 = 4.3, YT = 30.2, PISO = 3.15, S0 = 5.5, R = 0.6;
  const X0 = 5, X1 = 17.5, ZF = 16.5;

  // Wall with real recessed openings and splayed reveals
  function muro(cara, p, r, a0, a1, y0, y1, cols, W, w, mat, color, reves){
    const P = (a, y, d) => cara === 'frente' ? [a, y, p + d]
      : cara === 'fondo' ? [a, y, p - d]
      : cara === 'izq' ? [p + d, y, a] : [p - d, y, a];
    const bloque = (a, b, ya, yb) => {
      if (b - a < 0.01 || yb - ya < 0.01) return;
      const q = P(a, ya, 0), s = P(b, yb, r);
      caja(Math.min(q[0], s[0]), Math.max(q[0], s[0]), ya, yb,
           Math.min(q[2], s[2]), Math.max(q[2], s[2]), mat, color);
    };
    const interior = (cara === 'frente' || cara === 'izq') ? p + r : p - r;
    let prev = a0;
    for (const c of cols){
      const o0 = c.c - W / 2, o1 = c.c + W / 2, i0 = c.c - w / 2, i1 = c.c + w / 2;
      bloque(prev, o0, y0, y1);
      let yp = y0;
      for (const s of c.s){
        const b0 = s - 0.1, b1 = s + 2.12, v0 = s, v1 = s + 1.75;
        bloque(o0, o1, yp, b0);
        yp = b1;
        cuad(P(o0, b0, 0), P(i0, v0, r), P(i0, v1, r), P(o0, b1, 0), mat, reves);
        cuad(P(o1, b0, 0), P(i1, v0, r), P(i1, v1, r), P(o1, b1, 0), mat, reves);
        cuad(P(o0, b1, 0), P(o1, b1, 0), P(i1, v1, r), P(i0, v1, r), mat, reves);
        cuad(P(o0, b0, 0), P(o1, b0, 0), P(i1, v0, r), P(i0, v0, r), mat, reves);
        ventana(cara, i0, i1, v0, v1, interior, {vidrio: VID, marco: MARCO, grosor: 0.08, saliente: 0.05});
      }
      bloque(o0, o1, yp, y1);
      prev = o1;
    }
    bloque(prev, a1, y0, y1);
  }
  const filas = (a, b) => {
    const l = [];
    for (let i = a; i <= b; i++) l.push(S0 + i * PISO);
    return l;
  };

  // ---------- Main tower ----------
  caja(X0, X1, 0, Y0, 1.0, ZF, 'liso', GRIS);
  caja(X0 + R, X1 - R, Y0, 29.9, R, ZF - R, 'concreto', BLANCO);
  techo(X0 + R, X1 - R, R, ZF - R, 29.92, 'concreto', 0x8b8984);
  muro('frente', 0, R, X0, X1, Y0, YT,
    [7.1, 11.25, 15.4].map(c => ({c, s: filas(0, 7)})), 2.7, 2.05, 'concreto', BLANCO, REVES);
  muro('izq', X0, R, R, ZF, Y0, YT, [
    {c: 2.6, s: filas(1, 7)}, {c: 6.5, s: filas(1, 7)},
    {c: 10.5, s: filas(0, 7)}, {c: 14.3, s: filas(0, 7)}
  ], 2.6, 1.95, 'concreto', BLANCO, REVES);
  muro('der', X1, R, R, ZF, Y0, YT, [{c: 2.6, s: filas(3, 7)}], 2.7, 2.05, 'concreto', BLANCO, REVES);
  muro('fondo', ZF, R, X0 + R, X1 - R, Y0, YT, [{c: 7.3, s: filas(0, 7)}], 2.6, 1.95, 'concreto', BLANCO, REVES);

  // Vertical joints between window columns
  for (const x of [9.17, 13.32]) pano('frente', x - 0.025, x + 0.025, Y0 + 0.3, YT, -0.012, 'liso', JUNTA);

  // Dark thin coping
  caja(X0, X1, YT, YT + 0.07, 0, 0.6, 'metal', 0x55565a);
  caja(X0, X0 + 0.6, YT, YT + 0.07, 0.6, ZF, 'metal', 0x55565a);
  caja(X1 - 0.6, X1, YT, YT + 0.07, 0.6, 5.2, 'metal', 0x55565a);
  caja(X1 - 0.6, X1, YT, YT + 0.07, 13, ZF, 'metal', 0x55565a);
  caja(X0 + 0.6, X1 - 0.6, YT, YT + 0.07, ZF - 0.6, ZF, 'metal', 0x55565a);

  // Yellow band and soffit of the overhang
  caja(X0, X1, Y0 - 0.02, Y0 + 0.24, -0.09, 0.02, 'liso', AMARILLO);
  cuad([X0, Y0 - 0.02, -0.09], [X1, Y0 - 0.02, -0.09], [X1, Y0 - 0.02, 1.02], [X0, Y0 - 0.02, 1.02], 'liso', 0xa98436);

  // ---------- Stair and lift core above the roof ----------
  caja(11.5, 17.51, 29.5, 33.6, 5.2, 13, 'concreto', BLANCO);
  techo(11.5, 17.51, 5.2, 13, 33.62, 'concreto', 0x8b8984);
  ventana('frente', 14.2, 14.8, 31.7, 32.4, 5.2, {vidrio: VID, marco: 0x6b6964});
  ventana('der', 9.6, 10.2, 31.9, 32.6, 17.51, {vidrio: VID, marco: 0x6b6964});

  // Glass-block strip with arched top
  const g0 = 6.6, g1 = 8.4, gy0 = 13.8, gy1 = 29.6, gp = 17.53;
  pano('der', g0, g1, gy0, gy1, gp, 'vidrio', 0x9fb4bd);
  const gc = (g0 + g1) / 2, gr = (g1 - g0) / 2, NA = 10;
  for (let i = 0; i < NA; i++){
    const t0 = Math.PI * i / NA, t1 = Math.PI * (i + 1) / NA;
    const za = gc - gr * Math.cos(t0), zb = gc - gr * Math.cos(t1);
    cuad([gp, gy1, za], [gp, gy1, zb],
         [gp, gy1 + gr * Math.sin(t1), zb], [gp, gy1 + gr * Math.sin(t0), za], 'vidrio', 0x9fb4bd);
  }
  for (let y = gy0 + 0.4; y <= gy1 + 0.01; y += 0.4)
    pano('der', g0, g1, y - 0.02, y + 0.02, gp + 0.012, 'liso', 0xd5dadb);
  for (let i = 0; i <= 5; i++){
    const z = g0 + (g1 - g0) * i / 5;
    pano('der', z - 0.02, z + 0.02, gy0, gy1, gp + 0.014, 'liso', 0xd5dadb);
  }

  // ---------- Rear volumes ----------
  caja(9, 17.5, 0, 26.9, ZF, 21, 'concreto', BLANCO);
  techo(9, 17.5, ZF, 21, 26.92, 'concreto', 0x8b8984);
  for (let j = 0; j < 7; j++)
    for (const x of [11.1, 15.3])
      ventana('fondo', x - 1, x + 1, S0 + j * PISO, S0 + j * PISO + 1.75, 21, {vidrio: VID, marco: MARCO});
  caja(0.05, 5, 0, 4.3, 9, 25.0, 'concreto', 0xb5afa6);
  caja(5, 9, 0, 4.3, ZF, 25.0, 'concreto', 0xb5afa6);
  caja(9, 19.7, 0, 4.3, 21, 25.0, 'concreto', 0xb5afa6);
  caja(17.5, 19.7, 0, 4.3, 9, 21, 'concreto', 0xb5afa6);
  for (const x of [2.5, 7, 11.5, 16])
    ventana('fondo', x - 1.1, x + 1.1, 1.2, 3.1, 25.0, {vidrio: VID, marco: MARCO, nx: 2});

  // ---------- Left clad volume with the entrance ----------
  caja(0.05, 5, 0, 7.5, 0.85, 9, 'liso', GRIS);
  techo(0.05, 5, 0.85, 9, 7.52, 'concreto', 0x85868a);
  caja(0.05, 5, 7.5, 7.58, 0.83, 1.0, 'metal', 0x80868d);
  for (const x of [1.3, 2.55, 3.8]) pano('frente', x - 0.015, x + 0.015, 4.85, 7.5, 0.835, 'liso', GRISJ);
  for (const y of [2.6, 4.9, 6.2]) pano('frente', 0.05, 5, y - 0.015, y + 0.015, 0.833, 'liso', GRISJ);
  for (const z of [2.9, 4.9, 6.9]) pano('izq', z - 0.015, z + 0.015, 0, 7.5, 0.035, 'liso', GRISJ);
  for (const y of [2.6, 4.9, 6.2]) pano('izq', 0.85, 9, y - 0.015, y + 0.015, 0.035, 'liso', GRISJ);

  // Dark portal, recessed door and sign
  caja(1.1, 1.95, 0.9, 4.85, 0.45, 0.86, 'liso', OSCURO);
  caja(4.0, 4.75, 0.9, 4.85, 0.45, 0.86, 'liso', OSCURO);
  caja(1.95, 4.0, 3.75, 4.85, 0.45, 0.86, 'liso', OSCURO);
  cuad([1.95, 3.75, 0.45], [4.0, 3.75, 0.45], [4.0, 3.75, 0.86], [1.95, 3.75, 0.86], 'liso', OSCURO);
  for (const y of [1.95, 2.9, 3.8]){
    pano('frente', 1.1, 1.95, y - 0.012, y + 0.012, 0.44, 'liso', 0x3b4045);
    pano('frente', 4.0, 4.75, y - 0.012, y + 0.012, 0.44, 'liso', 0x3b4045);
  }
  ventana('frente', 1.97, 3.98, 1.0, 3.72, 0.84, {vidrio: 0x2b343b, marco: 0xb9bdc0, grosor: 0.1, nx: 2});
  caja(2.84, 2.88, 1.6, 2.9, 0.7, 0.8, 'metal', 0xd0d3d5);
  caja(3.07, 3.11, 1.6, 2.9, 0.7, 0.8, 'metal', 0xd0d3d5);
  aviso('frente', 1.35, 4.6, 4.0, 4.72, 0.42, 'ChevyPlan', {fondo: OSCURO, tinta: 0xffffff});

  // ---------- Shopfront below the tower ----------
  ventana('frente', 5.3, 17.2, 1.05, 3.65, 1.0, {vidrio: 0x222c36, marco: 0x2a2c30, grosor: 0.09, nx: 6});
  aviso('frente', 5.45, 7.2, 1.25, 3.45, 0.92, 'No necesitas endeudarte', {fondo: 0x1f55b0, tinta: 0xcfe0ff});
  aviso('frente', 5.1, 6.0, 3.82, 4.1, 0.97, '75-26', {fondo: GRIS, tinta: 0x24262a});
  for (const x of [8, 11, 14]) pano('frente', x - 0.015, x + 0.015, 3.75, 4.28, 0.985, 'liso', GRISJ);

  // Plinth and dark entrance steps
  caja(1.4, 17.5, 0, 1.0, -0.3, 1.02, 'concreto', NEGRO);
  for (let i = 0; i < 5; i++){
    const y = 1.0 * (5 - i) / 6, z = -0.3 - 0.24 * i;
    caja(1.4, 17.5, 0, y, z - 0.24, z, 'concreto', NEGRO);
    pano('frente', 1.4, 17.5, y - 0.035, y, z - 0.245, 'liso', 0x707276);
  }
  caja(0.9, 1.4, 0, 1.05, -1.45, 0.86, 'concreto', 0x6d6257);
  baranda('izq', -1.4, 0.8, 1.05, 1.15, {alto: 0.9, color: 0xb4b8bb, cada: 0.5});

  // ---------- Right clad volume ----------
  const RX = 20.15, RH = 13.8;
  caja(17.5, RX, 0, RH, 1.65, 9, 'liso', GRIS);
  techo(17.5, RX, 1.65, 9, RH + 0.02, 'concreto', 0x85868a);
  muro('frente', 1.15, 0.5, 17.5, RX, Y0, RH, [{c: 18.85, s: filas(0, 1)}],
    1.95, 1.45, 'liso', GRIS, 0xd6d9dc);
  caja(17.5, RX, 3.75, Y0, 1.15, 1.65, 'liso', OSCURO);
  caja(17.5, 17.75, 0, 3.75, 1.15, 1.65, 'liso', OSCURO);
  caja(RX - 0.25, RX, 0, 3.75, 1.15, 1.65, 'liso', OSCURO);
  caja(17.75, RX - 0.25, 0, 0.9, 1.15, 1.65, 'concreto', NEGRO);
  cuad([17.75, 3.75, 1.15], [RX - 0.25, 3.75, 1.15], [RX - 0.25, 3.75, 1.65], [17.75, 3.75, 1.65], 'liso', OSCURO);
  ventana('frente', 17.78, RX - 0.28, 0.95, 3.7, 1.65, {vidrio: 0x222c36, marco: 0x2a2c30, nx: 2});
  for (const y of [4.95, 8.15, 10.9, 12.4])
    pano('frente', 17.5, RX, y - 0.015, y + 0.015, 1.135, 'liso', GRISJ);
  for (const x of [18.4, 19.35])
    pano('frente', x - 0.015, x + 0.015, 10.9, RH, 1.133, 'liso', GRISJ);
  for (const y of [4.95, 8.15, 10.9, 12.4])
    pano('der', 1.15, 9, y - 0.015, y + 0.015, RX + 0.012, 'liso', GRISJ);
  caja(17.5, RX, RH, RH + 0.08, 1.13, 1.35, 'metal', 0x80868d);
}
