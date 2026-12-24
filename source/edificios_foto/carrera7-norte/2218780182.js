export const medidas = { ancho: 17.7, fondo: 15.2, alto: 17.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xab6442, LAD2 = 0x97593f, BLA = 0xe6e6e3, NEG = 0x24262a, VID = 0x8b9a9c, VOS = 0x4a5558;
  const SOF = 0xb9b4a6, TEC = 0x8d8c88, PAS = 0x5f8a3a;
  const B = 3.9, T = 15.2, H = 1.45, G = 1.4;
  const S = f => B + 1.2 + 2.65 * f;

  // box attached to a wall plane, projecting d outwards
  function pieza(cara, a0, a1, y0, y1, p, d, mat, col){
    if (cara === 'frente') caja(a0, a1, y0, y1, p - d, p, mat, col);
    else if (cara === 'fondo') caja(a0, a1, y0, y1, p, p + d, mat, col);
    else if (cara === 'izq') caja(p - d, p, y0, y1, a0, a1, mat, col);
    else caja(p, p + d, y0, y1, a0, a1, mat, col);
  }
  // window with black frame, narrow side lights and dark sill
  function vent(cara, a0, a1, y0, y1, p, ladoA, ladoB, vid){
    ventana(cara, a0, a1, y0, y1, p, {vidrio: vid || VID, marco: NEG, grosor: 0.07, saliente: 0.06});
    if (ladoA) pieza(cara, a0 + 0.38, a0 + 0.44, y0, y1, p, 0.05, 'metal', NEG);
    if (ladoB) pieza(cara, a1 - 0.44, a1 - 0.38, y0, y1, p, 0.05, 'metal', NEG);
  }
  // window with security bars
  function reja(cara, a0, a1, y0, y1, p){
    ventana(cara, a0, a1, y0, y1, p, {vidrio: VOS, marco: NEG, grosor: 0.08, saliente: 0.06});
    const n = Math.max(2, Math.round((a1 - a0) / 0.2));
    for (let i = 1; i < n; i++){
      const a = a0 + (a1 - a0) * i / n;
      pieza(cara, a - 0.013, a + 0.013, y0, y1, p, 0.1, 'metal', NEG);
    }
    for (let j = 1; j < 4; j++){
      const y = y0 + (y1 - y0) * j / 4;
      pieza(cara, a0, a1, y - 0.015, y + 0.015, p, 0.09, 'metal', NEG);
    }
  }
  // brick skin made of bands and piers, leaving recessed window openings
  function piel(cara, a0, a1, p, d, huecos){
    pieza(cara, a0, a1, B, S(0), p, d, 'ladrillo', LAD);
    for (let f = 0; f < 4; f++){
      const y0 = S(f), y1 = y0 + H;
      pieza(cara, a0, a1, y1, f < 3 ? S(f + 1) : T, p, d, 'ladrillo', LAD);
      let a = a0;
      for (const h of huecos){
        if (h[0] - a > 0.02) pieza(cara, a, h[0], y0, y1, p, d, 'ladrillo', LAD);
        a = h[1];
        vent(cara, h[0], h[1], y0, y1, p, h[2], h[3]);
        pieza(cara, h[0], h[1], y0 - 0.02, y0 + 0.05, p, d + 0.04, 'metal', NEG);
      }
      if (a1 - a > 0.02) pieza(cara, a, a1, y0, y1, p, d, 'ladrillo', LAD);
    }
  }

  // ---------- GROUND FLOOR (recessed under the overhang) ----------
  caja(4.0, 16.7, 0, B, 1.5, 14.95, 'ladrillo', LAD2);
  caja(3.3, 4.0, 0, B, 3.1, 6.6, 'liso', BLA);

  // raised garden strips with brick retaining wall
  caja(4.0, 14.2, 0, G, 0.1, 1.5, 'ladrillo', LAD2);
  techo(4.15, 14.05, 0.25, 1.5, G + 0.015, 'liso', PAS);
  caja(14.2, 17.15, 0, G, 1.3, 1.5, 'ladrillo', LAD2);
  caja(16.7, 17.15, 0, G, 1.5, 12.0, 'ladrillo', LAD2);
  techo(16.7, 17.05, 1.5, 11.9, G + 0.015, 'liso', PAS);
  caja(4.0, 14.2, G, G + 0.06, 0.06, 0.24, 'ladrillo', 0x7f4b38);

  // front ground-floor windows
  reja('frente', 11.7, 13.9, 1.95, 3.82, 1.5);
  reja('frente', 14.6, 16.62, 1.95, 3.82, 1.5);
  pieza('frente', 11.6, 14.0, 1.87, 1.95, 1.5, 0.1, 'metal', NEG);
  pieza('frente', 14.5, 16.7, 1.87, 1.95, 1.5, 0.1, 'metal', NEG);
  ventana('frente', 5.7, 6.4, 3.0, 3.75, 1.5, {vidrio: VOS, marco: NEG});
  ventana('frente', 6.75, 7.4, 3.35, 3.75, 1.5, {vidrio: VOS, marco: NEG});
  ventana('frente', 8.0, 9.6, 3.0, 3.75, 1.5, {vidrio: VOS, marco: NEG, nx: 2});
  // wall lamps
  caja(10.5, 10.72, 3.4, 3.62, 1.32, 1.5, 'liso', 0xd8d2c0);
  caja(16.7, 16.88, 3.4, 3.62, 3.4, 3.62, 'liso', 0xd8d2c0);
  // small metal lettering by the entrance
  for (let i = 0; i < 3; i++) caja(4.35 + i * 0.17, 4.47 + i * 0.17, 2.95, 3.15, 1.46, 1.5, 'metal', NEG);
  caja(5.05, 5.1, 2.85, 3.2, 1.46, 1.5, 'metal', NEG);
  for (let i = 0; i < 4; i++) caja(4.6 + i * 0.17, 4.72 + i * 0.17, 2.6, 2.8, 1.46, 1.5, 'metal', NEG);

  // right side ground-floor windows
  vent('der', 5.3, 7.4, 2.0, 3.75, 16.7, true, false, VOS);
  ventana('der', 7.75, 8.4, 2.7, 3.75, 16.7, {vidrio: VOS, marco: NEG});
  ventana('der', 9.0, 14.6, 2.0, 3.7, 16.7, {vidrio: 0xa9bcbc, marco: NEG, nx: 5, ny: 2});
  ventana('der', 3.0, 5.0, 0.75, 1.25, 17.15, {vidrio: 0x2c3234, marco: NEG, nx: 6});

  // ---------- FRONT BRICK VOLUME ----------
  caja(4.0, 14.3, B, T, 0.18, 6.6, 'ladrillo', LAD);
  piel('frente', 4.0, 14.3, 0.18, 0.18, [
    [4.0, 6.4, false, true], [7.05, 9.5, true, true], [10.2, 12.8, true, true]
  ]);
  for (let f = 0; f < 4; f++) // corner return of the leftmost windows
    ventana('izq', 0.18, 1.25, S(f), S(f) + H, 4.0, {vidrio: VID, marco: NEG});
  cuad([4.0, B - 0.01, 0], [14.3, B - 0.01, 0], [14.3, B - 0.01, 1.5], [4.0, B - 0.01, 1.5], 'liso', SOF);
  caja(4.0, 14.3, B - 0.06, B, 0, 0.06, 'metal', 0x4a4742);
  caja(4.0, 14.3, T, T + 0.3, 0, 0.2, 'ladrillo', LAD);
  caja(3.98, 14.33, T + 0.3, T + 0.38, -0.05, 0.25, 'metal', NEG);
  caja(14.1, 14.3, T, T + 0.3, 0.2, 1.25, 'ladrillo', LAD);

  // ---------- WHITE CORNER VOLUME ----------
  caja(14.3, 17.15, B, T + 0.5, 1.25, 5.2, 'liso', BLA);
  cuad([14.3, B - 0.01, 1.25], [17.15, B - 0.01, 1.25], [17.15, B - 0.01, 1.5], [14.3, B - 0.01, 1.5], 'liso', SOF);
  cuad([16.7, B - 0.01, 1.5], [17.15, B - 0.01, 1.5], [17.15, B - 0.01, 5.2], [16.7, B - 0.01, 5.2], 'liso', SOF);
  caja(14.3, 17.17, B - 0.05, B + 0.02, 1.22, 1.3, 'metal', 0x4a4742);
  caja(17.1, 17.18, B - 0.05, B + 0.02, 1.3, 5.2, 'metal', 0x4a4742);
  for (let f = 0; f < 4; f++){
    const y0 = S(f), y1 = y0 + H;
    vent('frente', 14.6, 17.15, y0, y1, 1.25, true, false);
    vent('der', 1.25, 2.5, y0, y1, 17.15, false, true);
    caja(14.55, 17.24, y0 - 0.07, y0, 1.15, 1.25, 'metal', NEG);
    caja(17.15, 17.24, y0 - 0.07, y0, 1.25, 2.55, 'metal', NEG);
    caja(14.55, 17.24, y1, y1 + 0.06, 1.15, 1.25, 'metal', NEG);
    caja(17.15, 17.24, y1, y1 + 0.06, 1.25, 2.55, 'metal', NEG);
  }
  caja(14.3, 17.2, T + 0.5, T + 0.57, 1.2, 5.2, 'metal', 0x55575a);
  // street nameplate
  caja(17.15, 17.18, B + 0.2, B + 0.48, 1.4, 1.85, 'metal', 0x4d7a70);

  // ---------- RIGHT BRICK VOLUME ----------
  caja(5.1, 17.4, B, T, 5.2, 12.1, 'ladrillo', LAD);
  piel('der', 5.2, 12.1, 17.4, 0.15, [[6.0, 8.6, true, false], [9.4, 11.95, true, false]]);
  cuad([16.7, B - 0.01, 5.2], [17.55, B - 0.01, 5.2], [17.55, B - 0.01, 12.1], [16.7, B - 0.01, 12.1], 'liso', SOF);
  caja(17.3, 17.58, T, T + 0.08, 5.2, 12.1, 'metal', NEG);

  // ---------- REAR WHITE VOLUME ----------
  caja(5.1, 16.95, B, T, 12.1, 14.95, 'liso', BLA);
  cuad([16.7, B - 0.01, 12.1], [16.95, B - 0.01, 12.1], [16.95, B - 0.01, 14.95], [16.7, B - 0.01, 14.95], 'liso', SOF);
  for (let f = 0; f < 4; f++){
    const y0 = S(f), y1 = y0 + H;
    vent('der', 12.35, 14.9, y0, y1, 16.95, true, false);
    pieza('der', 12.3, 14.95, y0 - 0.07, y0, 16.95, 0.09, 'metal', NEG);
    // inferred rear windows
    vent('fondo', 14.6, 16.9, y0, y1, 14.95, true, false);
    vent('fondo', 10.8, 13.2, y0, y1, 14.95, true, true);
    vent('fondo', 7.0, 9.4, y0, y1, 14.95, true, true);
    pieza('fondo', 5.1, 14.1, y0 - 0.12, y0, 14.95, 0.08, 'ladrillo', LAD);
  }
  ventana('fondo', 6.5, 9.0, 2.2, 3.5, 14.95, {vidrio: VOS, marco: NEG, nx: 3});
  ventana('fondo', 11.0, 13.5, 2.2, 3.5, 14.95, {vidrio: VOS, marco: NEG, nx: 3});

  // oblique rear-left party wall
  caja(3.3, 4.0, B, T, 3.1, 6.6, 'liso', BLA);
  cuad([5.1, 0, 6.6], [3.75, 0, 14.9], [3.75, T, 14.9], [5.1, T, 6.6], 'liso', BLA);
  pano('fondo', 3.75, 5.1, 0, T, 14.9, 'liso', BLA);
  cuad([5.1, T, 6.6], [5.1, T, 10.75], [5.1, T, 14.9], [3.75, T, 14.9], 'concreto', TEC);

  // ---------- RECESSED ENTRANCE / STAIR STRIP ----------
  caja(0.1, 4.0, B - 0.2, T - 0.2, 1.6, 3.15, 'liso', BLA);
  caja(0.1, 4.0, 0, B - 0.2, 2.3, 3.15, 'liso', BLA);
  caja(0.1, 0.45, 0, B - 0.2, 1.6, 2.3, 'liso', BLA);
  cuad([0.1, B - 0.21, 1.6], [4.0, B - 0.21, 1.6], [4.0, B - 0.21, 2.3], [0.1, B - 0.21, 2.3], 'liso', SOF);
  caja(1.55, 3.15, B - 0.2, T - 0.2, 1.3, 1.6, 'ladrillo', LAD);
  cuad([1.55, B - 0.21, 1.3], [3.15, B - 0.21, 1.3], [3.15, B - 0.21, 1.6], [1.55, B - 0.21, 1.6], 'liso', SOF);
  for (let f = 0; f < 4; f++){
    const y0 = S(f) - 0.05, y1 = y0 + H;
    ventana('frente', 1.55, 3.15, y0, y1, 1.3, {vidrio: VOS, marco: NEG, nx: 2});
    pano('izq', 1.3, 1.6, y0, y1, 1.54, 'vidrio', VOS);
    pano('der', 1.3, 1.6, y0, y1, 3.16, 'vidrio', VOS);
  }
  // entrance gate and steps
  reja('frente', 0.6, 3.9, G, 3.6, 2.3);
  caja(2.1, 2.2, G, 3.6, 2.2, 2.3, 'metal', NEG);
  for (let i = 0; i < 8; i++)
    caja(0.45, 4.0, 0, G * (i + 1) / 8, 0.1 + i * 0.2, i < 7 ? 0.3 + i * 0.2 : 2.3, 'concreto', i % 2 ? 0x84584a : 0x8d6051);
  // glazed crown over the strip
  caja(0.2, 4.0, T - 0.2, T + 0.75, 1.75, 3.1, 'liso', 0x55595c);
  ventana('frente', 0.2, 4.0, T - 0.15, T + 0.75, 1.75, {vidrio: VOS, marco: NEG, nx: 5});
  ventana('izq', 1.75, 3.1, T - 0.15, T + 0.75, 0.2, {vidrio: VOS, marco: NEG, nx: 2});
  caja(0.12, 4.0, T + 0.75, T + 0.83, 1.6, 3.15, 'metal', NEG);

  // ---------- ROOF AND GLAZED PENTHOUSE ----------
  techo(4.0, 14.1, 0.2, 5.2, T + 0.015, 'concreto', TEC);
  const P = T + 1.1, R = T + 1.95;
  caja(6.5, 16.85, T, P, 5.2, 14.8, 'liso', 0xd9dad8);
  ventana('der', 5.3, 14.75, T + 0.1, P, 16.85, {vidrio: VID, marco: NEG, nx: 8});
  ventana('frente', 6.6, 14.2, T + 0.1, P, 5.2, {vidrio: VID, marco: NEG, nx: 6});
  ventana('fondo', 7.0, 16.5, T + 0.1, P, 14.8, {vidrio: VID, marco: NEG, nx: 7});
  // gable ends and sloping roof
  for (const z of [5.2, 14.8])
    cuad([6.5, P, z], [16.85, P, z], [11.8, R, z], [11.6, R, z], 'liso', 0xdfe0de);
  cuad([16.95, P, 5.1], [16.95, P, 14.9], [11.7, R + 0.02, 14.9], [11.7, R + 0.02, 5.1], 'metal', 0x85898b);
  cuad([6.4, P, 5.1], [6.4, P, 14.9], [11.7, R + 0.02, 14.9], [11.7, R + 0.02, 5.1], 'metal', 0x85898b);
  caja(16.85, 16.98, P - 0.06, P + 0.04, 5.1, 14.9, 'metal', NEG);
  caja(6.5, 16.98, P - 0.06, P + 0.03, 5.1, 5.2, 'metal', NEG);
}
