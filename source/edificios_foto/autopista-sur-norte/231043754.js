export const medidas = { ancho: 16, fondo: 28, alto: 7.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdedfdd, SOMBRA = 0xc9cac8, GRIS = 0xb9bbbd, LADO = 0xc8c6c0;
  const PERSIANA = 0x8f9196, LAMA = 0x777980, OSCURO = 0x24262a;

  // flat ellipse on a plane facing the street, made of vertical strips
  const elipse = (cx, cy, rx, ry, z, color, n = 6) => {
    for (let k = 0; k < n; k++) {
      const a = Math.PI * k / n, b = Math.PI * (k + 1) / n;
      const xa = cx - rx * Math.cos(a), xb = cx - rx * Math.cos(b);
      const ha = ry * Math.sin(a), hb = ry * Math.sin(b);
      cuad([xa, cy - ha, z], [xb, cy - hb, z], [xb, cy + hb, z], [xa, cy + ha, z], 'liso', color);
    }
  };
  const trazo = (x0, y0, x1, y1, g, z, color) => {
    const dx = x1 - x0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * g / 2, ny = dx / l * g / 2;
    cuad([x0 + nx, y0 + ny, z], [x1 + nx, y1 + ny, z], [x1 - nx, y1 - ny, z], [x0 - nx, y0 - ny, z], 'liso', color);
  };
  const persiana = (x0, x1, y1, z) => {
    caja(x0, x1, 0, y1, z, 0.3, 'metal', PERSIANA);
    const n = 20;
    for (let i = 0; i < n; i++) {
      const y = 0.06 + i * (y1 - 0.1) / n;
      caja(x0, x1, y, y + 0.035, z - 0.025, z, 'metal', LAMA);
    }
  };

  // ---------- MASSING ----------
  caja(0, 16, 0, 6.5, 0.3, 22, 'liso', LADO);
  caja(0, 16, 0, 3.6, 22, 28, 'liso', LADO);

  // front wall, with openings left for the office window and ground floor
  caja(0, 13.3, 2.9, 7.1, 0, 0.3, 'liso', BLANCO);
  caja(15.35, 16, 2.9, 7.1, 0, 0.3, 'liso', BLANCO);
  caja(13.3, 15.35, 2.9, 3.55, 0, 0.3, 'liso', BLANCO);
  caja(13.3, 15.35, 6.1, 7.1, 0, 0.3, 'liso', BLANCO);
  caja(15.5, 16, 0, 2.9, 0, 0.3, 'liso', BLANCO);

  // parapets and roof
  caja(0, 0.2, 6.5, 7.1, 0.3, 22, 'liso', LADO);
  caja(15.8, 16, 6.5, 7.1, 0.3, 22, 'liso', LADO);
  caja(0.2, 15.8, 6.5, 6.9, 21.8, 22, 'liso', LADO);
  caja(4.65, 16, 7.1, 7.15, -0.04, 0.32, 'concreto', 0xb5b4ae);
  techo(0.2, 15.8, 0.3, 21.8, 6.52, 'concreto', 0x8d8b86);
  techo(0, 16, 22, 28, 3.62, 'concreto', 0x85837e);
  for (let i = 1; i < 6; i++) caja(0.2, 15.8, 6.5, 6.56, i * 3.6, i * 3.6 + 0.08, 'concreto', 0x7b7974);
  caja(11.5, 13, 6.5, 6.8, 9, 11, 'liso', 0xa9aaa8);
  caja(3, 4.2, 6.5, 6.8, 13, 14.2, 'liso', 0xa9aaa8);

  // ---------- QUALIDENT SHOP (left) ----------
  caja(0, 0.65, 0, 2.9, -0.2, 0.3, 'liso', BLANCO);
  caja(4.5, 4.7, 0, 2.9, -0.2, 0.3, 'liso', BLANCO);
  caja(0.65, 4.5, 0, 0.14, -0.2, 0.3, 'concreto', 0x8a8986);
  caja(0, 4.7, 2.85, 3.5, -0.2, 0, 'liso', BLANCO);
  caja(0.65, 4.5, 2.85, 2.9, 0, 0.3, 'liso', SOMBRA);
  // door and display window
  ventana('frente', 0.65, 2.5, 0.14, 2.85, 0.2, {vidrio: 0x39434a, marco: 0x3b3d40, nx: 2, ny: 1});
  ventana('frente', 2.6, 4.5, 0.14, 2.85, 0.1, {vidrio: 0x8fb0b5, marco: 0x9a9da0});
  caja(2.5, 2.6, 0.14, 2.85, 0.02, 0.3, 'metal', 0xa8abad);
  pano('frente', 0.75, 2.4, 2.45, 2.7, 0.12, 'liso', 0x4b4e52);
  aviso('frente', 0.85, 2.3, 1.72, 2.02, 0.12, 'QUALIDENT', {fondo: 0x39434a, tinta: 0x9aa0a6});
  caja(1.55, 1.59, 0.9, 1.6, 0.08, 0.2, 'metal', 0xc5c8ca);
  // implant poster
  pano('frente', 2.75, 4.38, 0.32, 2.7, 0.03, 'liso', 0xc3d8dc);
  aviso('frente', 2.8, 4.3, 2.46, 2.64, 0.02, '350 749 66 99', {fondo: 0xc3d8dc, tinta: 0x333a48});
  aviso('frente', 2.8, 4.3, 2.18, 2.42, 0.02, 'IMPLANTES DENTALES', {fondo: 0xc3d8dc, tinta: 0x27304a});
  aviso('frente', 2.85, 3.75, 1.93, 2.13, 0.02, '$1.690.000', {fondo: 0xc3d8dc, tinta: 0xc8473c});
  aviso('frente', 2.8, 3.55, 1.2, 1.42, 0.02, 'GRATIS!', {fondo: 0xc3d8dc, tinta: 0xc8473c});
  aviso('frente', 2.8, 3.6, 0.92, 1.12, 0.02, 'QUALIDENT', {fondo: 0xc3d8dc, tinta: 0x27304a});
  elipse(3.98, 0.95, 0.36, 0.58, 0.015, 0xe9eeee);
  elipse(3.95, 1.72, 0.17, 0.25, 0.01, 0xc89a7e);
  elipse(3.95, 1.91, 0.18, 0.11, 0.005, 0x33261f);
  trazo(3.62, 0.75, 4.25, 0.95, 0.13, 0.005, 0xc89a7e);

  // sign fascia
  caja(0, 4.65, 3.5, 4.35, -0.35, 0, 'liso', 0xc6c8ca);
  aviso('frente', 0.1, 4.55, 3.85, 4.15, -0.36, 'ALTA TECNOLOGÍA DENTAL', {fondo: 0xc6c8ca, tinta: 0x3a3c42});
  caja(0.4, 4.4, 3.74, 3.78, -0.375, -0.35, 'liso', 0x3a3c42);
  caja(0, 4.65, 4.35, 4.43, -0.28, 0, 'metal', 0x55575b);
  // billboard
  caja(0, 4.65, 4.43, 6.15, -0.35, 0, 'liso', 0xcfd2d4);
  const zb = -0.36;
  pano('frente', 0.08, 4.5, 4.5, 6.1, zb, 'liso', 0xd6d9db);
  elipse(0.95, 4.86, 0.42, 0.35, zb - 0.01, 0xf0efec);
  elipse(1.12, 5.34, 0.21, 0.27, zb - 0.015, 0xa9744d);
  elipse(1.14, 5.32, 0.14, 0.19, zb - 0.02, 0xd9ab90);
  cuad([1.3, 4.52, zb - 0.02], [2.15, 4.52, zb - 0.02], [2.1, 5.42, zb - 0.02], [1.4, 5.42, zb - 0.02], 'liso', 0x5c6268);
  cuad([1.6, 4.52, zb - 0.025], [1.9, 4.52, zb - 0.025], [1.85, 5.42, zb - 0.025], [1.62, 5.42, zb - 0.025], 'liso', 0xe6e6e4);
  trazo(2.02, 5.3, 2.42, 5.5, 0.15, zb - 0.025, 0x5c6268);
  trazo(2.42, 5.5, 1.95, 5.75, 0.11, zb - 0.025, 0xd0a084);
  elipse(1.72, 5.67, 0.17, 0.24, zb - 0.03, 0xd0a084);
  elipse(1.72, 5.87, 0.19, 0.12, zb - 0.035, 0x4a3224);
  elipse(2.76, 5.88, 0.12, 0.12, zb - 0.01, 0x3fa35a);
  aviso('frente', 2.93, 4.48, 5.74, 6.02, zb - 0.01, '350 749 66 99', {fondo: 0xd6d9db, tinta: 0x3b3d45});
  aviso('frente', 2.6, 4.48, 5.28, 5.52, zb - 0.01, 'EN TU ORTODONCIA', {fondo: 0xd6d9db, tinta: 0x50535c});
  aviso('frente', 3.55, 4.48, 5.02, 5.26, zb - 0.01, '$500.000', {fondo: 0xd6d9db, tinta: 0x33353d});
  aviso('frente', 3.1, 4.1, 4.62, 4.78, zb - 0.01, 'QUALIDENT', {fondo: 0xd6d9db, tinta: 0x6a6d75});
  // top name sign
  caja(0, 4.65, 6.15, 6.25, -0.28, 0, 'metal', 0x6a6c70);
  caja(0, 4.65, 6.25, 7.25, -0.4, 0.3, 'liso', GRIS);
  aviso('frente', 0.12, 4.52, 6.33, 7.15, -0.42, 'QUALIDENT', {fondo: GRIS, tinta: 0x2c2b3b});
  trazo(2.6, 6.5, 2.95, 6.56, 0.06, -0.43, 0xd0605c);
  caja(4.65, 4.7, 3.5, 7.1, -0.1, 0, 'metal', 0x8b8d90);

  // ---------- PROJECTING GROUND VOLUME ----------
  caja(4.7, 5.1, 0, 2.75, -0.8, 0.3, 'liso', BLANCO);
  caja(10.75, 11.8, 0, 2.75, -0.8, 0.3, 'liso', BLANCO);
  caja(4.7, 11.8, 2.75, 3.55, -0.8, 0, 'liso', BLANCO);
  caja(4.7, 11.8, 3.55, 3.59, -0.83, 0, 'concreto', 0xb9b8b2);
  caja(5.1, 10.75, 2.69, 2.75, -0.78, 0, 'metal', 0x55575a);
  persiana(5.1, 10.75, 2.69, -0.6);
  caja(7.9, 7.98, 0, 2.69, -0.66, -0.6, 'metal', 0x5d5f64);
  caja(5.1, 10.75, 0, 0.06, -0.66, -0.6, 'metal', 0x4a4c50);
  caja(6.35, 6.6, 0.12, 0.3, -0.67, -0.6, 'metal', 0x3c3d40);
  caja(9.1, 9.35, 0.12, 0.3, -0.67, -0.6, 'metal', 0x3c3d40);
  pano('frente', 7.8, 8.1, 2.8, 2.92, -0.81, 'liso', 0x3f6b58);

  // large black graffiti with pale outline
  const zg = -0.668;
  const letras = [[6.45, 0.48], [7.25, 0.46], [8.05, 0.48], [8.85, 0.5], [9.6, 0.46]];
  for (const [cx, r] of letras) elipse(cx, 1.32, r + 0.1, 0.96, zg, 0xc4c5ca, 8);
  for (const [cx, r] of letras) elipse(cx, 1.32, r, 0.85, zg - 0.008, 0x1d1c22, 8);
  const zl = zg - 0.016, cl = 0xb4b5bc;
  // H
  trazo(6.45, 1.55, 6.45, 2.1, 0.07, zl, cl); trazo(6.45, 0.55, 6.45, 1.1, 0.07, zl, cl);
  // E
  trazo(7.15, 1.62, 7.6, 1.68, 0.06, zl, cl); trazo(7.15, 1.02, 7.6, 1.0, 0.06, zl, cl);
  // A
  trazo(8.05, 1.45, 8.05, 1.75, 0.12, zl, cl); trazo(8.05, 0.5, 8.05, 0.95, 0.09, zl, cl);
  // M
  trazo(8.68, 1.95, 8.85, 1.5, 0.06, zl, cl); trazo(8.85, 1.5, 9.02, 1.95, 0.06, zl, cl);
  trazo(8.72, 0.6, 8.72, 1.1, 0.06, zl, cl); trazo(8.98, 0.6, 8.98, 1.1, 0.06, zl, cl);
  // O
  elipse(9.6, 1.35, 0.11, 0.3, zl, cl);
  elipse(10.3, 1.75, 0.24, 0.32, zg, 0xc4c5ca);
  elipse(10.3, 1.75, 0.17, 0.25, zg - 0.008, 0x1d1c22);
  elipse(10.18, 1.12, 0.12, 0.14, zg - 0.008, 0x1d1c22);

  // tags on the piers
  const zp = -0.81;
  for (let i = 0; i < 6; i++) {
    const y = 0.5 + i * 0.2;
    trazo(4.8, y, 5.0, y + 0.13, 0.03, zp, OSCURO);
    trazo(5.0, y + 0.13, 4.84, y + 0.2, 0.03, zp, OSCURO);
  }
  aviso('frente', 11.02, 11.65, 1.5, 1.88, zp, 'PGG', {fondo: BLANCO, tinta: OSCURO});
  // meter cabinet and narrow side panel
  caja(11.17, 11.67, 0.3, 1.38, -0.83, -0.8, 'metal', 0x9b9da0);
  rejilla(11.21, 11.63, 0.36, 1.32, 3, 6, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, -0.84, 'metal', 0x4a4d52);
  }, {margenX: 0.02, margenY: 0.025});
  caja(10.8, 11.02, 0.5, 2.3, -0.82, -0.8, 'metal', 0x74777c);

  // ---------- RIGHT SHUTTER ----------
  persiana(11.8, 15.5, 2.9, 0.15);
  caja(14.38, 14.48, 0, 2.9, 0.07, 0.15, 'metal', 0x5d5f64);
  caja(11.8, 16, 2.9, 2.98, -0.08, 0, 'concreto', 0xb5b4ae);
  caja(12.9, 13.15, 0.1, 0.28, 0.08, 0.15, 'metal', 0x3c3d40);
  const zr = 0.115;
  const globos = [[12.2, 0.36, 0.72], [12.75, 0.4, 0.66], [13.3, 0.38, 0.74], [13.82, 0.36, 0.7]];
  for (const [cx, rx, ry] of globos) elipse(cx, 1.36, rx, ry, zr, 0x25272d, 8);
  for (const [cx, rx, ry] of globos) {
    elipse(cx, 1.36, rx - 0.07, ry - 0.08, zr - 0.008, 0xb99a62, 8);
    elipse(cx, 1.05, rx - 0.12, 0.27, zr - 0.016, 0xd2a13f);
    trazo(cx - 0.02, 1.35, cx + 0.03, 1.75, 0.07, zr - 0.022, 0x25272d);
  }
  pano('frente', 14.0, 14.36, 1.45, 1.75, zr - 0.004, 'liso', 0x9c3f3d);
  elipse(14.2, 0.95, 0.16, 0.24, zr - 0.006, 0x6c8296);
  for (let i = 0; i < 5; i++) {
    trazo(14.65, 1.0 + i * 0.2, 15.3, 1.12 + i * 0.2, 0.03, zr, OSCURO);
    trazo(14.75 + i * 0.12, 0.95, 14.85 + i * 0.1, 1.9, 0.025, zr, OSCURO);
  }

  // ---------- UPPER WINDOW, BANNER, LAMP ----------
  ventana('frente', 13.3, 15.35, 3.55, 6.1, 0.18, {vidrio: 0x5f7478, marco: 0x34383a, nx: 1, ny: 3});
  caja(13.2, 15.45, 3.49, 3.55, -0.06, 0.2, 'concreto', 0xb9b8b2);
  aviso('frente', 13.4, 15.25, 4.18, 4.42, 0.1, 'ARRIENDO LOCAL', {fondo: 0xb9423d, tinta: 0xf0eeea});
  aviso('frente', 13.4, 15.25, 3.96, 4.18, 0.1, 'MAS OFICINAS 240 m2', {fondo: 0xe4e2de, tinta: 0xb8322e});
  aviso('frente', 13.4, 15.25, 3.62, 3.96, 0.1, '304 436 0815', {fondo: 0xe4e2de, tinta: 0xb8322e});

  caja(8.9, 12.4, 4.58, 5.18, -0.025, 0, 'liso', 0xb9a865);
  aviso('frente', 9.4, 11.9, 4.97, 5.17, -0.035, 'Se Arrienda', {fondo: 0xb9a865, tinta: 0x2f2c22});
  aviso('frente', 8.95, 12.35, 4.78, 4.96, -0.035, '2 locales de 155 m2 y 1 oficina de 265 m2', {fondo: 0xb9a865, tinta: 0x2f2c22});
  aviso('frente', 9.2, 12.1, 4.61, 4.77, -0.035, 'Informes 300 323 5516', {fondo: 0xb9a865, tinta: 0x2f2c22});

  caja(14.4, 14.46, 3.2, 3.26, -0.25, 0, 'metal', 0x3a3c3e);
  caja(14.3, 14.56, 3.16, 3.32, -0.38, -0.22, 'metal', 0x2e3032);

  // subtle weathering at the parapet and above the projecting volume
  for (let i = 0; i < 9; i++) {
    const x = 5.2 + i * 1.17, h = 0.12 + (i * 7 % 5) * 0.06;
    pano('frente', x, x + 0.1, 7.1 - h, 7.1, -0.006, 'liso', 0xcfd0cd);
  }
  pano('frente', 6.3, 7.5, 3.6, 3.72, -0.006, 'liso', 0xcdccc6);

  // ---------- BACK (inferred) ----------
  rejilla(1, 15, 4.2, 5.8, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 22, {vidrio: 0x5f7478, marco: 0x54585a, nx: 2, ny: 1});
  }, {margenX: 0.7, margenY: 0});
  ventana('fondo', 2, 4.4, 1.1, 2.5, 28, {vidrio: 0x5f7478, marco: 0x54585a, nx: 2, ny: 1});
  ventana('fondo', 11.6, 14, 1.1, 2.5, 28, {vidrio: 0x5f7478, marco: 0x54585a, nx: 2, ny: 1});
  pano('fondo', 7.4, 8.4, 0, 2.2, 28, 'metal', 0x6d7073);
}
