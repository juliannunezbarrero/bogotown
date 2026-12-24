export const medidas = { ancho: 14.1, fondo: 7.8, alto: 17.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 14.1, X0 = 0.04, X1 = 14.06, ZB = 7.7;
  const GRIS = 0x9b9da1, GRISC = 0xb4b6b8, AMAR = 0xb98d3a, AMARD = 0xd0a850;
  const PIZ = 0x62636b, OSC = 0x26272b, NEGRO = 0x17181a, TAN = 0xa58c6c, VID = 0x47525a;
  const H1 = 2.9, H2 = 5.7, HF = 2.9, HR = 14.4, HP = 14.7;
  const XB = 10.0; // louvres end, window bay starts

  // ---------- Massing ----------
  caja(X0, X1, 0, H1, 1.8, ZB, 'concreto', 0x4b4c50);
  caja(X0, X1, H1, HR, 0, ZB, 'concreto', GRIS);
  // ground floor: side walls and columns of the recessed front
  caja(X0, 0.3, 0, H1, 0, 1.8, 'concreto', AMAR);
  caja(13.76, X1, 0, H1, 0, 0.35, 'concreto', GRIS);
  caja(4.7, 5.0, 0, H1, 0.3, 0.6, 'concreto', 0x6a6b6e);
  caja(9.6, 9.9, 0, H1, 0.3, 0.6, 'concreto', 0x6a6b6e);

  // parapets and roof
  techo(X0, X1, 0, ZB, HR + 0.02, 'concreto', 0x7c7b78);
  caja(X0, X1, HR, HP, 0, 0.18, 'concreto', GRIS);
  caja(X0, X1, HR, HP, ZB - 0.18, ZB, 'concreto', GRIS);
  caja(X0, 0.22, HR, HP, 0.18, ZB - 0.18, 'concreto', AMAR);
  caja(13.88, X1, HR, HP, 0.18, ZB - 0.18, 'concreto', GRIS);

  // rooftop volumes, flush with the right side
  caja(11.2, X1, HR, 16.5, 1.2, ZB, 'concreto', GRIS);
  pano('frente', 11.2, X1, HP, 16.5, 1.18, 'concreto', TAN);
  pano('izq', 1.2, ZB, HR, 16.5, 11.18, 'concreto', TAN);
  techo(11.2, X1, 1.2, ZB, 16.52, 'concreto', 0x85847f);
  caja(11.2, X1, 16.5, 17.35, 5.2, ZB, 'concreto', GRIS);
  techo(11.2, X1, 5.2, ZB, 17.37, 'concreto', 0x85847f);
  // open concrete frame beside the rooftop volume
  caja(9.9, 10.1, HR, 16.1, 1.3, 1.5, 'concreto', GRIS);
  caja(9.9, 10.1, HR, 16.1, 3.3, 3.5, 'concreto', GRIS);
  caja(9.9, 11.2, 15.9, 16.1, 1.3, 3.5, 'concreto', GRIS);
  ventana('izq', 1.7, 3.1, HR + 0.1, 15.8, 11.17, {vidrio: OSC, marco: OSC});

  // ---------- Left party wall: ochre with slate patch ----------
  pano('izq', 0, 1.9, 0, HP, 0.02, 'concreto', AMAR);
  pano('izq', 1.9, ZB, 11.1, HP, 0.02, 'concreto', AMAR);
  pano('izq', 1.9, ZB, 0, 11.1, 0.02, 'concreto', PIZ);
  for (let i = 0; i < 8; i++) {
    const z = 0.2 + i * 1.03;
    caja(0.1, 0.14, HP, HP + 0.5, z, z + 0.04, 'metal', 0xa0a0a0);
  }
  caja(0.11, 0.13, HP + 0.44, HP + 0.46, 0.2, 7.45, 'metal', 0x808080);

  // ---------- Right party wall: grey, ochre inverted L, dark base ----------
  pano('der', 0, 2.1, H2, HP, 14.08, 'concreto', AMARD);
  pano('der', 2.1, ZB, 12.6, HP, 14.08, 'concreto', AMARD);
  pano('der', 2.1, ZB, H2, 12.6, 14.08, 'concreto', 0x929296);
  pano('der', 1.8, ZB, 0, H1, 14.08, 'concreto', 0x3c3e49);
  pano('der', 0.5, ZB, H1, H2, 14.08, 'concreto', 0x3c3e49);

  // ---------- Ground floor behind the iron fence ----------
  pano('frente', 0.3, X1, 0, H1, 1.78, 'concreto', 0x3b3b3e);
  ventana('frente', 0.8, 4.4, 0.5, 2.5, 1.77, {vidrio: 0x2c3338, marco: NEGRO, nx: 3});
  caja(5.6, 7.0, 0, 2.4, 1.7, 1.8, 'metal', 0x2a2b2e);
  ventana('frente', 7.4, 9.4, 0.5, 2.5, 1.77, {vidrio: 0x2c3338, marco: NEGRO, nx: 2});
  ventana('frente', 10.2, 13.5, 0.5, 2.5, 1.77, {vidrio: 0x2c3338, marco: NEGRO, nx: 3});
  baranda('frente', 0.3, 13.76, 0, 0.12, {alto: 2.75, color: NEGRO, cada: 0.15});
  caja(0.3, 13.76, 0.12, 0.18, 0.09, 0.15, 'metal', NEGRO);
  caja(0.3, 13.76, 1.4, 1.46, 0.09, 0.15, 'metal', NEGRO);
  caja(0.3, 13.76, 2.7, H1, 0.07, 0.17, 'metal', NEGRO);
  for (let i = 0; i < 5; i++) {
    const x = 0.3 + i * 3.34;
    caja(x, x + 0.08, 0, H1, 0.08, 0.16, 'metal', NEGRO);
  }

  // ---------- First upper floor: light band and window strip ----------
  caja(X0, X1, H1, 3.95, -0.08, 0, 'liso', GRISC);
  caja(X0, X1, 3.95, 4.03, -0.12, 0, 'liso', 0xc3c4c5);
  // anti-climb zigzag at the foot of the band
  for (let i = 0; i < 28; i++) {
    const x = 0.1 + i * 0.495, m = x + 0.247;
    cuad([x, 2.95, -0.09], [x + 0.025, 2.95, -0.09], [m + 0.025, 3.3, -0.12], [m, 3.3, -0.12], 'metal', NEGRO);
    cuad([m, 3.3, -0.12], [m + 0.025, 3.3, -0.12], [x + 0.495, 2.95, -0.09], [x + 0.47, 2.95, -0.09], 'metal', NEGRO);
  }
  const tiras = [[0.3, 2.95, 2], [3.05, 5.35, 2], [5.45, 7.65, 2], [7.75, 9.9, 2], [10.15, 13.75, 3]];
  for (const [a, b, n] of tiras) {
    ventana('frente', a, b, 4.05, 5.5, 0, {vidrio: VID, marco: 0x2b2c2f, nx: n, ny: 2});
  }
  // white blinds in the first window
  for (let k = 0; k < 6; k++) {
    caja(0.4, 2.85, 4.82 + k * 0.1, 4.89 + k * 0.1, -0.05, 0, 'liso', 0xc9ccce);
  }
  caja(X0, X1, 5.52, H2, -0.08, 0, 'liso', GRIS);

  // ---------- Upper three floors ----------
  pano('frente', 0.15, XB, H2, HR, -0.01, 'liso', 0x3a3b3f);
  for (let f = 0; f < 3; f++) {
    const y = H2 + f * HF;
    // glazing behind the louvres
    rejilla(0.2, XB - 0.1, y + 0.55, y + 2.65, 4, 1, (a0, a1, y0, y1) => {
      ventana('frente', a0, a1, y0, y1, -0.02, {vidrio: 0x343d44, marco: OSC, nx: 2});
    }, {margenX: 0.06, margenY: 0});
    // right-hand window bay
    caja(XB, X1, y, y + 0.92, -0.1, 0, 'liso', GRISC);
    ventana('frente', XB + 0.12, 13.75, y + 0.95, y + 2.72, 0, {vidrio: VID, marco: 0x232427, nx: 3, ny: 2});
    caja(13.8, X1, y + 0.92, y + HF, -0.1, 0, 'liso', GRISC);
    caja(XB, 13.8, y + 2.75, y + HF, -0.1, 0, 'liso', GRISC);
  }
  caja(XB, X1, HR, HP, -0.1, 0, 'liso', GRISC);

  // louvre screen: rails tied to the wall
  for (let f = 0; f <= 3; f++) {
    const y = f === 3 ? HR + 0.05 : H2 + 0.1 + f * HF;
    caja(0.06, XB, y, y + 0.1, -0.34, 0, 'metal', OSC);
    if (f < 3) caja(0.06, XB, y + 1.45, y + 1.51, -0.3, -0.2, 'metal', OSC);
  }
  // main dark uprights
  for (let i = 0; i < 5; i++) {
    const x = 0.06 + i * 2.455;
    caja(x, x + 0.12, H2, 14.8, -0.42, -0.02, 'metal', NEGRO);
  }
  // vertical fins, broken and staggered in three tiers
  const tonos = [0x8d9094, 0x34363a, 0xa3a6a9, 0x74777b, 0x2a2b2e];
  for (let i = 0; i < 44; i++) {
    const x = 0.22 + i * 0.221;
    if (i % 11 === 10) continue;
    const s1 = ((i * 7) % 5) * 0.16, s2 = ((i * 3) % 5) * 0.16;
    const c1 = H2 + 2.65 + s1, c2 = H2 + 5.55 + s2;
    const tramos = [[H2 + 0.02, c1], [c1 + 0.1, c2], [c2 + 0.1, HP + 0.03]];
    for (let t = 0; t < 3; t++) {
      const ancho = (i + t) % 3 === 0 ? 0.13 : 0.075;
      caja(x, x + ancho, tramos[t][0], tramos[t][1], -0.36, -0.22, 'metal', tonos[(i * 2 + t * 3) % 5]);
    }
  }

  // ---------- Back ----------
  for (let f = 0; f < 4; f++) {
    const y = H1 + f * 2.88;
    rejilla(0.8, 13.3, y + 1.0, y + 2.4, 4, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: VID, marco: 0x2b2c2f, nx: 2});
    }, {margenX: 0.55, margenY: 0});
  }
  pano('fondo', 6.4, 7.4, 0, 2.2, ZB + 0.02, 'metal', 0x4a4c50);
}
