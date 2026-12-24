export const medidas = { ancho: 16, fondo: 27.8, alto: 6.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const F = 'frente';
  const S = 7.6; // party line between the two-storey left body and the low right body
  const BLANCO = 0xdcdbd6, NEGRO = 0x1b1b1d, ROJO = 0xb01e2c, OLIVA = 0x77725a;
  const GRIS = 0x8b8f8c, VID = 0x5d6b6e, PARED = 0x9a937c;

  // ---------- MASSING ----------
  caja(0, S, 0, 4.1, 0.3, 14, 'liso', BLANCO);
  caja(0, S, 4.1, 6.3, 0, 14, 'concreto', PARED);
  caja(0, S, 0, 3.8, 14, 27.6, 'concreto', PARED);
  caja(S, 16, 0, 4.6, 0.25, 27.6, 'concreto', 0xb9b5a8);

  // ---------- LEFT BODY: GROUND FLOOR ----------
  caja(0, S, 3.0, 4.1, 0, 0.3, 'liso', BLANCO);
  caja(0, 0.2, 0, 3.0, 0, 0.3, 'liso', BLANCO);
  caja(1.3, 1.6, 0, 3.0, 0, 0.3, 'liso', BLANCO);
  caja(5.2, 5.4, 0, 3.0, 0, 0.3, 'liso', BLANCO);
  caja(7.0, S, 0, 3.0, 0, 0.3, 'liso', BLANCO);
  // black door on the far left
  pano(F, 0.2, 1.3, 0, 3.0, 0.27, 'metal', 0x2a2b2e);
  caja(0.72, 0.77, 0, 3.0, 0.2, 0.3, 'metal', 0x111113);
  caja(0.2, 1.3, 2.15, 2.22, 0.2, 0.3, 'metal', 0x111113);
  // barred black gate
  pano(F, 1.6, 5.2, 0, 3.0, 0.28, 'vidrio', 0x17181a);
  for (let i = 0; i <= 24; i++) {
    const x = 1.6 + i * (3.56 / 24);
    caja(x, x + 0.04, 0, 3.0, 0.1, 0.14, 'metal', NEGRO);
  }
  for (const y of [0.05, 1.05, 2.2, 2.92])
    caja(1.6, 5.2, y, y + 0.07, 0.09, 0.15, 'metal', NEGRO);
  for (const x of [2.75, 3.95])
    caja(x, x + 0.09, 0, 3.0, 0.08, 0.16, 'metal', NEGRO);
  // brick base and service window
  caja(5.4, 7.0, 0, 1.2, 0, 0.3, 'ladrillo', 0xa8643f);
  caja(5.4, 7.0, 1.2, 1.28, -0.1, 0.3, 'liso', 0x3a2c24);
  caja(5.4, 5.55, 1.28, 3.0, 0, 0.3, 'liso', BLANCO);
  caja(6.85, 7.0, 1.28, 3.0, 0, 0.3, 'liso', BLANCO);
  caja(5.55, 6.85, 2.75, 3.0, 0, 0.3, 'liso', BLANCO);
  ventana(F, 5.55, 6.85, 1.28, 2.75, 0.27, {vidrio: 0x25292c, marco: NEGRO, grosor: 0.1, nx: 2});
  // painted red wedge on the white pier
  cuad([7.05, 1.25, -0.01], [7.55, 1.5, -0.01], [7.55, 2.65, -0.01], [7.5, 2.65, -0.01], 'liso', 0xb8322f);

  // restaurant sign
  caja(1.45, 7.25, 3.02, 4.02, -0.15, 0, 'liso', NEGRO);
  aviso(F, 2.7, 4.6, 3.68, 3.98, -0.165, 'PARRILLA', {fondo: NEGRO, tinta: 0xc9282d});
  aviso(F, 1.95, 5.75, 3.08, 3.68, -0.165, 'SANTANDEREANA', {fondo: NEGRO, tinta: 0xd8262b});
  aviso(F, 5.85, 7.2, 3.06, 3.24, -0.165, 'SABOR TRADICIONAL', {fondo: NEGRO, tinta: 0xc79a3d});
  // golden goat emblem
  const oro = 0xc79a3d, zg = -0.17;
  cuad([6.25, 3.5, zg], [6.7, 3.55, zg], [6.78, 3.72, zg], [6.28, 3.66, zg], 'liso', oro);
  cuad([6.6, 3.62, zg], [6.76, 3.6, zg], [6.88, 3.86, zg], [6.76, 3.86, zg], 'liso', oro);
  cuad([6.74, 3.78, zg], [6.98, 3.76, zg], [6.96, 3.83, zg], [6.78, 3.88, zg], 'liso', oro);
  cuad([6.78, 3.86, zg], [6.84, 3.86, zg], [6.7, 3.98, zg], [6.66, 3.97, zg], 'liso', oro);
  cuad([6.27, 3.3, zg], [6.33, 3.3, zg], [6.37, 3.56, zg], [6.27, 3.56, zg], 'liso', oro);
  cuad([6.68, 3.3, zg], [6.74, 3.3, zg], [6.72, 3.6, zg], [6.62, 3.6, zg], 'liso', oro);
  // flag-coloured corner
  cuad([1.45, 3.45, zg], [1.6, 3.4, zg], [2.05, 4.02, zg], [1.45, 4.02, zg], 'liso', 0x3d8a3f);
  cuad([1.45, 3.7, zg - 0.01], [1.55, 3.68, zg - 0.01], [1.85, 4.02, zg - 0.01], [1.6, 4.02, zg - 0.01], 'liso', 0xe0c23a);
  // dark sign above the black door
  caja(0.05, 1.4, 3.02, 4.02, -0.08, 0, 'liso', 0x2c2e32);

  // ---------- LEFT BODY: GLAZED UPPER FLOOR ----------
  caja(0, S, 4.1, 4.3, -0.12, 0, 'concreto', GRIS);
  const cortes = [0.1, 1.15, 2.2, 3.1, 4.1, 5.05, 6.0, 7.45];
  for (let i = 0; i < cortes.length - 1; i++) {
    ventana(F, cortes[i], cortes[i + 1], 4.32, 5.72, 0,
      {vidrio: i === 6 ? 0x353d40 : VID, marco: 0x8d9391, grosor: 0.05});
    ventana(F, cortes[i], cortes[i + 1], 5.72, 6.2, 0,
      {vidrio: 0x7d8987, marco: 0x8d9391, grosor: 0.05});
  }
  // rental banners
  aviso(F, 3.12, 4.05, 4.4, 5.35, -0.08, 'SE ARRIENDA', {fondo: 0xe6e2dd, tinta: 0xc2393a});
  aviso(F, 4.15, 6.05, 5.05, 6.05, -0.09, 'SE ARRIENDA DIRECTAMENTE', {fondo: 0xe6e2dd, tinta: 0xc2393a});
  aviso(F, 4.15, 6.05, 4.4, 5.05, -0.09, '320 368 7790', {fondo: 0xe6e2dd, tinta: 0x26272b});
  // thin roof with projecting eave
  caja(0, S, 6.3, 6.42, -0.3, 14, 'metal', 0x858a87);
  caja(0, S, 6.22, 6.3, -0.2, 0, 'metal', 0x5e6462);
  caja(7.4, S, 6.42, 6.6, 0, 6, 'concreto', 0x827c69);
  caja(0, 0.2, 6.42, 6.6, 0, 14, 'concreto', 0x827c69);
  for (let i = 1; i < 12; i++)
    caja(i * 0.6, i * 0.6 + 0.05, 6.42, 6.46, -0.28, 14, 'metal', 0x767b78);
  // rear low roof
  caja(0, S, 3.8, 3.92, 14, 27.6, 'metal', 0x969891);
  // upper rear windows over the low roof
  rejilla(0.4, 7.2, 4.4, 5.9, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 14, {vidrio: VID, marco: 0x8d9391, nx: 2});
  }, {margenX: 0.3, margenY: 0.1});

  // ---------- RIGHT BODY: SURTI AVES ----------
  caja(S, 16, 0, 0.25, -0.05, 0.25, 'concreto', 0xb5b1a6);
  caja(S, 7.8, 0.25, 3.7, 0, 0.25, 'liso', 0xc9c6bb);
  caja(10.7, 10.86, 0.25, 3.2, 0, 0.25, 'metal', OLIVA);
  caja(13.65, 13.87, 0.25, 3.7, 0, 0.25, 'metal', OLIVA);
  caja(15.68, 16, 0.25, 3.7, 0, 0.25, 'liso', BLANCO);
  caja(7.8, 13.65, 3.2, 3.7, 0.02, 0.25, 'metal', 0x827d63);
  // roll-up shutters
  for (const [a, b] of [[7.8, 10.7], [10.86, 13.65]]) {
    pano(F, a, b, 0.25, 3.2, 0.2, 'metal', 0x7d785b);
    for (let j = 0; j < 20; j++) {
      const y = 0.27 + j * 0.146;
      caja(a, b, y, y + 0.05, 0.17, 0.25, 'metal', 0x686349);
    }
    caja(a, b, 0.25, 0.35, 0.14, 0.25, 'metal', 0x57533f);
  }
  // graffiti on the shutters
  const g = (pts, c, z) => {
    for (const q of pts)
      cuad([q[0], q[1], z], [q[2], q[3], z], [q[4], q[5], z], [q[6], q[7], z], 'liso', c);
  };
  const letras = [
    [8.2, 0.75, 9.0, 0.7, 9.25, 1.9, 8.45, 2.1],
    [8.1, 1.2, 8.5, 1.0, 8.6, 1.8, 8.2, 1.7],
    [9.05, 0.7, 9.45, 0.75, 9.5, 2.1, 9.1, 2.1],
    [9.4, 0.7, 10.1, 0.65, 9.85, 1.4, 9.6, 1.9],
    [10.95, 0.85, 11.65, 0.7, 11.75, 2.0, 11.05, 2.05],
    [11.7, 0.75, 12.35, 0.7, 12.4, 1.9, 11.75, 2.0],
    [12.4, 0.7, 12.85, 0.65, 12.9, 1.95, 12.45, 1.9],
    [12.9, 0.7, 13.5, 0.85, 13.55, 1.9, 12.95, 1.85]
  ];
  g([[8.6, 1.7, 10.6, 1.6, 10.55, 2.3, 8.8, 2.3],
     [9.9, 0.7, 10.55, 0.8, 10.6, 1.9, 10.0, 1.9],
     [10.95, 1.8, 12.3, 1.8, 12.0, 2.35, 10.95, 2.25]], 0x66405f, 0.162);
  g(letras.map(q => [q[0] - 0.05, q[1] - 0.05, q[2] + 0.05, q[3] - 0.05,
    q[4] + 0.05, q[5] + 0.05, q[6] - 0.05, q[7] + 0.05]), 0xc9a9b2, 0.156);
  g(letras, 0x712c37, 0.15);
  g([[8.5, 1.2, 8.75, 1.2, 8.85, 1.65, 8.6, 1.7],
     [11.2, 1.55, 11.5, 1.55, 11.5, 1.62, 11.2, 1.62],
     [11.15, 1.12, 11.5, 1.1, 11.5, 1.17, 11.15, 1.19],
     [11.98, 1.15, 12.13, 1.15, 12.13, 1.6, 11.98, 1.6],
     [13.1, 1.3, 13.2, 1.3, 13.22, 1.85, 13.12, 1.85]], 0xc9a9b2, 0.144);

  // barred window at right with low wall
  caja(13.87, 15.68, 0.25, 1.45, 0.02, 0.25, 'liso', 0xaaa594);
  caja(13.87, 14.6, 0.3, 0.95, -0.03, 0.02, 'metal', 0x77715c);
  for (let j = 0; j < 4; j++)
    caja(13.9, 14.57, 0.37 + j * 0.14, 0.42 + j * 0.14, -0.05, -0.03, 'metal', 0x545040);
  ventana(F, 13.87, 15.68, 1.45, 3.7, 0.22, {vidrio: 0x34393a, marco: 0x8f8b78, grosor: 0.06});
  for (let i = 0; i <= 8; i++) {
    const x = 13.89 + i * 0.217;
    caja(x, x + 0.035, 1.45, 3.7, 0.04, 0.08, 'metal', 0xb3ae9b);
  }
  for (let j = 0; j <= 5; j++) {
    const y = 1.46 + j * 0.435;
    caja(13.87, 15.68, y, y + 0.035, 0.03, 0.09, 'metal', 0xb3ae9b);
  }

  // projecting red sign box
  caja(S, 16, 3.7, 4.85, -0.4, 0.25, 'liso', ROJO);
  caja(S, 16, 4.85, 4.9, -0.42, 0.27, 'metal', 0x8c1823);
  caja(S, 16, 3.66, 3.7, -0.4, 0.02, 'metal', 0x7a1620);
  const zs = -0.415;
  aviso(F, 7.75, 8.95, 4.2, 4.4, zs, 'DOMICILIOS', {fondo: ROJO, tinta: 0xf2efec});
  aviso(F, 7.75, 8.95, 4.0, 4.2, zs, '612 6924', {fondo: ROJO, tinta: 0xf2efec});
  aviso(F, 7.75, 8.95, 3.8, 4.0, zs, '312 556 6999', {fondo: ROJO, tinta: 0xf2efec});
  aviso(F, 9.95, 11.35, 4.1, 4.62, zs, 'SURTI', {fondo: ROJO, tinta: 0xf5f2ee});
  aviso(F, 12.2, 13.5, 4.1, 4.62, zs, 'AVES', {fondo: ROJO, tinta: 0xf5f2ee});
  aviso(F, 11.15, 12.4, 3.73, 3.88, zs, 'Pechuga y Sabor', {fondo: ROJO, tinta: 0xf5f2ee});
  aviso(F, 14.6, 15.85, 3.76, 4.04, zs, 'PARRILLA', {fondo: ROJO, tinta: 0xf5f2ee});
  // star logo: yellow outline, blue star, white hen
  const estrella = (cx, cy, R, r, z, col) => {
    for (let k = 0; k < 5; k++) {
      const a = Math.PI / 2 + k * 2 * Math.PI / 5, d = Math.PI / 5;
      cuad([cx, cy, z],
        [cx + r * Math.cos(a - d), cy + r * Math.sin(a - d), z],
        [cx + R * Math.cos(a), cy + R * Math.sin(a), z],
        [cx + r * Math.cos(a + d), cy + r * Math.sin(a + d), z], 'liso', col);
    }
  };
  estrella(11.77, 4.33, 0.5, 0.26, -0.425, 0xe2b53c);
  estrella(11.77, 4.33, 0.41, 0.21, -0.435, 0x25468f);
  cuad([11.62, 4.12, -0.445], [11.92, 4.12, -0.445], [11.86, 4.38, -0.445], [11.68, 4.38, -0.445], 'liso', 0xf2f0ea);
  cuad([11.69, 4.36, -0.445], [11.85, 4.36, -0.445], [11.83, 4.54, -0.445], [11.71, 4.54, -0.445], 'liso', 0xf2f0ea);
  cuad([11.74, 4.4, -0.452], [11.8, 4.4, -0.452], [11.79, 4.45, -0.452], [11.75, 4.45, -0.452], 'liso', 0xe08a2c);

  // shallow corrugated roof behind the sign
  const zA = 0.25, zR = 12, zB = 27.6, yA = 4.68, yR = 5.6;
  inclinado(S, 16, yA, zA, yR, zR, 'metal', 0xc3c6c4);
  cuad([S, yR, zR], [16, yR, zR], [16, yA, zB], [S, yA, zB], 'metal', 0xb4b7b4);
  for (const x of [S + 0.01, 15.99]) {
    cuad([x, 4.55, zA], [x, 4.55, zR], [x, yR, zR], [x, yA, zA], 'concreto', 0xa9a595);
    cuad([x, 4.55, zR], [x, 4.55, zB], [x, yA, zB], [x, yR, zR], 'concreto', 0xa9a595);
  }
  pano('fondo', S, 16, 4.55, yA, zB, 'concreto', 0xa9a595);
  // corrugation ribs and translucent sheets
  for (let i = 1; i < 21; i++) {
    const x = S + i * 0.4;
    cuad([x, yA + 0.025, zA], [x + 0.07, yA + 0.025, zA], [x + 0.07, yR + 0.025, zR], [x, yR + 0.025, zR], 'metal', 0x9da19f);
    cuad([x, yR + 0.025, zR], [x + 0.07, yR + 0.025, zR], [x + 0.07, yA + 0.025, zB], [x, yA + 0.025, zB], 'metal', 0x959896);
  }
  for (const x of [9.25, 12.05, 14.45])
    inclinado(x, x + 0.7, yA + 0.035, zA, yR + 0.035, zR, 'liso', 0xdfe5e6);
  caja(S, 16, yR - 0.05, yR + 0.07, zR - 0.15, zR + 0.15, 'metal', 0x8f9391);

  // ---------- BACK ----------
  rejilla(0.4, 7.2, 1.0, 2.6, 2, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 27.6, {vidrio: VID, marco: 0x7f8583, nx: 2});
  }, {margenX: 0.6, margenY: 0.1});
  pano('fondo', 8.4, 9.5, 0, 2.2, 27.62, 'metal', 0x55584f);
  rejilla(10, 15.7, 1.4, 2.9, 2, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 27.6, {vidrio: VID, marco: 0x7f8583, nx: 2});
  }, {margenX: 0.5, margenY: 0.1});
  caja(0, 16, 0, 0.3, 27.6, 27.8, 'concreto', 0x8a867b);
}
