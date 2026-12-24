export const medidas = { ancho: 9.1, fondo: 27.1, alto: 6.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe9e6dd, CREMA = 0xe6dfca, OSCURO = 0x2b2c2f, REJA = 0x35332f;
  const GRIS = 0x8d8b85, INTERIOR = 0xcdbb98, VIDRIO = 0x4a5a66;

  // ---------- Barrel-tile roof strip, rising towards the back ----------
  function tejas(x0, x1, z0, z1, y0, y1, colores){
    const n = Math.round((x1 - x0) / 0.25), w = (x1 - x0) / n, S = 4, filas = 2;
    inclinado(x0, x1, y0, z0, y1, z1, 'liso', 0x6e3a2a);
    for (let f = 0; f < filas; f++){
      const za = z0 + (z1 - z0) * f / filas, zb = z0 + (z1 - z0) * (f + 1) / filas;
      const ya = y0 + (y1 - y0) * f / filas + 0.02, yb = y0 + (y1 - y0) * (f + 1) / filas;
      for (let i = 0; i < n; i++){
        const c = colores[(i * 5 + f * 3 + (i % 3)) % colores.length];
        const cx = x0 + (i + 0.5) * w, r = w * 0.46, h = 0.095;
        for (let s = 0; s < S; s++){
          const t0 = Math.PI * (1 - s / S), t1 = Math.PI * (1 - (s + 1) / S);
          const xa = cx + r * Math.cos(t0), xb = cx + r * Math.cos(t1);
          const ha = h * Math.sin(t0), hb = h * Math.sin(t1);
          cuad([xa, ya + ha, za], [xb, ya + hb, za], [xb, yb + hb, zb], [xa, yb + ha, zb], 'liso', c);
          cuad([xa, ya - 0.02, za], [xb, ya - 0.02, za], [xb, ya + hb, za], [xa, ya + ha, za], 'liso', 0x5a3024);
        }
      }
    }
  }

  // ---------- Upper two-storey volume: two halves ----------
  const ZU = 6.2, ZB = 19.0;
  caja(0, 4.55, 0, 5.45, ZU, ZB, 'liso', BLANCO);
  caja(4.55, 9.1, 0, 5.5, ZU, ZB, 'liso', CREMA);

  // Left half: dark fascia and roof
  caja(0, 4.55, 5.42, 5.82, ZU - 0.35, ZB, 'liso', OSCURO);
  techo(0.1, 4.5, ZU, ZB - 0.1, 5.83, 'concreto', 0x55565a);
  // Right half: pale fascia with thin dark edge
  caja(4.55, 9.1, 5.45, 5.74, ZU - 0.3, ZB, 'liso', 0xeeeadd);
  caja(4.55, 9.1, 5.74, 5.8, ZU - 0.35, ZB, 'liso', 0x65635d);
  techo(4.6, 9.0, ZU, ZB - 0.1, 5.81, 'concreto', GRIS);
  // Projecting party walls
  caja(4.47, 4.63, 2.9, 5.76, ZU - 0.32, ZU + 0.05, 'liso', 0xeeeadf);
  caja(8.98, 9.1, 2.9, 5.7, ZU - 0.28, ZU + 0.05, 'liso', CREMA);

  // Upper windows
  ventana('frente', 0.45, 1.55, 4.68, 5.24, ZU, {vidrio: VIDRIO, marco: 0x3a3b3d, nx: 2});
  caja(0.4, 1.6, 4.61, 4.68, ZU - 0.1, ZU, 'liso', 0x4a4a4a);
  ventana('frente', 2.15, 4.0, 4.05, 5.24, ZU, {vidrio: VIDRIO, marco: 0x242527, nx: 3, grosor: 0.08});
  caja(2.05, 4.1, 3.97, 4.05, ZU - 0.12, ZU, 'liso', OSCURO);
  ventana('frente', 5.25, 6.75, 4.25, 5.2, ZU, {vidrio: 0x8b929c, marco: 0xd9d6cc, nx: 3});
  // Curtains in the cream half
  for (let i = 0; i < 9; i++){
    const x = 5.38 + i * 0.145;
    pano('frente', x, x + 0.06, 4.33, 5.12, ZU - 0.045, 'liso', 0xb9b9c0);
  }
  caja(5.18, 6.82, 4.17, 4.25, ZU - 0.12, ZU, 'liso', 0xf0ede3);
  ventana('frente', 7.6, 8.65, 4.72, 5.24, ZU, {vidrio: VIDRIO, marco: 0x55575a, nx: 2});
  caja(7.55, 8.7, 4.65, 4.72, ZU - 0.1, ZU, 'liso', 0xf0ede3);

  // Water tank on the roof
  {
    const cx = 6.5, cz = 9, r = 0.42, N = 12;
    caja(cx - 0.4, cx + 0.4, 5.78, 5.9, cz - 0.4, cz + 0.4, 'concreto', GRIS);
    for (let i = 0; i < N; i++){
      const a = 2 * Math.PI * i / N, b = 2 * Math.PI * (i + 1) / N;
      const xa = cx + r * Math.cos(a), za = cz + r * Math.sin(a);
      const xb = cx + r * Math.cos(b), zb = cz + r * Math.sin(b);
      cuad([xa, 5.88, za], [xb, 5.88, zb], [xb, 6.42, zb], [xa, 6.42, za], 'liso', i % 2 ? 0x77797a : 0x828485);
      cuad([xa, 6.42, za], [xb, 6.42, zb], [cx, 6.54, cz], [cx, 6.54, cz], 'liso', 0x8f9192);
    }
  }
  // Roof antenna by the party wall
  caja(4.9, 4.94, 5.78, 6.5, 7, 7.04, 'metal', 0x444444);
  caja(4.75, 5.09, 6.3, 6.33, 7, 7.03, 'metal', 0x444444);

  // ---------- Front left: carport behind the slatted gate ----------
  const ZF = 0.12;
  caja(0, 0.55, 0, 2.8, ZF, 0.5, 'liso', BLANCO);
  caja(0, 0.15, 0, 2.8, 0.5, ZU, 'liso', BLANCO);
  caja(4.42, 4.57, 0, 2.8, ZF, ZU, 'liso', BLANCO);
  caja(0.55, 4.42, 2.5, 2.8, ZF, 0.42, 'liso', BLANCO);
  caja(0, 4.57, 2.75, 2.92, 0.42, ZU, 'concreto', GRIS);
  caja(0.15, 4.42, 0, 0.04, ZF, ZU, 'concreto', 0x9a9285);
  // Recessed house front inside the carport
  caja(0.15, 4.42, 0, 2.76, 3.2, 3.4, 'liso', INTERIOR);
  ventana('frente', 0.7, 2.2, 1.0, 2.2, 3.2, {vidrio: 0x3c444a, marco: 0x2f2a26, nx: 3});
  caja(3.0, 3.9, 0.04, 2.15, 3.14, 3.2, 'liso', 0x5a3b28);

  // Gate: two leaves with horizontal slats
  const zg = 0.2;
  caja(0.55, 4.42, 2.42, 2.5, zg - 0.04, zg + 0.08, 'metal', REJA);
  const hojas = [[0.55, 2.42], [2.42, 4.42]];
  for (const [a, b] of hojas){
    caja(a, a + 0.1, 0, 2.44, zg - 0.04, zg + 0.06, 'metal', REJA);
    caja(b - 0.1, b, 0, 2.44, zg - 0.04, zg + 0.06, 'metal', REJA);
    caja(a, b, 0.04, 0.14, zg - 0.03, zg + 0.05, 'metal', REJA);
    for (let k = 0; k < 17; k++){
      const y = 0.2 + k * 0.132;
      caja(a + 0.08, b - 0.08, y, y + 0.075, zg, zg + 0.04, 'metal', 0x403c36);
    }
  }
  caja(3.5, 3.57, 0.1, 2.44, zg - 0.02, zg + 0.05, 'metal', REJA);
  // Lock box and house number
  caja(2.5, 2.64, 1.0, 1.25, zg - 0.06, zg + 0.02, 'metal', 0x262422);
  caja(2.2, 2.62, 2.56, 2.74, ZF - 0.03, ZF, 'liso', 0x26352c);
  aviso('frente', 2.21, 2.61, 2.57, 2.73, ZF - 0.04, '104-29', {fondo: 0x2d4034, tinta: 0xe8e4d0});

  // Tiled eave over the gate
  tejas(0, 4.6, -0.28, 0.75, 2.78, 3.12, [0xa9503f, 0xb55c49, 0x9c4a3b, 0xb86650, 0xa2584a]);
  caja(0, 4.57, 2.88, 3.12, 0.72, 0.84, 'concreto', 0x77736b);

  // ---------- Front right: white wall with the arched window ----------
  const ZR = 3.8, ZI = 4.02, YT = 2.95;
  const A0 = 6.6, A1 = 7.95, AB = 0.65, AC = (A0 + A1) / 2, AR = (A1 - A0) / 2, AS = 2.0;
  caja(4.57, 9.1, 0, YT, ZI, ZU, 'liso', BLANCO);
  caja(4.57, A0, 0, YT, ZR, ZI, 'liso', BLANCO);
  caja(A1, 9.1, 0, YT, ZR, ZI, 'liso', BLANCO);
  caja(A0, A1, 0, AB, ZR, ZI, 'liso', BLANCO);
  const NA = 14;
  for (let i = 0; i < NA; i++){
    const t0 = Math.PI * (1 - i / NA), t1 = Math.PI * (1 - (i + 1) / NA);
    const xa = AC + AR * Math.cos(t0), ya = AS + AR * Math.sin(t0);
    const xb = AC + AR * Math.cos(t1), yb = AS + AR * Math.sin(t1);
    cuad([xa, ya, ZR], [xb, yb, ZR], [xb, YT, ZR], [xa, YT, ZR], 'liso', BLANCO);
    cuad([xa, ya, ZR], [xb, yb, ZR], [xb, yb, ZI], [xa, ya, ZI], 'liso', 0xd8cfb8);
    // Arched head of the glazing
    cuad([xa, AS, ZI - 0.03], [xb, AS, ZI - 0.03], [xb, yb, ZI - 0.03], [xa, ya, ZI - 0.03], 'vidrio', 0x59605f);
  }
  pano('frente', A0, A1, AB, AS, ZI - 0.03, 'vidrio', 0x59605f);
  // Curtains and timber mullions
  for (let i = 0; i < 6; i++){
    const x = A0 + 0.08 + i * 0.1;
    const top = AS + Math.sqrt(Math.max(0, AR * AR - Math.pow(x - AC, 2))) - 0.05;
    pano('frente', x, x + 0.05, AB + 0.05, top, ZI - 0.04, 'liso', 0xa79d8b);
  }
  caja(AC - 0.04, AC + 0.04, AB, AS + AR - 0.03, ZI - 0.08, ZI, 'liso', 0xc9b48c);
  caja(AC + 0.3, AC + 0.37, AB, AS + 0.54, ZI - 0.08, ZI, 'liso', 0xc9b48c);
  // Wrought-iron grille
  for (let i = 1; i < 6; i++){
    const x = A0 + (A1 - A0) * i / 6;
    caja(x - 0.01, x + 0.01, AB, 2.08, ZR + 0.06, ZR + 0.08, 'metal', 0x1e1e1e);
  }
  for (const y of [0.95, 1.5, 2.06])
    caja(A0, A1, y, y + 0.025, ZR + 0.055, ZR + 0.085, 'metal', 0x1e1e1e);
  caja(A0 - 0.04, A1 + 0.04, AB - 0.07, AB, ZR - 0.05, ZR + 0.2, 'liso', 0xf1eee6);
  // Thicker band at the top left of the wall
  caja(4.6, 6.4, 2.58, YT, ZR - 0.06, ZR, 'liso', 0xe2dccb);

  // Weathered tiles over the wall and fibre-cement sheets behind
  tejas(4.6, 9.1, 3.58, 4.6, 2.95, 3.28, [0xb0593c, 0x9a4a35, 0xc06c4a, 0x6f4a3c, 0xa8553d, 0x84503f]);
  caja(4.6, 9.1, 2.9, 3.3, 4.57, 4.7, 'concreto', 0x9b9890);
  const NO = 22, wo = 4.5 / NO;
  for (let i = 0; i < NO; i++){
    const x = 4.6 + i * wo, m = x + wo / 2;
    cuad([x, 3.28, 4.6], [m, 3.37, 4.6], [m, 3.47, ZU], [x, 3.38, ZU], 'concreto', 0xa5a29a);
    cuad([m, 3.37, 4.6], [x + wo, 3.28, 4.6], [x + wo, 3.38, ZU], [m, 3.47, ZU], 'concreto', 0x928f88);
  }
  caja(8.98, 9.1, 2.9, 3.3, 4.6, ZU, 'liso', BLANCO);
  // Low roof over the carport
  for (let i = 0; i < NO; i++){
    const x = i * 4.57 / NO, w = 4.57 / NO, m = x + w / 2;
    cuad([x, 2.94, 0.8], [m, 3.02, 0.8], [m, 3.14, ZU], [x, 3.06, ZU], 'concreto', 0x8f8d87);
    cuad([m, 3.02, 0.8], [x + w, 2.94, 0.8], [x + w, 3.06, ZU], [m, 3.14, ZU], 'concreto', 0x7d7b76);
  }
  // Electric-fence post beside the party wall
  caja(4.28, 4.32, 2.9, 4.4, 5.9, 5.94, 'metal', 0x222222);
  for (let k = 0; k < 4; k++)
    caja(4.24, 4.36, 3.6 + k * 0.2, 3.63 + k * 0.2, 5.89, 5.95, 'metal', 0x222222);

  // ---------- Rear wing and back facade ----------
  caja(0, 2.45, 0, 2.8, ZB, 26.9, 'liso', 0xdedacd);
  caja(0, 2.45, 2.8, 2.95, ZB, 26.95, 'concreto', GRIS);
  ventana('fondo', 0.6, 1.8, 1.0, 2.1, 26.9, {vidrio: VIDRIO, marco: 0x55575a, nx: 2});
  ventana('der', 20.5, 22.0, 1.0, 2.1, 2.45, {vidrio: VIDRIO, marco: 0x55575a, nx: 2});
  ventana('der', 23.5, 25.0, 1.0, 2.1, 2.45, {vidrio: VIDRIO, marco: 0x55575a, nx: 2});
  ventana('fondo', 0.7, 2.0, 3.9, 5.0, ZB, {vidrio: VIDRIO, marco: 0x3a3b3d, nx: 2});
  ventana('fondo', 2.8, 4.1, 3.9, 5.0, ZB, {vidrio: VIDRIO, marco: 0x3a3b3d, nx: 2});
  ventana('fondo', 5.1, 6.5, 3.9, 5.0, ZB, {vidrio: VIDRIO, marco: 0xd9d6cc, nx: 2});
  ventana('fondo', 7.3, 8.5, 3.9, 5.0, ZB, {vidrio: VIDRIO, marco: 0xd9d6cc, nx: 2});
  ventana('fondo', 2.9, 4.2, 0.1, 2.2, ZB, {vidrio: VIDRIO, marco: 0x3a3b3d, nx: 2});
  ventana('fondo', 5.2, 8.0, 0.1, 2.2, ZB, {vidrio: VIDRIO, marco: 0xd9d6cc, nx: 4});
}
