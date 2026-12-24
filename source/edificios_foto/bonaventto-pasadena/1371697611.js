export const medidas = { ancho: 24.1, fondo: 23.1, alto: 17.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x9c5844, BR2 = 0x85483a, BRD = 0x70392e, CON = 0x857d70, CON2 = 0x958c7e;
  const NEG = 0x1b1a1a, MAR = 0x3a2c25, ROOF = 0x77706a;
  const OSC = 0x36424b, MED = 0x66727a, CLA = 0xb4b8b7;
  const C = 12.05, X0 = 0.1, X1 = 24.0;
  const ZW = 0.3, ZG = 0.8, YB = 4.0, YR = 15.0;

  // ---------- MASSING ----------
  caja(X0, X1, YB, YR, ZW, 10.5, 'ladrillo', BR);
  caja(3.8, 20.2, 0, YR, 10.5, 14.6, 'ladrillo', BR);
  caja(X0, X1, 0, YR, 14.6, 23.0, 'ladrillo', BR);
  // ground floor of the front block, with garage and entrance recesses
  const GA = 1.2, GB = 7.5, EA = C + 1.3, EB = C + 2.85;
  caja(X0, GA, 0, YB, ZG, 10.5, 'ladrillo', BR2);
  caja(GA, GB, 0, YB, 1.4, 10.5, 'ladrillo', BRD);
  caja(GA, GB, 3.45, YB, ZG, 1.4, 'ladrillo', BR2);
  caja(GB, EA, 0, YB, ZG, 10.5, 'ladrillo', BR2);
  caja(EA, EB, 0, YB, 2.8, 10.5, 'ladrillo', BRD);
  caja(EB, X1, 0, YB, ZG, 10.5, 'ladrillo', BR2);

  // ---------- ROOF ----------
  techo(X0 + 0.1, X1 - 0.1, 0.5, 10.4, YR + 0.02, 'concreto', ROOF);
  techo(3.9, 20.1, 10.4, 14.7, YR + 0.02, 'concreto', ROOF);
  techo(X0 + 0.1, X1 - 0.1, 14.7, 22.9, YR + 0.02, 'concreto', ROOF);
  const par = (a, b, z0, z1) => {
    caja(a, b, YR, 15.4, z0, z1, 'ladrillo', BR);
    caja(a, b, 15.4, 15.46, z0, z1, 'ladrillo', BRD);
  };
  par(X0, X0 + 0.2, 0.6, 10.5);
  par(X1 - 0.2, X1, 0.6, 10.5);
  par(X0, 3.8, 10.3, 10.5);
  par(20.2, X1, 10.3, 10.5);
  par(3.8, 4.0, 10.5, 14.6);
  par(20.0, 20.2, 10.5, 14.6);
  par(X0, 3.8, 14.6, 14.8);
  par(20.2, X1, 14.6, 14.8);
  par(X0, X0 + 0.2, 14.8, 23.0);
  par(X1 - 0.2, X1, 14.8, 23.0);
  par(X0 + 0.2, X1 - 0.2, 22.8, 23.0);

  // Front parapet: rounded ends and curved central gable
  caja(X0, X1, YR, 15.2, ZW, 0.6, 'ladrillo', BR);
  const perfil = (x) => {
    const u = Math.abs(x - C);
    const d = Math.min(x - X0, X1 - x);
    if (d < 0.9) {
      const t = 1 - Math.max(0, d) / 0.9;
      return 15.2 + 0.5 * Math.sqrt(Math.max(0, 1 - t * t));
    }
    if (u >= 2.6) return 15.7;
    if (u > 2.1) {
      const t = (u - 2.1) / 0.5;
      return 15.7 + 0.45 * (1 - Math.sqrt(Math.max(0, 1 - (1 - t) * (1 - t))));
    }
    if (u > 1.1) return 16.15;
    return 16.15 + 0.42 * Math.sqrt(Math.max(0, 1 - (u / 1.1) * (u / 1.1)));
  };
  const xs = [];
  for (let i = 0; i <= 6; i++) xs.push(X0 + 0.9 * i / 6);
  for (let i = 0; i <= 5; i++) xs.push(C - 2.6 + 0.5 * i / 5);
  for (let i = 0; i <= 14; i++) xs.push(C - 1.1 + 2.2 * i / 14);
  for (let i = 0; i <= 5; i++) xs.push(C + 2.1 + 0.5 * i / 5);
  for (let i = 0; i <= 6; i++) xs.push(X1 - 0.9 + 0.9 * i / 6);
  for (let i = 0; i < xs.length - 1; i++) {
    const a = xs[i], b = xs[i + 1];
    if (b - a < 0.001) continue;
    const ya = perfil(a), yb = perfil(b);
    cuad([a, 15.2, ZW], [b, 15.2, ZW], [b, yb, ZW], [a, ya, ZW], 'ladrillo', BR);
    cuad([a, 15.2, 0.6], [b, 15.2, 0.6], [b, yb, 0.6], [a, ya, 0.6], 'ladrillo', BR);
    // projecting dark brick coping
    cuad([a, ya, 0.22], [b, yb, 0.22], [b, yb, 0.65], [a, ya, 0.65], 'ladrillo', BRD);
    const la = Math.max(15.15, ya - 0.1), lb = Math.max(15.15, yb - 0.1);
    cuad([a, la, 0.22], [b, lb, 0.22], [b, yb, 0.22], [a, ya, 0.22], 'ladrillo', BRD);
    cuad([a, la, 0.22], [b, lb, 0.22], [b, lb, ZW], [a, la, ZW], 'ladrillo', BRD);
  }

  // Rooftop volumes
  caja(9.2, 14.8, YR, 17.2, 8.2, 13.4, 'ladrillo', BR2);
  caja(9.1, 14.9, 17.2, 17.35, 8.1, 13.5, 'concreto', CON);
  ventana('frente', 10.0, 11.6, 15.7, 16.8, 8.2, {vidrio: OSC, marco: NEG, nx: 2});
  pano('frente', 12.8, 13.7, YR + 0.02, 17.0, 8.18, 'metal', 0x4b4038);
  caja(0.9, 4.6, YR, 16.6, 5.4, 9.6, 'ladrillo', BR);
  caja(0.8, 4.7, 16.6, 16.72, 5.3, 9.7, 'concreto', CON);
  baranda('frente', 0.9, 4.6, 16.72, 5.45, {alto: 0.6, color: 0x4a4a4a, cada: 0.6});
  caja(16.4, 17.0, YR, 16.7, 4.2, 4.8, 'ladrillo', BR2);
  caja(16.3, 17.1, 16.7, 16.8, 4.1, 4.9, 'ladrillo', BRD);

  // ---------- UPPER FACADE ----------
  const sill = [5.0, 7.6, 10.2, 12.8];
  const H = 1.35;
  const m = (s, a, b) => s > 0 ? [C + a, C + b] : [C - b, C - a];
  const tonos = [
    // rows from bottom to top, columns A B C D
    [[CLA, CLA, CLA, CLA], [CLA, CLA, OSC, MED]],
    [[CLA, CLA, MED, MED], [CLA, CLA, MED, CLA]],
    [[CLA, MED, OSC, MED], [CLA, OSC, MED, OSC]],
    [[MED, OSC, MED, OSC], [CLA, OSC, OSC, MED]]
  ];
  const dintel = (a, b, y) => caja(a - 0.05, b + 0.05, y, y + 0.24, ZW - 0.07, ZW, 'ladrillo', BRD);

  for (const s of [1, -1]) {
    const k = s > 0 ? 0 : 1;
    for (let f = 0; f < 4; f++) {
      const y0 = sill[f], y1 = y0 + H, t = tonos[f][k];
      // column A
      let [a, b] = m(s, 0.42, 2.56);
      ventana('frente', a, b, y0, y1, ZW, {vidrio: t[0], marco: NEG, nx: 3});
      dintel(a, b, y1);
      // column B: stepped window, its lower pane alternates sides
      [a, b] = m(s, 3.05, 5.17);
      const izq = (f % 2 === 1) === (s > 0);
      const mid = 0.62 * (b - a);
      const la = izq ? a : b - mid, lb = izq ? a + mid : b;
      ventana('frente', la, lb, y0 - 0.28, y0 + 0.2, ZW, {vidrio: f === 0 ? OSC : t[1], marco: NEG, nx: 2});
      ventana('frente', a, b, y0 + 0.17, y1, ZW, {vidrio: t[1], marco: NEG, nx: 3});
      dintel(a, b, y1);
      // column C
      [a, b] = m(s, 5.6, 7.8);
      ventana('frente', a, b, y0, y1, ZW, {vidrio: t[2], marco: NEG, nx: 3});
      if (f === 0) {
        pano('frente', a + 0.1, a + 0.55, y0 + 0.08, y1 - 0.08, ZW - 0.03, 'liso', 0xc9cacb);
        pano('frente', b - 0.55, b - 0.1, y0 + 0.08, y1 - 0.08, ZW - 0.03, 'liso', 0xc9cacb);
      }
      if (f === 1) pano('frente', a + 0.1, b - 0.1, y0 + 0.7, y1 - 0.08, ZW - 0.03, 'liso', 0xbfc1c0);
      dintel(a, b, y1);
      // column D
      [a, b] = m(s, 9.88, 11.8);
      ventana('frente', a, b, y0, y1, ZW, {vidrio: t[3], marco: NEG, nx: 3});
      if (f === 0 && s > 0) {
        for (let q = 0; q < 5; q++)
          pano('frente', a + 0.08, b - 0.08, y0 + 0.12 + q * 0.24, y0 + 0.23 + q * 0.24, ZW - 0.03, 'liso', 0xd2d4d4);
      }
      dintel(a, b, y1);
    }

    // brick pilasters between columns
    let [a, b] = m(s, 2.66, 2.94);
    caja(a, b, 4.35, 15.55, 0.14, ZW, 'ladrillo', BR);
    [a, b] = m(s, 5.25, 5.5);
    caja(a, b, 4.35, 15.0, 0.18, ZW, 'ladrillo', BR);

    // tower: two brick piers and a concrete strip rising above the parapet
    [a, b] = m(s, 8.05, 8.36);
    const [c, d] = m(s, 9.36, 9.67);
    for (const [p, q] of [[a, b], [c, d]]) {
      caja(p, q, 4.75, 17.05, 0.0, ZW, 'ladrillo', BR);
      caja(p, q, 15.0, 17.05, ZW, 1.3, 'ladrillo', BR);
      caja(p - 0.06, q + 0.06, 16.98, 17.2, -0.06, 1.36, 'ladrillo', BRD);
      caja(p + 0.04, q - 0.04, 4.5, 4.75, 0.1, ZW, 'ladrillo', BRD);
    }
    const [e, g] = m(s, 8.36, 9.36);
    caja(e, g, 5.2, 16.6, 0.15, ZW, 'concreto', CON);
    caja(e, g, 15.0, 16.6, ZW, 1.2, 'concreto', CON);
    caja(e, g, 16.6, 16.72, 0.08, 1.25, 'ladrillo', BRD);
    for (let f = 0; f < 3; f++) {
      ventana('frente', e + 0.02, g - 0.02, sill[f] + 0.32, sill[f] + H, 0.15,
        {vidrio: f === 1 ? MED : OSC, marco: NEG, nx: 2});
    }
    caja(e + 0.1, e + 0.35, 4.72, 4.95, ZW - 0.05, ZW, 'liso', 0xb8b0a2);
    caja(e + 0.1, e + 0.35, 7.3, 7.52, 0.1, 0.15, 'liso', 0xa79f91);

    // copper-coloured downpipes
    const px = s > 0 ? C + 2.97 : C - 3.04;
    caja(px, px + 0.07, 4.3, 15.1, 0.2, ZW, 'metal', 0xa65b45);
    const pe = s > 0 ? X1 - 0.1 : X0 + 0.03;
    caja(pe, pe + 0.07, 4.3, 15.0, 0.2, ZW, 'metal', 0xa65b45);
  }

  // central concrete strip
  caja(C - 0.3, C + 0.3, 4.35, 15.75, 0.18, ZW, 'concreto', CON);
  caja(C - 0.36, C + 0.36, 15.75, 15.87, 0.14, ZW, 'ladrillo', BRD);

  // brick band over the ground floor
  caja(X0, X1, 4.0, 4.3, 0.14, ZW, 'ladrillo', BR2);
  caja(X0, X1, 4.3, 4.38, 0.08, ZW, 'ladrillo', BRD);

  // ---------- GROUND FLOOR ----------
  // garage: two slatted gates
  const gm = (GA + GB) / 2;
  pano('frente', GA, GB, 0, 3.45, 1.38, 'liso', 0x2a1a1a);
  for (const [a, b] of [[GA, gm - 0.12], [gm + 0.12, GB]]) {
    caja(a, b, 0.08, 0.22, 1.2, 1.4, 'metal', 0x46292a);
    caja(a, b, 3.25, 3.45, 1.2, 1.4, 'metal', 0x46292a);
    caja(a, b, 1.7, 1.8, 1.24, 1.4, 'metal', 0x46292a);
    const n = 15, w = (b - a) / n;
    for (let i = 0; i < n; i++)
      caja(a + i * w + 0.03, a + (i + 0.62) * w, 0.05, 3.4, 1.17, 1.3, 'metal', 0x563234);
    caja((a + b) / 2 - 0.35, (a + b) / 2 + 0.35, 1.85, 2.2, 1.14, 1.2, 'liso', 0xdedbd3);
  }
  caja(gm - 0.12, gm + 0.12, 0, 3.45, 1.0, 1.4, 'ladrillo', BR2);

  // framed ground-floor windows with wide central pane
  const vit = (a, b, y0, y1) => {
    ventana('frente', a, b, y0, y1, ZG, {vidrio: 0x3b4a4b, marco: MAR, grosor: 0.08});
    const w = b - a, yh = y0 + (y1 - y0) * 0.2;
    for (const r of [0.2, 0.8])
      caja(a + w * r - 0.03, a + w * r + 0.03, yh, y1 - 0.05, ZG - 0.06, ZG, 'metal', 0x5b4632);
    caja(a + 0.05, b - 0.05, yh - 0.03, yh + 0.03, ZG - 0.06, ZG, 'metal', MAR);
    caja(a - 0.05, b + 0.05, y0 - 0.2, y0, ZG - 0.07, ZG, 'ladrillo', BRD);
  };
  vit(C + 5.3, C + 7.5, 2.0, 3.75);
  vit(C + 8.75, C + 10.9, 2.0, 3.75);
  ventana('frente', C - 4.2, C - 2.2, 2.3, 3.7, ZG, {vidrio: MED, marco: NEG, nx: 3});
  ventana('frente', C + 3.9, C + 4.4, 3.2, 3.72, ZG, {vidrio: OSC, marco: MAR});

  // hanging brick piers under the overhang
  for (const [a, b] of [[C + 7.72, C + 8.5], [C + 11.4, X1]]) {
    caja(a, b, 2.65, 4.0, ZW, ZG, 'ladrillo', BR2);
    caja(a + 0.08, b - 0.08, 2.45, 2.65, ZW + 0.1, ZG, 'ladrillo', BRD);
    for (let i = 0; i < 6; i++)
      caja(a, b, 2.75 + i * 0.2, 2.82 + i * 0.2, ZW - 0.03, ZW, 'ladrillo', BRD);
  }

  // dark basement ventilation slots and low planter
  for (const [a, b] of [[C + 3.3, C + 7.4], [C + 8.6, C + 11.5]]) {
    pano('frente', a, b, 0.98, 1.16, ZG - 0.015, 'liso', 0x141212);
    caja(a, b, 1.16, 1.24, ZG - 0.06, ZG, 'ladrillo', BRD);
  }
  caja(C + 3.1, X1, 0, 0.5, 0.1, ZG, 'ladrillo', BR2);
  caja(C + 3.2, X1 - 0.1, 0.5, 0.78, 0.18, ZG, 'liso', 0x5d6b2c);

  // building name
  aviso('frente', C - 2.0, C + 0.95, 2.62, 2.92, ZG - 0.015, 'EDIFICIO TORRES DE', {fondo: BR2, tinta: 0xc9a045});
  aviso('frente', C - 2.0, C + 0.3, 2.3, 2.6, ZG - 0.015, 'PALOBLANCO', {fondo: BR2, tinta: 0xc9a045});

  // wall lamps
  for (const x of [C + 3.2, C + 11.2]) {
    caja(x, x + 0.08, 2.4, 3.2, ZG - 0.12, ZG, 'metal', NEG);
  }

  // entrance: stair, door, handrail
  for (let i = 0; i < 7; i++)
    caja(EA, EB, 0, 0.2 * (i + 1), -0.5 + i * 0.3, 2.8, 'concreto', i % 2 ? 0x8b7a6c : 0x827164);
  caja(EA - 0.2, EA, 0, 0.75, -0.5, ZG, 'ladrillo', BR2);
  caja(EB, EB + 0.2, 0, 0.75, -0.5, ZG, 'ladrillo', BR2);
  ventana('frente', EA + 0.12, EB - 0.12, 1.4, 3.65, 2.8, {vidrio: 0x23282b, marco: 0x2b211c, nx: 2});
  baranda('der', ZG, 2.7, 1.4, EA + 0.05, {alto: 0.9, color: NEG, cada: 0.4});

  // concrete canopy with two arches
  const K0 = C - 0.5, P = 0.25, W = 1.35, K1 = K0 + 3 * P + 2 * W;
  caja(K0, K1, 3.95, 4.6, -0.7, ZW, 'concreto', CON2);
  caja(K0, K1, 3.95, 4.0, ZW, ZG, 'concreto', CON2);
  caja(K0 - 0.05, K1 + 0.05, 4.6, 4.68, -0.76, ZW, 'concreto', CON);
  for (let i = 0; i < 3; i++) {
    const x = K0 + i * (P + W);
    caja(x, x + P, 3.15, 3.95, -0.7, i === 1 ? -0.35 : ZG, 'concreto', CON2);
  }
  for (let j = 0; j < 2; j++) {
    const x = K0 + P + j * (P + W), n = 12;
    const ya = (t) => 3.2 + 0.62 * Math.sqrt(Math.max(0, 1 - (2 * t - 1) * (2 * t - 1)));
    for (let i = 0; i < n; i++) {
      const t0 = i / n, t1 = (i + 1) / n;
      const a = x + W * t0, b = x + W * t1, y0 = ya(t0), y1 = ya(t1);
      cuad([a, y0, -0.7], [b, y1, -0.7], [b, 3.95, -0.7], [a, 3.95, -0.7], 'concreto', CON2);
      cuad([a, y0, -0.35], [b, y1, -0.35], [b, 3.95, -0.35], [a, 3.95, -0.35], 'concreto', CON);
      cuad([a, y0, -0.7], [b, y1, -0.7], [b, y1, -0.35], [a, y0, -0.35], 'concreto', CON);
    }
  }

  // ---------- SIDES: party walls with exposed concrete frame ----------
  for (const [cara, p] of [['izq', X0 - 0.015], ['der', X1 + 0.015]]) {
    for (const [z0, z1] of [[0.8, 10.5], [14.6, 23.0]]) {
      for (let f = 0; f < 5; f++) {
        const y = 4.1 + f * 2.6;
        pano(cara, z0, z1, y, y + 0.3, p, 'concreto', CON);
      }
      for (const z of [z0 + 0.4, (z0 + z1) / 2, z1 - 0.75])
        pano(cara, z, z + 0.35, 0, 14.5, p, 'concreto', CON);
    }
  }

  // light wells
  for (let f = 0; f < 5; f++) {
    const y0 = f === 0 ? 1.8 : sill[f - 1], y1 = y0 + 1.3;
    ventana('izq', 11.4, 13.6, y0, y1, 3.8, {vidrio: OSC, marco: NEG, nx: 2});
    ventana('der', 11.4, 13.6, y0, y1, 20.2, {vidrio: OSC, marco: NEG, nx: 2});
    for (const [a, b] of [[1.2, 2.8], [21.3, 22.9]]) {
      ventana('fondo', a, b, y0, y1, 10.5, {vidrio: MED, marco: NEG, nx: 2});
      ventana('frente', a, b, y0, y1, 14.6, {vidrio: MED, marco: NEG, nx: 2});
    }
  }

  // ---------- BACK ----------
  for (let f = 0; f < 5; f++) {
    const y0 = f === 0 ? 1.8 : sill[f - 1];
    rejilla(X0 + 0.3, X1 - 0.3, y0, y0 + 1.35, 8, 1, (a, b, c, d, i) => {
      ventana('fondo', a, b, c, d, 23.0, {vidrio: (i + f) % 3 === 0 ? CLA : ((i + f) % 3 === 1 ? OSC : MED), marco: NEG, nx: 3});
    }, {margenX: 0.35, margenY: 0});
    if (f > 0) pano('fondo', X0, X1, y0 - 0.9, y0 - 0.65, 23.02, 'concreto', CON);
  }
  for (const x of [C - 6, C, C + 6])
    caja(x - 0.18, x + 0.18, 0, 15.0, 23.0, 23.08, 'ladrillo', BR2);
}
