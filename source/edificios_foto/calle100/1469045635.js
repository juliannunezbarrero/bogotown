export const medidas = { ancho: 18.1, fondo: 24.9, alto: 20.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const B = 0xa8694a, B2 = 0x9a5d42, BL = 0xb27352, PINK = 0xb98a70;
  const DK = 0x2e2620, MAR = 0x3a2d24, CUR = 0xb4b9b6, GL = 0x6f7c84, ROOF = 0x8a8078, WOOD = 0x7a5a38;
  const L = 'ladrillo';

  // ---------- main tower ----------
  caja(4.4, 14.3, 0, 13.4, 1.6, 15.5, L, B);
  caja(4.4, 8.0, 0, 3.95, 0.9, 1.6, L, B);
  caja(10.2, 14.3, 0, 3.95, 0.9, 1.6, L, B);
  caja(4.4, 14.3, 3.95, 13.4, 0.9, 1.6, L, B);
  cuad([8.0, 3.94, 0.9], [10.2, 3.94, 0.9], [10.2, 3.94, 1.6], [8.0, 3.94, 1.6], 'liso', 0x4a382c);
  caja(3.8, 4.4, 0, 14.7, 2.0, 15.5, L, B);
  // rear volume
  caja(3.9, 14.3, 0, 15.6, 15.5, 24.9, L, B2);
  techo(4.1, 14.1, 15.5, 24.7, 15.62, 'concreto', ROOF);

  // ---------- side wings with terraces ----------
  caja(0, 3.8, 0, 5.0, 0.9, 15.5, L, B);
  caja(0, 3.8, 5.0, 5.6, 0.9, 1.1, L, B);
  caja(0, 0.2, 5.0, 5.6, 1.1, 15.5, L, B);
  caja(0.2, 3.8, 5.0, 5.6, 15.3, 15.5, L, B);
  techo(0.2, 3.8, 1.1, 15.3, 5.02, 'concreto', 0x9a8c80);
  baranda('frente', 0.2, 3.75, 5.6, 1.0, {alto: 0.85, vidrio: 0xa9b8b8, color: 0x77777a});
  caja(14.3, 18.1, 0, 5.0, 0.95, 15.5, L, B);
  caja(14.3, 18.1, 5.0, 5.6, 0.95, 1.15, L, B);
  caja(17.9, 18.1, 5.0, 5.6, 1.15, 15.5, L, B);
  caja(14.3, 17.9, 5.0, 5.6, 15.3, 15.5, L, B);
  techo(14.3, 17.9, 1.15, 15.3, 5.02, 'concreto', 0x9a8c80);

  // ---------- projecting brick bands ----------
  const XL = 4.75, XR = 13.2;
  const bands = [[3.95, 5.7], [7.1, 8.7], [10.1, 11.7], [13.1, 13.4]];
  for (const [y0, y1] of bands) {
    caja(XL, XR, y0, y1, 0, 0.9, L, BL);
    cuad([XL, y0 - 0.01, 0], [XR, y0 - 0.01, 0], [XR, y0 - 0.01, 0.9], [XL, y0 - 0.01, 0.9], 'liso', 0x55402f);
  }
  // terrace parapet
  caja(XL, XR, 13.4, 14.7, 0, 0.3, L, BL);
  caja(XL, XL + 0.25, 13.4, 14.7, 0.3, 0.7, L, BL);
  caja(XR - 0.25, XR, 13.4, 14.7, 0.3, 0.9, L, BL);

  // ribbon windows, with their real uneven rhythm
  const pisos = [
    [5.7, 11.4, [[4.85, 6.9], [6.9, 7.24], [7.46, 9.7], [9.72, 10.15], [10.17, 11.4]], true],
    [8.7, 12.35, [[4.85, 6.85], [6.85, 7.22], [7.24, 9.66], [9.68, 10.08], [10.1, 12.35]], false],
    [11.7, 11.42, [[4.85, 6.9], [6.9, 7.22], [7.48, 9.7], [9.72, 10.12], [10.14, 11.42]], true]
  ];
  for (const [y, xw, vs, wood] of pisos) {
    caja(XL, xw, y, y + 1.4, 0.1, 0.9, 'liso', MAR);
    for (let i = 0; i < vs.length; i++) {
      const v = vs[i];
      ventana('frente', v[0], v[1], y + 0.02, y + 1.38, 0.1, {vidrio: (i === 3 ? GL : CUR), marco: MAR, grosor: 0.05});
    }
    if (wood) pano('frente', 7.24, 7.46, y, y + 1.4, 0.07, 'liso', WOOD);
    ventana('izq', 0.18, 0.66, y + 0.05, y + 1.35, XL, {vidrio: CUR, marco: MAR, grosor: 0.05});
    // oblique glazed return inside the corner notch
    cuad([xw, y, 0.12], [xw + 0.6, y, 0.9], [xw + 0.6, y + 1.4, 0.9], [xw, y + 1.4, 0.12], 'vidrio', GL);
    if (wood) ventana('frente', xw + 0.65, xw + 1.3, y + 0.05, y + 1.35, 0.9, {vidrio: GL, marco: MAR, grosor: 0.05});
  }

  // ---------- left chimney and right pillar ----------
  caja(4.3, 5.5, 0, 17.2, 0.7, 2.0, L, B);
  pano('frente', 4.55, 5.25, 16.6, 16.9, 0.68, 'liso', DK);
  caja(11.9, 14.3, 13.4, 18.2, 0.9, 2.4, L, B);
  pano('frente', 12.95, 13.45, 17.45, 17.85, 0.88, 'liso', DK);
  pano('frente', 13.55, 14.05, 17.45, 17.85, 0.88, 'liso', DK);
  caja(14.0, 14.3, 13.4, 15.7, 2.4, 2.9, L, B);

  // ---------- set-back top floor and sloped roof ----------
  techo(4.4, 14.0, 0.9, 2.9, 13.42, 'concreto', 0x9a7a68);
  caja(3.8, 14.3, 13.4, 15.7, 2.9, 5.6, L, B);
  caja(3.8, 14.3, 13.4, 18.6, 5.6, 15.5, L, B);
  ventana('frente', 5.7, 11.7, 13.5, 15.45, 2.9, {vidrio: GL, marco: MAR, nx: 5});
  caja(3.8, 14.3, 15.65, 15.9, 2.3, 2.9, L, 0x5e4234);
  cuad([3.8, 15.64, 2.3], [14.3, 15.64, 2.3], [14.3, 15.64, 2.9], [3.8, 15.64, 2.9], 'liso', 0x55402f);
  inclinado(3.8, 14.3, 15.9, 2.3, 18.6, 5.6, L, PINK);
  for (const x of [3.8, 14.3]) {
    cuad([x, 15.7, 2.3], [x, 15.7, 5.6], [x, 18.6, 5.6], [x, 15.9, 2.3], L, B);
  }
  // light tile course along the eave
  for (let i = 0; i < 24; i++) {
    const x = 5.6 + i * 0.26;
    pano('frente', x, x + 0.13, 15.7, 15.84, 2.28, 'liso', PINK);
  }
  // skylight in the slope
  const sky = (x0, x1, t0, t1, o, m, c) => inclinado(x0, x1,
    15.9 + 2.7 * t0 + 0.77 * o, 2.3 + 3.3 * t0 - 0.63 * o,
    15.9 + 2.7 * t1 + 0.77 * o, 2.3 + 3.3 * t1 - 0.63 * o, m, c);
  sky(5.0, 8.3, 0.42, 0.86, 0.03, 'metal', MAR);
  for (let i = 0; i < 3; i++) sky(5.08 + i * 1.07, 6.08 + i * 1.07, 0.45, 0.83, 0.05, 'vidrio', 0x7f929c);

  // flat roof, parapet lip, machine room and pipe
  techo(4.0, 14.1, 5.7, 15.3, 18.62, 'concreto', ROOF);
  caja(8.4, 12.2, 18.6, 19.8, 7.0, 10.5, L, B2);
  techo(8.5, 12.1, 7.1, 10.4, 19.82, 'concreto', ROOF);
  caja(7.8, 8.05, 18.6, 20.4, 7.4, 7.65, 'metal', 0x9a9a98);

  // round window on the right gable
  const cy = 15.0, cz = 3.5, r = 0.45, n = 12;
  for (let i = 0; i < n; i += 2) {
    const q = k => [14.32, cy + r * Math.sin(k * Math.PI * 2 / n), cz + r * Math.cos(k * Math.PI * 2 / n)];
    cuad([14.32, cy, cz], q(i), q(i + 1), q(i + 2), 'liso', DK);
  }

  // ---------- ground floor ----------
  const reja = (a0, a1, y0, y1, p, nx) => {
    ventana('frente', a0, a1, y0, y1, p, {vidrio: 0x9fa5a1, marco: MAR});
    const w = 0.025, z = p - 0.055;
    rejilla(a0 + 0.08, a1 - 0.08, y0 + 0.08, y1 - 0.08, nx, 2, (x0, x1, b0, b1) => {
      cuad([x0, b0, z], [x0 + w, b0, z], [x1, b1, z], [x1 - w, b1, z], 'liso', 0xd8d6cc);
      cuad([x1 - w, b0, z], [x1, b0, z], [x0 + w, b1, z], [x0, b1, z], 'liso', 0xd8d6cc);
    });
  };
  reja(0.8, 2.7, 2.55, 3.88, 0.9, 5);
  reja(5.0, 7.15, 2.55, 3.88, 0.9, 5);
  reja(10.8, 12.2, 2.55, 3.88, 0.9, 4);
  reja(15.0, 17.4, 2.55, 3.95, 0.95, 6);

  // recessed entrance
  ventana('frente', 8.35, 9.85, 1.7, 3.8, 1.6, {vidrio: 0x2c3033, marco: 0x2a1d14, nx: 2, ny: 3, grosor: 0.1});
  caja(8.0, 8.3, 1.7, 3.94, 1.3, 1.6, 'liso', 0x3b2a1e);
  caja(9.9, 10.2, 1.7, 3.94, 1.3, 1.6, 'liso', 0x3b2a1e);

  // half-buried garage opening
  pano('frente', 15.1, 17.8, 0, 0.9, 0.93, 'liso', 0x241f1c);
  caja(15.0, 17.9, 0.9, 1.05, 0.88, 0.95, 'concreto', 0x8a6a58);
  aviso('frente', 17.3, 17.7, 1.2, 1.45, 0.92, 'GARAJE', {fondo: 0xd6dc3a, tinta: 0x222222});

  // entrance stair
  caja(8.0, 10.2, 0, 1.7, 0.9, 1.6, L, 0x6e4638);
  for (let i = 0; i < 10; i++) {
    const z0 = -1.4 + i * 0.23, h = (i + 1) * 0.17;
    caja(7.6, 10.8, 0, h, z0, i === 9 ? 0.9 : z0 + 0.23, L, i % 2 ? 0x6e4638 : 0x7a4e3e);
    pano('frente', 7.6, 10.8, h - 0.04, h, z0 - 0.008, 'liso', 0x94705e);
  }
  for (const [a, b] of [[7.35, 7.6], [10.8, 11.05]]) {
    for (const x of [a, b]) cuad([x, 0, -1.42], [x, 0, 0.9], [x, 2.3, 0.9], [x, 0.5, -1.42], L, B);
    pano('frente', a, b, 0, 0.5, -1.42, L, B);
    inclinado(a, b, 0.5, -1.42, 2.3, 0.9, L, 0xb98468);
    const m = (a + b) / 2;
    for (let i = 0; i < 8; i++) {
      const z = -1.38 + i * 0.31, y = 0.5 + (z + 1.42) * 0.776;
      caja(m - 0.02, m + 0.02, y - 0.03, y + 0.72, z, z + 0.04, 'metal', DK);
    }
    cuad([m, 1.17, -1.4], [m, 2.95, 0.9], [m, 3.02, 0.9], [m, 1.24, -1.4], 'metal', DK);
    inclinado(m - 0.03, m + 0.03, 1.24, -1.4, 3.02, 0.9, 'metal', DK);
  }

  // name on the first band
  aviso('frente', 8.0, 10.1, 4.12, 4.48, -0.02, 'PROVENZAL', {fondo: BL, tinta: 0x1c1614});
  aviso('frente', 8.6, 9.4, 4.52, 4.76, -0.02, '22-30', {fondo: BL, tinta: 0x1c1614});
  pano('frente', 7.68, 7.73, 4.28, 4.5, -0.02, 'liso', 0x2a2220);
  pano('frente', 7.62, 7.79, 4.48, 4.52, -0.02, 'liso', 0x2a2220);
  pano('frente', 7.62, 7.79, 4.26, 4.3, -0.02, 'liso', 0x2a2220);

  // ---------- left side: corner windows and rear windows ----------
  for (const y of [5.6, 8.6, 11.6]) {
    ventana('frente', 3.84, 4.28, y, y + 1.5, 2.0, {vidrio: GL, marco: MAR, grosor: 0.05});
    ventana('izq', 2.05, 3.1, y, y + 1.5, 3.8, {vidrio: GL, marco: MAR, grosor: 0.05});
    ventana('izq', 7.2, 8.6, y, y + 1.4, 3.8, {vidrio: GL, marco: MAR, nx: 2});
    ventana('izq', 11.6, 13.0, y, y + 1.4, 3.8, {vidrio: GL, marco: MAR, nx: 2});
  }
  ventana('izq', 3.2, 4.3, 14.0, 15.4, 3.8, {vidrio: GL, marco: MAR});
  ventana('izq', 7.2, 8.6, 14.4, 15.8, 3.8, {vidrio: GL, marco: MAR, nx: 2});

  // ---------- rear volume: sides and back ----------
  for (const y of [2.6, 5.6, 8.6, 11.6, 14.0]) {
    const h = y > 13 ? 1.2 : 1.4;
    for (const z of [17.0, 21.2]) {
      ventana('izq', z, z + 1.7, y, y + h, 3.9, {vidrio: GL, marco: MAR, nx: 2});
      ventana('der', z, z + 1.7, y, y + h, 14.3, {vidrio: GL, marco: MAR, nx: 2});
    }
    rejilla(4.4, 13.8, y, y + h, 3, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 24.9, {vidrio: CUR, marco: MAR, nx: 3});
    }, {margenX: 0.45, margenY: 0});
  }
  // backs of the side wings
  ventana('fondo', 1.0, 2.8, 2.5, 3.9, 15.5, {vidrio: GL, marco: MAR, nx: 2});
  ventana('fondo', 15.3, 17.1, 2.5, 3.9, 15.5, {vidrio: GL, marco: MAR, nx: 2});
}
