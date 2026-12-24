export const medidas = { ancho: 22.3, fondo: 27.8, alto: 24.6 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // The main facade is bent: oblique from x=0.2 to x=16, then parallel to the street
  const F = x => x < 16 ? 0.1 + (16 - x) * 0.1709 : 0.1;
  const P = (x, y, o) => [x, y, F(x) + o];
  const tira = (x0, x1, y0, y1, o, m, c) =>
    cuad(P(x0, y0, o), P(x1, y0, o), P(x1, y1, o), P(x0, y1, o), m, c);
  const losa = (x0, x1, y, o0, o1, m, c) =>
    cuad(P(x0, y, o0), P(x1, y, o0), P(x1, y, o1), P(x0, y, o1), m, c);
  const bloque = (x0, x1, y0, y1, o0, o1, m, c, atras) => {
    tira(x0, x1, y0, y1, o0, m, c);
    if (atras) tira(x0, x1, y0, y1, o1, m, c);
    losa(x0, x1, y1, o0, o1, m, c);
    if (y0 > 0.05) losa(x0, x1, y0, o0, o1, m, c);
    for (const x of [x0, x1]) cuad(P(x, y0, o0), P(x, y0, o1), P(x, y1, o1), P(x, y1, o0), m, c);
  };
  const trazo = (xa, ya, xb, yb, t, o, c) => {
    const dx = xb - xa, dy = yb - ya, l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * t / 2, ny = dx / l * t / 2;
    cuad(P(xa + nx, ya + ny, o), P(xb + nx, yb + ny, o), P(xb - nx, yb - ny, o), P(xa - nx, ya - ny, o), 'metal', c);
  };

  const CREMA = 0xd8d1c2, BLANCO = 0xdedad0, LADR = 0x9b8069, CONC = 0x918d86;
  const NAVY = 0x222b3d, ANTEP = 0x182033, PERFIL = 0x14171f, MARCO = 0x5c6068;
  const Y0 = 6.2, H = 2.85, YT = Y0 + 5 * H, S = 1.0, G = 0.45;

  // ---------- Massing ----------
  caja(0.4, 22.2, 5.0, YT, 3.4, 24.4, 'concreto', CONC);
  caja(16, 22.2, 5.0, YT, 0.62, 3.4, 'concreto', CONC);
  cuad(P(0.4, YT, G), P(16, YT, G), [16, YT, 3.4], [0.4, YT, 3.4], 'concreto', 0x77756f);
  caja(3.0, 22.2, 0, 5.0, 7.0, 24.4, 'concreto', CONC);
  caja(0.4, 3.0, 0, 5.0, 9.5, 24.4, 'concreto', CREMA);
  caja(1.2, 11.4, 0, 6.2, 24.4, 27.6, 'concreto', 0x9c968b);
  // raised porch floor
  cuad(P(0.3, 0.12, 0.05), P(16, 0.12, 0.05), [16, 0.12, 9.5], [0.3, 0.12, 9.5], 'ladrillo', 0x8f6f60);
  cuad(P(16, 0.12, 0.05), P(22.2, 0.12, 0.05), [22.2, 0.12, 7], [16, 0.12, 7], 'ladrillo', 0x8f6f60);
  tira(0.3, 16, 0, 0.12, 0.05, 'concreto', 0x8a867e);
  tira(16, 22.2, 0, 0.12, 0.05, 'concreto', 0x8a867e);
  pano('izq', F(0.3) + 0.05, 9.5, 0, 0.12, 0.3, 'concreto', 0x8a867e);
  // porch ceiling
  cuad(P(0.4, 4.98, 0.25), P(16, 4.98, 0.25), [16, 4.98, 9.5], [0.4, 4.98, 9.5], 'liso', BLANCO);
  cuad(P(16, 4.98, 0.25), P(22.2, 4.98, 0.25), [22.2, 4.98, 7], [16, 4.98, 7], 'liso', BLANCO);
  for (const [a, b] of [[1.6, 4.9], [7.1, 10.2], [12.4, 15.5], [17.7, 20.9]])
    bloque(a, b, 4.84, 4.98, 1.2, 3.0, 'liso', 0xebe8e0, true);

  // ---------- Brick fins, columns and fascia ----------
  bloque(0.25, 0.95, 0, 21.5, 0, 1.5, 'ladrillo', LADR, true);
  bloque(21.55, 22.25, 0, 21.5, 0, 1.5, 'ladrillo', LADR, true);
  for (const c of [6.0, 11.3, 16.65])
    bloque(c - 0.45, c + 0.45, 0, 5.38, 0.02, 1.0, 'ladrillo', LADR, true);
  bloque(0.95, 16, 5.0, Y0, 0.2, 0.55, 'liso', CREMA);
  bloque(16, 21.55, 5.0, Y0, 0.2, 0.65, 'liso', CREMA);
  caja(0.28, 0.45, 5.0, Y0, 4.2, 24.4, 'liso', CREMA);

  // ---------- Lettering ----------
  const L = {
    F: [[0, 0, 0, 1], [0, .93, .9, .93], [0, .5, .7, .5]],
    R: [[0, 0, 0, 1], [0, .93, .85, .93], [.85, 1, .85, .45], [0, .5, .85, .5], [.4, .5, .9, 0]],
    A: [[0, 0, .45, 1], [.45, 1, .9, 0], [.2, .33, .7, .33]],
    N: [[0, 0, 0, 1], [0, 1, .85, 0], [.85, 0, .85, 1]],
    C: [[0, 0, 0, 1], [0, .93, .85, .93], [0, .07, .85, .07]],
    I: [[.42, 0, .42, 1], [.15, .95, .7, .95], [.15, .05, .7, .05]],
    E: [[0, 0, 0, 1], [0, .93, .85, .93], [0, .5, .7, .5], [0, .07, .85, .07]],
    T: [[.42, 0, .42, 1], [0, .93, .85, .93]],
    O: [[0, 0, 0, 1], [.85, 0, .85, 1], [0, .93, .85, .93], [0, .07, .85, .07]],
    '1': [[.45, 0, .45, 1], [.2, .75, .45, 1]],
    '0': [[0, 0, 0, 1], [.85, 0, .85, 1], [0, .93, .85, .93], [0, .07, .85, .07]],
    '4': [[.7, 0, .7, 1], [.7, 1, 0, .35], [0, .35, .95, .35]],
    '-': [[.15, .5, .75, .5]],
    '7': [[0, .93, .85, .93], [.85, .95, .3, 0]],
    '6': [[0, 0, 0, 1], [0, .93, .85, .93], [0, .5, .85, .5], [.85, .5, .85, 0], [0, .07, .85, .07]]
  };
  const rotulo = (txt, x, y, paso, w, h, t, c, sombra) => {
    for (let i = 0; i < txt.length; i++) {
      for (const [a, b, d, e] of L[txt[i]]) {
        const X = x + i * paso;
        if (sombra) trazo(X + a * w + 0.05, y + b * h - 0.04, X + d * w + 0.05, y + e * h - 0.04, t, 0.18, 0x4b5058);
        trazo(X + a * w, y + b * h, X + d * w, y + e * h, t, 0.15, c);
      }
    }
  };
  rotulo('FRANCICENTRO', 6.6, 5.5, 0.69, 0.55, 0.58, 0.13, 0x93a2b8, true);
  rotulo('104-76', 12.1, 5.08, 0.4, 0.3, 0.29, 0.06, 0x6d675d, false);

  // ---------- Curtain wall, main facade ----------
  const xs = [];
  for (let i = 0; i <= 15; i++) xs.push(0.95 + i * 15.05 / 15);
  for (let i = 1; i <= 6; i++) xs.push(16 + i * 5.55 / 6);
  const hojas = [[3, 7, 9, 12, 14, 20], [3, 9, 12, 17, 20], [2, 5, 7, 9, 14, 17], [3, 6, 9, 12, 13, 17, 20], [4, 6, 8, 11, 15, 18, 20]];
  const claros = [[5, 15], [5, 18], [5, 17], [4, 18], [5, 20]];
  const tonos = [0x656467, 0x55565d, 0x74706c, 0x474a54];
  for (let f = 0; f < 5; f++) {
    const y = Y0 + f * H;
    for (let i = 0; i < 21; i++) {
      const a = xs[i], b = xs[i + 1];
      tira(a, b, y, y + S, G, 'vidrio', (i + f) % 5 === 0 ? 0x1e2840 : ANTEP);
      let c = (i + f) % 3 === 0 ? 0x2b3447 : NAVY;
      if (i >= claros[f][0] && i <= claros[f][1] && (i * 3 + f) % 4 !== 0) c = tonos[(i * 5 + f * 3) % 4];
      if (f === 3 && i >= 5 && i <= 7) c = 0x94826a;
      tira(a, b, y + S, y + H, G, 'vidrio', c);
      if (hojas[f].indexOf(i) >= 0) {
        const bajo = f === 0 && i >= 12 && i <= 14;
        const u = a + 0.1, v = b - 0.1;
        const q = bajo ? y + S + 0.08 : y + S + 0.6, r = bajo ? y + S + 0.55 : y + H - 0.1;
        tira(u, v, q, r, 0.42, 'vidrio', (i + f) % 4 === 0 ? 0x9aa3ad : 0x343b49);
        tira(u, v, q, q + 0.06, 0.4, 'metal', MARCO);
        tira(u, v, r - 0.06, r, 0.4, 'metal', MARCO);
        tira(u, u + 0.06, q, r, 0.4, 'metal', MARCO);
        tira(v - 0.06, v, q, r, 0.4, 'metal', MARCO);
      }
    }
    for (const [a, b] of [[0.95, 16], [16, 21.55]]) {
      bloque(a, b, y + S - 0.035, y + S + 0.035, 0.38, G, 'metal', PERFIL);
      bloque(a, b, y + H - 0.07, y + H, 0.38, G, 'metal', PERFIL);
    }
  }
  for (let i = 1; i < 21; i++) bloque(xs[i] - 0.03, xs[i] + 0.03, Y0, YT, 0.37, G, 'metal', PERFIL);
  // rental signs stuck to the glass, right hand section
  aviso('frente', 17.0, 17.75, Y0 + 1.75, Y0 + 2.3, F(17) + 0.41, 'SE ARRIENDA', {fondo: 0xd8d5cc, tinta: 0x8a3030});
  aviso('frente', 18.05, 18.6, Y0 + 2.05, Y0 + 2.45, F(18) + 0.41, 'SE VENDE', {fondo: 0xd8d5cc, tinta: 0xb02a2a});

  // slanted glass crown
  for (let i = 0; i < 21; i++) {
    const a = xs[i], b = xs[i + 1];
    cuad(P(a, YT, G), P(b, YT, G), P(b, 21.2, 1.3), P(a, 21.2, 1.3), 'vidrio', i % 3 === 1 ? 0x7d8794 : 0x59626f);
    if (i > 0) cuad(P(a - 0.03, YT, G - 0.04), P(a + 0.03, YT, G - 0.04), P(a + 0.03, 21.23, 1.27), P(a - 0.03, 21.23, 1.27), 'metal', PERFIL);
  }
  bloque(0.95, 16, YT, 21.22, 1.3, 1.45, 'liso', 0x33363d, true);
  bloque(16, 21.55, YT, 21.22, 1.3, 1.45, 'liso', 0x33363d, true);
  // dark raised volume at the left end
  bloque(0.95, 5.6, YT, 22.0, 1.32, 4.6, 'liso', 0x292d36, true);

  // ---------- Left side: glass returning round the corner ----------
  const z0 = 4.3, z1 = 23.8, nz = 19, dz = (z1 - z0) / nz;
  for (let f = 0; f < 5; f++) {
    const y = Y0 + f * H;
    pano('izq', z0, z1, y, y + S, 0.35, 'vidrio', ANTEP);
    for (let i = 0; i < nz; i++) {
      const a = z0 + i * dz, b = a + dz;
      const c = (i * 3 + f) % 4 === 1 ? tonos[(i + f) % 4] : ((i + f) % 3 === 0 ? 0x2b3447 : NAVY);
      pano('izq', a, b, y + S, y + H, 0.35, 'vidrio', c);
      if ((i + f * 2) % 4 === 2)
        ventana('izq', a + 0.1, b - 0.1, y + S + 0.6, y + H - 0.1, 0.34, {vidrio: 0x343b49, marco: MARCO, grosor: 0.06, saliente: 0.04});
    }
    caja(0.28, 0.4, y + S - 0.035, y + S + 0.035, z0, z1, 'metal', PERFIL);
    caja(0.28, 0.4, y + H - 0.07, y + H, z0, z1, 'metal', PERFIL);
  }
  for (let i = 1; i < nz; i++) caja(0.27, 0.4, Y0, YT, z0 + i * dz - 0.03, z0 + i * dz + 0.03, 'metal', PERFIL);
  caja(0.22, 0.9, 0, 21.2, 23.75, 24.42, 'ladrillo', LADR);
  // left side, lower floors
  for (let i = 0; i < 4; i++) {
    const a = 10.2 + i * 3.4;
    ventana('izq', a, a + 2.7, 0.4, 2.7, 0.4, {vidrio: 0x2a313c, marco: 0x24272c, nx: 3});
    ventana('izq', a, a + 2.7, 3.4, 4.7, 0.4, {vidrio: 0x2a313c, marco: 0x24272c, nx: 3});
  }
  for (const z of [9.6, 13.15, 16.55, 19.95]) caja(0.3, 0.5, 0, 5.0, z, z + 0.4, 'ladrillo', LADR);

  // ---------- Stair to the mezzanine ----------
  for (let i = 0; i < 14; i++)
    caja(1.2, 2.8, 0, 0.12 + (i + 1) * 0.213, 5.3 + i * 0.3, 5.3 + (i + 1) * 0.3, 'concreto', 0xc9c3b6);
  cuad([1.15, 0.1, 5.3], [1.15, 0.1, 9.5], [1.15, 4.0, 9.5], [1.15, 1.1, 5.3], 'liso', BLANCO);
  cuad([1.2, 0.1, 5.3], [1.2, 0.1, 9.5], [1.2, 4.0, 9.5], [1.2, 1.1, 5.3], 'liso', BLANCO);
  pano('frente', 1.4, 2.6, 3.1, 4.9, 9.47, 'vidrio', 0x20252d);

  // ---------- Recessed shopfronts ----------
  const R = 3.2, M = 4.4;
  cuad(P(3, 3.1, R), P(16, 3.1, R), [16, 3.1, 7.05], [3, 3.1, 7.05], 'concreto', 0xa39d92);
  cuad(P(16, 3.1, R), P(22.2, 3.1, R), [22.2, 3.1, 7.05], [16, 3.1, 7.05], 'concreto', 0xa39d92);
  pano('izq', F(3) + R, 9.5, 0, 3.1, 2.97, 'vidrio', 0x252b34);
  pano('izq', F(3) + M, 9.5, 3.1, 5.0, 2.97, 'vidrio', 0x252b34);
  for (let i = 0; i < 4; i++) {
    const z = F(3) + R + 0.02 + i * 0.95;
    caja(2.92, 3.0, 0, 3.1, z, z + 0.06, 'metal', 0x1c1e22);
  }
  pano('der', 3.3, 7.0, 0, 5.0, 22.2, 'concreto', CONC);
  const loc = [];
  for (let i = 0; i <= 13; i++) loc.push(3 + i);
  for (let i = 1; i <= 6; i++) loc.push(16 + i * 6.2 / 6);
  for (let i = 0; i < loc.length - 1; i++) {
    const a = loc[i], b = loc[i + 1];
    const entrada = a >= 12 && a < 15.5;
    tira(a, b, 0, 0.45, R, entrada ? 'vidrio' : 'ladrillo', entrada ? 0x14171b : 0x8a6d58);
    tira(a, b, 0.45, 3.1, R, 'vidrio', entrada ? 0x14171b : (i % 2 ? 0x3a434e : 0x2c343f));
    bloque(a - 0.035 + (i === 0 ? 0.04 : 0), a + 0.04, 0, 3.1, R - 0.07, R, 'metal', a >= 7 && a <= 10 ? 0xc9c8c4 : 0x1c1e22);
    // mezzanine glass
    tira(a, b, 3.1, 5.0, M, 'vidrio', i % 3 === 0 ? 0x333a44 : 0x1f252d);
    if (i % 2 === 0) bloque(a, a + 0.07, 3.1, 5.0, M - 0.07, M, 'metal', 0x1c1e22);
    // slanted dark canopy
    if (!entrada) {
      cuad(P(a, 2.5, R - 0.75), P(b, 2.5, R - 0.75), P(b, 3.12, R), P(a, 3.12, R), 'vidrio', 0x2a2f38);
      cuad(P(a, 2.52, R - 0.77), P(a + 0.05, 2.52, R - 0.77), P(a + 0.05, 3.14, R - 0.02), P(a, 3.14, R - 0.02), 'metal', 0x111317);
    }
  }
  // mezzanine parapet and railing over the entrance
  bloque(3, 12, 3.08, 3.65, R - 0.05, R + 0.15, 'liso', BLANCO, true);
  bloque(16, 22.2, 3.08, 3.65, R - 0.05, R + 0.15, 'liso', BLANCO, true);
  bloque(12, 16, 3.08, 3.2, R - 0.05, R + 0.15, 'liso', BLANCO, true);
  bloque(12, 16, 3.95, 4.01, R, R + 0.06, 'metal', 0x202226, true);
  for (let i = 0; i <= 16; i++) tira(12 + i * 0.246, 12.03 + i * 0.246, 3.2, 3.97, R + 0.03, 'metal', 0x202226);
  // white inner columns
  for (const x of [4.6, 8.2, 11.6, 16.1, 20.9])
    bloque(x, x + 0.5, 0, 5.0, R - 0.1, R + 0.45, 'liso', BLANCO, true);

  // white framed vacant unit
  bloque(7.0, 10.6, 2.2, 2.55, R - 0.16, R, 'liso', 0xe2e0da);
  // pyramidal glass canopy at the entrance
  {
    const e = 2.6, o = 1.9, ya = 3.55;
    cuad(P(12.2, e, o), P(15.8, e, o), P(14.1, ya, R - 0.04), P(13.9, ya, R - 0.04), 'vidrio', 0x2d343e);
    cuad(P(12.2, e, o), P(12.2, e, R), P(13.9, ya, R), P(13.9, ya, R - 0.04), 'vidrio', 0x232932);
    cuad(P(15.8, e, o), P(15.8, e, R), P(14.1, ya, R), P(14.1, ya, R - 0.04), 'vidrio', 0x232932);
    bloque(12.2, 15.8, e - 0.07, e, o, o + 0.07, 'metal', 0x15171b, true);
    for (const x of [12.2, 15.74]) {
      bloque(x, x + 0.06, 0, e, o, o + 0.06, 'metal', 0x15171b, true);
      bloque(x, x + 0.06, e - 0.07, e, o, R, 'metal', 0x15171b);
      cuad(P(x, 0.1, o), P(x, 0.1, R), P(x, e, R), P(x, e, o), 'vidrio', 0x2d343e);
    }
    bloque(13.95, 14.05, 0.1, 2.6, R - 0.08, R, 'metal', 0x6b6f75);
  }

  // signs: axis-aligned boxes anchored to the oblique shopfront
  const letrero = (x0, x1, y0, y1, o, txt, fondo, tinta) => {
    const p = F(x1) + o;
    caja(x0, x1, y0, y1, p, F(x0) + R + 0.02, 'liso', fondo);
    aviso('frente', x0, x1, y0, y1, p - 0.02, txt, {fondo: fondo, tinta: tinta});
  };
  letrero(3.1, 5.3, 2.1, 2.55, 2.4, 'MULT-LOCK', 0xe6e8ee, 0x2446a0);
  letrero(3.4, 4.5, 1.65, 1.95, 3.05, 'LLAVES', 0x1f3f9c, 0xffffff);
  letrero(8.9, 10.3, 1.1, 1.95, 3.05, 'SE ARRIENDA', 0xeeeeee, 0xc02828);
  letrero(12.5, 13.3, 1.2, 1.7, 3.05, 'SE ARRIENDA', 0xeeeeee, 0xc02828);
  letrero(17.1, 21.5, 2.15, 2.65, 2.38, 'Fully Steak', 0x4f9a35, 0xf3f0d8);
  letrero(17.5, 18.6, 0.5, 1.6, 3.1, 'MENU', 0x9fc9a0, 0xb03a2a);
  const alto2 = (x0, x1, y0, y1, txt, fondo, tinta) => {
    caja(x0, x1, y0, y1, F(x1) + M - 0.1, F(x0) + M + 0.02, 'liso', fondo);
    aviso('frente', x0, x1, y0, y1, F(x1) + M - 0.12, txt, {fondo: fondo, tinta: tinta});
  };
  alto2(3.2, 4.4, 4.0, 4.6, 'ARRIENDO', 0xc23a34, 0xffffff);
  alto2(6.9, 8.1, 3.9, 4.6, 'OPTOMETRIA', 0xe6ebe4, 0x2f6b45);
  alto2(9.0, 10.8, 4.5, 4.85, 'DENTISTAS', 0x9fb8a6, 0x1f4a35);
  alto2(19.6, 20.7, 4.0, 4.6, 'ABIERTO', 0x1c2a6a, 0x7fe07a);

  // ---------- Right side: weathered blank party wall ----------
  for (let f = 0; f <= 5; f++) pano('der', 1.6, 24.4, Y0 + f * H - 0.14, Y0 + f * H, 22.22, 'concreto', 0x7f7b75);
  for (let i = 0; i < 6; i++) {
    const a = 3.2 + i * 3.6;
    pano('der', a, a + 0.8 + (i % 3) * 0.5, YT - 2.2 - (i % 4) * 1.4, YT - 0.14, 22.215, 'concreto', 0x7b7872);
  }

  // ---------- Back ----------
  rejilla(0.9, 22.0, Y0, YT, 7, 5, (a0, a1, y0, y1, i, j) => {
    ventana('fondo', a0, a1, y0, y1, 24.4, {vidrio: (i + j) % 3 ? 0x2b3340 : 0x596069, marco: 0x3a3d42, nx: 3});
  }, {margenX: 0.45, margenY: 0.6});
  for (let i = 0; i < 3; i++) {
    const a = 12.3 + i * 3.3;
    ventana('fondo', a, a + 2.4, 1.0, 2.5, 24.4, {vidrio: 0x2b3340, marco: 0x3a3d42, nx: 3});
    ventana('fondo', a, a + 2.4, 3.6, 4.7, 24.4, {vidrio: 0x2b3340, marco: 0x3a3d42, nx: 3});
    ventana('fondo', 1.9 + i * 3.2, 4.2 + i * 3.2, 3.8, 5.3, 27.6, {vidrio: 0x2b3340, marco: 0x3a3d42, nx: 2});
  }
  pano('fondo', 5.0, 7.6, 0, 2.6, 27.62, 'metal', 0x6a6d70);

  // ---------- Roof ----------
  techo(0.6, 22.0, 3.45, 24.2, YT + 0.03, 'concreto', 0x74726d);
  caja(21.95, 22.2, YT, 21.2, 1.5, 24.4, 'concreto', CONC);
  caja(0.4, 0.62, YT, 21.0, 4.2, 24.4, 'liso', 0x33363d);
  caja(0.62, 21.95, YT, 21.0, 24.18, 24.4, 'concreto', CONC);
  caja(15.5, 20.8, YT, 23.0, 10.5, 15.5, 'liso', 0x3b3e42);
  caja(15.35, 20.95, 23.0, 23.15, 10.35, 15.65, 'concreto', 0x6f6d69);
  caja(7.5, 11.0, YT, 22.2, 13, 17, 'concreto', 0x85817a);
  pano('frente', 8.6, 9.5, YT, 22.1, 12.98, 'metal', 0x55585c);
  // antennas
  for (const [x, z] of [[16.3, 11.2], [19.8, 11.2]]) {
    caja(x - 0.05, x + 0.05, 23.15, 24.6, z - 0.05, z + 0.05, 'metal', 0x8a8d90);
    caja(x - 0.35, x + 0.35, 24.0, 24.08, z - 0.04, z + 0.04, 'metal', 0x8a8d90);
    for (const d of [-0.35, 0.25]) caja(x + d, x + d + 0.12, 23.6, 24.5, z - 0.08, z + 0.05, 'metal', 0xb9bbbd);
  }
}
