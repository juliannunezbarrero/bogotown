export const medidas = { ancho: 19.3, fondo: 31.1, alto: 7.8 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ROJO = 0xb3222b, ROJO_OSC = 0x7d161d, AZUL = 0x2c3b50, AZUL_OSC = 0x1f2b3c;
  const CREMA = 0xd3cdbd, GRIS = 0xb4b6b6, OSC = 0x25282b, BLANCO = 0xf1f1ef;
  const VERDE = 0xa6bcb7, VERDE2 = 0x9ab2ae, JUNTA = 0x7b8f8c, CUBIERTA = 0x8a8b88;

  // ===== Main volumes =====
  caja(0.2, 11.1, 0, 6.6, 1.6, 14, 'liso', CREMA);
  caja(0.2, 11.1, 0, 5.0, 14, 22.35, 'liso', CREMA);
  caja(0.2, 6.9, 0, 4.0, 22.35, 31.0, 'liso', CREMA);
  techo(0.3, 11.0, 3.1, 13.9, 6.62, 'concreto', CUBIERTA);
  techo(0.3, 11.0, 14.1, 22.25, 5.02, 'concreto', CUBIERTA);
  techo(0.3, 6.8, 22.45, 30.9, 4.02, 'concreto', CUBIERTA);
  // roof parapets
  caja(0.2, 0.35, 6.6, 6.85, 1.6, 14, 'liso', CREMA);
  caja(10.95, 11.1, 6.6, 6.85, 3, 14, 'liso', CREMA);
  caja(0.2, 11.1, 6.6, 6.85, 13.85, 14, 'liso', CREMA);
  // rooftop equipment
  caja(3, 4.6, 6.6, 7.4, 8, 9.4, 'metal', 0xa3a7a8);
  caja(6.2, 7.1, 6.6, 7.3, 9.5, 10.4, 'metal', 0x989c9d);

  // ===== Left wing: frosted glass screen =====
  caja(0.05, 7.65, 2.9, 7.05, 0.38, 1.6, 'liso', 0x93a7a3);
  const nP = 7, xa = 0.08, xb = 7.62, w = (xb - xa) / nP;
  for (let i = 0; i < nP; i++) {
    const a = xa + i * w;
    pano('frente', a, a + w, 2.95, 5.2, 0.36, 'vidrio', i % 2 ? VERDE : VERDE2);
    pano('frente', a, a + w, 5.2, 7.0, 0.36, 'vidrio', i % 2 ? VERDE2 : VERDE);
  }
  for (let i = 0; i <= nP; i++) {
    const x = Math.min(Math.max(xa + i * w, 0.08), 7.6);
    caja(x - 0.015, x + 0.015, 2.92, 7.05, 0.33, 0.39, 'metal', JUNTA);
  }
  caja(0.05, 7.65, 5.18, 5.22, 0.33, 0.39, 'metal', JUNTA);
  caja(0.05, 7.65, 7.0, 7.1, 0.32, 1.6, 'metal', 0x8b9b99);
  caja(0.05, 7.65, 2.84, 2.95, 0.32, 1.6, 'metal', 0x59615f);

  // ground floor: recessed dark glazing with wavy bars
  caja(0.05, 0.4, 0, 2.86, 0.45, 1.6, 'liso', 0xc9cbc8);
  caja(0.4, 7.65, 0, 0.45, 0.95, 1.6, 'concreto', 0x55504b);
  rejilla(0.4, 7.65, 0.45, 2.84, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 1.0, { vidrio: 0x28343a, marco: 0x33383a, grosor: 0.06, nx: 2, ny: 1 });
  }, { margenX: 0, margenY: 0 });
  pano('frente', 0.4, 7.65, 0.45, 2.86, 1.3, 'liso', OSC);
  for (let i = 0; i < 15; i++) {
    const cx = 0.75 + i * 0.465, dir = i % 2 ? 1 : -1, n = 8, h = 2.44 / n;
    for (let k = 0; k < n; k++) {
      const u = cx + dir * 0.13 * Math.sin(k / n * Math.PI * 2);
      const v = cx + dir * 0.13 * Math.sin((k + 1) / n * Math.PI * 2);
      const y = 0.42 + k * h;
      cuad([u - 0.02, y, 0.92], [u + 0.02, y, 0.92], [v + 0.02, y + h, 0.92], [v - 0.02, y + h, 0.92], 'metal', 0x9ca4a3);
    }
  }

  // ===== Red entrance portal =====
  caja(7.65, 11.1, 4.1, 7.4, 0, 3.0, 'liso', ROJO);
  caja(7.65, 8.1, 0.15, 4.1, 0, 1.65, 'liso', ROJO);
  caja(10.7, 11.1, 0.15, 4.1, 0, 1.65, 'liso', ROJO);
  caja(7.65, 8.1, 0, 0.15, 0, 1.65, 'liso', OSC);
  caja(10.7, 11.1, 0, 0.15, 0, 1.65, 'liso', OSC);
  caja(7.65, 11.1, 7.4, 7.45, 0, 3.0, 'metal', ROJO_OSC);
  // cladding joints
  for (const y of [4.75, 6.95]) caja(7.65, 11.1, y, y + 0.02, -0.01, 0.01, 'liso', ROJO_OSC);
  for (const x of [8.1, 10.7]) caja(x - 0.01, x + 0.01, 4.1, 7.4, -0.01, 0.01, 'liso', ROJO_OSC);
  for (const y of [1.4, 2.75]) {
    caja(7.65, 8.1, y, y + 0.02, -0.01, 0.01, 'liso', ROJO_OSC);
    caja(10.7, 11.1, y, y + 0.02, -0.01, 0.01, 'liso', ROJO_OSC);
  }
  for (const y of [4.1, 5.75]) pano('der', 0, 3.0, y, y + 0.025, 11.11, 'liso', ROJO_OSC);
  pano('der', 1.5, 1.525, 4.1, 7.4, 11.11, 'liso', ROJO_OSC);
  // recessed glazed entrance
  caja(8.1, 10.7, 0, 0.05, 0.05, 1.6, 'concreto', 0x77736d);
  ventana('frente', 8.1, 10.7, 3.0, 4.1, 1.5, { vidrio: 0x74827f, marco: 0x8b9190, nx: 2 });
  ventana('frente', 8.1, 8.75, 0.05, 3.0, 1.5, { vidrio: 0x46545a, marco: 0x8b9190 });
  ventana('frente', 8.75, 10.05, 0.05, 3.0, 1.5, { vidrio: 0x2a3337, marco: 0x5d6363, nx: 2 });
  ventana('frente', 10.05, 10.7, 0.05, 3.0, 1.5, { vidrio: 0x46545a, marco: 0x8b9190 });
  pano('frente', 8.1, 10.7, 0.05, 4.1, 1.57, 'liso', OSC);
  for (const x of [9.3, 9.46]) caja(x, x + 0.04, 0.9, 1.7, 1.38, 1.52, 'metal', 0xc8cccc);

  // Randys logo: raised irregular white plate, swoosh and lettering
  const poli = (pts, z, col) => {
    let cx = 0, cy = 0;
    for (const p of pts) { cx += p[0]; cy += p[1]; }
    cx /= pts.length; cy /= pts.length;
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i], b = pts[(i + 1) % pts.length];
      cuad([cx, cy, z], [a[0], a[1], z], [b[0], b[1], z], [cx, cy, z], 'liso', col);
    }
  };
  caja(8.3, 10.5, 5.25, 6.05, -0.07, 0, 'liso', 0xd9d9d6);
  poli([[7.95, 5.3], [8.35, 5.05], [9.1, 4.98], [9.6, 5.12], [10.4, 5.05], [10.82, 5.3], [10.85, 5.85], [10.65, 6.25], [9.6, 6.42], [8.7, 6.4], [8.05, 6.05]], -0.08, BLANCO);
  const onda = (dy, g, z, col) => {
    const p = [[7.95, 6.5], [8.35, 6.52], [8.75, 6.36], [9.15, 6.38], [9.5, 6.55], [9.85, 6.32]];
    for (let i = 0; i < p.length - 1; i++) {
      const a = p[i], b = p[i + 1];
      cuad([a[0], a[1] + dy - g, z], [b[0], b[1] + dy - g, z], [b[0], b[1] + dy, z], [a[0], a[1] + dy, z], 'liso', col);
    }
  };
  onda(0.14, 0.42, -0.085, BLANCO);
  onda(0.08, 0.11, -0.095, 0xc62430);
  onda(-0.03, 0.17, -0.095, 0x27387f);
  aviso('frente', 8.1, 10.7, 5.2, 5.93, -0.1, 'Randys', { fondo: BLANCO, tinta: 0xc4202c });
  aviso('frente', 8.75, 10.55, 5.95, 6.17, -0.1, 'Hamburguesas & Steaks', { fondo: BLANCO, tinta: 0x27387f });

  // floodlights on the top edge
  for (const x of [8.5, 10.2]) {
    caja(x - 0.02, x + 0.02, 7.4, 7.65, 0.05, 0.1, 'metal', 0x6a6d6e);
    caja(x - 0.17, x + 0.17, 7.6, 7.7, -0.2, 0.12, 'metal', 0x8d9192);
  }
  for (const x of [1.0, 4.4, 6.4]) {
    caja(x - 0.02, x + 0.02, 7.05, 7.27, 0.4, 0.45, 'metal', 0x4a4d4e);
    caja(x - 0.14, x + 0.14, 7.23, 7.31, 0.2, 0.47, 'metal', 0x4a4d4e);
  }
  // small light on the side of the portal
  caja(11.08, 11.2, 3.3, 3.5, 0.6, 0.95, 'liso', 0xd5d6d2);

  // ===== Right wing: low blue garage =====
  caja(11.1, 19.2, 2.75, 5.2, 1.35, 1.75, 'liso', AZUL);
  caja(11.1, 19.2, 5.2, 5.26, 1.33, 1.77, 'metal', AZUL_OSC);
  caja(11.1, 19.2, 2.7, 2.76, 1.34, 1.75, 'metal', AZUL_OSC);
  for (const x of [13.1, 15.15, 17.2]) caja(x - 0.008, x + 0.008, 2.76, 5.2, 1.34, 1.36, 'liso', AZUL_OSC);
  // tapering body following the lot
  cuad([19.2, 0, 1.75], [16.85, 0, 22.35], [16.85, 5.0, 22.35], [19.2, 5.0, 1.75], 'liso', GRIS);
  cuad([11.1, 5.0, 1.75], [19.2, 5.0, 1.75], [16.85, 5.0, 22.35], [11.1, 5.0, 22.35], 'concreto', CUBIERTA);
  caja(11.1, 16.85, 0, 5.0, 22.15, 22.35, 'liso', CREMA);
  // garage bay
  cuad([11.1, 2.75, 1.75], [19.2, 2.75, 1.75], [18.7, 2.75, 6], [11.1, 2.75, 6], 'liso', 0x55585a);
  cuad([11.1, 0.02, 1.4], [19.2, 0.02, 1.4], [18.7, 0.02, 6], [11.1, 0.02, 6], 'concreto', 0x6d6b67);
  pano('frente', 13.5, 18.7, 0, 2.75, 6, 'liso', 0x7b7b77);
  pano('frente', 14.6, 16.0, 0, 2.1, 5.98, 'liso', 0xc3c1b9);
  pano('frente', 16.5, 18.2, 0, 2.3, 5.98, 'liso', 0x3a3d3f);
  // grey service door beside the portal
  caja(11.1, 13.35, 0, 2.75, 2.1, 6, 'liso', 0x8d9294);
  caja(11.25, 12.55, 0, 2.35, 2.05, 2.12, 'metal', 0x687076);
  for (let i = 1; i < 9; i++) caja(11.25, 12.55, i * 0.26, i * 0.26 + 0.02, 2.03, 2.06, 'metal', 0x515a60);
  ventana('frente', 12.7, 13.2, 1.5, 2.3, 2.1, { vidrio: 0x3b464b, marco: 0xc2c5c4, grosor: 0.05 });
  // pillars
  caja(13.35, 13.7, 0, 2.75, 1.4, 1.9, 'liso', 0xd4d4cf);
  caja(18.8, 19.18, 0, 2.75, 1.38, 1.8, 'liso', 0xcfd0cd);
  // partly lowered dark shutter
  caja(13.7, 18.8, 1.95, 2.75, 1.65, 1.75, 'metal', 0x303336);
  for (let i = 0; i < 6; i++) caja(13.7, 18.8, 1.97 + i * 0.13, 2.0 + i * 0.13, 1.62, 1.66, 'metal', 0x4b4f52);
  // small upper structure behind the blue wing
  caja(11.1, 13.0, 4.95, 6.7, 8, 12, 'metal', 0xaeb1ae);
  ventana('frente', 11.4, 12.7, 5.6, 6.4, 8, { vidrio: 0x5c6b70, marco: 0xd0d2cf, nx: 3 });
  caja(11.1, 13.25, 6.7, 6.82, 7.7, 12.2, 'metal', 0x3c3e40);
  caja(14.2, 15.3, 4.95, 5.7, 12, 13, 'metal', 0xa0a4a5);

  // ===== Back =====
  rejilla(0.6, 6.5, 1.0, 3.2, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 31.0, { vidrio: 0x47555b, marco: 0xa5a8a6, nx: 2 });
  }, { margenX: 0.35, margenY: 0.3 });
  caja(8.6, 9.6, 0, 2.2, 22.33, 22.4, 'metal', 0x687076);
  rejilla(10.4, 16.4, 2.4, 4.2, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 22.35, { vidrio: 0x47555b, marco: 0xa5a8a6, nx: 2 });
  }, { margenX: 0.35, margenY: 0.3 });
}
