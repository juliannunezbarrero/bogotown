export const medidas = { ancho: 13.1, fondo: 14.0, alto: 9.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AMA = 0xefa622, VER = 0x11785a, BLA = 0xdedfe2, CON = 0x9b968b, CONO = 0x77736a;
  const LAD = 0x96603f, MOR = 0x3b2f6b, ORO = 0xc79a2c, NEG = 0x17181b, HUE = 0x1b1d1f, TUR = 0x2f9fae;

  // brush stroke made of flat quads on a front-facing plane
  function trazo(pts, w, z, color){
    for (let i = 0; i < pts.length - 1; i++){
      const a = pts[i], b = pts[i + 1];
      const dx = b[0] - a[0], dy = b[1] - a[1];
      const l = Math.sqrt(dx * dx + dy * dy) || 1;
      const nx = -dy / l * w / 2, ny = dx / l * w / 2;
      const ex = dx / l * w * 0.25, ey = dy / l * w * 0.25;
      cuad([a[0] - ex + nx, a[1] - ey + ny, z], [b[0] + ex + nx, b[1] + ey + ny, z],
           [b[0] + ex - nx, b[1] + ey - ny, z], [a[0] - ex - nx, a[1] - ey - ny, z], 'liso', color);
    }
  }
  // checkerboard block screen with dark glass behind it
  function celosia(x0, x1, y0, y1, zp, nx, ny, colorFn){
    pano('frente', x0, x1, y0, y1, zp - 0.03, 'vidrio', HUE);
    const w = (x1 - x0) / nx, h = (y1 - y0) / ny;
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++){
      if ((i + j) % 2) continue;
      const a = x0 + i * w, b = y0 + j * h;
      caja(a, a + w, b, b + h, zp - 0.08, zp, 'liso', colorFn(a + w / 2, b + h / 2));
    }
  }

  // ---------- MASSING ----------
  caja(0.1, 3.0, 0, 5.0, 0.15, 3.5, 'liso', BLA);
  caja(0.1, 13.1, 0, 5.0, 3.15, 14.0, 'concreto', 0xb9b5ab);
  caja(0.1, 3.0, 5.0, 7.5, 0.2, 3.8, 'ladrillo', LAD);
  caja(0.1, 13.1, 5.0, 7.3, 3.7, 14.0, 'ladrillo', LAD);
  caja(3.0, 13.1, 5.0, 5.85, 3.2, 3.4, 'liso', MOR);

  // ---------- LEFT BAY: letter O ----------
  const zA = 0.15;
  pano('frente', 0.35, 3.0, 0, 4.34, zA - 0.01, 'liso', AMA);
  caja(0.1, 0.3, 0, 4.95, 0.0, 0.2, 'liso', BLA);
  caja(0.3, 0.42, 0, 4.34, 0.11, 0.16, 'liso', VER);
  caja(2.84, 3.0, 0, 4.34, 0.11, 0.16, 'liso', VER);
  celosia(0.58, 2.66, 0.96, 3.72, zA, 22, 20, function(x, y){
    return (x > 0.98 && x < 2.26 && y > 1.6 && y < 3.15) ? BLA : AMA;
  });
  caja(0.9, 2.34, 3.1, 3.24, 0.05, 0.13, 'liso', VER);
  caja(0.9, 2.34, 1.52, 1.66, 0.05, 0.13, 'liso', VER);
  caja(0.9, 1.04, 1.66, 3.1, 0.05, 0.13, 'liso', VER);
  caja(2.2, 2.34, 1.66, 3.1, 0.05, 0.13, 'liso', VER);
  // beam and coping
  caja(0.1, 3.0, 4.34, 4.95, 0.06, 0.25, 'concreto', CON);
  caja(0.1, 3.0, 4.95, 5.1, 0.0, 0.3, 'concreto', 0xb3aea2);
  trazo([[1.3, 4.72], [1.5, 4.7], [1.34, 4.6], [1.52, 4.54], [1.32, 4.5]], 0.035, 0.05, NEG);
  trazo([[1.8, 4.7], [1.63, 4.64], [1.66, 4.53], [1.92, 4.54]], 0.035, 0.05, NEG);
  // return wall between both planes
  pano('der', 0.15, 3.15, 4.34, 4.95, 3.01, 'concreto', CON);

  // ---------- CENTRAL AND RIGHT BAYS ----------
  const zB = 3.15;
  caja(3.2, 3.64, 0, 5.2, 3.0, 3.25, 'liso', BLA);
  caja(3.7, 4.14, 0, 5.2, 3.0, 3.25, 'liso', BLA);
  caja(3.18, 3.66, 4.4, 5.3, 2.99 + 0.01, 3.3, 'concreto', CONO);
  caja(3.69, 4.16, 4.4, 5.3, 3.0, 3.3, 'concreto', CONO);
  caja(8.38, 8.94, 0, 4.6, 3.02, 3.25, 'liso', BLA);
  caja(12.86, 13.1, 0, 5.1, 3.0, 3.25, 'liso', BLA);
  caja(4.14, 12.86, 4.4, 4.95, 3.06, 3.25, 'concreto', CON);
  caja(4.14, 13.1, 4.95, 5.1, 3.0, 3.3, 'concreto', 0xb3aea2);

  // white panel
  pano('frente', 4.14, 8.38, 0, 4.4, zB - 0.01, 'liso', BLA);
  celosia(4.75, 7.72, 1.05, 3.86, zB, 24, 20, function(){ return BLA; });
  // black bubble graffiti across the screen
  const zG = 3.045;
  trazo([[4.55, 2.22], [4.85, 2.15], [4.95, 1.6], [5.2, 1.15], [5.5, 1.1], [5.75, 1.35], [6.0, 1.1],
         [6.4, 1.05], [6.7, 1.25], [7.0, 1.02], [7.5, 1.0], [7.9, 1.25], [8.03, 1.65], [7.85, 2.0],
         [7.65, 1.95], [7.7, 2.35], [7.45, 2.5], [7.1, 2.35], [6.8, 2.5], [6.5, 2.35], [6.2, 2.52],
         [5.8, 2.3], [5.4, 2.4], [5.0, 2.25], [4.85, 2.15]], 0.075, zG, NEG);
  trazo([[5.2, 2.2], [5.35, 1.7], [5.8, 2.2], [5.45, 1.75], [5.85, 1.4]], 0.08, zG, NEG);
  trazo([[6.1, 2.2], [6.55, 2.1], [6.15, 1.65], [6.65, 1.8], [6.5, 1.35]], 0.08, zG, NEG);
  trazo([[7.5, 2.05], [7.0, 2.1], [6.95, 1.75], [7.45, 1.7], [7.4, 1.35], [6.95, 1.35]], 0.08, zG, NEG);
  // lower tag
  trazo([[5.25, 0.9], [5.4, 0.45], [5.6, 0.85], [5.55, 0.35], [5.85, 0.7], [5.7, 0.4], [6.0, 0.35],
         [6.1, 0.8], [6.2, 0.3], [6.4, 0.75], [6.45, 0.35], [6.7, 0.8], [6.65, 0.35], [6.95, 0.75],
         [6.85, 0.45], [7.25, 0.2]], 0.055, zG + 0.05, NEG);
  trazo([[5.45, 0.25], [6.2, 0.18], [7.1, 0.42]], 0.045, zG + 0.05, NEG);
  // UP stencils on the pillar
  for (let k = 0; k < 2; k++){
    const y = 1.55 + k * 0.33;
    aviso('frente', 3.8, 4.04, y, y + 0.16, 2.99, 'UP', {fondo: BLA, tinta: VER});
    pano('frente', 3.84, 4.0, y + 0.18, y + 0.27, 2.99, 'liso', NEG);
  }

  // letter M bay
  pano('frente', 8.94, 12.86, 0, 4.4, zB - 0.01, 'liso', AMA);
  pano('frente', 10.0, 12.0, 0, 0.96, zB - 0.02, 'liso', BLA);
  caja(8.94, 9.06, 0, 4.4, 3.11, 3.16, 'liso', VER);
  caja(12.72, 12.86, 0, 4.4, 3.11, 3.16, 'liso', VER);
  celosia(9.35, 12.55, 0.96, 4.1, zB, 24, 20, function(x, y){
    const d = Math.abs(x - 11);
    if (d < 1 && y < 2.55 + 0.65 * d) return BLA;
    if (y > 3.5 + 0.8 * d) return BLA;
    return AMA;
  });
  caja(9.93, 10.07, 0, 3.2, 3.05, 3.14, 'liso', VER);
  caja(11.93, 12.07, 0, 3.2, 3.05, 3.14, 'liso', VER);
  trazo([[10.0, 3.18], [11.0, 2.55], [12.0, 3.18]], 0.14, zG, VER);
  trazo([[9.95, 4.32], [11.0, 3.5], [12.05, 4.32]], 0.14, zG, VER);
  trazo([[12.15, 0.86], [12.62, 0.86]], 0.025, 3.12, 0x9a5a20);
  trazo([[12.15, 0.78], [12.55, 0.78]], 0.025, 3.12, 0x9a5a20);

  // ---------- PURPLE GRAFFITI BAND ----------
  pano('frente', 0.1, 3.0, 5.1, 6.7, 0.19, 'liso', MOR);
  pano('der', 0.2, 3.2, 5.0, 6.7, 3.01, 'liso', MOR);
  const zP = 0.17;
  // gold wildstyle letters, dark outline first
  const letras = [
    [[0.25, 6.4], [0.5, 5.5], [0.78, 6.1], [1.02, 5.45], [1.2, 6.45]],
    [[1.4, 6.5], [1.38, 5.4]],
    [[1.88, 6.45], [1.45, 5.95], [1.95, 5.35]],
    [[2.65, 6.4], [2.1, 6.35], [2.1, 5.65], [2.72, 5.4]],
    [[2.12, 6.0], [2.6, 6.02]]
  ];
  for (const l of letras) trazo(l, 0.34, zP, NEG);
  for (const l of letras) trazo(l, 0.24, zP - 0.015, ORO);
  trazo([[2.72, 6.45], [2.9, 6.1], [2.8, 5.75]], 0.1, zP, 0x6db5d3);

  // gold throw-up on the long band
  const zT = 3.18;
  const cont = [[4.85, 5.12], [5.0, 5.45], [5.4, 5.62], [5.8, 5.8], [6.4, 5.82], [7.0, 5.8], [7.5, 5.74], [7.7, 5.45], [8.05, 5.12]];
  for (let i = 0; i < cont.length - 1; i++){
    const a = cont[i], b = cont[i + 1];
    cuad([a[0], 5.1, zT], [b[0], 5.1, zT], [b[0], b[1], zT], [a[0], a[1], zT], 'liso', ORO);
  }
  trazo(cont, 0.05, zT - 0.015, NEG);
  trazo([[6.3, 5.7], [5.9, 5.6], [6.3, 5.42], [5.95, 5.22]], 0.04, zT - 0.015, NEG);
  trazo([[6.95, 5.68], [6.55, 5.6], [6.6, 5.25], [7.0, 5.22]], 0.04, zT - 0.015, NEG);
  trazo([[7.1, 5.65], [7.5, 5.2]], 0.04, zT - 0.015, NEG);
  trazo([[6.0, 5.75], [6.2, 5.68]], 0.07, zT - 0.02, 0xe0674a);
  trazo([[6.9, 5.75], [7.1, 5.68]], 0.07, zT - 0.02, 0xe0674a);
  aviso('frente', 8.1, 8.75, 5.5, 5.78, 3.18, '13-12', {fondo: MOR, tinta: ORO});
  aviso('frente', 9.1, 12.5, 5.18, 5.78, 3.18, 'Buen veneno', {fondo: MOR, tinta: 0xe0a92f});
  trazo([[3.4, 5.55], [3.65, 5.45], [3.9, 5.52]], 0.12, 3.18, 0x6db5d3);

  // ---------- BRICK UPPER VOLUMES ----------
  // corner pier, concrete ribs and copings
  caja(0.1, 0.65, 6.7, 8.05, 0.17, 0.75, 'ladrillo', 0x8d5538);
  caja(0.1, 0.68, 8.05, 8.12, 0.14, 0.78, 'concreto', CON);
  caja(0.65, 3.0, 7.42, 7.52, 0.15, 0.4, 'concreto', CONO);
  caja(1.75, 1.85, 6.7, 7.42, 0.16, 0.25, 'concreto', CONO);
  caja(2.9, 3.0, 6.7, 7.42, 0.16, 0.25, 'concreto', CONO);
  trazo([[0.8, 7.0], [0.95, 7.25], [1.05, 6.95], [1.2, 7.25], [1.35, 6.95], [1.55, 7.2]], 0.03, 0.18, 0x33231c);
  trazo([[2.0, 7.0], [2.15, 7.25], [2.3, 6.98], [2.5, 7.25], [2.75, 7.05]], 0.03, 0.18, 0x33231c);
  for (let i = 0; i < 8; i++){
    const x = 4.4 + i * 1.23;
    if (x < 13) caja(x, x + 0.1, 5.0, 7.2, 3.64, 3.75, 'concreto', CONO);
  }
  caja(3.0, 13.1, 7.2, 7.35, 3.6, 3.95, 'concreto', 0x8b7f70);
  for (let i = 0; i < 3; i++) caja(6.0 + i * 2.5, 6.16 + i * 2.5, 6.4, 6.52, 3.6, 3.71, 'liso', 0xd8d8d4);

  // railings
  baranda('frente', 0.65, 2.95, 7.5, 0.25, {alto: 0.6, color: 0x25272a, cada: 0.6});
  baranda('der', 0.25, 3.75, 7.5, 2.95, {alto: 0.6, color: 0x25272a, cada: 0.6});
  baranda('frente', 3.0, 13.05, 7.35, 3.75, {alto: 0.55, color: 0x25272a, cada: 1.2});

  // razor wire coil on the low wall
  let ant = null;
  const pasos = 200;
  for (let i = 0; i <= pasos; i++){
    const t = i / 8 * Math.PI * 2;
    const p = [4.25 + 8.55 * i / pasos + 0.1 * Math.sin(t), 6.02 - 0.19 * Math.cos(t), 3.3 + 0.08 * Math.sin(t)];
    if (ant) cuad(ant, p, [p[0], p[1] + 0.022, p[2]], [ant[0], ant[1] + 0.022, ant[2]], 'metal', 0x8f9294);
    ant = p;
  }

  // ---------- ROOF ----------
  techo(0.1, 3.0, 0.4, 3.8, 7.51, 'concreto', 0x8a867d);
  techo(0.1, 13.1, 3.95, 14.0, 7.31, 'concreto', 0x8a867d);
  // light low roof behind the railing
  caja(4.5, 12.8, 7.3, 7.6, 6.0, 13.6, 'liso', 0xc9b299);
  inclinado(4.5, 12.8, 7.61, 6.0, 7.95, 9.8, 'metal', 0xb5aea3);
  inclinado(4.5, 12.8, 7.95, 9.8, 7.61, 13.6, 'metal', 0xb5aea3);
  for (const x of [4.5, 12.8])
    cuad([x, 7.6, 6.0], [x, 7.6, 13.6], [x, 7.95, 9.8], [x, 7.95, 9.8], 'liso', 0xc9b299);

  // water tank on its turquoise stand
  caja(1.45, 2.65, 7.5, 7.9, 1.3, 2.5, 'liso', TUR);
  const cx = 2.05, cz = 1.9, n = 12;
  for (let i = 0; i < n; i++){
    const a = i / n * Math.PI * 2, b = (i + 1) / n * Math.PI * 2;
    const r = 0.5, s = 0.44;
    const A = [cx + r * Math.cos(a), 7.88, cz + r * Math.sin(a)];
    const B = [cx + r * Math.cos(b), 7.88, cz + r * Math.sin(b)];
    const C = [cx + s * Math.cos(b), 8.75, cz + s * Math.sin(b)];
    const D = [cx + s * Math.cos(a), 8.75, cz + s * Math.sin(a)];
    cuad(A, B, C, D, 'liso', 0x202327);
    cuad(D, C, [cx, 8.87, cz], [cx, 8.87, cz], 'liso', 0x2b2f34);
  }
  trazo([[1.8, 8.5], [1.95, 8.3], [2.05, 8.52], [2.15, 8.28], [2.32, 8.5]], 0.04, 1.39, 0xe4e6e8);
  trazo([[1.85, 8.2], [2.0, 8.05], [2.12, 8.22], [2.28, 8.05]], 0.04, 1.39, 0xe4e6e8);
  caja(2.58, 2.66, 7.85, 8.35, 1.75, 1.85, 'liso', TUR);
  caja(2.52, 2.92, 8.3, 8.6, 1.7, 1.9, 'liso', TUR);
  caja(1.5, 1.53, 7.88, 9.4, 1.4, 1.43, 'metal', 0xc8cacc);

  // ---------- BACK (inferred) ----------
  rejilla(0.8, 12.4, 5.5, 6.8, 5, 1, function(a0, a1, y0, y1){
    ventana('fondo', a0, a1, y0, y1, 14.0, {vidrio: 0x3c4a52, marco: 0x55585a, nx: 2, saliente: 0});
  }, {margenX: 0.45, margenY: 0.05});
}
