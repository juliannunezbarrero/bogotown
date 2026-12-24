export const medidas = { ancho: 37.3, fondo: 9.6, alto: 15.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BEIGE = 0xb8a26f, OLIVA = 0x6a6751, LADR = 0x8e4d38, LADR2 = 0x7b4030;
  const MARCO = 0xd9dad4, ALERO = 0x929a92, TUBO = 0xcfcfc8, REJA = 0xd2d4ce;
  const vidrios = [0x59646a, 0x8b9494, 0x6d7679, 0xa3a9a6, 0x4b565c, 0x7d8788];
  const X0 = 0.1, X1 = 37.1, ZF = 0.6, ZN = 0.8, ZB = 9.1, H = 14.5;
  const S0 = 2.4, P = 2.5, N = 5;

  // main volume: its front plane is the olive back of the recessed window columns
  caja(X0, X1, 0, H, ZN, ZB, 'liso', OLIVA);
  // painted skins on the sides and back
  pano('izq', ZN, ZB, 0, H, X0 - 0.01, 'concreto', BEIGE);
  pano('der', ZN, ZB, 0, H, X1 + 0.01, 'concreto', BEIGE);
  pano('fondo', X0, X1, 0, H, ZB + 0.01, 'concreto', BEIGE);

  // front layout, mirrored about the central joint
  const cols = [[1.5, 5.0], [13.4, 17.1], [20.1, 23.8], [32.2, 35.7]];
  const bays = [[5.9, 12.5], [24.7, 31.3]];

  // beige piers in front of the olive plane
  const piers = [[X0, 1.5], [5.0, 13.4], [17.1, 20.1], [23.8, 32.2], [35.7, X1]];
  for (const q of piers) caja(q[0], q[1], 0, H, ZF, ZN + 0.02, 'concreto', BEIGE);
  // central construction joint
  pano('frente', 18.58, 18.62, 0, H, ZF - 0.01, 'liso', 0x7d7050);

  // vertical bars on ground-floor windows
  function reja(a0, a1, y0, y1, p) {
    const n = Math.round((a1 - a0) / 0.17);
    for (let i = 1; i < n; i++) {
      const x = a0 + (a1 - a0) * i / n;
      pano('frente', x - 0.014, x + 0.014, y0, y1, p, 'liso', REJA);
    }
    for (let j = 1; j < 4; j++) {
      const y = y0 + (y1 - y0) * j / 4;
      pano('frente', a0, a1, y - 0.014, y + 0.014, p, 'liso', REJA);
    }
  }

  // recessed window columns
  cols.forEach((c, ci) => {
    const a = c[0] + 0.3, b = c[1] - 0.3, m = (a + b) / 2;
    caja(c[0], c[1], 14.15, H, ZF, ZN + 0.02, 'concreto', BEIGE);
    for (let k = 0; k < N; k++) {
      const s = S0 + P * k, t = s + 1.5;
      caja(a, b, k === 0 ? s - 0.65 : s - 1.0, s - 0.05, ZF + 0.03, ZN + 0.02, 'ladrillo', LADR);
      caja(a - 0.03, b + 0.03, s - 0.05, s, ZF, ZN + 0.02, 'liso', 0xaaa798);
      const v = vidrios[(ci * 2 + k * 5) % 6], v2 = vidrios[(ci * 3 + k * 2 + 1) % 6];
      ventana('frente', a, m, s, t, ZN, { vidrio: v, marco: MARCO, grosor: 0.06 });
      ventana('frente', m, b, s, t, ZN, { vidrio: v2, marco: MARCO, grosor: 0.06 });
      caja(m - 0.09, m + 0.09, s, t, ZN - 0.09, ZN + 0.02, 'liso', 0xe2e2dc);
      caja(a + 0.36, a + 0.41, s, t, ZN - 0.06, ZN + 0.02, 'metal', MARCO);
      caja(b - 0.41, b - 0.36, s, t, ZN - 0.06, ZN + 0.02, 'metal', MARCO);
      if (k === 0) reja(a, b, s, t, ZN - 0.095);
    }
  });

  // beige plinth step and small basement window under the right column
  caja(34.6, 35.7, 0, 1.6, ZF, ZN + 0.02, 'concreto', BEIGE);
  ventana('frente', 33.5, 34.3, 0.85, 1.4, ZN, { vidrio: 0x3c4448, marco: 0xe2e2dc, grosor: 0.05, nx: 4, ny: 2 });

  // projecting glazed bays
  bays.forEach((c, bi) => {
    const b0 = c[0], b1 = c[1], a = b0 + 0.08, b = b1 - 0.08, m = (a + b) / 2, zp = 0.12;
    caja(a, b, S0 - 0.6, H, zp, ZN, 'liso', 0xc4c2b6);
    for (let k = 0; k < N; k++) {
      const s = S0 + P * k, t = s + 1.7;
      caja(b0, b1, k === 0 ? s - 0.6 : s - 0.8, s - 0.05, 0, ZF + 0.02, 'ladrillo', LADR);
      // darker soldier course along the top of each band
      pano('frente', b0, b1, s - 0.27, s - 0.05, -0.01, 'ladrillo', LADR2);
      caja(b0, b1, s - 0.05, s, -0.03, ZF + 0.02, 'liso', 0xb3afa2);
      const v = vidrios[(bi * 3 + k * 5 + 1) % 6], v2 = vidrios[(bi + k * 2 + 3) % 6];
      ventana('frente', a, m, s, t, zp, { vidrio: v, marco: MARCO, grosor: 0.07 });
      ventana('frente', m, b, s, t, zp, { vidrio: v2, marco: MARCO, grosor: 0.07 });
      caja(m - 0.11, m + 0.11, s, t, zp - 0.09, zp + 0.02, 'liso', 0xe2e2dc);
      caja(m - 0.5, m - 0.45, s, t, zp - 0.06, zp + 0.02, 'metal', MARCO);
      caja(m + 0.45, m + 0.5, s, t, zp - 0.06, zp + 0.02, 'metal', MARCO);
      // glazed returns
      ventana('izq', zp, ZF, s, t, a, { vidrio: v, marco: MARCO, grosor: 0.05 });
      ventana('der', zp, ZF, s, t, b, { vidrio: v2, marco: MARCO, grosor: 0.05 });
      if (k === 0) reja(a, b, s, t, zp - 0.095);
    }
    caja(b0, b1, S0 + P * 4 + 1.7, H, 0, ZF + 0.02, 'ladrillo', LADR);
  });
  aviso('frente', 7.3, 8.05, 3.2, 3.75, 0.01, 'SE VENDE', { fondo: 0xe9e6e2, tinta: 0xb52a2a });

  // white downpipes beside the bays
  for (const x of [5.72, 31.4]) caja(x, x + 0.1, 0, H, ZF - 0.1, ZF + 0.02, 'liso', TUBO);

  // end walls: two tall brick strips with narrow windows
  for (const zc of [4.4, 6.6]) {
    const z0 = zc - 0.27, z1 = zc + 0.27;
    for (const cara of ['izq', 'der']) {
      const izq = cara === 'izq';
      const p = izq ? X0 - 0.03 : X1 + 0.03;
      caja(izq ? p : X1 - 0.02, izq ? X0 + 0.02 : p, 1.9, 14.0, z0, z1, 'ladrillo', LADR);
      for (let k = 0; k < N; k++) {
        const s = S0 + P * k;
        ventana(cara, zc - 0.17, zc + 0.17, s, s + 1.45, p,
          { vidrio: vidrios[(k * 2 + 1) % 6], marco: 0xb9b7ab, grosor: 0.04, saliente: 0.03 });
      }
    }
  }
  // small vents low on the right end wall
  ventana('der', 7.7, 8.2, 1.2, 1.8, X1 + 0.02, { vidrio: 0x4b5357, marco: 0xc8c6ba, grosor: 0.05, saliente: 0.04, ny: 3 });

  // back facade: inferred, same rhythm, with shallow bays and stair cores
  const bcols = [[5.2, 7.6], [11.0, 13.4], [23.8, 26.2], [29.6, 32.0]];
  const bbays = [[0.5, 4.2], [14.4, 18.0], [19.2, 22.8], [33.0, 36.7]];
  bbays.forEach((c, i) => {
    caja(c[0], c[1], S0 - 0.6, H, ZB - 0.02, 9.42, 'ladrillo', LADR);
    for (let k = 0; k < N; k++) {
      const s = S0 + P * k;
      ventana('fondo', c[0] + 0.12, c[1] - 0.12, s, s + 1.5, 9.42,
        { vidrio: vidrios[(i + k * 2) % 6], marco: MARCO, nx: 3 });
    }
  });
  bcols.forEach((c, i) => {
    for (let k = 0; k < N; k++) {
      const s = S0 + P * k;
      caja(c[0], c[1], k === 0 ? s - 0.6 : s - 1.0, s, ZB - 0.02, ZB + 0.08, 'ladrillo', LADR);
      ventana('fondo', c[0], c[1], s, s + 1.5, ZB + 0.01,
        { vidrio: vidrios[(i * 2 + k + 1) % 6], marco: MARCO, nx: 2 });
    }
  });
  for (const x of [9.3, 27.9]) {
    // entrance and stairwell glazing
    ventana('fondo', x - 0.8, x + 0.8, 0, 2.3, ZB + 0.01, { vidrio: 0x3f494d, marco: 0x55574f, grosor: 0.09, nx: 2 });
    caja(x - 1.2, x + 1.2, 2.45, 2.6, ZB - 0.02, 9.58, 'concreto', 0x9b978a);
    for (let k = 1; k < N; k++) {
      const s = 1.5 + P * k;
      ventana('fondo', x - 0.6, x + 0.6, s, s + 1.3, ZB + 0.01, { vidrio: 0x6d7679, marco: MARCO, ny: 2 });
    }
  }

  // roof: thin metal eaves stepping out over the bays
  const E = H + 0.2;
  caja(0, 37.2, H, E, 0.45, 9.55, 'metal', ALERO);
  pano('frente', 0, 37.2, H, H + 0.06, 0.44, 'liso', 0x666c66);
  for (const c of bays) {
    caja(c[0] - 0.12, c[1] + 0.12, H, E + 0.02, -0.15, 0.6, 'metal', ALERO);
    pano('frente', c[0] - 0.12, c[1] + 0.12, H, H + 0.06, -0.16, 'liso', 0x666c66);
  }
  // very low hipped roof, hidden from the street by the eaves
  const TEJA = 0x85695a, R = 15.25;
  const xa = 0.15, xb = 37.05, za = 0.6, zb = 9.4, ra = 4.2, rb = 33.0, zr0 = 4.8, zr1 = 5.2;
  cuad([xa, E, za], [xb, E, za], [rb, R, zr0], [ra, R, zr0], 'liso', TEJA);
  cuad([xb, E, zb], [xa, E, zb], [ra, R, zr1], [rb, R, zr1], 'liso', TEJA);
  cuad([xa, E, zb], [xa, E, za], [ra, R, zr0], [ra, R, zr1], 'liso', TEJA);
  cuad([xb, E, za], [xb, E, zb], [rb, R, zr1], [rb, R, zr0], 'liso', TEJA);
  techo(ra, rb, zr0, zr1, R, 'liso', 0x745a4d);
}
