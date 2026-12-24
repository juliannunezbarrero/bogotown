export const medidas = { ancho: 30.1, fondo: 18.2, alto: 21.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa8694f, LAD2 = 0x945841, LADC = 0xb98468, SOF = 0xd3cdc0;
  const NEG = 0x231f1e, BLANCO = 0xdad7ce, TECHO = 0x8b8780;
  const PB = 3.0, FH = 2.65, N = 6, YT = PB + N * FH, YP = YT + 0.6;
  const W0 = 0.75, W1 = 2.2;
  const vid = [0x56646a, 0x8f9a98, 0x4b585e, 0x74827f];

  // ---------- Main volumes ----------
  caja(1.1, 29.8, 0, PB, 2.6, 13.9, 'ladrillo', LAD);
  caja(1.1, 29.8, PB, YT, 1.4, 13.9, 'ladrillo', LAD);
  caja(1.1, 12.1, 0, YT, 13.9, 18.0, 'ladrillo', LAD);
  caja(18.1, 29.8, 0, YT, 13.9, 18.0, 'ladrillo', LAD);

  // Backing of the projecting bays
  caja(0.9, 4.6, PB, YT, 0.8, 3.0, 'ladrillo', LAD);
  caja(5.6, 10.0, PB, YT, 0.8, 1.4, 'ladrillo', LAD);
  caja(19.8, 24.2, PB, YT, 0.8, 1.4, 'ladrillo', LAD);
  caja(25.2, 30.0, PB, YT, 0.8, 3.0, 'ladrillo', LAD);

  // ---------- Brick skin with truly recessed windows and sloping sills ----------
  function muro(x0, x1, zf, huecos, seed){
    const zb = zf + 0.3;
    let x = x0;
    for (const h of huecos){
      if (h[0] > x) caja(x, h[0], PB, YP, zf, zb, 'ladrillo', LAD);
      const alto0 = h[3] ? 1.2 : W0;
      let y = PB;
      for (let f = 0; f < N; f++){
        const yf = PB + f * FH, a = yf + alto0, b = yf + W1;
        caja(h[0], h[1], y, a - 0.22, zf, zb, 'ladrillo', LAD);
        inclinado(h[0], h[1], a - 0.22, zf, a, zb, 'ladrillo', LADC);
        ventana('frente', h[0], h[1], a, b, zb,
          {vidrio: vid[(f * 3 + seed + Math.floor(h[0])) % 4], marco: NEG, nx: h[2], ny: 1, grosor: 0.06});
        y = b;
      }
      caja(h[0], h[1], y, YP, zf, zb, 'ladrillo', LAD);
      x = h[1];
    }
    if (x < x1) caja(x, x1, PB, YP, zf, zb, 'ladrillo', LAD);
    // soldier courses above each window row
    for (let f = 0; f < N; f++){
      const yl = PB + f * FH + W1;
      caja(x0, x1, yl, yl + 0.2, zf - 0.02, zf, 'ladrillo', LAD2);
    }
    caja(x0, x1, PB, PB + 0.2, zf - 0.02, zf, 'ladrillo', LAD2);
    caja(x0, x1, YP - 0.2, YP, zf - 0.02, zf, 'ladrillo', LAD2);
    // pale soffit of the overhang
    cuad([x0, PB, zf], [x1, PB, zf], [x1, PB, 2.6], [x0, PB, 2.6], 'liso', SOF);
  }
  muro(0.9, 4.6, 0.5, [[1.4, 3.9, 3]], 1);
  muro(5.6, 10.0, 0.5, [[6.9, 9.4, 3]], 2);
  muro(10.0, 19.8, 1.1, [[10.6, 12.8, 3], [13.1, 14.6, 3, 1], [15.2, 16.7, 3, 1], [17.0, 19.2, 3]], 0);
  muro(19.8, 24.2, 0.5, [[20.4, 22.9, 3]], 3);
  muro(25.2, 30.0, 0.5, [[25.9, 29.1, 3]], 1);

  // Deep piers beside the narrow recesses
  caja(5.6, 6.7, PB, YP, 0.25, 0.5, 'ladrillo', LAD);
  caja(23.1, 24.2, PB, YP, 0.25, 0.5, 'ladrillo', LAD);
  for (const p of [[5.6, 6.7], [23.1, 24.2]])
    cuad([p[0], PB, 0.25], [p[1], PB, 0.25], [p[1], PB, 0.5], [p[0], PB, 0.5], 'liso', SOF);

  // Narrow recessed strips with small windows
  for (const r of [[4.6, 5.6], [24.2, 25.2]]){
    for (let f = 0; f < N; f++){
      const yf = PB + f * FH;
      ventana('frente', r[0] + 0.08, r[1] - 0.08, yf + 1.2, yf + W1, 1.4,
        {vidrio: 0x46545a, marco: NEG, nx: 2, ny: 1, grosor: 0.06});
      caja(r[0], r[1], yf + 0.98, yf + 1.16, 1.34, 1.4, 'ladrillo', LADC);
    }
    cuad([r[0], PB, 1.4], [r[1], PB, 1.4], [r[1], PB, 2.6], [r[0], PB, 2.6], 'liso', SOF);
  }

  // White vertical duct on the axis, and small vents
  caja(14.77, 15.03, PB + 0.8, YP, 0.88, 1.1, 'liso', BLANCO);
  for (let f = 0; f < N; f++){
    const y = PB + f * FH + 0.45;
    pano('frente', 13.7, 13.95, y, y + 0.22, 1.09, 'liso', 0x7c4a38);
    pano('frente', 15.85, 16.1, y, y + 0.22, 1.09, 'liso', 0x7c4a38);
  }

  // ---------- Ground floor ----------
  ventana('frente', 1.7, 4.2, 0.9, 2.5, 2.6, {vidrio: 0x46545a, marco: NEG, nx: 3, ny: 1});
  ventana('frente', 6.0, 8.6, 0.9, 2.6, 2.6, {vidrio: 0x7b8785, marco: NEG, nx: 4, ny: 1});
  ventana('frente', 10.4, 12.0, 0.7, 2.7, 2.6, {vidrio: 0x2c3538, marco: NEG, nx: 2, ny: 1});
  ventana('frente', 12.2, 14.2, 0.05, 2.7, 2.6, {vidrio: 0x2c3538, marco: NEG, nx: 2, ny: 1});
  ventana('frente', 14.5, 19.0, 0.7, 2.7, 2.6, {vidrio: 0x2c3538, marco: NEG, nx: 5, ny: 1});
  // columns under the overhang
  caja(10.0, 10.35, 0, PB, 1.3, 2.6, 'ladrillo', LAD);
  caja(19.3, 19.7, 0, PB, 1.3, 2.6, 'ladrillo', LAD);

  // Garage door: black grille over dark glass
  pano('frente', 25.3, 28.1, 0.5, 2.9, 2.57, 'vidrio', 0x1c1f21);
  for (let i = 0; i <= 14; i++){
    const x = 25.3 + i * 0.194;
    caja(x, x + 0.05, 0.5, 2.9, 2.5, 2.6, 'metal', NEG);
  }
  for (const y of [0.5, 1.45, 2.35, 2.82])
    caja(25.3, 28.07, y, y + 0.08, 2.48, 2.6, 'metal', NEG);
  aviso('frente', 26.0, 26.4, 2.05, 2.28, 2.46, 'GARAJE', {fondo: 0xf0eee8, tinta: 0xa02020});
  aviso('frente', 27.1, 27.5, 2.05, 2.28, 2.46, 'PRIVADO', {fondo: 0xf0eee8, tinta: 0xa02020});
  caja(26.02, 26.38, 2.07, 2.26, 2.47, 2.52, 'liso', BLANCO);
  caja(27.12, 27.48, 2.07, 2.26, 2.47, 2.52, 'liso', BLANCO);
  aviso('frente', 28.4, 28.72, 2.45, 2.75, 2.58, '2.10', {fondo: 0xf0eee8, tinta: 0x8a2a22});

  // Vehicle ramp and its side planter
  inclinado(24.1, 28.4, 0.02, -1.2, 0.5, 2.6, 'concreto', 0x9b948a);
  cuad([28.4, 0, -1.2], [28.4, 0, 2.6], [28.4, 0.5, 2.6], [28.4, 0.02, -1.2], 'concreto', 0x8d867c);
  caja(28.4, 29.8, 0, 0.75, 0.6, 2.6, 'ladrillo', LAD);
  techo(28.55, 29.65, 0.75, 2.5, 0.77, 'liso', 0x4d6a35);
  caja(28.8, 29.4, 0.75, 1.3, 1.0, 1.6, 'liso', 0x55753a);
  baranda('der', 0.7, 2.5, 0.75, 29.7, {alto: 0.9, color: NEG, cada: 0.2});

  // Front garden: brick wall, planting and black fence
  function jardin(x0, x1){
    caja(x0, x1, 0, 0.95, -1.0, -0.78, 'ladrillo', LAD);
    caja(x0, x1, 0.95, 1.03, -1.03, -0.75, 'ladrillo', LADC);
    caja(x0, x0 + 0.2, 0, 0.95, -0.78, 2.6, 'ladrillo', LAD);
    caja(x1 - 0.2, x1, 0, 0.95, -0.78, 2.6, 'ladrillo', LAD);
    caja(x0 + 0.2, x1 - 0.2, 0, 0.55, -0.78, 2.6, 'liso', 0x6b6047);
    baranda('frente', x0 + 0.05, x1 - 0.05, 1.03, -0.89, {alto: 1.35, color: NEG, cada: 0.17});
    const n = Math.floor((x1 - x0) / 1.7);
    for (let i = 0; i < n; i++){
      const x = x0 + 0.6 + i * 1.7;
      caja(x, x + 0.9, 0.55, 0.95 + (i % 3) * 0.13, 0.1, 0.8, 'liso', i % 2 ? 0x4f6b36 : 0x5d7a40);
    }
  }
  jardin(1.1, 12.0);
  jardin(14.4, 24.0);
  baranda('der', -0.7, 1.2, 0.95, 23.9, {alto: 1.35, color: NEG, cada: 0.17});
  // pedestrian entrance path
  caja(12.0, 14.4, 0, 0.05, -0.9, 2.6, 'concreto', 0xa39c90);

  // ---------- Right side ----------
  const paso = 2.35, z0 = 3.6;
  caja(29.8, 30.03, PB, YP, 3.0, z0, 'ladrillo', LAD);
  for (let c = 0; c < 6; c++){
    const a = z0 + c * paso;
    if (c > 0 && c % 2 === 0) caja(29.8, 30.03, PB, YP, a - 0.25, a + 0.25, 'ladrillo', LAD);
    for (let f = 0; f < N; f++){
      const yf = PB + f * FH;
      ventana('der', a + 0.5, a + 1.85, yf + W0, yf + W1, 29.8,
        {vidrio: vid[(f + c * 2) % 4], marco: NEG, nx: 2, ny: 1});
      caja(29.8, 29.86, yf + W0 - 0.2, yf + W0 - 0.02, a + 0.4, a + 1.95, 'ladrillo', LADC);
    }
  }
  caja(29.8, 30.03, PB, YP, 17.7, 18.0, 'ladrillo', LAD);
  for (let f = 0; f <= N; f++)
    caja(29.8, 29.84, PB + f * FH - 0.1, PB + f * FH + 0.1, z0, 17.7, 'ladrillo', LAD2);

  // ---------- Left side: mostly blank party wall ----------
  for (let f = 0; f < N; f++){
    const yf = PB + f * FH;
    for (const z of [6.2, 11.4])
      ventana('izq', z, z + 1.3, yf + 0.95, yf + W1, 1.1, {vidrio: 0x56646a, marco: NEG, nx: 2, ny: 1});
    caja(1.06, 1.1, yf - 0.1, yf + 0.1, 3.5, 17.9, 'ladrillo', LAD2);
  }

  // ---------- Back ----------
  for (let f = 0; f < N; f++){
    const yf = PB + f * FH;
    for (const x of [2.0, 5.4, 8.8, 19.2, 22.8, 26.4])
      ventana('fondo', x, x + 2.3, yf + W0, yf + W1, 18.0,
        {vidrio: vid[(f + Math.floor(x)) % 4], marco: NEG, nx: 3, ny: 1});
    for (const x of [12.8, 15.9])
      ventana('fondo', x, x + 1.4, yf + 1.1, yf + W1, 13.9, {vidrio: 0x56646a, marco: NEG, nx: 2, ny: 1});
  }
  ventana('fondo', 3.0, 5.4, 0.8, 2.4, 18.0, {vidrio: 0x56646a, marco: NEG, nx: 3, ny: 1});
  ventana('fondo', 22.0, 24.4, 0.8, 2.4, 18.0, {vidrio: 0x56646a, marco: NEG, nx: 3, ny: 1});
  pano('fondo', 14.4, 15.4, 0, 2.2, 13.92, 'metal', 0x4a4542);

  // ---------- Roof ----------
  techo(1.1, 29.8, 1.4, 13.9, YT + 0.02, 'concreto', TECHO);
  techo(1.1, 12.1, 13.9, 18.0, YT + 0.02, 'concreto', TECHO);
  techo(18.1, 29.8, 13.9, 18.0, YT + 0.02, 'concreto', TECHO);
  caja(1.1, 29.8, YT, YP, 1.4, 1.6, 'ladrillo', LAD);
  caja(0.9, 1.1, YT, YP, 0.8, 3.0, 'ladrillo', LAD);
  caja(1.1, 1.3, YT, YP, 1.6, 18.0, 'ladrillo', LAD);
  caja(29.6, 29.8, YT, YP, 1.6, 18.0, 'ladrillo', LAD);
  caja(29.8, 30.0, YT, YP, 0.8, 3.0, 'ladrillo', LAD);
  caja(1.3, 12.1, YT, YP, 17.8, 18.0, 'ladrillo', LAD);
  caja(18.1, 29.6, YT, YP, 17.8, 18.0, 'ladrillo', LAD);
  caja(11.9, 12.1, YT, YP, 13.9, 17.8, 'ladrillo', LAD);
  caja(18.1, 18.3, YT, YP, 13.9, 17.8, 'ladrillo', LAD);
  caja(12.1, 18.1, YT, YP, 13.7, 13.9, 'ladrillo', LAD);
  // stair, lift and tank housing
  caja(12.4, 17.4, YT, 21.35, 6.2, 11.0, 'ladrillo', LADC);
  caja(12.3, 17.5, 21.35, 21.5, 6.1, 11.1, 'concreto', 0xb3aa9c);
  ventana('frente', 13.4, 15.0, YT + 1.1, YT + 2.0, 6.2, {vidrio: 0x46545a, marco: NEG, nx: 3, ny: 1});
  pano('der', 7.6, 8.5, YT + 0.02, YT + 2.0, 17.42, 'metal', 0x5b5651);
  // chimneys
  for (const x of [6.0, 23.0]){
    caja(x, x + 0.9, YT, 20.5, 8.0, 8.9, 'ladrillo', LAD);
    caja(x - 0.08, x + 0.98, 20.5, 20.65, 7.92, 8.98, 'concreto', 0xb3aa9c);
  }
}
