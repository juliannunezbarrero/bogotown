export const medidas = { ancho: 23.2, fondo: 14.1, alto: 15.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BE = 0xb5a87c, BE2 = 0x9a8d64, BR = 0x9c5f45, CR = 0xc9bd9c;
  const DK = 0x23262a, GL = 0x36424a, GL2 = 0x6f7f86, GR = 0x7d7a74, ROOF = 0x8a857c;
  const Y0 = 2.75, YB = 11.3, YT = 14.1, YP = 14.5;
  const sills = [4.05, 6.65, 9.25, 11.85];
  const H = 1.65;
  const XR0 = 22.1, XR1 = 22.95, ZR0 = 1.5, ZR1 = 12.2;

  // ---------- Recessed ground floor ----------
  caja(5.9, 17.9, 0, Y0, 1.7, 13.9, 'concreto', 0x8b8371);
  caja(1.7, 5.9, 0, Y0, 2.2, 11.6, 'ladrillo', BR);
  caja(0.4, 1.7, 0, Y0, 7.4, 11.6, 'ladrillo', BR);
  caja(17.9, 21.9, 0, Y0, 2.4, 12.1, 'ladrillo', BR);
  // columns
  for (const x of [5.5, 8.6, 11.7, 14.8, 17.95]) caja(x, x + 0.35, 0, Y0, 0.25, 0.65, 'concreto', BE2);
  caja(1.5, 1.85, 0, Y0, 1.1, 1.45, 'concreto', CR);
  caja(21.65, 22.0, 0, Y0, 1.6, 1.95, 'concreto', CR);
  // ground openings
  ventana('frente', 6.3, 8.4, 0.9, 2.4, 1.7, {vidrio: GL, marco: DK, nx: 3});
  ventana('frente', 9.2, 10.8, 0.9, 2.4, 1.7, {vidrio: GL, marco: DK, nx: 2});
  ventana('frente', 11.3, 12.9, 0.05, 2.4, 1.7, {vidrio: GL, marco: DK, nx: 2, ny: 2});
  ventana('frente', 13.6, 15.2, 0.9, 2.4, 1.7, {vidrio: GL, marco: DK, nx: 2});
  ventana('frente', 15.7, 17.5, 0.9, 2.4, 1.7, {vidrio: GL, marco: DK, nx: 3});
  ventana('frente', 2.5, 4.9, 1.2, 2.4, 2.2, {vidrio: GL, marco: DK, nx: 3});
  ventana('frente', 18.8, 21.2, 1.2, 2.4, 2.4, {vidrio: GL, marco: DK, nx: 3});

  // ---------- Upper volumes ----------
  caja(5.4, 18.4, Y0, YB, 0.1, 1.5, 'concreto', BE);
  caja(5.4, 18.4, YB, YT, 0.1, 1.5, 'ladrillo', BR);
  caja(5.4, 18.1, Y0, YT, 1.5, 14.0, 'ladrillo', BR);
  caja(1.4, 5.4, Y0, YT, 1.0, 11.7, 'ladrillo', BR);
  caja(0.2, 1.4, Y0, YT, 7.1, 11.7, 'ladrillo', BR);
  caja(18.1, 22.0, Y0, YT, ZR0, ZR1, 'ladrillo', BR);

  // pale slab edge under the brick wings
  caja(1.4, 5.4, Y0 - 0.02, Y0 + 0.16, 0.96, 1.2, 'concreto', CR);
  caja(18.4, 22.0, Y0 - 0.02, Y0 + 0.16, 1.46, 1.7, 'concreto', CR);

  // horizontal joints of the painted facade
  for (let y = Y0 + 0.4; y < YB - 0.1; y += 0.65) pano('frente', 5.4, 18.4, y, y + 0.02, 0.09, 'liso', BE2);
  pano('frente', 5.4, 18.4, Y0, Y0 + 0.1, 0.085, 'liso', 0x857a58);

  // ---------- Oblique right side ----------
  const L = Math.hypot(XR1 - XR0, ZR1 - ZR0);
  const nX = (ZR1 - ZR0) / L, nZ = -(XR1 - XR0) / L;
  const P = (t, y, o) => [XR0 + (XR1 - XR0) * t + nX * o, y, ZR0 + (ZR1 - ZR0) * t + nZ * o];
  const obl = (t0, t1, y0, y1, o, m, c) => cuad(P(t0, y0, o), P(t1, y0, o), P(t1, y1, o), P(t0, y1, o), m, c);
  obl(0, 1, Y0, YP, 0, 'ladrillo', BR);
  cuad([22.0, Y0, ZR0], [XR0, Y0, ZR0], [XR0, YP, ZR0], [22.0, YP, ZR0], 'ladrillo', BR);
  cuad([22.0, Y0, ZR1], [XR1, Y0, ZR1], [XR1, YP, ZR1], [22.0, YP, ZR1], 'ladrillo', BR);
  cuad([22.0, YT, ZR0], [XR0, YT, ZR0], [XR1, YT, ZR1], [22.0, YT, ZR1], 'concreto', ROOF);
  cuad([22.0, Y0, ZR0], [XR0, Y0, ZR0], [XR1, Y0, ZR1], [22.0, Y0, ZR1], 'concreto', CR);
  obl(0, 1, Y0, Y0 + 0.16, 0.02, 'concreto', CR);
  // broad windows with cream lintel bands
  for (const s of sills) {
    for (const [a, b] of [[0.2, 0.52], [0.6, 0.92]]) {
      obl(a, b, s + H, s + H + 0.5, 0.02, 'concreto', CR);
      obl(a, b, s, s + H, 0.03, 'metal', DK);
      const n = 3, w = (b - a) / n;
      for (let i = 0; i < n; i++) obl(a + i * w + 0.006, a + (i + 1) * w - 0.006, s + 0.07, s + H - 0.07, 0.055, 'vidrio', GL2);
    }
  }

  // ---------- Main facade windows ----------
  sills.forEach((s, f) => {
    const o = {vidrio: GL, marco: DK, grosor: 0.06};
    const slots = [
      [5.55, 6.55, 2], [8.3, 8.9, 1], [9.8, 10.45, 1],
      [12.35, 13.0, 1], [13.85, 14.5, 1]
    ];
    slots.push(f < 2 ? [17.2, 18.1, 2] : f === 2 ? [16.4, 18.0, 3] : [15.9, 17.1, 2]);
    for (const [a, b, nx] of slots) {
      ventana('frente', a, b, s, s + H, 0.1, {...o, nx, ny: 2});
      caja(a - 0.05, b + 0.05, s - 0.08, s, 0.02, 0.12, 'concreto', BE2);
    }
    // left brick wing
    ventana('frente', 4.4, 5.1, s, s + H, 1.0, {...o, vidrio: GL2, ny: 2});
    ventana('frente', 2.0, 2.7, s, s + H, 1.0, {...o, ny: 2});
    // left side
    ventana('izq', 2.6, 3.4, s, s + H, 1.4, {...o, ny: 2});
    ventana('izq', 8.4, 10.4, s, s + H, 0.2, {...o, nx: 3});
    // rear
    for (const x of [6.3, 9.3, 12.3, 15.3]) ventana('fondo', x, x + 1.8, s, s + H, 14.0, {...o, nx: 2});
    ventana('fondo', 2.0, 3.8, s, s + H, 11.7, {...o, nx: 2});
    ventana('fondo', 19.4, 21.2, s, s + H, 12.2, {...o, nx: 2});
  });
  // right brick wing: mostly blank, small top window
  ventana('frente', 18.8, 19.5, sills[3], sills[3] + H, ZR0, {vidrio: GL2, marco: DK, ny: 2});
  // rear ground floor
  for (const x of [6.8, 9.6, 14.6]) ventana('fondo', x, x + 1.6, 1.0, 2.3, 13.9, {vidrio: GL, marco: DK, nx: 2});
  ventana('fondo', 12.2, 13.3, 0.05, 2.3, 13.9, {vidrio: GL, marco: DK});

  // ---------- Roof ----------
  const T = 0.2;
  const muro = (x0, x1, z0, z1) => {
    caja(x0, x1, YT, YP, z0, z1, 'ladrillo', BR);
    caja(x0, x1, YP, YP + 0.08, z0, z1, 'concreto', GR);
  };
  muro(5.4, 18.4, 0.1, 0.1 + T);
  muro(5.4, 5.4 + T, 0.3, 1.0);
  muro(18.2, 18.4, 0.3, 1.5);
  muro(1.4, 5.6, 1.0, 1.0 + T);
  muro(1.4, 1.4 + T, 1.2, 7.1);
  muro(0.2, 1.6, 7.1, 7.1 + T);
  muro(0.2, 0.2 + T, 7.3, 11.7);
  muro(0.4, 5.4, 11.7 - T, 11.7);
  muro(5.4, 5.4 + T, 11.5, 14.0);
  muro(5.6, 18.1, 14.0 - T, 14.0);
  muro(18.1 - T, 18.1, 12.0, 13.8);
  muro(18.1, 22.0, ZR1 - T, ZR1);
  muro(18.2, 22.0, ZR0, ZR0 + T);
  cuad([21.9, YP + 0.04, ZR0], [XR0, YP + 0.04, ZR0], [XR1, YP + 0.04, ZR1], [XR1 - 0.2, YP + 0.04, ZR1], 'concreto', GR);
  cuad([21.9, YT, ZR0], [XR1 - 0.2, YT, ZR1], [XR1 - 0.2, YP + 0.04, ZR1], [21.9, YP + 0.04, ZR0], 'ladrillo', BR);
  techo(5.6, 17.9, 0.3, 13.8, YT + 0.02, 'concreto', ROOF);
  techo(1.6, 5.6, 1.2, 11.5, YT + 0.02, 'concreto', ROOF);
  techo(0.4, 1.6, 7.3, 11.5, YT + 0.02, 'concreto', ROOF);
  techo(17.9, 22.0, 1.7, 12.0, YT + 0.02, 'concreto', ROOF);
  // low stair head, set back out of street view
  caja(10.2, 13.2, YT, 15.6, 7.6, 10.8, 'ladrillo', BR);
  caja(10.1, 13.3, 15.6, 15.7, 7.5, 10.9, 'concreto', GR);
  pano('fondo', 11.2, 12.1, YT + 0.05, 15.5, 10.82, 'metal', DK);
}
