export const medidas = { ancho: 9.6, fondo: 18.6, alto: 8.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x9b6b5b, BR2 = 0x875c4e, CO = 0xa9a294, NEG = 0x1b1b1d, OSC = 0x141416;
  const S = 0.1875;
  // point on the oblique facade: u along x, y height, d outwards from the wall
  const P = (u, y, d) => [Math.min(9.6, Math.max(0, u + 0.184 * d)), y, S * u - 0.983 * d];
  const ob = (u0, u1, y0, y1, d0, d1, m, c) => {
    cuad(P(u0,y0,d1), P(u1,y0,d1), P(u1,y1,d1), P(u0,y1,d1), m, c);
    cuad(P(u0,y0,d0), P(u0,y0,d1), P(u0,y1,d1), P(u0,y1,d0), m, c);
    cuad(P(u1,y0,d1), P(u1,y0,d0), P(u1,y1,d0), P(u1,y1,d1), m, c);
    cuad(P(u0,y1,d1), P(u1,y1,d1), P(u1,y1,d0), P(u0,y1,d0), m, c);
    cuad(P(u0,y0,d0), P(u1,y0,d0), P(u1,y0,d1), P(u0,y0,d1), m, c);
  };
  const pl = (u0, u1, y0, y1, d, m, c) =>
    cuad(P(u0,y0,d), P(u1,y0,d), P(u1,y1,d), P(u0,y1,d), m, c);
  const linea = (u0, y0, u1, y1, g, d, m, c) => {
    const L = Math.hypot(u1 - u0, y1 - y0), a = -(y1 - y0) / L * g / 2, b = (u1 - u0) / L * g / 2;
    cuad(P(u0+a,y0+b,d), P(u1+a,y1+b,d), P(u1-a,y1-b,d), P(u0-a,y0-b,d), m, c);
  };
  const anillo = (u, y, r0, r1, d, n, m, c, ky) => {
    for (let i = 0; i < n; i++) {
      const a = i / n * Math.PI * 2, b = (i + 1) / n * Math.PI * 2;
      const q = (r, t) => P(u + r * Math.cos(t), y + r * ky * Math.sin(t), d);
      cuad(q(r0,a), q(r1,a), q(r1,b), q(r0,b), m, c);
    }
  };
  // sign box with a street-parallel face; lines: [text, y0, y1, ink, background, a, b]
  const cartel = (u0, u1, y0, y1, d, fondo, lineas) => {
    const z = S * u0 - d, w0 = S * u0, w1 = S * u1;
    pano('frente', u0, u1, y0, y1, z, 'liso', fondo);
    cuad([u0,y0,w0],[u0,y0,z],[u0,y1,z],[u0,y1,w0],'liso',fondo);
    cuad([u1,y0,z],[u1,y0,w1],[u1,y1,w1],[u1,y1,z],'liso',fondo);
    cuad([u0,y1,z],[u1,y1,z],[u1,y1,w1],[u0,y1,w0],'liso',fondo);
    cuad([u0,y0,w0],[u1,y0,w1],[u1,y0,z],[u0,y0,z],'liso',fondo);
    for (const l of lineas) {
      const w = u1 - u0;
      aviso('frente', u0 + w * (l[5] || 0.03), u0 + w * (l[6] || 0.97), l[1], l[2], z - 0.012, l[0],
        { fondo: l[4] === undefined ? fondo : l[4], tinta: l[3] });
    }
  };

  // ---------- main volume ----------
  caja(0, 0.2, 0, 6.6, 0.3, 17.7, 'ladrillo', BR2);
  caja(9.4, 9.6, 0, 6.6, 1.86, 18.48, 'ladrillo', BR2);
  const F = (x, y, o) => [x, y, 17.7 + x / 12 + o];
  cuad(F(0,0,0), F(9.6,0,0), F(9.6,6.6,0), F(0,6.6,0), 'ladrillo', BR2);
  cuad(F(0.2,6.1,-0.2), F(9.4,6.1,-0.2), F(9.4,6.6,-0.2), F(0.2,6.6,-0.2), 'ladrillo', BR2);
  cuad(F(0,6.6,0), F(9.6,6.6,0), F(9.6,6.6,-0.2), F(0,6.6,-0.2), 'concreto', CO);
  cuad(P(0,6.1,-0.2), P(9.6,6.1,-0.2), F(9.6,6.1,-0.05), F(0,6.1,-0.05), 'concreto', 0x85817a);
  // rear windows and door
  const vf = (a, b, y0, y1, c) => {
    cuad(F(a-0.07,y0-0.07,0.03), F(b+0.07,y0-0.07,0.03), F(b+0.07,y1+0.07,0.03), F(a-0.07,y1+0.07,0.03), 'metal', NEG);
    const n = 3, w = (b - a) / n;
    for (let i = 0; i < n; i++)
      cuad(F(a+i*w+0.02,y0,0.05), F(a+(i+1)*w-0.02,y0,0.05), F(a+(i+1)*w-0.02,y1,0.05), F(a+i*w+0.02,y1,0.05), 'vidrio', c);
  };
  vf(0.9, 2.5, 4.35, 5.55, 0x39434a);
  vf(3.9, 5.7, 4.35, 5.55, 0x39434a);
  vf(7.0, 8.7, 4.35, 5.55, 0x39434a);
  vf(4.6, 6.4, 1.2, 2.4, 0x39434a);
  cuad(F(1.2,0,0.04), F(2.2,0,0.04), F(2.2,2.2,0.04), F(1.2,2.2,0.04), 'metal', 0x3a3532);

  // ---------- oblique facade, ground floor ----------
  const w = (a, b, y0, y1, c) => ob(a, b, y0, y1, -0.3, 0, 'ladrillo', c || BR);
  w(0, 0.55, 0, 3.1);
  w(1.4, 1.85, 0, 2.0);
  w(1.85, 2.25, 0, 3.1);
  w(4.35, 5.5, 0, 3.1);
  w(9.25, 9.6, 0, 3.1);
  ob(0, 9.6, 3.1, 3.45, -0.3, 0.05, 'concreto', CO);
  // upper floor
  w(0, 9.6, 3.45, 4.35);
  w(0, 0.35, 4.35, 5.55);
  w(1.7, 2.05, 4.35, 5.55);
  w(4.2, 6.1, 4.35, 5.55);
  w(9.1, 9.6, 4.35, 5.55);
  ob(0, 9.6, 5.55, 5.88, -0.3, 0.04, 'concreto', 0xb3ab9b);
  w(0, 9.6, 5.88, 6.52);
  ob(0, 9.6, 6.52, 6.6, -0.3, 0.03, 'ladrillo', 0xa5705e);

  // ---------- upper windows with grilles ----------
  const vent = (a, b, cols) => {
    const y0 = 4.35, y1 = 5.55, n = cols.length, dw = (b - a) / n;
    for (let i = 0; i < n; i++) {
      pl(a + i*dw, a + (i+1)*dw, y0, y1, -0.14, 'vidrio', cols[i]);
      if (i) ob(a + i*dw - 0.03, a + i*dw + 0.03, y0, y1, -0.14, -0.06, 'metal', NEG);
    }
    ob(a, b, y0, y0 + 0.06, -0.14, 0.09, 'metal', NEG);
    ob(a, b, y1 - 0.06, y1, -0.14, 0.09, 'metal', NEG);
    ob(a, a + 0.06, y0, y1, -0.14, 0.09, 'metal', NEG);
    ob(b - 0.06, b, y0, y1, -0.14, 0.09, 'metal', NEG);
    ob(a, b, 5.2, 5.23, 0.04, 0.08, 'metal', NEG);
    ob(a, b, 4.68, 4.71, 0.04, 0.08, 'metal', NEG);
    const k = Math.round((b - a) / 0.14);
    for (let i = 1; i < k; i++) {
      const u = a + (b - a) * i / k;
      ob(u - 0.009, u + 0.009, y0, y1, 0.05, 0.07, 'metal', NEG);
    }
  };
  vent(0.35, 1.7, [0x35402f, 0x3b4636, 0x2b302c]);
  vent(2.05, 4.2, [0x8d7650, 0x967e56, 0x8d7650, 0x2b2a28]);
  vent(6.1, 9.1, [0x5c5140, 0x967e56, 0x8d7650, 0x967e56, 0x8d7650]);

  // ---------- recesses ----------
  const nicho = (a, b, y1, d) => {
    pl(a, b, 0, y1, -d, 'liso', OSC);
    cuad(P(a,0,-0.3), P(a,0,-d), P(a,y1,-d), P(a,y1,-0.3), 'liso', 0x3a3936);
    cuad(P(b,0,-0.3), P(b,0,-d), P(b,y1,-d), P(b,y1,-0.3), 'liso', 0x3a3936);
    cuad(P(a,y1,-0.3), P(b,y1,-0.3), P(b,y1,-d), P(a,y1,-d), 'liso', 0x4a4844);
    cuad(P(a,0.02,0), P(b,0.02,0), P(b,0.02,-d), P(a,0.02,-d), 'concreto', 0x77746e);
  };
  nicho(2.25, 4.35, 3.1, 1.5);
  nicho(5.5, 9.25, 3.1, 2.2);
  // tyre shop frame
  ob(2.25, 2.35, 0, 3.1, -0.3, 0.03, 'metal', NEG);
  ob(4.25, 4.35, 0, 3.1, -0.3, 0.03, 'metal', NEG);
  ob(2.35, 4.25, 2.98, 3.1, -0.3, 0.02, 'metal', NEG);
  ob(2.35, 4.25, 0, 0.08, -0.3, 0, 'concreto', 0xb9b6ae);
  // garage frame and rolled-up shutter
  ob(5.5, 9.25, 2.86, 3.1, -0.3, -0.06, 'metal', 0x55565a);
  ob(5.5, 5.58, 0, 2.86, -0.3, -0.03, 'metal', 0x2a2a2c);
  ob(9.17, 9.25, 0, 2.86, -0.3, -0.03, 'metal', 0x2a2a2c);

  // ---------- metal door with barred transom ----------
  pl(0.55, 1.4, 0, 2.05, -0.2, 'metal', 0x2d2725);
  pl(0.55, 1.85, 2.0, 3.1, -0.2, 'metal', 0x1f1d1d);
  for (let i = 0; i <= 8; i++) {
    const u = 0.57 + i * 0.1;
    ob(u, u + 0.025, 0.04, 2.0, -0.2, -0.17, 'metal', 0x3b3330);
  }
  for (let i = 0; i <= 12; i++) {
    const u = 0.57 + i * 0.103;
    ob(u, u + 0.022, 2.08, 3.08, -0.2, -0.13, 'metal', 0x37302e);
  }
  ob(0.55, 1.85, 2.0, 2.08, -0.2, -0.1, 'metal', 0x332c2a);
  ob(0.55, 1.85, 2.52, 2.56, -0.2, -0.11, 'metal', 0x332c2a);
  ob(1.27, 1.33, 0.95, 1.1, -0.2, -0.13, 'metal', 0x8a8884);

  // ---------- signs ----------
  cartel(0.5, 1.8, 3.17, 3.43, 0.08, 0xb9bbbd, [['NITROGENO', 3.18, 3.42, 0x33343a]]);
  cartel(0.08, 0.5, 2.55, 2.95, 0.06, 0xe0d62c, [['MONTALLANTAS', 2.68, 2.92, 0x15150f]]);

  // Tecnicentro: text half plus red car half
  cartel(2.25, 3.3, 3.13, 4.3, 0.09, 0x141217, [
    ['TECNICENTRO CHOCONTA', 3.9, 4.08, 0xe8433f],
    ['MONTALLANTAS', 3.74, 3.86, 0xf2f2f2, undefined, 0.03, 0.7],
    ['RECTIFICACIÓN', 3.62, 3.74, 0xf2f2f2, undefined, 0.03, 0.7],
    ['NITRÓGENO', 3.5, 3.62, 0xf2f2f2, undefined, 0.03, 0.6],
    ['VULCANIZACIÓN', 3.38, 3.5, 0xf2f2f2, undefined, 0.03, 0.7],
    ['VENTA DE ACCESORIOS', 3.26, 3.38, 0xf2f2f2, undefined, 0.03, 0.85],
    ['3103092717', 3.14, 3.25, 0xf2f2f2, undefined, 0.4, 0.97]]);
  ob(3.3, 4.25, 3.13, 4.3, 0, 0.1, 'liso', 0x1a1416);
  cuad(P(3.85,4.3,0.106), P(4.25,4.3,0.106), P(4.25,3.75,0.106), P(4.1,3.95,0.106), 'liso', 0xd9d5d3);
  cuad(P(3.33,3.4,0.112), P(4.22,3.28,0.112), P(4.22,3.85,0.112), P(3.36,3.75,0.112), 'liso', 0xb92b2e);
  cuad(P(3.4,3.75,0.112), P(4.2,3.84,0.112), P(4.05,4.08,0.112), P(3.62,4.06,0.112), 'liso', 0xc93a3a);
  cuad(P(3.5,3.8,0.118), P(4.05,3.86,0.118), P(3.97,4.02,0.118), P(3.66,4.01,0.118), 'liso', 0x2a2d35);
  cuad(P(3.95,3.55,0.118), P(4.2,3.62,0.118), P(4.18,3.7,0.118), P(3.98,3.66,0.118), 'liso', 0xf0e9e0);
  anillo(3.55, 3.42, 0, 0.17, 0.12, 12, 'liso', 0x101012, 1.15);
  anillo(3.55, 3.42, 0.05, 0.12, 0.126, 12, 'liso', 0xa9abb0, 1.15);
  linea(2.32, 4.13, 2.7, 4.23, 0.03, 0.3, 'liso', 0xd8d8d8);

  cartel(2.35, 4.25, 2.72, 2.97, 0.04, 0x74201f, [['MONTALLANTAS', 2.73, 2.96, 0xe6c93a]]);

  cartel(4.45, 6.08, 4.4, 5.5, 0.08, 0xeeeff3, [
    ['ALARMAS', 5.12, 5.47, 0x3b3f94],
    ['ULTRA', 4.62, 5.1, 0x343a9c],
    ['Sistemas Electrónicos de Seguridad', 4.42, 4.57, 0xffffff, 0x343a9c]]);

  cartel(5.4, 7.9, 5.6, 6.58, 0.09, 0x222326, [
    ['SERVITECA', 6.33, 6.56, 0xf1f1f1, undefined, 0.03, 0.75],
    ['CAMBIO DE ACEITE - FILTROS', 6.17, 6.32, 0xf1f1f1],
    ['LUBRICANTES - FRENOS', 6.0, 6.16, 0xf1f1f1],
    ['SUSPENSION', 5.8, 5.99, 0xf1f1f1, undefined, 0.03, 0.62],
    ['ACDelco', 5.82, 5.97, 0xffffff, undefined, 0.65, 0.97],
    ['Mobil 1', 5.63, 5.77, 0xffffff, undefined, 0.2, 0.42],
    ['elf', 5.63, 5.77, 0xffffff, undefined, 0.75, 0.9]]);
  ob(7.9, 9.1, 5.6, 6.58, 0, 0.1, 'liso', 0x222326);
  anillo(8.5, 6.2, 0, 0.32, 0.106, 18, 'liso', 0xe8e8e8, 0.85);
  anillo(8.5, 6.2, 0.2, 0.29, 0.112, 18, 'liso', 0x4b4c50, 0.85);
  cartel(8.3, 8.7, 6.1, 6.3, 0.13, 0xe8e8e8, [['AD', 6.11, 6.29, 0x222326]]);
  cartel(7.98, 9.02, 5.66, 5.86, 0.12, 0x222326, [['316 464 4729', 5.67, 5.85, 0xffffff]]);

  ob(5.5, 6.4, 3.13, 4.33, 0, 0.1, 'liso', 0x17181a);
  anillo(5.95, 3.96, 0, 0.34, 0.106, 18, 'liso', 0xb5322f, 0.85);
  anillo(5.95, 3.96, 0, 0.23, 0.112, 18, 'liso', 0xd9dbe2, 0.85);
  cartel(5.78, 6.12, 3.87, 4.05, 0.13, 0xd9dbe2, [['A/D', 3.88, 4.04, 0x283a86]]);
  cartel(5.62, 6.28, 3.4, 3.6, 0.12, 0xe9ebf2, [['ULTRA', 3.41, 3.59, 0x3b3f94]]);
  cartel(6.4, 8.1, 3.35, 4.33, 0.09, 0x17181a, [
    ['ALARMAS - SONIDO', 4.02, 4.3, 0xf0e3a2],
    ['SENSORES DE PARQUEO', 3.76, 3.99, 0xf0e3a2],
    ['OSRAM', 3.42, 3.62, 0xe8622c, undefined, 0.05, 0.4],
    ['HELLA', 3.42, 3.62, 0xe9c64a, undefined, 0.55, 0.85]]);
  cartel(8.1, 9.35, 3.35, 4.33, 0.09, 0x17181a, [
    ['- LUCES', 4.02, 4.3, 0xf0e3a2],
    ['ACCESORIOS', 3.76, 3.99, 0xf0e3a2],
    ['BETTER', 3.42, 3.62, 0xffffff, undefined, 0.2, 0.75]]);
  cartel(5.5, 7.7, 3.13, 3.35, 0.115, 0x17181a, [['SERVICIO DE SCANNER', 3.14, 3.34, 0xf3dc6a]]);
  cartel(7.7, 9.35, 3.13, 3.35, 0.09, 0x17181a, [['Celular: 316 464 4729', 3.15, 3.33, 0xffffff]]);

  cartel(4.85, 5.35, 2.84, 3.05, 0.05, 0x1f7a52, [['155-39', 2.85, 3.04, 0xe9f3ea]]);
  cartel(4.68, 5.48, 2.1, 2.5, 0.05, 0xe6dfc0, [
    ['MONTALLANTAS', 2.31, 2.48, 0x1a1a1a],
    ['NITROGENO', 2.12, 2.3, 0x1a1a1a]]);
  // black services panel inside the garage bay
  ob(8.45, 9.2, 0.9, 2.86, -0.3, -0.22, 'liso', 0x121314);
  {
    const z = S * 8.45 + 0.17;
    pano('frente', 8.47, 9.17, 0.95, 2.86, z, 'liso', 0x121314);
    const t = ['AIRE', 'ACONDICIONADO', 'SUSPENSION', 'ACCESORIOS', 'FRENOS'];
    for (let i = 0; i < 5; i++)
      aviso('frente', 8.5, 9.14, 2.45 - i * 0.32, 2.7 - i * 0.32, z - 0.012, t[i],
        { fondo: 0x121314, tinta: i === 2 || i === 4 ? 0xf2f2f2 : 0xe7cf3c });
  }

  // ---------- graffiti on the pier ----------
  pl(4.5, 5.42, 0.62, 1.85, 0.008, 'liso', 0xa79c98);
  anillo(4.78, 1.45, 0.13, 0.25, 0.014, 12, 'liso', 0x2b2c30, 1.2);
  anillo(5.16, 1.4, 0.1, 0.22, 0.014, 12, 'liso', 0x2b2c30, 1.4);
  anillo(4.7, 0.88, 0.07, 0.17, 0.014, 10, 'liso', 0xe4e2e0, 1.1);
  anillo(4.98, 0.86, 0.07, 0.17, 0.018, 10, 'liso', 0x3a3b40, 1.1);
  anillo(5.24, 0.86, 0.07, 0.16, 0.014, 10, 'liso', 0xe4e2e0, 1.1);
  linea(4.55, 1.1, 5.35, 1.2, 0.07, 0.02, 'liso', 0xe4e2e0);
  linea(4.6, 1.75, 5.3, 1.68, 0.05, 0.02, 'liso', 0xe4e2e0);

  // ---------- yellow tyre sign, lamps ----------
  ob(0.27, 0.33, 3.5, 3.56, 0, 0.32, 'metal', NEG);
  ob(0.05, 0.55, 3.51, 3.55, 0.2, 0.3, 'metal', NEG);
  anillo(0.31, 3.53, 0.14, 0.31, 0.32, 18, 'liso', 0xd9a51e, 1.15);
  anillo(0.31, 3.53, 0.14, 0.31, 0.16, 18, 'liso', 0x1c1b19, 1.15);
  for (let i = 0; i < 18; i++) {
    const a = i / 18 * Math.PI * 2, b = (i + 1) / 18 * Math.PI * 2;
    const q = (t, d) => P(0.31 + 0.31 * Math.cos(t), 3.53 + 0.3565 * Math.sin(t), d);
    cuad(q(a,0.16), q(b,0.16), q(b,0.32), q(a,0.32), 'liso', 0xc4931b);
  }
  const lampara = (u, y, r) => {
    ob(u - 0.02, u + 0.02, y + 0.12, y + 0.16, 0, 0.32, 'metal', 0x55534f);
    ob(u - 0.05, u + 0.05, y + 0.02, y + 0.16, 0.25, 0.35, 'metal', 0x6b6862);
    for (let i = 0; i < 10; i++) {
      const a = i / 10 * Math.PI * 2, b = (i + 1) / 10 * Math.PI * 2;
      const q = (k, t, h) => P(u + k * Math.cos(t), h, 0.3 + k * Math.sin(t));
      cuad(q(0.05,a,y+0.1), q(0.05,b,y+0.1), q(r,b,y-0.06), q(r,a,y-0.06), 'metal', 0x8b877e);
    }
  };
  lampara(4.68, 3.95, 0.2);
  lampara(1.62, 3.72, 0.1);

  // ---------- roof: chain-link fence ----------
  const G = 0x8d8f90;
  for (let i = 0; i <= 6; i++) {
    const u = 0.25 + i * 1.5;
    ob(u - 0.02, u + 0.02, 6.55, 7.3, -0.2, -0.16, 'metal', i === 4 ? 0x6b4a3a : G);
  }
  ob(0.25, 9.25, 7.26, 7.285, -0.19, -0.17, 'metal', G);
  ob(0.25, 9.25, 6.62, 6.64, -0.19, -0.17, 'metal', G);
  for (let i = 0; i < 42; i++) {
    const u = 0.25 + i * 0.2;
    linea(u, 6.6, u + 0.68, 7.28, 0.009, -0.18, 'metal', G);
    linea(u + 0.68, 6.6, u, 7.28, 0.009, -0.18, 'metal', G);
  }

  // rooftop room at the left
  caja(0.3, 2.5, 6.1, 7.45, 3.4, 7.4, 'ladrillo', 0x7d5648);
  caja(0.2, 2.75, 7.45, 7.6, 3.1, 7.6, 'concreto', 0x4a4642);
  ventana('frente', 1.5, 2.2, 6.6, 7.25, 3.4, { vidrio: 0x30383c, marco: NEG, nx: 2 });
  pano('der', 4.4, 5.3, 6.1, 7.35, 2.51, 'metal', 0x3b3633);

  // TV antenna
  caja(4.28, 4.33, 6.1, 7.95, 2.2, 2.25, 'metal', 0x4b4b4d);
  cuad([3.85,7.28,2.22],[4.75,7.93,2.22],[4.75,7.97,2.22],[3.85,7.32,2.22],'metal',0x3c3c3e);
  for (let i = 0; i < 7; i++) {
    const x = 3.9 + i * 0.13, y = 7.335 + i * 0.094;
    caja(x - 0.01, x + 0.01, y - 0.01, y + 0.01, 1.92, 2.52, 'metal', 0x3c3c3e);
  }
  caja(4.0, 4.6, 7.2, 7.22, 2.21, 2.24, 'metal', 0x3c3c3e);
}
