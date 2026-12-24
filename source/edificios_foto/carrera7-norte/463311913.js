export const medidas = { ancho: 17.4, fondo: 12.1, alto: 12.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 17.4, D = 12.1, X0 = 0.05, XT = 7.6;
  const muro = 0xc9c5bc, muroLado = 0xbdb9b0, muroAla = 0xbfbab0, sucio = 0xa29d93;
  const rojo = 0x9c3038, oscuro = 0x34302e, vidrio = 0x59605f, coping = 0x77736c;
  const R = 0.22; // recess depth of the openings

  // ---------- main volumes ----------
  caja(X0, XT, 0, 12.35, R, D, 'concreto', muroLado);
  caja(XT, W, 0, 6.75, R, D, 'concreto', muroAla);
  techo(X0 + 0.2, XT - 0.2, R + 0.05, D - 0.2, 12.37, 'concreto', 0x7d7a74);
  techo(XT, W - 0.2, R + 0.05, D - 0.2, 6.77, 'concreto', 0x85807a);

  // tower parapets and weathered coping
  caja(X0, X0 + 0.2, 12.35, 12.8, R, D, 'concreto', muroLado);
  caja(XT - 0.2, XT, 12.35, 12.8, R, D, 'concreto', muroLado);
  caja(X0 + 0.2, XT - 0.2, 12.35, 12.8, D - 0.2, D, 'concreto', muroLado);
  caja(X0, XT, 12.8, 12.9, 0, 0.24, 'concreto', coping);
  caja(X0, X0 + 0.22, 12.8, 12.9, 0.24, D, 'concreto', coping);
  caja(XT - 0.22, XT, 12.8, 12.9, 0.24, D, 'concreto', coping);
  caja(X0 + 0.22, XT - 0.22, 12.8, 12.9, D - 0.22, D, 'concreto', coping);

  // wing parapets
  caja(W - 0.2, W, 6.75, 7.2, R, D, 'concreto', muroAla);
  caja(XT, W - 0.2, 6.75, 7.2, D - 0.2, D, 'concreto', muroAla);
  caja(9.4, W, 7.2, 7.29, 0, 0.24, 'concreto', coping);
  caja(W - 0.22, W, 7.2, 7.29, 0.24, D, 'concreto', coping);

  // ---------- tower front skin with three recessed windows ----------
  const wx0 = 0.95, wx1 = 5.05;
  const pisos = [[3.8, 6.0], [6.6, 8.75], [9.35, 11.45]];
  caja(X0, wx0, 3.6, 12.8, 0, R, 'concreto', muro);
  caja(wx1, XT, 3.6, 12.8, 0, R, 'concreto', muro);
  let y = 3.6;
  for (const [a, b] of pisos) {
    caja(wx0, wx1, y, a, 0, R, 'concreto', muro);
    ventana('frente', wx0, wx1, a, b, R, {vidrio, marco: oscuro, grosor: 0.08, saliente: 0.07, nx: 3, ny: 1});
    // lower transom bar and sill
    caja(wx0 + 0.05, wx1 - 0.05, a + 0.5, a + 0.55, R - 0.06, R, 'metal', oscuro);
    caja(wx0 - 0.05, wx1 + 0.05, a - 0.08, a, -0.05, 0.02, 'concreto', sucio);
    y = b;
  }
  caja(wx0, wx1, y, 12.8, 0, R, 'concreto', muro);

  // ---------- wing front skin ----------
  const ax0 = 9.95, ax1 = 14.35, ay0 = 3.95, ay1 = 6.1;
  caja(XT, ax0, 3.6, 7.2, 0, R, 'concreto', muroAla);
  caja(ax1, W, 3.6, 7.2, 0, R, 'concreto', muroAla);
  caja(ax0, ax1, 3.6, ay0, 0, R, 'concreto', muroAla);
  caja(ax0, ax1, ay1, 7.2, 0, R, 'concreto', muroAla);
  ventana('frente', ax0, ax1, ay0, ay1, R, {vidrio: 0x40494a, marco: oscuro, grosor: 0.08, saliente: 0.07, nx: 4, ny: 1});
  // green curtain in the centre-left panes
  pano('frente', 11.13, 12.1, ay0 + 0.1, ay1 - 0.35, R - 0.02, 'liso', 0x23776a);
  pano('frente', 12.2, 13.17, ay0 + 0.1, ay1 - 0.1, R - 0.02, 'liso', 0x2a8474);
  caja(ax0 - 0.05, ax1 + 0.05, ay0 - 0.08, ay0, -0.05, 0.02, 'concreto', sucio);
  // pilaster at the right limit
  caja(W - 0.3, W, 3.6, 7.2, -0.06, 0, 'concreto', sucio);

  // ---------- concave curve between tower and wing ----------
  const N = 12, rx = 1.8, ry = 2.2, cx = XT + rx, cy = 7.2 + ry;
  const curva = [];
  for (let i = 0; i <= N; i++) {
    const t = (i / N) * Math.PI / 2;
    curva.push([cx - rx * Math.cos(t), cy - ry * Math.sin(t)]);
  }
  for (let i = 0; i < N; i++) {
    const [xa, ya] = curva[i], [xb, yb] = curva[i + 1];
    cuad([xa, 7.2, 0], [xb, 7.2, 0], [xb, yb, 0], [xa, ya, 0], 'concreto', muro);
    cuad([xa, 7.2, 0.24], [xb, 7.2, 0.24], [xb, yb, 0.24], [xa, ya, 0.24], 'concreto', muroLado);
    cuad([xa, ya, 0], [xb, yb, 0], [xb, yb, 0.24], [xa, ya, 0.24], 'concreto', coping);
  }

  // ---------- red band over the ground floor ----------
  caja(X0, W, 3.12, 3.6, -0.14, R, 'liso', rojo);
  caja(X0, W, 3.6, 3.66, -0.17, 0, 'concreto', 0x8d8178);

  // ---------- ground floor ----------
  // openings: [x0, x1, type]
  const vanos = [
    [4.75, 7.15, 'cortina', 0x8f8d88],
    [7.55, 8.55, 'puerta', 0x24539a],
    [8.9, 11.2, 'cortina', 0x77777a],
    [11.55, 13.85, 'cortina', 0x9a958c],
    [14.2, 15.2, 'puerta', 0x4a4644],
    [15.5, 17.05, 'cortina', 0x85827d]
  ];
  let x = X0;
  for (const [a, b, tipo, color] of vanos) {
    caja(x, a, 0, 3.12, 0, R, 'concreto', muro);
    caja(a, b, 2.75, 3.12, 0, R, 'concreto', muroAla);
    if (tipo === 'cortina') {
      pano('frente', a, b, 0, 2.75, R - 0.02, 'metal', color);
      for (let k = 1; k < 14; k++) {
        pano('frente', a, b, k * 0.195, k * 0.195 + 0.03, R - 0.03, 'metal', 0x55534f);
      }
      caja(a, a + 0.07, 0, 2.75, 0.08, R, 'metal', oscuro);
      caja(b - 0.07, b, 0, 2.75, 0.08, R, 'metal', oscuro);
      caja(a, b, 2.55, 2.75, 0.05, R, 'metal', 0x5b5955);
    } else {
      caja(a, b, 0, 2.15, 0.12, R, 'metal', color);
      caja(a + 0.12, b - 0.12, 0.2, 1.0, 0.09, 0.12, 'metal', color);
      caja(a + 0.12, b - 0.12, 1.15, 1.95, 0.09, 0.12, 'metal', color);
      ventana('frente', a, b, 2.15, 2.75, 0.16, {vidrio, marco: oscuro, nx: 2, ny: 1});
    }
    x = b;
  }
  caja(x, W, 0, 3.12, 0, R, 'concreto', muro);
  // dirty plinth on the solid wall
  caja(X0, 4.7, 0, 0.35, -0.04, 0, 'concreto', 0x858079);

  // ---------- graffiti helpers ----------
  // stretched octagon on a wall; mapping turns (u, v) into a 3D point
  const mancha = (P, u, v, ru, rv, color) => {
    const k = 0.45;
    const q = (a, b) => P(u + a * ru, v + b * rv);
    cuad(q(-1, -k), q(1, -k), q(1, k), q(-1, k), 'liso', color);
    cuad(q(-1, k), q(1, k), q(k, 1), q(-k, 1), 'liso', color);
    cuad(q(-k, -1), q(k, -1), q(1, -k), q(-1, -k), 'liso', color);
  };
  const trazo = (P, u0, v0, u1, v1, g, color) => {
    const dx = u1 - u0, dy = v1 - v0, l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * g / 2, ny = dx / l * g / 2;
    cuad(P(u0 + nx, v0 + ny), P(u1 + nx, v1 + ny), P(u1 - nx, v1 - ny), P(u0 - nx, v0 - ny), 'liso', color);
  };
  const lado = d => (u, v) => [X0 - d, v, u];
  const frente = d => (u, v) => [u, v, -d];

  // big light-blue mural on the left wall (z decreases toward the street)
  const letras = [
    [7.75, 8.0, 0.55, 0.65], [6.95, 8.2, 0.6, 0.8], [6.1, 8.1, 0.6, 0.85],
    [5.2, 8.0, 0.6, 0.8], [4.3, 8.15, 0.65, 0.95], [3.4, 8.1, 0.65, 0.98],
    [2.5, 8.05, 0.65, 0.95], [1.75, 7.95, 0.5, 0.75]
  ];
  for (const [u, v, a, b] of letras) mancha(lado(0.012), u, v, a + 0.09, b + 0.09, 0x263846);
  for (const [u, v, a, b] of letras) mancha(lado(0.022), u, v, a, b, 0x8db9d2);
  letras.forEach(([u, v, a, b], i) => {
    const P = lado(0.034), s = i % 2 ? 1 : -1;
    trazo(P, u - a * 0.5, v - b * 0.6 * s, u + a * 0.35, v + b * 0.6 * s, 0.08, 0x263846);
    trazo(P, u - a * 0.45, v + b * 0.1, u + a * 0.45, v + b * 0.2, 0.07, 0x263846);
    trazo(P, u + a * 0.75, v - b * 0.35, u + a * 0.75, v + b * 0.4, 0.08, 0xc6dfea);
  });

  // cream tag with black outline beside the wing window
  const tag = [
    [8.05, 5.35, 0.36, 0.42], [8.7, 5.45, 0.38, 0.45], [9.35, 5.35, 0.36, 0.42],
    [8.2, 4.5, 0.42, 0.45], [9.0, 4.45, 0.45, 0.45]
  ];
  for (const [u, v, a, b] of tag) mancha(frente(0.012), u, v, a + 0.05, b + 0.05, 0x26241f);
  for (const [u, v, a, b] of tag) mancha(frente(0.022), u, v, a, b, 0xc9c4a0);
  for (const [u, v, a, b] of tag) {
    trazo(frente(0.034), u - a * 0.5, v + b * 0.4, u + a * 0.5, v + b * 0.4, 0.06, 0x26241f);
    trazo(frente(0.034), u, v + b * 0.4, u, v - b * 0.6, 0.06, 0x26241f);
  }

  // red throw-up on the ground floor wall
  aviso('frente', 0.5, 4.3, 0.7, 2.5, -0.02, 'EIP', {fondo: muro, tinta: 0x9e2f3c});

  // small tags on the roller shutters
  const tintas = [0x2b2b30, 0xd4d2cb, 0x35557d, 0x8c3340];
  let c = 0;
  for (const [a, b, tipo] of vanos) {
    if (tipo !== 'cortina') continue;
    const w = b - a, n = 4;
    for (let k = 0; k < n; k++) {
      const u = a + w * (k + 0.5) / n, P = frente(-(R - 0.045)), col = tintas[c % 4];
      trazo(P, u - w * 0.08, 0.75, u + w * 0.05, 1.85, 0.09, col);
      trazo(P, u + w * 0.05, 1.85, u + w * 0.09, 0.85, 0.09, col);
      trazo(P, u - w * 0.09, 1.25, u + w * 0.09, 1.4, 0.08, col);
    }
    c++;
  }

  // ---------- weathering ----------
  const chorros = [[0.35, 1.0], [1.7, 0.6], [3.3, 0.8], [5.6, 1.3], [6.5, 0.7], [7.2, 1.6]];
  for (const [u, h] of chorros) pano('frente', u, u + 0.13, 12.8 - h, 12.8, -0.008, 'concreto', 0xb3aea4);
  for (const [u, h] of [[10.4, 0.6], [12.6, 0.8], [14.8, 1.5], [15.7, 2.1], [16.6, 1.2]])
    pano('frente', u, u + 0.2, 7.2 - h, 7.2, -0.008, 'concreto', 0xa59f94);
  for (let k = 0; k < 9; k++) {
    const z = 0.9 + k * 1.25, h = 0.5 + ((k * 7) % 5) * 0.25;
    pano('izq', z, z + 0.16, 12.8 - h, 12.8, X0 - 0.008, 'concreto', 0xaaa59b);
  }

  // ---------- back facade (inferred) ----------
  for (const [a, b] of pisos) {
    ventana('fondo', 1.2, 3.2, a + 0.5, b - 0.1, D - 0.07, {vidrio, marco: oscuro, nx: 2, saliente: 0.06});
    ventana('fondo', 4.6, 6.4, a + 0.5, b - 0.1, D - 0.07, {vidrio, marco: oscuro, nx: 2, saliente: 0.06});
    // frames sit against slightly projecting surrounds
    caja(1.1, 3.3, a + 0.38, a + 0.5, D - 0.08, D, 'concreto', sucio);
    caja(4.5, 6.5, a + 0.38, a + 0.5, D - 0.08, D, 'concreto', sucio);
    pano('fondo', 1.27, 3.13, a + 0.57, b - 0.17, D, 'vidrio', vidrio);
    pano('fondo', 4.67, 6.33, a + 0.57, b - 0.17, D, 'vidrio', vidrio);
  }
  for (const u of [9.0, 12.0, 15.0]) {
    pano('fondo', u - 0.08, u + 1.68, 4.22, 5.88, D + 0.0, 'metal', oscuro);
    pano('fondo', u, u + 0.76, 4.3, 5.8, D + 0.01, 'vidrio', vidrio);
    pano('fondo', u + 0.84, u + 1.6, 4.3, 5.8, D + 0.01, 'vidrio', vidrio);
  }

  // ---------- roof elements ----------
  caja(4.9, 7.1, 12.35, 12.75, 8.6, 11.2, 'concreto', 0x99948b);
  caja(11.2, 12.4, 6.75, 7.05, 5.0, 6.4, 'metal', 0x8e9290);
  caja(14.0, 15.2, 6.75, 7.05, 7.5, 8.9, 'metal', 0x8e9290);
}
