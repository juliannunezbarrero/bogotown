export const medidas = { ancho: 26.2, fondo: 15.9, alto: 9.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xcdbc9a, FASCIA = 0xa29c8b, LADR = 0x8f5241, POSTE = 0xb5ab95;
  const MARCO = 0x453b34, VID = 0x3c444a, NEGRO = 0x17181a, CELESTE = 0x8fb3c2;
  const LARGO = 21.107, ux = 0.8291, uz = -0.5591;
  // Oblique main facade: s = distance along it, d = outward offset from lot edge
  const P = (s, y, d) => [1.9 + ux * s + uz * d, y, 12.1 + uz * s - ux * d];

  function bloque(s0, s1, y0, y1, d0, d1, m, c){
    const a = P(s0, y0, d0), b = P(s1, y0, d0), e = P(s1, y0, d1), f = P(s0, y0, d1);
    const A = P(s0, y1, d0), B = P(s1, y1, d0), E = P(s1, y1, d1), F = P(s0, y1, d1);
    cuad(f, e, E, F, m, c);
    cuad(a, f, F, A, m, c);
    cuad(e, b, B, E, m, c);
    cuad(A, F, E, B, m, c);
    cuad(a, b, e, f, m, c);
  }
  function placa(s0, s1, y0, y1, d, m, c){
    cuad(P(s0, y0, d), P(s1, y0, d), P(s1, y1, d), P(s0, y1, d), m, c);
  }
  function vent(s0, s1, y0, y1, d, cortes, vidrio, marco, g){
    placa(s0, s1, y0, y1, d + 0.02, 'vidrio', vidrio);
    const q = d + 0.08;
    bloque(s0, s1, y0, y0 + g, d, q, 'metal', marco);
    bloque(s0, s1, y1 - g, y1, d, q, 'metal', marco);
    bloque(s0, s0 + g, y0, y1, d, q, 'metal', marco);
    bloque(s1 - g, s1, y0, y1, d, q, 'metal', marco);
    for (const t of cortes) {
      const s = s0 + (s1 - s0) * t;
      bloque(s - g / 2, s + g / 2, y0, y1, d, q, 'metal', marco);
    }
  }

  // Complete footprint prism, inset i from the oblique facade
  function prisma(i, xl, xr, zf, zb, y0, y1, m, c, ct){
    const sa = (xl - 1.9 + uz * i) / ux;
    const sb = (12.1 + ux * i - zf) / -uz;
    const a = P(sa, 0, -i), b = P(sb, 0, -i);
    const A = [xl, a[2]], B = [b[0], zf], C = [xr, zf], D = [xr, 11.85];
    const xe = 22.6, k = (xe - A[0]) / (D[0] - A[0]);
    const E = [xe, A[1] + (D[1] - A[1]) * k], F = [xe, zb], G = [xl, zb];
    const v = (p, y) => [p[0], y, p[1]];
    const pts = [A, B, C, D, E, F, G];
    for (let n = 0; n < pts.length; n++) {
      const p = pts[n], q = pts[(n + 1) % pts.length];
      cuad(v(p, y0), v(q, y0), v(q, y1), v(p, y1), m, c);
    }
    for (const y of [y0, y1]) {
      const col = y === y1 ? ct : c;
      cuad(v(A, y), v(B, y), v(C, y), v(D, y), m, col);
      cuad(v(A, y), v(E, y), v(F, y), v(G, y), m, col);
    }
  }

  // Stroke lettering for the oblique facade
  const LETRAS = {
    L: '060040', a: '044440000242', V: '062046', i: '2024|2526', t: '262040|0444',
    u: '04004044', l: '2620', Y: '0623|4623|2320', O: '0006464000', N: '00064046',
    I: '2026', S: '460603434000', H: '0006|4046|0343', P: '0006464303',
    E: '46060040|0333', R: '0006464303|2340', D: '00062644422000', M: '0006234640',
    C: '46060040', B: '00064643034340' + '00', A: '002640|1232', W: '0610233046'
  };
  function trazo(s0, y0, s1, y1, w, d, c){
    const l = Math.hypot(s1 - s0, y1 - y0) || 1;
    const a = (s1 - s0) / l * w / 2, b = (y1 - y0) / l * w / 2;
    cuad(P(s0 - a - b, y0 - b + a, d), P(s0 - a + b, y0 - b - a, d),
         P(s1 + a + b, y1 + b - a, d), P(s1 + a - b, y1 + b + a, d), 'liso', c);
  }
  function texto(t, s0, s1, y0, y1, d, w, c){
    const paso = (s1 - s0) / t.length;
    for (let n = 0; n < t.length; n++) {
      const def = LETRAS[t[n]];
      if (!def) continue;
      const o = s0 + paso * (n + 0.14);
      for (const pl of def.split('|')) {
        for (let k = 0; k + 3 < pl.length; k += 2) {
          trazo(o + paso * 0.72 * Number(pl[k]) / 4, y0 + (y1 - y0) * Number(pl[k + 1]) / 6,
                o + paso * 0.72 * Number(pl[k + 2]) / 4, y0 + (y1 - y0) * Number(pl[k + 3]) / 6, w, d, c);
        }
      }
    }
  }
  function grafiti(t, s0, s1, y0, y1, d, w, c){
    texto(t, s0, s1, y0, y1, d, w * 1.7, NEGRO);
    texto(t, s0, s1, y0, y1, d + 0.02, w, c);
  }

  // ---------- Volumes ----------
  prisma(1.2, 2.25, 25.85, 1.5, 15.8, 0, 2.75, 'concreto', 0xc3b595, 0xc3b595);
  prisma(0.4, 2.25, 25.85, 0.7, 15.8, 2.75, 5.6, 'concreto', POSTE, POSTE);
  prisma(0.1, 2.05, 26.05, 0.35, 15.86, 5.6, 6.3, 'concreto', FASCIA, FASCIA);
  prisma(0.05, 2.0, 26.1, 0.3, 15.88, 6.3, 6.42, 'concreto', 0xb4ae9d, 0x77716a);

  // Terracotta edging above the fascia
  const TEJA = 0xa8512f;
  bloque(0.35, 20.95, 6.42, 6.66, -0.38, -0.16, 'ladrillo', TEJA);
  caja(19.6, 26.0, 6.42, 6.6, 0.45, 0.65, 'ladrillo', TEJA);
  caja(25.8, 26.0, 6.42, 6.6, 0.65, 11.8, 'ladrillo', TEJA);
  caja(2.1, 2.3, 6.42, 6.66, 12.4, 15.8, 'ladrillo', TEJA);
  caja(2.3, 22.5, 6.42, 6.6, 15.62, 15.82, 'ladrillo', TEJA);

  // ---------- Upper floor, oblique facade ----------
  bloque(0.23, 21.04, 2.75, 4.1, -0.45, -0.2, 'liso', CREMA);
  bloque(0.23, 21.04, 4.06, 4.14, -0.45, -0.16, 'concreto', 0xb9aa8b);
  bloque(0.23, 0.5, 4.1, 5.6, -0.45, -0.2, 'concreto', POSTE);
  bloque(2.7, 3.8, 2.75, 5.6, -0.45, -0.17, 'ladrillo', LADR);
  bloque(19.3, 21.04, 2.95, 5.6, -0.45, -0.17, 'ladrillo', LADR);
  for (const [a, b] of [[6.7, 6.95], [9.8, 10.0], [12.9, 13.2], [16.2, 16.45]])
    bloque(a, b, 4.1, 5.6, -0.45, -0.2, 'concreto', POSTE);

  vent(0.5, 2.7, 4.14, 5.56, -0.4, [0.16, 0.82], 0x4a4f50, MARCO, 0.06);
  vent(3.8, 6.7, 4.14, 5.56, -0.4, [0.2, 0.8], 0x3a3f43, MARCO, 0.06);
  vent(6.95, 9.8, 4.14, 5.56, -0.4, [0.125, 0.25, 0.375, 0.5, 0.625, 0.75, 0.875], 0x596168, MARCO, 0.045);
  bloque(6.95, 9.8, 5.05, 5.09, -0.4, -0.32, 'metal', MARCO);
  vent(10.0, 12.9, 4.14, 5.56, -0.4, [0.17, 0.8], VID, MARCO, 0.06);
  vent(13.2, 16.2, 4.14, 5.56, -0.4, [0.14, 0.82], 0x4b4b49, MARCO, 0.06);
  vent(16.45, 19.3, 4.14, 5.56, -0.4, [0.15, 0.5, 0.85], 0x85847d, MARCO, 0.06);

  grafiti('YONOIS', 0.6, 2.65, 4.25, 5.3, -0.3, 0.13, 0xb9d68a);
  grafiti('HYPER', 3.95, 6.6, 4.25, 5.35, -0.3, 0.17, 0xc3c6d6);
  grafiti('DEMON', 7.1, 9.7, 4.22, 5.0, -0.3, 0.13, 0x9db4d4);
  texto('BOM', 1.45, 2.05, 3.45, 3.85, -0.185, 0.05, NEGRO);
  texto('ER', 1.65, 2.05, 2.95, 3.35, -0.185, 0.05, NEGRO);
  texto('C', 5.45, 5.75, 3.72, 3.95, -0.185, 0.05, NEGRO);
  texto('R', 5.45, 5.75, 3.42, 3.65, -0.185, 0.05, NEGRO);
  texto('I', 5.45, 5.75, 3.14, 3.36, -0.185, 0.05, NEGRO);
  texto('M', 5.45, 5.75, 2.86, 3.08, -0.185, 0.05, NEGRO);

  // Sign on the fascia, downpipes
  bloque(10.3, 12.9, 5.58, 6.36, -0.2, -0.03, 'liso', 0x2a2522);
  texto('La Vitualla', 10.42, 12.8, 5.76, 6.16, -0.015, 0.045, 0xd9cfa6);
  bloque(13.0, 13.09, 2.3, 5.95, -0.2, -0.08, 'metal', 0x2b2a29);
  bloque(6.79, 6.86, 4.1, 6.3, -0.2, -0.07, 'metal', 0x6d6a62);

  // ---------- Upper floor, straight front section ----------
  caja(19.46, 25.9, 2.75, 4.1, 0.5, 0.75, 'liso', CREMA);
  caja(19.46, 25.9, 4.06, 4.14, 0.46, 0.75, 'concreto', 0xb9aa8b);
  caja(19.46, 19.75, 4.14, 5.6, 0.5, 0.75, 'ladrillo', LADR);
  caja(25.5, 25.9, 4.14, 5.6, 0.5, 0.75, 'concreto', POSTE);
  caja(22.52, 22.72, 4.14, 5.6, 0.52, 0.75, 'concreto', POSTE);
  ventana('frente', 19.75, 22.52, 4.14, 5.56, 0.7, {vidrio: 0x77766f, marco: MARCO, nx: 3, ny: 1});
  ventana('frente', 22.72, 25.5, 4.14, 5.56, 0.7, {vidrio: 0x77766f, marco: MARCO, nx: 3, ny: 1});

  // ---------- Ground floor, oblique facade (recessed) ----------
  const G = -1.2;
  // Boarded shopfront
  bloque(-0.15, 1.75, 0.2, 2.6, G - 0.05, G + 0.04, 'metal', 0x4a4034);
  placa(-0.07, 1.67, 0.3, 2.52, G + 0.06, 'liso', 0xc09a68);
  placa(0.78, 0.81, 0.3, 2.52, G + 0.07, 'liso', 0x94724a);
  texto('CHABA', 0.1, 1.5, 1.15, 1.7, G + 0.08, 0.06, NEGRO);
  placa(1.38, 1.62, 2.2, 2.42, G + 0.08, 'liso', 0xd0b52c);
  // Brick around the entrance door
  bloque(1.77, 2.32, 0, 2.75, G - 0.05, G + 0.06, 'ladrillo', LADR);
  placa(1.93, 2.13, 0.45, 1.5, G + 0.08, 'metal', 0x77756f);
  texto('OS', 1.8, 2.3, 1.75, 2.25, G + 0.08, 0.06, 0xc9c9c5);
  bloque(3.42, 3.75, 0, 2.75, G - 0.05, G + 0.06, 'ladrillo', LADR);
  bloque(2.32, 3.42, 0.3, 2.68, G - 0.05, G + 0.03, 'metal', 0x1d1e20);
  bloque(2.42, 2.84, 0.42, 2.55, G, G + 0.06, 'metal', 0x292a2c);
  bloque(2.9, 3.32, 0.42, 2.55, G, G + 0.06, 'metal', 0x292a2c);
  texto('C', 2.5, 3.25, 1.85, 2.35, G + 0.08, 0.045, 0xbfc1c1);
  texto('B', 2.5, 3.25, 1.2, 1.75, G + 0.08, 0.045, 0xbfc1c1);
  texto('W', 2.5, 3.25, 0.6, 1.1, G + 0.08, 0.045, 0xbfc1c1);
  bloque(2.0, 3.75, 0, 0.15, G - 0.05, -0.45, 'concreto', 0x85827a);
  bloque(2.15, 3.6, 0.15, 0.3, G - 0.05, -0.8, 'concreto', 0x918d84);
  // Purple mural
  bloque(3.8, 6.05, 0.05, 2.7, G - 0.05, G + 0.03, 'liso', 0x77798a);
  texto('RES', 3.92, 5.95, 0.5, 2.35, G + 0.05, 0.42, 0x4b3f78);
  texto('RES', 3.92, 5.95, 0.5, 2.35, G + 0.07, 0.25, 0x9c90c6);
  bloque(6.05, 6.25, 0, 2.75, G - 0.05, G + 0.08, 'concreto', 0x6b6558);

  // Light blue gates with bars and transoms
  function porton(s0, s1, tag, tinta){
    placa(s0, s1, 0.05, 2.7, G + 0.02, 'vidrio', 0x25292c);
    const m = (s0 + s1) / 2, q = G + 0.12;
    for (const s of [s0, m - 0.04, s1 - 0.08])
      bloque(s, s + 0.08, 0, 2.7, G, q, 'metal', CELESTE);
    for (const y of [0.05, 0.7, 2.15, 2.62])
      bloque(s0, s1, y, y + 0.07, G, q, 'metal', CELESTE);
    for (let k = 1; k < 14; k++) {
      const s = s0 + (s1 - s0) * k / 14;
      placa(s - 0.012, s + 0.012, 0.1, 2.65, G + 0.06, 'metal', 0xa7b9bf);
    }
    for (let k = 1; k < 9; k++)
      placa(s0, s1, 0.12 + k * 0.25, 0.14 + k * 0.25, G + 0.06, 'metal', 0x8b9ca2);
    grafiti(tag, s0 + 0.2, s1 - 0.15, 0.75, 1.9, G + 0.14, 0.17, tinta);
  }
  porton(6.3, 8.5, 'OTO', 0xb58ba6);
  porton(8.75, 10.95, 'SU', 0x2c2f33);
  bloque(8.5, 8.75, 0, 2.75, G - 0.05, G + 0.1, 'liso', 0x9fc0cc);

  // Yellow door
  bloque(11.1, 12.2, 0, 2.7, G - 0.05, G + 0.05, 'metal', 0xd49a1f);
  placa(11.3, 12.0, 0.2, 2.1, G + 0.07, 'vidrio', 0x33302c);
  placa(11.3, 12.0, 2.2, 2.6, G + 0.07, 'vidrio', 0x33302c);
  for (let k = 1; k < 5; k++)
    placa(11.3 + k * 0.14 - 0.012, 11.3 + k * 0.14 + 0.012, 0.2, 2.1, G + 0.085, 'metal', 0xb98a28);
  // Brick panel with tag
  bloque(12.25, 13.5, 0, 2.75, G - 0.05, G + 0.05, 'ladrillo', 0x84503f);
  texto('MU', 12.35, 13.4, 1.15, 2.0, G + 0.07, 0.1, 0x86c5c4);
  // Barred window
  vent(13.6, 14.9, 0.65, 2.65, G, [0.5], 0x3a4650, 0x34373b, 0.06);
  for (let k = 1; k < 9; k++)
    bloque(13.6 + k * 0.145 - 0.012, 13.6 + k * 0.145 + 0.012, 0.65, 2.65, G + 0.08, G + 0.11, 'metal', 0x25272a);
  bloque(13.6, 14.9, 1.6, 1.64, G + 0.08, G + 0.12, 'metal', 0x25272a);
  // Blue shopfront
  bloque(15.0, 18.0, 0, 0.6, G - 0.05, G + 0.08, 'liso', 0x5d8fbd);
  vent(15.0, 18.0, 0.6, 2.65, G, [0.25, 0.5, 0.75], 0x5a7180, 0x4b83b4, 0.07);
  bloque(15.0, 18.0, 2.05, 2.11, G, G + 0.08, 'metal', 0x4b83b4);
  texto('BOB', 16.2, 17.8, 1.05, 1.75, G + 0.1, 0.06, 0xc6d0d8);
  // Dark door and curtained glazing
  bloque(18.1, 19.05, 0.15, 2.65, G - 0.05, G + 0.05, 'metal', 0x2b2320);
  placa(18.28, 18.87, 0.4, 2.45, G + 0.07, 'vidrio', 0x3a3431);
  bloque(18.0, 19.15, 0, 0.15, G - 0.05, -0.7, 'ladrillo', 0x8a4b3a);
  vent(19.25, 20.55, 0.35, 2.65, G, [0.33, 0.66], 0xa9aca5, 0x6e6a62, 0.05);

  // ---------- Ground floor, straight front section ----------
  ventana('frente', 20.2, 22.6, 0.35, 2.6, 1.5, {vidrio: 0x9da19b, marco: 0x5f5a52, nx: 3, ny: 1});
  caja(22.75, 23.75, 0, 2.55, 1.44, 1.55, 'metal', 0x3a302b);
  pano('frente', 22.92, 23.58, 1.2, 2.35, 1.42, 'vidrio', 0x3b4248);
  ventana('frente', 23.95, 25.55, 0.8, 2.6, 1.5, {vidrio: 0x6d736f, marco: 0x5f5a52, nx: 2, ny: 1});

  // ---------- Left side ----------
  caja(2.2, 2.45, 2.75, 4.1, 12.15, 15.8, 'liso', CREMA);
  caja(2.2, 2.4, 4.1, 5.6, 12.15, 12.42, 'concreto', POSTE);
  ventana('izq', 12.42, 13.1, 4.14, 5.56, 2.25, {vidrio: 0x60686a, marco: MARCO, nx: 1, ny: 2});
  caja(2.18, 2.4, 4.1, 5.6, 13.1, 14.6, 'ladrillo', LADR);
  caja(2.2, 2.4, 4.1, 5.6, 14.6, 15.8, 'liso', 0xc9c8c1);
  ventana('izq', 14.85, 15.5, 4.2, 5.45, 2.2, {vidrio: 0x65716f, marco: 0x8b8878, nx: 1, ny: 2});
  // Low annex
  caja(0.1, 2.25, 0, 2.8, 13.38, 15.8, 'concreto', 0xbcae90);
  caja(0.1, 2.25, 2.8, 3.5, 13.38, 15.8, 'ladrillo', 0x95553f);
  caja(0.08, 2.25, 3.5, 3.58, 13.35, 15.82, 'concreto', 0x8d8577);
  caja(0.22, 2.0, 0.4, 2.6, 13.34, 13.4, 'metal', 0x54493c);
  aviso('frente', 0.3, 1.92, 0.5, 2.5, 13.33, 'SHUP', {fondo: 0xb99c78, tinta: 0xc2322f});

  // ---------- Right side ----------
  caja(25.7, 25.9, 2.75, 4.1, 0.75, 11.83, 'liso', CREMA);
  caja(25.7, 25.9, 4.1, 5.6, 0.75, 11.83, 'ladrillo', LADR);
  pano('der', 1.5, 11.83, 0, 2.75, 25.87, 'ladrillo', LADR);
  for (const z of [4.2, 8.2])
    ventana('der', z, z + 1.8, 4.2, 5.45, 25.9, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  ventana('der', 6.0, 7.4, 1.2, 2.4, 25.87, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});

  // ---------- Back ----------
  for (let k = 0; k < 5; k++) {
    const x = 4 + k * 3.8;
    ventana('fondo', x, x + 1.5, 4.2, 5.3, 15.8, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    if (k !== 2) ventana('fondo', x, x + 1.2, 1.3, 2.3, 15.8, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  }
  caja(11.6, 12.6, 0, 2.2, 15.75, 15.85, 'metal', 0x4b4a47);

  // ---------- Roof: empty billboard frame and small elements ----------
  const TUBO = 0xc9cbca;
  for (let k = 0; k < 5; k++) {
    const s = 8 + k * 0.85;
    bloque(s - 0.03, s + 0.03, 6.4, 9.3, -2.56, -2.5, 'metal', TUBO);
  }
  for (const y of [6.9, 8.05, 9.24])
    bloque(7.97, 11.43, y, y + 0.06, -2.56, -2.5, 'metal', TUBO);
  for (const s of [8, 11.4])
    cuad(P(s - 0.03, 6.42, -4), P(s + 0.03, 6.42, -4), P(s + 0.03, 8.1, -2.54), P(s - 0.03, 8.1, -2.54), 'metal', TUBO);
  caja(22.9, 23.5, 6.4, 6.85, 2.6, 3.2, 'concreto', 0x6f6a62);
  caja(16.5, 17.6, 6.4, 6.9, 10.5, 11.6, 'concreto', 0x8b867b);
}
