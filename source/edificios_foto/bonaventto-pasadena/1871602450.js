export const medidas = { ancho: 12.1, fondo: 22.5, alto: 15.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa9806a, BR2 = 0x8f6652, BR3 = 0x9c7560, OCRE = 0xb07a3e, CREMA = 0xd6d0c4;
  const MARCO = 0x2a2725, CLARO = 0xaeb9c0, MEDIO = 0x7f898f, OSC = 0x3b4248, MADERA = 0x8a6242;
  const W = 12.0, F = 0.4, R = 0.15, Y0 = 3.7, YT = 13.9;
  const sill = [4.75, 7.25, 9.75, 12.25], HV = 1.4;

  // ---------- volumes ----------
  caja(0, W, Y0, YT, F + R, 9.4, 'ladrillo', BR);
  caja(0, 8, 0, YT, 9.4, 13, 'ladrillo', BR3);
  caja(0, W, 0, YT, 13, 22.4, 'ladrillo', BR3);
  // recessed ground floor
  caja(5.2, W, 0, Y0, 1.2, 9.4, 'ladrillo', BR);
  caja(0, 5.2, 0, Y0, 5.5, 9.4, 'ladrillo', BR3);
  caja(0, 0.3, 0, Y0, F, 5.5, 'ladrillo', BR);
  caja(11.7, W, 0, Y0, F, 1.2, 'ladrillo', BR);
  caja(4.3, 5.2, 0, Y0, 0.5, 1.7, 'ladrillo', BR);
  // soffit of the overhang and its pale edge
  cuad([0, Y0 - 0.02, F], [W, Y0 - 0.02, F], [W, Y0 - 0.02, 1.2], [0, Y0 - 0.02, 1.2], 'liso', CREMA);
  cuad([0, Y0 - 0.02, 1.2], [5.2, Y0 - 0.02, 1.2], [5.2, Y0 - 0.02, 5.5], [0, Y0 - 0.02, 5.5], 'liso', CREMA);
  caja(0, W, Y0 - 0.04, Y0 + 0.06, F - 0.03, F + 0.1, 'liso', CREMA);

  // ---------- facade skin: piers and spandrels around recessed windows ----------
  const cols = [[0.55, 2.8], [3.4, 4.2], [4.75, 7.0], [7.3, 9.6], [9.95, 11.6]];
  const piers = [[0, 0.55], [2.8, 3.4], [4.2, 4.75], [7.0, 7.3], [9.6, 9.95], [11.6, W]];
  piers.forEach(([a, b]) => caja(a, b, Y0, YT, F, F + R, 'ladrillo', BR));

  const vid = [
    [CLARO, CLARO, 0x8c979d, CLARO],
    [OSC, MEDIO, OSC, OSC],
    [0x676d6f, OSC, MEDIO, 0x56616a],
    [0x494b4c, CLARO, CLARO, CLARO],
    [MEDIO, CLARO, CLARO, CLARO]
  ];
  cols.forEach(([a, b], c) => {
    for (let f = 0; f <= 4; f++) {
      const y0 = f === 0 ? Y0 : sill[f - 1] + HV;
      let y1 = f === 4 ? YT : sill[f];
      if (c === 3 && f < 4) {
        y1 -= 0.35;
        // lower secondary pane alternates from side to side
        const izq = f % 2 === 0;
        const s0 = izq ? a : b - 1.55, s1 = izq ? a + 1.55 : b;
        const r0 = izq ? s1 : a, r1 = izq ? b : s0;
        caja(r0, r1, y1, sill[f], F, F + R, 'ladrillo', BR);
        ventana('frente', s0, s1, y1, sill[f], F + R, { vidrio: f === 1 ? OSC : 0x8fa3ae, marco: MARCO, grosor: 0.05, nx: 1, ny: 1 });
      }
      const ocre = c === 4 && f > 0 && f < 4;
      caja(a, b, y0, y1, ocre ? F + 0.07 : F, F + R, ocre ? 'liso' : 'ladrillo', ocre ? OCRE : BR);
      if (f > 0) {
        const zf = ocre ? F + 0.07 : F;
        cuad([a, y0, zf], [b, y0, zf], [b, y0, F + R], [a, y0, F + R], 'ladrillo', BR2);
        if (!ocre) pano('frente', a, b, y0, y0 + 0.24, F - 0.012, 'ladrillo', BR2);
      }
      if (f < 4) {
        if (!ocre && !(c === 4)) pano('frente', a, b, y1 - 0.12, y1, F - 0.012, 'ladrillo', BR2);
        ventana('frente', a, b, sill[f], sill[f] + HV, F + R, {
          vidrio: vid[c][f], marco: MARCO, grosor: 0.06, saliente: 0.05, nx: c === 1 ? 2 : 3, ny: 1
        });
      }
    }
  });
  // brick ledge under the ochre bay
  caja(9.75, 11.8, 4.58, 4.75, F - 0.12, F + 0.02, 'ladrillo', BR2);
  caja(9.85, 11.7, 4.46, 4.58, F - 0.06, F + 0.02, 'ladrillo', BR2);
  // soldier courses at slab edge and top
  pano('frente', 0, W, Y0 + 0.06, Y0 + 0.3, F - 0.012, 'ladrillo', BR2);
  pano('frente', 0, W, YT + 0.2, YT + 0.42, F - 0.012, 'ladrillo', BR2);

  // ---------- parapets and roof ----------
  techo(0.2, W - 0.2, F + 0.2, 9.2, YT + 0.02, 'concreto', 0x85817a);
  techo(0.2, 7.8, 9.2, 13.2, YT + 0.02, 'concreto', 0x85817a);
  techo(0.2, W - 0.2, 13.2, 22.2, YT + 0.02, 'concreto', 0x85817a);
  const pret = (x0, x1, z0, z1) => {
    caja(x0, x1, YT, 14.42, z0, z1, 'ladrillo', BR);
    caja(x0, x1, 14.42, 14.5, z0, z1, 'concreto', 0x5f5048);
  };
  caja(0, W, YT, 14.42, F, F + 0.25, 'ladrillo', BR);
  caja(0, W, 14.42, 14.52, F - 0.08, F + 0.3, 'concreto', 0x5a4a43);
  pret(0, 0.2, F + 0.25, 22.4);
  pret(W - 0.2, W, F + 0.25, 9.4);
  pret(W - 0.2, W, 13, 22.4);
  pret(0.2, W - 0.2, 22.2, 22.4);
  pret(8, W - 0.2, 9.2, 9.4);
  pret(7.8, 8, 9.2, 13.2);
  pret(8, W - 0.2, 13, 13.2);
  // stair head
  caja(3.2, 6.8, YT, 15.15, 9.6, 12.8, 'ladrillo', BR3);
  techo(3.2, 6.8, 9.6, 12.8, 15.17, 'concreto', 0x7c7872);
  pano('der', 10.4, 11.3, YT + 0.05, 15.05, 6.82, 'metal', 0x55504b);

  // ---------- twin pilasters rising into chimneys ----------
  [[2.93, 3.3], [4.3, 4.67]].forEach(([a, b]) => {
    const z = F - 0.25;
    caja(a, b, 4.6, 15.08, z, F + 0.02, 'ladrillo', BR);
    caja(a, b, YT, 15.08, F, F + 0.6, 'ladrillo', BR);
    cuad([a, 4.6, z], [b, 4.6, z], [b, 4.6, F], [a, 4.6, F], 'ladrillo', BR2);
    caja(a + 0.04, b - 0.04, 4.45, 4.6, F - 0.16, F + 0.02, 'ladrillo', BR2);
    caja(a + 0.08, b - 0.08, 4.3, 4.45, F - 0.08, F + 0.02, 'ladrillo', BR2);
    caja(a - 0.06, b + 0.06, 15.0, 15.1, z - 0.06, F + 0.66, 'ladrillo', BR2);
    caja(a - 0.12, b + 0.12, 15.1, 15.3, z - 0.12, F + 0.72, 'concreto', 0x6d5a50);
  });
  caja(3.3, 4.3, 14.5, 14.8, F, F + 0.5, 'ladrillo', BR);
  caja(3.3, 4.3, 14.8, 14.88, F - 0.05, F + 0.55, 'concreto', 0x5a4a43);

  // ---------- left bay: ramp and covered entrance ----------
  inclinado(0.25, 4.6, 0.03, -1.4, 1.0, 5.5, 'concreto', 0x9a978f);
  for (let i = 0; i < 9; i++) {
    const z = -1.1 + i * 0.7, y = 0.045 + (z + 1.4) * 0.97 / 6.9;
    inclinado(0.3, 4.3, y, z, y + 0.008, z + 0.06, 'concreto', 0x6f6d68);
  }
  caja(0, 0.25, 0, 0.75, -1.4, F, 'ladrillo', BR);
  caja(0, 0.28, 0.75, 0.82, -1.42, F, 'ladrillo', BR2);
  // slatted dark door
  pano('frente', 0.4, 2.3, 0.95, 3.3, 5.47, 'liso', 0x1f1917);
  for (let i = 0; i < 9; i++) caja(0.4, 2.3, 1.05 + i * 0.25, 1.17 + i * 0.25, 5.42, 5.5, 'liso', 0x4a3226);
  ventana('frente', 2.75, 3.6, 1.9, 3.2, 5.5, { vidrio: OSC, marco: MARCO, nx: 2, ny: 1 });
  pano('frente', 4.0, 5.0, 1.0, 3.2, 5.47, 'liso', 0x3a281f);
  ventana('izq', 2.3, 3.4, 1.9, 3.2, 5.2, { vidrio: OSC, marco: MARCO, nx: 2, ny: 1 });
  // stepped planter wall beside the ramp
  [[0.3, 0.5, 1.75], [-0.6, 0.3, 1.25], [-1.45, -0.6, 0.75]].forEach(([z0, z1, h]) => {
    caja(4.55, 5.2, 0, h, z0, z1, 'ladrillo', BR);
    caja(4.53, 5.22, h, h + 0.07, z0, z1, 'ladrillo', BR2);
    techo(4.67, 5.08, z0 + 0.1, z1, h + 0.08, 'liso', 0x55652f);
  });

  // ---------- right bay ----------
  // low garage opening
  pano('frente', 5.45, 7.4, 0.02, 1.15, 1.18, 'liso', 0x1c1816);
  for (let i = 0; i < 5; i++) caja(5.45, 7.4, 0.1 + i * 0.21, 0.19 + i * 0.21, 1.13, 1.2, 'liso', 0x8a6b4d);
  pano('frente', 5.35, 7.5, 1.15, 1.4, 1.18, 'ladrillo', BR2);
  // windows
  ventana('frente', 5.8, 8.75, 2.15, 3.35, 1.2, { vidrio: OSC, marco: MARCO, nx: 4, ny: 1 });
  ventana('frente', 9.15, 9.9, 2.05, 3.4, 1.2, { vidrio: 0x7b858b, marco: MARCO, nx: 1, ny: 2 });
  pano('frente', 5.7, 8.85, 3.35, 3.58, 1.185, 'ladrillo', BR2);
  aviso('frente', 7.9, 9.85, 1.3, 1.9, 1.17, 'de Chicamocha', { fondo: BR, tinta: 0x2c211c });
  // garden planter
  caja(7.4, 10.0, 0, 0.5, -1.4, 1.2, 'ladrillo', BR);
  caja(7.38, 10.0, 0.5, 0.58, -1.43, -1.2, 'ladrillo', BR2);
  caja(7.38, 7.6, 0.5, 0.58, -1.2, 1.2, 'ladrillo', BR2);
  techo(7.6, 10.0, -1.2, 1.2, 0.54, 'liso', 0x7f8436);

  // stairs
  for (let i = 0; i < 8; i++) {
    const h = 0.175 * (i + 1), z = -1.4 + i * 0.28;
    caja(10.2, 11.7, i === 0 ? 0 : h - 0.175, h, z, 1.2, 'liso', 0xa98570);
    pano('frente', 10.2, 11.7, h - 0.175, h - 0.045, z - 0.008, 'liso', 0x855c49);
  }
  // sloping brick walls either side of the stairs
  [[10.0, 10.2], [11.7, 11.95]].forEach(([a, b]) => {
    const z0 = -1.42, z1 = 1.2, h0 = 0.75, h1 = 2.15;
    cuad([a, 0, z0], [a, 0, z1], [a, h1, z1], [a, h0, z0], 'ladrillo', BR);
    cuad([b, 0, z0], [b, 0, z1], [b, h1, z1], [b, h0, z0], 'ladrillo', BR);
    cuad([a, 0, z0], [b, 0, z0], [b, h0, z0], [a, h0, z0], 'ladrillo', BR);
    cuad([a, h0, z0], [b, h0, z0], [b, h1, z1], [a, h1, z1], 'ladrillo', BR2);
  });

  // arched timber door
  const arco = (x0, x1, yb, ya, alza, z, mat, col) => {
    pano('frente', x0, x1, yb, ya, z, mat, col);
    const n = 10, m = (x0 + x1) / 2, r = (x1 - x0) / 2;
    const alt = x => ya + 0.01 + alza * Math.sqrt(Math.max(0, 1 - ((x - m) / r) * ((x - m) / r)));
    for (let i = 0; i < n; i++) {
      const p = x0 + (x1 - x0) * i / n, q = x0 + (x1 - x0) * (i + 1) / n;
      cuad([p, ya, z], [q, ya, z], [q, alt(q), z], [p, alt(p), z], mat, col);
    }
  };
  arco(10.27, 11.63, 1.4, 3.0, 0.6, 1.185, 'ladrillo', BR2);
  arco(10.42, 11.48, 1.4, 3.0, 0.46, 1.165, 'liso', MADERA);
  for (let i = 1; i < 6; i++) {
    const x = 10.42 + i * 1.06 / 6;
    pano('frente', x - 0.01, x + 0.01, 1.42, 3.2, 1.155, 'liso', 0x5e402a);
  }
  caja(10.52, 10.57, 2.3, 2.55, 1.1, 1.17, 'metal', 0x2b2826);

  // ---------- back facade ----------
  const zb = 22.4;
  for (let f = 0; f < 5; f++) {
    const s = f === 0 ? 1.4 : sill[f - 1];
    [[0.8, 3.0], [3.7, 4.5], [5.2, 7.2], [8.6, 11.0]].forEach(([a, b], c) => {
      ventana('fondo', a, b, s, s + HV, zb, { vidrio: (f + c) % 3 ? CLARO : MEDIO, marco: MARCO, nx: c === 1 ? 1 : 3, ny: 1 });
      pano('fondo', a, b, s + HV, s + HV + 0.22, zb + 0.012, 'ladrillo', BR2);
    });
    // side light well
    ventana('fondo', 8.8, 11.2, s, s + HV, 9.4, { vidrio: MEDIO, marco: MARCO, nx: 3, ny: 1 });
    ventana('frente', 8.8, 11.2, s, s + HV, 13, { vidrio: MEDIO, marco: MARCO, nx: 3, ny: 1 });
    ventana('der', 10.5, 11.9, s, s + HV, 8, { vidrio: OSC, marco: MARCO, nx: 2, ny: 1 });
  }
}
