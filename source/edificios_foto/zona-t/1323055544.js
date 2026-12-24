export const medidas = { ancho: 77.5, fondo: 52.2, alto: 8.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0x9a4a35, MURO2 = 0x8a4030, LAD = 0xa3694c, BLANCO = 0xe6e6e2, AZUL = 0x1f3f8f,
        PORTON = 0x1d3a78, TEJA = 0xaaa69c, NEGRO = 0x26282b, VID = 0x51606c, REMATE = 0x6e4335;

  // box projecting d metres outwards from the wall plane p
  function bx(cara, a0, a1, y0, y1, p, d, mat, col){
    if (cara === 'frente') caja(a0, a1, y0, y1, p - d, p, mat, col);
    else if (cara === 'fondo') caja(a0, a1, y0, y1, p, p + d, mat, col);
    else if (cara === 'izq') caja(p - d, p, y0, y1, a0, a1, mat, col);
    else caja(p, p + d, y0, y1, a0, a1, mat, col);
  }

  // hipped roof with blue fascia
  function hip(x0, x1, z0, z1, y, h){
    caja(x0, x1, y - 0.22, y, z0, z1, 'liso', 0x2b4272);
    const w = x1 - x0, d = z1 - z0, t = y + h, xm = (x0 + x1) / 2, zm = (z0 + z1) / 2;
    if (w >= d){
      const i = Math.min(d / 2, w / 2 - 0.1), a = x0 + i, b = x1 - i;
      cuad([x0, y, z0], [x1, y, z0], [b, t, zm], [a, t, zm], 'concreto', TEJA);
      cuad([x1, y, z1], [x0, y, z1], [a, t, zm], [b, t, zm], 'concreto', TEJA);
      cuad([x0, y, z1], [x0, y, zm], [x0, y, z0], [a, t, zm], 'concreto', TEJA);
      cuad([x1, y, z0], [x1, y, zm], [x1, y, z1], [b, t, zm], 'concreto', TEJA);
      caja(a, b, t - 0.12, t + 0.05, zm - 0.12, zm + 0.12, 'concreto', 0x8f8b83);
    } else {
      const i = Math.min(w / 2, d / 2 - 0.1), a = z0 + i, b = z1 - i;
      cuad([x0, y, z1], [x0, y, z0], [xm, t, a], [xm, t, b], 'concreto', TEJA);
      cuad([x1, y, z0], [x1, y, z1], [xm, t, b], [xm, t, a], 'concreto', TEJA);
      cuad([x0, y, z0], [xm, y, z0], [x1, y, z0], [xm, t, a], 'concreto', TEJA);
      cuad([x1, y, z1], [xm, y, z1], [x0, y, z1], [xm, t, b], 'concreto', TEJA);
      caja(xm - 0.12, xm + 0.12, t - 0.12, t + 0.05, a, b, 'concreto', 0x8f8b83);
    }
  }

  // two-storey school facade: white bands, brick piers, blue windows
  function fachada(cara, a0, a1, p, n, top, detalle){
    bx(cara, a0, a1, 3.1, 4.35, p, 0.05, 'liso', BLANCO);
    bx(cara, a0, a1, 5.85, top - 0.2, p, 0.05, 'liso', BLANCO);
    bx(cara, a0, a1, 4.35, 4.45, p, 0.1, 'ladrillo', 0x8c553d);
    const w = (a1 - a0) / n;
    for (let i = 0; i < n; i++){
      const s = a0 + i * w + 0.32, e = a0 + (i + 1) * w - 0.32;
      ventana(cara, s, e, 4.47, 5.83, p, detalle ? {vidrio: VID, marco: AZUL, nx: 3, ny: 2} : {vidrio: VID, marco: AZUL});
      ventana(cara, s, e, 1.1, 2.7, p, {vidrio: VID, marco: AZUL});
      if (i % 4 === 0 && i > 0)
        bx(cara, a0 + i * w - 0.07, a0 + i * w + 0.07, 0, top - 0.2, p, 0.14, 'metal', AZUL);
    }
  }

  // ---------- LEFT WING ----------
  caja(3.6, 13.6, 0, 6.6, 14.2, 24, 'ladrillo', LAD);
  fachada('frente', 3.6, 13.6, 14.2, 4, 6.6, true);
  fachada('izq', 14.2, 24, 3.6, 4, 6.6, true);
  hip(3.2, 14, 13.8, 24.4, 6.75, 1.8);
  // roof tanks / chimneys
  for (const x of [10.6, 11.8]){
    caja(x, x + 0.7, 6.7, 8.6, 18.6, 19.3, 'liso', NEGRO);
    caja(x - 0.1, x + 0.8, 8.6, 8.9, 18.5, 19.4, 'liso', 0x1b1c1e);
  }
  caja(4, 13.4, 0, 6.3, 24, 51.5, 'ladrillo', LAD);
  fachada('izq', 24.4, 51.5, 4, 10, 6.3, false);
  fachada('der', 24.4, 51.5, 13.4, 10, 6.3, false);
  fachada('fondo', 4, 13.4, 51.5, 3, 6.3, false);
  hip(3.6, 13.8, 23.8, 51.9, 6.4, 1.5);

  // ---------- LONG CENTRAL BUILDING ----------
  caja(13.6, 53.4, 0, 6.4, 15.6, 20.7, 'ladrillo', LAD);
  fachada('frente', 13.7, 53.2, 15.6, 15, 6.4, true);
  fachada('fondo', 14, 53, 20.7, 15, 6.4, false);
  hip(13.2, 54, 15.2, 21.05, 6.5, 1.2);

  // low white annexes behind the wall
  caja(43.5, 53.2, 0, 4.3, 14.3, 15.6, 'liso', BLANCO);
  caja(43.4, 53.3, 4.3, 4.45, 14.2, 15.6, 'liso', 0xf2f2ef);
  for (let i = 0; i < 4; i++){
    const x = 43.5 + i * 3.05;
    caja(x, x + 0.55, 0, 4.5, 14.15, 14.5, 'ladrillo', LAD);
    caja(x - 0.06, x + 0.61, 4.5, 4.65, 14.1, 14.6, 'liso', 0xf2f2ef);
    if (i < 3) ventana('frente', x + 0.7, x + 2.9, 2.2, 3.1, 14.3, {vidrio: VID, marco: AZUL, nx: 3});
  }

  // ---------- RIGHT BLOCK (behind the gates) ----------
  caja(53.3, 58, 0, 6.6, 16.2, 24.8, 'ladrillo', LAD);
  fachada('frente', 53.4, 57.9, 16.2, 2, 6.6, true);
  hip(52.9, 58.4, 15.8, 21.05, 6.75, 1.3);
  caja(58, 63, 0, 6.5, 18.4, 24.8, 'ladrillo', LAD);
  fachada('frente', 58.1, 62.5, 18.4, 2, 6.5, true);
  hip(53.3, 66, 18, 25.1, 6.7, 1.5);
  ventana('der', 16.7, 18, 4.47, 5.83, 58, {vidrio: VID, marco: AZUL, nx: 2, ny: 2});
  caja(62.5, 73, 0, 6.7, 16.2, 24.8, 'ladrillo', LAD);
  fachada('frente', 62.5, 73, 16.2, 3, 6.7, true);
  fachada('der', 16.2, 24.8, 73, 3, 6.7, true);
  hip(62.1, 73.4, 15.8, 25.2, 6.85, 1.75);
  // blue downpipes on the corners
  caja(62.38, 62.54, 0, 6.6, 16.06, 16.22, 'metal', AZUL);
  caja(72.96, 73.12, 0, 6.6, 16.06, 16.22, 'metal', AZUL);

  // rear lower brick volume
  caja(53.4, 62, 0, 4.2, 24.8, 33, 'ladrillo', LAD);
  hip(53.3, 62.2, 24.7, 33.2, 4.35, 1.4);
  for (let i = 0; i < 3; i++)
    ventana('izq', 25.6 + i * 2.5, 27.4 + i * 2.5, 1.2, 2.9, 53.4, {vidrio: VID, marco: AZUL});
  for (let i = 0; i < 3; i++)
    ventana('fondo', 54.2 + i * 2.6, 56.2 + i * 2.6, 1.2, 2.9, 33, {vidrio: VID, marco: AZUL});

  // white building with banner, facing the side street
  caja(62, 73, 0, 7.3, 26, 33, 'liso', BLANCO);
  caja(61.9, 73.1, 7.3, 7.45, 25.9, 33.1, 'concreto', 0xb9b7b0);
  caja(62.5, 73, 0, 3.4, 24.8, 26, 'ladrillo', LAD);
  bx('der', 28.4, 33, 0, 4.5, 73, 0.08, 'ladrillo', LAD);
  bx('der', 26.7, 27.9, 3, 5.4, 73, 0.07, 'metal', 0x1c2d55);
  ventana('der', 29, 32.7, 4.75, 5.45, 73, {vidrio: VID, marco: 0xd8d8d4, nx: 6});
  bx('der', 26.1, 32.9, 5.6, 7.3, 73, 0.12, 'liso', 0xd5dae4);
  aviso('der', 26.3, 30.3, 6.35, 7.2, 73.14, '¡Un colegio para tus hijos', {fondo: 0xd5dae4, tinta: 0x26386f});
  aviso('der', 26.3, 30.3, 5.65, 6.35, 73.14, 'cerca de ti!', {fondo: 0xd5dae4, tinta: 0x26386f});
  pano('der', 30.5, 31.6, 5.75, 7.15, 73.14, 'liso', 0xb58a6e);
  pano('der', 31.7, 32.8, 5.75, 7.15, 73.14, 'liso', 0x3a4c7c);
  // brick landing and stepped stair beside the door
  caja(73, 73.9, 0, 3, 26.4, 28.2, 'ladrillo', LAD);
  for (let i = 0; i < 6; i++)
    caja(73, 73.9, 0, 2.85 + i * 0.22, 28.2 + i * 0.35, 28.55 + i * 0.35, 'ladrillo', 0x94583f);
  for (let i = 0; i < 3; i++){
    ventana('fondo', 63 + i * 3.3, 65.4 + i * 3.3, 4.4, 5.9, 33, {vidrio: VID, marco: AZUL});
    ventana('fondo', 63 + i * 3.3, 65.4 + i * 3.3, 1.2, 2.8, 33, {vidrio: VID, marco: AZUL});
  }
  // satellite dish
  caja(71.9, 72, 7.4, 8, 28, 28.1, 'metal', NEGRO);
  cuad([71.6, 7.8, 27.8], [72.2, 7.8, 28.4], [72.1, 8.4, 28.5], [71.5, 8.4, 27.9], 'metal', 0x4a4d50);

  // ---------- PERIMETER WALL ----------
  const H = 3.0;
  function muroX(x0, x1, z){
    caja(x0, x1, 0, H, z, z + 0.25, 'ladrillo', MURO);
    caja(x0, x1, H, H + 0.1, z - 0.07, z + 0.32, 'ladrillo', REMATE);
  }
  function oblicuo(x0, z0, x1, z1){
    cuad([x0, 0, z0], [x1, 0, z1], [x1, H, z1], [x0, H, z0], 'ladrillo', MURO);
    cuad([x0, 0, z0 + 0.3], [x1, 0, z1 + 0.3], [x1, H, z1 + 0.3], [x0, H, z0 + 0.3], 'ladrillo', MURO);
    cuad([x0, H, z0], [x1, H, z1], [x1, H, z1 + 0.3], [x0, H, z0 + 0.3], 'ladrillo', REMATE);
  }
  function pilar(x0, x1, z0, z1, h){
    caja(x0, x1, 0, h, z0, z1, 'ladrillo', MURO2);
    caja(x0 - 0.04, x1 + 0.04, h, h + 0.1, z0 - 0.04, z1 + 0.04, 'ladrillo', REMATE);
  }
  function porton(cara, a0, a1, p, hojas){
    bx(cara, a0, a1, 0, 3.15, p, 0.08, 'metal', PORTON);
    const w = (a1 - a0) / hojas;
    for (let i = 0; i <= hojas; i++){
      const c = Math.min(Math.max(a0 + i * w, a0 + 0.06), a1 - 0.06);
      bx(cara, c - 0.06, c + 0.06, 0, 3.2, p, 0.14, 'metal', 0x172f66);
    }
    for (let j = 0; j <= 5; j++)
      bx(cara, a0, a1, 0.05 + j * 0.61, 0.11 + j * 0.61, p, 0.12, 'metal', 0x274b94);
  }

  // left gate and its piers
  pilar(0.65, 2.0, 9.6, 10.2, 3.4);
  porton('frente', 2.0, 7.6, 9.95, 3);
  pilar(7.6, 8.8, 9.6, 10.2, 3.4);
  aviso('frente', 7.9, 8.5, 2.5, 2.8, 9.58, '11-66', {fondo: 0xe8e8e4, tinta: 0x222222});
  oblicuo(8.7, 9.75, 12.6, 13.5);
  // left boundary wall
  cuad([0.8, 0, 10], [3.1, 0, 21.4], [3.1, H, 21.4], [0.8, H, 10], 'ladrillo', MURO);
  cuad([1.05, 0, 10], [3.35, 0, 21.4], [3.35, H, 21.4], [1.05, H, 10], 'ladrillo', MURO);
  cuad([0.8, H, 10], [3.1, H, 21.4], [3.35, H, 21.4], [1.05, H, 10], 'ladrillo', REMATE);
  caja(3.05, 3.6, 0, H, 21.4, 21.7, 'ladrillo', MURO);

  // long front wall with pilasters
  muroX(12.5, 55.2, 13.5);
  for (let i = 0; i < 9; i++){
    const x = 12.5 + i * 5.2;
    pilar(x, x + 0.42, 13.36, 13.82, 3.1);
  }
  // two gates to the right
  pilar(54.9, 56, 13.36, 14, 3.5);
  porton('frente', 56, 61.4, 13.75, 3);
  pilar(61.4, 62.6, 13.36, 14, 3.5);
  aviso('frente', 61.85, 62.15, 2.3, 2.5, 13.34, '66', {fondo: 0xe8e8e4, tinta: 0x222222});
  porton('frente', 62.6, 67.1, 13.75, 3);
  pilar(67.1, 67.85, 13.36, 14, 3.5);
  oblicuo(67.7, 13.5, 73.9, 10.2);

  // side street: gate, pier and wall
  pilar(73.75, 74.45, 10.15, 10.9, 3.5);
  porton('der', 10.9, 14.7, 74.05, 3);
  pilar(73.75, 74.45, 14.7, 15.6, 3.5);
  caja(74, 74.3, 0, H, 15.6, 33.3, 'ladrillo', MURO);
  caja(73.94, 74.38, H, H + 0.1, 15.6, 33.3, 'ladrillo', REMATE);
  for (let i = 0; i < 4; i++)
    pilar(73.95, 74.42, 19.6 + i * 4.4, 20.05 + i * 4.4, 3.1);
  caja(53.4, 74, 0, 2.6, 33.1, 33.3, 'ladrillo', MURO);

  // small ventilation grille in the wall
  bx('frente', 53.3, 53.7, 0.4, 0.9, 13.5, 0.03, 'metal', NEGRO);

  // posters on the front wall
  bx('frente', 13.7, 14.9, 0.5, 2.85, 13.5, 0.04, 'liso', 0x35408a);
  pano('frente', 13.78, 14.82, 1.9, 2.75, 13.45, 'liso', 0xb9a593);
  aviso('frente', 13.78, 14.82, 1.2, 1.8, 13.45, 'ADMISIONES', {fondo: 0x35408a, tinta: 0xffffff});
  bx('frente', 15.7, 16.8, 2, 2.9, 13.5, 0.04, 'liso', 0xe9ecf0);
  aviso('frente', 15.75, 16.75, 2.2, 2.7, 13.45, 'FUTBOL', {fondo: 0xe9ecf0, tinta: 0x263f86});

  // ---------- BILLBOARD ----------
  const b0 = 18.4, b1 = 29.4, zb = 13.52;
  for (const x of [18.6, 22.2, 25.8, 29.1])
    caja(x, x + 0.1, 2.9, 5.9, zb + 0.08, zb + 0.18, 'metal', AZUL);
  caja(b0, b1, 3.15, 5.95, zb, zb + 0.08, 'liso', 0xeceef0);
  const f = zb - 0.02;
  aviso('frente', b0 + 0.05, b1 - 0.05, 3.17, 3.5, f, 'www.colegionuevogimnasio.edu.co   PBX: 601 443 2080   CLL 81 # 11 - 71', {fondo: 0x1f4fa8, tinta: 0xffffff});
  aviso('frente', 23.4, 28.1, 5.35, 5.87, f, 'COLEGIO NUEVO GIMNASIO', {fondo: 0xeceef0, tinta: 0x24479c});
  // group of children, simplified
  const ninos = [[18.9, 4.55, 0xd8553c], [19.9, 4.75, 0x3b3f44], [20.9, 5.05, 0x2f3238], [21.7, 4.65, 0xd87378]];
  for (const [x, y, c] of ninos){
    pano('frente', x, x + 0.85, 3.5, y - 0.12, f, 'liso', c);
    pano('frente', x + 0.2, x + 0.65, y - 0.12, y + 0.4, f, 'liso', 0xc98f70);
    pano('frente', x + 0.16, x + 0.69, y + 0.4, y + 0.56, f, 'liso', 0x3a2a22);
  }
  const manchas = [0xe0482f, 0x2f9a4c, 0xf0b52c, 0x3155b0, 0xe0482f, 0x8a4aa8];
  for (let i = 0; i < 6; i++)
    pano('frente', 18.65 + i * 0.68, 18.87 + i * 0.68, 5.62 - (i % 2) * 0.1, 5.82 - (i % 2) * 0.1, f, 'liso', manchas[i]);
  // coloured quarter circles
  function cuarto(cx, cy, r, sx, sy, col){
    const k = r * 0.7071;
    cuad([cx, cy, f], [cx + sx * r, cy, f], [cx + sx * k, cy + sy * k, f], [cx, cy + sy * r, f], 'liso', col);
  }
  cuarto(25.55, 4.45, 0.85, -1, 1, 0x4ba84a);
  cuarto(25.6, 4.45, 0.85, 1, 1, 0xdc5a3c);
  cuarto(25.6, 4.42, 0.85, 1, -1, 0x2e72b4);
  cuad([23.1, 4.85, f], [24.55, 4.85, f], [24.55, 3.65, f], [23.6, 3.85, f], 'liso', 0x2450a8);
  aviso('frente', 23.3, 24.5, 4.2, 4.6, f - 0.015, 'COLEGIO CERCA', {fondo: 0x2450a8, tinta: 0xffffff});
  aviso('frente', 26.7, 28.2, 4.5, 4.85, f, 'ADMISIONES ABIERTAS', {fondo: 0xd9503f, tinta: 0xffffff});
  cuad([28.35, 5.75, f], [29.15, 5.75, f], [29.1, 5.0, f], [28.4, 5.0, f], 'liso', 0x2b4a9c);
  cuad([28.4, 5.0, f], [29.1, 5.0, f], [28.85, 4.7, f], [28.65, 4.7, f], 'liso', 0xd0403a);
  aviso('frente', 28.5, 29.0, 5.1, 5.6, f - 0.015, 'NG', {fondo: 0xd0403a, tinta: 0xffffff});

  // ---------- FENCES ABOVE THE WALL ----------
  // blue posts and safety net
  for (let i = 0; i < 6; i++){
    const x = 12.65 + i * 5.2;
    caja(x, x + 0.12, 3, 6.1, 13.66, 13.78, 'metal', 0x2450a8);
  }
  for (let j = 0; j < 6; j++)
    caja(12.7, 38.7, 3.55 + j * 0.48, 3.57 + j * 0.48, 13.71, 13.73, 'metal', 0x4a4f55);
  // electric fence: black posts and wires
  for (let i = 0; i < 6; i++){
    const x = 39.2 + i * 3.1;
    caja(x, x + 0.06, 3, 4.6, 13.68, 13.74, 'metal', NEGRO);
  }
  for (let j = 0; j < 4; j++)
    caja(38.6, 55.4, 3.5 + j * 0.32, 3.515 + j * 0.32, 13.7, 13.715, 'metal', NEGRO);
  for (const x of [55.4, 62, 67.4])
    caja(x, x + 0.07, 3.5, 5.5, 13.7, 13.77, 'metal', NEGRO);
  for (let i = 0; i < 9; i++){
    const x = 56.3 + i * 1.3;
    if (x > 61.3 && x < 62.7) continue;
    caja(x, x + 0.05, 3.1, 4.5, 13.69, 13.74, 'metal', NEGRO);
  }
  for (let j = 0; j < 4; j++)
    caja(55.4, 67.45, 3.75 + j * 0.22, 3.765 + j * 0.22, 13.71, 13.725, 'metal', NEGRO);
  for (let i = 0; i < 6; i++)
    caja(74.12, 74.18, 3, 4.5, 15.9 + i * 3.4, 15.96 + i * 3.4, 'metal', NEGRO);
  for (let j = 0; j < 4; j++)
    caja(74.14, 74.155, 3.4 + j * 0.3, 3.415 + j * 0.3, 15.9, 32.96, 'metal', NEGRO);
  // yellow warning plates
  aviso('frente', 57.9, 58.5, 3.95, 4.2, 13.66, 'PELIGRO', {fondo: 0xe8a51e, tinta: 0x222222});
  aviso('frente', 64.6, 65.2, 3.95, 4.2, 13.66, 'PELIGRO', {fondo: 0xe8a51e, tinta: 0x222222});
  aviso('der', 25.9, 26.5, 3.65, 3.95, 74.2, 'PELIGRO', {fondo: 0xe8a51e, tinta: 0x222222});
}
