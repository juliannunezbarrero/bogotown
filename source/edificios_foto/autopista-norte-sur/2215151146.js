export const medidas = { ancho: 15.1, fondo: 22.6, alto: 6.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e3df, CREMA = 0xd6d2ca, ROJO = 0xa3222a, ROJO_OSC = 0x4a1417;
  const PERSIANA = 0xd3d4d3, LINEA = 0xa4a7a8, LADRILLO = 0x8a5a48, MARCO = 0xe6e6e2;
  const OSCURO = 0x2c3436, ESMERIL = 0x929b9a, GRIS = 0x8b8a86;
  const W = 0.2;    // front glass plane
  const L = 0.9;    // left wall plane

  // ---------- main volumes ----------
  caja(L, 14.95, 0, 4.95, W, 18.6, 'liso', BLANCO);
  caja(1.75, 14.95, 0, 4.95, 18.6, 22.4, 'concreto', 0xbdb8ae);
  techo(L, 14.9, W, 18.6, 4.97, 'concreto', 0x7d7b77);
  techo(1.75, 14.9, 18.6, 22.4, 4.97, 'concreto', 0x7d7b77);
  // rear parapets
  caja(1.75, 14.95, 4.9, 5.3, 22.2, 22.4, 'concreto', 0xb0aba2);
  caja(1.75, 1.95, 4.9, 5.3, 18.6, 22.2, 'concreto', 0xb0aba2);
  caja(L, 1.95, 4.9, 5.3, 18.4, 18.6, 'concreto', 0xb0aba2);

  // right party wall, higher than the fascia
  caja(14.88, 15.07, 0, 6.2, 0.9, 22.4, 'concreto', 0xb9bab8);
  pano('izq', 0.9, 22.4, 4.97, 6.2, 14.87, 'concreto', 0x55534e);

  // low gabled red roof behind the fascia
  caja(8.6, 14.88, 4.9, 5.75, 4.5, 22.2, 'liso', 0x8c2f2c);
  cuad([8.6, 5.75, 4.5], [11.74, 6.6, 4.5], [14.88, 5.75, 4.5], [11.74, 5.75, 4.5], 'liso', 0x9a2f2d);
  cuad([8.6, 5.75, 22.2], [11.74, 6.6, 22.2], [14.88, 5.75, 22.2], [11.74, 5.75, 22.2], 'liso', 0x9a2f2d);
  cuad([8.6, 5.75, 4.5], [11.74, 6.6, 4.5], [11.74, 6.6, 22.2], [8.6, 5.75, 22.2], 'liso', 0x8a4a38);
  cuad([14.88, 5.75, 4.5], [11.74, 6.6, 4.5], [11.74, 6.6, 22.2], [14.88, 5.75, 22.2], 'liso', 0x8a4a38);

  // ---------- projecting canopy and slatted fascia ----------
  const FZ = -0.84, FX = 0.3;
  caja(FX, 15.07, 4.0, 4.52, FZ, W + 0.05, 'liso', 0x77736f);
  caja(FX, 15.07, 4.52, 5.08, FZ, W + 0.05, 'liso', ROJO_OSC);
  caja(FX, L + 0.05, 4.0, 4.52, W, 18.6, 'liso', 0x77736f);
  caja(FX, L + 0.05, 4.52, 5.08, W, 18.6, 'liso', ROJO_OSC);
  // light soffit
  caja(FX, 15.07, 3.94, 4.0, FZ, W + 0.05, 'liso', CREMA);
  caja(FX, L + 0.05, 3.94, 4.0, W, 18.6, 'liso', CREMA);
  // front slats
  const nF = 92, pF = (15.07 - 0.25) / nF;
  for (let i = 0; i < nF; i++) {
    const a = 0.25 + i * pF, b = a + pF * 0.8;
    caja(a, b, 3.97, 4.52, FZ - 0.06, FZ + 0.01, 'liso', 0xe9e8e4);
    caja(a, b, 4.52, 5.3, FZ - 0.06, FZ + 0.01, 'liso', ROJO);
  }
  // left side slats
  const nL = 118, pL = (18.6 - FZ) / nL;
  for (let i = 0; i < nL; i++) {
    const a = FZ + i * pL, b = a + pL * 0.8;
    caja(FX - 0.06, FX + 0.01, 3.97, 4.52, a, b, 'liso', 0xe9e8e4);
    caja(FX - 0.06, FX + 0.01, 4.52, 5.3, a, b, 'liso', ROJO);
  }
  // right return of the fascia
  for (let i = 0; i < 6; i++) {
    const a = FZ + i * 0.17;
    pano('der', a, a + 0.135, 3.97, 4.52, 15.085, 'liso', 0xe9e8e4);
    pano('der', a, a + 0.135, 4.52, 5.08, 15.085, 'liso', ROJO);
  }
  // small floodlights
  for (const x of [1.5, 5.2, 10.0]) {
    caja(x, x + 0.24, 4.6, 4.7, FZ - 0.24, FZ, 'metal', 0x3a3a3c);
  }

  // ---------- D1 sign ----------
  caja(5.95, 7.7, 3.93, 6.12, -1.2, -0.8, 'metal', 0xc9cccb);
  pano('frente', 6.03, 7.62, 4.0, 6.05, -1.21, 'liso', 0xe8e9e7);
  pano('frente', 6.1, 7.55, 4.32, 6.0, -1.22, 'liso', 0xc9202a);
  aviso('frente', 6.35, 7.4, 5.73, 5.95, -1.235, 'Tiendas', { fondo: 0xc9202a, tinta: 0xffffff });
  aviso('frente', 6.1, 7.55, 4.02, 4.3, -1.235, 'de todos!', { fondo: 0xe8e9e7, tinta: 0x1c2a5c });
  const S = (px, py, z) => [6.1 + (px - 427) / 93 * 1.45, 6.0 - (py - 420) / 123 * 1.68, z];
  const abanico = (c, pts, z, col) => {
    for (let i = 0; i < pts.length; i += 2) {
      const a = pts[i], b = pts[(i + 1) % pts.length], d = pts[(i + 2) % pts.length];
      cuad(S(c[0], c[1], z), S(a[0], a[1], z), S(b[0], b[1], z), S(d[0], d[1], z), 'liso', col);
    }
  };
  abanico([462, 488], [[429, 462], [446, 452], [468, 450], [485, 460], [494, 478],
    [492, 498], [478, 518], [456, 538], [444, 522], [436, 494]], -1.235, 0xf4f4f2);
  abanico([459, 488], [[446, 472], [458, 470], [469, 478], [472, 491], [466, 503], [457, 510]], -1.245, 0xc9202a);
  const disco = (cx, cy, r, z, col) => {
    const n = 14, q = (k) => [cx + r * Math.cos(k * 2 * Math.PI / n), cy + r * Math.sin(k * 2 * Math.PI / n), z];
    for (let i = 0; i < n; i += 2) cuad([cx, cy, z], q(i), q(i + 1), q(i + 2), 'liso', col);
  };
  const dc = S(489, 469, 0);
  disco(dc[0], dc[1], 0.27, -1.255, 0xf2b632);
  cuad(S(484, 460, -1.265), S(490, 457, -1.265), S(497, 476, -1.265), S(491, 479, -1.265), 'liso', 0x1c2a5c);
  cuad(S(484, 460, -1.265), S(487, 464, -1.265), S(482, 470, -1.265), S(479, 466, -1.265), 'liso', 0x1c2a5c);
  cuad(S(485, 479, -1.265), S(501, 472, -1.265), S(503, 476, -1.265), S(487, 483, -1.265), 'liso', 0x1c2a5c);

  // ---------- main facade: piers, beams, plinths ----------
  caja(L, 1.55, 0, 3.96, 0, W + 0.02, 'liso', ROJO);
  caja(9.05, 9.8, 0, 3.96, 0, W + 0.02, 'liso', BLANCO);
  caja(14.5, 15.07, 0, 3.96, 0, 0.92, 'liso', ROJO);
  caja(1.55, 9.05, 3.6, 3.96, -0.08, W + 0.02, 'liso', CREMA);
  caja(9.7, 14.5, 3.6, 3.96, -0.12, W + 0.02, 'liso', CREMA);
  // slim white posts between bays
  for (const x of [1.55, 3.95, 6.45, 8.97, 10.64, 13.46, 14.42]) {
    caja(x, x + 0.1, 0, 3.62, 0, W + 0.02, 'liso', MARCO);
  }
  // brick plinths
  for (const t of [[1.65, 3.95], [6.55, 8.97], [9.8, 10.64], [13.56, 14.42]]) {
    caja(t[0], t[1], 0, 0.35, 0.01, W + 0.02, 'ladrillo', LADRILLO);
  }

  // roller shutter with its horizontal slats
  const persiana = (a0, a1, y0, y1) => {
    caja(a0, a1, y0, y1, 0.07, W + 0.02, 'metal', PERSIANA);
    const n = Math.max(2, Math.round((y1 - y0) / 0.11));
    for (let i = 1; i < n; i++) {
      const y = y0 + (y1 - y0) * i / n;
      pano('frente', a0, a1, y - 0.012, y + 0.012, 0.06, 'liso', LINEA);
    }
    caja(a0, a1, y0, y0 + 0.05, 0.04, W, 'metal', 0xc2c4c4);
  };
  persiana(1.65, 3.95, 3.28, 3.6);
  persiana(4.05, 6.45, 2.85, 3.6);
  persiana(6.55, 8.97, 3.3, 3.6);
  persiana(9.8, 10.64, 0.35, 3.6);
  persiana(13.56, 14.42, 0.35, 3.6);
  persiana(10.74, 13.46, 2.5, 3.6);
  // shutter locks
  caja(5.13, 5.33, 2.92, 3.04, 0.03, 0.1, 'metal', 0xb4b6b6);
  caja(12.0, 12.2, 2.57, 2.69, 0.03, 0.1, 'metal', 0xb4b6b6);

  // left shop window
  ventana('frente', 1.65, 3.95, 0.35, 3.28, W, { vidrio: OSCURO, marco: MARCO, nx: 3, ny: 3, grosor: 0.06 });
  pano('frente', 1.8, 2.35, 1.0, 1.85, W - 0.05, 'liso', 0x6fa3b5);
  pano('frente', 1.87, 2.28, 1.3, 1.7, W - 0.06, 'liso', 0xe2cf75);
  pano('frente', 3.22, 3.85, 1.0, 1.95, W - 0.05, 'liso', 0xd9d5cf);
  rejilla(3.26, 3.81, 1.05, 1.88, 3, 4, (a0, a1, y0, y1, i, j) => {
    pano('frente', a0, a1, y0, y1, W - 0.06, 'liso', [0xc98f8b, 0x9db2bd, 0xd5bc83][(i + j) % 3]);
  }, { margenX: 0.03, margenY: 0.03 });

  // second shop window: clear top row, frosted lower rows
  ventana('frente', 6.55, 8.97, 2.28, 3.3, W, { vidrio: 0x232b2c, marco: MARCO, nx: 3, ny: 1, grosor: 0.05 });
  ventana('frente', 6.55, 8.97, 0.35, 2.28, W, { vidrio: ESMERIL, marco: MARCO, nx: 3, ny: 2, grosor: 0.05 });
  pano('frente', 8.45, 8.67, 1.38, 1.7, W - 0.05, 'liso', 0xf0f0ee);
  pano('frente', 8.49, 8.63, 1.5, 1.6, W - 0.06, 'liso', 0x6d86b8);

  // entrance: transom, side lights and two leaves
  caja(4.05, 6.45, 0, 0.06, 0.02, W + 0.02, 'concreto', GRIS);
  ventana('frente', 4.05, 6.45, 2.45, 2.85, W, { vidrio: OSCURO, marco: MARCO, nx: 4, ny: 1, grosor: 0.05 });
  ventana('frente', 4.05, 4.3, 0.06, 2.45, W, { vidrio: OSCURO, marco: MARCO, nx: 1, ny: 2, grosor: 0.04 });
  ventana('frente', 5.88, 6.45, 0.06, 2.45, W, { vidrio: OSCURO, marco: MARCO, nx: 1, ny: 2, grosor: 0.05 });
  for (const x of [4.3, 5.09]) {
    ventana('frente', x, x + 0.79, 0.06, 0.92, W, { vidrio: 0x3a4445, marco: MARCO, grosor: 0.08, saliente: 0.08 });
    ventana('frente', x, x + 0.79, 0.92, 2.45, W, { vidrio: 0x3a4445, marco: MARCO, grosor: 0.08, saliente: 0.08 });
  }
  caja(5.02, 5.06, 0.95, 1.4, 0.06, 0.14, 'metal', 0x9a9c9c);
  // stop hand
  disco(4.7, 1.67, 0.26, W - 0.09, 0xd3303a);
  pano('frente', 4.62, 4.78, 1.5, 1.68, W - 0.1, 'liso', 0xf5f5f5);
  for (let i = 0; i < 4; i++) {
    pano('frente', 4.62 + i * 0.042, 4.652 + i * 0.042, 1.67, 1.79 + (i === 1 || i === 2 ? 0.04 : 0), W - 0.1, 'liso', 0xf5f5f5);
  }
  cuad([4.78, 1.53, W - 0.1], [4.78, 1.6, W - 0.1], [4.85, 1.69, W - 0.1], [4.87, 1.65, W - 0.1], 'liso', 0xf5f5f5);
  // blue poster and service notice
  pano('frente', 5.2, 5.77, 1.2, 2.28, W - 0.09, 'liso', 0x2848a0);
  aviso('frente', 5.22, 5.75, 1.75, 1.97, W - 0.1, 'TUS FAVORITOS', { fondo: 0x2848a0, tinta: 0xf5e04a });
  pano('frente', 5.29, 5.45, 1.24, 1.52, W - 0.1, 'liso', 0xc7d4e4);
  pano('frente', 5.52, 5.68, 1.24, 1.5, W - 0.1, 'liso', 0xd9a48c);
  pano('frente', 5.2, 5.77, 0.5, 1.16, W - 0.09, 'liso', 0xe9ebea);
  aviso('frente', 5.23, 5.74, 0.92, 1.1, W - 0.1, 'Horario de atención', { fondo: 0xe9ebea, tinta: 0x2f4a55 });
  // green entrance sticker
  disco(6.17, 1.63, 0.25, W - 0.08, 0xa6c93a);
  aviso('frente', 5.97, 6.37, 1.52, 1.64, W - 0.09, 'ENTRADA', { fondo: 0xa6c93a, tinta: 0xffffff });

  // right double door
  caja(10.74, 13.46, 0, 0.08, 0.02, W + 0.02, 'concreto', GRIS);
  for (const x of [10.74, 12.1]) {
    caja(x, x + 1.36, 0.08, 0.46, 0.13, W + 0.02, 'metal', 0xd9d8d2);
    ventana('frente', x, x + 1.36, 0.46, 1.3, W, { vidrio: 0x7d8584, marco: 0xdcdad3, grosor: 0.1, saliente: 0.08 });
    ventana('frente', x, x + 1.36, 1.3, 2.5, W, { vidrio: 0x868e8d, marco: 0xdcdad3, grosor: 0.1, saliente: 0.08 });
    pano('frente', x + 0.1, x + 1.26, 2.2, 2.4, W - 0.04, 'vidrio', 0x20282a);
    // blue graffiti strokes
    for (let k = 0; k < 7; k++) {
      const g = x + 0.24 + k * 0.13, up = k % 2 === 0;
      cuad([g, up ? 0.15 : 0.38, 0.12], [g + 0.025, up ? 0.15 : 0.38, 0.12],
        [g + 0.155, up ? 0.38 : 0.15, 0.12], [g + 0.13, up ? 0.38 : 0.15, 0.12], 'liso', 0x4d82b8);
    }
  }
  caja(12.16, 12.2, 1.15, 1.45, 0.05, 0.13, 'metal', 0x77797a);

  // small plates on the piers
  disco(9.4, 2.2, 0.13, -0.015, 0x6b1f20);
  aviso('frente', 9.31, 9.49, 2.15, 2.25, -0.025, 'G4S', { fondo: 0x6b1f20, tinta: 0xffffff });
  pano('frente', 9.28, 9.48, 1.1, 1.4, -0.015, 'liso', 0xf5f5f3);
  pano('frente', 9.32, 9.44, 1.2, 1.3, -0.025, 'liso', 0x8093b8);
  aviso('frente', 1.0, 1.45, 2.75, 2.95, -0.015, 'Carrera', { fondo: 0x35463f, tinta: 0xe8e8e8 });
  caja(10.05, 10.5, 3.72, 3.88, -0.16, -0.1, 'liso', 0x3b3b3d);
  caja(14.68, 14.95, 3.2, 3.38, -0.3, 0.02, 'metal', 0xdededa);
  pano('frente', 14.78, 15.0, 1.3, 1.85, -0.015, 'liso', 0xe4e2dc);

  // ---------- left side facade ----------
  const PX = 0.76;
  caja(PX, L + 0.02, 0, 3.96, 0, 1.45, 'liso', ROJO);
  caja(PX, L + 0.02, 0, 3.96, 17.2, 18.6, 'liso', ROJO);
  caja(PX, L + 0.02, 3.3, 3.96, 1.45, 17.2, 'liso', BLANCO);
  caja(PX + 0.02, L + 0.02, 0, 0.4, 1.45, 17.2, 'ladrillo', LADRILLO);
  aviso('izq', 0.45, 1.0, 2.75, 2.95, PX - 0.015, 'Calle', { fondo: 0x35463f, tinta: 0xe8e8e8 });
  const vanos = [[1.6, 5.0], [5.9, 9.3], [10.2, 13.6], [14.5, 17.05]];
  let previo = 1.45;
  for (const v of vanos) {
    caja(PX, L + 0.02, 0, 3.32, previo, v[0], 'liso', BLANCO);
    const n = v[1] - v[0] > 3 ? 4 : 3;
    ventana('izq', v[0], v[1], 2.3, 3.3, L, { vidrio: OSCURO, marco: MARCO, nx: n, ny: 1, grosor: 0.05 });
    ventana('izq', v[0], v[1], 0.4, 2.3, L, { vidrio: ESMERIL, marco: MARCO, nx: n, ny: 2, grosor: 0.05 });
    previo = v[1];
  }
  caja(PX, L + 0.02, 0, 3.32, previo, 17.2, 'liso', BLANCO);

  // ---------- right party wall: painted mural ----------
  const R = 15.08;
  pano('der', 0.95, 11.5, 0, 0.3, R, 'liso', 0x24272b);
  pano('der', 0.95, 11.5, 0.3, 3.4, R, 'liso', 0x1d3f93);
  pano('der', 0.95, 11.5, 3.4, 4.0, R, 'liso', 0x26282b);
  const alturas = [2.7, 3.0, 2.55, 3.1, 2.8, 2.6, 3.05, 2.75, 2.95, 2.6];
  for (let i = 0; i < alturas.length; i++) {
    pano('der', 1.0 + i * 1.04, 1.9 + i * 1.04, 2.25, alturas[i], 15.086, 'liso', i % 2 ? 0x35a7b8 : 0x57bfc0);
  }
  aviso('der', 1.3, 4.3, 1.6, 2.15, 15.092, 'CAMIONETAS PLACA BLANCA', { fondo: 0x1d3f93, tinta: 0xffffff });
  aviso('der', 1.3, 4.3, 1.05, 1.55, 15.092, 'CON TRABAJO', { fondo: 0x1d3f93, tinta: 0xffffff });
  aviso('der', 7.9, 11.1, 1.3, 2.1, 15.092, 'COMPRA TU CAMIONETA', { fondo: 0x1d3f93, tinta: 0xffffff });
  pano('der', 5.4, 6.9, 0.7, 2.2, 15.092, 'liso', 0x20283c);

  // ---------- rear facade ----------
  ventana('fondo', 3.2, 4.6, 2.4, 3.3, 22.4, { vidrio: OSCURO, marco: 0xb8b8b4, nx: 2, ny: 1 });
  ventana('fondo', 7.0, 8.4, 2.4, 3.3, 22.4, { vidrio: OSCURO, marco: 0xb8b8b4, nx: 2, ny: 1 });
  caja(10.8, 11.9, 0, 2.2, 22.35, 22.46, 'metal', 0x6f7374);
}
