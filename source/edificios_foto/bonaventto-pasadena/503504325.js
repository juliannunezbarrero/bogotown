export const medidas = { ancho: 19.5, fondo: 13.4, alto: 15.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xc9a180, LAD2 = 0xb98f6d, CON = 0xb3b6b4, MAR = 0x2b2725, OSC = 0x3d4043;
  const V = 0x59636b, VO = 0x343b42, VC = 0xc3c9c8, VM = 0x8f999c;
  const MAD = 0xb57f35, MAD2 = 0x6e4818, TUBO = 0x7a4a35;
  const PISO = 2.6, B0 = 2.45, B1 = 3.0, W0 = 3.4, HV = 1.65, YB = 14.1, YT = 14.5;

  // ---------- main volumes ----------
  caja(0.3, 18.55, 0, B0, 0.9, 13.1, 'ladrillo', LAD);
  caja(0.25, 18.55, B0, 14.0, 0.08, 13.2, 'concreto', CON);
  caja(18.5, 19.36, B0, 14.0, 0.92, 13.2, 'concreto', CON);

  // ---------- brick panels, main facade ----------
  caja(0.25, 2.6, B1, YB, 0, 0.12, 'ladrillo', LAD);
  caja(3.35, 7.25, B1, YB, 0, 0.12, 'ladrillo', LAD);
  caja(11.5, 15.35, B1, YB, 0, 0.12, 'ladrillo', LAD);
  caja(16.1, 18.6, B1, YB, 0, 0.92, 'ladrillo', LAD);
  // right-hand bay and side
  caja(18.55, 19.42, B1, YB, 0.86, 1.0, 'ladrillo', LAD);
  caja(19.3, 19.42, B1, YB, 0.86, 4.0, 'ladrillo', LAD);
  caja(19.3, 19.42, B1, YB, 8.4, 13.2, 'ladrillo', LAD);
  // left side and back
  pano('izq', 0.08, 13.2, B1, YB, 0.24, 'ladrillo', LAD2);
  pano('fondo', 0.25, 7.2, B1, YB, 13.22, 'ladrillo', LAD2);
  pano('fondo', 12.2, 19.36, B1, YB, 13.22, 'ladrillo', LAD2);

  // window with the low transom seen on the whole building
  const vent = (cara, a0, a1, y0, y1, p, vidrio, nx) => {
    ventana(cara, a0, a1, y0, y1, p, {vidrio: vidrio, marco: MAR, grosor: 0.06, saliente: 0.05, nx: nx || 1, ny: 1});
    const y = y0 + 0.3;
    if (cara === 'frente') caja(a0, a1, y, y + 0.05, p - 0.05, p + 0.01, 'metal', MAR);
    if (cara === 'der') caja(p - 0.01, p + 0.05, y, y + 0.05, a0, a1, 'metal', MAR);
    if (cara === 'izq') caja(p - 0.05, p + 0.01, y, y + 0.05, a0, a1, 'metal', MAR);
  };

  const tiraIzq = [VC, VO, VC, V];
  const tiraDer = [VM, VC, VC, V];
  const grandeIzq = [VC, V, VM, VO];
  const grandeDer = [VO, VC, VM, V];

  for (let i = 0; i < 4; i++) {
    const y0 = W0 + i * PISO, y1 = y0 + HV;
    // left corner window
    vent('frente', 0.27, 0.88, y0, y1, 0, VM);
    vent('izq', 0.03, 1.5, y0, y1, 0.24, VM);
    // vertical concrete strips
    vent('frente', 2.63, 3.32, y0, y1, 0.08, tiraIzq[i]);
    vent('frente', 15.38, 16.07, y0, y1, 0.08, tiraDer[i]);
    // paired small windows with concrete between them
    const s0 = y1 - 0.72;
    pano('frente', 4.52, 5.09, s0, y1, -0.012, 'concreto', CON);
    pano('frente', 13.67, 14.17, s0, y1, -0.012, 'concreto', CON);
    const chicas = [[3.84, 4.52], [5.09, 5.77], [12.95, 13.67], [14.17, 14.9]];
    for (let k = 0; k < 4; k++) {
      ventana('frente', chicas[k][0], chicas[k][1], s0, y1, 0,
        {vidrio: (i + k) % 3 === 0 ? V : VO, marco: MAR, grosor: 0.05, saliente: 0.05, nx: 2, ny: 1});
    }
    // central large windows; the first floor has security grilles
    if (i === 0) {
      ventana('frente', 7.28, 8.95, y0, y1, 0.08, {vidrio: VC, marco: MAR, grosor: 0.06, nx: 7, ny: 5});
      ventana('frente', 9.8, 11.47, y0, y1, 0.08, {vidrio: VO, marco: MAR, grosor: 0.06, nx: 9, ny: 3});
    } else {
      vent('frente', 7.28, 8.95, y0, y1, 0.08, grandeIzq[i], i === 1 ? 1 : 2);
      vent('frente', 9.8, 11.47, y0, y1, 0.08, grandeDer[i]);
      caja(10.98, 11.02, y0 + 0.3, y1, 0.03, 0.09, 'metal', MAR);
    }
    if (i === 2) pano('frente', 7.36, 8.87, y1 - 0.6, y1 - 0.07, 0.035, 'liso', 0xdfe3e2);

    // right corner window
    vent('frente', 18.65, 19.42, y0, y1, 0.86, VC);
    vent('der', 0.86, 2.7, y0, y1, 19.42, VC, 2);
    // right side: concrete section and rear brick section
    vent('der', 4.1, 5.9, y0, y1, 19.36, i % 2 ? VC : VM, 2);
    vent('der', 6.5, 8.3, y0, y1, 19.36, i % 2 ? VM : VC, 2);
    vent('der', 9.5, 10.8, y0 + 0.4, y1, 19.42, V);

    // left side, rear part
    ventana('izq', 5.2, 6.4, y0 + 0.5, y1, 0.24, {vidrio: V, marco: MAR, saliente: 0.05, nx: 2});
    ventana('izq', 9.2, 10.4, y0 + 0.5, y1, 0.24, {vidrio: VM, marco: MAR, saliente: 0.05, nx: 2});
    // back
    const at = [[1.6, 3.4], [4.6, 5.6], [7.5, 9.3], [10.1, 11.9], [13.6, 14.6], [15.9, 17.7]];
    for (let k = 0; k < at.length; k++) {
      const ch = k === 1 || k === 4;
      ventana('fondo', at[k][0], at[k][1], ch ? s0 : y0, y1, 13.22,
        {vidrio: (i + k) % 2 ? VM : V, marco: MAR, saliente: 0.05, nx: 2});
    }
  }

  // ---------- facade signs ----------
  aviso('frente', 12.15, 14.8, 3.48, 3.78, -0.012, 'PARQUE PASADENA', {fondo: LAD, tinta: 0x4a3526});
  aviso('frente', 12.75, 13.95, 3.18, 3.38, -0.012, 'CRA. 51 Nº 106-95', {fondo: LAD, tinta: 0x4a3526});
  aviso('frente', 7.65, 8.8, 11.68, 12.4, 0.025, 'SE VENDE', {fondo: 0xe9e4c8, tinta: 0xb8402e});

  // ---------- ground floor, front ----------
  const G = 0.9;
  // wooden garage door
  pano('frente', 3.15, 6.7, 0, 2.38, G - 0.02, 'liso', MAD2);
  for (let k = 0; k < 15; k++) {
    const y = 0.08 + k * 0.152;
    caja(3.2, 6.65, y, y + 0.11, G - 0.07, G, 'liso', MAD);
  }
  const post = [3.15, 4.88, 6.62];
  for (let k = 0; k < 3; k++) caja(post[k], post[k] + 0.08, 0, 2.38, G - 0.1, G, 'liso', MAD);
  cuad([3.25, 1.6, G - 0.08], [3.4, 1.6, G - 0.08], [4.88, 0.15, G - 0.08], [4.73, 0.15, G - 0.08], 'liso', MAD);
  cuad([6.6, 1.6, G - 0.08], [6.45, 1.6, G - 0.08], [4.97, 0.15, G - 0.08], [5.12, 0.15, G - 0.08], 'liso', MAD);
  aviso('frente', 3.42, 3.84, 1.75, 2.2, G - 0.11, 'NO PARQUEAR', {fondo: 0xf0eeea, tinta: 0xb52a2a});
  aviso('frente', 4.7, 5.12, 1.75, 2.2, G - 0.11, 'GARAJE', {fondo: 0xf0eeea, tinta: 0xb52a2a});
  aviso('frente', 5.95, 6.37, 1.75, 2.2, G - 0.11, 'PELIGRO', {fondo: 0xf0eeea, tinta: 0xb52a2a});
  aviso('frente', 4.74, 5.08, 1.38, 1.7, G - 0.11, 'CCTV', {fondo: 0x2a2a20, tinta: 0xe3c52c});

  // small window and louvred window
  ventana('frente', 9.35, 9.88, 1.7, 2.28, G, {vidrio: VO, marco: MAR});
  ventana('frente', 10.4, 11.58, 1.05, 2.3, G, {vidrio: VM, marco: MAR, nx: 1, ny: 9});
  // entrance: grey side panel with intercom and metal door
  caja(11.68, 12.08, 0, B0, G - 0.06, G + 0.02, 'liso', 0xa9abad);
  caja(11.8, 11.93, 1.3, 1.6, G - 0.09, G - 0.05, 'metal', 0x33363a);
  caja(12.08, 13.65, 0, B0, G - 0.03, G + 0.02, 'metal', 0x777a7a);
  caja(12.13, 12.95, 0.04, 2.36, G - 0.07, G, 'metal', 0x96999a);
  caja(13.0, 13.6, 0.04, 2.36, G - 0.07, G, 'metal', 0x8b8e8f);
  caja(12.86, 12.9, 0.8, 1.5, G - 0.12, G - 0.06, 'metal', 0xd0d2d2);
  aviso('frente', 12.22, 12.8, 1.6, 1.85, G - 0.08, 'PARQUE PASADENA', {fondo: 0x96999a, tinta: 0x4b4d4e});
  // barred window on the right
  ventana('frente', 15.7, 17.2, 0.6, 2.25, G, {vidrio: VC, marco: MAR, nx: 8, ny: 3});

  // ---------- ground floor, sides and back ----------
  ventana('der', 3.4, 4.8, 0.6, 2.25, 18.55, {vidrio: V, marco: MAR, nx: 6, ny: 3});
  pano('der', 8.6, 11.8, 0, 2.35, 18.57, 'liso', MAD2);
  for (let k = 0; k < 12; k++) {
    const y = 0.08 + k * 0.188;
    caja(18.54, 18.62, y, y + 0.13, 8.65, 11.75, 'liso', MAD);
  }
  ventana('fondo', 3, 5, 1, 2.2, 13.1, {vidrio: V, marco: MAR, nx: 3});
  ventana('fondo', 13, 15, 1, 2.2, 13.1, {vidrio: V, marco: MAR, nx: 3});
  caja(8.8, 9.8, 0, 2.15, 13.05, 13.15, 'metal', 0x777a7a);

  // ---------- downpipes, spouts and lamps ----------
  caja(19.4, 19.48, B1, YB, 3.2, 3.3, 'metal', TUBO);
  caja(19.4, 19.48, B1, YB, 8.75, 8.85, 'metal', TUBO);
  caja(18.0, 18.07, 13.55, 13.62, -0.4, 0.02, 'metal', 0x6b4a3a);
  caja(0.5, 0.57, 13.55, 13.62, -0.3, 0.02, 'metal', 0x6b4a3a);
  caja(2.3, 2.5, 3.05, 3.17, -0.12, 0.02, 'metal', MAR);
  caja(16.3, 16.5, 3.05, 3.17, -0.12, 0.02, 'metal', MAR);
  caja(18.3, 18.42, 2.7, 2.85, -0.1, 0.1, 'metal', MAR);

  // ---------- roof, parapets and dark coping ----------
  techo(0.4, 18.45, 0.25, 13.05, 14.01, 'concreto', 0x8c8b86);
  techo(18.45, 19.2, 1.05, 13.05, 14.01, 'concreto', 0x8c8b86);
  const muros = [
    [0.25, 18.58, 0.06, 0.24],
    [18.4, 18.58, 0.24, 0.9],
    [18.4, 19.38, 0.9, 1.08],
    [19.2, 19.38, 1.08, 13.2],
    [0.25, 19.2, 13.02, 13.2],
    [0.25, 0.43, 0.24, 13.02]
  ];
  for (let k = 0; k < muros.length; k++) {
    const m = muros[k];
    caja(m[0], m[1], 13.95, YT, m[2], m[3], 'concreto', CON);
    caja(m[0] - 0.03, m[1] + 0.04, YT, YT + 0.06, m[2] - 0.04, m[3] + 0.03, 'metal', OSC);
  }
  // low hoods visible above the right edge
  caja(18.3, 19.15, 14.0, 14.85, 2.6, 3.7, 'ladrillo', LAD2);
  caja(18.22, 19.22, 14.85, 14.93, 2.5, 3.8, 'concreto', 0x77736c);
  caja(18.3, 19.15, 14.0, 14.85, 7.8, 8.9, 'ladrillo', LAD2);
  caja(18.22, 19.22, 14.85, 14.93, 7.7, 9.0, 'concreto', 0x77736c);
  // stair head, set back out of street view
  caja(8.0, 11.2, 14.0, 15.3, 7.6, 11.0, 'concreto', CON);
  caja(7.9, 11.3, 15.3, 15.4, 7.5, 11.1, 'concreto', 0x85847f);
  pano('frente', 8.4, 9.2, 14.02, 15.2, 7.58, 'metal', 0x6c6f70);
  // skylight
  caja(4.4, 6.2, 14.0, 14.3, 5.6, 7.4, 'concreto', CON);
  techo(4.5, 6.1, 5.7, 7.3, 14.32, 'vidrio', VM);
}
