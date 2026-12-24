export const medidas = { ancho: 14.2, fondo: 10.8, alto: 9.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0xa9a7a1, GRISC = 0xbab7b0, LAD = 0xb9836c, BLANCO = 0xe4e2dc;
  const ROJO = 0xa8483f, TERRA = 0xa87c6b, OSC = 0x2b2d2f, VID = 0x35404a;
  const CONC = 0xc2beb5, MARCO = 0x4a4038;

  // ================= LOW TWO-STOREY BUILDING (x 0.2 - 8.9) =================
  const F = 0.8;
  caja(0.2, 8.9, 0, 2.45, 1.9, 10.8, 'concreto', GRIS);
  caja(0.2, 8.9, 2.45, 5.75, F, 10.8, 'concreto', GRIS);
  // ground floor piers and solid wall
  caja(0.35, 1.0, 0, 2.45, F, 1.9, 'concreto', GRISC);
  caja(4.4, 5.7, 0, 2.45, F, 1.9, 'concreto', GRIS);
  caja(6.85, 8.9, 0, 2.45, F, 1.9, 'concreto', GRIS);
  caja(5.7, 6.85, 0, 1.12, F + 0.05, 1.9, 'liso', BLANCO);
  // parapet and metal flashing
  caja(1.55, 8.9, 5.75, 5.9, F, F + 0.2, 'concreto', GRISC);
  caja(1.55, 8.9, 5.9, 5.97, F - 0.08, F + 0.28, 'metal', 0xd8d8d6);
  caja(0.2, 0.4, 5.75, 5.9, 1.4, 10.8, 'ladrillo', LAD);
  caja(0.4, 8.9, 5.75, 5.9, 10.6, 10.8, 'ladrillo', LAD);
  // projecting brick bay
  caja(0.2, 1.55, 2.35, 5.9, 0.45, 1.4, 'ladrillo', LAD);
  caja(0.2, 1.55, 5.9, 5.96, 0.42, 1.43, 'concreto', 0xa08a7c);
  caja(0.2, 1.55, 2.25, 2.35, 0.45, 1.4, 'concreto', GRISC);
  aviso('frente', 0.65, 1.3, 2.6, 3.35, 0.43, 'LLAVES', {fondo: 0xe6e6df, tinta: 0x4b574d});

  // set-back white wall and roof
  caja(1.5, 8.9, 5.75, 6.6, 2.2, 10.4, 'liso', BLANCO);
  techo(1.5, 8.9, 2.2, 10.4, 6.62, 'metal', 0xa7a9a8);
  caja(1.5, 8.9, 6.6, 6.68, 2.15, 2.35, 'liso', 0xb98d80);
  caja(0.95, 1.5, 5.75, 6.45, 2.0, 2.9, 'ladrillo', LAD);

  // blue water tank
  const tx = 4.0, tz = 3.1, N = 10;
  for (let i = 0; i < N; i++) {
    const a = i * 2 * Math.PI / N, b = (i + 1) * 2 * Math.PI / N;
    const r = 0.36, R = 0.45;
    const ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
    cuad([tx + r * ca, 6.6, tz + r * sa], [tx + r * cb, 6.6, tz + r * sb],
      [tx + R * cb, 7.25, tz + R * sb], [tx + R * ca, 7.25, tz + R * sa], 'liso', 0x3f78a8);
    cuad([tx + R * ca, 7.25, tz + R * sa], [tx + R * cb, 7.25, tz + R * sb],
      [tx, 7.33, tz], [tx, 7.33, tz], 'liso', 0x4f8ab8);
  }
  // roof frame beside the tank
  for (const x of [4.6, 5.1, 5.55]) {
    caja(x, x + 0.06, 6.6, 7.15, 2.8, 2.86, 'metal', 0x8b7f72);
    caja(x, x + 0.06, 6.6, 7.15, 3.4, 3.46, 'metal', 0x8b7f72);
  }
  caja(4.55, 5.66, 7.13, 7.2, 2.75, 3.5, 'liso', 0xb7a996);
  // antenna
  caja(6.0, 6.04, 6.6, 8.1, 2.9, 2.94, 'metal', 0x555555);
  for (let i = 0; i < 4; i++) {
    const w = 0.12 + i * 0.05;
    caja(6.02 - w, 6.02 + w, 7.95 - i * 0.2, 7.98 - i * 0.2, 2.9, 2.94, 'metal', 0x555555);
  }

  // red joints of the panelled facade
  const J = F - 0.012;
  const jh = (a, b, y) => pano('frente', a, b, y - 0.018, y + 0.018, J, 'liso', ROJO);
  const jv = (x, a, b) => pano('frente', x - 0.018, x + 0.018, a, b, J, 'liso', ROJO);
  jh(1.55, 8.9, 4.92);
  jh(1.55, 8.9, 3.58);
  jh(4.4, 5.7, 1.3);
  jh(6.85, 8.9, 1.3);
  jh(4.4, 5.7, 0.35);
  jh(6.85, 8.9, 0.35);
  for (const x of [2.85, 4.25, 5.65, 7.1, 8.45]) jv(x, 4.92, 5.75);
  jv(4.25, 2.45, 4.92);
  jv(4.9, 0, 4.92);
  jv(7.8, 0, 2.45);

  // second-floor windows with security bars
  const reja = (a, b, n) => {
    ventana('frente', a, b, 3.65, 4.86, F, {vidrio: VID, marco: 0x3b3b3a, grosor: 0.06, nx: 3, ny: 1});
    for (let i = 1; i < n; i++) {
      const x = a + (b - a) * i / n;
      pano('frente', x - 0.012, x + 0.012, 3.69, 4.82, F - 0.075, 'metal', 0x73736f);
    }
    pano('frente', a, b, 4.42, 4.45, F - 0.078, 'metal', 0x73736f);
    caja(a - 0.04, b + 0.04, 3.58, 3.65, F - 0.08, F, 'concreto', GRISC);
  };
  reja(1.62, 2.66, 9);
  reja(2.8, 3.8, 9);
  reja(5.02, 6.65, 14);
  reja(6.78, 8.4, 14);
  // security camera / lamp
  caja(3.4, 3.52, 5.1, 5.25, F - 0.16, F, 'metal', OSC);

  // DUCA hardware shop
  pano('frente', 1.0, 4.4, 0, 2.45, 1.88, 'vidrio', 0x3a3833);
  caja(1.0, 4.4, 2.2, 2.45, F + 0.08, 1.1, 'metal', 0x77756f);
  caja(1.0, 4.4, 0, 0.06, F, 1.9, 'concreto', 0x8d8983);
  caja(1.15, 1.8, 0.06, 0.95, 1.25, 1.9, 'liso', 0xd9d6cd);
  caja(2.75, 4.0, 0.06, 1.0, 1.3, 1.9, 'liso', 0xd5d3cc);
  for (let i = 0; i < 3; i++)
    pano('frente', 2.8, 3.95, 0.15 + i * 0.28, 0.36 + i * 0.28, 1.285, 'vidrio', 0x8d9698);
  for (let i = 0; i < 4; i++) {
    const y = 1.12 + i * 0.27;
    caja(1.1, 4.3, y, y + 0.03, 1.68, 1.9, 'liso', 0xb8b2a5);
    for (let k = 0; k < 11; k++) {
      const c = [0xb0463a, 0xd8c65a, 0x4a6d8c, 0xd8d8d2, 0x6b6a62][(k * 3 + i * 2) % 5];
      caja(1.18 + k * 0.28, 1.36 + k * 0.28, y + 0.03, y + 0.18, 1.72, 1.88, 'liso', c);
    }
  }
  caja(4.15, 4.4, 0.06, 2.1, 1.0, 1.7, 'liso', 0xd8d4ca);
  // DUCA sign
  caja(1.95, 4.0, 2.38, 3.5, F - 0.12, F, 'liso', 0xd9cda4);
  aviso('frente', 2.55, 3.9, 3.33, 3.48, F - 0.135, 'ILUMINACIONES LED', {fondo: 0xded5b4, tinta: 0x3a3524});
  aviso('frente', 2.0, 3.95, 2.92, 3.33, F - 0.135, 'DUCA', {fondo: 0xded5b4, tinta: 0x2c2a20});
  aviso('frente', 2.0, 3.95, 2.72, 2.91, F - 0.135, 'FERRETERIA-CERRAJERIA', {fondo: 0xd8c78e, tinta: 0x4a3c1c});
  aviso('frente', 2.0, 3.95, 2.57, 2.71, F - 0.135, 'CITOFONIA - DOMICILIOS', {fondo: 0xd8c78e, tinta: 0x4a3c1c});
  aviso('frente', 2.0, 3.95, 2.4, 2.56, F - 0.135, '6270003 - CEL: 314 216 9441', {fondo: 0xd0b766, tinta: 0x33290f});

  // paint shop display window
  ventana('frente', 5.7, 6.85, 1.12, 2.3, F + 0.05, {vidrio: 0x3c3a38, marco: 0x6a6965, grosor: 0.05, nx: 2, ny: 3});
  caja(5.7, 6.85, 2.3, 2.45, F, 1.9, 'metal', 0x77756f);
  pano('frente', 5.7, 6.85, 1.05, 1.12, F + 0.035, 'liso', 0xb03a35);
  aviso('frente', 5.25, 5.55, 2.2, 2.34, F - 0.02, '172', {fondo: 0x7fa0ab, tinta: 0xffffff});

  // ================= FOUR-STOREY BUILDING (x 8.9 - 14.15) =================
  const T = 0.1, X0 = 8.9, X1 = 14.15, XB = 13.7;
  caja(X0, XB, 0, 2.45, 1.7, 10.8, 'concreto', 0xaaa59c);
  caja(X0, XB, 2.45, 8.3, 0.9, 10.8, 'liso', TERRA);
  caja(X0, X1, 2.45, 8.4, T, 0.9, 'ladrillo', LAD);
  caja(X0, XB, 8.3, 9.7, 0.9, 3.2, 'liso', TERRA);
  caja(X0 + 0.03, X1 - 0.03, 8.4, 9.7, T + 0.03, 0.9, 'liso', 0x9b9387);
  // slanted right party wall
  cuad([X1, 0, 0.9], [XB, 0, 10.8], [XB, 8.3, 10.8], [X1, 8.3, 0.9], 'ladrillo', 0xa97b67);
  const xs = X1 - (X1 - XB) * (3.2 - 0.9) / 9.9;
  cuad([X1, 8.3, 0.9], [xs, 8.3, 3.2], [xs, 9.7, 3.2], [X1, 9.7, 0.9], 'ladrillo', 0xa97b67);
  // side gables and roof descending to the back
  cuad([X0, 8.3, 3.2], [X0, 8.3, 10.8], [X0, 8.35, 10.8], [X0, 9.7, 3.2], 'liso', TERRA);
  cuad([xs, 8.3, 3.2], [XB, 8.3, 10.8], [XB, 8.35, 10.8], [xs, 9.7, 3.2], 'ladrillo', 0xa97b67);
  cuad([X0, 9.71, 3.2], [xs, 9.71, 3.2], [XB, 8.36, 10.8], [X0, 8.36, 10.8], 'metal', 0x9a8a80);
  cuad([X0, 9.72, 0.9], [X1, 9.72, 0.9], [xs, 9.72, 3.2], [X0, 9.72, 3.2], 'metal', 0x9a9c9b);
  // white front eave
  caja(X0 - 0.05, 14.2, 9.7, 9.85, T - 0.2, 1.0, 'metal', 0xe2e3e1);
  caja(X0 - 0.05, 14.2, 9.85, 9.92, T - 0.12, 0.9, 'metal', 0xb9bbba);

  // concrete frame: columns, slab bands
  caja(X0, X0 + 0.24, 2.45, 8.4, T - 0.08, T + 0.1, 'concreto', CONC);
  caja(X1 - 0.16, X1, 2.45, 8.4, T - 0.08, T + 0.1, 'concreto', CONC);
  caja(X0, X1, 4.98, 5.12, T - 0.1, T + 0.1, 'concreto', CONC);
  caja(X0, X1, 7.3, 7.46, T - 0.1, T + 0.1, 'concreto', CONC);
  caja(X0, X1, 8.32, 8.42, T - 0.1, T + 0.1, 'concreto', CONC);
  caja(X0, X1, 3.98, 4.06, T - 0.07, T + 0.1, 'concreto', CONC);
  caja(X0, X1, 5.94, 6.02, T - 0.07, T + 0.1, 'concreto', CONC);
  caja(11.45, 11.65, 3.98, 5.0, T - 0.07, T + 0.1, 'concreto', CONC);
  caja(11.45, 11.65, 5.94, 7.32, T - 0.07, T + 0.1, 'concreto', CONC);
  // concrete strip on the side wall
  caja(X0 - 0.03, X0, 5.9, 8.4, T, 0.5, 'concreto', GRISC);
  caja(X0 - 0.03, X0, 5.9, 7.3, 1.1, 1.3, 'concreto', CONC);

  // second floor
  ventana('frente', 9.18, 11.42, 4.08, 4.96, T, {vidrio: 0x2f3638, marco: MARCO, grosor: 0.06, nx: 3, ny: 1});
  ventana('frente', 11.68, 13.96, 4.08, 4.96, T, {vidrio: 0x3a302b, marco: MARCO, grosor: 0.06, nx: 4, ny: 1});
  for (let i = 1; i < 16; i++) {
    const x = 11.68 + 2.28 * i / 16;
    pano('frente', x - 0.012, x + 0.012, 4.12, 4.92, T - 0.075, 'metal', 0x6b5a4e);
  }
  // third floor: pale curtains behind the glazing
  const cortina = (a, b) => {
    ventana('frente', a, b, 6.04, 7.28, T, {vidrio: 0xa9a294, marco: MARCO, grosor: 0.06, nx: 1, ny: 1});
    const w = b - a;
    for (const t of [0.17, 0.82])
      caja(a + w * t - 0.025, a + w * t + 0.025, 6.08, 7.24, T - 0.07, T, 'metal', MARCO);
    pano('frente', a + 0.07, a + w * 0.15, 6.1, 7.22, T - 0.02, 'vidrio', 0x514b45);
    for (let i = 0; i < 9; i++) {
      const x = a + w * (0.22 + i * 0.064);
      pano('frente', x, x + 0.03, 6.1, 7.22, T - 0.02, 'liso', 0xc9c1b2);
    }
  };
  cortina(9.18, 11.42);
  cortina(11.68, 13.96);

  // fourth floor: continuous corrugated translucent glazing
  const cortes = [8.97, 10.65, 12.15, 13.25, 13.55, 14.08];
  for (let i = 0; i < 5; i++) {
    const a = cortes[i], b = cortes[i + 1];
    ventana('frente', a, b, 8.44, 9.68, T + 0.03, {vidrio: i === 3 ? 0xc5c0b3 : 0x969187, marco: 0x5b5148, grosor: 0.045, nx: 1, ny: 1});
    const n = Math.floor((b - a) / 0.13);
    for (let k = 1; k < n; k++) {
      const x = a + (b - a) * k / n;
      pano('frente', x - 0.012, x + 0.012, 8.5, 9.62, T + 0.005, 'liso', 0xaaa498);
    }
  }
  ventana('izq', 0.2, 1.05, 8.5, 9.6, X0, {vidrio: 0x4a535a, marco: 0x6a5044, grosor: 0.07, nx: 2, ny: 1});

  // ground floor supports
  caja(X0, X0 + 0.12, 0, 2.45, 0.6, 1.7, 'concreto', GRIS);
  caja(11.2, 11.55, 0, 2.45, T, 1.7, 'concreto', 0xb0aca3);
  caja(13.72, X1, 0, 2.45, T, 0.9, 'liso', 0x73443b);
  caja(13.6, 13.72, 0, 2.45, T, 1.7, 'liso', 0x73443b);

  // paint shop, right half
  pano('frente', 9.02, 11.2, 0, 2.45, 1.68, 'vidrio', 0x75706a);
  caja(9.02, 11.2, 0, 0.08, T + 0.1, 1.7, 'liso', 0xc9c6bf);
  caja(9.02, 11.2, 2.12, 2.45, T + 0.15, 0.6, 'metal', 0x94918a);
  for (let i = 0; i < 4; i++)
    pano('frente', 9.02, 11.2, 2.17 + i * 0.07, 2.18 + i * 0.07, T + 0.135, 'metal', 0x6c6a65);
  caja(9.02, 9.85, 0.08, 0.95, 0.4, 1.7, 'liso', BLANCO);
  ventana('frente', 9.02, 9.85, 0.95, 2.12, 0.6, {vidrio: 0x4b413c, marco: 0x8b8983, grosor: 0.05, nx: 2, ny: 3});
  pano('frente', 9.02, 9.85, 0.88, 0.95, 0.385, 'liso', 0xb03a35);
  // stacked paint buckets
  for (let c = 0; c < 3; c++) for (let r = 0; r < 5; r++) {
    const x = 10.4 + c * 0.26, y = 0.08 + r * 0.27;
    caja(x, x + 0.23, y, y + 0.25, 0.95, 1.7, 'liso', 0xdfe3e6);
    pano('frente', x, x + 0.23, y + 0.05, y + 0.18, 0.935, 'liso', 0x31538c);
  }

  // food shop
  pano('frente', 11.55, 13.6, 0, 2.45, 1.68, 'vidrio', 0x2b2623);
  caja(11.55, 13.6, 0, 0.08, T + 0.1, 1.7, 'concreto', 0x8a857d);
  caja(11.55, 13.6, 2.2, 2.45, T + 0.15, 0.6, 'metal', 0x6d6a65);
  caja(11.95, 13.2, 0.08, 1.08, 1.0, 1.7, 'metal', 0x77716a);
  caja(11.9, 13.25, 1.08, 1.14, 0.95, 1.7, 'liso', 0xbab3a8);
  ventana('frente', 12.5, 13.15, 1.14, 1.55, 1.3, {vidrio: 0x9b8a67, marco: 0x9a9a98, grosor: 0.04});
  pano('frente', 11.65, 13.5, 1.72, 2.1, 1.66, 'liso', 0xb87e3e);

  // continuous blue and red paint-shop sign across both volumes
  const S = -0.1;
  caja(4.98, X0, 2.45, 3.56, S, F, 'liso', 0xa9423d);
  caja(X0, 11.45, 2.45, 3.56, S, T, 'liso', 0xa9423d);
  pano('frente', 4.98, 7.72, 2.45, 3.56, S - 0.01, 'liso', 0x7fadc2);
  aviso('frente', 5.4, 7.15, 3.13, 3.49, S - 0.02, 'Tienda', {fondo: 0x7fadc2, tinta: 0xffffff});
  aviso('frente', 5.4, 7.15, 2.77, 3.12, S - 0.02, 'del Color', {fondo: 0x7fadc2, tinta: 0xffffff});
  aviso('frente', 5.4, 7.15, 2.52, 2.74, S - 0.02, 'Teléfono: 743', {fondo: 0x7fadc2, tinta: 0xffffff});
  aviso('frente', 7.85, 10.3, 2.86, 3.46, S - 0.02, 'SAPOLIN', {fondo: 0xa9423d, tinta: 0xffffff});
  aviso('frente', 9.0, 10.25, 2.55, 2.82, S - 0.02, 'La Pintura!', {fondo: 0xe7e2dc, tinta: 0xa9423d});
  // small white emblem at the end of the red sign
  for (let i = 0; i < 4; i++)
    pano('frente', 10.6 + i * 0.17, 10.72 + i * 0.17, 2.85, 3.2, S - 0.02, 'liso', 0xe7e2dc);
  pano('frente', 10.55, 11.28, 2.72, 2.79, S - 0.02, 'liso', 0xe7e2dc);

  // food-shop sign
  caja(11.6, 14.15, 2.5, 3.5, S, T, 'liso', 0x9b3340);
  pano('frente', 11.65, 12.45, 2.55, 3.45, S - 0.01, 'liso', 0xc9a63e);
  aviso('frente', 11.75, 14.05, 2.88, 3.38, S - 0.02, 'AREPA E HUEVO', {fondo: 0xa23a48, tinta: 0xf0cf4a});
  aviso('frente', 11.75, 14.05, 2.58, 2.82, S - 0.02, 'Cel. 310 6295952', {fondo: 0xc9a63e, tinta: 0x742331});

  // ================= REAR (inferred) =================
  for (const x of [1.3, 3.9, 6.5])
    ventana('fondo', x, x + 1.3, 3.6, 4.8, 10.8, {vidrio: VID, marco: 0x5c5a55, nx: 2, saliente: 0});
  for (const y of [3.8, 6.0]) for (const x of [9.6, 11.8])
    ventana('fondo', x, x + 1.3, y, y + 1.15, 10.8, {vidrio: VID, marco: MARCO, nx: 2, saliente: 0});
  pano('fondo', 4.4, 5.3, 0, 2.1, 10.8, 'metal', 0x6f6d68);
  pano('fondo', 11.0, 11.9, 0, 2.1, 10.8, 'metal', 0x6f6d68);
}
