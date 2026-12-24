export const medidas = { ancho: 21.6, fondo: 32.5, alto: 22.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa5604a, LAD2 = 0x9a5743, OSC = 0x2b2725, CREMA = 0xcfc6b2, GRIS = 0x8b8883;
  const CLARO = 0xb9beba, CORT = 0xa9a79e, NEGRO = 0x343b41, MEDIO = 0x6f7678;
  const X0 = 3.6, X1 = 21.6, ZF = 26.55, Y1 = 3.05, YR = 20.3, YT = 20.85, RE = 0.15;

  // ---------- Main volumes ----------
  caja(X0, X1, Y1, YR, RE, ZF, 'ladrillo', LAD);
  caja(5.7, X1, 0, Y1, 0.8, ZF, 'liso', CREMA);
  caja(X0, 5.7, 0, Y1, 4.5, ZF, 'liso', CREMA);
  // brick cladding of the ground floor on the sides and back
  pano('der', 0.8, ZF, 0, Y1, X1 - 0.0 + 0.0, 'ladrillo', LAD2);
  // low side wing at the back left
  caja(0, X0, 0, 3.6, 12.4, 26.5, 'ladrillo', LAD);
  caja(0, 3.4, 0, 3.6, 26.5, 32.5, 'ladrillo', LAD);
  techo(0.1, 3.5, 12.5, 26.5, 3.62, 'concreto', GRIS);
  techo(0.1, 3.3, 26.5, 32.4, 3.62, 'concreto', GRIS);
  pano('frente', 0.5, 3.2, 0, 2.7, 12.37, 'liso', CREMA);
  ventana('frente', 1.0, 2.7, 0.02, 2.4, 12.36, {vidrio: NEGRO, marco: OSC, nx: 2});

  // ---------- Facade skin with recessed windows ----------
  const sills = [4.0, 6.85, 9.6, 12.35, 15.1, 17.85];
  const H = [1.8, 1.65, 1.6, 1.6, 1.6, 1.6];
  const colsBase = [[3.75, 5.4], [5.65, 8.3], [8.75, 11.45], [11.65, 14.6], [15.1, 17.95], [18.2, 20.5]];
  const colsAlto = [[3.75, 5.6], [6.8, 8.55], [8.9, 14.5], [15.0, 16.9], [18.0, 20.25]];
  const tonos = [
    [CORT, CORT, CLARO, MEDIO, CLARO, MEDIO],
    [CLARO, CLARO, CORT, CLARO, CLARO, NEGRO],
    [CLARO, CORT, NEGRO, CLARO, CLARO, CORT],
    [CLARO, CLARO, CORT, CLARO, CLARO, CLARO],
    [MEDIO, NEGRO, NEGRO, MEDIO, MEDIO, NEGRO],
    [MEDIO, NEGRO, NEGRO, CLARO, CLARO, NEGRO]
  ];
  let yPrev = Y1;
  for (let f = 0; f < 6; f++) {
    const s = sills[f], t = s + H[f];
    caja(X0, X1, yPrev, s, 0, RE, 'ladrillo', LAD);
    const cols = f === 0 ? colsBase : colsAlto;
    let x = X0;
    for (let c = 0; c < cols.length; c++) {
      const a = cols[c][0], b = cols[c][1];
      caja(x, a, s, t, 0, RE, 'ladrillo', LAD);
      x = b;
      const v = tonos[f][c];
      if (f > 0 && c === 2) {
        // wide central window: two units, each with a narrow sliding leaf
        const m = (a + b) / 2;
        ventana('frente', a, m, s, t, RE, {vidrio: v, marco: OSC});
        ventana('frente', m, b, s, t, RE, {vidrio: tonos[f][5], marco: OSC});
        caja(a + 0.62, a + 0.68, s, t, RE - 0.06, RE, 'metal', OSC);
        caja(b - 0.68, b - 0.62, s, t, RE - 0.06, RE, 'metal', OSC);
      } else {
        ventana('frente', a, b, s, t, RE, {vidrio: v, marco: OSC});
        const k = (c === 1 || c === 0) ? a + (b - a) * 0.27 : a + (b - a) * 0.75;
        caja(k - 0.03, k + 0.03, s, t, RE - 0.06, RE, 'metal', OSC);
      }
      // thin sill
      caja(a, b, s, s + 0.04, 0, RE, 'liso', 0x7d4a3a);
    }
    caja(x, X1, s, t, 0, RE, 'ladrillo', LAD);
    yPrev = t;
  }
  caja(X0, X1, yPrev, YT, 0, RE, 'ladrillo', LAD);

  // ---------- Projecting brick spandrels with splayed ends (upper four floors) ----------
  for (let f = 2; f < 6; f++) {
    const b = sills[f], a = b - 1.02, z = -0.5;
    const l = 8.6, r = 14.85, l2 = 9.0, r2 = 14.45;
    cuad([l2, a, z], [r2, a, z], [r2, b, z], [l2, b, z], 'ladrillo', LAD);
    cuad([l, a, 0], [l2, a, z], [l2, b, z], [l, b, 0], 'ladrillo', LAD2);
    cuad([r2, a, z], [r, a, 0], [r, b, 0], [r2, b, z], 'ladrillo', LAD2);
    cuad([l, b, 0], [l2, b, z], [r2, b, z], [r, b, 0], 'ladrillo', LAD);
    cuad([l, a, 0], [r, a, 0], [r2, a, z], [l2, a, z], 'ladrillo', 0x7e4838);
  }

  // ---------- Parapet, coping and roof ----------
  caja(X0, X0 + 0.2, YR, YT, RE, ZF, 'ladrillo', LAD);
  caja(X1 - 0.2, X1, YR, YT, RE, ZF, 'ladrillo', LAD);
  caja(X0 + 0.2, X1 - 0.2, YR, YT, ZF - 0.2, ZF, 'ladrillo', LAD);
  caja(X0, X1, YT, YT + 0.08, -0.04, 0.24, 'metal', 0x4a3a34);
  caja(X0, X0 + 0.24, YT, YT + 0.08, 0.24, ZF, 'metal', 0x4a3a34);
  caja(X1 - 0.24, X1, YT, YT + 0.08, 0.24, ZF, 'metal', 0x4a3a34);
  caja(X0 + 0.24, X1 - 0.24, YT, YT + 0.08, ZF - 0.24, ZF, 'metal', 0x4a3a34);
  techo(X0 + 0.2, X1 - 0.2, RE, ZF - 0.2, YR + 0.02, 'concreto', GRIS);
  // stair and lift housing, set back out of street view
  caja(10.2, 14.8, YR, 22.8, 13, 18, 'ladrillo', LAD2);
  caja(10.1, 14.9, 22.8, 22.9, 12.9, 18.1, 'concreto', GRIS);
  pano('frente', 11, 11.9, YR + 0.02, 22.3, 12.98, 'metal', 0x5a5a58);
  ventana('fondo', 11.2, 13.6, 21.2, 22.2, 18, {vidrio: MEDIO, marco: OSC, nx: 3});
  caja(6.5, 7.7, YR, 21.1, 19, 20.2, 'concreto', 0x9c9890);
  caja(17, 18.2, YR, 21.1, 9, 10.2, 'concreto', 0x9c9890);

  // ---------- Left side and back windows (inferred) ----------
  const ladoIzq = [[1.0, 2.8], [6.2, 8.2], [10.6, 11.8], [15.2, 17.2], [20.8, 23.4]];
  const atras = [[4.6, 6.8], [7.9, 10.4], [11.7, 13.5], [14.8, 17.3], [18.4, 20.6]];
  for (let f = 0; f < 6; f++) {
    const s = sills[f], t = s + H[f];
    for (let c = 0; c < 5; c++) {
      ventana('izq', ladoIzq[c][0], ladoIzq[c][1], c === 2 ? s + 0.7 : s, t, X0, {vidrio: (f + c) % 3 ? CLARO : MEDIO, marco: OSC, nx: 2});
      ventana('fondo', atras[c][0], atras[c][1], c === 2 ? s + 0.6 : s, t, ZF, {vidrio: (f * 2 + c) % 3 ? CORT : NEGRO, marco: OSC, nx: 2});
    }
  }
  for (let c = 0; c < 5; c++) {
    ventana('fondo', atras[c][0], atras[c][1], 0.9, 2.5, ZF, {vidrio: MEDIO, marco: OSC, nx: 2});
  }
  ventana('fondo', 0.8, 2.6, 1.0, 2.5, 32.5, {vidrio: MEDIO, marco: OSC, nx: 2});

  // ---------- Residential entrance (deep recess at the left) ----------
  caja(X0, 3.95, 0, Y1, 0.3, 0.75, 'liso', CREMA);
  caja(X0, 3.75, 0, Y1, 2.6, 4.5, 'liso', CREMA);
  ventana('frente', 4.0, 5.45, 0.02, 2.45, 4.5, {vidrio: 0x4a5254, marco: OSC, nx: 2, ny: 1});
  caja(3.95, 5.7, 0, 0.12, 3.4, 4.5, 'concreto', 0x9a958b);

  // ---------- Shops ----------
  const P = 0.8;
  // plinth line and pillars between premises
  const pil = [5.7, 8.3, 11.45, 14.8, 18.05, 21.2];
  for (let i = 0; i < pil.length; i++) {
    const w = i === 5 ? 0.4 : 0.2;
    caja(pil[i], pil[i] + w, 0, Y1, 0.55, P, 'liso', i === 5 ? 0xc9b995 : CREMA);
  }
  // 1: hairdresser, dark glazing
  ventana('frente', 5.95, 7.35, 0.05, 2.45, P, {vidrio: 0x23282b, marco: 0x1d1d1d, nx: 2});
  ventana('frente', 7.35, 8.27, 0.05, 2.45, P, {vidrio: 0x2c3236, marco: 0x1d1d1d});
  aviso('frente', 5.95, 8.25, 2.5, 3.0, P - 0.06, 'PELUQUERIA & BARBERIA', {fondo: 0x24211f, tinta: 0xe8e2d4});
  // 2: Acapulco
  ventana('frente', 8.55, 10.0, 0.05, 2.45, P, {vidrio: 0x59605f, marco: 0xd8d8d4, nx: 2, ny: 2});
  ventana('frente', 10.0, 11.4, 0.05, 2.45, P, {vidrio: 0x2a2e30, marco: 0xd8d8d4});
  aviso('frente', 8.52, 11.43, 2.5, 3.0, P - 0.06, 'ACAPULCO', {fondo: 0x8e3a22, tinta: 0xf0c343});
  // 3: Merka Fruver, open dark front with red vertical signs
  ventana('frente', 12.15, 14.3, 0.05, 2.45, P, {vidrio: 0x211d1b, marco: 0x4a4441, nx: 3});
  caja(11.68, 12.12, 0, 2.45, P - 0.12, P, 'liso', 0xc6282b);
  caja(14.33, 14.77, 0, 2.45, P - 0.12, P, 'liso', 0xc6282b);
  const letras = ['CARNES', 'FRUVER'];
  for (let k = 0; k < 2; k++) {
    const a = k ? 14.36 : 11.71;
    for (let i = 0; i < 6; i++) {
      aviso('frente', a, a + 0.38, 2.0 - i * 0.34, 2.32 - i * 0.34, P - 0.14, letras[k][i], {fondo: 0xc6282b, tinta: 0xffffff});
    }
  }
  aviso('frente', 11.68, 14.78, 2.5, 3.0, P - 0.06, 'Merka Fruver 116', {fondo: 0x4c4a36, tinta: 0xe6e2c8});
  // 4: drugstore, white grille doors either side
  ventana('frente', 15.95, 17.1, 0.05, 2.45, P, {vidrio: 0x46606e, marco: 0xe6e6e2});
  const hojas = [[15.05, 15.95], [17.1, 18.0]];
  for (let h = 0; h < 2; h++) {
    const a = hojas[h][0], b = hojas[h][1];
    ventana('frente', a, b, 0.05, 2.45, P, {vidrio: 0x7d8b90, marco: 0xeeeeea, ny: 4});
    for (let i = 1; i < 6; i++) {
      const x = a + (b - a) * i / 6;
      caja(x - 0.018, x + 0.018, 0.05, 2.45, P - 0.09, P, 'metal', 0xf0f0ec);
    }
  }
  aviso('frente', 15.02, 18.03, 2.5, 3.0, P - 0.06, 'DROGUERIA', {fondo: 0x1f5f94, tinta: 0xd8423a});
  // 5: optician
  ventana('frente', 18.3, 20.45, 0.75, 2.45, P, {vidrio: 0x2b3033, marco: 0xd9d9d5, nx: 2});
  pano('frente', 18.3, 20.45, 0, 0.75, P - 0.02, 'liso', 0xc3ccd0);
  for (let i = 1; i < 14; i++) {
    const x = 18.3 + 2.15 * i / 14;
    caja(x - 0.015, x + 0.015, 0.75, 2.45, P - 0.09, P, 'metal', 0xdcdcd8);
  }
  caja(20.48, 21.17, 0, 2.45, P - 0.08, P, 'liso', 0xe4e4e0);
  const op = 'OPTICA';
  for (let i = 0; i < 6; i++) {
    aviso('frente', 20.62, 21.02, 2.0 - i * 0.34, 2.32 - i * 0.34, P - 0.1, op[i], {fondo: 0xe4e4e0, tinta: 0x2a2a2a});
  }
  aviso('frente', 18.27, 21.18, 2.5, 3.0, P - 0.11, 'ALEJANDRIA', {fondo: 0x1e1f21, tinta: 0xd5d8da});
}
