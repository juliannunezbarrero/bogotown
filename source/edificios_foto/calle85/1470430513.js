export const medidas = { ancho: 20, fondo: 36.9, alto: 7.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BEIGE = 0xb9b5a6, FASCIA = 0xa3a196, CLARO = 0xd2cebf, GRIS = 0x85868a;
  const OSCURO = 0x34363a, VID = 0x2c363d, BLANCO = 0xe4e2da, LADR = 0x9a5a41;
  const VERDE = 0x2f7d32, VERDE2 = 0x57a639, VERDE3 = 0x1d5427;

  // ---------- main volumes ----------
  caja(0.1, 19.9, 0, 4.1, 0.6, 36.7, 'concreto', BEIGE);
  // front layer: fascia, pillars and mural wall leave the shopfront recessed
  caja(0.1, 8.5, 3.0, 4.5, 0, 0.6, 'liso', FASCIA);
  caja(0.1, 1.1, 0, 3.0, 0, 0.6, 'liso', CLARO);
  caja(3.2, 4.1, 0, 3.0, 0, 0.6, 'liso', CLARO);
  caja(8.1, 8.5, 0, 3.0, 0, 0.6, 'liso', CLARO);
  caja(8.5, 19.9, 0, 4.5, 0, 0.6, 'liso', CLARO);
  // coping and base
  caja(0.05, 19.95, 4.5, 4.6, -0.08, 0.65, 'concreto', 0x77776f);
  caja(8.5, 19.9, 0, 0.3, -0.05, 0, 'concreto', 0x6d6c67);
  caja(0.1, 8.5, 2.95, 3.05, -0.05, 0, 'liso', 0x7d7b72);
  caja(8.5, 19.9, 4.05, 4.12, -0.04, 0, 'liso', FASCIA);
  // side and back parapets
  caja(0.1, 0.3, 4.1, 4.55, 0.6, 36.7, 'concreto', BEIGE);
  caja(19.7, 19.9, 4.1, 4.55, 0.6, 36.7, 'concreto', BEIGE);
  caja(0.3, 19.7, 4.1, 4.55, 36.5, 36.7, 'concreto', BEIGE);

  // ---------- entrance ----------
  caja(1.1, 3.2, 2.45, 3.0, 0.15, 0.6, 'metal', BLANCO);
  for (let i = 0; i < 4; i++) caja(1.1, 3.2, 2.5 + i * 0.12, 2.53 + i * 0.12, 0.12, 0.15, 'metal', 0xb8b7b0);
  pano('frente', 1.1, 3.2, 0, 2.45, 0.58, 'liso', 0x3b3532);
  ventana('frente', 1.15, 2.1, 0.05, 2.42, 0.57, {vidrio: VID, marco: 0xd8d6ce});
  ventana('frente', 2.15, 3.15, 0.05, 2.42, 0.57, {vidrio: VID, marco: 0xd8d6ce});
  caja(2.0, 2.05, 0.9, 1.4, 0.48, 0.53, 'metal', 0xc8c8c8);
  caja(1.1, 3.2, 0, 0.06, 0.05, 0.6, 'concreto', 0x7b7974);

  // ---------- shop window ----------
  caja(4.1, 8.1, 0, 0.6, 0.3, 0.6, 'liso', 0x55565a);
  ventana('frente', 4.1, 8.1, 0.6, 2.4, 0.57, {vidrio: VID, marco: OSCURO, nx: 4, ny: 1});
  ventana('frente', 4.1, 8.1, 2.4, 2.98, 0.57, {vidrio: 0x3a444a, marco: OSCURO, nx: 4, ny: 1});
  aviso('frente', 4.7, 6.0, 1.65, 2.25, 0.49, 'DOMICILIOS', {fondo: 0xeeeeea, tinta: 0x222222});
  caja(4.15, 4.75, 2.5, 2.9, 0.42, 0.57, 'metal', 0x8b8d8e);
  for (let i = 0; i < 4; i++) caja(4.18, 4.72, 2.54 + i * 0.09, 2.57 + i * 0.09, 0.39, 0.42, 'metal', 0x4b4d4e);

  // ---------- drawing helpers for signs and mural ----------
  const elipse = (cx, cy, rx, ry, z, col, n = 16) => {
    const p = i => {
      const a = i * 2 * Math.PI / n;
      return [cx + rx * Math.cos(a), cy + ry * Math.sin(a), z];
    };
    for (let i = 0; i < n; i += 2) cuad([cx, cy, z], p(i), p(i + 1), p(i + 2), 'liso', col);
  };
  const hoja = (x0, y0, x1, y1, w, z, col, vena) => {
    const dx = x1 - x0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l, ny = dx / l, N = 8;
    const pt = (t, s, ww, zz) => {
      const h = s * ww * Math.sin(Math.PI * Math.min(1, Math.max(0, t))) * (1.15 - 0.4 * t);
      return [x0 + dx * t + nx * h, y0 + dy * t + ny * h, zz];
    };
    for (let i = 0; i < N; i++) {
      const a = i / N, b = (i + 1) / N;
      cuad(pt(a, 1, w, z), pt(b, 1, w, z), pt(b, -1, w, z), pt(a, -1, w, z), 'liso', col);
    }
    const g = 0.025;
    cuad([x0 + nx * g, y0 + ny * g, z - 0.006], [x1, y1, z - 0.006], [x1, y1, z - 0.006],
      [x0 - nx * g, y0 - ny * g, z - 0.006], 'liso', vena);
    for (let i = 2; i < 7; i++) {
      const t = i / N;
      for (const s of [-1, 1]) {
        const e = pt(t + 0.1, s, w * 0.8, z - 0.006);
        const bx = x0 + dx * t, by = y0 + dy * t;
        cuad([bx, by, z - 0.006], e, [e[0] + dx / l * 0.03, e[1] + dy / l * 0.03, z - 0.006],
          [bx + dx / l * 0.05, by + dy / l * 0.05, z - 0.006], 'liso', vena);
      }
    }
  };

  // ---------- oval sign ----------
  caja(5.7, 7.5, 3.35, 4.05, -0.12, 0, 'metal', VERDE3);
  elipse(6.6, 3.7, 1.35, 0.68, -0.13, 0xd5dfbd, 24);
  elipse(6.6, 3.7, 1.27, 0.61, -0.14, 0x3f702c, 24);
  aviso('frente', 5.75, 7.45, 3.47, 3.92, -0.15, 'PASTA', {fondo: 0x3f702c, tinta: 0xf3f2df});
  // fascia lamps and street number
  for (const x of [1.0, 4.4, 10.2, 13.8, 17.4]) {
    caja(x, x + 0.06, 4.25, 4.31, -0.4, 0, 'metal', OSCURO);
    caja(x - 0.1, x + 0.16, 4.15, 4.27, -0.5, -0.34, 'metal', OSCURO);
  }
  pano('frente', 3.45, 3.85, 2.6, 2.75, -0.015, 'liso', 0x30302e);

  // ---------- beetroot painted on the entrance pillars ----------
  hoja(0.6, 1.35, 0.4, 2.85, 0.2, -0.02, VERDE, 0x9ccc65);
  hoja(0.65, 1.3, 0.88, 2.4, 0.15, -0.03, VERDE2, 0xc5e1a5);
  elipse(0.6, 0.98, 0.38, 0.42, -0.04, 0x6d2148);
  elipse(0.5, 1.08, 0.13, 0.16, -0.05, 0x97406d, 10);
  hoja(3.65, 0.4, 3.6, 1.7, 0.24, -0.02, 0x74254f, 0xa85582);

  // ---------- large mural ----------
  pano('frente', 15.0, 19.8, 0.3, 3.4, -0.015, 'liso', 0x655066);
  elipse(14.7, 2.2, 1.0, 1.65, -0.02, 0x26292a, 20);
  elipse(14.35, 2.2, 0.72, 1.35, -0.026, 0xe2dfd1, 20);
  hoja(9.0, 0.5, 9.6, 3.9, 0.6, -0.03, VERDE3, 0x6ea84f);
  hoja(9.3, 1.1, 12.4, 3.75, 0.72, -0.045, VERDE, 0xa5d06a);
  hoja(9.7, 0.8, 13.0, 2.0, 0.55, -0.06, VERDE2, 0xd1e8a0);
  hoja(13.0, 1.4, 14.4, 3.8, 0.42, -0.045, VERDE, 0xa5d06a);
  hoja(12.6, 0.4, 14.5, 1.4, 0.35, -0.045, VERDE3, 0x6ea84f);
  // tomatoes and peppers
  const frutas = [
    [11.1, 1.0, 0.5, 0xb92822], [12.0, 0.88, 0.44, 0xd23b2a], [12.8, 1.15, 0.4, 0xa9211f],
    [13.5, 0.8, 0.38, 0xe0a126], [17.0, 2.65, 0.45, 0xd8782a], [17.8, 2.75, 0.42, 0xb92822],
    [18.6, 2.6, 0.45, 0xe2b534], [19.2, 1.95, 0.42, 0x6f9c36], [18.5, 1.6, 0.44, 0xc33a2a],
    [19.2, 1.0, 0.42, 0xd8782a], [18.4, 0.8, 0.38, 0x7a2a58]
  ];
  frutas.forEach((f, i) => {
    const z = -0.07 - (i % 3) * 0.012;
    elipse(f[0], f[1], f[2], f[2] * 0.92, z, f[3], 14);
    elipse(f[0] - f[2] * 0.35, f[1] + f[2] * 0.35, f[2] * 0.17, f[2] * 0.14, z - 0.005, 0xf0d9bd, 8);
    hoja(f[0], f[1] + f[2] * 0.7, f[0] + 0.25, f[1] + f[2] * 1.15, 0.07, z - 0.006, VERDE, 0x8fbf55);
  });
  hoja(15.4, 2.5, 16.6, 3.3, 0.28, -0.05, 0x4c234f, 0x82527f);
  hoja(16.6, 3.0, 17.2, 3.85, 0.2, -0.05, VERDE2, 0xc5e1a5);
  aviso('frente', 15.4, 17.7, 1.85, 2.2, -0.11, 'Juntos', {fondo: 0x655066, tinta: 0xf5f1e6});
  aviso('frente', 15.4, 17.9, 1.42, 1.85, -0.11, 'construimos', {fondo: 0x655066, tinta: 0xf5f1e6});
  aviso('frente', 15.4, 17.7, 1.02, 1.42, -0.11, 'país', {fondo: 0x655066, tinta: 0xf5f1e6});

  // ---------- main roof ----------
  techo(0.3, 19.7, 0.6, 36.5, 4.12, 'concreto', 0x6f6e69);
  // low dark roof behind the left fascia
  caja(0.5, 7.6, 4.1, 4.35, 1.2, 9.0, 'concreto', 0x5a5753);
  inclinado(0.5, 7.6, 4.35, 1.2, 5.25, 5.1, 'metal', 0x4a4846);
  inclinado(0.5, 7.6, 5.25, 5.1, 4.35, 9.0, 'metal', 0x4a4846);
  for (const x of [0.5, 7.6])
    cuad([x, 4.35, 1.2], [x, 5.25, 5.1], [x, 4.35, 9.0], [x, 4.35, 5.1], 'liso', GRIS);
  for (let i = 0; i <= 10; i++) {
    const x = 0.55 + i * 0.69;
    cuad([x, 4.37, 1.2], [x + 0.06, 4.37, 1.2], [x + 0.06, 5.27, 5.1], [x, 5.27, 5.1], 'metal', 0x6b6864);
  }

  // ---------- set-back upper floor ----------
  caja(8.2, 19.2, 4.1, 6.7, 3.6, 15.5, 'liso', GRIS);
  caja(7.9, 19.5, 6.7, 6.88, 3.1, 15.8, 'metal', 0x4b4d50);
  rejilla(8.4, 19.0, 4.95, 6.5, 6, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 3.6, {vidrio: 0x46555e, marco: 0xb9bbbb, nx: 2});
  }, {margenX: 0.12, margenY: 0.05});
  rejilla(4.2, 15.0, 5.0, 6.45, 4, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0, y1, 8.2, {vidrio: 0x46555e, marco: 0xb9bbbb, nx: 2});
    ventana('der', a0, a1, y0, y1, 19.2, {vidrio: 0x46555e, marco: 0xb9bbbb, nx: 2});
  }, {margenX: 0.45, margenY: 0.05});
  rejilla(8.6, 18.8, 5.0, 6.4, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 15.5, {vidrio: 0x46555e, marco: 0xb9bbbb, nx: 2});
  }, {margenX: 0.4, margenY: 0.05});
  caja(16.5, 17.7, 6.88, 7.1, 10, 11.2, 'metal', 0x9b9d9d);

  // ---------- rear roof: sheet metal, skylights and equipment ----------
  caja(1.0, 19.0, 4.1, 4.3, 18, 35.5, 'concreto', 0x77746e);
  inclinado(1.0, 19.0, 4.3, 18, 5.2, 26.75, 'metal', 0x858785);
  inclinado(1.0, 19.0, 5.2, 26.75, 4.3, 35.5, 'metal', 0x858785);
  for (const x of [1.0, 19.0])
    cuad([x, 4.3, 18], [x, 5.2, 26.75], [x, 4.3, 35.5], [x, 4.3, 26.75], 'liso', BEIGE);
  for (let i = 0; i < 4; i++) {
    const x = 2.5 + i * 4.2;
    inclinado(x, x + 1.2, 4.44, 19, 5.16, 26, 'vidrio', 0x8fa3aa);
    inclinado(x, x + 1.2, 5.16, 27.5, 4.44, 34.5, 'vidrio', 0x8fa3aa);
  }
  for (let i = 0; i < 3; i++) {
    const x = 1.2 + i * 2.1;
    caja(x, x + 1.2, 4.1, 5.0, 11.5, 12.4, 'metal', 0xb6b8b6);
    pano('frente', x + 0.15, x + 1.05, 4.25, 4.9, 11.48, 'metal', 0x56595a);
  }

  // ---------- side walls ----------
  caja(19.9, 19.96, 0, 1.9, 0.6, 36.7, 'ladrillo', LADR);
  caja(19.9, 19.98, 1.9, 2.0, 0.6, 36.7, 'concreto', 0x8c897f);
  for (let i = 1; i < 7; i++) {
    const z = 0.6 + i * 5.15;
    caja(19.9, 19.94, 2.0, 4.55, z, z + 0.08, 'concreto', 0x928e82);
    caja(0.05, 0.1, 0, 4.55, z, z + 0.08, 'concreto', 0x928e82);
  }
  caja(19.66, 19.97, 4.55, 4.63, 0.65, 36.75, 'concreto', 0x77776f);
  caja(0.03, 0.34, 4.55, 4.63, 0.65, 36.75, 'concreto', 0x77776f);

  // ---------- back facade ----------
  caja(0.3, 19.7, 4.55, 4.63, 36.46, 36.75, 'concreto', 0x77776f);
  rejilla(1.0, 15.0, 1.3, 3.0, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 36.7, {vidrio: VID, marco: 0x8b8d8e, nx: 2});
  }, {margenX: 0.5, margenY: 0.05});
  pano('fondo', 16.3, 18.3, 0, 2.5, 36.72, 'metal', 0x5b5e60);
  for (let i = 1; i < 8; i++) caja(16.3, 18.3, i * 0.3, i * 0.3 + 0.03, 36.7, 36.75, 'metal', 0x44474a);
}
