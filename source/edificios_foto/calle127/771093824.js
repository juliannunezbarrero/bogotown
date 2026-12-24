export const medidas = { ancho: 44.9, fondo: 21.9, alto: 22.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const STONE = 0x3b3d41, STONE2 = 0x55575b, JOINT = 0x2a2c2f, CREAM = 0xd8ceae;
  const ALU = 0xb4b8ba, DARK = 0x1f2123, LEDGE = 0x6b6e72;
  const X0 = 0.15, X1 = 40.3, G0 = 1.4, G1 = 37.3, YB = 3.55, YT = 20.2, ZG = 0.5, ZB = 17.3;

  // ---------- main volumes ----------
  caja(X0, X1, 0, 2.95, 1.0, ZB, 'liso', CREAM);
  caja(X0, X1, 2.9, 20.6, 0.55, ZB, 'liso', STONE);
  caja(1.3, 27.9, 0, 3.5, ZB - 0.05, 21.75, 'liso', CREAM);
  caja(X1 - 0.05, 44.7, 0, 4.3, 1.5, 17.3, 'liso', CREAM);

  // ---------- dark stone frame around the glass ----------
  caja(X0, G0, 2.9, 21.4, 0.1, 0.6, 'liso', STONE2);
  caja(G1, X1, 2.9, 21.4, 0.1, 0.6, 'liso', STONE);
  caja(G0, G1, YT, 21.4, 0.1, 0.6, 'liso', STONE);
  cuad([G0, YT, 0.1], [G1, YT, 0.1], [G1, YT, 0.55], [G0, YT, 0.55], 'liso', JOINT);

  // stone cladding joints
  for (let y = 4.3; y < 21.2; y += 0.75) {
    pano('frente', G1, X1, y, y + 0.03, 0.085, 'liso', JOINT);
    pano('frente', X0, G0, y, y + 0.03, 0.085, 'liso', JOINT);
    if (y < 20.5) {
      pano('der', 0.6, ZB, y, y + 0.03, X1 + 0.015, 'liso', JOINT);
      pano('izq', 0.6, ZB, y, y + 0.03, X0 - 0.015, 'liso', JOINT);
    }
  }
  for (let k = 1; k < 3; k++) {
    pano('frente', G1 + k * 1.0, G1 + k * 1.0 + 0.03, 3.6, 21.4, 0.085, 'liso', JOINT);
  }

  // ---------- parapet and roof ----------
  caja(X0, X0 + 0.3, 20.5, 21.4, 0.55, ZB, 'liso', STONE2);
  caja(X1 - 0.3, X1, 20.5, 21.4, 0.55, ZB, 'liso', STONE);
  caja(X0 + 0.3, X1 - 0.3, 20.5, 21.4, ZB - 0.3, ZB, 'liso', STONE);
  techo(X0 + 0.3, X1 - 0.3, 0.6, ZB - 0.3, 20.63, 'concreto', 0x8b8a85);
  caja(21, 29, 20.6, 22.8, 8, 13, 'concreto', 0x8f9090);
  pano('frente', 24, 25, 20.65, 22.6, 7.97, 'metal', 0x55585b);
  caja(9, 12, 20.6, 21.9, 9, 11, 'metal', 0x9a9da0);
  caja(13.5, 16.5, 20.6, 21.9, 9, 11, 'metal', 0x9a9da0);

  // ---------- curtain wall ----------
  const ys = [YB];
  for (let k = 0; k < 11; k++) ys.push(4.7 + 1.5 * k);
  ys.push(YT);
  const tones = [0x4d7196, 0x567ca2, 0x456a90, 0x6286a8, 0x4a6f98, 0x3f6388];
  const low = [0x2b3a42, 0x33454c, 0x26343c];
  const NC = 31, cw = (G1 - G0) / NC;
  for (let j = 0; j < ys.length - 1; j++) {
    for (let i = 0; i < NC; i++) {
      const h = (i * 7 + j * 11 + ((i * j) % 5) * 3);
      const c = j < 2 ? low[h % 3] : tones[h % 6];
      pano('frente', G0 + i * cw, G0 + (i + 1) * cw, ys[j], ys[j + 1], ZG, 'vidrio', c);
    }
  }
  for (let i = 1; i < NC; i++) {
    const x = G0 + i * cw;
    caja(x - 0.02, x + 0.02, YB - 0.1, YT, ZG - 0.04, 0.56, 'metal', 0x34414d);
  }
  // horizontal aluminium fins
  for (let k = 1; k < ys.length - 1; k++) {
    const y = ys[k];
    caja(G0, G1, y - 0.05, y + 0.05, 0.27, 0.56, 'metal', ALU);
    cuad([G0, y - 0.052, 0.27], [G1, y - 0.052, 0.27], [G1, y - 0.052, 0.5], [G0, y - 0.052, 0.5], 'metal', 0x7c8184);
  }

  // diagonal aluminium beams
  const diag = (xa, ya, xb, yb) => {
    const dx = xb - xa, dy = yb - ya, L = Math.sqrt(dx * dx + dy * dy), w = 0.12;
    let nx = -dy / L * w, ny = dx / L * w;
    if (ny < 0) { nx = -nx; ny = -ny; }
    const f = 0.14, b = 0.52;
    const P = (x, y, s, z) => [x + s * nx, y + s * ny, z];
    cuad(P(xa, ya, -1, f), P(xb, yb, -1, f), P(xb, yb, 1, f), P(xa, ya, 1, f), 'metal', 0xbfc3c5);
    cuad(P(xa, ya, 1, f), P(xb, yb, 1, f), P(xb, yb, 1, b), P(xa, ya, 1, b), 'metal', ALU);
    cuad(P(xa, ya, -1, f), P(xb, yb, -1, f), P(xb, yb, -1, b), P(xa, ya, -1, b), 'metal', 0x6f7477);
  };
  diag(27.85, 3.65, 37.2, 9.4);
  diag(37.2, 9.4, 1.45, 14.2);
  diag(16.8, 3.65, 37.2, 12.5);
  diag(37.2, 3.75, 1.45, 12.9);
  diag(37.2, 12.8, 1.45, 19.6);
  diag(9.8, 3.65, 36.4, 20.1);
  diag(1.45, 10.3, 37.2, 18.6);
  diag(10.0, 3.65, 23.9, 20.1);
  diag(1.45, 5.6, 30.5, 20.1);
  diag(20.8, 3.65, 1.45, 8.2);
  diag(5.5, 3.65, 14.5, 20.1);
  diag(1.5, 8.6, 8.6, 20.1);

  // ---------- projecting ledge over the ground floor ----------
  caja(X0, X1, 2.9, 3.2, -0.5, 1.05, 'liso', 0x2b2d30);
  inclinado(X0, X1, 3.2, -0.5, YB, ZG, 'liso', LEDGE);
  for (const x of [X0, X1]) {
    cuad([x, 3.2, -0.5], [x, 3.2, 0.5], [x, YB, 0.5], [x, 3.375, 0], 'liso', LEDGE);
  }
  cuad([X0, 2.89, -0.5], [X1, 2.89, -0.5], [X1, 2.89, 1.0], [X0, 2.89, 1.0], 'liso', 0xc9c0a4);

  // ---------- ground floor ----------
  const louver = (a0, a1, y0, y1, p, posts) => {
    pano('frente', a0, a1, y0, y1, p - 0.015, 'metal', DARK);
    const n = Math.max(3, Math.round((y1 - y0) / 0.17)), s = (y1 - y0) / n;
    for (let i = 0; i < n; i++) {
      caja(a0, a1, y0 + i * s + 0.04, y0 + i * s + 0.11, p - 0.06, p, 'metal', 0x777a7a);
    }
    for (let i = 0; i <= posts; i++) {
      const x = a0 + (a1 - a0 - 0.06) * i / posts;
      caja(x, x + 0.06, y0, y1, p - 0.08, p, 'metal', 0x4a4d4f);
    }
  };
  louver(6, 13, 0.25, 2.75, 1.0, 4);
  louver(13, 20, 0.25, 2.75, 1.0, 4);
  louver(23.3, 26.9, 0.25, 2.75, 1.0, 2);
  louver(27.3, 31.6, 0.03, 2.85, 1.0, 4);
  louver(31.6, 33.9, 0.03, 2.85, 1.0, 1);
  louver(33.9, 40.1, 2.1, 2.8, 1.0, 4);
  louver(42.0, 44.1, 0.3, 2.8, 1.5, 2);
  // low dark plinth
  caja(X0, 27.2, 0, 0.2, 0.9, 1.05, 'concreto', 0x4a4b4c);
  caja(34.1, X1, 0, 0.2, 0.9, 1.05, 'concreto', 0x4a4b4c);

  // slanted black strut beside the entrance
  {
    const a = 31.1, b = 32.0, c = 33.1, d = 34.0, f = 0.4, k = 1.0, B = 0x18191b;
    cuad([c, 0, f], [d, 0, f], [b, 2.92, f], [a, 2.92, f], 'liso', B);
    cuad([c, 0, f], [c, 0, k], [a, 2.92, k], [a, 2.92, f], 'liso', B);
    cuad([d, 0, f], [d, 0, k], [b, 2.92, k], [b, 2.92, f], 'liso', B);
  }

  // ---------- signs ----------
  caja(24.4, 27.6, 4.35, 5.75, 0.12, 0.55, 'liso', 0xe9e9e6);
  aviso('frente', 24.45, 27.55, 5.3, 5.72, 0.1, 'SE ARRIENDA', {fondo: 0xf0f0ee, tinta: 0xc8202a});
  aviso('frente', 24.45, 27.55, 4.84, 5.3, 0.1, '3102131539', {fondo: 0xf0f0ee, tinta: 0x1c1c22});
  aviso('frente', 24.45, 27.55, 4.38, 4.84, 0.1, '3213845562', {fondo: 0xf0f0ee, tinta: 0x1c1c22});
  caja(27.35, 28.6, 1.0, 1.95, 0.9, 1.0, 'liso', 0xd8d8d4);
  aviso('frente', 27.35, 28.6, 1.7, 1.95, 0.88, 'ARRIENDO OFICINAS', {fondo: 0xb8242c, tinta: 0xffffff});
  aviso('frente', 27.35, 28.6, 1.0, 1.25, 0.88, '310 2947104', {fondo: 0xb8242c, tinta: 0xffffff});
  caja(30.6, 31.35, 1.3, 1.9, 0.9, 1.0, 'liso', 0xc9b32c);
  aviso('frente', 34.6, 35.7, 1.05, 1.5, 0.98, 'A-28', {fondo: CREAM, tinta: 0x6b675c});

  // ---------- side facades (inferred) ----------
  for (let f = 0; f < 6; f++) {
    const y = 4.3 + f * 2.75;
    for (const z of [11.2, 13.8]) {
      ventana('der', z, z + 2.0, y, y + 1.5, X1, {vidrio: 0x45617a, marco: 0x8d9194, nx: 2});
      ventana('izq', z, z + 2.0, y, y + 1.5, X0, {vidrio: 0x45617a, marco: 0x8d9194, nx: 2, saliente: 0.04});
    }
  }

  // ---------- back facade (inferred) ----------
  rejilla(1.2, 39.3, 3.9, 20.4, 10, 6, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: 0x4a6883, marco: 0x9a9ea0, nx: 3});
  }, {margenX: 0.25, margenY: 0.55});
  rejilla(2, 27.2, 0.7, 2.9, 7, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 21.75, {vidrio: 0x3d5262, marco: 0x55585b, nx: 2});
  }, {margenX: 0.5, margenY: 0.2});
  ventana('fondo', 30, 32.4, 0.05, 2.5, ZB, {vidrio: 0x3d5262, marco: 0x55585b, nx: 2});
  techo(1.35, 27.85, ZB, 21.7, 3.52, 'concreto', 0x96948d);
  baranda('fondo', 1.4, 27.8, 3.5, 21.65, {alto: 1.0, color: 0x55585b, cada: 0.6});

  // ---------- low side annex ----------
  techo(X1, 44.65, 1.55, 17.25, 4.32, 'concreto', 0x96948d);
  caja(X1, 44.7, 4.25, 4.45, 1.45, 1.7, 'liso', 0xc4bb9d);
}
