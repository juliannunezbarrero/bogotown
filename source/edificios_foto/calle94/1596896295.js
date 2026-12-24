export const medidas = { ancho: 15, fondo: 17, alto: 9.45 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xd0cfca, JUNTA = 0xaeaeaa, ZOC = 0x4b525c, NAR = 0xe8722c, ROJO = 0xd4502c;
  const BEIGE = 0xcdb68c, VID = 0x35424a, MARCO = 0x2b2927, NEGRO = 0x1d1816, TAPA = 0x55565a;
  const L = 0.12, R = 14.95, B = 16.85; // wall planes: left, right, back
  const XT = 6.0;        // end of the taller left volume
  const ZF = 0.25;       // front plane of the lower right volume
  const N = 3.8;         // size of the corner notch
  const H1 = 9.4, H2 = 8.8, HV = 6.4, REC = 0.45, Y0 = 0.65;
  const frente = [[7.1, 9.4], [10.8, 13.2]];
  const lado = [[7.0, 9.4], [11.0, 13.4]];

  // ---------- Tall left volume ----------
  caja(L, XT, HV, 8.95, 0, B, 'concreto', MURO);
  caja(N, XT, 0, HV, 0, B, 'concreto', MURO);
  caja(L + REC, N, 0, HV, N, B, 'concreto', MURO);
  const segL = [[N, 7.0], [9.4, 11.0], [13.4, B]];
  for (const s of segL) caja(L, L + REC, 0, HV, s[0], s[1], 'concreto', MURO);
  for (const s of lado) caja(L, L + REC, 0, Y0, s[0], s[1], 'concreto', MURO);

  // ---------- Lower right volume ----------
  caja(XT, R, 0, 8.35, ZF + REC, B, 'concreto', MURO);
  caja(XT, R, HV, 8.35, ZF, ZF + REC, 'concreto', MURO);
  const segF = [[XT, 7.1], [9.4, 10.8], [13.2, R]];
  for (const s of segF) caja(s[0], s[1], 0, HV, ZF, ZF + REC, 'concreto', MURO);
  for (const s of frente) caja(s[0], s[1], 0, Y0, ZF, ZF + REC, 'concreto', MURO);

  // ---------- Parapets, dark copings and roofs ----------
  const pretil = (x0, x1, z0, z1, y0, y1) => {
    const t = 0.22;
    const tramos = [
      [x0, x1, z0, z0 + t], [x0, x1, z1 - t, z1],
      [x0, x0 + t, z0 + t, z1 - t], [x1 - t, x1, z0 + t, z1 - t]
    ];
    for (const q of tramos) {
      caja(q[0], q[1], y0, y1, q[2], q[3], 'concreto', MURO);
      caja(q[0], q[1], y1, y1 + 0.05, q[2], q[3], 'metal', TAPA);
    }
  };
  pretil(L, XT, 0, B, 8.95, H1);
  pretil(XT, R, ZF, B, 8.35, H2);
  techo(L + 0.22, XT - 0.22, 0.22, B - 0.22, 8.97, 'liso', 0x85857f);
  techo(XT + 0.22, R - 0.22, ZF + 0.22, B - 0.22, 8.37, 'liso', 0x85857f);

  // ---------- Orange corner box ----------
  const OX = L + 0.25, OZ = 0.25, OY = 2.75;
  caja(OX, N, OY, HV, OZ, N, 'liso', NAR);
  cuad([L, HV - 0.01, 0], [N, HV - 0.01, 0], [N, HV - 0.01, N], [L, HV - 0.01, N], 'liso', 0xb9b8b2);
  cuad([OX, OY - 0.01, OZ], [N, OY - 0.01, OZ], [N, OY - 0.01, N], [OX, OY - 0.01, N], 'liso', 0xa8a7a2);
  // sheet joints
  pano('frente', OX, N, 4.56, 4.575, OZ - 0.006, 'liso', 0xc9601f);
  pano('izq', OZ, N, 4.56, 4.575, OX - 0.006, 'liso', 0xc9601f);

  // ---------- Entrance below the orange box ----------
  caja(OX, 1.1, 0, OY, OZ, N, 'concreto', MURO);
  caja(OX - 0.03, 1.12, 0, 0.62, OZ - 0.03, N, 'liso', ZOC);
  caja(1.1, N, 0, OY, 1.3, N, 'liso', 0x2a2725);
  ventana('frente', 1.14, N - 0.04, 0.06, 2.68, 1.3, {vidrio: VID, marco: MARCO, nx: 4, ny: 1});
  pano('frente', 1.2, N - 0.1, 2.16, 2.23, 1.23, 'metal', MARCO);
  caja(2.4, 2.44, 0.95, 1.4, 1.19, 1.3, 'metal', 0xb9bcbe);
  caja(2.54, 2.58, 0.95, 1.4, 1.19, 1.3, 'metal', 0xb9bcbe);

  // ---------- KOLLER logo on both faces ----------
  const logo = (P) => {
    const q = (a, b, c, d) => cuad(P(a[0], a[1]), P(b[0], b[1]), P(c[0], c[1]), P(d[0], d[1]), 'liso', NEGRO);
    const e = 0.92, i = 0.85;
    q([0, e], [e, 0], [i, 0], [0, i]);
    q([0, e], [-e, 0], [-i, 0], [0, i]);
    q([0, -e], [-e, 0], [-i, 0], [0, -i]);
    q([0, -e], [0.6, -0.32], [0.55, -0.3], [0, -i]);
    // knife handle
    q([0.42, -0.36], [0.66, -0.12], [0.98, -0.5], [0.76, -0.68]);
    q([0.76, -0.68], [0.98, -0.5], [1.24, -0.82], [1.06, -1.08]);
    q([1.06, -1.08], [1.24, -0.82], [1.3, -0.98], [1.22, -1.14]);
  };
  const CX = 1.98, CZ = 2.02, CY = 4.72;
  logo((u, v) => [CX + u, CY + v, OZ - 0.015]);
  logo((u, v) => [OX - 0.015, CY + v, CZ - u]);
  aviso('frente', CX - 1.08, CX + 0.6, CY - 0.24, CY + 0.26, OZ - 0.03, 'KOLLER', {fondo: NAR, tinta: NEGRO});
  aviso('izq', CZ - 0.6, CZ + 1.08, CY - 0.24, CY + 0.26, OX - 0.03, 'KOLLER', {fondo: NAR, tinta: NEGRO});

  // ---------- Two-storey recessed windows with orange surround ----------
  const g = 0.13, s = 0.08;
  const relleno = (cara, a0, a1, p) => {
    pano(cara, a0, a1, Y0, HV, p - 0.01, 'liso', BEIGE);
    ventana(cara, a0 + 0.12, a1 - 0.12, 4.3, 6.12, p - 0.015, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    ventana(cara, a0 + 0.12, a1 - 0.12, 0.78, 2.75, p - 0.015, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    pano(cara, a0 + 0.19, a1 - 0.19, 5.62, 5.67, p - 0.05, 'metal', MARCO);
    pano(cara, a0, a1, 3.5, 3.515, p - 0.018, 'liso', 0xa8956f);
  };
  for (const [a0, a1] of frente) {
    const p = ZF + REC;
    relleno('frente', a0, a1, p);
    pano('izq', ZF, p, Y0, HV, a1 - 0.012, 'liso', BEIGE);
    pano('der', ZF, p, Y0, HV, a0 + 0.012, 'liso', BEIGE);
    cuad([a0, HV - 0.012, ZF], [a1, HV - 0.012, ZF], [a1, HV - 0.012, p], [a0, HV - 0.012, p], 'liso', BEIGE);
    caja(a0 - g, a0 + 0.03, Y0, HV, ZF - s, ZF + 0.04, 'liso', ROJO);
    caja(a1 - 0.03, a1 + g, Y0, HV, ZF - s, ZF + 0.04, 'liso', ROJO);
    caja(a0 - g, a1 + g, HV, HV + g, ZF - s, ZF + 0.04, 'liso', ROJO);
    caja(a0 - g, a1 + g, Y0, Y0 + 0.09, ZF - s, ZF + 0.04, 'liso', ROJO);
  }
  for (const [a0, a1] of lado) {
    const p = L + REC;
    relleno('izq', a0, a1, p);
    cuad([L, Y0, a1 - 0.012], [p, Y0, a1 - 0.012], [p, HV, a1 - 0.012], [L, HV, a1 - 0.012], 'liso', BEIGE);
    cuad([L, Y0, a0 + 0.012], [p, Y0, a0 + 0.012], [p, HV, a0 + 0.012], [L, HV, a0 + 0.012], 'liso', BEIGE);
    cuad([L, HV - 0.012, a0], [L, HV - 0.012, a1], [p, HV - 0.012, a1], [p, HV - 0.012, a0], 'liso', BEIGE);
    caja(L - s, L + 0.04, Y0, HV, a0 - g, a0 + 0.03, 'liso', ROJO);
    caja(L - s, L + 0.04, Y0, HV, a1 - 0.03, a1 + g, 'liso', ROJO);
    caja(L - s, L + 0.04, HV, HV + g, a0 - g, a1 + g, 'liso', ROJO);
    caja(L - s, L + 0.04, Y0, Y0 + 0.09, a0 - g, a1 + g, 'liso', ROJO);
  }

  // ---------- Dark stone plinth ----------
  caja(N, XT + 0.03, 0, 0.62, -0.03, 0.1, 'liso', ZOC);
  caja(XT, R, 0, 0.62, ZF - 0.03, ZF + 0.1, 'liso', ZOC);
  caja(L - 0.03, L + 0.1, 0, 0.62, N, B, 'liso', ZOC);

  // ---------- Vent grille beside the first window ----------
  caja(9.86, 10.4, 5.86, 6.24, ZF - 0.03, ZF + 0.05, 'metal', 0x3a3c3e);
  for (let k = 0; k < 4; k++) {
    const y = 5.91 + k * 0.08;
    pano('frente', 9.9, 10.36, y, y + 0.025, ZF - 0.04, 'metal', 0x74777a);
  }

  // ---------- Stone cladding joints ----------
  const e = 0.016, d = 0.008;
  const hor = (cara, a0, a1, y, p) => pano(cara, a0, a1, y, y + e, p, 'liso', JUNTA);
  const ver = (cara, a, y0, y1, p) => pano(cara, a, a + e, y0, y1, p, 'liso', JUNTA);
  const bajas = [1.35, 2.07, 2.79, 3.51, 4.23, 4.95, 5.67];
  const altas = [6.6, 7.15, 7.7, 8.25];
  for (const y of bajas) {
    hor('frente', N, XT, y, -d);
    hor('frente', XT, 7.1 - g, y, ZF - d);
    if (y < 5.8) hor('frente', 9.4 + g, 10.8 - g, y, ZF - d);
    hor('frente', 13.2 + g, R, y, ZF - d);
    hor('izq', N, 7.0 - g, y, L - d);
    hor('izq', 9.4 + g, 11.0 - g, y, L - d);
    hor('izq', 13.4 + g, B, y, L - d);
    hor('der', ZF, B, y, R + d);
  }
  for (const y of altas) {
    hor('frente', L, XT, y, -d);
    hor('frente', XT, R, y, ZF - d);
    hor('izq', 0, B, y, L - d);
    hor('der', ZF, B, y, R + d);
  }
  hor('frente', L, XT, 8.8, -d);
  hor('izq', 0, B, 8.8, L - d);
  // staggered vertical joints
  const filas = altas.concat([8.8]);
  for (let j = 0; j < 4; j++) {
    const off = (j % 2) * 0.75;
    for (let x = 1.0 + off; x < XT - 0.2; x += 1.5) ver('frente', x, filas[j], filas[j + 1], -d);
    if (j < 3) for (let x = XT + 0.8 + off; x < R - 0.2; x += 1.5) ver('frente', x, filas[j], filas[j + 1], ZF - d);
    for (let z = 1.0 + off; z < B - 0.2; z += 1.5) ver('izq', z, filas[j], filas[j + 1], L - d);
  }
  for (let j = 0; j < bajas.length - 1; j++) {
    ver('frente', j % 2 ? 4.5 : 5.2, bajas[j], bajas[j + 1], -d);
    ver('izq', j % 2 ? 4.9 : 5.8, bajas[j], bajas[j + 1], L - d);
    ver('izq', j % 2 ? 14.6 : 15.5, bajas[j], bajas[j + 1], L - d);
  }

  // ---------- Back facade (inferred, plain) ----------
  for (const [a0, a1] of [[1.8, 3.8], [7.2, 9.2], [11.0, 13.0]]) {
    ventana('fondo', a0, a1, 4.4, 5.9, B, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  }
  ventana('fondo', 7.2, 9.2, 1.0, 2.5, B, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  pano('fondo', 2.2, 3.3, 0, 2.2, B + 0.02, 'metal', 0x5a5d60);
}
