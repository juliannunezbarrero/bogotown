export const medidas = { ancho: 52.8, fondo: 47.0, alto: 27.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BEIGE = 0xb0a899, CLARO = 0xcfccc4, JUNTA = 0x8b8478, OSCURO = 0x3b404b;
  const ACERO = 0x3d4653, MARCO = 0x2e3135, VID = 0x55626b, VIDCLARO = 0x9fb0b8;
  const BLANCO = 0xe4e7eb, NARANJA = 0xc8713f, TECHO = 0x85827b;
  const L = [0.3, 3.9, 7.5, 11.1, 14.7, 18.3, 21.9]; // floor levels

  // Box projecting a distance d outward from a wall plane
  function saliente(cara, a0, a1, y0, y1, p, d, mat, col){
    if (cara === 'frente') caja(a0, a1, y0, y1, p - d, p + 0.05, mat, col);
    else if (cara === 'fondo') caja(a0, a1, y0, y1, p - 0.05, p + d, mat, col);
    else if (cara === 'izq') caja(p - d, p + 0.05, y0, y1, a0, a1, mat, col);
    else caja(p - 0.05, p + d, y0, y1, a0, a1, mat, col);
  }
  function fuera(cara, p, d){
    return (cara === 'frente' || cara === 'izq') ? p - d : p + d;
  }
  // Ribbon windows on several storeys, with a dark sunshade and a sill
  function cintas(cara, a0, a1, p, nx, desde){
    for (let i = desde; i < 6; i++){
      const y0 = L[i] + 1.0, y1 = L[i] + 2.75;
      ventana(cara, a0, a1, y0, y1, p, {vidrio: VID, marco: MARCO, nx: nx, ny: 2, saliente: 0.05});
      saliente(cara, a0, a1, y1, y1 + 0.1, p, 0.14, 'metal', MARCO);
      saliente(cara, a0, a1, y0 - 0.1, y0, p, 0.1, 'concreto', CLARO);
    }
  }
  // Horizontal joints of the wall panels
  function juntas(cara, a0, a1, y0, y1, p, paso){
    for (let y = y0; y < y1; y += paso)
      pano(cara, a0, a1, y, y + 0.035, fuera(cara, p, 0.015), 'liso', JUNTA);
  }
  function antepecho(x0, x1, z0, z1, y0, y1, col){
    const t = 0.3;
    caja(x0, x1, y0, y1, z0, z0 + t, 'concreto', col);
    caja(x0, x1, y0, y1, z1 - t, z1, 'concreto', col);
    caja(x0, x0 + t, y0, y1, z0 + t, z1 - t, 'concreto', col);
    caja(x1 - t, x1, y0, y1, z0 + t, z1 - t, 'concreto', col);
    techo(x0 + t, x1 - t, z0 + t, z1 - t, y0 + 0.03, 'concreto', TECHO);
  }

  // ---------- FRONT WING: massing ----------
  const F = 0.4, G = 1.7, XI = 23.8, XD = 43.5, V0 = 26.7, V1 = 37.7;
  caja(XI, XD, 0, 22.8, G, 18.3, 'concreto', BEIGE);
  caja(27.4, XD, 0, 22.8, 18.3, 28.3, 'concreto', BEIGE);
  caja(XI, V0, 0, 22.8, F, G, 'concreto', BEIGE);
  caja(V1, XD, 0, 22.8, F, G, 'concreto', BEIGE);
  caja(V0, V1, 22.1, 22.8, F, G, 'concreto', BEIGE);
  antepecho(XI, XD, F, 18.3, 22.8, 23.5, BEIGE);
  antepecho(27.4, XD, 18.0, 28.3, 22.8, 23.5, BEIGE);
  juntas('frente', XI, V0, 0.9, 23.4, F, 0.9);
  juntas('frente', V1, 40.6, 0.9, 23.4, F, 0.9);
  pano('frente', V0, V1, 22.76, 22.8, F - 0.015, 'liso', JUNTA);
  baranda('frente', XI + 0.1, XD - 0.1, 23.5, F + 0.12, {alto: 0.45, color: 0x6d7276, cada: 1.6});

  // ---------- Recessed glazing with exposed steel truss ----------
  for (let i = 0; i < 6; i++){
    const y0 = L[i] + (i === 0 ? 0 : 0.3), y1 = L[i + 1] - 0.3;
    ventana('frente', V0 + 0.05, V1 - 0.05, y0, y1, G,
      {vidrio: i === 0 ? VID : VIDCLARO, marco: MARCO, nx: 8, ny: 2, saliente: 0.06});
  }
  for (let i = 1; i <= 6; i++){
    caja(V0, V1, L[i] - 0.3, L[i] + 0.2, F + 0.45, G, 'metal', ACERO);
    caja(V0, V1, L[i] + 0.12, L[i] + 0.22, F + 0.02, F + 0.5, 'metal', ACERO);
    caja(V0, V1, L[i] - 0.32, L[i] - 0.22, F + 0.02, F + 0.5, 'metal', ACERO);
  }
  function diagonal(xa, ya, xb, yb){
    const h = 0.24, z0 = F + 0.1, z1 = F + 0.45;
    cuad([xa, ya - h, z0], [xb, yb - h, z0], [xb, yb + h, z0], [xa, ya + h, z0], 'metal', ACERO);
    cuad([xa, ya - h, z1], [xb, yb - h, z1], [xb, yb + h, z1], [xa, ya + h, z1], 'metal', ACERO);
    cuad([xa, ya + h, z0], [xb, yb + h, z0], [xb, yb + h, z1], [xa, ya + h, z1], 'metal', 0x4a5462);
    cuad([xa, ya - h, z0], [xb, yb - h, z0], [xb, yb - h, z1], [xa, ya - h, z1], 'metal', 0x2f3641);
  }
  const XC = (V0 + V1) / 2;
  for (let i = 0; i < 6; i++){
    // Nodes: centre at even levels, edges at odd levels
    if (i % 2 === 0){
      diagonal(XC, L[i], V0, L[i + 1]);
      diagonal(XC, L[i], V1, L[i + 1]);
    } else {
      diagonal(V0, L[i], XC, L[i + 1]);
      diagonal(V1, L[i], XC, L[i + 1]);
    }
  }
  for (let i = 2; i <= 6; i += 2)
    caja(XC - 0.55, XC + 0.55, L[i] - 0.42, L[i] + 0.32, F + 0.04, F + 0.5, 'metal', ACERO);

  // ---------- Window column at the right corner ----------
  for (let i = 0; i < 6; i++){
    const y0 = L[i] + 1.0, y1 = L[i] + 2.85;
    ventana('frente', 40.8, 43.4, y0, y1, F, {vidrio: VID, marco: MARCO, nx: 3, ny: 2});
    caja(40.7, 43.68, L[i] - 0.25, y0 - 0.05, F - 0.3, F + 0.05, 'concreto', 0xb8b0a1);
    caja(40.7, 43.68, y1 - 0.42, y1 - 0.34, F - 0.28, F + 0.05, 'metal', MARCO);
    caja(40.7, 43.68, y1 - 0.02, y1 + 0.07, F - 0.28, F + 0.05, 'metal', MARCO);
    // Wraps the corner
    caja(XD - 0.05, 43.68, L[i] - 0.25, y0 - 0.05, F + 0.05, 3.6, 'concreto', 0xb8b0a1);
    ventana('der', 0.7, 3.5, y0, y1, XD, {vidrio: VID, marco: MARCO, nx: 3, ny: 2});
  }

  // ---------- Left side of the front wing: pale panels and ribbons ----------
  pano('izq', F, 18.3, 0, 23.5, XI - 0.02, 'liso', CLARO);
  juntas('izq', F, 18.3, 0.9, 23.4, XI - 0.02, 0.9);
  cintas('izq', 5.2, 17.8, XI - 0.02, 10, 0);
  for (let i = 1; i < 6; i++)
    ventana('izq', 3.0, 4.2, L[i] + 1.0, L[i] + 2.75, XI - 0.02, {vidrio: VID, marco: MARCO, ny: 2, saliente: 0.05});
  juntas('izq', 18.3, 28.2, 1.8, 23.4, 27.4, 1.8);
  cintas('izq', 20.0, 26.5, 27.4, 5, 1);

  // Right side of the front wing
  juntas('der', 3.7, 26.2, 0.9, 23.4, XD, 1.8);
  cintas('der', 5.5, 17.5, XD, 10, 0);
  cintas('der', 19.5, 24.6, XD, 4, 2);

  // ---------- Low side connector ----------
  caja(43.4, 52.5, 0, 4.0, 19.4, 24.7, 'concreto', BEIGE);
  caja(43.4, 52.6, 4.0, 4.3, 19.3, 24.8, 'metal', ACERO);
  ventana('frente', 44.2, 51.9, 0.3, 3.5, 19.4, {vidrio: VID, marco: MARCO, nx: 6, ny: 2});
  ventana('der', 20.2, 23.9, 0.2, 3.2, 52.5, {vidrio: VID, marco: MARCO, nx: 3});

  // ---------- REAR BAR ----------
  const B = 28.2, T = 46.8;
  caja(0.3, 12, 0, 24.8, B, T, 'concreto', BEIGE);
  antepecho(0.3, 12, B, T, 24.8, 25.5, BEIGE);
  caja(12, 48.2, 0, 23.3, B, T, 'concreto', BEIGE);
  antepecho(12, 48.2, B, T, 23.3, 24.0, BEIGE);

  // Rear bar, street-facing walls
  juntas('frente', 0.3, 12, 0.9, 25.4, B, 0.9);
  juntas('frente', 21, 27.4, 0.9, 23.9, B, 0.9);
  cintas('frente', 0.7, 8.3, B, 6, 0);
  for (let i = 0; i < 6; i++)
    ventana('frente', 25.7, 26.9, L[i] + 1.0, L[i] + 2.75, B, {vidrio: VID, marco: MARCO, ny: 2});
  cintas('frente', 44.2, 47.6, B, 3, 0);

  // Dark circulation tower
  caja(12, 21, 0, 22.0, 27.15, 34.5, 'metal', OSCURO);
  caja(12.25, 20.75, 22.0, 24.6, 27.4, 34.3, 'metal', 0x262a31);
  for (let k = 0; k < 7; k++)
    caja(12, 21, 22.15 + k * 0.36, 22.27 + k * 0.36, 27.15, 34.5, 'metal', 0x4a505c);
  for (let k = 0; k <= 6; k++){
    const x = 12 + k * 1.47;
    caja(x, x + 0.16, 22.0, 24.6, 27.15, 27.45, 'metal', OSCURO);
  }
  caja(12, 21, 24.5, 24.7, 27.15, 34.5, 'metal', OSCURO);
  for (let y = 0.9; y < 22; y += 0.9)
    pano('frente', 12, 21, y, y + 0.03, 27.135, 'liso', 0x2b2f38);
  for (let k = 1; k < 5; k++)
    pano('frente', 12 + k * 1.8, 12.03 + k * 1.8, 0, 22, 27.13, 'liso', 0x2f343e);
  ventana('frente', 15, 18, 0.05, 2.7, 27.15, {vidrio: VID, marco: MARCO, nx: 3, saliente: 0.05});

  // Left end
  juntas('izq', B, T, 0.9, 25.4, 0.3, 0.9);
  cintas('izq', 36.5, 45.6, 0.3, 7, 0);
  // Right end
  juntas('der', B, T, 1.8, 23.9, 48.2, 1.8);
  cintas('der', 30.0, 37.0, 48.2, 5, 0);
  cintas('der', 38.5, 45.5, 48.2, 5, 0);
  // Back
  juntas('fondo', 0.3, 48.2, 1.8, 23.9, T, 1.8);
  cintas('fondo', 1.5, 11.0, T, 7, 0);
  cintas('fondo', 13.5, 23.5, T, 7, 0);
  cintas('fondo', 25.5, 35.5, T, 7, 0);
  cintas('fondo', 37.5, 47.0, T, 7, 0);

  // ---------- Rooftop volumes ----------
  caja(28.2, 36.5, 22.8, 26.8, 17.5, 26.5, 'concreto', BEIGE);
  juntas('izq', 17.5, 26.5, 24.2, 26.7, 28.2, 0.9);
  juntas('frente', 28.2, 36.5, 24.2, 26.7, 17.5, 0.9);
  techo(28.4, 36.3, 17.7, 26.3, 26.83, 'concreto', TECHO);
  caja(30, 38, 23.3, 25.6, 34, 41, 'concreto', 0xa39c8e);
  for (let k = 0; k < 3; k++)
    caja(40.5 + k * 2.3, 42.2 + k * 2.3, 23.3, 24.7, 36, 38.2, 'metal', 0x9a9d9e);

  // ---------- COMPENSAR rooftop sign ----------
  const S0 = 24.4, S1 = 40.5, SY = 23.45, ST = 27.8, SZ = 0.95;
  caja(S0, S1, 22.8, ST, SZ, SZ + 0.35, 'liso', BLANCO);
  caja(S0, S0 + 0.35, 22.8, ST, SZ + 0.35, 13.5, 'liso', BLANCO);
  pano('der', SZ, SZ + 0.35, SY, ST, S1 + 0.02, 'liso', 0x9c5536);
  pano('fondo', S0 + 0.35, S1, SY, ST, SZ + 0.37, 'liso', 0xb9bcc0);
  for (let k = 0; k < 5; k++){
    const x = 26.5 + k * 3.2;
    caja(x, x + 0.15, 22.8, 27.2, SZ + 0.3, SZ + 0.55, 'metal', ACERO);
    caja(x, x + 0.15, 22.8, 23.1, SZ + 0.3, 4.0, 'metal', ACERO);
    cuad([x, 22.9, 3.9], [x + 0.15, 22.9, 3.9], [x + 0.15, 27.0, SZ + 0.4], [x, 27.0, SZ + 0.4], 'metal', ACERO);
  }
  for (let k = 1; k < 4; k++){
    const y = SY + k * 1.08;
    pano('frente', S0, S1, y, y + 0.025, SZ - 0.012, 'liso', 0xc8ccd1);
    pano('izq', SZ, 13.5, y, y + 0.025, S0 - 0.012, 'liso', 0xc8ccd1);
  }
  // Discs of the logo
  function disco(enFrente, a, y, r){
    const n = 6, lim = 1.4;
    for (let i = 0; i < n; i++){
      const t0 = -lim + 2 * lim * i / n, t1 = -lim + 2 * lim * (i + 1) / n;
      const c0 = r * Math.cos(t0), c1 = r * Math.cos(t1);
      const y0 = y + r * Math.sin(t0), y1 = y + r * Math.sin(t1);
      if (enFrente){
        const z = SZ - 0.05;
        cuad([a - c0, y0, z], [a + c0, y0, z], [a + c1, y1, z], [a - c1, y1, z], 'liso', NARANJA);
      } else {
        const x = S0 - 0.05;
        cuad([x, y0, a + c0], [x, y0, a - c0], [x, y1, a - c1], [x, y1, a + c1], 'liso', NARANJA);
      }
    }
  }
  const puntos = [[0, 1], [1, 1], [-1, 0], [0, 0], [0, -1], [1, -1]];
  for (let i = 0; i < puntos.length; i++){
    disco(true, 29.7 + puntos[i][0] * 0.88, 25.7 + puntos[i][1] * 0.95, 0.52);
    disco(false, 10.2 - puntos[i][0] * 0.88, 25.7 + puntos[i][1] * 0.95, 0.52);
  }
  aviso('frente', 31.2, 37.2, 24.9, 26.5, SZ - 0.04, 'compensar', {fondo: BLANCO, tinta: 0x4b4d52});
  aviso('izq', 2.6, 8.6, 24.9, 26.5, S0 - 0.04, 'compensar', {fondo: BLANCO, tinta: 0x4b4d52});
  // Curved orange corner
  const C0 = 37.7, CW = S1 - 0.05 - C0, CH = ST - 0.1 - SY, zc = SZ - 0.03;
  for (let i = 0; i < 10; i++){
    const t0 = i / 10, t1 = (i + 1) / 10;
    const ya = SY + CH * Math.sqrt(1 - t0 * t0), yb = SY + CH * Math.sqrt(Math.max(0, 1 - t1 * t1));
    cuad([C0 + CW * t0, ya, zc], [C0 + CW * t1, yb, zc],
         [C0 + CW * t1, ST - 0.02, zc], [C0 + CW * t0, ST - 0.02, zc], 'liso', NARANJA);
  }
}
