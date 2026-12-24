export const medidas = { ancho: 15, fondo: 13, alto: 9.35 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xcdc8bd, ROJO = 0x7b302d, ROJO2 = 0x702a28, JUNTA = 0x552020;
  const LADR = 0xa25a3c, REMATE = 0x69665f, TEJA = 0x85827c, TEJA2 = 0x74716c;
  const MARCO = 0x74402c, VID = 0x2a3034, NEGRO = 0x2c2e2e, CREMA = 0xbdb8ac;
  const W = 15, D = 13, ZB = 0.5;       // ZB: plane of the white wings
  const EJE = 7.5, ALERO = 4.4, CUMB = 7.0;

  // ---------- main hall behind the stepped facade ----------
  const X0 = 0.3, X1 = W - 0.3, ZF = 0.8, ZT = D - 0.15;
  caja(X0, X1, 0, ALERO, ZF, ZT, 'liso', BLANCO);

  // rear gable
  cuad([X0, ALERO, ZT], [X1, ALERO, ZT], [EJE, CUMB, ZT],
       [(X0 + EJE) / 2, (ALERO + CUMB) / 2, ZT], 'liso', BLANCO);

  // corrugated gable roof
  const n = 36, paso = (D - ZF) / n, E0 = 0.08, E1 = W - 0.08;
  const yE = ALERO - 0.02, yC = CUMB + 0.05, onda = 0.07;
  for (let i = 0; i < n; i++) {
    const a = ZF + i * paso, m = a + paso / 2, b = a + paso;
    for (const xe of [E0, E1]) {
      cuad([xe, yE, a], [EJE, yC, a], [EJE, yC + onda, m], [xe, yE + onda, m], 'concreto', TEJA);
      cuad([xe, yE + onda, m], [EJE, yC + onda, m], [EJE, yC, b], [xe, yE, b], 'concreto', TEJA2);
    }
  }
  caja(EJE - 0.18, EJE + 0.18, CUMB - 0.05, CUMB + 0.18, ZF, D, 'concreto', TEJA2);

  // ---------- stepped facade, mirrored wings ----------
  const mx = (a, b, lado) => lado ? [W - b, W - a] : [a, b];
  for (let s = 0; s < 2; s++) {
    let a, b;
    // low outer step
    [a, b] = mx(0.05, 2.35, s);
    caja(a, b, 0, 6.3, ZB, 0.85, 'liso', BLANCO);
    // high inner step
    [a, b] = mx(2.35, 4.6, s);
    caja(a, b, 0, 7.5, ZB, 0.85, 'liso', BLANCO);
    // brick corner pier and brick return of the step
    [a, b] = mx(0, 0.35, s);
    caja(a, b, 0, 6.3, ZB + 0.03, 1.15, 'ladrillo', LADR);
    [a, b] = mx(2.29, 2.6, s);
    caja(a, b, 6.3, 7.5, ZB + 0.03, 1.1, 'ladrillo', LADR);
    // copings
    [a, b] = mx(0, 2.3, s);
    caja(a, b, 6.3, 6.42, ZB - 0.15, 1.22, 'concreto', REMATE);
    [a, b] = mx(2.14, 4.6, s);
    caja(a, b, 7.5, 7.62, ZB - 0.15, 1.17, 'concreto', REMATE);
    // floor line and stained base
    [a, b] = mx(0.05, 4.5, s);
    caja(a, b, 4.08, 4.16, ZB - 0.05, ZB + 0.02, 'liso', CREMA);
    caja(a, b, 0, 0.3, ZB - 0.03, ZB + 0.02, 'concreto', 0x9b968b);
    // ledge above the upper window
    [a, b] = mx(1.8, 4.5, s);
    caja(a, b, 5.82, 5.92, ZB - 0.2, ZB + 0.02, 'concreto', CREMA);
    // upper window
    [a, b] = mx(2.3, 3.9, s);
    ventana('frente', a, b, 4.8, 5.8, ZB, {vidrio: VID, marco: NEGRO, grosor: 0.05, saliente: 0.04, nx: 3, ny: 2});
    caja(a - 0.05, b + 0.05, 4.7, 4.77, ZB - 0.08, ZB + 0.02, 'concreto', CREMA);
    // lower window
    [a, b] = mx(1.05, 3.2, s);
    ventana('frente', a, b, 2.2, 3.3, ZB, {vidrio: VID, marco: NEGRO, grosor: 0.05, saliente: 0.04, nx: 4, ny: 2});
    caja(a - 0.05, b + 0.05, 2.1, 2.17, ZB - 0.08, ZB + 0.02, 'concreto', CREMA);
    // red shoulder
    [a, b] = mx(4.5, 5.0, s);
    caja(a, b, 0, 7.6, 0.2, 0.95, 'liso', ROJO2);
    caja(a, b, 7.6, 7.66, 0.17, 0.98, 'liso', ROJO2);
  }

  // ---------- central red tower ----------
  const T0 = 4.92, T1 = 10.08;
  caja(T0, T1, 0, 8.75, 0, 1.0, 'liso', ROJO);
  caja(T0 - 0.15, T1 + 0.15, 8.75, 8.88, -0.18, 1.15, 'concreto', REMATE);
  // scored joints
  for (const x of [5.2, 9.8]) pano('frente', x - 0.015, x + 0.015, 0, 8.75, -0.012, 'liso', JUNTA);
  for (const y of [4.5, 4.7]) {
    pano('frente', T0, 6.4, y - 0.012, y + 0.012, -0.012, 'liso', JUNTA);
    pano('frente', 8.6, T1, y - 0.012, y + 0.012, -0.012, 'liso', JUNTA);
  }

  // tall central window with its deep brown surround
  const V0 = 6.5, V1 = 8.5, VB = 2.9, VM = 5.55, VT = 7.5;
  caja(V0 - 0.16, V0, VB - 0.12, VT + 0.12, -0.16, 0.02, 'liso', MARCO);
  caja(V1, V1 + 0.16, VB - 0.12, VT + 0.12, -0.16, 0.02, 'liso', MARCO);
  caja(V0, V1, VT, VT + 0.12, -0.16, 0.02, 'liso', MARCO);
  caja(V0, V1, VB - 0.12, VB, -0.16, 0.02, 'liso', MARCO);
  ventana('frente', V0, V1, VM, VT, -0.01, {vidrio: 0x3a2c28, marco: 0x4a2f25, grosor: 0.05, saliente: 0.04, nx: 4, ny: 4});
  ventana('frente', V0, V1, VB, VM, -0.01, {vidrio: 0x4d322b, marco: 0x5a3527, grosor: 0.05, saliente: 0.04, nx: 4, ny: 2});
  caja(V0, V1, VM - 0.05, VM + 0.05, -0.09, 0.02, 'liso', 0x4a2f25);

  // floodlight on the parapet
  caja(6.47, 6.53, 8.86, 9.06, 0.17, 0.23, 'metal', 0x3a3b3b);
  caja(6.34, 6.66, 9.03, 9.33, 0.08, 0.32, 'metal', 0x2f3131);
  pano('frente', 6.38, 6.62, 9.07, 9.29, 0.07, 'vidrio', 0x8a9090);

  // ---------- long sides: small high windows, piers, doors ----------
  for (let s = 0; s < 2; s++) {
    const cara = s ? 'der' : 'izq', p = s ? X1 : X0;
    const ex0 = s ? X1 - 0.02 : X0 - 0.1, ex1 = s ? X1 + 0.1 : X0 + 0.02;
    for (let i = 0; i < 4; i++) {
      const z = 1.9 + i * 2.8;
      ventana(cara, z, z + 1.5, 3.35, 3.85, p, {vidrio: VID, marco: NEGRO, grosor: 0.05, saliente: 0.04, nx: 3, ny: 1});
      if (i > 0) caja(ex0, ex1, 0, ALERO, z - 0.8, z - 0.5, 'liso', 0xc2bdb1);
    }
    caja(ex0, ex1, 0, ALERO, D - 0.45, ZT, 'ladrillo', LADR);
    caja(s ? X1 - 0.02 : X0 - 0.03, s ? X1 + 0.03 : X0 + 0.02, 0, 0.3, 1.1, D - 0.45, 'concreto', 0x9b968b);
  }
  // left side access: metal door and ground-floor window
  caja(X0 - 0.05, X0 + 0.02, 0, 2.4, 4.8, 6.4, 'metal', 0x3d5068);
  pano('izq', 5.59, 5.61, 0, 2.4, X0 - 0.06, 'liso', 0x24303f);
  ventana('izq', 1.9, 3.4, 1.0, 2.3, X0, {vidrio: VID, marco: NEGRO, nx: 3, ny: 2});
  ventana('izq', 7.5, 9.0, 1.0, 2.3, X0, {vidrio: VID, marco: NEGRO, nx: 3, ny: 2});

  // ---------- rear ----------
  caja(5.7, 9.3, 0, 3.2, ZT - 0.02, ZT + 0.06, 'metal', 0x6d7478);
  for (let i = 1; i < 8; i++)
    pano('fondo', 5.7, 9.3, i * 0.4 - 0.015, i * 0.4 + 0.015, ZT + 0.07, 'liso', 0x4c5256);
  for (const a of [1.8, 11.2])
    ventana('fondo', a, a + 2.0, 2.2, 3.3, ZT, {vidrio: VID, marco: NEGRO, nx: 4, ny: 2});
  ventana('fondo', 6.6, 8.4, 4.8, 5.6, ZT, {vidrio: VID, marco: NEGRO, nx: 3, ny: 1});
}
