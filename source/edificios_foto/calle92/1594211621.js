export const medidas = { ancho: 17.9, fondo: 25.4, alto: 29.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const L = 0x7d6455, LD = 0x66503f, LP = 0x86694f;
  const CON = 0xb5b0a2, NEG = 0x1b1c1f, MAR = 0x24262a, GRIS = 0x77756f;
  const VC = 0xb4c4c6, VO = 0x55636a, VM = 0x8d9ca0;
  const N = 8, B0 = 4.6, H = 2.8, T = B0 + N * H, P = T + 0.7;
  const base = i => B0 + i * H;

  // ---------- Ground floor (recessed under the upper storeys) ----------
  caja(0, 16.9, 0, 3.1, 1.7, 25.4, 'ladrillo', LP);
  caja(4.1, 6.1, 0, 3.1, 1.35, 1.7, 'ladrillo', LP);
  caja(11.2, 13.3, 0, 3.1, 1.45, 1.7, 'ladrillo', LP);
  // garage gates with vertical bars
  const reja = (a, b) => {
    pano('frente', a, b, 0.05, 3.05, 1.68, 'metal', 0x111214);
    const n = Math.round((b - a) / 0.16);
    for (let k = 0; k <= n; k++) {
      const x = a + 0.03 + (b - a - 0.06) * k / n;
      caja(x - 0.03, x + 0.03, 0.05, 3.0, 1.6, 1.7, 'metal', NEG);
    }
    caja(a, b, 0.05, 0.15, 1.58, 1.7, 'metal', NEG);
    caja(a, b, 2.92, 3.05, 1.58, 1.7, 'metal', NEG);
  };
  reja(0.6, 4.1);
  reja(6.1, 11.2);
  // ground floor right: pale wall and window
  caja(13.3, 16.5, 0, 1.15, 1.55, 1.7, 'concreto', 0xc9c3b2);
  ventana('frente', 13.5, 16.3, 1.2, 2.95, 1.7, {vidrio: VM, marco: MAR, nx: 3});

  // ---------- Left podium with terrace ----------
  caja(0, 5.2, 3.1, 4.6, 1.0, 25.4, 'ladrillo', L);
  caja(0.55, 5.2, 4.6, 5.5, 1.0, 1.25, 'ladrillo', L);
  caja(0, 0.2, 4.6, 5.5, 1.6, 25.4, 'ladrillo', L);
  caja(0.2, 4.5, 4.6, 5.5, 25.15, 25.4, 'ladrillo', L);
  techo(0.2, 5.2, 1.25, 25.15, 4.62, 'concreto', 0x9a8f80);
  caja(0.55, 5.2, 5.5, 5.56, 0.97, 1.28, 'ladrillo', LD);
  baranda('frente', 0.55, 5.2, 5.54, 1.12, {alto: 1.55, color: MAR, vidrio: 0xaebcbe});
  for (let k = 1; k < 4; k++) {
    const x = 0.55 + 4.65 * k / 4;
    caja(x - 0.03, x + 0.03, 5.5, 7.09, 1.08, 1.16, 'metal', MAR);
  }
  // end pillar and low wall
  caja(0, 0.55, 0, 7.3, 0.95, 1.7, 'ladrillo', LP);
  caja(0, 0.7, 0, 1.15, 0, 0.95, 'ladrillo', LP);
  caja(0, 0.7, 1.15, 1.22, 0, 0.95, 'ladrillo', LD);
  pano('frente', 1.75, 2.05, 3.28, 3.48, 0.985, 'liso', 0xd8c23a);

  // ---------- Main tower ----------
  caja(7.7, 16.9, 3.1, T, 0.95, 12, 'ladrillo', L);
  caja(5.2, 7.7, 3.1, T, 2.4, 12, 'ladrillo', L);
  caja(6.2, 16.9, 3.1, T, 12, 13, 'ladrillo', LD);
  caja(4.5, 16.9, 3.1, T, 13, 25.4, 'ladrillo', L);
  caja(16.9, 17.9, 0, P, 21.9, 25.4, 'ladrillo', L);

  // projecting blind brick shaft
  caja(7.7, 9.9, 3.4, P, 0.05, 0.95, 'ladrillo', L);
  pano('frente', 7.7, 9.9, 3.4, 3.55, 0.035, 'ladrillo', LD);

  // front skin: full-height piers, window openings stay recessed
  caja(9.9, 10.0, 3.1, P, 0.7, 0.95, 'ladrillo', L);
  caja(13.1, 14.4, 3.1, P, 0.7, 0.95, 'ladrillo', L);
  caja(16.0, 16.9, 3.1, P, 0.7, 0.95, 'ladrillo', L);
  const antepechos = (a, b, s) => {
    for (let i = 0; i <= N; i++) {
      const y0 = i === 0 ? 3.1 : base(i - 1) + 2.6;
      const y1 = i === N ? P : base(i) + s;
      caja(a, b, y0, y1, 0.7, 0.95, 'ladrillo', L);
      // soldier courses at lintel and sill
      if (i > 0) pano('frente', a, b, y0, y0 + 0.2, 0.69, 'ladrillo', LD);
      if (i < N) pano('frente', a, b, y1 - 0.1, y1, 0.69, 'ladrillo', LD);
    }
  };
  antepechos(10.0, 13.1, 1.85);
  antepechos(14.4, 16.0, 1.05);

  for (let i = 0; i < N; i++) {
    const b = base(i);
    ventana('frente', 10.0, 13.1, b + 1.85, b + 2.6, 0.95, {vidrio: i % 3 === 0 ? VM : VC, marco: MAR, nx: 3, saliente: 0.05});
    ventana('frente', 14.4, 16.0, b + 1.05, b + 2.6, 0.95, {vidrio: VC, marco: MAR, saliente: 0.05});
  }
  // tilted open pane on the second storey
  cuad([11.1, B0 + 2.55, 0.89], [12.0, B0 + 2.55, 0.89], [12.0, B0 + 1.92, 0.66], [11.1, B0 + 1.92, 0.66], 'vidrio', 0xd5dfe0);

  // corner bay: brick spandrels with glazing wrapping the corner
  for (let i = 0; i <= N; i++) {
    const y0 = i === 0 ? 3.1 : base(i - 1) + 2.6;
    const y1 = i === N ? T : base(i) + 1.0;
    caja(5.2, 7.7, y0, y1, 0.7, 2.4, 'ladrillo', L);
    if (i > 0) {
      pano('frente', 5.2, 7.7, y0, y0 + 0.2, 0.69, 'ladrillo', LD);
      pano('izq', 0.7, 2.4, y0, y0 + 0.2, 5.19, 'ladrillo', LD);
    }
    if (i < N) {
      pano('frente', 5.2, 7.7, y1 - 0.1, y1, 0.69, 'ladrillo', LD);
      pano('izq', 0.7, 2.4, y1 - 0.1, y1, 5.19, 'ladrillo', LD);
      const v = i === 0 || i === 2 ? VO : VC;
      const top = base(i) + 2.6;
      caja(5.45, 7.7, y1, top, 0.95, 2.4, 'liso', 0x3a4043);
      ventana('frente', 5.45, 7.7, y1, top, 0.95, {vidrio: v, marco: MAR, grosor: 0.06, saliente: 0.04});
      ventana('izq', 0.95, 2.4, y1, top, 5.45, {vidrio: v, marco: MAR, grosor: 0.06, saliente: 0.04});
    }
  }

  // ---------- Left side ----------
  for (let i = 0; i < N; i++) {
    const b = base(i);
    ventana('izq', 4.0, 5.1, b + 1.0, b + 2.4, 5.2, {vidrio: VM, marco: MAR});
    ventana('izq', 6.4, 8.3, b + 1.9, b + 2.4, 5.2, {vidrio: VO, marco: MAR, nx: 2});
    ventana('izq', 9.6, 10.9, b + 1.2, b + 2.4, 5.2, {vidrio: VO, marco: MAR, nx: 2});
    ventana('izq', 12.2, 12.8, b + 0.4, b + 2.5, 6.2, {vidrio: 0x353f45, marco: MAR});
    ventana('izq', 14.6, 15.8, b + 1.0, b + 2.4, 4.5, {vidrio: VM, marco: MAR});
    ventana('izq', 17.4, 19.2, b + 1.8, b + 2.4, 4.5, {vidrio: VO, marco: MAR, nx: 2});
    ventana('izq', 21.4, 23.2, b + 1.0, b + 2.4, 4.5, {vidrio: VM, marco: MAR, nx: 2});
  }

  // ---------- Right side: concrete balconies and glazing ----------
  const tramos = [[1.1, 9.8], [11.4, 21.9]];
  for (let i = 0; i < N; i++) {
    const b = base(i);
    const top = i === N - 1 ? T : b + 2.4;
    for (let k = 0; k < 2; k++) {
      const z0 = tramos[k][0], z1 = tramos[k][1];
      caja(16.9, 17.9, b - 0.4, b + 1.0, z0, z1, 'concreto', CON);
      caja(16.9, 17.4, b + 1.0, top, z0 + 0.35, z1, 'liso', 0x33383b);
      ventana('der', z0 + 0.35, z1 - 0.05, b + 1.0, top, 17.4, {vidrio: VM, marco: MAR, nx: 5});
      ventana('frente', 16.92, 17.4, b + 1.0, top, z0 + 0.35, {vidrio: VO, marco: MAR, grosor: 0.05});
    }
    ventana('der', 10.2, 11.0, b + 1.0, b + 2.4, 16.9, {vidrio: VO, marco: MAR});
    ventana('der', 23.0, 24.4, b + 1.0, b + 2.4, 17.9, {vidrio: VM, marco: MAR});
  }
  // ground floor on the right side
  for (let k = 0; k < 4; k++) {
    ventana('der', 3 + k * 4.6, 6 + k * 4.6, 0.9, 2.8, 16.9, {vidrio: VM, marco: MAR, nx: 3});
  }

  // ---------- Back ----------
  rejilla(4.9, 17.5, B0, T, 4, N, (a0, a1, y0, y1, i, j) => {
    const m = (a0 + a1) / 2, w = i % 2 === 0 ? 1.0 : 0.7;
    ventana('fondo', m - w, m + w, y0 + 1.0, y0 + 2.5, 25.4, {vidrio: VM, marco: MAR, nx: 2});
  }, {margenX: 0, margenY: 0});

  // ---------- Roof ----------
  techo(7.7, 16.7, 0.95, 25.2, T + 0.02, 'concreto', GRIS);
  techo(5.4, 7.7, 0.95, 12, T + 0.02, 'concreto', GRIS);
  techo(4.7, 7.7, 13.2, 25.2, T + 0.02, 'concreto', GRIS);
  // parapets
  caja(5.2, 7.7, T, P, 0.7, 0.95, 'ladrillo', L);
  caja(5.2, 5.45, T, P, 0.95, 12, 'ladrillo', L);
  caja(5.45, 6.45, T, P, 11.75, 12, 'ladrillo', L);
  caja(6.2, 6.45, T, P, 12, 13, 'ladrillo', L);
  caja(4.5, 6.45, T, P, 13, 13.25, 'ladrillo', L);
  caja(4.5, 4.75, T, P, 13.25, 25.4, 'ladrillo', L);
  caja(4.75, 16.9, T, P, 25.15, 25.4, 'ladrillo', L);
  caja(16.65, 16.9, T, P, 0.95, 25.15, 'ladrillo', L);
  // dark eave over the balconies
  caja(16.9, 17.9, T, T + 0.25, 0.85, 21.9, 'concreto', 0x4a4540);
  // stair and lift housing
  caja(8.4, 13.8, T, 29.4, 8.5, 14.5, 'ladrillo', L);
  caja(8.25, 13.95, 29.4, 29.6, 8.35, 14.65, 'concreto', 0x6a645c);
  ventana('frente', 9.2, 11.4, T + 1.2, T + 2.0, 8.5, {vidrio: VO, marco: MAR, nx: 3});
  pano('fondo', 10.4, 11.4, T + 0.05, T + 2.1, 14.52, 'metal', 0x4b4f52);
  caja(9.0, 12.5, T, T + 1.4, 18, 21, 'concreto', 0x8b857a);
}
