export const medidas = { ancho: 23.9, fondo: 25.8, alto: 17.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 23.9, F = 1.2, G = 1.9, H1 = 3.2, HR = 14.6, HP = 15.0;
  const BR = 0x9c5f4a, BR2 = 0x85493a, BR3 = 0xa86a54, SIDE = 0x9a6650;
  const STONE = 0xc9c1a6, STONE2 = 0xb8ae92, MARCO = 0x4b443b;
  const V = 0x8796a4, VC = 0xb4babd, VD = 0x4a5760, ROOF = 0x77716a;

  // ---------- upper massing ----------
  caja(0, W, H1, HR, F, 11.7, 'ladrillo', BR);
  caja(4.1, W, H1, HR, 11.7, 15.8, 'ladrillo', SIDE);
  caja(0, W, H1, HR, 15.8, 22.6, 'ladrillo', SIDE);
  caja(0, 8.0, H1, HR, 22.6, 25.7, 'ladrillo', SIDE);
  caja(14.9, W, H1, HR, 22.6, 25.55, 'ladrillo', SIDE);

  // ---------- ground floor (recessed, with entrance and garage voids) ----------
  caja(0, 12.3, 0, H1, G, 6, 'ladrillo', BR);
  caja(12.3, 16.6, 0, H1, 3.4, 6, 'ladrillo', BR2);
  caja(16.6, 17.4, 0, H1, G, 6, 'ladrillo', BR);
  caja(23.5, W, 0, H1, G, 6, 'ladrillo', BR);
  caja(0, W, 0, H1, 6, 11.7, 'ladrillo', SIDE);
  caja(4.1, W, 0, H1, 11.7, 15.8, 'ladrillo', SIDE);
  caja(0, W, 0, H1, 15.8, 22.6, 'ladrillo', SIDE);
  caja(0, 8.0, 0, H1, 22.6, 25.7, 'ladrillo', SIDE);
  caja(14.9, W, 0, H1, 22.6, 25.55, 'ladrillo', SIDE);

  // soffits
  const soffit = (x0, x1, z0, z1, c) =>
    cuad([x0, H1 - 0.01, z0], [x1, H1 - 0.01, z0], [x1, H1 - 0.01, z1], [x0, H1 - 0.01, z1], 'liso', c);
  soffit(0, W, F, G, 0x7d4a3b);
  soffit(12.3, 16.6, G, 3.4, 0x8d8272);
  soffit(17.4, 23.5, G, 6, 0x6b5a50);

  // ---------- roof surfaces and parapets ----------
  techo(0.2, W - 0.2, F + 0.2, 11.5, HR + 0.02, 'concreto', ROOF);
  techo(4.3, W - 0.2, 11.5, 15.8, HR + 0.02, 'concreto', ROOF);
  techo(0.2, W - 0.2, 15.8, 22.4, HR + 0.02, 'concreto', ROOF);
  techo(0.2, 7.8, 22.4, 25.5, HR + 0.02, 'concreto', ROOF);
  techo(15.1, W - 0.2, 22.4, 25.35, HR + 0.02, 'concreto', ROOF);
  const par = (x0, x1, z0, z1) => caja(x0, x1, HR, HP, z0, z1, 'ladrillo', BR2);
  par(0, W, F, F + 0.2);
  par(0, 0.2, F + 0.2, 11.7);
  par(0.2, 4.3, 11.5, 11.7);
  par(4.1, 4.3, 11.7, 15.8);
  par(0, 4.3, 15.8, 16.0);
  par(0, 0.2, 16.0, 25.7);
  par(W - 0.2, W, F + 0.2, 25.55);
  par(0.2, 8.0, 25.5, 25.7);
  par(7.8, 8.0, 22.6, 25.5);
  par(7.8, 15.1, 22.4, 22.6);
  par(14.9, 15.1, 22.6, 25.55);
  par(15.1, W - 0.2, 25.35, 25.55);

  // ---------- front brick courses: base, band and cornice ----------
  caja(0, W, H1, H1 + 0.28, F - 0.05, F, 'ladrillo', BR2);
  const tramos = [[0, 9.0], [14.9, W]];
  for (const [a, b] of tramos) {
    caja(a, b, 11.62, 11.72, F - 0.08, F, 'ladrillo', BR2);
    caja(a, b, 11.72, 11.84, F - 0.14, F, 'liso', 0x9b8468);
    caja(a, b, 11.84, 11.94, F - 0.07, F, 'ladrillo', BR2);
    caja(a, b, 14.42, 14.5, F - 0.05, F, 'ladrillo', BR2);
    caja(a, b, 14.64, 14.78, F - 0.12, F, 'ladrillo', BR2);
    caja(a, b, 14.9, 15.04, F - 0.16, F + 0.22, 'ladrillo', 0x7b4335);
    const n = Math.floor((b - a) / 0.3);
    for (let i = 0; i < n; i++) {
      const x = a + 0.08 + i * 0.3;
      caja(x, x + 0.14, 14.5, 14.64, F - 0.1, F, 'ladrillo', BR3);
    }
  }

  // ---------- typical window: brick surround, side strips of small panes ----------
  // tiras: 'ambas' | 'izq' | 'der'
  function hueco(a0, a1, y0, y1, p, tiras, vid) {
    const m = 0.14, s = 0.07;
    caja(a0 - m, a0, y0, y1, p - s, p, 'ladrillo', BR2);
    caja(a1, a1 + m, y0, y1, p - s, p, 'ladrillo', BR2);
    caja(a0 - m, a1 + m, y1, y1 + 0.18, p - s, p, 'ladrillo', BR2);
    caja(a0 - m - 0.08, a1 + m + 0.08, y0 - 0.17, y0, p - 0.13, p, 'ladrillo', BR2);
    const t = 0.32;
    let b0 = a0, b1 = a1;
    const o = { vidrio: VC, marco: MARCO, grosor: 0.045, saliente: 0.04, nx: 1, ny: 4 };
    if (tiras !== 'der') { ventana('frente', a0, a0 + t, y0, y1, p, o); b0 = a0 + t; }
    if (tiras !== 'izq') { ventana('frente', a1 - t, a1, y0, y1, p, o); b1 = a1 - t; }
    ventana('frente', b0, b1, y0, y1, p, { vidrio: vid, marco: MARCO, grosor: 0.055, saliente: 0.05 });
  }
  const espejo = { ambas: 'ambas', izq: 'der', der: 'izq' };
  function par2(a0, a1, y0, y1, tiras, v1, v2) {
    hueco(a0, a1, y0, y1, F, tiras, v1);
    hueco(W - a1, W - a0, y0, y1, F, espejo[tiras], v2);
  }
  const pisos = [[4.2, 5.95, VC, VC], [6.9, 8.65, V, V], [9.6, 11.3, V, VC]];
  for (const [y0, y1, v1, v2] of pisos) {
    par2(0.55, 2.7, y0, y1, 'ambas', v1, v2);
    par2(4.75, 5.95, y0 + 0.45, y1, 'izq', v1, v2);
    par2(6.4, 8.5, y0, y1, 'ambas', v1, v2);
  }
  // fifth floor: wide window with a narrower one right beside it
  par2(0.5, 2.5, 12.3, 13.95, 'ambas', VC, V);
  par2(2.88, 4.0, 12.3, 13.95, 'der', V, V);
  par2(6.1, 7.9, 12.3, 13.95, 'ambas', V, V);

  // ---------- central bay: curved stone balconies ----------
  const C = 11.95, R = 2.35, N = 12;
  function curva(y0, y1) {
    const pts = [];
    for (let i = 0; i <= N; i++) {
      const u = -1 + 2 * i / N;
      pts.push([C + u * R, F - 0.22 - 0.78 * (1 - u * u)]);
    }
    for (let i = 0; i < N; i++) {
      const [xa, za] = pts[i], [xb, zb] = pts[i + 1];
      const ym = (y0 + y1) / 2;
      const c1 = i % 3 === 0 ? 0xc2b897 : (i % 3 === 1 ? STONE : 0xd0c9b2);
      const c2 = i % 3 === 1 ? 0xc4b48c : (i % 3 === 2 ? STONE : 0xcdc6b0);
      cuad([xa, y0, za], [xb, y0, zb], [xb, ym, zb], [xa, ym, za], 'concreto', c1);
      cuad([xa, ym, za], [xb, ym, zb], [xb, y1, zb], [xa, y1, za], 'concreto', c2);
      cuad([xa, y1, za], [xb, y1, zb], [xb, y1, F], [xa, y1, F], 'concreto', STONE2);
      cuad([xa, y0, za], [xb, y0, zb], [xb, y0, F], [xa, y0, F], 'liso', 0x94584a);
    }
    for (const x of [C - R, C + R])
      cuad([x, y0, F - 0.22], [x, y0, F], [x, y1, F], [x, y1, F - 0.22], 'concreto', STONE2);
  }
  curva(3.3, 4.45);
  curva(6.05, 7.2);
  curva(8.75, 9.9);
  curva(11.45, 12.55);
  curva(14.1, 15.0);

  // low slot windows under each balcony
  function ranura(a0, a1, y0, y1, lado) {
    caja(a0 - 0.12, a1 + 0.12, y0 - 0.15, y0, F - 0.12, F, 'ladrillo', BR2);
    caja(a0 - 0.12, a0, y0, y1, F - 0.06, F, 'ladrillo', BR2);
    caja(a1, a1 + 0.12, y0, y1, F - 0.06, F, 'ladrillo', BR2);
    const c = lado ? a1 - 0.35 : a0 + 0.35;
    const o = { vidrio: VD, marco: MARCO, grosor: 0.045, saliente: 0.04 };
    ventana('frente', a0, c, y0, y1, F, o);
    ventana('frente', c, a1, y0, y1, F, o);
  }
  for (const y of [5.2, 7.9, 10.6]) {
    ranura(9.95, 11.5, y, y + 0.62, false);
    ranura(12.4, 13.95, y, y + 0.62, true);
  }
  ranura(9.85, 11.7, 12.8, 13.9, false);
  ranura(12.2, 14.05, 12.8, 13.9, true);

  // chimneys flanking the bay, with corbelled caps
  for (const x of [8.1, 14.8]) {
    caja(x, x + 1.0, 14.3, 16.45, F - 0.1, F + 0.9, 'ladrillo', BR);
    caja(x - 0.06, x + 1.06, 15.75, 15.87, F - 0.16, F + 0.96, 'ladrillo', BR2);
    caja(x - 0.07, x + 1.07, 16.4, 16.56, F - 0.17, F + 0.97, 'ladrillo', BR2);
    caja(x - 0.14, x + 1.14, 16.56, 16.76, F - 0.24, F + 1.04, 'ladrillo', BR3);
    caja(x - 0.05, x + 1.05, 16.76, 16.95, F - 0.15, F + 0.95, 'ladrillo', BR2);
  }

  // ---------- ground floor details ----------
  hueco(1.3, 3.75, 1.65, 2.98, G, 'ambas', 0x74879a);
  hueco(5.9, 8.3, 1.65, 2.98, G, 'ambas', 0x74879a);
  hueco(10.55, 11.6, 1.6, 2.98, G, 'izq', VD);
  aviso('frente', 8.6, 10.3, 2.42, 2.8, G - 0.03, 'CEIBAS II', { fondo: 0x96604b, tinta: 0x1c1a1a });
  caja(9.35, 9.5, 1.75, 2.02, G - 0.07, G, 'metal', 0x222222); // intercom
  caja(9.3, 9.55, 2.9, 3.08, G - 0.2, G, 'metal', 0x3a3a3a);   // lamp
  // stepped brick corbel under the overhang
  caja(4.45, 5.15, 2.98, H1, F + 0.1, G, 'ladrillo', BR2);
  caja(4.55, 5.05, 2.76, 2.98, F + 0.35, G, 'ladrillo', BR2);
  // plinth
  caja(0, 12.3, 0, 0.35, G - 0.06, G, 'ladrillo', BR2);

  // entrance: steps, landing, glazed doors
  for (let i = 0; i < 4; i++)
    caja(12.3, 16.6, i * 0.18, (i + 1) * 0.18, 0.9 + i * 0.36, 3.4, 'ladrillo', i % 2 ? 0x8f5848 : 0x9a6351);
  caja(12.0, 12.3, 0, 1.15, 0.9, G, 'ladrillo', BR2);
  baranda('der', 0.95, 1.85, 1.15, 12.15, { alto: 0.55, color: 0x2a2624, cada: 0.45 });
  caja(16.6, 16.85, 0, 0.95, 0.9, G, 'ladrillo', BR2);
  ventana('frente', 12.6, 13.5, 0.72, 2.6, 3.4, { vidrio: VD, marco: 0x2e2a27 });
  ventana('frente', 13.5, 15.4, 0.72, 2.6, 3.4, { vidrio: 0x3d484f, marco: 0x2e2a27, nx: 2 });
  ventana('frente', 15.4, 16.3, 0.72, 2.6, 3.4, { vidrio: VD, marco: 0x2e2a27 });
  caja(12.5, 16.4, 2.62, 2.95, 3.28, 3.4, 'liso', 0x3a2a25);

  // garage: deep opening with slatted door
  pano('frente', 17.5, 23.4, 0, 2.75, 5.97, 'metal', 0x4b423d);
  for (let i = 1; i < 9; i++)
    caja(17.5, 23.4, i * 0.3, i * 0.3 + 0.05, 5.92, 5.97, 'metal', 0x352f2c);
  caja(20.4, 20.55, 0, 2.75, 5.9, 5.97, 'metal', 0x2c2725);
  caja(17.4, 23.5, 2.85, H1, G, G + 0.25, 'ladrillo', BR2);
  // globe-type lamps on the overhang
  for (const x of [12.6, 17.0]) caja(x - 0.12, x + 0.12, 2.95, H1, F + 0.2, F + 0.44, 'liso', 0xe8e6dc);

  // ---------- rooftop: glazed terrace room on the right wing, service core ----------
  caja(16.4, 23.5, HR, 16.35, 2.3, 9.5, 'liso', 0x8b7a6c);
  caja(16.2, 23.7, 16.35, 16.52, 1.9, 9.8, 'metal', 0x3d3936);
  ventana('frente', 16.55, 23.35, 15.0, 16.25, 2.3, { vidrio: V, marco: 0x45403b, nx: 7 });
  ventana('izq', 2.5, 9.3, 15.0, 16.25, 16.4, { vidrio: V, marco: 0x45403b, nx: 5 });
  ventana('der', 2.5, 9.3, 15.0, 16.25, 23.5, { vidrio: V, marco: 0x45403b, nx: 5 });
  caja(9.6, 14.0, HR, 16.9, 12.5, 17.0, 'ladrillo', SIDE);
  caja(9.5, 14.1, 16.9, 17.05, 12.4, 17.1, 'concreto', 0x8a857c);
  pano('fondo', 11.2, 12.1, HR, 16.6, 17.02, 'metal', 0x55504a);
  caja(3.0, 4.2, HR, 14.95, 6.0, 7.2, 'metal', 0x8b9298);

  // ---------- rear facade and light-well windows ----------
  const oB = { vidrio: V, marco: MARCO, nx: 2 };
  const bases = [1.0, 4.2, 6.9, 9.6, 12.3];
  for (const y of bases) {
    const y1 = y + 1.5;
    const trasera = (a0, a1, p) => {
      ventana('fondo', a0, a1, y, y1, p, oB);
      caja(a0 - 0.1, a1 + 0.1, y - 0.12, y, p, p + 0.05, 'ladrillo', BR2);
    };
    trasera(1.0, 3.2, 25.7);
    trasera(4.8, 7.0, 25.7);
    trasera(16.0, 18.2, 25.55);
    trasera(20.4, 22.6, 25.55);
    trasera(9.0, 10.6, 22.6);
    trasera(12.3, 13.9, 22.6);
    ventana('izq', 12.8, 14.6, y, y1, 4.1, oB);
    ventana('fondo', 1.4, 2.7, y, y1, 11.7, oB);
    ventana('frente', 1.4, 2.7, y, y1, 15.8, oB);
    ventana('der', 23.4, 24.8, y, y1, 8.0, oB);
    ventana('izq', 23.4, 24.8, y, y1, 14.9, oB);
  }
}
