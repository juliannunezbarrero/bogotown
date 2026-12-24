export const medidas = { ancho: 17, fondo: 21.5, alto: 15.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x9c5a46, BR2 = 0xa9654e, JUNTA = 0xbf9581, OSC = 0x25262a, MARCO = 0x24262b;
  const GRIS = 0x8d8b86, HUECO = 0x1d1b1a, REJA = 0xd6d6d0, ACERO = 0x3a3432;
  const CLARO = 0xa9bac4, MEDIO = 0x7f9199, VERDE = 0x4f625f, PERS = 0xa8a99f, NEGRO = 0x39433f;
  const W = 17, XL = 0.1, XM = 3.3, ZF = 21.4, ZPB = 0.5, ZA = 0.3;
  const Y1 = 3.3, YR = 12.2, YP = 12.7, YA = 9.5, YAP = 9.95;

  // ---------- volumes ----------
  // dark ventilated base, set back behind the brick
  caja(XL + 0.15, W - 0.05, 0, 0.4, ZPB + 0.3, ZF - 0.1, 'liso', HUECO);
  for (const x of [0.1, 3.0, 5.6, 8.6, 12.3, 16.6]) caja(x, x + 0.4, 0, 0.36, ZPB + 0.03, ZPB + 0.4, 'ladrillo', BR);
  for (let z = 4; z < 21; z += 4.2) caja(XL, XL + 0.4, 0, 0.36, z, z + 0.4, 'ladrillo', BR);
  // recessed ground floor
  caja(XL, W, 0.35, Y1, ZPB, ZF, 'ladrillo', BR);
  // main body (floors 2 to 4)
  caja(XM, W, Y1, YR, 0, ZF, 'ladrillo', BR);
  // lower left wing (floors 2 and 3)
  caja(XL, XM, Y1, YA, ZA, ZF, 'ladrillo', BR);
  // soffits of the overhang
  cuad([XM, Y1, 0], [W, Y1, 0], [W, Y1, ZPB], [XM, Y1, ZPB], 'concreto', GRIS);
  cuad([XL, Y1, ZA], [XM, Y1, ZA], [XM, Y1, ZPB], [XL, Y1, ZPB], 'concreto', GRIS);

  // roof parapets and decks
  caja(XM, W, YR, YP, 0, 0.2, 'ladrillo', BR);
  caja(XM, W, YR, YP, ZF - 0.2, ZF, 'ladrillo', BR);
  caja(XM, XM + 0.2, YR, YP, 0.2, ZF - 0.2, 'ladrillo', BR);
  caja(W - 0.2, W, YR, YP, 0.2, ZF - 0.2, 'ladrillo', BR);
  techo(XM + 0.2, W - 0.2, 0.2, ZF - 0.2, YR + 0.02, 'concreto', 0x9b8c80);
  caja(XL, XM, YA, YAP, ZA, ZA + 0.2, 'ladrillo', BR);
  caja(XL, XM, YA, YAP, ZF - 0.2, ZF, 'ladrillo', BR);
  caja(XL, XL + 0.2, YA, YAP, ZA + 0.2, ZF - 0.2, 'ladrillo', BR);
  techo(XL + 0.2, XM, ZA + 0.2, ZF - 0.2, YA + 0.02, 'concreto', 0x9b8c80);

  // ---------- helpers ----------
  // band of upright (soldier) bricks
  function sardinel(cara, a0, a1, y0, y1, p, juntas) {
    const s = (cara === 'frente' || cara === 'izq') ? -1 : 1;
    pano(cara, a0, a1, y0, y1, p + s * 0.008, 'liso', BR2);
    if (!juntas) return;
    const n = Math.round((a1 - a0) / 0.13);
    for (let i = 1; i < n; i++) {
      const a = a0 + (a1 - a0) * i / n;
      pano(cara, a - 0.007, a + 0.007, y0, y1, p + s * 0.014, 'liso', JUNTA);
    }
  }
  // window divided into unequal panes
  function vent(cara, a0, a1, y0, y1, p, cortes, vidrios) {
    const c = [0].concat(cortes, [1]);
    for (let i = 0; i < c.length - 1; i++) {
      ventana(cara, a0 + (a1 - a0) * c[i], a0 + (a1 - a0) * c[i + 1], y0, y1, p,
        {vidrio: vidrios[i % vidrios.length], marco: MARCO, grosor: 0.05, saliente: 0.05});
    }
    if (cara === 'frente') caja(a0 - 0.05, a1 + 0.05, y0 - 0.07, y0, p - 0.09, p + 0.02, 'metal', OSC);
  }

  // ---------- main facade, floors 2 to 4 ----------
  const pisos = [4.75, 7.5, 10.25], H = 1.4;
  const vDer = [[VERDE, VERDE, 0x46534f, VERDE], [CLARO, CLARO, 0xb8c6cd, MEDIO], [MEDIO, CLARO, CLARO, CLARO]];
  const vMed = [[PERS, PERS, PERS], [MEDIO, PERS, CLARO], [MEDIO, CLARO, CLARO]];
  pisos.forEach((y, k) => {
    vent('frente', 12.85, 16.6, y, y + H, 0, [0.1, 0.48, 0.87], vDer[k]);
    sardinel('frente', 12.75, 16.7, y + H + 0.02, y + H + 0.26, 0, true);
    vent('frente', 8.05, 11.05, y, y + H, 0, [0.15, 0.5, 0.87], [vMed[k][0], vMed[k][1], vMed[k][2], MEDIO]);
    sardinel('frente', 7.95, 11.15, y + H + 0.02, y + H + 0.26, 0, true);
    vent('frente', 3.85, 6.3, y, y + H, 0, [0.14, 0.86], [MEDIO, k === 0 ? PERS : CLARO, MEDIO]);
    sardinel('frente', 3.75, 6.4, y + H + 0.02, y + H + 0.26, 0, true);
    if (k < 2) {
      vent('frente', 0.45, 2.9, y, y + H, ZA, [0.5], [PERS, PERS]);
      sardinel('frente', 0.35, 3.0, y + H + 0.02, y + H + 0.26, ZA, true);
    }
  });
  // soldier courses at the overhang edge and under the parapet
  sardinel('frente', XM, W, Y1, Y1 + 0.26, 0, true);
  sardinel('frente', XL, XM, Y1, Y1 + 0.26, ZA, true);
  sardinel('frente', XM, W, YP - 0.24, YP, 0, true);
  sardinel('frente', XL, XM, YAP - 0.24, YAP, ZA, true);

  // ---------- ground floor ----------
  const G0 = 1.75, G1 = 3.17;
  vent('frente', 12.85, 16.65, G0, G1, ZPB, [0.12, 0.5, 0.87], [NEGRO, NEGRO, PERS, NEGRO]);
  vent('frente', 9.0, 11.95, G0, G1, ZPB, [0.12, 0.87], [MEDIO, PERS, NEGRO]);
  vent('frente', 6.1, 8.3, G0, G1, ZPB, [0.5], [PERS, NEGRO]);
  vent('frente', 3.55, 5.45, G0, G1, ZPB, [0.5], [NEGRO, NEGRO]);
  vent('frente', 0.55, 2.95, G0, G1, ZPB, [0.5], [PERS, PERS]);
  sardinel('frente', XL, W, 0.35, 0.6, ZPB, true);

  // pale security grilles with staggered cross bars
  function reja(x0, x1) {
    const n = Math.round((x1 - x0) / 0.17), d = (x1 - x0) / n;
    for (let i = 0; i <= n; i++) {
      const x = x0 + i * d;
      caja(x - 0.01, x + 0.01, G0 + 0.03, G1 - 0.03, ZPB - 0.075, ZPB - 0.045, 'metal', REJA);
      if (i < n) for (let j = 0; j < 3; j++) {
        const y = G0 + 0.25 + j * 0.42 + (i % 2) * 0.2;
        pano('frente', x, x + d, y, y + 0.02, ZPB - 0.07, 'metal', REJA);
      }
    }
  }
  reja(12.95, 14.75);
  reja(3.65, 5.35);

  // black wire cage by the right corner
  baranda('frente', 14.75, 16.75, 0, 0.12, {alto: 0.95, color: OSC, cada: 0.14});
  for (const x of [14.75, 16.72]) for (const y of [0.45, 0.9])
    caja(x, x + 0.03, y, y + 0.03, 0.1, ZPB + 0.02, 'metal', OSC);
  for (const y of [0.3, 0.6]) caja(14.75, 16.75, y, y + 0.02, 0.11, 0.13, 'metal', OSC);

  // climbing-proof lattice and downpipe on the right edge
  for (const x of [16.7, 16.93]) {
    caja(x, x + 0.025, 0.35, Y1, ZPB - 0.05, ZPB + 0.01, 'metal', OSC);
    caja(x, x + 0.025, Y1, 4.6, -0.05, 0.01, 'metal', OSC);
  }
  for (let i = 0; i < 17; i++) {
    const y = 0.5 + i * 0.25, z = y < Y1 ? ZPB : 0;
    if (y < 4.6) caja(16.7, 16.955, y, y + 0.02, z - 0.045, z + 0.01, 'metal', OSC);
  }
  caja(16.86, 16.95, 4.6, YP, -0.08, 0.01, 'metal', 0x874b3b);

  // ---------- left side ----------
  const zs = [[1.6, 4.0], [6.0, 8.6], [11.0, 13.6], [16.4, 19.4]];
  zs.forEach((z, i) => {
    for (let k = 0; k < 2; k++) {
      vent('izq', z[0], z[1], pisos[k], pisos[k] + H, XL, [0.5], [k ? CLARO : PERS, MEDIO]);
      sardinel('izq', z[0] - 0.1, z[1] + 0.1, pisos[k] + H + 0.02, pisos[k] + H + 0.26, XL, false);
    }
    if (i !== 1) vent('izq', z[0], z[1], G0, G1, XL, [0.5], [NEGRO, PERS]);
    if (i !== 1) vent('izq', z[0], z[1], pisos[2], pisos[2] + H, XM, [0.5], [CLARO, MEDIO]);
  });
  sardinel('izq', ZA, ZF, Y1, Y1 + 0.26, XL, false);
  // side entrance (inferred) and door to the wing terrace
  ventana('izq', 6.2, 8.4, 0.4, 2.8, XL, {vidrio: NEGRO, marco: MARCO, nx: 2, ny: 1});
  caja(0.02, 0.5, 0, 0.36, 6.0, 8.6, 'concreto', GRIS);
  ventana('izq', 6.2, 8.2, YA + 0.04, 11.65, XM, {vidrio: MEDIO, marco: MARCO, nx: 2, ny: 1});
  baranda('frente', XL + 0.05, XM, YAP, ZA + 0.1, {alto: 0.6, color: ACERO, cada: 0.16});
  baranda('izq', ZA + 0.1, ZF - 0.1, YAP, XL + 0.1, {alto: 0.6, color: ACERO, cada: 0.2});

  // ---------- back ----------
  for (const y of [G0, 4.75, 7.5, 10.25]) {
    for (const a of [[4.0, 6.4], [8.2, 11.0], [12.9, 16.3]])
      vent('fondo', a[0], a[1], y, y + H, ZF, [0.5], [MEDIO, CLARO]);
    if (y < 10) vent('fondo', 0.6, 2.8, y, y + H, ZF, [0.5], [PERS, MEDIO]);
  }
  sardinel('fondo', XL, W, Y1, Y1 + 0.2, ZF, false);

  // ---------- roof terrace: railing and translucent pergola ----------
  baranda('frente', XM + 0.05, W - 0.05, YP, 0.1, {alto: 0.8, color: ACERO, cada: 0.15});
  baranda('izq', 0.1, ZF - 0.1, YP, XM + 0.1, {alto: 0.8, color: ACERO, cada: 0.2});
  baranda('fondo', XM + 0.05, W - 0.05, YP, ZF - 0.1, {alto: 0.8, color: ACERO, cada: 0.2});

  const PX0 = XM + 0.05, PX1 = W - 0.05, ZB = 4.6, YF = 14.55, YB = 15.4, NP = 5;
  caja(PX0, PX1, YF - 0.1, YF, 0.06, 0.16, 'metal', ACERO);
  caja(PX0, PX1, YB - 0.1, YB, ZB - 0.1, ZB, 'metal', ACERO);
  for (let i = 0; i <= NP; i++) {
    const x = PX0 + (PX1 - PX0 - 0.09) * i / NP, xc = x + 0.045;
    caja(x, x + 0.09, YP - 0.02, YF, 0.06, 0.15, 'metal', ACERO);
    caja(x, x + 0.09, YR, YB, ZB - 0.1, ZB, 'metal', ACERO);
    // rafter
    cuad([xc, YF - 0.12, 0.1], [xc, YF, 0.1], [xc, YB, ZB - 0.05], [xc, YB - 0.12, ZB - 0.05], 'metal', ACERO);
    // diagonal brace from post to rafter
    cuad([xc, 13.75, 0.12], [xc, 13.83, 0.12], [xc, 14.72, 1.1], [xc, 14.64, 1.1], 'metal', ACERO);
  }
  // translucent sheeting
  cuad([PX0, YF + 0.01, 0.02], [PX1, YF + 0.01, 0.02], [PX1, YB + 0.01, ZB], [PX0, YB + 0.01, ZB], 'liso', 0xdde2dd);
  // sheet joints, just below and above the cover
  for (let i = 1; i < 20; i++) {
    const x = PX0 + (PX1 - PX0) * i / 20;
    for (const d of [-0.005, 0.025])
      cuad([x - 0.015, YF + d, 0.02], [x + 0.015, YF + d, 0.02], [x + 0.015, YB + d, ZB], [x - 0.015, YB + d, ZB], 'liso', 0xaeb5b1);
  }
  // purlins
  for (let j = 1; j < 4; j++) {
    const t = j / 4, z = 0.1 + (ZB - 0.15) * t, y = YF + (YB - YF) * t;
    caja(PX0, PX1, y - 0.08, y - 0.01, z - 0.03, z + 0.03, 'metal', ACERO);
  }

  // stair core and brick chimney behind the terrace
  caja(8.4, 12.2, YR, 14.8, 9.5, 14.5, 'ladrillo', BR);
  caja(8.3, 12.3, 14.8, 14.95, 9.4, 14.6, 'concreto', GRIS);
  ventana('frente', 9.6, 10.6, YR + 0.05, 14.3, 9.5, {vidrio: MEDIO, marco: MARCO});
  caja(5.2, 6.2, YR, 15.1, 7.2, 8.0, 'ladrillo', BR);
  caja(5.1, 6.3, 15.1, 15.22, 7.1, 8.1, 'concreto', GRIS);
}
