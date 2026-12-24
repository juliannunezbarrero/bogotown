export const medidas = { ancho: 6.1, fondo: 31.7, alto: 5.25 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xc9c8c6, SUCIO = 0xa9a49f, CREMA = 0xb9b0a0, PILAR = 0xaaa39a;
  const MARRON = 0x6f6058, ZINC = 0xb4b6ba, OSCURO = 0x2b2a30, ROJO = 0x9c2a2c;
  const LAD = 0xa8674c, REJA = 0xd2d0d2, TEJA = 0x80685c;

  // corrugated sheet, waves along x
  function ondulado(x0, x1, y0, z0, y1, z1, n, h, c1, c2){
    const d = (x1 - x0) / n;
    for (let i = 0; i < n; i++){
      const a = x0 + i * d, m = a + d / 2, b = a + d;
      cuad([a, y0, z0], [m, y0 + h, z0], [m, y1 + h, z1], [a, y1, z1], 'metal', c1);
      cuad([m, y0 + h, z0], [b, y0, z0], [b, y1, z1], [m, y1 + h, z1], 'metal', c2);
    }
  }
  // thin bar in a frontal plane
  function barra(xa, ya, xb, yb, z, g, color){
    const L = Math.sqrt((xb - xa) * (xb - xa) + (yb - ya) * (yb - ya));
    const nx = -(yb - ya) / L * g / 2, ny = (xb - xa) / L * g / 2;
    cuad([xa + nx, ya + ny, z], [xb + nx, yb + ny, z], [xb - nx, yb - ny, z], [xa - nx, ya - ny, z], 'metal', color);
  }

  // ---------- Main volumes ----------
  caja(0, 3.95, 0, 4.0, 0.5, 14, 'liso', SUCIO);
  caja(3.95, 6.1, 0, 4.45, 0.3, 14, 'ladrillo', CREMA);

  // Shop roof: two slopes hidden behind the parapet
  inclinado(0, 3.95, 4.05, 0.3, 4.55, 7, 'metal', TEJA);
  inclinado(0, 3.95, 4.55, 7, 4.0, 14, 'metal', TEJA);
  for (const x of [0, 3.95]){
    cuad([x, 3.95, 0.3], [x, 4.05, 0.3], [x, 4.55, 7], [x, 3.95, 7], 'liso', SUCIO);
    cuad([x, 3.95, 7], [x, 4.55, 7], [x, 4.0, 14], [x, 3.95, 14], 'liso', SUCIO);
  }
  caja(0, 3.95, 4.53, 4.6, 6.9, 7.1, 'metal', 0x6d5a50);

  // ---------- Shop facade, x 0..3.95 ----------
  caja(0, 0.8, 0, 0.3, 0, 0.5, 'concreto', 0x7d7672);
  caja(0, 0.8, 2.92, 3.65, 0, 0.5, 'liso', BLANCO);
  caja(0.8, 1.4, 0, 3.65, 0, 0.5, 'liso', BLANCO);
  caja(1.4, 3.2, 2.7, 3.65, 0, 0.5, 'liso', BLANCO);
  caja(1.4, 3.2, 0, 0.3, 0, 0.5, 'concreto', 0x7d7672);
  caja(3.2, 3.6, 0, 3.65, 0, 0.5, 'liso', BLANCO);
  caja(0.8, 1.4, 0.3, 0.75, -0.02, 0, 'liso', 0x8f8783);
  // White corner pier
  caja(3.6, 3.98, 0, 4.7, -0.1, 0.5, 'liso', 0xbfbdbd);
  caja(3.56, 4.0, 4.7, 4.78, -0.14, 0.5, 'concreto', SUCIO);

  // Weathered entablature, parapet and cornice
  caja(0, 3.6, 3.65, 4.62, 0, 0.3, 'concreto', BLANCO);
  caja(0, 3.6, 3.66, 3.86, -0.05, 0, 'concreto', MARRON);
  caja(0, 3.6, 3.86, 3.96, -0.14, 0, 'concreto', 0x8a7a70);
  caja(0, 3.6, 3.96, 4.02, -0.2, 0, 'concreto', 0x625852);
  caja(0, 3.6, 4.5, 4.56, -0.06, 0, 'liso', 0xd5d3d0);
  caja(0, 3.6, 4.56, 4.66, -0.12, 0.3, 'concreto', 0xb5b1ad);
  // Rain stains
  for (let i = 0; i < 9; i++){
    const x = 0.12 + i * 0.38;
    if (i !== 4) pano('frente', x, x + 0.1 + (i % 3) * 0.05, 4.3 - (i % 2) * 0.12, 4.5, -0.006, 'concreto', 0x99938e);
  }

  // Curved pediment, continuing over the left lot line
  const cx = 0.42, rx = 0.74, hy = 0.52, yb = 4.64, N = 14;
  const alt = x => yb + hy * Math.sqrt(Math.max(0, 1 - ((x - cx) / rx) * ((x - cx) / rx)));
  for (let i = 0; i < N; i++){
    const a = (cx + rx) * i / N, b = (cx + rx) * (i + 1) / N;
    const ya = alt(a), y2 = alt(b);
    cuad([a, yb, 0], [b, yb, 0], [b, y2, 0], [a, ya, 0], 'liso', BLANCO);
    cuad([a, yb, 0.25], [b, yb, 0.25], [b, y2, 0.25], [a, ya, 0.25], 'liso', SUCIO);
    cuad([a, ya + 0.04, -0.06], [b, y2 + 0.04, -0.06], [b, y2 + 0.04, 0.27], [a, ya + 0.04, 0.27], 'concreto', 0x9c9894);
    cuad([a, ya - 0.04, -0.06], [b, Math.max(yb, y2 - 0.04), -0.06], [b, y2 + 0.04, -0.06], [a, ya + 0.04, -0.06], 'liso', 0xd6d4d2);
  }
  cuad([0, yb, 0], [0, yb, 0.25], [0, alt(0), 0.25], [0, alt(0), 0], 'liso', SUCIO);
  caja(1.04, 1.27, 4.64, 4.86, -0.02, 0.25, 'liso', BLANCO);
  caja(1.02, 1.3, 4.86, 4.91, -0.06, 0.27, 'concreto', SUCIO);

  // Ochre plaque
  caja(1.64, 2.06, 4.08, 4.48, -0.05, 0, 'liso', 0x9a7b48);
  aviso('frente', 1.67, 2.03, 4.11, 4.45, -0.06, 'CAFÉ', {fondo: 0xa98850, tinta: 0xe5d5a8});

  // White folding gate: ribbed lower half, diamond lattice above
  caja(0, 0.8, 0.3, 1.7, 0.12, 0.5, 'metal', REJA);
  ventana('frente', 0, 0.76, 1.7, 2.88, 0.2, {vidrio: 0x57585f, marco: REJA, grosor: 0.05, saliente: 0.06});
  pano('frente', 0, 0.8, 1.7, 2.92, 0.22, 'metal', REJA);
  for (let i = 0; i < 8; i++) caja(0.04 + i * 0.095, 0.075 + i * 0.095, 0.4, 1.62, 0.09, 0.12, 'metal', 0xb9b7ba);
  caja(0, 0.8, 1.66, 1.74, 0.07, 0.2, 'metal', REJA);
  caja(0.73, 0.8, 0.3, 2.92, 0.06, 0.3, 'metal', 0xdcdadb);
  for (let j = 0; j < 4; j++){
    const y = 1.74 + j * 0.285;
    for (let i = 0; i < 3; i++){
      const x = 0.02 + i * 0.235;
      barra(x, y, x + 0.235, y + 0.285, 0.12, 0.022, REJA);
      barra(x, y + 0.285, x + 0.235, y, 0.118, 0.022, REJA);
    }
  }

  // Recessed shop entrance with dark glazing
  ventana('frente', 1.4, 2.3, 0.3, 2.7, 0.48, {vidrio: 0x24242b, marco: 0x4b4648, grosor: 0.05, saliente: 0.04});
  ventana('frente', 2.3, 3.2, 0.3, 2.7, 0.48, {vidrio: 0x24242b, marco: 0x4b4648, grosor: 0.05, saliente: 0.04, ny: 2});
  caja(1.4, 1.46, 0.3, 2.7, 0.02, 0.5, 'metal', 0x77716f);
  caja(3.14, 3.2, 0.3, 2.7, 0.02, 0.5, 'metal', 0x77716f);
  // Rolled shutter housing
  caja(1.38, 3.22, 2.62, 2.84, -0.08, 0.3, 'metal', 0x8f8a86);
  for (let i = 0; i < 3; i++) caja(1.38, 3.22, 2.66 + i * 0.06, 2.68 + i * 0.06, -0.1, -0.08, 'metal', 0x6e6a68);

  // Shop sign
  caja(1.44, 3.22, 2.85, 3.38, -0.12, 0, 'liso', ROJO);
  aviso('frente', 1.66, 3.2, 3.12, 3.37, -0.13, 'CAFETERÍA', {fondo: 0x8f2529, tinta: 0xe8c65a});
  aviso('frente', 1.66, 3.2, 2.87, 3.12, -0.13, 'PASTELITOS', {fondo: ROJO, tinta: 0xf1ece4});
  aviso('frente', 1.45, 1.65, 2.87, 3.37, -0.13, 'TINTO', {fondo: 0xd8b84a, tinta: 0x7a2020});

  // Red menu banner
  caja(0.5, 1.27, 1.25, 2.68, -0.1, 0.06, 'liso', 0x8c2426);
  aviso('frente', 0.52, 1.25, 2.44, 2.66, -0.11, 'EMPANADAS', {fondo: ROJO, tinta: 0xe9c64c});
  const menu = ['CALDO DE COSTILLA', 'HUEVOS AL GUSTO', 'CHOCOLATE', 'MILO - CAFÉ', 'TINTO', 'AROMÁTICA'];
  for (let i = 0; i < menu.length; i++)
    aviso('frente', 0.54, 1.23, 2.29 - i * 0.125, 2.41 - i * 0.125, -0.11, menu[i], {fondo: ROJO, tinta: 0xf0e8e0});
  pano('frente', 0.54, 1.23, 1.28, 1.62, -0.11, 'liso', 0x5e2a20);
  pano('frente', 0.62, 0.9, 1.33, 1.52, -0.115, 'liso', 0xc98f45);
  pano('frente', 0.94, 1.17, 1.36, 1.57, -0.115, 'liso', 0xd9cbb5);

  // Food display case, fixed to the wall
  caja(2.78, 3.52, 1.68, 1.76, -0.42, 0, 'metal', 0xc5c2be);
  caja(2.8, 3.5, 1.76, 2.36, -0.38, 0, 'vidrio', 0x7c776c);
  caja(2.78, 3.52, 2.36, 2.42, -0.42, 0, 'metal', 0xd0cdc8);
  caja(2.78, 3.52, 2.03, 2.06, -0.4, 0, 'metal', 0xd0cdc8);
  for (const x of [2.78, 3.48]) caja(x, x + 0.04, 1.76, 2.36, -0.41, -0.37, 'metal', 0xd0cdc8);
  for (let i = 0; i < 5; i++){
    pano('frente', 2.86 + i * 0.125, 2.95 + i * 0.125, 1.78, 1.9, -0.385, 'liso', 0xb9823f);
    pano('frente', 2.86 + i * 0.125, 2.95 + i * 0.125, 2.07, 2.17, -0.385, 'liso', 0xc7a25c);
  }

  // Vertical lettering on the pier
  const letras = 'DESAYUNOS';
  for (let i = 0; i < letras.length; i++)
    aviso('frente', 3.68, 3.9, 2.6 - i * 0.215, 2.81 - i * 0.215, -0.11, letras[i], {fondo: 0xb9b4b3, tinta: 0x8f2529});

  // Raised porch and step
  caja(0, 3.95, 0, 0.28, -0.95, 0, 'concreto', 0x80706a);
  caja(0, 3.95, 0, 0.13, -1.25, -0.95, 'concreto', 0x918b88);
  caja(0, 3.95, 0.24, 0.3, -0.98, -0.9, 'concreto', 0x9b8f89);

  // Awning: corrugated zinc, posts and lattice truss
  ondulado(0, 3.98, 2.98, -1.4, 3.46, 0, 26, 0.045, ZINC, 0x93969c);
  caja(0.02, 0.09, 0, 3.0, -1.22, -1.15, 'metal', 0x2c2b30);
  caja(3.78, 3.84, 0, 3.0, -1.22, -1.16, 'metal', 0x8b898a);
  caja(0, 3.95, 2.97, 3.01, -1.22, -1.17, 'metal', 0x8d8b8c);
  caja(0, 3.95, 2.7, 2.735, -1.22, -1.17, 'metal', 0x8d8b8c);
  for (let i = 0; i < 14; i++){
    const a = 0.03 + i * 0.278, b = a + 0.278;
    if (i % 2 === 0) barra(a, 2.72, b, 2.99, -1.195, 0.022, 0xa5a3a3);
    else barra(a, 2.99, b, 2.72, -1.195, 0.022, 0xa5a3a3);
  }
  for (const x of [0.03, 1.3, 2.55, 3.79])
    cuad([x, 2.96, -1.2], [x, 3.01, -1.2], [x, 3.44, 0], [x, 3.38, 0], 'metal', 0x7d7b7c);
  // Crumpled tarp lying on the awning
  for (let i = 0; i < 8; i++){
    const a = 0.75 + i * 0.33, h0 = 0.06 + (i % 3) * 0.035, h1 = 0.06 + ((i + 1) % 3) * 0.035;
    cuad([a, 3.12 + h0, -1.0], [a + 0.33, 3.12 + h1, -1.0], [a + 0.33, 3.34 + h0, -0.35], [a, 3.34 + h1, -0.35], 'liso', i % 2 ? 0xc6c5c6 : 0xaaa9ad);
    cuad([a, 3.1, -1.03], [a + 0.33, 3.1, -1.03], [a + 0.33, 3.12 + h1, -1.0], [a, 3.12 + h0, -1.0], 'liso', 0x98979b);
  }

  // ---------- Painted brick wall, x 3.98..6.1 ----------
  caja(3.98, 5.75, 0, 4.8, 0, 0.3, 'ladrillo', CREMA);
  caja(3.98, 5.75, 0, 0.72, -0.05, 0, 'concreto', 0x9d958a);
  caja(3.98, 5.75, 0, 0.2, -0.3, -0.05, 'concreto', 0x8d8985);
  // Raised brick courses with shadowed joints
  for (let j = 0; j < 27; j++){
    const y = 0.8 + j * 0.115;
    const off = j % 2 ? 0.15 : 0;
    for (let i = 0; i < 6; i++){
      const a = Math.max(4.0, 4.0 + i * 0.3 - off), b = Math.min(5.74, 4.28 + i * 0.3 - off);
      if (b - a > 0.05) pano('frente', a, b, y, y + 0.092, -0.012, 'liso', (i * 3 + j * 5) % 7 < 2 ? 0xaaa191 : ((i + j) % 3 ? 0xbcb3a3 : 0xb4ab9b));
    }
  }
  // Projecting brick course
  caja(3.98, 5.75, 3.92, 3.95, -0.03, 0, 'ladrillo', 0x9a9184);
  for (let i = 0; i < 12; i++) caja(4.0 + i * 0.146, 4.115 + i * 0.146, 3.95, 4.04, -0.06, 0, 'ladrillo', 0xc0b7a7);
  caja(3.98, 5.75, 4.04, 4.07, -0.04, 0, 'ladrillo', 0xa79e90);
  // Concrete pier at the right end
  caja(5.75, 6.1, 0, 4.8, -0.08, 0.3, 'concreto', PILAR);
  caja(5.72, 6.1, 0, 0.38, -0.32, -0.05, 'concreto', 0x99918a);

  // Corrugated roof with its wavy edge
  ondulado(3.98, 6.1, 4.82, -0.22, 4.5, 14, 11, 0.06, 0xa29a96, 0x7c7471);
  for (const x of [3.98, 6.1])
    cuad([x, 4.4, 0.3], [x, 4.81, 0.3], [x, 4.5, 14], [x, 4.4, 14], 'ladrillo', CREMA);
  pano('fondo', 3.98, 6.1, 4.4, 4.52, 14, 'ladrillo', CREMA);

  // ---------- Inferred rear: patio and back room ----------
  caja(0, 0.15, 0, 2.8, 14, 20, 'ladrillo', LAD);
  caja(5.95, 6.1, 0, 2.8, 14, 20, 'ladrillo', LAD);
  caja(0.15, 5.95, 0, 0.06, 14, 20, 'concreto', 0x8b8784);
  ventana('fondo', 0.7, 1.9, 1.0, 2.2, 14, {vidrio: 0x4c5a66, marco: 0xd0cecb, nx: 2});
  caja(2.5, 3.4, 0.06, 2.2, 14, 14.05, 'metal', 0x6b625c);
  caja(0, 6.1, 0, 3.1, 20, 31.7, 'ladrillo', LAD);
  ventana('frente', 0.8, 2.2, 1.0, 2.2, 20, {vidrio: 0x4c5a66, marco: 0xd0cecb, nx: 2});
  ventana('frente', 3.9, 5.3, 1.0, 2.2, 20, {vidrio: 0x4c5a66, marco: 0xd0cecb, nx: 2});
  caja(2.6, 3.5, 0.06, 2.2, 19.95, 20, 'metal', 0x6b625c);
  ondulado(0, 6.1, 3.4, 19.8, 3.14, 31.7, 24, 0.05, 0x9b9694, 0x7b7674);
  for (const x of [0, 6.1])
    cuad([x, 3.05, 20], [x, 3.4, 20], [x, 3.14, 31.7], [x, 3.05, 31.7], 'ladrillo', LAD);
  pano('frente', 0, 6.1, 3.05, 3.41, 20, 'ladrillo', LAD);
  pano('fondo', 0, 6.1, 3.05, 3.15, 31.7, 'ladrillo', LAD);
}
