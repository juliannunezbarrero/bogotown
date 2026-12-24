export const medidas = { ancho: 13.7, fondo: 36.2, alto: 23.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x9da5a9, GRIS2 = 0x929a9e, JUNTA = 0x7f878b, OSC = 0x2b2e31, MARCO = 0x25282b;
  const MAD = 0x8c4c2e, MADO = 0x4f2817, LAD = 0x8a4a38, TECHO = 0x74777a;
  const CLARO = 0xb4bcc0, MEDIO = 0x77838b, NEGRO = 0x3a444c;
  const XL = 0.08, XR = 13.62, S = 3.2, H = 2.9, N = 5, R = 19.1, T = 19.8, D = 0.45;
  const y0 = j => 4.15 + H * j;
  const y1 = j => 6.25 + H * j;

  // ---------- main volumes ----------
  const XS = 12.9; // back of the dark vertical slot on the right side
  caja(XL, XS, S, R, D, 16.1, 'concreto', GRIS);
  caja(XS, XR, S, R, D, 9.5, 'concreto', GRIS);
  caja(XS, XR, S, R, 12, 16.1, 'concreto', GRIS);
  caja(XS, XR, 18.5, R, 9.5, 12, 'concreto', GRIS);
  caja(3.78, XR, 0, R, 16.1, 20.35, 'concreto', GRIS);
  caja(0.18, XR, 0, R, 20.35, 30.25, 'concreto', GRIS);
  caja(1.08, XR, 0, R, 30.25, 34.85, 'concreto', GRIS);
  caja(4.7, XR, 0, R, 34.85, 35.5, 'concreto', GRIS);

  // ---------- recessed ground floor ----------
  const G = 1.2, GL = 1.7;
  caja(GL, XR, 0, S, G, 16.1, 'liso', MAD);
  cuad([XL, S - 0.01, 0], [XR, S - 0.01, 0], [XR, S - 0.01, G], [XL, S - 0.01, G], 'liso', 0x70777a);
  cuad([XL, S - 0.01, G], [GL, S - 0.01, G], [GL, S - 0.01, 16.1], [XL, S - 0.01, 16.1], 'liso', 0x70777a);
  for (let k = 1; k < 18; k++) {
    const y = k * 0.18;
    pano('frente', GL, 9.35, y, y + 0.03, G - 0.01, 'liso', MADO);
    pano('frente', 13.35, XR, y, y + 0.03, G - 0.01, 'liso', MADO);
    pano('der', G, 16.1, y, y + 0.03, XR + 0.01, 'liso', MADO);
    pano('izq', G, 16.1, y, y + 0.03, GL - 0.01, 'liso', MADO);
  }
  // columns supporting the left overhang (octagonal)
  for (const cz of [1.7, 6.3, 10.9, 15.3]) {
    const cx = 0.95, r = 0.3;
    for (let i = 0; i < 8; i++) {
      const a = i * Math.PI / 4, b = (i + 1) * Math.PI / 4;
      const ax = cx + r * Math.cos(a), az = cz + r * Math.sin(a);
      const bx = cx + r * Math.cos(b), bz = cz + r * Math.sin(b);
      cuad([ax, 0, az], [bx, 0, bz], [bx, S, bz], [ax, S, az], 'concreto', 0x8b8d8a);
    }
  }
  // three dark ground-floor windows
  for (const [a, b] of [[2.1, 3.05], [3.35, 4.3], [4.6, 5.55]]) {
    pano('frente', a - 0.05, b + 0.05, 0.85, 2.6, G - 0.015, 'liso', OSC);
    ventana('frente', a, b, 0.9, 2.55, G - 0.02, { vidrio: 0x20272c, marco: 0x17191b, grosor: 0.12 });
  }
  pano('frente', 3.6, 4.05, 1.75, 2.05, G - 0.09, 'liso', 0xc9cccb);
  // small metal lettering
  for (let i = 0; i < 9; i++) {
    if (i === 5) continue;
    pano('frente', 5.75 + i * 0.16, 5.86 + i * 0.16, 2.42, 2.57, G - 0.025, 'metal', 0x2a2422);
  }
  // black slatted garage door
  pano('frente', 9.35, 13.35, 0, 3.1, G - 0.02, 'metal', 0x17191b);
  for (let k = 0; k < 13; k++) {
    caja(9.4, 13.3, 0.06 + k * 0.235, 0.24 + k * 0.235, G - 0.06, G - 0.01, 'metal', 0x222528);
  }
  caja(9.27, 9.37, 0, 3.15, G - 0.09, G, 'metal', 0x141618);
  caja(13.33, 13.43, 0, 3.15, G - 0.09, G, 'metal', 0x141618);
  aviso('frente', 10.4, 12.5, 2.5, 2.9, G - 0.08, 'PRECAUCIÓN', { fondo: 0xe39a22, tinta: 0x1c1a16 });
  aviso('frente', 11.2, 11.75, 2.08, 2.34, G - 0.08, 'PUERTA AUTOMÁTICA', { fondo: 0xe39a22, tinta: 0x1c1a16 });
  for (let k = 0; k < 3; k++) {
    pano('frente', 10.75, 11.15, 1.98 + k * 0.14, 2.04 + k * 0.14, G - 0.08, 'liso', 0xd8dada);
  }

  // ---------- front skin with real openings ----------
  caja(XL, XR, S, y0(0), 0, D, 'concreto', GRIS);
  for (let j = 0; j < N - 1; j++) caja(XL, XR, y1(j), y0(j + 1), 0, D, 'concreto', GRIS);
  caja(XL, XR, y1(N - 1), T, 0, D, 'concreto', GRIS);

  const forro = (a, b, c, d, z) => {
    cuad([a, d - 0.005, 0], [b, d - 0.005, 0], [b, d - 0.005, z], [a, d - 0.005, z], 'liso', OSC);
    cuad([a, c + 0.005, 0], [b, c + 0.005, 0], [b, c + 0.005, z], [a, c + 0.005, z], 'liso', OSC);
    cuad([a + 0.005, c, 0], [a + 0.005, d, 0], [a + 0.005, d, z], [a + 0.005, c, z], 'liso', OSC);
    cuad([b - 0.005, c, 0], [b - 0.005, d, 0], [b - 0.005, d, z], [b - 0.005, c, z], 'liso', OSC);
  };
  const grande = (cara, a, b, c, d, p, v, vb) => {
    ventana(cara, a, b, c + 0.68, d, p, { vidrio: v, marco: MARCO, nx: 2, ny: 1, grosor: 0.06, saliente: 0.05 });
    ventana(cara, a, b, c, c + 0.7, p, { vidrio: vb, marco: MARCO, nx: 2, ny: 2, grosor: 0.06, saliente: 0.05 });
  };
  const izqV = [0x72525a, CLARO, CLARO, CLARO, NEGRO];
  const derV = [CLARO, 0xa3abad, CLARO, 0xc3c9cb, 0x8f9ba2];
  const derB = [0xa5adb0, NEGRO, 0x929da1, 0xa9b1b4, MEDIO];

  for (let j = 0; j < N; j++) {
    const c = y0(j), d = y1(j), prof = j >= 3;
    const piers = [[XL, 0.7], [3.1, 3.95], [5.1, 6.65], [7.8, prof ? 8.65 : 9.5], [12, XR]];
    for (const [a, b] of piers) caja(a, b, c, d, 0, D, 'concreto', GRIS);

    // left wide window, almost flush
    caja(0.7, 3.1, c, d, 0.12, D, 'liso', OSC);
    forro(0.7, 3.1, c, d, 0.12);
    grande('frente', 0.72, 3.08, c + 0.02, d - 0.02, 0.11, izqV[j], j === 0 ? 0x80656a : j === 4 ? NEGRO : 0xa2abaf);

    // two narrow, deeply recessed windows
    for (const [a, b, m] of [[3.95, 5.1, 0], [6.65, 7.8, 1]]) {
      forro(a, b, c, d, D);
      pano('frente', a, b, c, d, D - 0.01, 'liso', OSC);
      ventana('frente', a + 0.04, b - 0.04, c + 1.12, d - 0.04, D - 0.03,
        { vidrio: (j + m) % 2 ? MEDIO : 0x5b666d, marco: MARCO, nx: 2, ny: 1, grosor: 0.05 });
      ventana('frente', a + 0.04, b - 0.04, c + 0.04, c + 0.8, D - 0.03,
        { vidrio: (j + m) % 3 ? 0x98a3a8 : MEDIO, marco: MARCO, grosor: 0.05 });
      caja(a, b, c + 0.8, c + 1.12, 0.17, D, 'liso', 0x43484b);
    }

    // right wide window: splayed deep reveal on the two upper floors
    if (prof) {
      const q = c + 0.005, t = d - 0.005;
      cuad([8.65, c, 0], [9.5, c, D], [9.5, d, D], [8.65, d, 0], 'liso', 0x3c4144);
      cuad([8.65, t, 0], [12, t, 0], [12, t, D], [9.5, t, D], 'liso', OSC);
      cuad([8.65, q, 0], [12, q, 0], [12, q, D], [9.5, q, D], 'liso', 0x4a4f52);
      cuad([11.995, c, 0], [11.995, d, 0], [11.995, d, D], [11.995, c, D], 'liso', OSC);
      pano('frente', 9.5, 12, c, d, D - 0.01, 'liso', OSC);
      grande('frente', 9.52, 11.98, c + 0.02, d - 0.02, D - 0.03, derV[j], derB[j]);
    } else {
      caja(9.5, 12, c, d, 0.12, D, 'liso', OSC);
      forro(9.5, 12, c, d, 0.12);
      grande('frente', 9.52, 11.98, c + 0.02, d - 0.02, 0.11, derV[j], derB[j]);
    }
    // storey joints
    const yj = d + 0.27;
    pano('frente', XL, XR, yj, yj + 0.025, -0.008, 'liso', JUNTA);
    pano('izq', 0, 16.1, yj, yj + 0.025, XL - 0.008, 'liso', JUNTA);
    pano('der', 0, 9.5, yj, yj + 0.025, XR + 0.008, 'liso', JUNTA);
    pano('der', 12, 35.5, yj, yj + 0.025, XR + 0.008, 'liso', JUNTA);
  }

  // ---------- left side ----------
  const lat = { marco: MARCO, nx: 2, ny: 1, grosor: 0.06, saliente: 0.05 };
  for (let j = 0; j < N; j++) {
    const c = y0(j), d = y1(j);
    [[1.3, 3.2], [4.7, 6.5], [8.3, 10.1], [12, 13.8]].forEach(([a, b], i) => {
      const v = (i + j) % 3 === 0 ? MEDIO : (i + j) % 3 === 1 ? 0xa4adb1 : 0x5d6970;
      ventana('izq', a, b, c + 0.66, d, XL, { ...lat, vidrio: v });
      ventana('izq', a, b, c, c + 0.68, XL, { ...lat, vidrio: 0x87939a });
    });
    for (const [a, b] of [[24.8, 26.4], [27.6, 29.2]]) {
      ventana('izq', a, b, c, d, 0.18, { ...lat, ny: 2, vidrio: (j % 2) ? MEDIO : 0x9aa4a9 });
    }
    ventana('izq', 31.6, 33.2, c, d, 1.08, { ...lat, ny: 2, vidrio: MEDIO });
    // brick patio openings
    ventana('izq', 17.1, 19.4, c, d, 3.7, { ...lat, vidrio: NEGRO });
  }
  // brick-clad patio and the brick bay behind it
  caja(3.72, 3.8, 0, T + 0.3, 16.1, 20.35, 'ladrillo', LAD);
  pano('fondo', XL, 3.72, S, T, 16.11, 'ladrillo', LAD);
  caja(0.11, 0.3, 0, T + 0.3, 20.33, 23.8, 'ladrillo', LAD);
  caja(0.11, 3.8, 0, T + 0.3, 20.32, 20.5, 'ladrillo', LAD);
  for (let j = 0; j < N; j++) {
    pano('izq', 21.1, 23, y0(j) - 0.1, y1(j) + 0.1, 0.1, 'liso', OSC);
    ventana('izq', 21.2, 22.9, y0(j), y1(j), 0.095, { ...lat, saliente: 0.03, vidrio: NEGRO });
  }

  // ---------- right side ----------
  pano('der', 9.5, 12, S, 18.5, XS + 0.01, 'liso', 0x25282a);
  pano('fondo', XS, XR, S, 18.5, 9.51, 'liso', 0x33373a);
  pano('frente', XS, XR, S, 18.5, 11.99, 'liso', 0x33373a);
  for (let j = 0; j < N; j++) {
    const c = y0(j), d = y1(j);
    ventana('der', 9.8, 11.7, c, d, XS + 0.02, { ...lat, vidrio: NEGRO });
    caja(XS, XR - 0.15, c - 0.5, c - 0.25, 9.5, 12, 'liso', 0x34383b);
    [[6.6, 8], [15.4, 16.8], [18.5, 19.9], [22.4, 23.6], [26.6, 27.8], [31, 32.4]].forEach(([a, b], i) => {
      const alto = i === 3 || i === 4;
      ventana('der', a, b, alto ? c + 0.7 : c, d, XR,
        { ...lat, ny: alto ? 1 : 2, vidrio: (i + 2 * j) % 3 ? 0x626e75 : 0x9aa4a9 });
    });
  }

  // ---------- back ----------
  for (let j = 0; j < N; j++) {
    for (const [a, b] of [[5.4, 7.6], [8.4, 9.6], [10.6, 12.8]]) {
      ventana('fondo', a, b, y0(j), y1(j), 35.5, { ...lat, ny: 2, vidrio: (j % 2) ? MEDIO : 0x9aa4a9 });
    }
    ventana('fondo', 2, 3.6, y0(j), y1(j), 34.85, { ...lat, ny: 2, vidrio: MEDIO });
  }
  pano('fondo', 8.4, 9.5, 0, 2.3, 35.52, 'metal', 0x3a3e41);

  // ---------- roof ----------
  const e = 0.2;
  techo(XL + e, XR - e, D, 16.1, R + 0.02, 'concreto', TECHO);
  techo(3.8, XR - e, 16.1, 20.35, R + 0.02, 'concreto', TECHO);
  techo(0.3, XR - e, 20.35, 30.25, R + 0.02, 'concreto', TECHO);
  techo(1.2, XR - e, 30.25, 34.85, R + 0.02, 'concreto', TECHO);
  // parapets following the lot outline
  caja(XL, XL + e, R, T, D, 16.1, 'concreto', GRIS);
  caja(XR - e, XR, R, T, D, 35.5, 'concreto', GRIS);
  caja(XL, 3.8, R, T, 15.9, 16.1, 'concreto', GRIS2);
  caja(0.18, 0.18 + e, R, T, 23.8, 30.25, 'concreto', GRIS);
  caja(0.18, 1.28, R, T, 30.05, 30.25, 'concreto', GRIS);
  caja(1.08, 1.28, R, T, 30.25, 34.85, 'concreto', GRIS);
  caja(1.08, 4.9, R, T, 34.65, 34.85, 'concreto', GRIS);
  caja(4.7, 4.9, R, T, 34.85, 35.5, 'concreto', GRIS);
  caja(4.7, XR, R, T, 35.3, 35.5, 'concreto', GRIS);
  // dark metal coping
  caja(XL, XR, T, T + 0.04, 0, 0.25, 'metal', 0x555b5f);
  caja(XL, XL + e, T, T + 0.04, 0.25, 16.1, 'metal', 0x555b5f);
  caja(XR - e, XR, T, T + 0.04, 0.25, 35.5, 'metal', 0x555b5f);
  // stair / lift housing and equipment
  caja(5.2, 9.2, R, 21.5, 17, 22, 'concreto', GRIS2);
  techo(5.1, 9.3, 16.9, 22.1, 21.52, 'concreto', TECHO);
  pano('frente', 6, 6.95, R, 21.1, 16.98, 'metal', 0x4a4f53);
  caja(10.2, 11.6, R, 20, 24, 25.6, 'metal', 0xa9adae);
  // telecom antennas
  for (const [x, z] of [[5.5, 17.4], [6.7, 21.4], [5.5, 20.5]]) {
    caja(x - 0.04, x + 0.04, 21.5, 23.4, z - 0.04, z + 0.04, 'metal', 0xb8bcbe);
    caja(x - 0.16, x + 0.16, 21.9, 23.2, z - 0.14, z - 0.03, 'liso', 0xe2e4e3);
  }
  // slender lightning rods
  for (const [x, z] of [[1.2, 1.4], [12.9, 3], [12.9, 13], [12.9, 27]]) {
    caja(x - 0.03, x + 0.03, R, 22.2, z - 0.03, z + 0.03, 'metal', 0x8d9294);
  }
}
