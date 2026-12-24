export const medidas = { ancho: 20.0, fondo: 37.7, alto: 17.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xd9d3c1, CREMA2 = 0xcbc5b3, LAD = 0xa2583c, LAD2 = 0x8a4a34;
  const OSC = 0x2c2c2b, ALF = 0x8c877a, LAMA = 0x7b7e70, TEJA = 0x4b4d4e;
  const CLARO = 0xb4bab8, MEDIO = 0x7c8687, NEGRO = 0x353d41;
  const ZB = 22, ZF = 37.4, WX0 = 5, WX1 = 15, YR = 14.9, YP = 15.2;

  // ---------- main volumes ----------
  caja(0, 6.2, 0, 3.1, 0, ZB, 'liso', CREMA);
  caja(6.2, 9.9, 0, 3.1, 2.5, ZB, 'liso', CREMA);
  caja(9.9, 20, 0, 3.1, 0, ZB, 'liso', CREMA);
  caja(0, 20, 3.1, YR, 0, ZB, 'liso', CREMA);
  caja(WX0, WX1, 0, YR, ZB, ZF, 'liso', CREMA2);

  // roof surfaces and parapets
  techo(0.2, 19.8, 0.2, ZB - 0.2, YR + 0.02, 'concreto', 0x77756f);
  techo(WX0 + 0.2, WX1 - 0.2, ZB, ZF - 0.2, YR + 0.02, 'concreto', 0x77756f);
  caja(0, 20, YR, YP, 0, 0.2, 'liso', CREMA);
  caja(0, 0.2, YR, YP, 0.2, ZB, 'liso', CREMA);
  caja(19.8, 20, YR, YP, 0.2, ZB, 'liso', CREMA);
  caja(0.2, WX0, YR, YP, ZB - 0.2, ZB, 'liso', CREMA2);
  caja(WX1, 19.8, YR, YP, ZB - 0.2, ZB, 'liso', CREMA2);
  caja(WX0, WX0 + 0.2, YR, YP, ZB, ZF, 'liso', CREMA2);
  caja(WX1 - 0.2, WX1, YR, YP, ZB, ZF, 'liso', CREMA2);
  caja(WX0 + 0.2, WX1 - 0.2, YR, YP, ZF - 0.2, ZF, 'liso', CREMA2);
  // dark coping on the main facade
  caja(1.1, 8.9, YP, YP + 0.08, -0.1, 0.25, 'concreto', 0x6d6a63);
  caja(11.1, 18.9, YP, YP + 0.08, -0.1, 0.25, 'concreto', 0x6d6a63);

  // ---------- brick piers at both ends ----------
  caja(0, 1.1, 0, 15.8, -0.8, 1.0, 'ladrillo', LAD);
  caja(0, 1.1, 15.8, 15.9, -0.8, 1.0, 'concreto', 0x6b4a3d);
  caja(18.9, 20, 0, 15.7, -0.8, 1.0, 'ladrillo', LAD);
  caja(18.9, 20, 15.7, 15.8, -0.8, 1.0, 'concreto', 0x6b4a3d);

  // ---------- central brick tower ----------
  caja(8.9, 11.1, 3.7, 16.55, -1.0, 1.4, 'ladrillo', LAD);
  caja(9.9, 11.1, 0, 3.7, -1.0, 0, 'ladrillo', LAD);
  // chimney crown with slots
  caja(9.15, 10.85, 16.55, 16.9, -0.75, 1.15, 'liso', 0x1d1c1b);
  for (let i = 0; i < 4; i++) {
    const x = 8.9 + i * (2.2 - 0.25) / 3;
    caja(x, x + 0.25, 16.55, 16.9, -1.0, -0.72, 'concreto', 0x4a413b);
    caja(x, x + 0.25, 16.55, 16.9, 1.12, 1.4, 'concreto', 0x4a413b);
  }
  caja(8.85, 11.15, 16.9, 17.08, -1.05, 1.45, 'concreto', 0x3f3a36);
  // brick arch relief near the top
  const cx = 10, cy = 15.55, r0 = 0.6, r1 = 0.74, zA = -1.02;
  for (let i = 0; i < 8; i++) {
    const t0 = Math.PI * i / 8, t1 = Math.PI * (i + 1) / 8;
    const c0 = Math.cos(t0), s0 = Math.sin(t0) * 0.75, c1 = Math.cos(t1), s1 = Math.sin(t1) * 0.75;
    cuad([cx + r0 * c0, cy + r0 * s0, zA], [cx + r1 * c0, cy + r1 * s0, zA],
         [cx + r1 * c1, cy + r1 * s1, zA], [cx + r0 * c1, cy + r0 * s1, zA], 'ladrillo', LAD2);
  }

  // ---------- front windows ----------
  // splits: fractions for vertical mullions; vent: fraction where the side vent with transom starts
  function vent(a0, a1, y0, y1, vidrio, splits, v0, v1) {
    ventana('frente', a0, a1, y0, y1, 0, { vidrio: vidrio, marco: OSC, grosor: 0.06, saliente: 0.06 });
    const w = a1 - a0;
    for (const s of splits) {
      const x = a0 + w * s;
      caja(x - 0.03, x + 0.03, y0, y1, -0.06, 0, 'metal', OSC);
    }
    if (v1 > v0) {
      const yt = y0 + (y1 - y0) * 0.7;
      caja(a0 + w * v0, a0 + w * v1, yt - 0.025, yt + 0.025, -0.06, 0, 'metal', OSC);
    }
    caja(a0 - 0.08, a1 + 0.08, y0 - 0.12, y0, -0.14, 0, 'concreto', ALF);
  }
  const pisos = [4.5, 7.25, 10.0, 12.75], H = 1.55;
  const gA = [CLARO, CLARO, CLARO, CLARO];
  const gB = [CLARO, CLARO, CLARO, CLARO];
  const gC = [MEDIO, NEGRO, CLARO, MEDIO];
  const gD = [CLARO, MEDIO, CLARO, CLARO];
  const gE = [CLARO, NEGRO, NEGRO, NEGRO];
  const gF = [NEGRO, CLARO, NEGRO, MEDIO];
  function lamas(y0, y1) {
    const a0 = 13.7, a1 = 16.9, n = 19;
    pano('frente', a0, a1, y0, y1, -0.02, 'liso', 0x3f413a);
    caja(a0, a1, y0 + 0.15, y0 + 0.22, -0.16, 0, 'metal', 0x565950);
    caja(a0, a1, y1 - 0.22, y1 - 0.15, -0.16, 0, 'metal', 0x565950);
    for (let i = 0; i < n; i++) {
      const x = a0 + i * (a1 - a0 - 0.09) / (n - 1);
      caja(x, x + 0.09, y0, y1, -0.3, -0.1, 'metal', LAMA);
    }
  }
  for (let k = 0; k < 4; k++) {
    const y = pisos[k], t = y + H;
    vent(1.3, 3.9, y, t, gA[k], [0.2, 0.8], 0, 0.2);
    vent(4.15, 5.55, y, t, gB[k], [0.3], 0, 0.3);
    vent(6.0, 6.85, y, t, gC[k], [0.5], 0.5, 1);
    // taller window with low panel beside the tower
    vent(7.05, 8.85, y - 0.4, t, gD[k], [0.24], 0, 0.24);
    caja(7.05, 8.85, y - 0.02, y + 0.03, -0.07, 0, 'metal', OSC);
    baranda('frente', 7.1, 8.82, y - 0.4, -0.1, { alto: 0.42, color: 0x55534e, cada: 0.3 });
    vent(11.2, 13.2, y - 0.1, t, gE[k], [0.72], 0.72, 1);
    lamas(y + 0.05, t - 0.05);
    vent(17.15, 18.8, y, t, gF[k], [0.72], 0.72, 1);
  }
  // letting signs in the windows
  aviso('frente', 2.0, 3.0, 7.65, 8.4, -0.08, 'ARRIENDO', { fondo: 0xe9e9ee, tinta: 0x9a3a50 });
  aviso('frente', 11.5, 12.45, 10.55, 11.1, -0.08, 'ARRIENDO', { fondo: 0xf0eeee, tinta: 0xc03040 });
  aviso('frente', 7.7, 8.3, 7.75, 8.2, -0.08, 'VENDO', { fondo: 0xf0eeee, tinta: 0xc03040 });

  // ---------- ground floor ----------
  const REJA = { vidrio: MEDIO, marco: 0xd5d5d0, grosor: 0.05, saliente: 0.08 };
  ventana('frente', 1.3, 4.1, 1.15, 2.8, 0, { ...REJA, nx: 8, ny: 4 });
  ventana('frente', 4.5, 5.8, 1.15, 2.8, 0, { ...REJA, nx: 4, ny: 4 });
  caja(1.2, 4.2, 1.03, 1.15, -0.14, 0, 'concreto', ALF);
  caja(4.4, 5.9, 1.03, 1.15, -0.14, 0, 'concreto', ALF);
  vent(11.2, 13.2, 1.15, 2.8, NEGRO, [0.72], 0.72, 1);
  lamas(1.2, 2.75);
  vent(17.0, 18.8, 1.15, 2.8, NEGRO, [0.72], 0.72, 1);
  // brick planters along the base
  caja(1.1, 6.0, 0, 0.45, -0.45, 0, 'ladrillo', LAD);
  caja(11.1, 18.9, 0, 0.45, -0.45, 0, 'ladrillo', LAD);
  techo(1.2, 5.9, -0.37, -0.03, 0.46, 'liso', 0x4d5a35);
  techo(11.2, 18.8, -0.37, -0.03, 0.46, 'liso', 0x4d5a35);

  // recessed entrance: landing, steps, planter, door
  caja(6.2, 9.9, 0, 0.9, 1.2, 2.5, 'ladrillo', LAD2);
  for (let i = 0; i < 5; i++) {
    caja(7.9, 9.9, 0, 0.18 * (i + 1) - 0.02, -0.5 + i * 0.34, 1.2, 'ladrillo', LAD2);
  }
  caja(6.2, 7.9, 0, 0.95, -0.4, 1.2, 'ladrillo', LAD);
  techo(6.3, 7.8, -0.3, 1.1, 0.97, 'liso', 0x4d5a35);
  ventana('frente', 8.0, 9.8, 0.9, 3.0, 2.5, { vidrio: 0x2b2f30, marco: 0x3a2a20, grosor: 0.08, nx: 2, ny: 1 });
  caja(8.84, 8.88, 1.5, 2.1, 2.36, 2.5, 'metal', 0xb0a070);

  // entrance canopy with lettering
  caja(6.1, 10.75, 3.05, 3.75, -1.25, 0, 'liso', 0xd6d1c3);
  caja(6.05, 10.8, 3.75, 3.83, -1.3, 0, 'concreto', 0x6d6a63);
  aviso('frente', 6.3, 10.6, 3.41, 3.72, -1.27, 'EDIFICIO TELEMBI', { fondo: 0xd6d1c3, tinta: 0x1f1f1f });
  aviso('frente', 6.3, 10.6, 3.09, 3.4, -1.27, 'CALLE 116 54-23', { fondo: 0xd6d1c3, tinta: 0x1f1f1f });

  // ---------- rooftop ----------
  // white chimney
  caja(3.2, 4.2, YR, 16.65, 1.2, 2.3, 'liso', 0xded9c9);
  caja(3.12, 4.28, 16.65, 16.77, 1.12, 2.38, 'concreto', 0xc4bfae);
  // low attic with dark pitched roof, left of the tower
  caja(4.3, 8.9, YR, 15.65, 1.8, 11.8, 'liso', CREMA2);
  inclinado(4.2, 9.0, 15.62, 1.6, 16.5, 6.8, 'liso', TEJA);
  inclinado(4.2, 9.0, 16.5, 6.8, 15.62, 12.0, 'liso', TEJA);
  for (const x of [4.3, 8.9]) {
    cuad([x, 15.65, 1.8], [x, 16.48, 6.8], [x, 15.65, 11.8], [x, 15.65, 6.8], 'liso', CREMA2);
  }
  // glazed terrace right of the tower
  caja(11.4, 16.4, YR, 16.2, 1.8, 6.5, 'vidrio', 0x6f7a7c);
  caja(11.3, 16.5, 16.2, 16.3, 1.7, 6.6, 'metal', 0x55504a);
  for (let i = 0; i <= 5; i++) {
    const x = 11.36 + i * 1.0;
    caja(x, x + 0.08, YR, 16.2, 1.74, 1.84, 'metal', 0x55504a);
  }
  for (let i = 0; i <= 4; i++) {
    const z = 1.76 + i * 1.17;
    caja(16.36, 16.46, YR, 16.2, z, z + 0.08, 'metal', 0x55504a);
  }
  baranda('frente', 11.15, 18.85, YP + 0.08, 0.1, { alto: 0.75, color: 0x5a554e, cada: 0.45 });
  // stair and lift head
  caja(8.6, 12.0, YR, 16.9, 12.5, 16.5, 'liso', CREMA2);
  caja(8.5, 12.1, 16.9, 17.02, 12.4, 16.6, 'concreto', 0x77756f);

  // ---------- rear and courtyard faces (inferred) ----------
  const niveles = [1.15, 4.5, 7.25, 10.0, 12.75];
  for (let k = 0; k < 5; k++) {
    const y = niveles[k], t = y + 1.5;
    const g = k % 2 ? CLARO : MEDIO;
    const op = { vidrio: g, marco: OSC, nx: 2, ny: 1 };
    ventana('fondo', 1.3, 3.7, y, t, ZB, op);
    ventana('fondo', 16.3, 18.7, y, t, ZB, op);
    caja(1.2, 3.8, y - 0.12, y, ZB, ZB + 0.12, 'concreto', ALF);
    caja(16.2, 18.8, y - 0.12, y, ZB, ZB + 0.12, 'concreto', ALF);
    rejilla(WX0 + 0.5, WX1 - 0.5, y, t, 3, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, ZF, op);
      caja(a0 - 0.08, a1 + 0.08, b0 - 0.12, b0, ZF, ZF + 0.12, 'concreto', ALF);
    }, { margenX: 0.45, margenY: 0 });
    rejilla(ZB + 0.8, ZF - 0.6, y, t, 4, 1, (a0, a1, b0, b1) => {
      ventana('izq', a0, a1, b0, b1, WX0, op);
      ventana('der', a0, a1, b0, b1, WX1, op);
      caja(WX0 - 0.12, WX0, b0 - 0.12, b0, a0 - 0.08, a1 + 0.08, 'concreto', ALF);
      caja(WX1, WX1 + 0.12, b0 - 0.12, b0, a0 - 0.08, a1 + 0.08, 'concreto', ALF);
    }, { margenX: 0.6, margenY: 0 });
  }
}
