export const medidas = { ancho: 20.2, fondo: 32.7, alto: 33.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MADERA = 0x754733, MADERA2 = 0x693d2c, JUNTA = 0x3a2119;
  const GRIS = 0x8f908e, GRIS2 = 0x7c7d7c, PERFIL = 0x14171a, NEGRO = 0x1b1d20;
  const BLANCO = 0xf1f2f2, AZUL = 0x2f7fc4;
  const YB = 6.0, YT = 32.0, YC = 33.2, PISO = 3.6, Y1 = 6.8;

  // box attached to a wall plane, projecting outwards by d
  const barra = (cara, a0, a1, y0, y1, p, d, mat, col) => {
    if (cara === 'frente') caja(a0, a1, y0, y1, p - d, p + 0.03, mat, col);
    else if (cara === 'fondo') caja(a0, a1, y0, y1, p - 0.03, p + d, mat, col);
    else if (cara === 'izq') caja(p - d, p + 0.03, y0, y1, a0, a1, mat, col);
    else caja(p - 0.03, p + d, y0, y1, a0, a1, mat, col);
  };
  const fuera = (cara, p, d) => (cara === 'frente' || cara === 'izq') ? p - d : p + d;

  // ---------- TOWER MASSING ----------
  caja(0.2, 9.8, YB, YT, 0.2, 32.5, 'concreto', GRIS);
  caja(9.8, 15.1, YB, YT, 0.2, 27.5, 'concreto', GRIS);

  // ---------- CURTAIN WALL ----------
  const vision = [0x2d333a, 0x323940, 0x2a3036, 0x373e45];
  const media = [0x3a4148, 0x424a50, 0x353c43, 0x3e454c];
  const cortina = (cara, a0, a1, n, p) => {
    const w = (a1 - a0) / n;
    const q = fuera(cara, p, 0.03);
    pano(cara, a0, a1, YB, Y1, q, 'vidrio', 0x30353b);
    barra(cara, a0, a1, YB, YB + 0.09, p, 0.12, 'metal', PERFIL);
    for (let f = 0; f < 7; f++) {
      const y = Y1 + f * PISO;
      for (let i = 0; i < n; i++) {
        const b0 = a0 + i * w, b1 = b0 + w;
        pano(cara, b0, b1, y, y + 1.6, q, 'vidrio', vision[(i * 7 + f * 5 + ((i * f) % 3)) % 4]);
        pano(cara, b0, b1, y + 2.05, y + 3.05, q, 'vidrio', media[(i * 5 + f * 3 + ((i * i) % 5)) % 4]);
      }
      pano(cara, a0, a1, y + 1.6, y + 2.05, q, 'vidrio', 0x282d32);
      pano(cara, a0, a1, y + 3.05, y + 3.6, q, 'vidrio', 0x2b3035);
      for (const h of [0, 1.6, 2.05, 3.05])
        barra(cara, a0, a1, y + h - 0.025, y + h + 0.025, p, 0.07, 'metal', PERFIL);
    }
    // pale translucent glass crown
    barra(cara, a0, a1, YT, YC, p, 0.03, 'vidrio', 0x9aa6a8);
    barra(cara, a0, a1, YT - 0.04, YT + 0.04, p, 0.08, 'metal', PERFIL);
    barra(cara, a0, a1, YC - 0.05, YC + 0.03, p, 0.08, 'metal', 0x4a5053);
    for (let i = 0; i <= n; i++) {
      const c = Math.min(Math.max(a0 + i * w, a0 + 0.025), a1 - 0.025);
      barra(cara, c - 0.025, c + 0.025, YB, YC, p, 0.09, 'metal', PERFIL);
    }
  };
  cortina('frente', 0.2, 15.1, 13, 0.2);
  cortina('izq', 0.2, 32.5, 28, 0.2);
  cortina('der', 0.2, 6.0, 5, 15.1);
  // glazed corner posts
  caja(0.1, 0.22, YB, YC, 0.1, 0.22, 'metal', PERFIL);
  caja(15.08, 15.2, YB, YC, 0.1, 0.22, 'metal', PERFIL);

  // awning windows seen on the main facade
  const wf = 14.9 / 13;
  caja(0.2 + 5 * wf, 0.2 + 6 * wf, Y1 + 1.62, Y1 + 2.03, 0.02, 0.2, 'metal', 0x0f1113);
  pano('frente', 0.2 + 4 * wf, 0.2 + 6 * wf, Y1 + 3 * PISO + 1.62, Y1 + 3 * PISO + 2.03, 0.12, 'liso', 0x181a1c);

  // ---------- RIGHT SIDE: concrete with ribbon windows ----------
  for (let f = 0; f < 7; f++) {
    const y = Y1 + f * PISO;
    ventana('der', 7.0, 15.4, y + 0.35, y + 1.6, 15.1, { vidrio: 0x2b3036, marco: 0x34383b, nx: 4 });
    ventana('der', 17.6, 26.0, y + 0.35, y + 1.6, 15.1, { vidrio: 0x2b3036, marco: 0x34383b, nx: 4 });
    pano('der', 6.0, 27.5, y - 0.03, y + 0.02, 15.115, 'liso', 0x6d6e6d);
    pano('der', 6.0, 27.5, y + 2.1, y + 2.14, 15.115, 'liso', 0x7a7b7a);
    // back faces
    ventana('fondo', 1.2, 8.8, y + 0.35, y + 1.6, 32.5, { vidrio: 0x2b3036, marco: 0x34383b, nx: 6 });
    ventana('fondo', 10.8, 14.2, y + 0.35, y + 1.6, 27.5, { vidrio: 0x2b3036, marco: 0x34383b, nx: 3 });
    pano('fondo', 0.2, 9.8, y - 0.03, y + 0.02, 32.515, 'liso', 0x6d6e6d);
  }
  caja(15.08, 15.17, 21.3, 21.8, 11.6, 12.2, 'metal', 0x2a2c2e);

  // ---------- ROOF ----------
  techo(0.2, 9.8, 0.2, 32.5, YT + 0.02, 'concreto', 0x777876);
  techo(9.8, 15.1, 0.2, 27.5, YT + 0.02, 'concreto', 0x777876);
  caja(14.9, 15.1, YT, 32.5, 6.0, 27.5, 'concreto', GRIS);
  caja(9.8, 15.1, YT, 32.5, 27.3, 27.5, 'concreto', GRIS);
  caja(9.6, 9.8, YT, 32.5, 27.3, 32.5, 'concreto', GRIS);
  caja(0.2, 9.8, YT, 32.5, 32.3, 32.5, 'concreto', GRIS);
  baranda('der', 6.0, 27.5, 32.5, 15.0, { alto: 0.95, color: 0x55595b, cada: 1.2 });
  baranda('fondo', 9.8, 15.0, 32.5, 27.4, { alto: 0.95, color: 0x55595b, cada: 1.2 });
  baranda('fondo', 0.3, 9.7, 32.5, 32.4, { alto: 0.95, color: 0x55595b, cada: 1.2 });
  caja(5.5, 11.0, YT, 33.6, 14.0, 21.0, 'concreto', GRIS2);
  caja(3.5, 5.0, YT, 33.0, 23.0, 25.0, 'metal', 0xa0a4a5);
  caja(6.0, 7.5, YT, 33.0, 23.0, 25.0, 'metal', 0xa0a4a5);

  // ---------- CAPITAL LOGO, built letter by letter ----------
  const A = [[0, 0, 0.22, 0, 0.61, 1, 0.39, 1], [0.78, 0, 1, 0, 0.61, 1, 0.39, 1], [0.3, 0.2, 0.72, 0.2, 0.66, 0.36, 0.36, 0.36]];
  const letras = [
    [1.0, [[0.3, 1, 0.95, 1, 0.95, 0.8, 0.35, 0.8], [0, 0.7, 0.3, 1, 0.35, 0.8, 0.22, 0.65],
      [0, 0.3, 0.22, 0.35, 0.22, 0.65, 0, 0.7], [0, 0.3, 0.3, 0, 0.35, 0.2, 0.22, 0.35],
      [0.3, 0, 0.95, 0, 0.95, 0.2, 0.35, 0.2]]],
    [1.15, A],
    [0.9, [[0, 0, 0.24, 0, 0.24, 1, 0, 1], [0.24, 0.8, 0.8, 0.8, 0.8, 1, 0.24, 1],
      [0.74, 0.42, 0.98, 0.5, 0.98, 0.9, 0.74, 1], [0.24, 0.32, 0.8, 0.32, 0.9, 0.5, 0.24, 0.5]]],
    [0.32, [[0.05, 0, 0.85, 0, 0.85, 1, 0.05, 1]]],
    [0.95, [[0, 0.8, 1, 0.8, 1, 1, 0, 1], [0.38, 0, 0.62, 0, 0.62, 0.8, 0.38, 0.8]]],
    [1.15, A],
    [0.8, [[0, 0, 0.26, 0, 0.26, 1, 0, 1], [0.26, 0, 1, 0, 1, 0.2, 0.26, 0.2]]]
  ];
  const logo = (x0, x1, y0, y1, z) => {
    const sep = 0.1;
    let total = -sep;
    for (const l of letras) total += l[0] + sep;
    const k = (x1 - x0) / total, h = y1 - y0;
    let x = x0;
    for (const l of letras) {
      const w = l[0] * k;
      for (const s of l[1])
        cuad([x + s[0] * w, y0 + s[1] * h, z], [x + s[2] * w, y0 + s[3] * h, z],
          [x + s[4] * w, y0 + s[5] * h, z], [x + s[6] * w, y0 + s[7] * h, z], 'liso', BLANCO);
      x += w + sep * k;
    }
    // blue sphere, drawn as an octagonal disc above the I
    const r = h * 0.3, c = r * 0.414, cx = x0 + (x1 - x0) * 0.52, cy = y1 + r * 0.95;
    cuad([cx - c, cy - r, z], [cx + c, cy - r, z], [cx + r, cy - c, z], [cx - r, cy - c, z], 'liso', AZUL);
    cuad([cx - r, cy - c, z], [cx + r, cy - c, z], [cx + r, cy + c, z], [cx - r, cy + c, z], 'liso', 0x3f92d6);
    cuad([cx - r, cy + c, z], [cx + r, cy + c, z], [cx + c, cy + r, z], [cx - c, cy + r, z], 'liso', 0x7dbbe8);
    return [cx, cy];
  };
  // rooftop sign, projecting on its steel frame
  caja(0.3, 7.2, 30.55, 30.8, -0.6, 0.2, 'metal', 0x17202b);
  caja(0.3, 7.2, 31.0, 31.1, -0.5, -0.42, 'metal', 0x33383c);
  caja(0.3, 7.2, 31.95, 32.05, -0.5, -0.42, 'metal', 0x33383c);
  for (let i = 0; i < 6; i++) {
    const x = 0.5 + i * 1.28;
    caja(x, x + 0.08, 30.8, 33.6, -0.42, -0.34, 'metal', 0x3b4043);
    caja(x, x + 0.08, 32.9, 33.0, -0.42, 0.2, 'metal', 0x3b4043);
    caja(x, x + 0.08, 31.0, 31.1, -0.42, 0.2, 'metal', 0x3b4043);
  }
  const s1 = logo(0.35, 7.15, 30.82, 32.2, -0.52);
  caja(s1[0] - 0.05, s1[0] + 0.05, 32.0, s1[1] + 0.2, -0.51, -0.42, 'metal', 0x33383c);

  // ---------- BASE: timber-clad, set back under the tower ----------
  caja(1.0, 14.9, 0, YB, 1.0, 13.5, 'liso', MADERA);
  caja(1.2, 14.9, 0, YB, 13.5, 27.5, 'concreto', GRIS2);
  caja(1.2, 9.8, 0, YB, 27.5, 32.5, 'concreto', GRIS2);
  caja(0.2, 1.3, 3.0, YB, 13.5, 32.5, 'liso', MADERA);
  caja(0.2, 1.3, 0, 3.0, 13.5, 16.2, 'liso', MADERA);
  // soffits
  const sof = (x0, x1, z0, z1, y) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', NEGRO);
  sof(0.2, 15.1, 0.2, 1.0, 5.98);
  sof(0.2, 1.0, 1.0, 13.5, 5.98);
  sof(14.9, 15.1, 1.0, 27.5, 5.98);
  sof(0.2, 1.2, 16.2, 32.5, 2.99);

  // timber boards: alternate tones and dark joints
  const tablas = (cara, a0, a1, y0, y1, p, vert) => {
    const n = Math.max(1, Math.round((y1 - y0) / 1.0)), h = (y1 - y0) / n;
    for (let i = 0; i < n; i++) {
      pano(cara, a0, a1, y0 + i * h, y0 + (i + 1) * h, fuera(cara, p, 0.012), 'liso', i % 2 ? MADERA2 : MADERA);
      if (i) pano(cara, a0, a1, y0 + i * h - 0.02, y0 + i * h + 0.02, fuera(cara, p, 0.024), 'liso', JUNTA);
    }
    for (const v of vert) pano(cara, v - 0.015, v + 0.015, y0, y1, fuera(cara, p, 0.024), 'liso', JUNTA);
  };
  tablas('frente', 1.0, 3.2, 0, 5.3, 1.0, []);
  tablas('frente', 12.35, 14.9, 0, 5.3, 1.0, []);
  tablas('frente', 1.0, 14.9, 5.3, 6.0, 1.0, [3.2, 5.5, 7.8, 10.1, 12.35]);
  tablas('izq', 1.0, 3.0, 0, 6.0, 1.0, []);
  tablas('izq', 3.0, 11.3, 5.1, 6.0, 1.0, [5.8, 8.5]);
  tablas('izq', 11.3, 13.5, 0, 6.0, 1.0, []);
  tablas('izq', 13.5, 16.2, 0, 6.0, 0.2, [14.85]);
  tablas('izq', 16.2, 32.5, 3.0, 3.6, 0.2, [19.4, 22.6, 25.8, 29]);
  tablas('izq', 16.2, 32.5, 5.1, 6.0, 0.2, [19.4, 22.6, 25.8, 29]);
  tablas('izq', 29.2, 32.5, 3.6, 5.1, 0.2, []);
  tablas('frente', 0.2, 1.0, 0, 6.0, 13.5, []);
  tablas('der', 1.0, 6.0, 4.0, 6.0, 14.9, []);
  pano('der', 6.0, 13.5, 4.0, 6.0, 14.92, 'concreto', GRIS2);

  // ---------- SHOWROOM FRONT ----------
  pano('frente', 3.2, 12.35, 0, 5.3, 0.97, 'vidrio', 0x4a5356);
  pano('frente', 3.2, 12.35, 3.05, 5.3, 0.96, 'vidrio', 0x667073);
  barra('frente', 3.2, 12.35, 5.24, 5.32, 1.0, 0.1, 'metal', 0x3a3f42);
  barra('frente', 3.2, 12.35, 0, 0.08, 1.0, 0.1, 'metal', 0x3a3f42);
  for (const x of [3.22, 5.42, 7.7, 10.25, 12.3])
    barra('frente', x - 0.03, x + 0.03, 0, 5.3, 1.0, 0.1, 'metal', 0x596064);
  barra('frente', 3.2, 10.25, 0.9, 1.02, 1.0, 0.07, 'metal', 0x9ba2a4);
  barra('frente', 7.7, 12.35, 3.0, 3.06, 1.0, 0.07, 'metal', 0x596064);
  // timber slats behind the lower glazing
  for (let i = 0; i < 22; i++) {
    const x = 3.32 + i * 0.2;
    pano('frente', x, x + 0.07, 0.08, 0.9, 0.95, 'liso', 0x9a866b);
  }
  // double entrance door
  barra('frente', 11.27, 11.31, 0, 3.0, 1.0, 0.07, 'metal', 0x596064);
  barra('frente', 11.12, 11.17, 0.8, 1.9, 1.0, 0.12, 'metal', 0xd5d9da);
  barra('frente', 11.42, 11.47, 0.8, 1.9, 1.0, 0.12, 'metal', 0xd5d9da);
  // posters
  barra('frente', 3.6, 5.38, 1.05, 4.3, 1.0, 0.07, 'liso', 0xd6e9ee);
  pano('frente', 3.6, 5.38, 4.05, 4.3, 0.92, 'liso', 0x1d5a92);
  pano('frente', 3.6, 5.38, 1.05, 1.4, 0.92, 'liso', 0x1d5a92);
  aviso('frente', 3.75, 5.25, 2.7, 3.1, 0.915, '+82 MIL', { fondo: 0xd6e9ee, tinta: 0x164a78 });
  aviso('frente', 3.75, 5.25, 2.4, 2.68, 0.915, 'VIVIENDAS ENTREGADAS', { fondo: 0xd6e9ee, tinta: 0x164a78 });
  cuad([4.3, 3.35, 0.915], [4.7, 3.35, 0.915], [4.7, 3.75, 0.915], [4.3, 3.75, 0.915], 'liso', 0x3b8fb8);
  barra('frente', 5.46, 7.25, 1.05, 4.3, 1.0, 0.07, 'liso', 0xa8583f);
  pano('frente', 5.46, 7.25, 4.05, 4.3, 0.92, 'liso', 0x1d5a92);
  pano('frente', 5.75, 6.6, 1.4, 3.1, 0.92, 'liso', 0x3a3540);
  pano('frente', 5.95, 6.4, 3.1, 3.6, 0.92, 'liso', 0x8a5a45);
  pano('frente', 5.88, 6.48, 3.6, 3.88, 0.92, 'liso', 0xe6e6e2);
  pano('frente', 6.65, 7.15, 1.4, 2.8, 0.92, 'liso', 0x2c4a78);
  pano('frente', 6.7, 7.05, 2.8, 3.2, 0.92, 'liso', 0x9a6a50);
  pano('frente', 6.65, 7.1, 3.2, 3.42, 0.92, 'liso', 0xe0a528);
  aviso('frente', 5.46, 7.25, 1.05, 1.4, 0.92, 'www.constructoracapital.com', { fondo: 0x1d5a92, tinta: 0xffffff });
  // showroom logo and lettering
  barra('frente', 7.75, 11.75, 4.02, 4.07, 1.0, 0.09, 'metal', 0x2f86b8);
  barra('frente', 7.9, 11.6, 4.3, 4.35, 1.0, 0.09, 'metal', 0x7b8487);
  logo(7.85, 11.65, 4.12, 4.88, 0.9);
  aviso('frente', 7.85, 11.65, 3.25, 3.75, 0.93, 'SALA DE VENTAS', { fondo: 0x596265, tinta: 0xffffff });
  // lettering on the timber pier
  aviso('frente', 12.65, 14.6, 3.75, 3.95, 0.965, 'CONSTRUCTORA', { fondo: MADERA2, tinta: 0xf0e6da });
  aviso('frente', 12.6, 14.7, 3.25, 3.75, 0.965, 'CAPITAL', { fondo: MADERA2, tinta: 0xffffff });
  aviso('frente', 12.6, 14.7, 2.62, 2.88, 0.965, 'CENTRO DE VENTAS', { fondo: MADERA, tinta: 0xffffff });
  aviso('frente', 12.6, 14.7, 2.34, 2.62, 0.965, 'MULTIPROYECTOS', { fondo: MADERA, tinta: 0xffffff });
  aviso('frente', 12.6, 14.7, 2.14, 2.33, 0.965, 'Autopista Norte No. 122', { fondo: MADERA, tinta: 0xf0e6da });
  barra('frente', 1.35, 1.5, 3.1, 3.22, 1.0, 0.2, 'liso', 0xe8e8e8);

  // ---------- LEFT SIDE OF THE BASE ----------
  ventana('izq', 3.0, 11.3, 0.5, 5.1, 1.0, { vidrio: 0x89969a, marco: 0x4b5255, nx: 4, ny: 1 });
  barra('izq', 3.0, 11.3, 1.5, 1.56, 1.0, 0.07, 'metal', 0x4b5255);
  ventana('izq', 16.2, 29.2, 3.6, 5.1, 0.2, { vidrio: 0x87969a, marco: 0x4b5255, nx: 6 });
  // recessed office entrance under the projecting timber box
  ventana('izq', 17.0, 24.0, 0, 2.9, 1.2, { vidrio: 0x343b3f, marco: 0x24282a, nx: 6 });
  barra('izq', 20.45, 20.5, 0.8, 1.9, 1.2, 0.13, 'metal', 0xd5d9da);
  tablas('izq', 24.0, 32.5, 0, 3.0, 1.2, [26.8, 29.6]);
  aviso('izq', 24.4, 26.6, 2.05, 2.4, 1.16, 'MERIDIANO', { fondo: MADERA2, tinta: 0xffffff });
  aviso('izq', 24.4, 26.6, 1.6, 2.02, 1.16, '122', { fondo: MADERA2, tinta: 0xffffff });

  // ---------- BACK OF THE BASE ----------
  ventana('fondo', 1.8, 5.0, 3.6, 5.0, 32.5, { vidrio: 0x2b3036, marco: 0x34383b, nx: 3 });
  ventana('fondo', 5.8, 9.0, 3.6, 5.0, 32.5, { vidrio: 0x2b3036, marco: 0x34383b, nx: 3 });
  barra('fondo', 2.0, 5.0, 0, 2.7, 32.5, 0.05, 'metal', 0x4c5052);

  // ---------- LOW GREY WING WITH TERRACE (right) ----------
  caja(14.9, 20.1, 0, 4.0, 1.0, 27.5, 'concreto', 0x9a9b9a);
  techo(14.9, 20.1, 1.0, 27.5, 4.02, 'concreto', 0x85827c);
  caja(19.85, 20.1, 4.0, 5.3, 1.0, 27.5, 'concreto', GRIS);
  caja(14.9, 19.85, 4.0, 5.0, 27.3, 27.5, 'concreto', GRIS);
  barra('frente', 14.95, 20.1, 3.88, 4.04, 1.0, 0.06, 'concreto', 0x868786);
  baranda('frente', 14.95, 19.85, 4.0, 1.1, { alto: 1.25, color: 0x6c7274, vidrio: 0x8fa09c });
  for (let i = 0; i < 4; i++) {
    const x = 15.2 + i * 1.15;
    caja(x, x + 1.0, 4.0, 4.4, 1.4, 1.9, 'liso', 0x8a6f56);
    caja(x + 0.05, x + 0.95, 4.4, 4.85, 1.45, 1.85, 'liso', 0x4c6338);
  }
  // corrugated canopy on the terrace
  cuad([15.05, 5.95, 5], [19.8, 5.6, 5], [19.8, 5.6, 13], [15.05, 5.95, 13], 'metal', 0x3c3a38);
  for (let i = 0; i < 9; i++) {
    const z = 5 + i * 0.96;
    cuad([15.05, 6.03, z], [19.8, 5.68, z], [19.8, 5.58, z + 0.3], [15.05, 5.93, z + 0.3], 'metal', 0x57534f);
  }
  caja(19.6, 19.7, 4.0, 5.62, 5.05, 5.15, 'metal', 0x3c3a38);
  caja(19.6, 19.7, 4.0, 5.62, 12.8, 12.9, 'metal', 0x3c3a38);
  caja(15.1, 15.2, 4.0, 5.95, 5.05, 5.15, 'metal', 0x3c3a38);
  caja(15.1, 15.2, 4.0, 5.95, 12.8, 12.9, 'metal', 0x3c3a38);
}
