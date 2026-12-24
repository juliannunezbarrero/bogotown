export const medidas = { ancho: 12.2, fondo: 23.4, alto: 16 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0xa5a6a3, GRISB = 0x9c968d, LADO = 0xa9aaa8;
  const AZUL = 0x2b303c, BORDE = 0x1f232b, BLANCO = 0xe4e5e2;
  const CLARO = 0xb4bec4, MEDIO = 0x7f8b92, OSCURO = 0x37414a;
  const L = 0.55, R = 11.65, B = 23.0;
  const Y0 = 3.3, H = 2.6, BANDA = 1.12, TOPE = 14.5;

  // Main volume, ground floor and parapets
  caja(L, R, 0, Y0, 0, B, 'concreto', GRISB);
  caja(L, R, Y0, 14.0, 0, B, 'concreto', GRIS);
  caja(L, R, 14.0, TOPE, 0, 0.2, 'concreto', GRIS);
  caja(L, R, 14.0, TOPE, B - 0.2, B, 'concreto', GRIS);
  caja(L, L + 0.2, 14.0, TOPE, 0.2, B - 0.2, 'concreto', LADO);
  caja(R - 0.2, R, 14.0, TOPE, 0.2, B - 0.2, 'concreto', LADO);
  caja(L - 0.03, R + 0.03, TOPE, TOPE + 0.06, -0.04, 0.24, 'metal', BORDE);
  caja(L - 0.03, R + 0.03, TOPE, TOPE + 0.06, B - 0.24, B + 0.04, 'metal', BORDE);
  caja(L - 0.03, L + 0.24, TOPE, TOPE + 0.06, 0.24, B - 0.24, 'metal', BORDE);
  caja(R - 0.24, R + 0.03, TOPE, TOPE + 0.06, 0.24, B - 0.24, 'metal', BORDE);
  techo(L + 0.2, R - 0.2, 0.2, B - 0.2, 14.02, 'concreto', 0x77756f);

  // Set-back top volume
  caja(L, 8.6, 13.9, 15.88, 7.2, 15.6, 'concreto', LADO);
  caja(L - 0.04, 8.65, 15.88, 15.98, 7.15, 15.65, 'metal', BORDE);
  ventana('izq', 9.2, 10.5, 14.75, 15.6, L, {vidrio: MEDIO, marco: BLANCO, nx: 2});
  ventana('izq', 12.4, 13.7, 14.75, 15.6, L, {vidrio: MEDIO, marco: BLANCO, nx: 2});
  ventana('frente', 2, 4.2, 14.6, 15.6, 7.2, {vidrio: MEDIO, marco: BLANCO, nx: 3});
  ventana('fondo', 2, 4.2, 14.6, 15.6, 15.6, {vidrio: MEDIO, marco: BLANCO, nx: 3});

  // Underside of a projecting box
  function bajo(x0, x1, z0, z1, y, col){
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', col);
  }
  // Projecting bay: five dark bands with the window boxes between them
  function bahia(x0, x1, z0, z1, fn){
    const d = 0.1;
    for (let i = 0; i < 5; i++){
      const y = Y0 + i * H;
      caja(x0, x1, y, y + BANDA, z0, z1, 'liso', AZUL);
      caja(x0 - 0.03, x1 + 0.03, y + BANDA - 0.01, y + BANDA + 0.05, z0 - 0.03, z1 + 0.03, 'metal', BORDE);
      bajo(x0, x1, z0, z1, y, i === 0 ? 0x5a5b5c : 0x343941);
      if (i < 4){
        const a = y + BANDA + 0.04, b = y + H;
        caja(x0 + d, x1 - d, a, b, z0 + d, z1 - d, 'liso', BLANCO);
        fn(i, a + 0.02, b - 0.02);
      }
    }
  }

  // Front bays
  const F = -0.7, PF = F + 0.1;
  function paneles(x0, x1, y0, y1, cortes, col){
    for (let k = 0; k < cortes.length; k++){
      const c = cortes[k];
      ventana('frente', x0 + (x1 - x0) * c[0], x0 + (x1 - x0) * c[1], y0, y1, PF,
        {vidrio: col[k % col.length], marco: BLANCO, grosor: 0.055, saliente: 0.05});
    }
  }
  const TRES = [[0, 0.42], [0.42, 0.55], [0.55, 1]];
  const CUATRO = [[0, 0.35], [0.35, 0.455], [0.545, 0.65], [0.65, 1]];
  const vIzq = [[MEDIO, OSCURO, OSCURO], [CLARO], [CLARO], [CLARO]];
  const vMed = [[OSCURO, OSCURO, MEDIO, MEDIO], [OSCURO], [CLARO, CLARO, OSCURO, OSCURO], [CLARO, CLARO, OSCURO, CLARO]];
  const vDer = [[MEDIO], [CLARO], [MEDIO, OSCURO, OSCURO], [CLARO]];
  const op = c => ({vidrio: c, marco: BLANCO, grosor: 0.055, saliente: 0.04});

  bahia(0.3, 3.3, F, 0.5, (i, a, b) => {
    paneles(0.42, 3.18, a, b, TRES, vIzq[i]);
    ventana('izq', PF + 0.02, 0.38, a, b, 0.4, op(vIzq[i][0]));
    ventana('der', PF + 0.02, -0.02, a, b, 3.2, op(MEDIO));
  });
  bahia(4.5, 7.75, F, 0.2, (i, a, b) => {
    paneles(4.62, 7.63, a, b, CUATRO, vMed[i]);
    ventana('izq', PF + 0.02, -0.02, a, b, 4.6, op(MEDIO));
    ventana('der', PF + 0.02, -0.02, a, b, 7.65, op(MEDIO));
  });
  bahia(9.15, 11.9, F, 0.5, (i, a, b) => {
    paneles(9.27, 11.78, a, b, TRES, vDer[i]);
    ventana('izq', PF + 0.02, -0.02, a, b, 9.25, op(MEDIO));
    ventana('der', PF + 0.02, 0.38, a, b, 11.8, op(vDer[i][0]));
  });

  // Signs
  const yS = Y0 + H + BANDA;
  aviso('frente', 9.45, 10.2, yS + 0.55, yS + 1.1, PF - 0.06, 'SE ARRIENDA', {fondo: 0xf0efec, tinta: 0xb03040});
  aviso('frente', 6.75, 7.2, yS + 0.75, yS + 1.05, PF - 0.06, 'SE ARRIENDA', {fondo: 0xf0efec, tinta: 0x7a3050});
  aviso('frente', 11.2, 11.8, Y0 + 0.4, Y0 + 0.78, F - 0.02, 'CALLE 92', {fondo: 0xb9bcbd, tinta: 0x20242a});

  // Ground-floor front windows with white diamond grilles
  function rombos(x0, x1, y0, y1, p){
    const h = y1 - y0, w = x1 - x0, paso = 0.27, k = 0.62, g = 0.011;
    const run = h * k;
    for (let s = -run + 0.08; s < w; s += paso){
      const t0 = Math.max(0, -s / run), t1 = Math.min(1, (w - s) / run);
      if (t1 - t0 < 0.05) continue;
      const xa = s + run * t0, xb = s + run * t1;
      const ya = y0 + h * t0, yb = y0 + h * t1;
      cuad([x0 + xa, ya - g, p], [x0 + xa, ya + g, p], [x0 + xb, yb + g, p], [x0 + xb, yb - g, p], 'liso', 0xc9cac6);
      cuad([x1 - xa, ya - g, p], [x1 - xa, ya + g, p], [x1 - xb, yb + g, p], [x1 - xb, yb - g, p], 'liso', 0xc9cac6);
    }
  }
  function baja(x0, x1, cortes, col){
    const y0 = 1.5, y1 = 3.1;
    caja(x0 - 0.05, x1 + 0.05, y0 - 0.1, y0, -0.1, 0.02, 'liso', BLANCO);
    pano('frente', x0, x1, y0, y1, -0.01, 'liso', BLANCO);
    for (const c of cortes){
      ventana('frente', x0 + (x1 - x0) * c[0], x0 + (x1 - x0) * c[1], y0, y1, -0.015,
        {vidrio: col, marco: BLANCO, grosor: 0.06, saliente: 0.06});
    }
    rombos(x0 + 0.06, x1 - 0.06, y0 + 0.06, y1 - 0.06, -0.055);
  }
  baja(1.0, 3.25, [[0, 0.82], [0.82, 1]], 0x686b69);
  baja(4.75, 7.5, CUATRO, 0x5c605e);
  baja(9.25, 11.35, [[0, 0.14], [0.14, 1]], 0x77756c);

  // Sloping brick apron with basement vents
  const ZA = -1.35, YA = 0.5, YB = 1.0;
  caja(L, R, 0, YA, ZA, 0, 'concreto', 0x8f8d86);
  inclinado(L, R, YA + 0.01, ZA, YB, -0.005, 'ladrillo', 0x7d4b41);
  for (const x of [L, R]){
    cuad([x, YA, ZA], [x, YA, 0], [x, YB, 0], [x, YA + 0.01, ZA], 'concreto', 0x8f8d86);
  }
  caja(L, R, YA - 0.06, YA + 0.03, ZA - 0.06, ZA + 0.05, 'metal', 0x24262a);
  rejilla(L + 0.3, R - 0.3, 0.14, 0.36, 5, 1, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, ZA - 0.012, 'metal', 0x25282b);
    pano('frente', a0, a1, (y0 + y1) / 2 - 0.012, (y0 + y1) / 2 + 0.012, ZA - 0.02, 'metal', 0x777a7a);
  }, {margenX: 0.2, margenY: 0});

  // Side facades: three stacks of bays and paired small windows
  const tramos = [[5.2, 8.7], [12.2, 15.4], [19.0, 21.6]];
  for (const izq of [true, false]){
    const cara = izq ? 'izq' : 'der';
    const muro = izq ? L : R;
    const plano = izq ? 0.15 : 12.05;
    tramos.forEach((t, n) => {
      const x0 = izq ? 0.05 : R - 0.2, x1 = izq ? L + 0.2 : 12.15;
      bahia(x0, x1, t[0], t[1], (i, a, b) => {
        const col = (i + n) % 4 === 0 ? OSCURO : ((i + n) % 3 === 0 ? MEDIO : CLARO);
        ventana(cara, t[0] + 0.12, t[1] - 0.12, a, b, plano,
          {vidrio: col, marco: BLANCO, grosor: 0.06, saliente: 0.05, nx: n === 2 ? 3 : 4});
        const g0 = izq ? 0.17 : R + 0.01, g1 = izq ? L - 0.01 : 12.03;
        ventana('frente', g0, g1, a, b, t[0] + 0.1, {vidrio: col, marco: BLANCO, grosor: 0.04, saliente: 0.03});
        ventana('fondo', g0, g1, a, b, t[1] - 0.1, {vidrio: col, marco: BLANCO, grosor: 0.04, saliente: 0.03});
      });
      if (izq || n !== 0){
        ventana(cara, t[0] + 0.3, t[1] - 0.3, 1.5, 3.0, muro, {vidrio: MEDIO, marco: BLANCO, nx: 4});
      }
    });
    for (let i = 0; i < 5; i++){
      const y = i === 0 ? 1.75 : Y0 + (i - 1) * H + 1.2;
      for (const z of [9.35, 10.75]){
        ventana(cara, z, z + 0.85, y, y + 1.15, muro, {vidrio: i % 2 ? MEDIO : OSCURO, marco: BLANCO, ny: 2});
        caja(izq ? L - 0.08 : R - 0.02, izq ? L + 0.02 : R + 0.08, y - 0.07, y, z - 0.04, z + 0.89, 'liso', 0xc4c5c1);
      }
    }
  }

  // Inferred side entrance on the right
  caja(R - 0.05, R + 0.35, 2.75, 2.9, 5.6, 8.3, 'liso', AZUL);
  bajo(R, R + 0.35, 5.6, 8.3, 2.75, 0x4a4e54);
  ventana('der', 5.9, 8.0, 0.05, 2.7, R, {vidrio: OSCURO, marco: 0x2a2d32, nx: 3});

  // Rear facade, inferred with the same rhythm
  for (let i = 0; i < 5; i++){
    const y = i === 0 ? 1.4 : Y0 + (i - 1) * H + BANDA;
    [[1.1, 3.6], [4.8, 7.4], [8.6, 11.1]].forEach((t, k) => {
      ventana('fondo', t[0], t[1], y, y + 1.42, B, {vidrio: (i + k) % 3 ? CLARO : MEDIO, marco: BLANCO, nx: 3});
      if (i > 0){
        caja(t[0] - 0.1, t[1] + 0.1, y - BANDA, y, B - 0.05, B + 0.15, 'liso', AZUL);
        bajo(t[0] - 0.1, t[1] + 0.1, B, B + 0.15, y - BANDA, 0x343941);
      }
    });
  }
}
