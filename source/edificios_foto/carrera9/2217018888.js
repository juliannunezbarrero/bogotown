export const medidas = { ancho: 8.5, fondo: 11.0, alto: 10.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 8.5;
  const VERDE = 0x7d882f, VERDE_OSC = 0x43592c, NARANJA = 0xb66a4a, TEJA = 0x8b503b;
  const LADR = 0xa87a5e, CONC = 0x918c83, MARCO = 0x5d5c57, BLANCO = 0xd8d8d2;

  // Oblique facades: "o" is the offset from the lot line towards the inside
  const F = x => 1.2 * x / W;
  const B = x => 10.6 + 0.4 * x / W;
  function plano(L, s){
    const P = (x, y, o) => [x, y, L(x) + s * o];
    const q = (x0, x1, y0, y1, o, m, c) =>
      cuad(P(x0, y0, o), P(x1, y0, o), P(x1, y1, o), P(x0, y1, o), m, c);
    const b = (x0, x1, y0, y1, o0, o1, m, c) => {
      q(x0, x1, y0, y1, o0, m, c);
      cuad(P(x0, y1, o0), P(x1, y1, o0), P(x1, y1, o1), P(x0, y1, o1), m, c);
      cuad(P(x0, y0, o0), P(x1, y0, o0), P(x1, y0, o1), P(x0, y0, o1), m, c);
      cuad(P(x0, y0, o0), P(x0, y0, o1), P(x0, y1, o1), P(x0, y1, o0), m, c);
      cuad(P(x1, y0, o0), P(x1, y0, o1), P(x1, y1, o1), P(x1, y1, o0), m, c);
    };
    // wall with real openings and reveals; holes = [x0, x1, y0, y1]
    const muro = (x0, x1, y0, y1, o, holes, d, m, c) => {
      let x = x0;
      for (const h of holes) {
        if (h[0] > x) q(x, h[0], y0, y1, o, m, c);
        if (h[2] > y0) q(h[0], h[1], y0, h[2], o, m, c);
        if (h[3] < y1) q(h[0], h[1], h[3], y1, o, m, c);
        for (const e of [h[0], h[1]])
          cuad(P(e, h[2], o), P(e, h[2], o + d), P(e, h[3], o + d), P(e, h[3], o), m, c);
        for (const e of [h[2], h[3]])
          cuad(P(h[0], e, o), P(h[1], e, o), P(h[1], e, o + d), P(h[0], e, o + d), m, c);
        x = h[1];
      }
      if (x < x1) q(x, x1, y0, y1, o, m, c);
    };
    const vent = (x0, x1, y0, y1, o, cols, marco) => {
      const n = cols.length, g = 0.06, w = (x1 - x0) / n;
      for (let i = 0; i < n; i++)
        q(x0 + i * w, x0 + (i + 1) * w, y0, y1, o + 0.12, 'vidrio', cols[i]);
      b(x0, x1, y0, y0 + g, o - 0.03, o + 0.12, 'metal', marco);
      b(x0, x1, y1 - g, y1, o - 0.03, o + 0.12, 'metal', marco);
      b(x0, x0 + g, y0, y1, o - 0.03, o + 0.12, 'metal', marco);
      b(x1 - g, x1, y0, y1, o - 0.03, o + 0.12, 'metal', marco);
      for (let i = 1; i < n; i++)
        b(x0 + i * w - 0.025, x0 + i * w + 0.025, y0, y1, o + 0.03, o + 0.12, 'metal', marco);
    };
    const trazo = (ax, ay, bx, by, t, o, m, c) => {
      const l = Math.sqrt((bx - ax) * (bx - ax) + (by - ay) * (by - ay));
      const ux = (bx - ax) / l * t / 2, uy = (by - ay) / l * t / 2;
      cuad(P(ax - ux - uy, ay - uy + ux, o), P(bx + ux - uy, by + uy + ux, o),
           P(bx + ux + uy, by + uy - ux, o), P(ax - ux + uy, ay - uy - ux, o), m, c);
    };
    return { P, q, b, muro, vent, trazo };
  }
  const f = plano(F, 1), t = plano(B, -1);

  // Lettering that follows the oblique facade
  const LETRAS = {
    A: [[0,0,.5,1],[.5,1,1,0],[.2,.38,.8,.38]],
    B: [[0,0,0,1],[0,1,.9,1],[0,.5,.9,.5],[0,0,.9,0],[1,.08,1,.92]],
    D: [[0,0,0,1],[0,1,.6,1],[.6,1,1,.7],[1,.7,1,.3],[1,.3,.6,0],[.6,0,0,0]],
    E: [[0,0,0,1],[0,1,1,1],[0,.5,.8,.5],[0,0,1,0]],
    F: [[0,0,0,1],[0,1,1,1],[0,.5,.8,.5]],
    I: [[.5,0,.5,1]],
    N: [[0,0,0,1],[0,1,1,0],[1,0,1,1]],
    O: [[0,0,0,1],[0,1,1,1],[1,1,1,0],[1,0,0,0]],
    R: [[0,0,0,1],[0,1,1,1],[1,1,1,.5],[1,.5,0,.5],[.4,.5,1,0]],
    S: [[1,1,0,1],[0,1,0,.5],[0,.5,1,.5],[1,.5,1,0],[1,0,0,0]],
    T: [[.5,0,.5,1],[0,1,1,1]],
    V: [[0,1,.5,0],[.5,0,1,1]],
    '0': [[0,0,0,1],[0,1,1,1],[1,1,1,0],[1,0,0,0]],
    '1': [[.5,0,.5,1]],
    '2': [[0,1,1,1],[1,1,1,.5],[1,.5,0,.5],[0,.5,0,0],[0,0,1,0]],
    '3': [[0,1,1,1],[1,1,1,0],[0,.5,1,.5],[0,0,1,0]],
    '4': [[0,1,0,.5],[0,.5,1,.5],[1,1,1,0]],
    '5': [[1,1,0,1],[0,1,0,.5],[0,.5,1,.5],[1,.5,1,0],[1,0,0,0]]
  };
  function texto(s, x0, x1, y0, y1, o, g, c){
    const paso = (x1 - x0) / s.length, w = paso * 0.62;
    for (let i = 0; i < s.length; i++) {
      const L = LETRAS[s[i]];
      if (!L) continue;
      const x = x0 + i * paso + (paso - w) / 2;
      for (const k of L)
        f.trazo(x + k[0] * w, y0 + k[1] * (y1 - y0), x + k[2] * w, y0 + k[3] * (y1 - y0), g, o, 'liso', c);
    }
  }

  // ---------- Core and party walls ----------
  caja(0.2, 8.3, 0, 10.4, 2.5, 10.3, 'concreto', CONC);
  pano('izq', 0.15, 10.5, 2.75, 10.7, 0.04, 'ladrillo', LADR);
  pano('izq', 0.6, 10.5, 0, 2.75, 0.04, 'ladrillo', LADR);
  pano('der', 1.35, 10.88, 2.75, 10.7, 8.46, 'ladrillo', LADR);
  pano('der', 1.8, 10.88, 0, 2.75, 8.46, 'ladrillo', LADR);
  // exposed concrete frame on both sides
  for (const lado of [0, 1]) {
    const xa = lado ? 8.4 : 0, xb = lado ? 8.5 : 0.1;
    const z0 = lado ? 1.36 : 0.16, z1 = lado ? 10.88 : 10.48;
    caja(xa, xb, 2.75, 10.7, z0, z0 + 0.3, 'concreto', CONC);
    caja(xa, xb, 0, 2.75, z0 + 0.46, z0 + 0.76, 'concreto', CONC);
    caja(xa, xb, 0, 10.7, z1 - 0.3, z1, 'concreto', CONC);
    for (const z of [3.9, 7.2]) caja(xa, xb, 0, 10.7, z, z + 0.28, 'concreto', CONC);
    for (const y of [2.8, 5.25, 7.75, 10.2])
      caja(xa, xb, y, y + 0.28, z0, z1, 'concreto', CONC);
    caja(lado ? 8.34 : 0, lado ? 8.5 : 0.16, 10.6, 10.75, z0, z1, 'concreto', 0x7d7972);
  }

  // ---------- Roof ----------
  cuad(f.P(0, 10.42, 0.15), f.P(W, 10.42, 0.15), t.P(W, 10.42, 0.1), t.P(0, 10.42, 0.1), 'concreto', 0x8a867e);

  // ---------- Main facade, upper floors ----------
  const CORT = 0xb5b5b0, CORT2 = 0x9fa3a3, OSC = 0x3b444b;
  const pisos = [
    { a: 2.75, b: 5.25, y0: 3.78, y1: 5.12, izq: [CORT2, CORT, CORT, CORT], der: [OSC, CORT2, CORT] },
    { a: 5.25, b: 7.75, y0: 6.22, y1: 7.62, izq: [CORT2, CORT, CORT, CORT2], der: [OSC, CORT, OSC] },
    { a: 7.75, b: 10.42, y0: 8.75, y1: 10.15, izq: [CORT2, CORT, OSC, CORT], der: [OSC, CORT, CORT2] }
  ];
  pisos.forEach((p, i) => {
    f.muro(0, W, p.a, p.b, 0.15, [[0.6, 3.15, p.y0, p.y1], [5.4, 7.6, p.y0, p.y1]], 0.12, 'liso', VERDE);
    f.vent(0.6, 3.15, p.y0, p.y1, 0.15, p.izq, MARCO);
    f.vent(5.4, 7.6, p.y0, p.y1, 0.15, p.der, MARCO);
    if (i === 0) f.q(0.66, 3.09, p.y0 + 0.06, p.y0 + 0.4, 0.255, 'vidrio', 0x7f9c6c);
  });
  // floor soffit over the recessed ground floor
  cuad(f.P(0, 2.75, 0), f.P(W, 2.75, 0), f.P(W, 2.75, 0.62), f.P(0, 2.75, 0.62), 'liso', NARANJA);
  // terracotta bands and cornice
  f.b(0, W, 2.75, 3.2, 0.03, 0.16, 'liso', NARANJA);
  f.b(0, W, 5.2, 5.58, 0.03, 0.16, 'liso', NARANJA);
  f.b(0, W, 7.7, 8.1, 0.03, 0.16, 'liso', NARANJA);
  f.b(0, W, 10.3, 10.82, 0.03, 0.32, 'liso', NARANJA);
  f.b(0, W, 10.82, 10.9, 0, 0.36, 'liso', TEJA);

  // ---------- Ground floor ----------
  f.muro(0, W, 0, 2.75, 0.6,
    [[0.5, 3.85, 0, 2.4], [5.4, 6.15, 0, 2.25], [6.35, 8.25, 0, 2.45]], 0.5, 'liso', VERDE_OSC);

  // Hardware store
  f.q(0.5, 3.85, 0, 2.4, 1.08, 'liso', 0x2b2c29);
  f.vent(0.5, 1.6, 0.8, 2.4, 0.66, [0x59646a, 0x6a7476], BLANCO);
  f.b(0.5, 1.6, 0, 0.8, 0.66, 1.08, 'liso', VERDE_OSC);
  for (let i = 1; i < 9; i++)
    f.b(0.5 + i * 0.122 - 0.008, 0.5 + i * 0.122 + 0.008, 0.8, 2.4, 0.62, 0.65, 'metal', BLANCO);
  const prod = [0xc9b23a, 0xb5482f, 0x3f6f9c, 0xd5d2c4, 0x4c8a50, 0xd08a2e, 0x8b8f92];
  for (let j = 0; j < 5; j++) {
    const y = 0.3 + j * 0.4;
    f.b(1.62, 2.7, y, y + 0.03, 0.85, 1.08, 'metal', 0x8b8c88);
    for (let i = 0; i < 6; i++) {
      const x = 1.66 + i * 0.17;
      f.b(x, x + 0.13, y + 0.03, y + 0.17 + ((i * 3 + j) % 4) * 0.04, 0.9, 1.08, 'liso', prod[(i * 2 + j * 3) % 7]);
    }
  }
  f.b(2.85, 3.8, 0, 0.35, 0.75, 1.08, 'liso', BLANCO);
  f.vent(2.85, 3.8, 0.35, 1.35, 0.75, [0x7d8b90, 0x8c989a], BLANCO);
  f.b(2.95, 3.7, 1.35, 1.55, 0.82, 1.08, 'liso', 0xc7a63a);
  // LED sign
  f.b(2.1, 3.6, 2.12, 2.36, 0.64, 1.08, 'liso', 0x17191a);
  texto('ABIERTO', 2.18, 3.52, 2.17, 2.31, 0.625, 0.025, 0x35d06a);

  // White door leaf with yellow panel
  f.b(3.88, 4.72, 0.05, 2.42, 0.5, 0.61, 'metal', BLANCO);
  f.q(3.97, 4.63, 1.08, 2.33, 0.485, 'liso', 0xd99a25);
  f.q(3.97, 4.63, 0.15, 0.98, 0.485, 'liso', 0xc3c4be);

  // Grey metal entrance door with diamond grille
  f.q(5.4, 6.15, 0, 2.25, 0.74, 'metal', 0x77756f);
  f.b(5.4, 5.47, 0, 2.25, 0.6, 0.74, 'metal', 0x8a8780);
  f.b(6.08, 6.15, 0, 2.25, 0.6, 0.74, 'metal', 0x8a8780);
  f.b(5.4, 6.15, 2.17, 2.25, 0.6, 0.74, 'metal', 0x8a8780);
  f.q(5.55, 6.0, 1.1, 2.08, 0.725, 'vidrio', 0x454b4d);
  for (let j = 0; j < 4; j++) {
    const y = 1.1 + j * 0.245;
    for (let i = 0; i < 2; i++) {
      const x = 5.55 + i * 0.225;
      f.trazo(x, y, x + 0.225, y + 0.245, 0.018, 0.705, 'metal', 0xa09d95);
      f.trazo(x + 0.225, y, x, y + 0.245, 0.018, 0.705, 'metal', 0xa09d95);
    }
  }
  for (let i = 0; i < 4; i++)
    f.b(5.54 + i * 0.12, 5.6 + i * 0.12, 0.15, 1.0, 0.71, 0.74, 'metal', 0x8a8780);
  f.b(5.98, 6.03, 0.98, 1.1, 0.67, 0.74, 'metal', 0x2f2f2d);
  f.b(5.62, 5.94, 2.4, 2.54, 0.57, 0.61, 'liso', 0xc9c9c0);
  f.b(5.35, 6.2, 0, 0.08, 0.5, 0.74, 'concreto', 0x85817a);

  // Framing and glass shop
  f.q(6.35, 8.25, 0, 2.45, 1.08, 'liso', 0x2a2b2a);
  f.b(6.35, 7.2, 0.05, 2.4, 0.56, 0.68, 'metal', BLANCO);
  f.q(6.42, 7.13, 0.15, 2.32, 0.545, 'liso', 0x1c1c1c);
  const molduras = [0xb08a4a, 0x7a3b28, 0xd4cfc0, 0x2f3f55, 0xc0a060, 0x8c8c88, 0x5a3a24];
  for (let c = 0; c < 3; c++) {
    for (let r = 0; r < 12; r++) {
      const x = 6.46 + c * 0.22, y = 0.32 + r * 0.16, k = molduras[(r * 2 + c * 3) % 7];
      f.trazo(x + 0.02, y, x + 0.1, y + 0.08, 0.055, 0.525, 'liso', k);
      f.trazo(x + 0.1, y + 0.08, x + 0.18, y, 0.055, 0.52, 'liso', k);
    }
  }
  f.vent(7.25, 8.2, 0.5, 2.4, 0.78, [0x59666b, 0x707c80], BLANCO);
  f.b(7.25, 8.2, 0, 0.5, 0.78, 1.08, 'metal', 0xa9aaa5);

  // ---------- Signs ----------
  f.b(0.55, 3.78, 2.72, 3.74, -0.02, 0.16, 'liso', 0xe3d985);
  f.q(0.55, 3.78, 2.72, 2.88, -0.032, 'liso', 0x2f7d9e);
  texto('FERRETERIA', 1.4, 3.72, 3.4, 3.65, -0.036, 0.055, 0x23241f);
  texto('NORTE', 1.45, 3.0, 3.13, 3.32, -0.036, 0.045, 0xd48c1c);
  texto('5053412', 2.2, 3.68, 2.93, 3.07, -0.036, 0.03, 0x23241f);
  // tool logo
  f.trazo(0.72, 3.12, 1.25, 3.12, 0.1, -0.036, 'liso', 0x23241f);
  f.trazo(0.82, 3.2, 0.98, 3.56, 0.09, -0.036, 'liso', 0x23241f);
  f.trazo(0.76, 3.56, 1.08, 3.62, 0.07, -0.036, 'liso', 0x23241f);
  f.trazo(1.02, 3.2, 1.22, 3.36, 0.08, -0.036, 'liso', 0xd48c1c);

  f.b(6.15, 8.35, 2.72, 3.74, -0.02, 0.16, 'liso', 0x17191c);
  for (let i = 0; i < 4; i++)
    f.q(6.3 + i * 0.12, 6.39 + i * 0.12, 3.3, 3.45 + [0.05, 0.2, 0.13, 0.02][i], -0.034, 'liso', 0xd9b23a);
  texto('DIVISIONES', 6.85, 8.28, 3.42, 3.6, -0.036, 0.032, 0xd9b23a);
  texto('VENTANAS', 6.9, 8.2, 3.16, 3.31, -0.036, 0.026, 0xe8e8e4);
  f.q(6.3, 8.2, 2.82, 3.03, -0.034, 'liso', 0x2c69a8);

  // ---------- Back facade (inferred) ----------
  t.muro(0, W, 0, 2.75, 0.1, [[1.2, 2.1, 0, 2.15], [5.2, 6.8, 1.0, 2.2]], 0.12, 'ladrillo', LADR);
  t.q(1.2, 2.1, 0, 2.15, 0.21, 'metal', 0x6f706c);
  t.vent(5.2, 6.8, 1.0, 2.2, 0.1, [OSC, CORT2], MARCO);
  pisos.forEach(p => {
    t.muro(0, W, p.a, p.b, 0.1, [[1.2, 2.8, p.y0, p.y1], [5.2, 6.8, p.y0, p.y1]], 0.12, 'ladrillo', LADR);
    t.vent(1.2, 2.8, p.y0, p.y1, 0.1, [CORT2, OSC], MARCO);
    t.vent(5.2, 6.8, p.y0, p.y1, 0.1, [OSC, CORT], MARCO);
    t.b(0, W, p.a, p.a + 0.28, 0.04, 0.12, 'concreto', CONC);
  });
  t.b(0, W, 10.4, 10.75, 0.04, 0.24, 'concreto', CONC);
}
