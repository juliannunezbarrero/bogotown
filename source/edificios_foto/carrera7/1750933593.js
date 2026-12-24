export const medidas = { ancho: 22.8, fondo: 50.5, alto: 34 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x3b3d43, GRIS_OSC = 0x2b2d32, NEGRO = 0x111215, MARCO = 0x4a4643;
  const MARRON = [0x2c1e1b, 0x30211d, 0x281c1a];
  const VIDRIOS = [0x59616a, 0x3b424a, 0x77797a, 0x485058, 0x8b8a84, 0x343a42];
  const PB = 4.6, H = 3.1, ANTEPECHO = 1.92, NP = 8;
  const YB = PB + NP * H;            // roof slab of the main body (29.4)
  const YP = YB + 0.6;               // parapet
  const X0 = 4.85, X1 = 22.7, Z0 = 1.8, Z1 = 50.3;
  const FI = 8.25, FD = 19.15;       // outer edges of the front tower
  const AI = 9.55, AD = 17.95;       // inner edges of its two fins
  const ZF = 0.2, ZV = 0.8, ZC = -1.3;
  const YCH = 26.8, YC = 28.3, YT = 34;

  // bar projecting s metres from wall plane p
  function barra(cara, a0, a1, y0, y1, p, s, color){
    if (cara === 'frente') caja(a0, a1, y0, y1, p - s, p + 0.02, 'metal', color);
    else if (cara === 'fondo') caja(a0, a1, y0, y1, p - 0.02, p + s, 'metal', color);
    else if (cara === 'izq') caja(p - s, p + 0.02, y0, y1, a0, a1, 'metal', color);
    else caja(p - 0.02, p + s, y0, y1, a0, a1, 'metal', color);
  }
  function fuera(cara, p, d){
    return (cara === 'frente' || cara === 'izq') ? p - d : p + d;
  }

  // curtain wall: tall brown glass spandrels alternating with window bands
  // relieve: 2 = all vertical bars solid, 1 = only window mullions solid, 0 = flat verticals
  function cortina(cara, a0, a1, p, nPanel, nVent, pisos, semilla, relieve){
    const wp = (a1 - a0) / nPanel, wv = (a1 - a0) / nVent;
    for (let f = 0; f < pisos; f++){
      const y = PB + f * H, yv = y + ANTEPECHO, yt = y + H;
      pano(cara, a0, a1, y, yv, fuera(cara, p, 0.03), 'vidrio', MARRON[f % 3]);
      for (let i = 0; i < nVent; i++){
        const c = VIDRIOS[(i * 5 + f * 7 + ((i * f) % 4) + semilla) % VIDRIOS.length];
        pano(cara, a0 + i * wv, a0 + (i + 1) * wv, yv, yt, fuera(cara, p, 0.03), 'vidrio', c);
      }
      barra(cara, a0, a1, yv - 0.03, yv + 0.04, p, 0.08, MARCO);
      barra(cara, a0, a1, yt - 0.04, yt + 0.03, p, 0.08, MARCO);
      for (let i = 0; i <= nVent; i++){
        const a = Math.min(a1 - 0.05, Math.max(a0, a0 + i * wv - 0.025));
        if (relieve >= 1) barra(cara, a, a + 0.05, yv, yt, p, 0.07, MARCO);
        else pano(cara, a, a + 0.05, yv, yt, fuera(cara, p, 0.06), 'metal', MARCO);
      }
      for (let i = 1; i < nPanel; i++){
        const a = a0 + i * wp;
        if (relieve >= 2) barra(cara, a - 0.015, a + 0.015, y, yv, p, 0.05, 0x3d302c);
        else pano(cara, a - 0.015, a + 0.015, y, yv, fuera(cara, p, 0.05), 'metal', 0x3d302c);
      }
    }
  }

  // ---------- MAIN BODY ----------
  caja(X0, X1, 0, YB, Z0, Z1, 'liso', GRIS_OSC);
  techo(X0, X1, Z0, Z1, YB + 0.02, 'concreto', 0x77757a);
  caja(X0, FI, YB, YP, Z0, Z0 + 0.25, 'liso', GRIS);
  caja(FD, X1, YB, YP, Z0, Z0 + 0.25, 'liso', GRIS);
  caja(X0, X1, YB, YP, Z1 - 0.25, Z1, 'liso', GRIS);
  caja(X0, X0 + 0.25, YB, YP, Z0, 22, 'liso', GRIS);
  caja(X0, X0 + 0.25, YB, YP, 30.7, Z1, 'liso', GRIS);
  caja(X1 - 0.25, X1, YB, YP, Z0, Z1, 'liso', GRIS);

  cortina('frente', X0, FI, Z0, 3, 2, NP, 1, 2);
  cortina('frente', FD, X1, Z0, 3, 2, NP, 3, 2);
  cortina('izq', Z0, 21.95, X0, 16, 16, NP, 0, 1);
  cortina('izq', 30.75, Z1, X0, 14, 14, NP, 2, 0);
  cortina('der', Z0, Z1, X1, 24, 24, NP, 4, 0);
  cortina('fondo', X0, X1, Z1, 12, 12, NP, 5, 0);

  // slatted metal eave along the left roof edge
  for (let i = 0; i < 16; i++){
    const z = Z0 + 0.15 + i * 1.25;
    cuad([4.76, YP - 0.1, z], [4.76, YP - 0.1, z + 1.05],
         [5.7, YP + 0.45, z + 1.05], [5.7, YP + 0.45, z], 'metal', 0x90969b);
    caja(5.55, 5.63, YB, YP + 0.4, z + 0.45, z + 0.53, 'metal', 0x55585c);
  }
  caja(4.76, X0 + 0.1, YP - 0.16, YP - 0.06, Z0, 21.95, 'metal', 0x777c80);

  // ---------- GROUND FLOOR OF THE BODY ----------
  const vpb = {vidrio: 0x20252a, marco: 0x24262a, saliente: 0.05};
  ventana('frente', X0 + 0.15, FI - 0.1, 0.15, 3.6, Z0, {...vpb, nx: 2, ny: 2});
  ventana('frente', FD + 0.1, X1 - 0.15, 0.15, 3.6, Z0, {...vpb, nx: 2, ny: 2});
  for (let i = 0; i < 6; i++){
    const z = 2.2 + i * 3.25;
    ventana('izq', z, z + 2.9, 0.5, 3.6, X0, {...vpb, nx: 2, ny: 2});
  }
  for (let i = 0; i < 5; i++){
    const z = 31.4 + i * 3.75;
    ventana('izq', z, z + 3.2, 0.8, 3.6, X0, {...vpb, nx: 2});
  }
  for (let i = 0; i < 10; i++){
    const z = 2.6 + i * 4.75;
    ventana('der', z, z + 3.6, 0.8, 3.6, X1, {...vpb, nx: 2});
  }
  for (let i = 0; i < 4; i++){
    const x = 5.4 + i * 4.3;
    ventana('fondo', x, x + 3.5, 0.8, 3.6, Z1, {...vpb, nx: 2});
  }

  // ---------- FRONT TOWER: two fins and glass between them ----------
  caja(FI, AI, 0, YC, ZF, 2.6, 'liso', GRIS);
  caja(AD, FD, 0, YC, ZF, 2.6, 'liso', GRIS);
  caja(AI, AD, 3.6, YC, ZV, 2.6, 'liso', GRIS_OSC);
  cuad([AI, 3.6, ZV], [AD, 3.6, ZV], [AD, 3.6, Z0], [AI, 3.6, Z0], 'liso', NEGRO);
  // horizontal construction joints on the fins
  for (let f = 0; f < 7; f++){
    const y = PB + f * H;
    pano('frente', FI, AI, y, y + 0.03, ZF - 0.01, 'liso', GRIS_OSC);
    pano('frente', AD, FD, y, y + 0.03, ZF - 0.01, 'liso', GRIS_OSC);
    pano('izq', ZF, Z0, y, y + 0.03, FI - 0.01, 'liso', GRIS_OSC);
    pano('der', ZF, Z0, y, y + 0.03, FD + 0.01, 'liso', GRIS_OSC);
  }
  cortina('frente', AI, AD, ZV, 10, 5, 7, 2, 2);
  pano('frente', AI, AD, PB + 7 * H, 27, ZV - 0.03, 'vidrio', MARRON[0]);
  pano('frente', AI, AD, 27, YC, ZV - 0.03, 'vidrio', 0x0c0d10);
  barra('frente', AI, AD, 26.97, 27.05, ZV, 0.1, MARCO);

  // recessed lobby
  ventana('frente', AI + 0.05, 12.2, 0.1, 3.55, Z0, {...vpb, nx: 2, ny: 2});
  ventana('frente', 12.3, 15.1, 0.05, 2.6, Z0, {vidrio: 0x30383e, marco: 0x777b7e, saliente: 0.08, nx: 4});
  ventana('frente', 12.3, 15.1, 2.68, 3.55, Z0, {...vpb, nx: 2});
  ventana('frente', 15.2, AD - 0.05, 0.1, 3.55, Z0, {...vpb, nx: 2, ny: 2});
  // sign band
  pano('frente', AI, AD, 3.6, PB, ZV - 0.03, 'liso', NEGRO);
  aviso('frente', AI + 0.1, 14.4, 3.68, 4.5, ZV - 0.06, 'Colpensiones', {fondo: NEGRO, tinta: 0xc9cdd1});
  aviso('frente', 15.1, 17.7, 3.85, 4.25, ZV - 0.06, 'Sede Administrativa', {fondo: NEGRO, tinta: 0xb4b8bc});

  // ---------- PROJECTING CROWN ----------
  caja(FI, FD, YC, YT - 0.02, ZC, 6.2, 'liso', GRIS);
  techo(FI + 0.2, FD - 0.2, ZC + 0.2, 6, YT, 'concreto', 0x6b6a6e);
  cuad([AI, YC, ZC], [AD, YC, ZC], [AD, YC, ZV], [AI, YC, ZV], 'liso', NEGRO);
  // chamfered brackets where the fins grow outward
  for (const [a, b] of [[FI, AI], [AD, FD]]){
    cuad([a, YCH, ZF], [b, YCH, ZF], [b, YC, ZC], [a, YC, ZC], 'liso', GRIS_OSC);
    for (const x of [a, b]){
      cuad([x, YCH, ZF], [x, (YCH + YC) / 2, (ZF + ZC) / 2], [x, YC, ZC], [x, YC, ZF], 'liso', GRIS);
    }
  }
  // crown glazing
  ventana('frente', FI + 0.45, FD - 0.45, YC + 0.25, 31.55, ZC,
    {vidrio: 0x292727, marco: 0x4b4b4e, grosor: 0.09, saliente: 0.08, nx: 6, ny: 2});
  // main sign
  aviso('frente', FI + 0.6, FD - 0.6, 31.9, 33.75, ZC - 0.04, 'AURORA', {fondo: GRIS, tinta: 0xc3c7ca});
  // fan-shaped logo on both sides of the crown
  for (const x of [FI - 0.04, FD + 0.04]){
    for (let i = 0; i < 5; i++){
      const zb = -0.7 + i * 0.48;
      const zt = -0.15 + i * 0.12;
      const yb = 31.75 + i * 0.1;
      cuad([x, yb, zb], [x, yb + 0.03, zb + 0.3], [x, 33.5, zt + 0.08], [x, 33.5, zt], 'metal', 0xd2d5d8);
    }
  }

  // ---------- LEFT REAR CORE TOWER ----------
  const TX0 = 0.2, TX1 = 9.5, TZ0 = 22.0, TZ1 = 30.7, YTT = 33.4;
  caja(TX0, TX1, 0, YTT, TZ0, TZ1, 'liso', GRIS);
  techo(TX0 + 0.2, TX1 - 0.2, TZ0 + 0.2, TZ1 - 0.2, YTT + 0.02, 'concreto', 0x6b6a6e);
  // tall narrow glazed slot facing the street
  for (let f = 0; f < 9; f++){
    const y = PB + f * 2.95;
    ventana('frente', 1.55, 2.95, y, y + 2.95, TZ0,
      {vidrio: f % 2 ? 0x48515a : 0x39414a, marco: 0x858b90, grosor: 0.05, nx: 2, ny: 3});
    ventana('fondo', 1.55, 2.95, y + 0.8, y + 2.1, TZ1,
      {vidrio: 0x39414a, marco: 0x55595d});
    ventana('izq', 25.7, 27.0, y + 0.8, y + 2.1, TX0,
      {vidrio: 0x39414a, marco: 0x55595d});
  }
  // service door and joints
  pano('frente', 1.6, 2.9, 0, 2.4, TZ0 - 0.03, 'metal', 0x25272b);
  for (let f = 1; f < 10; f++){
    pano('izq', TZ0, TZ1, f * 3.1 + 1.5, f * 3.1 + 1.53, TX0 - 0.01, 'liso', GRIS_OSC);
  }

  // ---------- ROOF EQUIPMENT ----------
  caja(13, 19, YB, YB + 2.7, 23, 30, 'concreto', 0x55565b);
  techo(13, 19, 23, 30, YB + 2.72, 'concreto', 0x737277);
  pano('frente', 15.2, 16.2, YB + 0.05, YB + 2.1, 22.97, 'metal', 0x303338);
  for (let i = 0; i < 3; i++){
    const z = 34 + i * 4.2;
    caja(11, 14, YB, YB + 1.4, z, z + 2.4, 'metal', 0x8b8f92);
    pano('frente', 11.2, 13.8, YB + 0.2, YB + 1.2, z - 0.02, 'metal', 0x4b4f53);
    caja(17, 18.6, YB, YB + 1.1, z, z + 1.6, 'metal', 0x9a9d9f);
  }
}
