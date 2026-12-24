export const medidas = { ancho: 24.9, fondo: 17.0, alto: 7.25 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 24.9, B = 16.7, F = 0.45;
  const VERDE = 0x1f8260, TEAL = 0x46a58c, BLANCO = 0xe4e5e0, OSC = 0x20262a;

  // flat ellipse made of horizontal strips, facing the street
  const elipse = (cx, cy, rx, ry, z, color, n = 10) => {
    const a = i => 0.06 + (Math.PI - 0.12) * i / n;
    for (let i = 0; i < n; i++) {
      const s0 = Math.sin(a(i)) * rx, c0 = Math.cos(a(i)) * ry;
      const s1 = Math.sin(a(i + 1)) * rx, c1 = Math.cos(a(i + 1)) * ry;
      cuad([cx - s0, cy + c0, z], [cx + s0, cy + c0, z], [cx + s1, cy + c1, z], [cx - s1, cy + c1, z], 'liso', color);
    }
  };
  const hoja = (x, y, dx, dy, w, z, color) => {
    const l = Math.sqrt(dx * dx + dy * dy), nx = -dy / l * w, ny = dx / l * w;
    cuad([x, y, z], [x + dx * 0.5 + nx, y + dy * 0.5 + ny, z], [x + dx, y + dy, z], [x + dx * 0.5 - nx, y + dy * 0.5 - ny, z], 'liso', color);
  };

  // ---------- Massing ----------
  caja(0, W, 0, 4.8, 1.8, B, 'concreto', 0xb9beb4);
  caja(0, W, 3.5, 4.8, 0.6, 1.8, 'liso', 0xa9b5aa);
  caja(0, 5.2, 0, 3.5, F, 1.8, 'liso', 0xcfd5cc);
  caja(7.1, 10.45, 0, 3.5, F, 1.8, 'liso', 0xcfd5cc);
  caja(14.2, W, 0, 3.5, F, 1.8, 'liso', BLANCO);

  // Projecting green fascia, two tones
  caja(0, 9.1, 3.5, 6.0, 0, 0.6, 'liso', VERDE);
  caja(9.1, W, 3.5, 6.0, 0, 0.6, 'liso', TEAL);
  caja(0, 9.1, 6.0, 6.06, -0.04, 0.64, 'metal', 0x17654b);
  caja(9.1, W, 6.0, 6.06, -0.04, 0.64, 'metal', 0x2f7f6b);
  for (const x of [1.5, 3, 4.5, 6, 7.5]) pano('frente', x, x + 0.03, 3.5, 6, -0.006, 'liso', 0x186c4f);
  for (const x of [9.1, 10.6, 12.1, 13.6, 15.1, 16.6, 18.1, 19.6, 21.1, 22.6, 24.1])
    pano('frente', x, x + 0.03, 3.5, 6, -0.006, 'liso', 0x348873);

  // Side and back parapets, metal roof
  caja(0, 0.2, 4.8, 5.6, 0.6, B, 'liso', VERDE);
  caja(W - 0.2, W, 4.8, 5.6, 0.6, B, 'liso', TEAL);
  caja(0.2, W - 0.2, 4.8, 5.6, B - 0.2, B, 'liso', TEAL);
  inclinado(0.2, W - 0.2, 5.4, 0.6, 4.9, B - 0.2, 'metal', 0x9da3a1);
  const yr = z => 5.4 - 0.5 * (z - 0.6) / (B - 0.8);
  for (let i = 1; i < 25; i++)
    inclinado(i - 0.03, Math.min(i + 0.03, W - 0.2), yr(0.6) + 0.02, 0.6, yr(B - 0.2) + 0.02, B - 0.2, 'metal', 0x838a88);
  for (const x of [4.2, 10.2, 16.2, 21.2])
    inclinado(x, x + 0.7, yr(4) + 0.03, 4, yr(13) + 0.03, 13, 'vidrio', 0xb9cbd0);
  caja(7, 8.4, 4.8, 5.9, 9, 10.2, 'metal', 0xb8bcbb);
  caja(18.2, 19.4, 4.8, 5.85, 10, 11.1, 'metal', 0xb8bcbb);
  // Thin masts
  caja(7.88, 7.93, 6.0, 7.25, 0.4, 0.45, 'metal', 0xc4c6c4);
  caja(17.7, 17.75, 6.0, 7.2, 0.4, 0.45, 'metal', 0xc4c6c4);

  // ---------- Signs on the fascia ----------
  caja(4.2, 7.1, 4.96, 5.76, -0.12, 0, 'liso', 0x123f9c);
  aviso('frente', 4.3, 7.0, 5.0, 5.52, -0.135, 'SOY', {fondo: 0x1748b0, tinta: 0xffffff});
  aviso('frente', 5.1, 7.0, 5.53, 5.73, -0.135, 'DROGUERIA', {fondo: 0x1748b0, tinta: 0x8fd0f0});
  caja(3.4, 8.15, 3.72, 4.9, -0.14, 0, 'liso', 0xd9d84a);
  aviso('frente', 3.5, 4.95, 4.1, 4.75, -0.155, 'CORRA', {fondo: 0xe3df55, tinta: 0x1d7a3c});
  aviso('frente', 6.3, 8.05, 4.1, 4.75, -0.155, 'TIENDAS', {fondo: 0xe3df55, tinta: 0x1d7a3c});
  aviso('frente', 3.42, 8.13, 3.75, 3.97, -0.155, 'TODO UN MERCADO EN GRANOS Y ABARROTES', {fondo: 0x1d7a3c, tinta: 0xffffff});
  // Running man
  elipse(5.78, 4.74, 0.09, 0.09, -0.158, 0x151515, 6);
  const trazo = (x0, y0, x1, y1, w) => {
    const l = Math.sqrt((x1 - x0) ** 2 + (y1 - y0) ** 2), a = -(y1 - y0) / l * w, b = (x1 - x0) / l * w;
    cuad([x0 + a, y0 + b, -0.158], [x1 + a, y1 + b, -0.158], [x1 - a, y1 - b, -0.158], [x0 - a, y0 - b, -0.158], 'liso', 0x151515);
  };
  trazo(5.7, 4.65, 5.55, 4.35, 0.07);
  trazo(5.55, 4.37, 5.8, 4.25, 0.04);
  trazo(5.8, 4.27, 5.75, 4.06, 0.035);
  trazo(5.55, 4.37, 5.38, 4.18, 0.04);
  trazo(5.38, 4.18, 5.15, 4.2, 0.035);
  trazo(5.68, 4.6, 5.98, 4.48, 0.03);
  trazo(5.66, 4.62, 5.35, 4.52, 0.03);

  // Fruvar oval sign: solid red body with yellow face
  const cx = 12.5, cy = 4.83;
  for (let i = 0; i < 18; i++) {
    const y0 = -0.86 + 1.72 * i / 18, y1 = -0.86 + 1.72 * (i + 1) / 18, m = (y0 + y1) / 2 / 0.86;
    const h = 2.96 * Math.sqrt(1 - m * m);
    caja(cx - h, cx + h, cy + y0, cy + y1, -0.18, 0, 'liso', 0xa81f1c);
  }
  elipse(cx, cy, 3.02, 0.88, -0.19, 0xc02a20, 24);
  elipse(cx, cy, 2.72, 0.69, -0.2, 0xe9a92c, 22);
  aviso('frente', 11.45, 14.6, 4.46, 5.08, -0.212, 'FRUVAR', {fondo: 0xe9a92c, tinta: 0xc3201f});
  aviso('frente', 12.3, 13.95, 5.09, 5.28, -0.212, 'SUPERMERCADO', {fondo: 0xe9a92c, tinta: 0x3a2412});
  aviso('frente', 11.35, 13.7, 4.24, 4.44, -0.212, 'Del Campo A Su Mesa', {fondo: 0xe9a92c, tinta: 0x3a2412});
  elipse(10.78, 4.93, 0.26, 0.33, -0.216, 0xc9251f, 8);
  elipse(11.08, 4.93, 0.26, 0.33, -0.218, 0xd8392c, 8);
  hoja(10.93, 5.2, 0.28, 0.2, 0.06, -0.221, 0x3c7d35);
  hoja(10.5, 4.72, 0.75, -0.25, 0.1, -0.221, 0x3f7f4a);
  hoja(10.65, 4.56, 0.65, -0.05, 0.07, -0.223, 0x27566a);

  // Orange liquor sign at the right
  caja(18.4, 22.3, 3.85, 5.25, -0.1, 0, 'liso', 0x6b2a18);
  for (let i = 0; i < 6; i++)
    pano('frente', 18.45, 22.25, 3.9 + i * 0.217, 3.9 + (i + 1) * 0.217, -0.108, 'liso', [0xc98a35, 0xb8481f, 0xc9341f, 0xcf3a22, 0xd9882e, 0x8c4a20][i]);
  aviso('frente', 19.5, 22.2, 4.88, 5.14, -0.118, 'Licores', {fondo: 0xd9882e, tinta: 0x4a1a10});
  pano('frente', 18.5, 19.4, 4.75, 5.12, -0.118, 'liso', 0x1c1716);
  elipse(20.6, 4.4, 0.62, 0.26, -0.118, 0xf0ece4, 8);
  elipse(20.65, 4.47, 0.45, 0.15, -0.124, 0xc9341f, 8);
  hoja(20.15, 4.45, 0.2, 0.35, 0.06, -0.126, 0xf0ece4);
  hoja(20.75, 4.4, 0.15, 0.35, 0.06, -0.126, 0xf0ece4);

  // ---------- Ground floor, left shop ----------
  ventana('frente', 0.3, 2.4, 0.35, 3.35, F, {vidrio: 0x587069, marco: 0xd5d9d5, nx: 2, ny: 1});
  // Pharmacist poster
  pano('frente', 2.5, 5.1, 0.25, 3.4, F - 0.01, 'liso', 0x86a79a);
  for (let i = 0; i < 4; i++) pano('frente', 2.55, 5.05, 1.5 + i * 0.47, 1.83 + i * 0.47, F - 0.015, 'liso', i % 2 ? 0xa9bfb1 : 0x6f978d);
  cuad([2.7, 0.3, F - 0.02], [4.0, 0.3, F - 0.02], [3.8, 2.05, F - 0.02], [2.95, 2.05, F - 0.02], 'liso', 0xe6eaec);
  hoja(3.6, 1.75, 0.85, 0.75, 0.14, F - 0.024, 0xdfe5e8);
  elipse(3.38, 2.38, 0.22, 0.3, F - 0.024, 0xb98566, 8);
  elipse(3.36, 2.6, 0.24, 0.14, F - 0.028, 0x2a201b, 6);
  pano('frente', 4.35, 5.0, 0.85, 2.15, F - 0.03, 'liso', 0x2c6fb5);
  aviso('frente', 4.4, 4.95, 1.75, 2.05, F - 0.036, 'SOY', {fondo: 0xe8eef2, tinta: 0x1748b0});
  pano('frente', 4.42, 4.93, 1.0, 1.6, F - 0.036, 'liso', 0xcfe0ea);

  // Recessed entrance of Corratiendas
  ventana('frente', 5.25, 7.05, 0.05, 3.0, 1.78, {vidrio: OSC, marco: 0x59605e, nx: 2, ny: 1});
  caja(5.2, 7.1, 3.0, 3.5, F, 0.65, 'liso', 0xd8c63a);
  aviso('frente', 5.3, 7.0, 3.08, 3.42, F - 0.012, 'Bienvenidos', {fondo: 0xd8c63a, tinta: 0x24356f});
  caja(5.2, 5.28, 0, 3.0, F - 0.03, 0.6, 'metal', 0xc9cdca);
  caja(7.02, 7.1, 0, 3.0, F - 0.03, 0.6, 'metal', 0xc9cdca);

  // Family poster
  pano('frente', 7.2, 9.95, 0.25, 3.4, F - 0.01, 'liso', 0x8c8266);
  pano('frente', 7.2, 9.95, 2.7, 3.4, F - 0.014, 'liso', 0x6c7a5c);
  pano('frente', 7.2, 9.95, 0.25, 1.0, F - 0.014, 'liso', 0x5b4030);
  elipse(8.1, 1.65, 0.65, 0.75, F - 0.018, 0xe5dfd0, 8);
  elipse(9.0, 1.45, 0.75, 0.85, F - 0.02, 0x9fb1a0, 8);
  elipse(8.3, 2.78, 0.31, 0.36, F - 0.022, 0x3a241a, 8);
  elipse(8.32, 2.68, 0.23, 0.29, F - 0.026, 0xc68e6b, 8);
  elipse(9.0, 2.68, 0.34, 0.42, F - 0.024, 0x2b1d17, 8);
  elipse(8.98, 2.58, 0.26, 0.36, F - 0.028, 0xb67a58, 8);
  elipse(9.65, 1.95, 0.28, 0.65, F - 0.024, 0x573223, 8);
  elipse(9.6, 2.1, 0.17, 0.27, F - 0.028, 0xc08a69, 8);

  // ---------- Fruvar entrance ----------
  caja(9.98, 10.45, 0, 3.5, 0.25, F, 'liso', BLANCO);
  caja(14.2, 14.75, 0, 3.5, 0.25, F, 'liso', BLANCO);
  ventana('frente', 10.5, 14.15, 0.05, 2.9, 1.78, {vidrio: 0x1b2022, marco: 0x4b504d, nx: 4, ny: 1});
  caja(10.45, 14.2, 2.9, 3.5, F, 0.65, 'liso', 0x86bfd6);
  for (let i = 0; i < 8; i++)
    hoja(10.5 + i * 0.44, 2.95, 0.5, 0.18 + 0.12 * (i % 3), 0.07, F - 0.01, i % 2 ? 0x5b9a3a : 0x86b548);
  caja(10.45, 14.2, 2.84, 2.9, F, 0.7, 'metal', 0x6f7673);

  // ---------- Fruit mural ----------
  const z0 = F - 0.01;
  caja(14.75, 21.25, 0, 0.65, F - 0.04, F, 'ladrillo', 0x9a5a42);
  pano('frente', 14.8, 21.2, 0.65, 3.45, z0, 'liso', 0x7fb75a);
  pano('frente', 14.8, 21.2, 2.75, 3.45, z0 - 0.004, 'liso', 0x7ebce0);
  pano('frente', 14.8, 21.2, 2.5, 2.75, z0 - 0.004, 'liso', 0x4b86a0);
  for (let i = 0; i < 5; i++) elipse(15.6 + i * 1.2, 3.2 - 0.08 * (i % 2), 0.5, 0.09, z0 - 0.007, 0xe3eff4, 4);
  for (let i = 0; i < 6; i++) pano('frente', 14.8 + i * 1.06, 14.8 + (i + 1) * 1.06, 2.28, 2.5, z0 - 0.004, 'liso', i % 2 ? 0x9cc25a : 0x5d9a4c);
  for (let i = 0; i < 13; i++) {
    const x = 14.95 + i * 0.46;
    hoja(x, 0.75, 0.3 * (i % 3 - 1) + 0.12, 0.8 + 0.25 * (i % 2), 0.16, z0 - 0.009, i % 2 ? 0x3f8a35 : 0x9ccb4d);
  }
  hoja(15.05, 1.3, 0.35, 1.85, 0.2, z0 - 0.011, 0x4f9a3b);
  hoja(15.35, 1.2, 0.75, 1.5, 0.2, z0 - 0.013, 0x8fc34a);
  hoja(21.0, 0.9, -0.55, 1.9, 0.22, z0 - 0.011, 0x4f9a3b);
  hoja(20.85, 0.8, -0.05, 2.1, 0.13, z0 - 0.013, 0x79b545);
  const frutas = [[15.55, 1.1, 0.45, 0.38, 0xb9c95a], [16.5, 0.98, 0.4, 0.27, 0xe6c93a], [17.3, 1.1, 0.42, 0.3, 0xf0d84c],
    [18.1, 1.0, 0.38, 0.28, 0xe3b52f], [18.9, 1.12, 0.45, 0.36, 0x3f74ad], [19.75, 1.0, 0.4, 0.29, 0xefd04a], [20.4, 1.15, 0.36, 0.33, 0x9cbf45]];
  frutas.forEach((f, i) => elipse(f[0], f[1], f[2], f[3], z0 - 0.016 - 0.002 * (i % 2), f[4], 8));
  elipse(15.58, 1.08, 0.3, 0.25, z0 - 0.022, 0xe9e2a0, 8);
  elipse(15.6, 1.05, 0.13, 0.13, z0 - 0.026, 0x7a4a28, 6);
  aviso('frente', 16.15, 20.35, 1.55, 2.65, z0 - 0.026, 'FRUVAR', {fondo: 0x7fae62, tinta: 0xe9793a});

  // ---------- White service gate at the right ----------
  caja(21.25, 21.5, 0, 3.5, 0.3, F, 'liso', BLANCO);
  pano('frente', 21.55, 24.1, 0.05, 3.3, F - 0.01, 'metal', 0xcfd2cf);
  for (let i = 0; i < 17; i++) pano('frente', 21.6, 24.05, 0.2 + i * 0.18, 0.235 + i * 0.18, F - 0.016, 'metal', 0x9ba09d);
  for (let i = 0; i < 5; i++) caja(21.55 + i * 0.625, 21.61 + i * 0.625, 0, 3.32, F - 0.05, F, 'metal', 0xe6e8e5);
  caja(21.55, 24.11, 2.55, 2.62, F - 0.045, F, 'metal', 0xe6e8e5);
  pano('frente', 21.62, 22.16, 0.95, 1.95, F - 0.024, 'liso', 0x23282a);
  caja(24.3, W, 0, 3.5, 0.3, F, 'liso', BLANCO);

  // Kerb line under the shopfront
  caja(0, 5.2, 0, 0.22, F - 0.05, F, 'concreto', 0x8b8d87);
  caja(7.1, 9.98, 0, 0.22, F - 0.05, F, 'concreto', 0x8b8d87);

  // ---------- Back ----------
  for (let i = 0; i < 5; i++) {
    const x = 2 + i * 4.7;
    ventana('fondo', x, x + 1.8, 3.2, 4.1, B, {vidrio: 0x51636a, marco: 0x8a908d, nx: 3, ny: 1});
  }
  pano('fondo', 11.2, 13.4, 0.05, 2.6, B + 0.015, 'metal', 0x6d7673);
  for (let i = 0; i < 8; i++) pano('fondo', 11.25, 13.35, 0.3 + i * 0.29, 0.33 + i * 0.29, B + 0.022, 'metal', 0x4f5755);
}
