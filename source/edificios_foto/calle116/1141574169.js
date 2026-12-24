export const medidas = { ancho: 20.4, fondo: 37.8, alto: 16.35 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e1d8, LATERAL = 0xd3cfc4, LADR = 0x9c5a40, LADR2 = 0x8f4f38;
  const MARRON = 0x6f4636, LISTON = 0x7a4230, MARCO = 0xb9b7b0, OSC = 0x2f3133;
  const G = 0x59646b, P = 0xb4bab9; // dark glass / glass with blinds
  const N = 5, H = 2.7, S0 = 1.3, HV = 1.45, ZB = 0.8, ZV = 0.2;
  const ZM = 17, ZT = 30, YC = 13.9, YP = 14.15;

  // ---------- main volumes ----------
  caja(0, 20.4, 0, YC, ZB, ZM, 'concreto', LATERAL);
  caja(4, 15, 0, YC, ZM, ZT, 'concreto', LATERAL);

  // recessed brick on the facade
  pano('frente', 3.2, 6.95, S0, YC, ZB - 0.015, 'ladrillo', LADR);
  pano('frente', 13.7, 16.6, S0, YC, ZB - 0.015, 'ladrillo', LADR);

  // continuous white base and vertical wall strips, all in the front plane
  caja(0, 20, 0, S0, 0, ZB, 'concreto', BLANCO);
  caja(0, 1.35, S0, 14, 0, ZB, 'concreto', BLANCO);
  caja(9.3, 11.7, S0, 14, 0, ZB, 'concreto', BLANCO);
  caja(18.7, 20, S0, 14, 0, ZB, 'concreto', BLANCO);
  // brick pier at the right end
  caja(20, 20.4, 0, 14.3, -0.3, ZB, 'ladrillo', LADR2);
  // blank slab rising above the roof
  caja(9.3, 11.55, 14, 16.25, 0, 1.2, 'concreto', BLANCO);
  caja(9.26, 11.59, 16.25, 16.33, -0.04, 1.24, 'concreto', 0xa9a69e);

  // ---------- projecting bays ----------
  // b0,b1: white band; v0,v1: window; open: side with a glazed return
  const bays = [
    { b0: 1.35, b1: 3.65, v0: 1.35, v1: 3.2, open: 'der', c: [P, G, P, G, G] },
    { b0: 6.5, b1: 9.3, v0: 6.95, v1: 9.3, open: 'izq', c: [P, G, G, G, G] },
    { b0: 11.7, b1: 14.5, v0: 11.7, v1: 13.7, open: 'der', c: [P, G, P, P, G] },
    { b0: 16.1, b1: 18.7, v0: 16.6, v1: 18.7, open: 'izq', c: [P, P, P, P, G] }
  ];
  const cD = [P, P, G, P, G];

  for (let n = 0; n < N; n++) {
    const s = S0 + n * H, t = s + HV;
    for (const b of bays) {
      if (n > 0) {
        caja(b.b0, b.b1, s - (H - HV), s, 0, ZB, 'concreto', BLANCO);
        caja(b.b0, b.b1, s - (H - HV), s - (H - HV) + 0.05, -0.03, 0.02, 'liso', MARRON);
      }
      // brown sill
      caja(b.b0, b.b1, s, s + 0.06, -0.04, ZV + 0.02, 'liso', MARRON);
      // window body
      caja(b.v0, b.v1, s, t, ZV, ZB, 'liso', OSC);
      const izqA = b.open === 'der';
      const m = izqA ? b.v0 + 0.5 : b.v1 - 0.5;
      ventana('frente', b.v0, m, s + 0.06, t, ZV, { vidrio: b.c[n], marco: MARCO, grosor: 0.05 });
      ventana('frente', m, b.v1, s + 0.06, t, ZV, { vidrio: b.c[n], marco: MARCO, grosor: 0.05 });
      ventana(b.open, ZV, ZB - 0.03, s + 0.06, t, izqA ? b.v1 : b.v0,
        { vidrio: b.c[n], marco: MARCO, grosor: 0.05, saliente: 0.04 });
    }
    // recessed window between the two right-hand bays
    ventana('frente', 13.78, 16.52, s + 0.04, t, ZB - 0.02, { vidrio: cD[n], marco: MARCO, grosor: 0.05, nx: 2 });
    caja(13.7, 16.6, s - 0.02, s + 0.05, ZB - 0.12, ZB, 'liso', MARRON);

    // timber lattice over the brick strip
    ventana('frente', 3.85, 6.25, s, t, ZB - 0.02, { vidrio: 0x3c3a38, marco: MARRON, nx: 3 });
    caja(3.72, 6.4, s - 0.06, s + 0.03, 0.42, ZB, 'liso', LISTON);
    caja(3.72, 6.4, t - 0.12, t - 0.04, 0.42, ZB, 'liso', LISTON);
    for (let i = 0; i < 14; i++) {
      const x = 3.76 + i * 0.197;
      caja(x, x + 0.07, s - 0.12, t + 0.03, 0.36, 0.58, 'liso', LISTON);
    }
  }

  // white lids above the top-floor windows
  const yTop = S0 + 4 * H + HV;
  for (const b of bays) caja(b.b0, b.b1, yTop, 14, 0, ZB, 'concreto', BLANCO);

  // for-sale sign in the top right window
  aviso('frente', 16.75, 18.05, yTop - 0.95, yTop - 0.12, ZV - 0.08, 'VENDE', { fondo: 0xf0eeea, tinta: 0xc23a34 });

  // basement vents in the white base
  for (const x of [6.4, 11.9]) {
    const w = x < 10 ? 1.5 : 0.6;
    pano('frente', x, x + w, 0.35, 0.95, -0.015, 'metal', 0x4a4c4c);
    for (let k = 0; k < 4; k++)
      caja(x, x + w, 0.42 + k * 0.14, 0.46 + k * 0.14, -0.05, 0, 'metal', 0x9a9a96);
  }

  // ---------- roof ----------
  techo(0.2, 20.2, 1, ZM, YC + 0.02, 'concreto', 0x8d8a84);
  techo(4.2, 14.8, ZM, ZT - 0.2, YC + 0.02, 'concreto', 0x8d8a84);
  // parapets
  caja(0, 20.4, YC, YP, ZB, 1, 'concreto', BLANCO);
  caja(0, 0.2, YC, YP, 1, ZM, 'concreto', LATERAL);
  caja(20.2, 20.4, YC, YP, 1, ZM, 'concreto', LATERAL);
  caja(0, 4.2, YC, YP, ZM - 0.2, ZM, 'concreto', LATERAL);
  caja(14.8, 20.4, YC, YP, ZM - 0.2, ZM, 'concreto', LATERAL);
  caja(4, 4.2, YC, YP, ZM, ZT, 'concreto', LATERAL);
  caja(14.8, 15, YC, YP, ZM, ZT, 'concreto', LATERAL);
  caja(4, 15, YC, YP, ZT - 0.2, ZT, 'concreto', LATERAL);

  // set-back glazed penthouse on both sides of the slab
  const aticos = [[2.6, 9.3, 5], [11.55, 16.3, 4]];
  for (const [a, b, k] of aticos) {
    caja(a, b, YC, 15.25, 1.6, 11, 'liso', 0xcfcfca);
    caja(a - 0.1, b + 0.1, 15.25, 15.37, 1.45, 11.1, 'liso', 0xdadad5);
    rejilla(a + 0.05, b - 0.05, YC + 0.2, 15.2, k, 1, (x0, x1, y0, y1) => {
      ventana('frente', x0, x1, y0, y1, 1.6, { vidrio: 0x94a5ab, marco: 0xe2e2de, grosor: 0.06 });
    }, { margenX: 0.03, margenY: 0 });
    ventana('izq', 1.9, 4.6, YC + 0.25, 15.15, a, { vidrio: 0x94a5ab, marco: 0xe2e2de, nx: 3 });
    ventana('der', 1.9, 4.6, YC + 0.25, 15.15, b, { vidrio: 0x94a5ab, marco: 0xe2e2de, nx: 3 });
    ventana('fondo', a + 0.8, b - 0.8, YC + 0.25, 15.1, 11, { vidrio: G, marco: MARCO, nx: 3 });
  }
  // dark pergola edge on the right-hand terrace
  caja(12.7, 16.4, 15.12, 15.24, 1.1, 1.6, 'metal', 0x3b3c3d);
  for (let i = 0; i < 9; i++) {
    const x = 12.75 + i * 0.44;
    caja(x, x + 0.06, 15.24, 15.31, 1.1, 1.5, 'metal', 0x3b3c3d);
  }
  baranda('frente', 16.5, 19.9, YP, 0.9, { alto: 0.55, color: 0xc9c9c4, cada: 0.3 });
  // stair and lift head, water tank
  caja(9.5, 11.5, YC, 16, 6, 10, 'concreto', 0xc2beb3);
  pano('fondo', 10, 10.9, YC + 0.05, 15.9, 10.015, 'metal', 0x5d5f60);
  caja(7.5, 10.5, YC, 15.4, 20, 23, 'concreto', 0xb5b1a7);

  // ---------- back and rear wing ----------
  for (let n = 0; n < N; n++) {
    const s = S0 + n * H - 0.1, t = s + 1.4;
    const v = n % 2 ? G : P;
    ventana('fondo', 0.8, 3.1, s, t, ZM, { vidrio: v, marco: MARCO, nx: 2 });
    ventana('fondo', 15.9, 17.6, s, t, ZM, { vidrio: G, marco: MARCO, nx: 2 });
    ventana('fondo', 18.2, 19.6, s, t, ZM, { vidrio: v, marco: MARCO, nx: 2 });
    rejilla(4.4, 14.6, s, t, 4, 1, (x0, x1, y0, y1, i) => {
      ventana('fondo', x0, x1, y0, y1, ZT, { vidrio: (i + n) % 3 ? G : P, marco: MARCO, nx: 2 });
    }, { margenX: 0.35, margenY: 0 });
    for (let k = 0; k < 3; k++) {
      const z = 18.6 + k * 3.8;
      ventana('izq', z, z + 2, s, t, 4, { vidrio: (k + n) % 2 ? G : P, marco: MARCO, nx: 2 });
      ventana('der', z, z + 2, s, t, 15, { vidrio: (k + n) % 2 ? P : G, marco: MARCO, nx: 2 });
    }
    if (n > 0) {
      pano('fondo', 4, 15, s - 0.75, s - 0.55, ZT + 0.015, 'ladrillo', LADR);
      pano('fondo', 0, 4, s - 0.75, s - 0.55, ZM + 0.015, 'ladrillo', LADR);
      pano('fondo', 15, 20.4, s - 0.75, s - 0.55, ZM + 0.015, 'ladrillo', LADR);
    }
  }
  // back door
  pano('fondo', 1.4, 2.4, 0, 1.15, ZM + 0.015, 'metal', 0x55585a);
}
