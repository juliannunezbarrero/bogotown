export const medidas = { ancho: 10.8, fondo: 18.6, alto: 10.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // The facade is oblique: s = metres along it, d = metres outwards from it
  const L = 11.44, ux = 10.6 / L, uz = 4.3 / L;
  const P = (s, y, d) => [s * ux + d * uz, y, s * uz - d * ux];
  const CREMA = 0xc4baa6, CREMA2 = 0xd0c6ae, MARRON = 0x4a3730, GRIS = 0x55534f;
  const VID = 0x39434a, OLIVA = 0x857b5e, ORO = 0x82744a, NARANJA = 0xd9961f;

  const cara = (s0, s1, y0, y1, d, m, c) =>
    cuad(P(s0, y0, d), P(s1, y0, d), P(s1, y1, d), P(s0, y1, d), m, c);
  const obox = (s0, s1, y0, y1, d0, d1, m, c) => {
    cara(s0, s1, y0, y1, d1, m, c);
    cuad(P(s0, y1, d0), P(s1, y1, d0), P(s1, y1, d1), P(s0, y1, d1), m, c);
    cuad(P(s0, y0, d0), P(s1, y0, d0), P(s1, y0, d1), P(s0, y0, d1), m, c);
    cuad(P(s0, y0, d0), P(s0, y0, d1), P(s0, y1, d1), P(s0, y1, d0), m, c);
    cuad(P(s1, y0, d0), P(s1, y0, d1), P(s1, y1, d1), P(s1, y1, d0), m, c);
  };
  // wall with openings [s0, s1, y0, y1], ordered from left to right
  const muro = (s0, s1, y0, y1, d, huecos, c) => {
    let s = s0;
    for (const h of huecos) {
      cara(s, h[0], y0, y1, d, 'concreto', c);
      if (h[2] > y0 + 0.001) cara(h[0], h[1], y0, h[2], d, 'concreto', c);
      if (h[3] < y1 - 0.001) cara(h[0], h[1], h[3], y1, d, 'concreto', c);
      s = h[1];
    }
    cara(s, s1, y0, y1, d, 'concreto', c);
  };
  const marco = (h, w, d0, d1, c, abajo) => {
    obox(h[0], h[0] + w, h[2], h[3], d0, d1, 'liso', c);
    obox(h[1] - w, h[1], h[2], h[3], d0, d1, 'liso', c);
    obox(h[0] + w, h[1] - w, h[3] - w, h[3], d0, d1, 'liso', c);
    if (abajo) obox(h[0] + w, h[1] - w, h[2], h[2] + w, d0, d1, 'liso', c);
  };
  const vent = (h, chica) => {
    cara(h[0], h[1], h[2], h[3], -0.1, 'vidrio', VID);
    marco(h, 0.09, -0.12, 0.06, MARRON, true);
    if (chica) return;
    const a = h[0] + 0.09, b = h[1] - 0.09, y0 = h[2] + 0.09, y1 = h[3] - 0.09;
    const w = b - a, yb = y0 + (y1 - y0) * 0.25;
    obox(a, b, yb - 0.02, yb + 0.02, -0.1, -0.05, 'metal', ORO);
    for (const f of [0.27, 0.73])
      obox(a + w * f - 0.02, a + w * f + 0.02, y0, y1, -0.1, -0.05, 'metal', ORO);
    obox(a + w * 0.5 - 0.015, a + w * 0.5 + 0.015, yb, y1, -0.1, -0.06, 'metal', ORO);
  };
  // lettering following the oblique facade, one small panel per letter
  const letras = (t, s0, s1, y0, y1, d, fondo, tinta) => {
    const w = (s1 - s0) / t.length;
    for (let i = 0; i < t.length; i++) {
      if (t[i] === ' ') continue;
      const a = P(s0 + i * w, y0, d), b = P(s0 + (i + 1) * w, y0, d);
      aviso('frente', a[0], b[0], y0, y1, a[2], t[i], { fondo: fondo, tinta: tinta });
    }
  };

  // ---------- massing ----------
  caja(0.05, 10.55, 0, 8.3, 5.2, 18.5, 'concreto', CREMA);
  cuad([0, 0, 0], [0, 0, 18.5], [0, 8.6, 18.5], [0, 8.6, 0], 'concreto', 0xb5a98f);
  cuad([10.6, 0, 4.3], [10.8, 0, 18.5], [10.8, 8.6, 18.5], [10.6, 8.6, 4.3], 'concreto', GRIS);
  pano('fondo', 0, 10.8, 0, 8.6, 18.51, 'concreto', CREMA);
  cuad([0, 8.35, 0], [10.6, 8.35, 4.3], [10.8, 8.35, 18.5], [0, 8.35, 18.5], 'concreto', 0x77736c);
  // parapets
  caja(0, 0.15, 8.3, 8.6, 0.1, 18.5, 'concreto', 0x8d8578);
  caja(10.45, 10.6, 8.3, 8.6, 4.5, 18.5, 'concreto', GRIS);
  caja(0.15, 10.75, 8.3, 8.6, 18.35, 18.5, 'concreto', 0x8d8578);
  obox(0.1, 11.4, 8.3, 8.6, -0.18, 0, 'concreto', MARRON);

  // ---------- upper floors ----------
  const p3 = [[1.22, 2.95, 6.36, 7.98], [5.36, 6.98, 6.36, 7.98], [8.5, 10.16, 6.36, 7.98]];
  const p2 = [[1.22, 2.95, 3.6, 5.3], [4.1, 5.0, 4.77, 5.3], [5.34, 6.96, 3.6, 5.3], [8.5, 10.08, 3.6, 5.3]];
  muro(0, L, 5.5, 8.6, 0, p3, CREMA);
  muro(0, L, 2.42, 5.5, 0, p2, CREMA2);
  p3.forEach(h => vent(h, false));
  p2.forEach((h, i) => vent(h, i === 1));
  obox(0, L, 8.36, 8.6, 0, 0.09, 'liso', MARRON);
  obox(0, L, 5.33, 5.66, 0, 0.1, 'liso', MARRON);
  obox(0, L, 2.4, 2.65, 0, 0.1, 'liso', MARRON);
  obox(11.29, L, 2.65, 8.36, 0, 0.04, 'liso', MARRON);
  // underside of the overhang
  cuad(P(0.14, 2.42, -0.32), P(11.56, 2.42, -0.32), P(L, 2.42, 0), P(0, 2.42, 0), 'liso', 0x3b302b);
  // "for rent" phone notices in the windows
  for (const s of [1.62, 5.72]) {
    obox(s, s + 0.86, 3.95, 4.5, -0.1, -0.03, 'liso', 0xe6e6e2);
    letras('315672796', s + 0.03, s + 0.83, 4.02, 4.3, -0.02, 0xe6e6e2, 0x222222);
  }

  // ---------- ground floor, recessed below the overhang ----------
  const G = -0.3;
  const garaje = [1.0, 3.84, 0, 2.38], puerta = [4.06, 5.18, 0, 2.38];
  const naranja = [6.5, 7.72, 0, 2.38], local = [8.72, 10.86, 0, 2.38];
  muro(0.13, 11.56, 0, 2.42, G, [garaje, puerta, naranja, local], CREMA2);
  [garaje, puerta, naranja, local].forEach(h => marco(h, 0.09, G - 0.12, G + 0.05, MARRON, false));
  obox(0.33, 0.5, 0, 2.42, G, G + 0.05, 'liso', MARRON);
  obox(11.3, 11.5, 0, 2.42, G, G + 0.04, 'liso', MARRON);

  // olive metal doors with panels and small upper panes
  const hojas = (h, n) => {
    const a = h[0] + 0.09, b = h[1] - 0.09, w = (b - a) / n;
    cara(a, b, 0, 2.29, G - 0.1, 'liso', OLIVA);
    for (let i = 0; i < n; i++) {
      const s = a + i * w;
      if (i > 0) obox(s - 0.015, s + 0.015, 0.03, 2.27, G - 0.1, G - 0.05, 'liso', 0x5d553f);
      for (let k = 0; k < 2; k++) {
        const q0 = s + 0.05 + k * (w / 2 - 0.015), q1 = q0 + w / 2 - 0.09;
        for (let j = 0; j < 4; j++) {
          const y = 0.12 + j * 0.42;
          obox(q0, q1, y, y + 0.34, G - 0.1, G - 0.07, 'liso', 0x958b6c);
        }
        obox(q0, q1, 1.82, 2.2, G - 0.1, G - 0.075, 'liso', 0x625a43);
        cara(q0 + 0.03, q1 - 0.03, 1.86, 2.16, G - 0.07, 'vidrio', 0x59615c);
      }
    }
  };
  hojas(garaje, 4);
  hojas(puerta, 2);

  // orange door with its graffiti
  cara(6.59, 7.63, 0, 2.29, G - 0.1, 'liso', NARANJA);
  obox(7.1, 7.13, 0.02, 2.27, G - 0.1, G - 0.06, 'liso', 0x9b6512);
  for (const s of [6.63, 7.17]) for (const y of [0.1, 0.83, 1.56])
    obox(s, s + 0.42, y, y + 0.65, G - 0.1, G - 0.08, 'liso', 0xe0a02b);
  obox(7.16, 7.2, 1.0, 1.15, G - 0.1, G - 0.04, 'metal', 0x4b4030);
  const trazo = (s0, y0, s1, y1) => cuad(P(s0, y0, G - 0.055), P(s0 + 0.045, y0, G - 0.055),
    P(s1 + 0.045, y1, G - 0.055), P(s1, y1, G - 0.055), 'liso', 0x1c1916);
  [[6.68, 2.12, 6.98, 1.98], [6.98, 1.98, 6.68, 1.78], [6.68, 1.78, 7.0, 1.66], [6.7, 1.62, 6.96, 1.5],
   [6.96, 1.5, 6.7, 1.34], [6.7, 1.34, 7.0, 1.24], [6.82, 2.15, 6.84, 1.2], [6.84, 1.2, 6.92, 0.45],
   [6.98, 1.24, 6.9, 0.8]].forEach(t => trazo(t[0], t[1], t[2], t[3]));

  // hardware shop: deep opening, grille and rolled-up shutter
  const B = -0.8;
  cara(8.72, 10.86, 0, 2.4, B, 'liso', 0x2b2823);
  for (const s of [8.72, 10.86])
    cuad(P(s, 0, B), P(s, 0, G), P(s, 2.4, G), P(s, 2.4, B), 'liso', 0x5a5042);
  cuad(P(8.72, 0.02, B), P(10.86, 0.02, B), P(10.86, 0.02, G), P(8.72, 0.02, G), 'concreto', 0x6e6a63);
  obox(8.81, 10.77, 2.05, 2.29, B, G - 0.02, 'metal', 0xb98a35);
  for (let i = 0; i < 4; i++)
    obox(8.81, 10.77, 2.08 + i * 0.05, 2.095 + i * 0.05, G - 0.02, G - 0.005, 'metal', 0x7d5b22);
  obox(8.95, 9.25, 0.02, 1.0, B, -0.62, 'liso', 0x8f8d86);
  obox(9.32, 9.62, 0.02, 1.65, B, -0.6, 'liso', 0xa98257);
  obox(9.66, 9.95, 0.02, 1.5, B, -0.62, 'liso', 0x94704a);
  for (let j = 0; j < 4; j++) {
    obox(10.4, 10.74, 0.3 + j * 0.4, 0.34 + j * 0.4, B, -0.55, 'liso', 0x8a8272);
    obox(10.44, 10.56, 0.34 + j * 0.4, 0.56 + j * 0.4, B, -0.6, 'liso', j % 2 ? 0xc9c6bb : 0x3f6fa8);
    obox(10.59, 10.7, 0.34 + j * 0.4, 0.52 + j * 0.4, B, -0.6, 'liso', j % 2 ? 0xb23a2e : 0xd8d4c8);
  }
  for (let i = 0; i <= 10; i++) {
    const s = 8.83 + i * 0.13;
    obox(s, s + 0.02, 0.02, 2.05, G - 0.1, G - 0.08, 'metal', 0xc2963b);
  }
  for (const y of [0.1, 0.75, 1.4, 1.98])
    obox(8.81, 10.15, y, y + 0.03, G - 0.1, G - 0.075, 'metal', 0xc2963b);
  // address plate
  obox(9.6, 10.05, 2.42, 2.63, 0.1, 0.12, 'liso', 0x35525a);

  // ---------- shop sign ----------
  const CEL = 0x8db4d6, F = 0.15;
  obox(7.2, 11.36, 2.66, 3.58, 0, 0.14, 'liso', CEL);
  letras('CENTRO TECNICO', 7.26, 8.62, 3.32, 3.53, F, CEL, 0xc22a2a);
  letras('DANFER', 8.74, 10.16, 3.26, 3.55, F, 0x3f6f9f, 0xf1dc55);
  letras('DEPOSITO Y FERRETERIA', 8.7, 10.2, 3.11, 3.25, F, CEL, 0xffffff);
  letras('MATERIALES ELECTRICOS', 8.7, 10.2, 2.97, 3.1, F, CEL, 0xe9e04a);
  letras('DOMICILIOS 533 4797', 8.5, 10.2, 2.83, 2.96, F, CEL, 0x1d2f6b);
  letras('PINTURAS BLER PINTURAS BLER PINTURAS BLER', 7.26, 11.3, 2.68, 2.8, F, 0xc9d9e8, 0xb52a35);
  // appliances pictured on the left
  [[7.3, 7.58, 2.88, 3.24], [7.68, 7.86, 2.86, 3.1], [7.94, 8.12, 2.86, 3.27], [8.2, 8.42, 2.86, 3.22]]
    .forEach(r => {
      cara(r[0], r[1], r[2], r[3], F, 'liso', 0xf0f2f2);
      cara(r[0] + 0.05, r[1] - 0.05, r[3] - 0.12, r[3] - 0.05, F + 0.005, 'liso', 0x7c93a8);
    });
  // BLER logo
  cuad(P(10.32, 3.42, F), P(10.5, 2.9, F), P(11.12, 2.84, F), P(11.28, 3.42, F), 'liso', 0x3a3a9a);
  cuad(P(10.42, 3.5, F + 0.004), P(10.3, 3.12, F + 0.004), P(11.3, 3.08, F + 0.004), P(11.1, 3.53, F + 0.004), 'liso', 0x3a3a9a);
  letras('BLER', 10.48, 11.14, 3.08, 3.34, F + 0.012, 0x3a3a9a, 0xffffff);

  // ---------- roof: raised blue water tank ----------
  caja(5.7, 7.1, 8.3, 9.2, 6.4, 7.8, 'concreto', 0x8d8578);
  const anillo = (r0, y0, r1, y1, c) => {
    for (let i = 0; i < 12; i++) {
      const a = i * Math.PI / 6, b = (i + 1) * Math.PI / 6;
      const q = (r, y, t) => [6.4 + r * Math.cos(t), y, 7.1 + r * Math.sin(t)];
      cuad(q(r0, y0, a), q(r0, y0, b), q(r1, y1, b), q(r1, y1, a), 'liso', c);
    }
  };
  anillo(0.52, 9.2, 0.6, 9.9, 0x2456a8);
  anillo(0.64, 9.9, 0.6, 10.0, 0x2f66bd);
  anillo(0.6, 10.0, 0.2, 10.15, 0x2f66bd);
  techo(6.2, 6.6, 6.9, 7.3, 10.15, 'liso', 0x2f66bd);

  // ---------- rear facade (inferred) ----------
  for (const y of [3.6, 6.36]) for (const x of [1.3, 4.6, 7.9])
    ventana('fondo', x, x + 1.6, y, y + 1.5, 18.51, { vidrio: VID, marco: MARRON, nx: 3, ny: 1 });
  ventana('fondo', 1.3, 2.9, 1.0, 2.2, 18.51, { vidrio: VID, marco: MARRON, nx: 3, ny: 1 });
  ventana('fondo', 7.9, 9.5, 1.0, 2.2, 18.51, { vidrio: VID, marco: MARRON, nx: 3, ny: 1 });
  caja(4.9, 5.9, 0, 2.2, 18.48, 18.55, 'liso', OLIVA);
  caja(0, 10.75, 5.4, 5.6, 18.48, 18.56, 'liso', MARRON);
  caja(0, 10.75, 2.42, 2.62, 18.48, 18.56, 'liso', MARRON);
}
