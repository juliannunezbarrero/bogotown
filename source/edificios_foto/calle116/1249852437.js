export const medidas = { ancho: 20.8, fondo: 19.6, alto: 16.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const L = 0xb0714f, L2 = 0x9c5f42, L3 = 0xbd7d59, CO = 0x8b8a80, CO2 = 0x77766d;
  const CAN = 0x8d97a3, NEG = 0x24262a, PERS = 0xc3c8ca, CORT = 0xa3aab0, OSC = 0x4a545c, VERDE = 0x8fb596;
  const pisos = [[3.95, 5.4], [6.6, 8.1], [9.3, 10.8], [12.05, 13.5]];

  // ---------- helpers for the main facade ----------
  const anillo = (a0, a1, y0, y1, p, s, w, col) => {
    caja(a0 - w, a0, y0, y1, p - s, p + 0.02, 'ladrillo', col);
    caja(a1, a1 + w, y0, y1, p - s, p + 0.02, 'ladrillo', col);
    caja(a0 - w, a1 + w, y1, y1 + w, p - s, p + 0.02, 'ladrillo', col);
    caja(a0 - w, a1 + w, y0 - w, y0, p - s - 0.06, p + 0.02, 'ladrillo', col);
  };
  const enmarcada = (a0, a1, y0, y1, p, vidrio) => {
    ventana('frente', a0, a1, y0, y1, p, { vidrio, marco: NEG, grosor: 0.06, saliente: 0.05 });
    caja(a0 + 0.36, a0 + 0.41, y0, y1, p - 0.05, p, 'metal', NEG);
    anillo(a0, a1, y0, y1, p, 0.1, 0.16, L2);
    anillo(a0 - 0.16, a1 + 0.16, y0 - 0.16, y1 + 0.16, p, 0.05, 0.16, L3);
  };
  const rejas = (a0, a1, y0, y1, p, n) => {
    const d = (a1 - a0) / n;
    for (let i = 1; i < n; i++) {
      const x = a0 + i * d;
      caja(x - 0.012, x + 0.012, y0, y1, p - 0.05, p, 'metal', 0xd5d5cf);
      const yb = y0 + (y1 - y0) * (i % 2 ? 0.35 : 0.65);
      caja(x - d / 2, x + d / 2, yb, yb + 0.025, p - 0.05, p, 'metal', 0xd5d5cf);
    }
  };
  const arcada = (a0, a1, y0, y1, p, vidrio) => {
    const h = 0.26, n = 14, c = (a0 + a1) / 2, r = (a1 - a0) / 2;
    ventana('frente', a0, a1, y0, y1 + h, p, { vidrio, marco: NEG, grosor: 0.07, saliente: 0.05 });
    caja(a0 + 0.42, a0 + 0.48, y0, y1 + 0.14, p - 0.05, p, 'metal', NEG);
    for (let i = 0; i < n; i++) {
      const x0 = a0 + (a1 - a0) * i / n, x1 = a0 + (a1 - a0) * (i + 1) / n;
      const t = ((x0 + x1) / 2 - c) / r, y = y1 + h * (1 - t * t);
      caja(x0, x1, y, y + 0.28, p - 0.13, p + 0.02, 'ladrillo', i % 2 ? L2 : L3);
    }
    caja(a0 - 0.26, a0, y0, y1 + 0.24, p - 0.12, p + 0.02, 'ladrillo', L2);
    caja(a1, a1 + 0.26, y0, y1 + 0.24, p - 0.12, p + 0.02, 'ladrillo', L2);
    caja(a0 - 0.3, a1 + 0.3, y0 - 0.22, y0, p - 0.17, p + 0.02, 'ladrillo', L2);
  };

  // ---------- main volumes ----------
  caja(1.7, 8.7, 0, 13.7, 3.7, 18, 'ladrillo', L);
  caja(8.7, 12, 0, 2.9, 4, 18, 'ladrillo', L);
  caja(8.7, 12, 2.9, 13.7, 3, 18, 'ladrillo', L);
  caja(12, 16.2, 0, 2.9, 1.8, 18, 'ladrillo', L);
  caja(12, 16.2, 2.9, 15, 1.2, 12, 'ladrillo', L);
  caja(12, 16.2, 2.9, 13.7, 12, 18, 'ladrillo', L);
  caja(16.2, 20.8, 0, 6.4, 1.7, 18, 'ladrillo', L);

  // ---------- low garage on the left ----------
  caja(0.2, 1.7, 0, 2.9, 3.8, 14, 'liso', 0xcfcfca);
  caja(0.2, 1.7, 2.3, 3.0, 3.65, 3.85, 'concreto', CO);
  pano('frente', 0.3, 1.65, 0.02, 2.28, 3.78, 'metal', 0xe3e5e4);
  for (let i = 1; i < 6; i++) caja(0.3, 1.65, i * 0.38, i * 0.38 + 0.025, 3.76, 3.8, 'metal', 0xb4b8b8);

  // ---------- left block ----------
  caja(1.7, 3.3, 0, 13.7, 3.3, 3.75, 'ladrillo', L);
  caja(3.3, 8.7, 2.9, 3.75, 3.0, 3.75, 'ladrillo', L);
  caja(3.3, 8.7, 2.82, 2.92, 2.96, 3.72, 'ladrillo', L2);
  caja(3.3, 5.2, 3.75, 13.7, 3.5, 3.75, 'concreto', CO);
  caja(5.2, 8.7, 11.7, 13.7, 3.5, 3.75, 'concreto', CO);
  caja(5.2, 8.7, 3.75, 11.65, 3.0, 3.75, 'ladrillo', L);
  caja(5.5, 8.7, 11.65, 12.0, 3.0, 3.75, 'ladrillo', L);
  cuad([5.2, 11.65, 3.0], [5.5, 12.0, 3.0], [5.5, 12.0, 3.5], [5.2, 11.65, 3.5], 'ladrillo', L2);
  for (let i = 0; i < 3; i++) {
    const [y0, y1] = pisos[i];
    ventana('frente', 3.32, 5.18, y0, y1, 3.5, { vidrio: i === 0 ? CORT : PERS, marco: NEG, nx: 2, grosor: 0.05 });
    if (i > 0) for (let k = 1; k < 4; k++) {
      const y = y0 + (y1 - y0) * k / 4;
      caja(3.35, 5.15, y, y + 0.02, 3.46, 3.5, 'liso', 0x9a9fa1);
    }
    enmarcada(6.05, 8.1, y0, y1, 3.0, PERS);
  }
  pano('frente', 3.4, 5.1, 3.98, 4.35, 3.47, 'vidrio', 0x2c3338);
  // top floor strip window
  ventana('frente', 3.32, 8.66, 12.08, 13.62, 3.5, { vidrio: OSC, marco: NEG, nx: 4, grosor: 0.06 });
  [[4.35, 4.95], [6.1, 6.6], [8.1, 8.55]].forEach(c =>
    pano('frente', c[0], c[1], 12.16, 13.55, 3.47, 'vidrio', 0xd3d5d2));
  // ground floor windows
  [[3.35, 5.25], [5.85, 7.85]].forEach(v => {
    ventana('frente', v[0], v[1], 0.95, 2.6, 3.7, { vidrio: CORT, marco: NEG, grosor: 0.07 });
    rejas(v[0], v[1], 1.0, 2.55, 3.7, 11);
    caja(v[0] - 0.15, v[1] + 0.15, 0.78, 0.95, 3.55, 3.72, 'ladrillo', L2);
  });

  // ---------- chimney pier ----------
  caja(8.7, 9.6, 2.9, 14.9, 2.3, 3.75, 'ladrillo', L);
  caja(8.8, 9.5, 14.9, 15.3, 2.4, 3.5, 'ladrillo', L2);
  caja(8.3, 9.4, 0, 2.9, 2.2, 4.05, 'ladrillo', L);

  // ---------- central window column ----------
  caja(9.6, 12, 2.9, 13.7, 2.7, 3.05, 'concreto', CO);
  pisos.forEach((f, i) => {
    ventana('frente', 9.64, 11.96, f[0], f[1] + (i === 3 ? 0.08 : 0), 2.7,
      { vidrio: i === 1 ? OSC : (i === 3 ? PERS : CORT), marco: NEG, grosor: 0.06 });
    caja(11.45, 11.5, f[0], f[1], 2.65, 2.7, 'metal', NEG);
    if (i === 0 || i === 2) for (let k = 1; k < 12; k++) {
      const x = 9.7 + k * 0.18;
      if (x < 11.42 || x > 11.52) pano('frente', x, x + 0.05, f[0] + 0.07, f[1] - 0.07, 2.67, 'liso', 0xc9cdd1);
    }
    if (i === 1) pano('frente', 9.72, 11.4, 7.6, 8.03, 2.67, 'vidrio', PERS);
  });

  // ---------- entrance ----------
  caja(9.4, 12, 0, 0.45, 2.2, 4.05, 'ladrillo', L2);
  caja(9.4, 12, 0, 0.3, 1.9, 2.2, 'ladrillo', L2);
  caja(9.4, 12, 0, 0.15, 1.6, 1.9, 'ladrillo', L2);
  caja(11.9, 12.02, 0, 2.9, 1.8, 4.05, 'ladrillo', L);
  ventana('frente', 9.45, 11.88, 0.45, 2.55, 3.95, { vidrio: 0x20262a, marco: 0x15171a, nx: 4, grosor: 0.06 });
  caja(9.4, 11.9, 2.5, 2.92, 3.9, 4.02, 'liso', 0x33363a);
  caja(9.4, 12, 2.52, 3.0, 2.6, 2.8, 'concreto', CAN);
  aviso('frente', 9.75, 11.85, 2.58, 2.86, 2.58, 'EDIFICIO TAIRONA', { fondo: 0x8d97a3, tinta: 0x17181a });

  // canopy with curved underside
  caja(8.3, 12.15, 3.15, 3.85, 0.75, 2.75, 'concreto', CAN);
  [[0, 0.22, 2.75], [0.22, 0.38, 2.88], [0.38, 0.6, 3.0], [0.6, 0.9, 3.09]].forEach(s => {
    caja(8.3 + s[0], 8.3 + s[1], s[2], 3.16, 0.75, 2.6, 'concreto', CAN);
    caja(12.15 - s[1], 12.15 - s[0], s[2], 3.16, 0.75, 2.6, 'concreto', CAN);
  });
  caja(10.17, 10.27, 3.62, 3.8, 0.66, 0.76, 'metal', NEG);
  caja(10.55, 10.67, 0, 3.16, 0.9, 1.02, 'metal', 0x59636b);

  // ---------- right tower ----------
  caja(11.96, 16.24, 2.82, 2.94, 1.14, 1.85, 'ladrillo', L2);
  pisos.forEach((f, i) => enmarcada(12.85, 15.2, f[0], f[1], 1.2, i === 0 ? OSC : PERS));
  aviso('frente', 13.6, 14.75, 4.35, 5.15, 1.13, 'SE VENDE', { fondo: 0xe9e7e4, tinta: 0xb5473f });
  // toothed brick corners
  for (let y = 3.05; y < 14.8; y += 0.26) {
    caja(11.93, 12.06, y, y + 0.13, 1.14, 1.42, 'ladrillo', L2);
    caja(16.14, 16.27, y, y + 0.13, 1.14, 1.42, 'ladrillo', L2);
  }
  // coping
  caja(11.95, 16.25, 15, 15.1, 1.15, 1.4, 'ladrillo', L2);
  caja(11.95, 16.25, 15, 15.1, 11.8, 12.05, 'ladrillo', L2);
  caja(11.95, 12.2, 15, 15.1, 1.4, 11.8, 'ladrillo', L2);
  caja(16.0, 16.25, 15, 15.1, 1.4, 11.8, 'ladrillo', L2);
  techo(12.2, 16.0, 1.4, 11.8, 15.02, 'concreto', CO2);
  // ground floor window, number, lamp
  ventana('frente', 12.85, 15.55, 0.9, 2.6, 1.8, { vidrio: CORT, marco: NEG, grosor: 0.09 });
  rejas(12.94, 15.46, 0.98, 2.52, 1.8, 14);
  caja(12.7, 15.7, 0.7, 0.9, 1.65, 1.82, 'ladrillo', L2);
  aviso('frente', 12.08, 12.7, 2.28, 2.55, 1.78, '1346', { fondo: 0xb0714f, tinta: 0x17181a });
  caja(14.1, 14.4, 3.05, 3.17, 0.98, 1.2, 'metal', NEG);

  // ---------- two-storey right wing ----------
  arcada(17.15, 19.45, 3.85, 5.2, 1.7, OSC);
  pano('frente', 18.75, 19.3, 3.95, 5.2, 1.67, 'vidrio', 0xc9cdcd);
  arcada(17.2, 19.5, 0.9, 2.4, 1.7, CORT);
  rejas(17.27, 19.43, 0.97, 2.4, 1.7, 12);
  // dark moulding over the upper arch
  for (let i = 0; i < 14; i++) {
    const x0 = 16.8 + i * 3 / 14, t = (i - 6.5) / 7, y = 5.52 + 0.26 * (1 - t * t);
    caja(x0, x0 + 3 / 14, y, y + 0.1, 1.5, 1.72, 'concreto', 0x45484c);
  }
  caja(16.2, 20.8, 6.4, 6.52, 1.6, 1.9, 'ladrillo', L2);
  caja(20.6, 20.8, 6.4, 6.52, 1.9, 18, 'ladrillo', L2);
  caja(16.2, 20.6, 6.4, 6.52, 17.8, 18, 'ladrillo', L2);
  techo(16.2, 20.6, 1.9, 17.8, 6.42, 'concreto', CO2);

  // ---------- cornices and roof ----------
  caja(1.5, 8.7, 13.7, 14.25, 3.1, 4.2, 'concreto', CO);
  caja(1.5, 1.95, 13.7, 14.25, 4.2, 18, 'concreto', CO);
  caja(9.6, 12, 13.66, 14.25, 2.4, 4.2, 'concreto', CO);
  caja(8.7, 9.6, 13.7, 14.25, 3.7, 4.2, 'concreto', CO);
  caja(1.95, 16.2, 13.7, 14.1, 17.7, 18, 'concreto', CO);
  techo(1.95, 12, 4.2, 17.7, 13.74, 'concreto', CO2);
  techo(12, 16.2, 12.05, 17.7, 13.74, 'concreto', CO2);
  // green pitched roof
  const zf = 3.95, zb = 12, y0 = 14.2, y1 = 15.0;
  caja(1.9, 12, 13.7, 14.2, 4.2, zb, 'concreto', CO);
  cuad([1.75, y0 + 0.06, zf], [12, y0 + 0.06, zf], [12, y1, 7], [4.4, y1, 7], 'metal', VERDE);
  cuad([1.75, y0 + 0.02, zb], [12, y0 + 0.02, zb], [12, y1, 9.3], [4.4, y1, 9.3], 'metal', VERDE);
  cuad([1.75, y0 + 0.06, zf], [1.75, y0 + 0.02, zb], [4.4, y1, 9.3], [4.4, y1, 7], 'metal', VERDE);
  techo(4.4, 12, 7, 9.3, y1, 'metal', VERDE);
  for (let x = 4.6; x < 12; x += 0.6)
    cuad([x, y0 + 0.09, zf], [x + 0.05, y0 + 0.09, zf], [x + 0.05, y1 + 0.03, 7], [x, y1 + 0.03, 7], 'metal', 0x769c7e);
  // rooftop brick volume and left chimney
  caja(8.4, 11.6, 13.7, 15.95, 5.8, 9.6, 'ladrillo', L);
  caja(8.33, 11.67, 15.95, 16.1, 5.73, 9.67, 'ladrillo', L2);
  caja(1.8, 2.8, 13.7, 15.1, 4.6, 5.6, 'ladrillo', L);
  caja(1.9, 2.25, 15.1, 15.45, 4.8, 5.4, 'ladrillo', L2);
  caja(2.4, 2.7, 15.1, 15.35, 4.8, 5.4, 'ladrillo', L2);

  // ---------- left side: mostly blank, small windows ----------
  pisos.forEach(f => {
    [8.5, 13].forEach(z => {
      ventana('izq', z, z + 1.2, f[0] + 0.3, f[1], 1.7, { vidrio: OSC, marco: NEG, nx: 2 });
      caja(1.6, 1.72, f[0] + 0.16, f[0] + 0.3, z - 0.1, z + 1.3, 'ladrillo', L2);
    });
  });

  // ---------- back ----------
  pisos.forEach(f => {
    [[2.6, 4.8], [5.9, 8.1], [9.3, 11.3], [12.9, 15.2]].forEach((v, i) => {
      ventana('fondo', v[0], v[1], f[0], f[1], 18, { vidrio: i % 2 ? PERS : OSC, marco: NEG, nx: 2 });
      caja(v[0] - 0.1, v[1] + 0.1, f[0] - 0.15, f[0], 17.98, 18.1, 'ladrillo', L2);
    });
  });
  [[2.6, 4.8], [5.9, 8.1], [12.9, 15.2], [17.3, 19.5]].forEach(v =>
    ventana('fondo', v[0], v[1], 0.95, 2.5, 18, { vidrio: CORT, marco: NEG, nx: 2 }));
  ventana('fondo', 17.3, 19.5, 3.95, 5.4, 18, { vidrio: CORT, marco: NEG, nx: 2 });
  pano('fondo', 9.8, 10.8, 0.02, 2.2, 18.02, 'metal', 0x4b4f52);
}
