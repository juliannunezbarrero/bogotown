export const medidas = { ancho: 12, fondo: 27.7, alto: 12.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LONA = 0xdcdcde, NEGRO = 0x1b1b1e, TINTA = 0x2e2e33, GRIS = 0x3b3b41;
  const CONC = 0xa39c92, NARANJA = 0xe8792b, CREMA = 0xd8cba6, FACH = 0xaaa6a2;
  const B0 = 2.8, B1 = 8.2;      // bottom and top of the printed hoarding
  const R = 6.6;                 // main roof
  const ZF = 0.5;                // dark ground floor plane

  // ---------- MASSING ----------
  caja(0, 3.5, 0, B0, ZF, 2.7, 'liso', NEGRO);
  caja(5.3, 12, 0, B0, ZF, 2.7, 'liso', NEGRO);
  caja(3.5, 5.3, 2.6, B0, ZF, 2.7, 'liso', NEGRO);
  caja(0, 12, B0, R, 0.3, 2.7, 'concreto', CONC);
  caja(0, 12, 0, R, 2.7, 19.5, 'concreto', CONC);
  caja(0, 12, 0, 3.4, 19.5, 27.7, 'concreto', CONC);
  // hoarding, taller than the roof behind it
  caja(0, 12, B0, B1, 0, 0.3, 'liso', LONA);
  caja(0, 12, B0 - 0.07, B0, 0.02, ZF, 'metal', 0x26262a);
  caja(0, 12, B1, B1 + 0.04, 0.05, 0.3, 'metal', 0x8d8d90);

  // ---------- ROOFS ----------
  techo(0.2, 11.8, 0.5, 19.3, R + 0.02, 'concreto', 0x86827b);
  caja(0, 0.2, R, R + 0.4, 0.3, 19.5, 'concreto', CONC);
  caja(11.8, 12, R, R + 0.4, 0.3, 19.5, 'concreto', CONC);
  caja(0.2, 11.8, R, R + 0.4, 19.3, 19.5, 'concreto', CONC);
  techo(0.2, 11.8, 19.5, 27.5, 3.42, 'concreto', 0x86827b);
  caja(0, 0.2, 3.4, 3.75, 19.5, 27.7, 'concreto', CONC);
  caja(11.8, 12, 3.4, 3.75, 19.5, 27.7, 'concreto', CONC);
  caja(0.2, 11.8, 3.4, 3.75, 27.5, 27.7, 'concreto', CONC);
  // skylight, stair head, equipment
  caja(4.5, 7.5, R, R + 0.3, 7, 11, 'metal', 0x77777a);
  techo(4.6, 7.4, 7.1, 10.9, R + 0.32, 'vidrio', 0x7f98a6);
  caja(8.6, 11.4, R, R + 1.5, 14, 17.5, 'concreto', 0x9a948b);
  pano('frente', 9.2, 10.1, R + 0.03, R + 1.4, 13.98, 'metal', 0x4a4a4e);
  caja(1.4, 2.4, R, R + 0.8, 12, 12.7, 'metal', 0xc4c4c0);
  caja(2.8, 3.8, R, R + 0.8, 12, 12.7, 'metal', 0xc4c4c0);
  // braces behind the hoarding
  for (let i = 0; i < 7; i++) {
    const x = 0.3 + i * 1.88;
    cuad([x, 8.05, 0.28], [x + 0.08, 8.05, 0.28], [x + 0.08, R, 1.7], [x, R, 1.7], 'metal', 0x3a3a3e);
  }
  caja(0.2, 11.8, 7.4, 7.48, 0.3, 0.37, 'metal', 0x3a3a3e);

  // ---------- STROKE LETTERING ----------
  const F = {
    H: [[0,0,0,1],[1,0,1,1],[0,0.5,1,0.5]],
    E: [[0,0,0,1],[0,0,1,0],[0,0.5,0.9,0.5],[0,1,1,1]],
    M: [[0,0,0.12,1],[0.12,1,0.5,0.15],[0.5,0.15,0.88,1],[0.88,1,1,0]],
    A: [[0,0,0.5,1],[0.5,1,1,0],[0.2,0.35,0.8,0.35]],
    N: [[0,0,0,1],[0,1,1,0],[1,0,1,1]],
    U: [[0,1,0,0.15],[0,0.15,0.25,0],[0.25,0,0.75,0],[0.75,0,1,0.15],[1,0.15,1,1]],
    V: [[0,1,0.5,0],[0.5,0,1,1]],
    O: [[0,0,1,0],[1,0,1,1],[1,1,0,1],[0,1,0,0]],
    '!': [[0.5,0.35,0.5,1],[0.5,0,0.5,0.15]],
    '¡': [[0.5,0,0.5,0.65],[0.5,0.85,0.5,1]]
  };
  function trazo(x0, y0, x1, y1, w, z, col) {
    const dx = x1 - x0, dy = y1 - y0, L = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / L * w / 2, ny = dx / L * w / 2;
    cuad([x0 - nx, y0 - ny, z], [x1 - nx, y1 - ny, z], [x1 + nx, y1 + ny, z], [x0 + nx, y0 + ny, z], 'liso', col);
  }
  function letra(ch, ox, oy, ux, uy, an, al, w, z, col) {
    for (const s of F[ch]) {
      trazo(ox + ux * s[0] * an - uy * s[1] * al, oy + uy * s[0] * an + ux * s[1] * al,
            ox + ux * s[2] * an - uy * s[3] * al, oy + uy * s[2] * an + ux * s[3] * al, w, z, col);
    }
  }

  // ---------- LEFT BANNER ----------
  const opt = { fondo: LONA, tinta: TINTA };
  cuad([0, 5.95, -0.012], [1.95, 8.2, -0.012], [1.05, 8.2, -0.012], [0, 6.9, -0.012], 'liso', GRIS);
  const nuevo = '¡NUEVO!';
  for (let i = 0; i < nuevo.length; i++) {
    const s = 0.3 + i * 0.255;
    letra(nuevo[i], 0.64 * s + 0.13, 6.42 + 0.768 * s - 0.11, 0.64, 0.768, 0.17, 0.32, 0.05, -0.024, 0xf2f2f2);
  }
  aviso('frente', 1.45, 4.85, 6.9, 7.2, -0.012, 'OBTÉN UN BONO DE $ 7\'000.000', opt);
  aviso('frente', 1.75, 4.45, 6.55, 6.83, -0.012, 'VISITANDO NUESTRA', opt);
  aviso('frente', 1.85, 4.35, 6.2, 6.48, -0.012, 'SALA DE NEGOCIOS', opt);
  aviso('frente', 2.1, 4.1, 5.75, 5.98, -0.012, 'AGENDA TU CITA AL:', opt);
  aviso('frente', 1.65, 4.4, 5.35, 5.67, -0.012, '+57 305 278 4888', opt);
  aviso('frente', 1.35, 4.75, 4.85, 5.18, -0.012, 'WWW.HEMMAUSAQUEN.COM', opt);
  aviso('frente', 1.45, 4.7, 4.38, 4.68, -0.012, 'ASEGURA TU INVERSIÓN', opt);
  // dark strip with rounded end
  pano('frente', 0, 4.85, 3.45, 4.15, -0.012, 'liso', GRIS);
  for (let i = 0; i < 8; i++) {
    const a = -Math.PI / 2 + i * Math.PI / 8, b = a + Math.PI / 8;
    const p = [4.85 + 0.35 * Math.cos(a), 3.8 + 0.35 * Math.sin(a), -0.012];
    const q = [4.85 + 0.35 * Math.cos(b), 3.8 + 0.35 * Math.sin(b), -0.012];
    cuad([4.85, 3.8, -0.012], p, [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2, -0.012], q, 'liso', GRIS);
  }
  aviso('frente', 1.15, 4.3, 3.55, 4.05, -0.024, 'SALA DE NEGOCIOS', { fondo: GRIS, tinta: 0xffffff });
  cuad([0.45, 3.85, -0.024], [0.65, 3.6, -0.024], [0.85, 3.85, -0.024], [0.65, 3.88, -0.024], 'liso', 0xf0f0f0);
  cuad([0.45, 3.88, -0.024], [0.85, 3.88, -0.024], [0.76, 4.0, -0.024], [0.54, 4.0, -0.024], 'liso', 0xf0f0f0);
  trazo(4.6, 3.68, 4.75, 3.85, 0.04, -0.024, 0xf0f0f0);
  trazo(4.75, 3.85, 4.85, 3.77, 0.04, -0.024, 0xf0f0f0);
  trazo(4.85, 3.77, 5.03, 3.96, 0.04, -0.024, 0xf0f0f0);
  const marcas = [['Booking.com', 0x24468f], ['Expedia', 0x333344], ['airbnb', 0xe0565b], ['Hoteles.com', 0xb33039], ['Tripadvisor', 0x2c8a5c], ['hotelbeds', 0x25304a]];
  for (let i = 0; i < 6; i++)
    aviso('frente', 0.2 + i * 0.82, 0.92 + i * 0.82, 2.98, 3.2, -0.012, marcas[i][0], { fondo: LONA, tinta: marcas[i][1] });

  // seams between canvases
  pano('frente', 5.24, 5.26, B0, B1, -0.008, 'liso', 0xb9b9bd);
  pano('frente', 11.96, 11.99, B0, B1, -0.008, 'liso', 0xb9b9bd);

  // ---------- OWL AND QR ----------
  aviso('frente', 5.4, 6.15, 6.86, 6.95, -0.012, 'OPERADO POR', opt);
  aviso('frente', 5.35, 6.2, 6.62, 6.8, -0.012, 'H E M M A', opt);
  const zo = -0.012;
  cuad([5.5, 5.95, zo], [6.05, 5.95, zo], [6.1, 6.5, zo], [5.45, 6.5, zo], 'liso', TINTA);
  cuad([5.58, 5.76, zo], [5.97, 5.76, zo], [6.05, 5.95, zo], [5.5, 5.95, zo], 'liso', TINTA);
  cuad([5.64, 5.79, -0.022], [5.91, 5.79, -0.022], [5.96, 6.08, -0.022], [5.59, 6.08, -0.022], 'liso', NARANJA);
  for (const ex of [5.64, 5.91]) {
    cuad([ex - 0.12, 6.25, -0.022], [ex, 6.13, -0.022], [ex + 0.12, 6.25, -0.022], [ex, 6.37, -0.022], 'liso', 0xf4f4f4);
    pano('frente', ex - 0.04, ex + 0.04, 6.21, 6.29, -0.032, 'liso', 0x151518);
  }
  cuad([5.74, 6.17, -0.034], [5.775, 6.08, -0.034], [5.81, 6.17, -0.034], [5.775, 6.2, -0.034], 'liso', NARANJA);
  aviso('frente', 5.4, 6.15, 5.2, 5.44, -0.012, '¡ESCANEA Y AGENDA!', opt);
  pano('frente', 5.36, 6.2, 4.28, 5.12, -0.012, 'liso', 0xf1f1f1);
  rejilla(5.4, 6.16, 4.32, 5.08, 15, 15, (a0, a1, y0, y1, i, j) => {
    const esquina = (i < 5 && j < 5) || (i < 5 && j > 9) || (i > 9 && j > 9);
    if (!esquina && (i * 7 + j * 11 + i * j * 3 + ((i * i + j) % 5)) % 7 < 3)
      pano('frente', a0, a1, y0, y1, -0.022, 'liso', 0x1c1c1e);
  });
  const m = 0.76 / 15;
  for (const c of [[0, 0], [0, 10], [10, 10]]) {
    const qx = 5.4 + c[0] * m, qy = 4.32 + c[1] * m;
    pano('frente', qx, qx + 5 * m, qy, qy + 5 * m, -0.022, 'liso', 0x1c1c1e);
    pano('frente', qx + m, qx + 4 * m, qy + m, qy + 4 * m, -0.03, 'liso', 0xf1f1f1);
    pano('frente', qx + 1.7 * m, qx + 3.3 * m, qy + 1.7 * m, qy + 3.3 * m, -0.038, 'liso', 0x1c1c1e);
  }

  // ---------- HEMMA BANNER ----------
  const tit = [['H', 6.96, 0.38], ['E', 7.87, 0.27], ['M', 8.57, 0.46], ['M', 9.65, 0.46], ['A', 10.56, 0.46]];
  for (const t of tit) letra(t[0], t[1], 7.33, 1, 0, t[2], 0.53, 0.05, -0.014, TINTA);
  pano('frente', 6.89, 8.13, 7.05, 7.075, -0.012, 'liso', TINTA);
  pano('frente', 9.86, 11.0, 7.05, 7.075, -0.012, 'liso', TINTA);
  aviso('frente', 8.42, 9.58, 6.94, 7.2, -0.012, 'USAQUÉN', opt);
  aviso('frente', 6.85, 11.02, 6.42, 6.84, -0.012, 'Tu Hogar  &  Tu Inversión', opt);

  // printed project facade
  const X = px => 5.2 + (px - 110) * 0.01283;
  pano('frente', X(195), X(597), B0, 5.4, -0.01, 'liso', FACH);
  pano('frente', X(203), X(597), 5.4, 6.1, -0.01, 'liso', FACH);
  pano('frente', X(203), X(597), 6.02, 6.1, -0.02, 'liso', 0x8e8a86);
  // planted terrace
  const terr = [[212, 272], [285, 332], [345, 376], [388, 478], [492, 523], [535, 589]];
  for (const t of terr) {
    const a = X(t[0]), b = X(t[1]);
    ventana('frente', a, b, 5.4, 5.99, -0.02, { vidrio: 0x9aa09c, marco: 0x8e8a86, grosor: 0.02, saliente: 0.015 });
    const n = Math.max(3, Math.round((b - a) / 0.1)), d = (b - a) / n;
    for (let i = 0; i < n; i++) {
      const h = 0.13 + 0.035 * ((i * 5 + t[0]) % 4);
      cuad([a + i * d, 5.4, -0.042], [a + (i + 1) * d, 5.4, -0.042], [a + (i + 0.8) * d, 5.4 + h, -0.042], [a + (i + 0.2) * d, 5.4 + h, -0.042], 'liso', i % 2 ? 0x3f5a35 : 0x2d4629);
      if (i % 2 === 0) pano('frente', a + i * d, a + (i + 0.6) * d, 5.8, 5.97, -0.042, 'liso', 0xd3d2ce);
    }
  }
  // two storeys of slender bays: v = glass, c = curtain, l = louvres
  function piso(y0, y1, vanos) {
    for (const v of vanos) {
      const a = X(v[0]), b = X(v[1]);
      if (v[2] === 'l') {
        pano('frente', a, b, y0, y1, -0.02, 'liso', 0x242428);
        for (let k = 0; k < 9; k++) {
          const y = y0 + (k + 0.3) * (y1 - y0) / 9;
          pano('frente', a, b, y, y + 0.035, -0.03, 'liso', 0x55555a);
        }
      } else {
        ventana('frente', a, b, y0, y1, -0.02, { vidrio: v[2] === 'c' ? 0x7d858d : 0x4b4240, marco: 0x2b2829, grosor: 0.025, saliente: 0.02 });
        if (v[2] === 'c') {
          const n = 4, w = (b - a) * 0.62 / n;
          for (let k = 0; k < n; k++)
            pano('frente', a + 0.03 + k * w, a + 0.03 + (k + 0.75) * w, y0 + 0.03, y1 - 0.03, -0.045, 'liso', k % 2 ? 0x9ba1a9 : 0xb2b7bd);
        }
      }
    }
  }
  piso(3.82, 4.86, [[208, 240, 'l'], [250, 271, 'v'], [277, 307, 'c'], [313, 346, 'v'], [355, 394, 'v'], [407, 416, 'v'], [426, 433, 'v'], [457, 484, 'c'], [499, 506, 'v'], [509, 549, 'c'], [565, 576, 'v']]);
  piso(2.83, 3.64, [[200, 230, 'l'], [238, 271, 'v'], [285, 314, 'c'], [328, 336, 'v'], [349, 367, 'c'], [380, 420, 'v'], [432, 472, 'v'], [485, 497, 'v'], [505, 521, 'v'], [533, 582, 'c']]);
  pano('frente', X(195), X(597), 3.68, 3.76, -0.03, 'liso', 0xbab6b1);
  pano('frente', X(200), X(597), 4.92, 5.0, -0.03, 'liso', 0xbab6b1);

  // ---------- GROUND FLOOR ----------
  // information board
  caja(0.85, 2.6, 1.25, 2.65, 0.42, ZF, 'metal', 0x4a4a50);
  aviso('frente', 0.92, 2.53, 2.32, 2.56, 0.405, 'TE LO CONTAMOS AL DETALLE', { fondo: 0x3b373b, tinta: 0xe8e8e8 });
  pano('frente', 0.92, 2.53, 1.68, 2.3, 0.405, 'liso', 0x5a5052);
  aviso('frente', 0.92, 2.15, 1.32, 1.65, 0.405, 'WWW.HEMMAUSAQUEN.COM', { fondo: 0x3b373b, tinta: 0xe8e8e8 });
  pano('frente', 2.22, 2.5, 1.35, 1.63, 0.405, 'liso', 0xe4e4e4);
  aviso('frente', 3.35, 4.85, 2.4, 2.7, 0.4, 'ABIERTO', { fondo: NEGRO, tinta: 0xffffff });
  caja(3.35, 4.85, 2.4, 2.7, 0.41, ZF, 'liso', NEGRO);
  // recessed entrance
  pano('frente', 3.5, 5.3, 0, 2.6, 2.68, 'liso', CREMA);
  pano('der', ZF, 2.7, 0, 2.6, 3.515, 'liso', CREMA);
  pano('izq', ZF, 2.7, 0, 2.6, 5.285, 'liso', 0xc9bc98);
  techo(3.5, 5.3, ZF, 2.7, 0.02, 'concreto', 0x9c958a);
  ventana('frente', 3.6, 4.25, 0.03, 2.2, 2.66, { vidrio: 0x6d7a80, marco: 0x2b2b2e });
  for (let i = 0; i < 5; i++)
    caja(4.3 + i * 0.2, 5.28, i * 0.17, (i + 1) * 0.17, 1.6, 2.67, 'concreto', 0xa89f8c);
  cuad([4.3, 0.95, 1.6], [5.28, 1.8, 1.6], [5.28, 1.85, 1.6], [4.3, 1.0, 1.6], 'metal', 0x77777a);
  caja(4.3, 4.34, 0, 1.0, 1.58, 1.62, 'metal', 0x77777a);
  // open door leaf and steel posts
  caja(3.44, 3.52, 0, 2.6, 0.4, ZF, 'metal', 0x2c2c30);
  for (const x of [0.04, 2.72, 5.32, 8.75, 11.86])
    caja(x, x + 0.1, 0, B0, 0.34, ZF, 'metal', 0x2a2a2e);
  // black garage gate
  pano('frente', 5.5, 8.7, 0.05, 2.65, 0.485, 'metal', 0x202024);
  for (let i = 0; i < 9; i++)
    caja(5.5, 8.7, 0.1 + i * 0.22, 0.125 + i * 0.22, 0.46, ZF, 'metal', 0x303035);
  for (let i = 0; i < 22; i++)
    caja(5.55 + i * 0.142, 5.6 + i * 0.142, 2.12, 2.6, 0.45, ZF, 'metal', 0x36363b);
  caja(7.05, 7.11, 0.95, 1.15, 0.42, ZF, 'metal', 0x8a8a8e);
  // plain black sheets on the right
  for (let i = 1; i < 4; i++)
    pano('frente', 8.85 + i * 0.76, 8.87 + i * 0.76, 0, 2.7, 0.485, 'liso', 0x303035);

  // ---------- FLOODLIGHTS ----------
  for (const x of [0.35, 2.75, 5.3, 8.4, 11.6]) {
    caja(x, x + 0.04, 8.0, 8.6, 0.1, 0.14, 'metal', NEGRO);
    cuad([x, 8.56, 0.12], [x + 0.04, 8.56, 0.12], [x + 0.04, 8.76, -0.9], [x, 8.76, -0.9], 'metal', NEGRO);
    cuad([x + 0.02, 8.53, 0.12], [x + 0.02, 8.58, 0.12], [x + 0.02, 8.78, -0.9], [x + 0.02, 8.73, -0.9], 'metal', NEGRO);
    caja(x - 0.1, x + 0.14, 8.66, 8.76, -1.02, -0.84, 'metal', 0x29292c);
  }

  // ---------- FLAGS ----------
  const banderas = [[2.95, NARANJA, TINTA], [5.75, 0x232329, 0xd8d8da], [8.6, NARANJA, TINTA], [11.75, 0x232329, 0xd8d8da]];
  for (const b of banderas) {
    const x = b[0], z = 0.33;
    caja(x, x + 0.06, R, 12.28, 0.3, 0.36, 'metal', 0x4a4a4e);
    const perfil = [[12.22, 0.12], [11.7, 0.42], [11.0, 0.56], [10.2, 0.66], [9.55, 0.74]];
    for (let i = 0; i < 4; i++) {
      const p = perfil[i], q = perfil[i + 1];
      cuad([x, q[0], z], [x - q[1], q[0] - (i === 3 ? 0.12 : 0), z], [x - p[1], p[0], z], [x, p[0], z], 'liso', b[1]);
    }
    const pal = 'HEMMA';
    for (let i = 0; i < 5; i++)
      letra(pal[i], x - 0.4, 11.5 - i * 0.37, 0, -1, 0.22, 0.24, 0.035, z - 0.02, b[2]);
  }

  // ---------- BACK AND UPPER REAR FACADE ----------
  rejilla(0.6, 11.4, 4.1, 6.0, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 19.5, { vidrio: 0x5f7078, marco: 0x3a3a3e, nx: 2 });
  }, { margenX: 0.35, margenY: 0.1 });
  rejilla(0.6, 8.4, 0.9, 2.7, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 27.7 - 0.08, { vidrio: 0x5f7078, marco: 0x3a3a3e, nx: 2, saliente: 0.06 });
    // glass sits proud of the wall through this pane
    pano('fondo', a0 + 0.07, a1 - 0.07, y0 + 0.07, y1 - 0.07, 27.7, 'vidrio', 0x5f7078);
  }, { margenX: 0.35, margenY: 0.1 });
  pano('fondo', 9.3, 10.4, 0, 2.3, 27.7, 'metal', 0x4a4a4e);
}
