export const medidas = { ancho: 13.5, fondo: 26.4, alto: 9.45 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AZUL = 0x1c2d86, AZUL_OSC = 0x18246a, BLANCO = 0xd9dbe0, NARANJA = 0xe0602c,
        AMARILLO = 0xf0d020, CIAN = 0x2388d0, GRIS = 0xb9bbbd, METAL = 0xc9ccd0;

  // ---------- helpers for printed graphics ----------
  // horizontal strips between two edges: rows = [y, xLeft, xRight], from top to bottom
  const franjas = (rows, z, color) => {
    for (let i = 0; i < rows.length - 1; i++) {
      const a = rows[i], b = rows[i + 1];
      cuad([a[1], a[0], z], [a[2], a[0], z], [b[2], b[0], z], [b[1], b[0], z], 'liso', color);
    }
  };
  const elipse = (cx, cy, rx, ry, z, color, n, xmin, xmax, ymin, ymax) => {
    const rows = [];
    for (let i = 0; i <= n; i++) {
      const t = 0.12 + (Math.PI - 0.24) * i / n;
      const y = cy + ry * Math.cos(t), w = rx * Math.sin(t);
      if (y > ymax || y < ymin) continue;
      rows.push([y, Math.max(xmin, cx - w), Math.min(xmax, cx + w)]);
    }
    franjas(rows, z, color);
  };

  // ---------- main volumes ----------
  caja(0.2, 6.7, 0, 8.2, 0.9, 26.2, 'concreto', 0xcfd0cf);
  caja(6.7, 13.45, 0, 8.2, 1.8, 26.2, 'concreto', 0xcfd0cf);
  // projecting upper box with the printed advert
  caja(0.3, 6.7, 3.62, 7.2, 0.25, 0.9, 'liso', AZUL);
  caja(0.3, 6.7, 3.46, 3.62, 0.25, 0.9, 'liso', BLANCO);
  // continuous top fascia, blue on the left and white on the right
  caja(0, 6, 7.2, 9.2, -0.2, 2.8, 'liso', AZUL);
  caja(6, 13.5, 7.2, 9.2, -0.2, 2.8, 'liso', BLANCO);
  franjas([[9.2, 6, 7.75], [8.9, 6, 7.36], [8.6, 6, 7.03], [8.3, 6, 6.76],
           [8.0, 6, 6.54], [7.7, 6, 6.36], [7.45, 6, 6.24], [7.2, 6, 6.15]], -0.215, AZUL);
  // metal cap of the fascia
  caja(0, 13.5, 9.2, 9.24, -0.2, 0, 'metal', 0x9da1a8);
  // blue paint on the visible front part of the left side
  pano('izq', 0.9, 3.2, 0, 7.2, 0.18, 'liso', AZUL);

  // ---------- fascia lettering ----------
  aviso('frente', 1.05, 4.6, 7.93, 8.42, -0.22, 'apoyo24horas.co', {fondo: AZUL, tinta: 0xffffff});
  aviso('frente', 1.5, 4.55, 7.42, 7.88, -0.22, '304 200 1040', {fondo: AZUL, tinta: 0xffffff});
  elipse(1.25, 7.65, 0.18, 0.18, -0.225, 0xf2f5f2, 8, 0, 13, 0, 9);
  elipse(1.25, 7.65, 0.14, 0.14, -0.235, 0x35b34a, 8, 0, 13, 0, 9);
  aviso('frente', 8.4, 10.08, 8.02, 8.92, -0.22, 'apo', {fondo: BLANCO, tinta: 0x243a9c});
  aviso('frente', 10.08, 10.95, 8.02, 8.92, -0.22, 'yo', {fondo: BLANCO, tinta: 0xec6335});
  aviso('frente', 11.1, 12.1, 8.58, 8.8, -0.22, 'Rastreo', {fondo: BLANCO, tinta: 0x35427f});
  aviso('frente', 11.1, 12.55, 8.36, 8.58, -0.22, '& Asistencia', {fondo: BLANCO, tinta: 0x35427f});
  aviso('frente', 11.1, 12.3, 8.14, 8.36, -0.22, 'Vehicular', {fondo: BLANCO, tinta: 0x35427f});

  // floodlights along the top edge
  for (const x of [1.35, 3.6, 5.8, 8.0, 10.2, 12.5]) {
    caja(x - 0.02, x + 0.02, 9.2, 9.36, -0.2, -0.14, 'metal', 0x55585c);
    caja(x - 0.02, x + 0.02, 9.32, 9.36, -0.5, -0.14, 'metal', 0x55585c);
    caja(x - 0.14, x + 0.14, 9.3, 9.42, -0.62, -0.46, 'metal', 0x6b6e70);
  }

  // ---------- printed advert on the upper box ----------
  const X = px => 0.3 + (px - 270) / 50;
  const Y = py => 3.65 + (610 - py) / 49.3;
  const zp = 0.235;
  const poli = (pts, z, c) => cuad(...pts.map(p => [X(p[0]), Y(p[1]), z]), 'liso', c);
  const oval = (cx, cy, rx, ry, z, c) =>
    elipse(X(cx), Y(cy), rx / 50, ry / 49.3, z, c, 8, 0.32, 6.68, 3.65, 7.18);

  pano('frente', 0.3, 6.7, 3.65, 7.2, zp, 'liso', CIAN);
  poli([[370, 436], [522, 436], [512, 609], [432, 609]], zp - 0.012, 0xd5e3b4);
  poli([[546, 436], [589, 436], [589, 609], [508, 609]], zp - 0.012, 0x4d7a4a);
  // smiling man with helmet
  poli([[398, 505], [440, 490], [508, 545], [425, 572]], zp - 0.024, 0x2467a8);
  poli([[425, 560], [500, 535], [505, 575], [432, 582]], zp - 0.024, 0x1f5796);
  poli([[428, 580], [495, 570], [500, 584], [434, 596]], zp - 0.036, 0xc9d38c);
  oval(407, 480, 18, 25, zp - 0.036, 0xc8cf86);
  oval(408, 461, 27, 14, zp - 0.048, 0x4f8272);
  oval(407, 494, 10, 7, zp - 0.048, 0x6f7440);
  // woman behind
  oval(473, 468, 13, 21, zp - 0.024, 0xc3cc85);
  oval(470, 453, 13, 10, zp - 0.036, 0x3d6660);
  poli([[462, 486], [488, 484], [506, 520], [476, 510]], zp - 0.036, 0x8fb489);
  // cyclist
  poli([[540, 487], [588, 485], [588, 552], [526, 548]], zp - 0.024, 0x1f3f70);
  poli([[536, 510], [588, 503], [588, 530], [530, 534]], zp - 0.036, 0xe0bc48);
  poli([[524, 520], [540, 500], [534, 575], [516, 578]], zp - 0.036, 0x20497c);
  poli([[540, 550], [588, 550], [588, 580], [534, 580]], zp - 0.036, 0x1c2c40);
  oval(566, 475, 15, 20, zp - 0.036, 0xc99a50);
  oval(567, 449, 21, 14, zp - 0.048, 0x26443f);
  poli([[552, 467], [581, 465], [580, 473], [553, 475]], zp - 0.048, 0x1c2522);
  // handlebars
  poli([[482, 578], [507, 555], [509, 562], [485, 586]], zp - 0.048, 0x1a2a33);
  poli([[512, 580], [588, 584], [588, 591], [512, 588]], zp - 0.048, 0x1a2a33);
  // panel joints
  for (const x of [1.38, 2.45, 3.5, 4.58, 5.64])
    pano('frente', x - 0.008, x + 0.008, 3.65, 7.2, zp - 0.055, 'liso', 0x1c5f98);
  // advert text
  const lineas = [['UBICACIÓN', 1.05, 2.15, 0xffffff], ['GARANTIZADA:', 1.05, 2.5, 0xffffff],
    ['SI HAN ROBADO', 1.05, 2.6, 0xf0583a], ['O HURTADO TU', 1.05, 2.55, 0xf0583a],
    ['VEHÍCULO, Y NO', 1.05, 2.6, 0xffffff], ['LO UBICAMOS, TE', 1.0, 2.7, 0xffffff],
    ['LO REEMPLAZAMOS', 1.0, 2.85, 0xffffff]];
  lineas.forEach((l, i) =>
    aviso('frente', l[1], l[2], 5.83 - i * 0.19, 6.02 - i * 0.19, zp - 0.06, l[0], {fondo: CIAN, tinta: l[3]}));

  // ---------- ground floor left: garage door ----------
  const zg = 0.88;
  pano('frente', 0.2, 1.0, 0, 3.46, zg, 'liso', AZUL);
  const tonos = [0xf2d322, 0xf2d022, 0xf0c524, 0xeeb028, 0xe9922b, 0xe4752c];
  const hg = 3.3 / 6;
  for (let j = 0; j < 6; j++)
    pano('frente', 1.0, 6.7, j * hg, (j + 1) * hg, zg, 'liso', tonos[j]);
  const G = (py, a, b) => [Math.max(0.01, (790 - py) / 49.5), X(a), X(b)];
  // yellow corner right of the swoosh
  franjas([G(627, 585, 589), G(650, 582, 589), G(675, 573, 589), G(695, 562, 589),
           G(720, 547, 589), G(750, 527, 589), G(789, 498, 589)], zg - 0.012, 0xf0cc22);
  // white swoosh
  franjas([G(627, 453, 585), G(640, 462, 584), G(655, 463, 581), G(675, 456, 573),
           G(688, 445, 566), G(698, 425, 560), G(703, 366, 557)], zg - 0.024, 0xcfd1d6);
  franjas([G(703, 366, 557), G(720, 366, 547), G(750, 374, 527), G(789, 395, 498)], zg - 0.024, 0xcfd1d6);
  for (let j = 1; j < 6; j++)
    pano('frente', 1.0, 6.7, j * hg - 0.015, j * hg + 0.015, zg - 0.036, 'metal', 0x9b9a90);
  caja(0.94, 1.02, 0, 3.46, 0.8, 0.9, 'metal', GRIS);
  caja(6.62, 6.7, 0, 3.46, 0.8, 0.9, 'metal', GRIS);
  caja(0.94, 6.7, 3.3, 3.46, 0.8, 0.9, 'metal', GRIS);
  // lamp and camera under the overhang
  caja(2.5, 2.8, 3.36, 3.46, 0.45, 0.65, 'metal', 0x4a4c50);
  caja(1.1, 1.22, 3.34, 3.46, 0.5, 0.75, 'metal', 0xe4e4e4);

  // ---------- right bay, recessed ----------
  const zr = 1.8;
  caja(6.7, 7.5, 0, 7.2, 1.55, zr, 'liso', NARANJA);
  for (const y of [1.8, 3.6, 5.4])
    pano('frente', 6.7, 7.5, y - 0.01, y + 0.01, 1.54, 'liso', 0xb04a22);
  caja(12.45, 13.45, 0, 7.2, 1.6, zr, 'liso', AZUL);
  for (const y of [2.4, 4.8])
    pano('frente', 12.45, 13.45, y - 0.01, y + 0.01, 1.59, 'liso', AZUL_OSC);
  // round badge on the orange column
  elipse(7.1, 3.15, 0.14, 0.14, 1.535, 0xf0d84a, 8, 6.7, 7.5, 0, 7);
  pano('frente', 7.0, 7.2, 2.9, 2.99, 1.535, 'liso', 0xe8e0a0);

  // upper display window covered with vinyl
  ventana('frente', 7.5, 12.45, 3.98, 7.2, zr, {vidrio: 0x6d7f3a, marco: METAL, grosor: 0.08, saliente: 0.1});
  const XR = px => 7.5 + (px - 636) / 48.8;
  const YR = py => 4.0 + (600 - py) / 46.5;
  const zv = 1.74;
  const tR = [0xe6cf20, 0xe8c822, 0xe9b826, 0xe8a22a, 0xe58c2c];
  const hv = (7.12 - 4.06) / 5;
  for (let j = 0; j < 5; j++)
    pano('frente', 7.58, 12.37, 4.06 + j * hv, 4.06 + (j + 1) * hv, zv, 'liso', tR[j]);
  // driver photograph
  franjas([[YR(456), XR(745), XR(866)], [YR(490), XR(765), XR(866)], [YR(530), XR(768), XR(866)],
           [YR(560), XR(755), XR(866)]], zv - 0.01, 0x8a6a2c);
  cuad([XR(785), YR(470), zv - 0.018], [XR(860), YR(462), zv - 0.018],
       [XR(864), YR(512), zv - 0.018], [XR(780), YR(515), zv - 0.018], 'liso', 0x5b4a24);
  cuad([XR(815), YR(517), zv - 0.026], [XR(858), YR(513), zv - 0.026],
       [XR(866), YR(542), zv - 0.026], [XR(800), YR(542), zv - 0.026], 'liso', 0xd8cf9a);
  cuad([XR(775), YR(526), zv - 0.034], [XR(815), YR(517), zv - 0.034],
       [XR(818), YR(528), zv - 0.034], [XR(778), YR(537), zv - 0.034], 'liso', 0xc08a45);
  elipse(XR(840), YR(497), 0.3, 0.42, zv - 0.034, 0xc08a45, 8, 7.58, 12.35, 4.06, 7.1);
  elipse(XR(840), YR(481), 0.32, 0.2, zv - 0.042, 0x2c2114, 6, 7.58, 12.35, 4.06, 7.1);
  pano('frente', XR(833), XR(847), YR(509), YR(505), zv - 0.042, 'liso', 0xf4f0e0);
  franjas([[YR(538), XR(770), XR(866)], [YR(562), XR(750), XR(866)]], zv - 0.042, 0xd9cc3a);
  // large yellow circle, continuing on the entrance glass
  elipse(XR(712), YR(562), 2.2, 2.35, zv - 0.05, 0xecd81c, 20, 7.58, 12.3, 4.06, 7.1);
  aviso('frente', 8.35, 9.9, 6.0, 6.25, zv - 0.06, 'Protegemos', {fondo: 0xecd81c, tinta: 0x2a3a86});
  aviso('frente', 8.35, 9.4, 5.76, 5.98, zv - 0.06, 'tu carro,', {fondo: 0xecd81c, tinta: 0xffffff});
  aviso('frente', 8.35, 9.75, 5.52, 5.74, zv - 0.06, 'moto o bici', {fondo: 0xecd81c, tinta: 0xffffff});

  // slogan strip over the entrance
  caja(7.5, 12.45, 3.6, 3.98, 1.62, zr, 'liso', 0xe6e6e6);
  aviso('frente', 7.8, 11.35, 3.67, 3.91, 1.605, 'Quédate tranquilo, cuenta con nuestro', {fondo: 0xe6e6e6, tinta: 0xc8452c});
  aviso('frente', 11.35, 12.1, 3.67, 3.91, 1.605, 'apoyo', {fondo: 0xe6e6e6, tinta: 0x2a3a96});

  // entrance glazing
  ventana('frente', 7.72, 12.25, 0.06, 3.55, zr, {vidrio: 0x1d262a, marco: METAL, grosor: 0.07, saliente: 0.08, nx: 4, ny: 1});
  caja(7.5, 7.72, 0, 3.6, 1.62, zr, 'metal', 0xd5d7da);
  caja(12.25, 12.45, 0, 3.6, 1.62, zr, 'metal', 0xd5d7da);
  caja(7.5, 12.45, 0, 0.06, 1.62, zr, 'concreto', 0x9a9c9e);
  // yellow arc on the glass
  franjas([[3.46, 7.8, 11.3], [3.25, 7.8, 11.05], [3.0, 7.85, 10.65],
           [2.8, 8.15, 10.2], [2.65, 8.65, 9.75]], 1.735, 0xe6d61e);
  // door handles and stickers
  caja(9.86, 9.9, 0.9, 1.7, 1.66, zr, 'metal', 0xe2e4e6);
  caja(10.07, 10.11, 0.9, 1.7, 1.66, zr, 'metal', 0xe2e4e6);
  for (let i = 0; i < 3; i++)
    elipse(9.65, 2.1 - i * 0.28, 0.1, 0.1, 1.735, i === 1 ? 0x59b98a : 0xb9dcc8, 6, 7, 12, 0, 4);

  // ---------- roof ----------
  techo(0.2, 6.7, 2.8, 26.2, 8.215, 'concreto', 0x8d8f8f);
  techo(6.7, 13.45, 2.8, 26.2, 8.215, 'concreto', 0x8d8f8f);
  caja(0.2, 0.4, 8.2, 8.6, 2.8, 26.2, 'concreto', 0xc6c7c6);
  caja(13.25, 13.45, 8.2, 8.6, 2.8, 26.2, 'concreto', 0xc6c7c6);
  caja(0.4, 13.25, 8.2, 8.6, 26.0, 26.2, 'concreto', 0xc6c7c6);
  for (let i = 0; i < 4; i++) {
    const z = 6 + i * 4.8;
    for (const x of [2.8, 8.8]) {
      caja(x, x + 1.8, 8.2, 8.42, z, z + 2, 'metal', 0xaeb2b5);
      techo(x + 0.1, x + 1.7, z + 0.1, z + 1.9, 8.435, 'vidrio', 0x8fa6b2);
    }
  }
  caja(11.6, 12.7, 8.2, 9.0, 4.2, 5.1, 'metal', 0xc4c7c9);
  caja(11.6, 12.7, 8.2, 9.0, 5.6, 6.5, 'metal', 0xc4c7c9);

  // ---------- back facade ----------
  rejilla(0.8, 12.9, 4.6, 7.2, 4, 1, (a0, a1, y0, y1) =>
    ventana('fondo', a0, a1, y0, y1, 26.2, {vidrio: 0x43545e, marco: 0xb5b8ba, nx: 3, ny: 2}),
    {margenX: 0.45, margenY: 0.4});
  pano('fondo', 0.2, 13.45, 3.7, 3.85, 26.215, 'concreto', 0xa9abab);
  pano('fondo', 1.2, 4.6, 0, 3.0, 26.215, 'metal', 0x2b3b66);
  for (let j = 1; j < 6; j++)
    pano('fondo', 1.2, 4.6, j * 0.5 - 0.015, j * 0.5 + 0.015, 26.23, 'metal', 0x1d294a);
  pano('fondo', 6.2, 7.2, 0, 2.2, 26.215, 'metal', 0x4b5058);
  ventana('fondo', 8.6, 11.8, 1.2, 2.8, 26.2, {vidrio: 0x43545e, marco: 0xb5b8ba, nx: 3});
}
