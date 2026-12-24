export const medidas = { ancho: 21.9, fondo: 22.4, alto: 21.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const L = 0xa0604a, L2 = 0x8d523f, L3 = 0xb06d54;
  const GRIS = 0x8b8782, LOSA = 0x77726c, MARCO = 0x5a5048, MCLARO = 0xa9a49b;
  const CLARO = 0xc3c7c6, MEDIO = 0x8e979b, OSC = 0x2c343a, CREMA = 0xb9b3a4;

  // Six staggered bays, stepping back towards the right
  const X = [0, 4.7, 8.0, 11.3, 14.6, 17.9, 21.85];
  const Z = [0.1, 1.35, 2.0, 2.75, 3.8, 4.4];
  const Y0 = 3.9, H = 2.95, YT = 15.9, YP = 16.5, YA = 18.8, YR = 17.9, ZC = 6.0;

  // ---------- main body, tapering slightly with the lot ----------
  const cuerpo = [[0.12, 21.65, ZC, 10], [0.28, 21.3, 10, 16], [0.4, 21.0, 16, 22.3]];
  for (const c of cuerpo) {
    caja(c[0], c[1], 0, YT, c[2], c[3], 'ladrillo', L);
    techo(c[0], c[1], c[2], c[3], YT + 0.02, 'concreto', GRIS);
  }

  // ---------- projecting bays ----------
  const tono = [
    [CLARO, CREMA, CLARO, CLARO, MEDIO, CLARO],
    [MEDIO, CLARO, OSC, OSC, CLARO, OSC],
    [OSC, MEDIO, OSC, CLARO, CLARO, CLARO],
    [MEDIO, CLARO, MEDIO, CLARO, CREMA, CREMA]
  ];
  for (let i = 0; i < 6; i++) {
    const a = X[i], b = X[i + 1], z = Z[i];
    const ztras = i < 5 ? Z[i + 1] : ZC;
    const yp = i === 0 ? 16.9 : YP;
    caja(a, b, Y0, YT, z, ZC, 'ladrillo', L);
    cuad([a, Y0 - 0.01, z], [b, Y0 - 0.01, z], [b, Y0 - 0.01, ZC], [a, Y0 - 0.01, ZC], 'concreto', LOSA);
    techo(a, b, z, ZC, YT + 0.02, 'concreto', GRIS);
    // terrace parapet and its return
    caja(a, b, YT, yp, z, z + 0.22, 'ladrillo', L);
    caja(b - 0.22, b, YT, yp, z + 0.22, ztras + 0.22, 'ladrillo', L);
    caja(a, b, yp, yp + 0.07, z - 0.03, z + 0.25, 'concreto', L2);
    caja(b - 0.25, b, yp, yp + 0.07, z + 0.25, ztras + 0.22, 'concreto', L2);

    for (let f = 0; f < 4; f++) {
      const y0 = Y0 + f * H + 1.1, y1 = y0 + 1.6, t = tono[f][i];
      const lado = t === OSC ? MEDIO : OSC;
      const o = { vidrio: t, marco: MARCO, grosor: 0.06, saliente: 0.05 };
      const n = { vidrio: lado, marco: MARCO, grosor: 0.06, saliente: 0.05 };
      if (i === 0) {
        ventana('frente', a + 0.4, a + 0.98, y0, y1, z, n);
        ventana('frente', a + 0.98, b - 0.68, y0, y1, z, { ...o, nx: 2 });
        ventana('frente', b - 0.68, b - 0.08, y0, y1, z, n);
      } else if (i === 5) {
        ventana('frente', a + 0.25, a + 0.85, y0, y1, z, n);
        ventana('frente', a + 0.85, b - 0.65, y0, y1, z, o);
      } else {
        ventana('frente', a + 0.25, b - 0.72, y0, y1, z, f % 2 ? o : { ...o, nx: 2 });
        ventana('frente', b - 0.72, b - 0.08, y0, y1, z, n);
      }
      // window wrapping round the stepped corner
      if (i < 5) ventana('der', z + 0.07, ztras - 0.07, y0, y1, b, { vidrio: MEDIO, marco: MARCO, grosor: 0.05, saliente: 0.04 });
      // thin sill and lintel courses
      caja(a + 0.02, b, y0 - 0.1, y0, z - 0.04, z + 0.02, 'ladrillo', L2);
      caja(a + 0.02, b, y1, y1 + 0.08, z - 0.03, z + 0.02, 'ladrillo', L2);
    }
    // bottom edge course
    caja(a + 0.02, b, Y0, Y0 + 0.14, z - 0.04, z + 0.02, 'ladrillo', L2);
  }
  aviso('frente', 11.7, 13.7, 4.12, 4.78, Z[3] - 0.05, 'EDIFICIO SOLACUBA', { fondo: 0x9a5c47, tinta: 0x3a2a24 });

  // downpipes at both ends
  caja(0.04, 0.16, 3.9, 16.9, 0.01, 0.12, 'metal', 0xa98f80);
  caja(21.62, 21.74, 3.9, 16.5, 4.29, 4.42, 'metal', 0xa98f80);

  // ---------- set-back top floor ----------
  for (let i = 0; i < 4; i++) {
    const a = i === 0 ? 0.05 : X[i], b = X[i + 1], z = Z[i] + 1.6;
    caja(a, b, YT, YA, z, ZC, 'ladrillo', L);
    caja(a, b, YA, YA + 0.12, z - 0.12, ZC, 'concreto', L2);
    techo(a, b, z - 0.12, ZC, YA + 0.13, 'concreto', GRIS);
  }
  const at = { marco: MCLARO, grosor: 0.06 };
  ventana('frente', 3.0, 4.5, 16.5, 18.3, Z[0] + 1.6, { ...at, vidrio: OSC, nx: 2 });
  ventana('frente', 5.1, 7.7, 16.2, 18.35, Z[1] + 1.6, { ...at, vidrio: MEDIO, nx: 3 });
  ventana('frente', 8.3, 11.0, 16.2, 18.35, Z[2] + 1.6, { ...at, vidrio: OSC, nx: 4 });
  ventana('frente', 11.6, 14.2, 16.2, 18.35, Z[3] + 1.6, { ...at, vidrio: CLARO, nx: 2 });
  for (let i = 1; i < 4; i++) {
    baranda('frente', X[i] + 0.1, X[i + 1] - 0.1, YP + 0.07, Z[i] + 0.11, { alto: 0.45, color: 0x4a4643, cada: 0.3 });
  }
  // planting on the terraces
  caja(5.3, 6.7, YT, 16.85, 1.6, 1.95, 'liso', 0x4d6136);
  caja(8.6, 9.7, YT, 16.8, 2.25, 2.6, 'liso', 0x566b3a);
  caja(1.0, 2.6, YT, 17.1, 0.35, 0.7, 'liso', 0x4d6136);

  // attic body, left part taller than the right part
  const atico = [[0.12, 21.65, ZC, 10], [0.28, 21.3, 10, 16], [0.4, 21.0, 16, 19.5]];
  atico.forEach((c, k) => {
    caja(c[0], 14.6, YT, YA + 0.12, c[2], c[3], 'ladrillo', L);
    techo(c[0], 14.6, c[2], c[3], YA + 0.13, 'concreto', GRIS);
    const zr = k === 0 ? 6.4 : c[2];
    caja(14.6, c[1], YT, YR, zr, c[3], 'ladrillo', L);
    techo(14.6, c[1], zr, c[3], YR + 0.01, 'concreto', GRIS);
  });
  caja(14.6, 21.65, YR, YR + 0.14, 6.2, 6.6, 'concreto', L2);
  ventana('frente', 15.0, 17.6, 16.2, 17.7, 6.4, { ...at, vidrio: OSC, nx: 3 });
  ventana('frente', 18.2, 21.0, 16.2, 17.7, 6.4, { ...at, vidrio: OSC, nx: 3 });
  // side wall closing the right-hand terrace
  caja(21.45, 21.65, YT, 17.6, 4.62, 6.4, 'ladrillo', L);

  // ---------- rooftop stair/lift tower, chimneys, antenna ----------
  caja(10.8, 14.6, YA, 21.7, 7.6, 12.2, 'ladrillo', L3);
  caja(10.75, 14.65, 21.7, 21.82, 7.55, 12.25, 'concreto', L2);
  techo(10.75, 14.65, 7.55, 12.25, 21.83, 'concreto', GRIS);
  ventana('frente', 11.7, 13.1, 19.7, 21.0, 7.6, { vidrio: MEDIO, marco: MCLARO, nx: 2 });
  ventana('der', 9.2, 10.4, 19.8, 20.8, 14.6, { vidrio: OSC, marco: MCLARO });
  caja(9.9, 10.55, YA, 20.7, 7.8, 8.5, 'ladrillo', L);
  caja(9.83, 10.62, 20.7, 20.85, 7.73, 8.57, 'concreto', LOSA);
  caja(15.6, 16.3, YR, 18.9, 8.6, 9.3, 'ladrillo', L);
  caja(15.53, 16.37, 18.9, 19.02, 8.53, 9.37, 'concreto', LOSA);
  caja(3.0, 3.05, YA, 21.0, 7.0, 7.05, 'metal', 0x8a8a8a);
  caja(2.2, 3.85, 20.9, 20.94, 7.0, 7.05, 'metal', 0x8a8a8a);
  caja(2.45, 3.6, 20.55, 20.59, 7.0, 7.05, 'metal', 0x8a8a8a);

  // ---------- ground floor ----------
  // left unit, close to the pavement
  caja(0, 4.7, 0, Y0, 0.7, ZC, 'ladrillo', L);
  ventana('frente', 0.5, 4.3, 1.5, 3.4, 0.7, { vidrio: MEDIO, marco: MARCO, nx: 3 });
  caja(0.3, 4.5, 0, 0.9, 0.3, 0.72, 'ladrillo', L2);
  techo(0.35, 4.45, 0.35, 0.7, 0.92, 'liso', 0x566b3a);

  // raised platform and broad entrance stairs
  const PL = 1.1, ZP = 4.5;
  caja(4.7, 21.75, 0, PL, ZP, ZC, 'ladrillo', L2);
  techo(4.7, 21.75, ZP, ZC, PL + 0.01, 'concreto', 0x9a7566);
  for (let s = 0; s < 5; s++) {
    caja(4.7, 14.2, 0, PL * (s + 1) / 6, 2.75 + s * 0.35, ZP, 'ladrillo', s % 2 ? L2 : 0x84493a);
    techo(4.7, 14.2, 2.75 + s * 0.35, 2.75 + (s + 1) * 0.35, PL * (s + 1) / 6 + 0.01, 'concreto', 0x9b6a58);
  }
  // stair cheek and planter
  caja(14.2, 14.55, 0, 1.6, 2.75, ZP, 'ladrillo', L);
  caja(14.55, 17.9, 0, 1.45, 3.9, ZP, 'ladrillo', L);
  techo(14.7, 17.8, 4.0, ZP, 1.47, 'liso', 0x566b3a);
  caja(17.9, 21.75, 0, 1.75, 3.95, ZP, 'ladrillo', L);
  caja(17.9, 21.75, 1.75, 1.82, 3.92, ZP + 0.02, 'concreto', L2);
  // handrails running up the stairs
  for (const x of [7.9, 11.2]) {
    for (let k = 0; k < 3; k++) {
      const z = 2.9 + k * 0.7, y = PL * (2 * k + 1) / 6;
      caja(x, x + 0.05, y, y + 0.95, z, z + 0.05, 'metal', 0xb5b5b2);
    }
    for (const h of [0.55, 0.95]) {
      cuad([x + 0.025, 0.18 + h - 0.05, 2.9], [x + 0.025, 0.92 + h - 0.05, 4.35],
           [x + 0.025, 0.92 + h + 0.02, 4.35], [x + 0.025, 0.18 + h + 0.02, 2.9], 'metal', 0xb5b5b2);
    }
  }
  // brick piers under the bays
  for (const p of [[7.75, 8.1], [11.0, 11.5], [14.5, 14.85], [17.75, 18.05], [21.35, 21.75]]) {
    caja(p[0], p[1], PL, Y0, ZP + 0.1, ZC, 'ladrillo', L);
  }
  // bakery shopfront
  ventana('frente', 4.9, 5.9, PL, 3.3, ZC, { vidrio: MEDIO, marco: MCLARO });
  ventana('frente', 5.95, 7.7, PL, 3.3, ZC, { vidrio: OSC, marco: MARCO, nx: 2 });
  ventana('frente', 8.2, 10.9, PL, 3.1, ZC, { vidrio: OSC, marco: MARCO, nx: 3 });
  aviso('frente', 8.2, 10.9, 3.18, 3.75, ZC - 0.08, 'Pan La Casona', { fondo: 0x2b1d18, tinta: 0xd9a035 });
  // residential lobby
  ventana('frente', 11.7, 12.6, PL, 3.5, ZC, { vidrio: MEDIO, marco: MARCO });
  ventana('frente', 12.65, 14.35, PL, 3.5, ZC, { vidrio: OSC, marco: MARCO, nx: 2 });
  // right-hand units
  ventana('frente', 15.0, 17.6, PL, 3.6, ZC, { vidrio: MEDIO, marco: MCLARO, nx: 3 });
  ventana('frente', 18.2, 21.2, PL, 3.6, ZC, { vidrio: OSC, marco: MARCO, nx: 4, ny: 2 });

  // ---------- rear facade (inferred) ----------
  for (let f = 0; f < 5; f++) {
    const base = f === 0 ? 0.6 : Y0 + (f - 1) * H;
    rejilla(0.8, 20.6, base + 1.1, base + 2.65, 6, 1, (a0, a1, y0, y1, i) => {
      ventana('fondo', a0, a1, y0, y1, 22.3, { vidrio: (i + f) % 3 ? CLARO : OSC, marco: MARCO, nx: 2 });
    }, { margenX: 0.5, margenY: 0 });
    if (f > 0) caja(0.4, 21.0, base, base + 0.14, 22.28, 22.36, 'ladrillo', L2);
  }
  caja(0.4, 21.0, YT, YP, 22.08, 22.3, 'ladrillo', L);
  caja(0.4, 0.62, YT, YP, 19.5, 22.08, 'ladrillo', L);
  caja(20.78, 21.0, YT, YP, 19.5, 22.08, 'ladrillo', L);
  rejilla(0.8, 20.6, 16.1, 17.6, 5, 1, (a0, a1, y0, y1, i) => {
    ventana('fondo', a0, a1, y0, y1, 19.5, { vidrio: i % 2 ? MEDIO : OSC, marco: MCLARO, nx: 3 });
  }, { margenX: 0.6, margenY: 0 });
}
