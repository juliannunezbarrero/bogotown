export const medidas = { ancho: 19.1, fondo: 19.6, alto: 7.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ROSA = 0xcfa99f, ROSA_OSC = 0xa98579, MURO = 0x4b4e57, GRIS = 0x68707b,
        FASCIA = 0x565d68, CAPA = 0x7b838d, OSCURO = 0x24272c, VID = 0x20282e,
        ROJO = 0xb42b35, NEGRO = 0x1d1e21, CREMA = 0xd9cfb8, BLANCO = 0xf0eeea;

  // polyline drawn as thick strokes on a plane facing the street
  const trazo = (pts, w, z, col) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const [ax, ay] = pts[i], [bx, by] = pts[i + 1];
      const L = Math.hypot(bx - ax, by - ay) || 1;
      const ux = (bx - ax) / L, uy = (by - ay) / L, h = w / 2, e = w * 0.3;
      const x0 = ax - ux * e, y0 = ay - uy * e, x1 = bx + ux * e, y1 = by + uy * e;
      cuad([x0 - uy * h, y0 + ux * h, z], [x1 - uy * h, y1 + ux * h, z],
           [x1 + uy * h, y1 - ux * h, z], [x0 + uy * h, y0 - ux * h, z], 'liso', col);
    }
  };
  const aro = (cx, cy, rx, ry, n) => {
    const p = [];
    for (let i = 0; i <= n; i++) {
      const a = i / n * Math.PI * 2;
      p.push([cx + rx * Math.cos(a), cy + ry * Math.sin(a)]);
    }
    return p;
  };
  const cilindro = (cx, cz, r, y0, y1, mat, col) => {
    const n = 16;
    for (let i = 0; i < n; i++) {
      const a = i / n * Math.PI * 2, b = (i + 1) / n * Math.PI * 2;
      const ax = cx + r * Math.cos(a), az = cz + r * Math.sin(a);
      const bx = cx + r * Math.cos(b), bz = cz + r * Math.sin(b);
      cuad([ax, y0, az], [bx, y0, bz], [bx, y1, bz], [ax, y1, az], mat, col);
    }
  };

  // ---------- MAIN VOLUME ----------
  caja(6.6, 15.6, 0, 3.2, 0.6, 18.7, 'liso', ROSA);
  caja(6.6, 15.6, 3.2, 6.0, 0.6, 18.7, 'liso', MURO);
  // Roof slab / deep fascia, stepped along the left side
  caja(6.02, 16.05, 5.95, 6.8, -0.1, 2.9, 'liso', FASCIA);
  caja(6.3, 15.75, 5.95, 6.8, 2.9, 18.7, 'liso', FASCIA);
  caja(6.04, 6.6, 5.95, 6.8, 5.0, 7.5, 'liso', FASCIA);
  // Lighter projecting cap, forming a low parapet
  caja(5.96, 16.09, 6.8, 7.0, -0.18, 0.15, 'liso', CAPA);
  caja(5.96, 6.3, 6.8, 7.0, 0.15, 2.95, 'liso', CAPA);
  caja(15.8, 16.09, 6.8, 7.0, 0.15, 2.68, 'liso', CAPA);
  caja(6.24, 6.5, 6.8, 7.0, 2.95, 18.7, 'liso', CAPA);
  caja(15.55, 15.8, 6.8, 7.0, 2.68, 18.7, 'liso', CAPA);
  caja(6.5, 15.55, 6.8, 7.0, 18.45, 18.7, 'liso', CAPA);
  caja(6.0, 6.7, 6.8, 7.12, 4.95, 7.55, 'liso', CAPA);
  techo(6.3, 15.8, 0.15, 18.45, 6.82, 'concreto', 0x6d7073);
  // Rooftop volume and equipment
  caja(8.2, 12.2, 6.8, 7.5, 9.5, 13.5, 'liso', 0x484c54);
  caja(8.1, 12.3, 7.5, 7.6, 9.4, 13.6, 'metal', 0x747a80);
  caja(13.2, 14.3, 6.8, 7.45, 7.5, 8.5, 'metal', 0x9a9d9e);
  // Soffit moulding
  caja(6.5, 15.65, 5.78, 5.95, 0.42, 0.6, 'liso', GRIS);

  // ---------- CORNER ROUND COLUMNS ----------
  for (const cx of [6.62, 15.47]) {
    cilindro(cx, 0.5, 0.49, 0, 3.2, 'liso', ROSA);
    cilindro(cx, 0.5, 0.49, 3.2, 5.95, 'liso', GRIS);
    for (const y of [1.05, 2.1]) cilindro(cx, 0.5, 0.496, y, y + 0.03, 'liso', ROSA_OSC);
    cilindro(cx, 0.5, 0.496, 3.18, 3.23, 'liso', 0x3e434b);
    cilindro(cx, 0.5, 0.496, 4.55, 4.58, 'liso', 0x4a515b);
  }

  // ---------- SQUARE GROOVED PIERS ----------
  const pilar = (x0, x1, z0, z1, cara, p) => {
    caja(x0, x1, 0, 3.2, z0, z1, 'liso', ROSA);
    caja(x0, x1, 3.2, 5.95, z0, z1, 'liso', GRIS);
    for (let y = 0.55; y < 5.9; y += 0.55) {
      const c = y < 3.2 ? ROSA_OSC : 0x474e58;
      pano(cara, z0, z1, y, y + 0.03, p, 'liso', c);
      pano('frente', x0, x1, y, y + 0.03, z0 - 0.01, 'liso', c);
    }
  };
  pilar(6.1, 6.7, 1.1, 2.4, 'izq', 6.09);
  pilar(6.1, 6.7, 5.2, 7.2, 'izq', 6.09);
  pilar(6.12, 6.7, 11.2, 12.4, 'izq', 6.11);
  pilar(15.5, 16.05, 1.1, 2.3, 'der', 16.06);

  // ---------- FRONT, GROUND FLOOR ----------
  caja(7.05, 10.7, 0, 0.32, 0.35, 0.6, 'liso', ROSA);
  caja(12.4, 15.05, 0, 0.32, 0.35, 0.6, 'liso', ROSA);
  ventana('frente', 7.2, 10.55, 0.35, 2.65, 0.6, {vidrio: 0x3b3a36, marco: 0x4a4038, grosor: 0.07, nx: 3, ny: 1});
  ventana('frente', 12.6, 14.9, 0.35, 2.65, 0.6, {vidrio: 0x3b3a36, marco: 0x4a4038, grosor: 0.07, nx: 2, ny: 1});
  // pale curtains at the edges of the shop windows
  pano('frente', 10.05, 10.47, 0.43, 2.57, 0.57, 'liso', 0xcfd4d0);
  pano('frente', 7.28, 7.5, 0.43, 2.57, 0.57, 'liso', 0xb9c0bd);
  pano('frente', 12.68, 13.02, 0.43, 2.57, 0.57, 'liso', 0xcfd4d0);
  // Rail and string course between storeys
  caja(7.05, 10.7, 2.78, 2.84, 0.5, 0.6, 'metal', 0x7d5c50);
  caja(12.4, 15.05, 2.78, 2.84, 0.5, 0.6, 'metal', 0x7d5c50);
  caja(7.05, 15.05, 3.17, 3.3, 0.45, 0.6, 'liso', GRIS);
  // Projecting Morena Clara pier with grey cap
  caja(10.7, 12.4, 0, 3.05, 0.02, 0.6, 'liso', ROSA);
  caja(10.6, 12.5, 3.05, 3.2, -0.08, 0.6, 'liso', GRIS);
  caja(10.55, 12.55, 3.2, 3.32, -0.13, 0.6, 'liso', CAPA);
  for (const y of [0.55, 1.1, 1.65])
    pano('frente', 10.7, 12.4, y, y + 0.025, 0.01, 'liso', ROSA_OSC);
  aviso('frente', 10.8, 12.3, 2.45, 2.92, 0.0, 'Morena', {fondo: ROSA, tinta: 0x80583f});
  aviso('frente', 10.95, 12.3, 1.98, 2.45, 0.0, 'Clara', {fondo: ROSA, tinta: 0x80583f});

  // ---------- FRONT, UPPER FLOOR ----------
  for (const [a, b, n] of [[7.2, 8.65, 1], [9.1, 10.6, 1], [11.05, 12.45, 1], [12.95, 14.9, 2]])
    ventana('frente', a, b, 3.65, 5.5, 0.6, {vidrio: VID, marco: OSCURO, grosor: 0.07, nx: n, ny: 1});

  // ---------- SCHOOL OF ROCK LETTERS ----------
  const S = [[[.6,.82],[.45,1],[.15,1],[0,.85],[0,.67],[.15,.55],[.45,.46],[.6,.34],[.6,.15],[.45,0],[.15,0],[0,.18]]];
  const C = [[[.6,.8],[.45,1],[.18,1],[0,.8],[0,.2],[.18,0],[.45,0],[.6,.2]]];
  const H = [[[0,0],[0,1]], [[.6,0],[.6,1]], [[0,.5],[.6,.5]]];
  const O = [aro(.3, .5, .32, .5, 12)];
  const Lt = [[[0,1],[0,0],[.55,0]]];
  const R = [[[0,0],[0,1],[.42,1],[.6,.86],[.6,.62],[.42,.48],[0,.48]], [[.3,.48],[.62,0]]];
  const K = [[[0,0],[0,1]], [[.6,1],[.05,.45]], [[.22,.6],[.64,0]]];
  const o = [aro(.17, .52, .17, .22, 8)];
  const f = [[[.36,.98],[.22,1],[.14,.88],[.14,.15]], [[0,.66],[.32,.66]]];
  const letras = [[S,.45],[C,.45],[H,.46],[O,.47],[O,.47],[Lt,.42],[o,.25],[f,.29],[R,.46],['roja',.48],[C,.45],[K,.45]];
  let cx = 6.98;
  const alt = 0.6, by = 6.09;
  for (const [g, av] of letras) {
    const roja = g === 'roja';
    const chica = g === o || g === f;
    for (const linea of (roja ? O : g)) {
      const pts = linea.map(([u, v]) => [cx + u * alt, by + v * alt]);
      trazo(pts.map(([x, y]) => [x + 0.025, y - 0.025]), chica ? 0.1 : 0.15, -0.13, 0x17181a);
      trazo(pts, chica ? 0.055 : 0.095, -0.17, roja ? 0xd5343c : BLANCO);
    }
    if (roja) {
      trazo(aro(cx + .18, by + .29, .065, .075, 8), 0.09, -0.175, 0xd5343c);
      trazo([[cx + .18, by + .38], [cx + .26, by + .52]], 0.04, -0.18, BLANCO);
    }
    cx += av;
  }

  // ---------- LEFT SIDE ----------
  // Glazed side entrance
  ventana('izq', 2.65, 4.95, 0.05, 2.65, 6.6, {vidrio: 0x86969a, marco: 0xd8d8d2, grosor: 0.08, nx: 2, ny: 1});
  caja(6.35, 6.6, 2.8, 2.95, 2.4, 5.2, 'liso', ROSA_OSC);
  ventana('izq', 2.75, 4.85, 3.65, 5.5, 6.6, {vidrio: VID, marco: OSCURO, nx: 2, ny: 1});
  rejilla(7.5, 10.9, 3.65, 5.5, 2, 1, (a, b, c, d) =>
    ventana('izq', a, b, c, d, 6.6, {vidrio: VID, marco: OSCURO}), {margenX: 0.15, margenY: 0});
  ventana('izq', 7.8, 10.6, 0.5, 2.6, 6.6, {vidrio: 0x353a3b, marco: 0x4a4038, nx: 3, ny: 1});
  ventana('izq', 12.7, 14.2, 3.65, 5.5, 6.6, {vidrio: VID, marco: OSCURO});
  caja(6.5, 6.6, 3.17, 3.3, 2.4, 14.4, 'liso', GRIS);

  // ---------- RECESSED RIGHT WING ----------
  caja(15.6, 18.95, 0, 5.8, 3.2, 18.7, 'liso', MURO);
  caja(15.6, 19.0, 5.8, 6.3, 2.85, 18.7, 'liso', GRIS);
  caja(15.6, 19.02, 6.3, 6.42, 2.78, 18.7, 'liso', CAPA);
  techo(15.8, 18.9, 3.0, 18.6, 6.43, 'concreto', 0x6d7073);
  ventana('frente', 16.3, 18.65, 3.35, 5.65, 3.2, {vidrio: 0x34424a, marco: NEGRO, grosor: 0.08, nx: 4, ny: 3});
  // Dark entrance gate
  caja(16.45, 17.85, 0, 2.5, 3.12, 3.2, 'metal', NEGRO);
  for (let i = 0; i < 9; i++)
    caja(16.52 + i * 0.155, 16.56 + i * 0.155, 0.05, 2.45, 3.07, 3.12, 'metal', 0x3a3d42);
  caja(18.1, 18.35, 1.4, 1.75, 3.1, 3.2, 'metal', 0xb8babb);
  caja(18.7, 18.95, 0, 5.8, 3.0, 3.2, 'liso', GRIS);
  pano('der', 3.2, 18.7, 3.17, 3.27, 18.96, 'liso', GRIS);

  // ---------- PAJAROLIMON: REAR LEFT WING ----------
  // Cream shopfront, set back below the red box
  caja(1.4, 6.6, 0, 3.2, 15.2, 19.2, 'liso', CREMA);
  caja(1.4, 6.05, 3.2, 6.0, 14.6, 19.2, 'metal', ROJO);
  caja(6.05, 6.6, 3.2, 6.0, 14.6, 19.2, 'liso', MURO);
  caja(1.35, 6.08, 6.0, 6.15, 14.52, 19.2, 'liso', 0xb9bab8);
  // Red corrugated cladding above and below the window
  for (let x = 1.55; x < 5.95; x += 0.2) {
    caja(x, x + 0.08, 5.6, 5.98, 14.56, 14.6, 'metal', 0x962029);
    caja(x, x + 0.08, 3.24, 3.62, 14.56, 14.6, 'metal', 0x962029);
  }
  ventana('frente', 1.65, 5.8, 3.68, 5.55, 14.6, {vidrio: VID, marco: 0x8e1e27, grosor: 0.09, nx: 3, ny: 1});
  // small posters in the upper window
  for (let i = 0; i < 9; i++) {
    const x = 1.95 + i * 0.41, y = 3.95 + (i % 3) * 0.13;
    pano('frente', x, x + 0.24, y, y + 0.34, 14.57, 'liso', [0xb8b0a0, 0x8c3b32, 0x6f8790][i % 3]);
  }
  // Sign band
  caja(1.4, 6.05, 2.78, 3.2, 14.6, 15.2, 'liso', 0xe4dccb);
  aviso('frente', 1.5, 5.95, 2.8, 3.18, 14.58, 'PAJAROLIMÓN  café', {fondo: 0xe4dccb, tinta: 0x3a332e});
  // Cream awning
  inclinado(1.4, 6.0, 2.42, 14.45, 2.8, 15.2, 'liso', 0xe2d6bd);
  cuad([1.4, 2.25, 14.45], [6.0, 2.25, 14.45], [6.0, 2.42, 14.45], [1.4, 2.42, 14.45], 'liso', 0xd2c5aa);
  cuad([1.4, 2.42, 14.45], [1.4, 2.42, 15.2], [1.4, 2.8, 15.2], [1.4, 2.8, 15.2], 'liso', 0xd2c5aa);
  ventana('frente', 1.75, 4.4, 0.8, 2.3, 15.2, {vidrio: 0x5a4a32, marco: 0xe8dfca, grosor: 0.09, nx: 2, ny: 1});
  ventana('frente', 4.7, 5.8, 0.03, 2.3, 15.2, {vidrio: 0x4a3b2a, marco: 0x5a4632, grosor: 0.09, nx: 2, ny: 1});

  // Black corrugated stair volume
  caja(0.05, 1.4, 0, 6.05, 17.3, 19.2, 'metal', NEGRO);
  for (let x = 0.1; x < 1.35; x += 0.16)
    caja(x, x + 0.06, 3.0, 6.05, 17.26, 17.3, 'metal', 0x303236);
  caja(0.05, 1.4, 6.05, 6.15, 17.2, 19.2, 'metal', 0x3a3c40);
  // Flame-like round emblem
  trazo(aro(0.72, 4.65, 0.34, 0.34, 14), 0.06, 17.24, CREMA);
  trazo([[0.72, 5.25], [0.62, 4.95], [0.82, 4.75], [0.72, 4.5], [0.6, 4.65]], 0.06, 17.235, CREMA);
  // Exterior stair
  const N = 14;
  for (let i = 0; i < N; i++) {
    const z = 14.5 + i * 0.2;
    caja(0.08, 1.38, 0, (i + 1) * 3.0 / N, z, 17.3, 'concreto', i % 2 ? 0x4a4c50 : 0x414347);
  }
  // Sloping black handrail with posts standing on the treads
  for (let i = 0; i < N; i += 2) {
    const z = 14.58 + i * 0.2, y = (i + 1) * 3.0 / N;
    caja(1.3, 1.35, y - 0.02, y + 0.92, z, z + 0.05, 'metal', NEGRO);
  }
  cuad([1.32, 1.06, 14.55], [1.32, 3.86, 17.3], [1.32, 3.94, 17.3], [1.32, 1.14, 14.55], 'metal', NEGRO);

  // Roofs of the rear wing
  techo(1.4, 6.0, 14.6, 19.15, 6.16, 'concreto', 0x85878a);

  // ---------- BACK ----------
  for (const [a, b] of [[7.4, 9.2], [10.2, 12.0], [13.0, 14.8], [16.3, 18.1]]) {
    ventana('fondo', a, b, 3.8, 5.3, 18.7, {vidrio: VID, marco: OSCURO, nx: 2, ny: 1});
  }
  ventana('fondo', 7.4, 9.2, 1.0, 2.5, 18.7, {vidrio: VID, marco: OSCURO, nx: 2, ny: 1});
  caja(10.6, 11.6, 0, 2.2, 18.7, 18.76, 'metal', 0x3b3e43);
  ventana('fondo', 2.4, 4.8, 3.9, 5.2, 19.2, {vidrio: VID, marco: 0x8e1e27, nx: 2, ny: 1});
}
