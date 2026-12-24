export const medidas = { ancho: 21.9, fondo: 32.8, alto: 23.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa35c42, LAD2 = 0x8a4a36, PIEDRA = 0xb9a988, COL = 0xa39a86;
  const BLANCO = 0xe4e6e4, CLARO = 0xb4bdc0, MEDIO = 0x858f94, OSC = 0x343d42, TECHO = 0x77736c;
  const PB = 3.0, H = 2.65, NP = 7;
  const YR = PB + NP * H;      // roof slab
  const YP = 22.35;            // main parapet
  const YB = 21.65;            // left bay parapet
  const ZF = 29;               // back facade
  const XD = 16.4;             // right front corner
  const piso = f => PB + (f - 1) * H;

  // block attached to a wall, projecting s metres
  function bloque(cara, a0, a1, y0, y1, p, s, mat, col){
    if (cara === 'frente') caja(a0, a1, y0, y1, p - s, p, mat, col);
    else if (cara === 'fondo') caja(a0, a1, y0, y1, p, p + s, mat, col);
    else if (cara === 'izq') caja(p - s, p, y0, y1, a0, a1, mat, col);
    else caja(p, p + s, y0, y1, a0, a1, mat, col);
  }
  // typical window: big centre pane and two narrow side vents
  function vent(cara, a0, a1, f, p, vidrio){
    const y0 = piso(f) + 0.9, y1 = y0 + 1.45, l = 0.32;
    ventana(cara, a0, a1, y0, y1, p, {vidrio: vidrio, marco: BLANCO, grosor: 0.06, saliente: 0.06});
    bloque(cara, a0 + l, a0 + l + 0.05, y0, y1, p, 0.05, 'metal', BLANCO);
    bloque(cara, a1 - l - 0.05, a1 - l, y0, y1, p, 0.05, 'metal', BLANCO);
    bloque(cara, a0, a0 + l, y0 + 0.38, y0 + 0.43, p, 0.05, 'metal', BLANCO);
    bloque(cara, a1 - l, a1, y0 + 0.38, y0 + 0.43, p, 0.05, 'metal', BLANCO);
    bloque(cara, a0 - 0.05, a1 + 0.05, y0 - 0.1, y0, p, 0.04, 'ladrillo', LAD2);
  }
  function chica(cara, a0, a1, f, p){
    const y1 = piso(f) + 2.35;
    ventana(cara, a0, a1, y1 - 0.5, y1, p, {vidrio: 0x59646a, marco: BLANCO, grosor: 0.05, saliente: 0.05});
  }

  // ---------- MASSING ----------
  caja(0, XD, 0, PB, 1.3, ZF, 'concreto', 0x8d8272);
  caja(0, 3.6, PB, 21.4, 0.9, ZF, 'ladrillo', LAD);
  caja(3.6, XD, PB, YR, 0.9, ZF, 'ladrillo', LAD);
  caja(4.7, XD, PB, YR, 0, 0.9, 'ladrillo', LAD);
  caja(XD, 17.4, 0, YR, 4.5, ZF, 'ladrillo', LAD);
  caja(17.4, 18.4, 0, YR, 14, ZF, 'ladrillo', LAD);
  // oblique wall joining the recessed bay and the main front
  cuad([3.6, PB, 0.9], [4.7, PB, 0], [4.7, YP, 0], [3.6, YP, 0.9], 'ladrillo', 0x98533c);
  cuad([3.6, YP, 0.9], [4.7, YP, 0], [4.7, YP, 0.9], [4.15, YP, 0.9], 'concreto', TECHO);
  cuad([3.6, YR, 0.9], [4.7, YR, 0.9], [4.7, YP, 0.9], [3.6, YP, 0.9], 'ladrillo', LAD);
  // soffits over the ground floor
  cuad([4.7, PB, 0], [XD, PB, 0], [XD, PB, 1.3], [4.7, PB, 1.3], 'liso', 0x6d5a4c);
  cuad([0, PB, 0.9], [3.6, PB, 0.9], [3.6, PB, 1.3], [0, PB, 1.3], 'liso', 0x6d5a4c);
  cuad([3.6, PB, 0.9], [4.7, PB, 0], [4.7, PB, 1.3], [3.6, PB, 1.3], 'liso', 0x6d5a4c);
  // upper three floors of the bay project, on a sloped brick corbel
  caja(0, 3.1, 13.75, YB, 0.5, 0.9, 'ladrillo', LAD);
  cuad([0, 13.4, 0.9], [3.0, 13.4, 0.9], [3.1, 13.75, 0.5], [0, 13.75, 0.5], 'ladrillo', LAD2);
  cuad([3.0, 13.4, 0.9], [3.1, 13.75, 0.5], [3.1, 13.76, 0.5], [3.1, 13.76, 0.9], 'ladrillo', LAD2);

  // ---------- PARAPETS ----------
  caja(4.7, XD, YR, YP, 0, 0.2, 'ladrillo', LAD);
  caja(XD - 0.2, XD, YR, YP, 0.2, 4.5, 'ladrillo', LAD);
  caja(XD - 0.2, 17.4, YR, YP, 4.5, 4.7, 'ladrillo', LAD);
  caja(17.2, 17.4, YR, YP, 4.7, 14, 'ladrillo', LAD);
  caja(17.2, 18.4, YR, YP, 14, 14.2, 'ladrillo', LAD);
  caja(18.2, 18.4, YR, YP, 14.2, ZF, 'ladrillo', LAD);
  caja(3.6, 18.2, YR, YP, ZF - 0.2, ZF, 'ladrillo', LAD);
  caja(3.6, 3.8, 21.4, YP, 0.9, ZF - 0.2, 'ladrillo', LAD);
  caja(0, 3.6, 21.4, YB, 0.9, 1.1, 'ladrillo', LAD);
  caja(0, 0.2, 21.4, YB, 1.1, ZF, 'ladrillo', LAD);
  caja(0.2, 3.6, 21.4, YB, ZF - 0.2, ZF, 'ladrillo', LAD);
  // dark coping
  caja(4.7, XD, YP, YP + 0.05, 0, 0.22, 'concreto', 0x6e5a4e);
  caja(0, 3.1, YB, YB + 0.05, 0.5, 0.75, 'concreto', 0x6e5a4e);
  caja(XD - 0.22, XD, YP, YP + 0.05, 0.22, 4.5, 'concreto', 0x6e5a4e);

  // ---------- ROOF ----------
  techo(3.8, 16.2, 0.9, ZF - 0.2, YR + 0.02, 'concreto', TECHO);
  techo(0.2, 3.6, 1.1, ZF - 0.2, 21.42, 'concreto', TECHO);
  caja(4.9, 5.7, YR, 23.2, 1.0, 1.8, 'ladrillo', LAD2);
  caja(4.82, 5.78, 23.2, 23.32, 0.92, 1.88, 'concreto', 0x7c5445);
  caja(11.4, 12.2, YR, 23.28, 1.0, 1.8, 'ladrillo', LAD2);
  caja(11.32, 12.28, 23.28, 23.4, 0.92, 1.88, 'concreto', 0x7c5445);
  caja(6.4, 10.6, YR, 23.1, 2.2, 7.5, 'liso', 0xa9b3b5);
  caja(6.25, 10.75, 23.1, 23.25, 2.05, 7.65, 'metal', 0xc5cccc);
  rejilla(6.5, 10.5, 22.3, 23.0, 5, 1, (a0, a1, y0, y1) => {
    pano('frente', a0 + 0.05, a1 - 0.05, y0, y1, 2.17, 'vidrio', 0x7f8c90);
  });
  caja(8, 12.5, YR, 23.3, 15, 20, 'ladrillo', LAD);

  // ---------- MAIN FACADE WINDOWS ----------
  const vBahia = [CLARO, OSC, CLARO, 0xc6c9c6, MEDIO, 0x6b767b, MEDIO];
  const v1 = [OSC, 0x4a5357, MEDIO, 0xc2c6c4, 0x68747a, 0x5d686d, MEDIO];
  const v2 = [0x9fabae, CLARO, 0xa8b4b2, 0x7b868b];
  const v3 = [CLARO, 0xc2c8c8, CLARO, 0x9ca7ab, 0x59646a, 0x8f9a9e, CLARO];
  for (let f = 1; f <= NP; f++){
    if (f <= 4){
      vent('frente', 0.5, 2.75, f, 0.9, vBahia[f - 1]);
      chica('frente', 3.05, 3.5, f, 0.9);
      vent('frente', 5.1, 7.55, f, 0, v1[f - 1]);
      vent('frente', 8.0, 10.6, f, 0, v2[f - 1]);
    } else {
      vent('frente', 0.45, 2.75, f, 0.5, vBahia[f - 1]);
      vent('frente', 5.45, 8.25, f, 0, v1[f - 1]);
      chica('frente', 9.15, 9.85, f, 0);
    }
    vent('frente', 12.0, 14.5, f, 0, v3[f - 1]);
  }
  // sign in the fifth-floor window
  aviso('frente', 6.45, 7.3, 14.95, 15.55, -0.08, 'SE ARRIENDA', {fondo: 0xdde0de, tinta: 0x55606a});

  // ---------- STONE FRAME, TOP THREE FLOORS ----------
  const zb = -0.08;
  caja(4.7, 5.15, 13.75, 21.85, zb, 0, 'concreto', PIEDRA);
  caja(14.95, 15.45, 13.75, 21.85, zb, 0, 'concreto', PIEDRA);
  caja(5.15, 14.95, 13.75, 14.28, zb, 0, 'concreto', PIEDRA);
  caja(5.15, 8.0, 21.45, 21.85, zb, 0, 'concreto', PIEDRA);
  caja(11.0, 14.95, 21.45, 21.85, zb, 0, 'concreto', PIEDRA);
  caja(8.6, 10.4, 21.75, 22.15, zb, 0, 'concreto', PIEDRA);
  cuad([8.0, 21.45, zb], [8.6, 21.75, zb], [8.6, 22.15, zb], [8.0, 21.85, zb], 'concreto', PIEDRA);
  cuad([10.4, 21.75, zb], [11.0, 21.45, zb], [11.0, 21.85, zb], [10.4, 22.15, zb], 'concreto', PIEDRA);
  cuad([8.0, 21.85, zb], [8.6, 22.15, zb], [8.6, 22.15, 0], [8.0, 21.85, 0], 'concreto', PIEDRA);
  cuad([10.4, 22.15, zb], [11.0, 21.85, zb], [11.0, 21.85, 0], [10.4, 22.15, 0], 'concreto', PIEDRA);

  // toothed stone quoins at the right corner
  for (let i = 0; i < 38; i++){
    const y = PB + 0.1 + i * 0.5;
    const l = i % 2 ? 0.2 : 0.38;
    caja(XD - l, XD + 0.05, y, y + 0.5, -0.05, l, 'concreto', PIEDRA);
  }
  // brick course marking the first slab
  caja(4.7, XD, PB, PB + 0.18, -0.03, 0, 'ladrillo', LAD2);
  caja(0, 3.6, PB, PB + 0.18, 0.87, 0.9, 'ladrillo', LAD2);

  // ---------- RIGHT SIDE ----------
  for (let f = 1; f <= NP; f++){
    if (f <= 4) chica('der', 1.8, 2.45, f, XD);
    vent('der', 5.2, 7.6, f, 17.4, f % 3 === 1 ? OSC : CLARO);
    chica('der', 8.7, 9.3, f, 17.4);
    vent('der', 10.4, 12.9, f, 17.4, f % 2 ? CLARO : MEDIO);
    vent('der', 15.0, 17.5, f, 18.4, f % 3 ? CLARO : OSC);
    chica('der', 18.6, 19.2, f, 18.4);
    vent('der', 20.2, 22.7, f, 18.4, f % 2 ? MEDIO : CLARO);
    vent('der', 24.8, 27.3, f, 18.4, f % 3 === 2 ? OSC : CLARO);
    // ---------- BACK ----------
    vent('fondo', 1.0, 3.3, f, ZF, f % 2 ? CLARO : MEDIO);
    vent('fondo', 5.0, 7.5, f, ZF, f % 3 ? CLARO : OSC);
    chica('fondo', 8.9, 9.5, f, ZF);
    vent('fondo', 11.0, 13.5, f, ZF, f % 3 === 1 ? OSC : CLARO);
    vent('fondo', 15.0, 17.4, f, ZF, f % 2 ? MEDIO : CLARO);
  }
  ventana('fondo', 2, 5, 1.0, 2.4, ZF, {vidrio: OSC, marco: BLANCO, nx: 3});
  ventana('fondo', 11, 14, 1.0, 2.4, ZF, {vidrio: OSC, marco: BLANCO, nx: 3});
  pano('fondo', 7.5, 8.6, 0, 2.2, ZF + 0.02, 'metal', 0x5d6264);

  // ---------- GROUND FLOOR ----------
  const ZS = 1.3;
  // columns
  caja(0, 0.5, 0, PB, 0.92, ZS, 'concreto', COL);
  caja(4.1, 4.65, 0, PB, 0.55, ZS, 'concreto', COL);
  caja(8.65, 9.0, 0, PB, 0.1, ZS, 'concreto', COL);
  caja(11.3, 11.7, 0, PB, 0.1, ZS, 'concreto', COL);
  caja(12.3, 12.7, 0, PB, 0.1, ZS, 'concreto', COL);
  caja(16.0, XD, 0, PB, 0.1, ZS, 'concreto', COL);

  // Econo Fit
  pano('frente', 0.5, 0.8, 0, PB, ZS - 0.02, 'metal', 0xb9bbb7);
  for (let i = 0; i < 12; i++) caja(0.5, 0.8, 0.15 + i * 0.23, 0.2 + i * 0.23, ZS - 0.06, ZS, 'metal', 0x858783);
  ventana('frente', 0.8, 3.2, 0.1, 2.5, ZS, {vidrio: 0xa62a26, marco: 0x7e1b1b, nx: 2});
  pano('frente', 0.95, 1.9, 0.2, 0.95, ZS - 0.08, 'liso', 0x3a3038);
  pano('frente', 2.1, 3.05, 0.2, 0.95, ZS - 0.08, 'liso', 0x33405a);
  pano('frente', 1.15, 1.75, 1.3, 2.2, ZS - 0.08, 'liso', 0xc98a72);
  pano('frente', 2.4, 2.85, 1.2, 2.1, ZS - 0.08, 'liso', 0x241c20);
  caja(0.5, 4.1, 2.55, PB, 1.0, ZS, 'liso', 0x7d1f1e);
  aviso('frente', 0.8, 3.2, 2.58, 2.97, 0.98, 'ECONO FIT', {fondo: 0x8f1f1f, tinta: 0xf0e6dc});
  // white grille door
  pano('frente', 3.25, 4.1, 0, 2.55, ZS - 0.02, 'vidrio', 0x2a2626);
  for (let i = 0; i < 6; i++) caja(3.25 + i * 0.16, 3.29 + i * 0.16, 0, 2.5, ZS - 0.08, ZS, 'metal', BLANCO);
  for (let j = 0; j < 8; j++) caja(3.25, 4.1, 0.05 + j * 0.34, 0.09 + j * 0.34, ZS - 0.08, ZS, 'metal', BLANCO);

  // Floristeria El Gran Jordan
  ventana('frente', 4.65, 8.65, 0, 2.4, ZS, {vidrio: 0x2b2a28, marco: 0x4a4038, nx: 4});
  caja(5.6, 8.65, 2.4, PB, 0.35, ZS, 'liso', 0x3f2c50);
  aviso('frente', 5.65, 8.6, 2.43, 2.97, 0.33, 'FLORISTERIA EL GRAN JORDAN', {fondo: 0x46305a, tinta: 0xe6dcea});
  pano('frente', 4.65, 5.6, 2.4, PB, ZS - 0.02, 'vidrio', 0x2a2a2a);
  for (let i = 0; i < 6; i++) caja(4.68 + i * 0.17, 4.72 + i * 0.17, 2.4, PB, ZS - 0.1, ZS, 'metal', BLANCO);
  baranda('frente', 4.65, 5.7, 0, 0.6, {alto: 1.2, color: BLANCO, cada: 0.14});

  // dark glazed shop with frosted stripes
  ventana('frente', 9.0, 11.3, 0.3, 2.9, ZS, {vidrio: 0x343a3e, marco: 0x55504a, nx: 2});
  caja(9.0, 11.3, 0, 0.3, 1.1, ZS, 'concreto', 0x7d7466);
  for (let j = 0; j < 5; j++) pano('frente', 9.1, 11.2, 0.55 + j * 0.24, 0.65 + j * 0.24, ZS - 0.08, 'liso', 0x8d9496);
  ventana('frente', 11.7, 12.3, 0, 2.9, ZS, {vidrio: 0x3b4042, marco: 0x6a645c, ny: 2});

  // garage doors
  function porton(x0, x1, z, y1, nv){
    pano('frente', x0, x1, 0, y1, z - 0.02, 'metal', 0x747a7c);
    const n = 13;
    for (let j = 0; j < n; j++){
      const y = 0.06 + j * (y1 - 0.12) / n;
      caja(x0, x1, y, y + 0.11, z - 0.07, z, 'metal', 0xb8bdbd);
    }
    for (let i = 0; i <= nv; i++){
      const x = x0 + i * (x1 - x0 - 0.06) / nv;
      caja(x, x + 0.06, 0, y1, z - 0.09, z, 'metal', 0xd0d3d1);
    }
  }
  porton(12.7, 16.0, ZS, 2.75, 3);
  caja(12.7, 16.0, 2.75, PB, 0.9, ZS, 'concreto', 0x7b6a5c);

  // ---------- ONE-STOREY GARAGE ANNEX (right side yard) ----------
  caja(XD, 21.85, 0, 2.85, 1.25, 20, 'concreto', 0x94897a);
  caja(XD, 21.85, 2.85, 3.0, 1.12, 20, 'concreto', 0x6b625a);
  porton(16.7, 21.5, 1.25, 2.6, 4);
  caja(21.5, 21.85, 0, 2.85, 1.12, 1.25, 'concreto', COL);
  // low wall closing the rear yard on the right
  caja(21.65, 21.85, 0, 2.3, 20, 32.6, 'ladrillo', LAD2);
  caja(0, 21.65, 0, 2.3, 32.35, 32.55, 'ladrillo', LAD2);
  caja(0, 0.2, 0, 2.3, ZF, 32.35, 'ladrillo', LAD2);
}
