export const medidas = { ancho: 14.2, fondo: 15.1, alto: 5.87 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xe6dfca, JUNTA = 0xcfc7b1, BLANCO = 0xe8e8e4, JUNTAB = 0xd3d3cf;
  const PIEDRA = 0x4b3935, PIEDRA2 = 0x33272a, VERDE = 0x14503a, GRIS = 0xc8cbd0;
  const OSCURO = 0x26302f, VIDRIO = 0x39474a, MARCO = 0x1f3a31;
  const X0 = 0.1, X1 = 12.65, ZB = 10.7, XE = 11.0, ZE = 14.9;
  const H1 = 3.75, HR = 5.2, HP = 5.75;
  const R = 0.9; // bay recess

  // ---------- main volumes ----------
  caja(X0, X1, 0, H1, R, ZB - R, 'liso', CREMA);
  caja(XE, X1, 0, H1, ZB - R, ZE, 'liso', CREMA);
  caja(X0 - 0.04, X1 + 0.04, H1, HR, -0.04, ZB + 0.04, 'concreto', BLANCO);
  caja(XE - 0.04, X1 + 0.04, H1, HR, ZB, ZE + 0.04, 'concreto', BLANCO);

  // ---------- front and back piers, with recessed bays ----------
  const pilares = [[X0, 1.15], [3.45, 4.25], [6.55, 7.35], [9.65, X1]];
  const vanos = [[1.15, 3.45], [4.25, 6.55], [7.35, 9.65]];
  pilares.forEach(([a, b], i) => {
    caja(a, b, 0, H1, 0, R, 'liso', CREMA);
    if (i < 3) {
      caja(a - 0.04, b + 0.04, 0, 0.75, -0.05, R - 0.1, 'ladrillo', PIEDRA);
    }
    for (let y = 1.0; y < H1 - 0.1; y += 0.3) {
      if (i < 3) pano('frente', a, b, y, y + 0.018, -0.006, 'liso', JUNTA);
      else {
        const libre = y > 2.1 && y < 3.42;
        const tapado = y <= 2.1;
        pano('frente', a, tapado ? 10.45 : (libre ? 10.15 : b), y, y + 0.018, -0.006, 'liso', JUNTA);
        if (tapado || libre) pano('frente', tapado ? 11.35 : 11.65, b, y, y + 0.018, -0.006, 'liso', JUNTA);
      }
    }
    const bb = i === 3 ? XE : b;
    caja(a, bb, 0, H1, ZB - R, ZB, 'liso', CREMA);
    caja(a, bb, 0, 0.75, ZB - 0.1, ZB + 0.05, 'ladrillo', PIEDRA);
  });
  caja(9.61, 10.43, 0, 0.75, -0.05, 0.1, 'ladrillo', PIEDRA);
  caja(11.37, X1 + 0.05, 0, 0.75, -0.05, 0.1, 'ladrillo', PIEDRA);

  vanos.forEach(([a, b]) => {
    // front bay: dark soffit, glazed roll-up door and green metalwork
    cuad([a, H1 - 0.01, 0], [b, H1 - 0.01, 0], [b, H1 - 0.01, R], [a, H1 - 0.01, R], 'liso', OSCURO);
    ventana('frente', a, b, 0, 2.7, R, {vidrio: VIDRIO, marco: MARCO, grosor: 0.09, nx: 3, ny: 2});
    ventana('frente', a, b, 2.7, H1, R, {vidrio: 0x2b3638, marco: MARCO, grosor: 0.08, nx: 4, ny: 2});
    caja(a, b, 2.66, 2.76, 0.45, 0.53, 'metal', VERDE);
    caja(a, a + 0.07, 0, H1, 0.4, 0.5, 'metal', OSCURO);
    caja(b - 0.07, b, 0, H1, 0.4, 0.5, 'metal', OSCURO);
    caja(a, b, H1 - 0.22, H1, 0.12, 0.3, 'metal', 0x3a4643);
    // rear bay
    cuad([a, H1 - 0.01, ZB - R], [b, H1 - 0.01, ZB - R], [b, H1 - 0.01, ZB], [a, H1 - 0.01, ZB], 'liso', OSCURO);
    ventana('fondo', a, b, 0, 2.7, ZB - R, {vidrio: VIDRIO, marco: MARCO, grosor: 0.09, nx: 3, ny: 2});
    ventana('fondo', a, b, 2.7, H1, ZB - R, {vidrio: 0x2b3638, marco: MARCO, grosor: 0.08, nx: 4, ny: 2});
  });

  // ---------- stone plinth and block joints on the sides ----------
  caja(X0 - 0.05, X0 + 0.1, 0, 0.75, -0.05, ZB + 0.05, 'ladrillo', PIEDRA);
  caja(X1 - 0.1, X1 + 0.05, 0, 0.75, -0.05, ZE + 0.05, 'ladrillo', PIEDRA);
  caja(XE - 0.05, XE + 0.1, 0, 0.75, ZB, ZE + 0.05, 'ladrillo', PIEDRA);
  caja(XE - 0.05, X1 + 0.05, 0, 0.75, ZE - 0.1, ZE + 0.05, 'ladrillo', PIEDRA);
  [0.25, 0.5].forEach(y => {
    pano('izq', -0.05, ZB + 0.05, y, y + 0.02, X0 - 0.056, 'liso', PIEDRA2);
    pano('der', -0.05, ZE + 0.05, y, y + 0.02, X1 + 0.056, 'liso', PIEDRA2);
    pilares.forEach(([a, b], i) => {
      if (i < 3) pano('frente', a - 0.04, b + 0.04, y, y + 0.02, -0.056, 'liso', PIEDRA2);
    });
    pano('frente', 9.61, 10.43, y, y + 0.02, -0.056, 'liso', PIEDRA2);
    pano('frente', 11.37, X1 + 0.05, y, y + 0.02, -0.056, 'liso', PIEDRA2);
  });
  for (let y = 1.0; y < H1 - 0.1; y += 0.3) {
    pano('izq', 0, ZB, y, y + 0.018, X0 - 0.006, 'liso', JUNTA);
    pano('der', 0, ZE, y, y + 0.018, X1 + 0.006, 'liso', JUNTA);
    pano('fondo', XE, X1, y, y + 0.018, ZE + 0.006, 'liso', JUNTA);
  }
  for (let y = H1 + 0.15; y < HP - 0.1; y += 0.15) {
    pano('izq', -0.04, ZB + 0.04, y, y + 0.012, X0 - 0.046, 'liso', JUNTAB);
    pano('der', -0.04, ZE + 0.04, y, y + 0.012, X1 + 0.046, 'liso', JUNTAB);
    pano('frente', X0 - 0.04, X1 + 0.04, y, y + 0.012, -0.046, 'liso', JUNTAB);
  }

  // ---------- parapet, coping and flat roof ----------
  const pretil = (x0, x1, z0, z1) => {
    caja(x0, x1, HR, HP, z0, z1, 'concreto', BLANCO);
    caja(x0 - 0.04, x1 + 0.04, HP - 0.1, 5.87, z0 - 0.04, z1 + 0.04, 'liso', 0xf0f0ec);
  };
  pretil(X0 - 0.04, X1 + 0.04, -0.04, 0.2);
  pretil(X0 - 0.04, X0 + 0.2, 0.24, ZB - 0.24);
  pretil(X1 - 0.2, X1 + 0.04, 0.24, ZE - 0.24);
  pretil(X0 - 0.04, XE + 0.2, ZB - 0.2, ZB + 0.04);
  pretil(XE - 0.04, XE + 0.2, ZB + 0.08, ZE - 0.24);
  pretil(XE - 0.04, X1 + 0.04, ZE - 0.2, ZE + 0.04);
  techo(X0 + 0.2, X1 - 0.2, 0.2, ZB - 0.2, HR + 0.02, 'concreto', 0x9b9a95);
  techo(XE + 0.2, X1 - 0.2, ZB - 0.2, ZE - 0.2, HR + 0.02, 'concreto', 0x9b9a95);

  // ---------- main sign ----------
  const S = -0.16;
  caja(0.35, 12.2, 4.02, 5.25, S, -0.03, 'metal', GRIS);
  const mobil = (cara, a, b, p, d) => {
    aviso(cara, a, b, 4.85, 5.18, p + d, 'Mobil', {fondo: 0xe4e6e8, tinta: 0x1c4a9c});
    aviso(cara, a + 0.12, b - 0.12, 4.15, 4.82, p + d, '1', {fondo: 0x17191c, tinta: 0xffffff});
  };
  mobil('frente', 0.42, 1.32, S, -0.012);
  pano('frente', 1.55, 9.6, 4.42, 5.2, S - 0.01, 'liso', VERDE);
  aviso('frente', 3.8, 7.4, 4.44, 5.18, S - 0.02, 'QUICK OIL', {fondo: VERDE, tinta: 0xffffff});
  aviso('frente', 2.5, 8.6, 4.07, 4.39, S - 0.012, 'CAMBIO DE ACEITE EN 10 MINUTOS', {fondo: GRIS, tinta: 0x23483b});
  pano('frente', 9.75, 9.79, 4.02, 5.25, S - 0.01, 'liso', 0x8d9297);
  aviso('frente', 9.95, 10.6, 4.8, 5.12, S - 0.012, 'wolf', {fondo: GRIS, tinta: 0x20304f});
  aviso('frente', 11.5, 12.15, 4.82, 5.1, S - 0.012, 'Castrol', {fondo: 0xe2e4e6, tinta: 0xc8252c});
  aviso('frente', 9.95, 10.6, 4.2, 4.42, S - 0.012, 'ACDelco', {fondo: GRIS, tinta: 0x1d55a5});
  aviso('frente', 10.67, 11.4, 4.12, 4.52, S - 0.012, 'elf', {fondo: 0x14151a, tinta: 0xffffff});
  aviso('frente', 11.48, 12.12, 4.22, 4.42, S - 0.012, 'Motorcraft', {fondo: 0xb3262b, tinta: 0xffffff});
  // scallop shell
  const concha = (cx, cy, r, z, col) => {
    const n = 8;
    for (let i = 0; i < n; i++) {
      const t0 = Math.PI * (1.1 - 1.2 * i / n), t1 = Math.PI * (1.1 - 1.2 * (i + 1) / n);
      const b0 = cx - r * 0.35 + r * 0.7 * i / n, b1 = cx - r * 0.35 + r * 0.7 * (i + 1) / n;
      cuad([b0, cy - r * 0.8, z], [b1, cy - r * 0.8, z],
        [cx + r * Math.cos(t1), cy + r * Math.sin(t1), z],
        [cx + r * Math.cos(t0), cy + r * Math.sin(t0), z], 'liso', col);
    }
  };
  concha(11.04, 4.87, 0.28, S - 0.012, 0xd3282b);
  concha(11.04, 4.87, 0.235, S - 0.022, 0xf5c61c);

  // ---------- pedestrian door and green awning ----------
  ventana('frente', 10.47, 11.33, 0, 2.15, -0.01, {vidrio: 0x2f3d3c, marco: VERDE, grosor: 0.1, nx: 2, ny: 5});
  const T0 = 10.15, T1 = 11.65, TZ = -0.85;
  inclinado(T0, T1, 2.4, TZ, 3.4, 0, 'liso', VERDE);
  cuad([T0, 2.4, TZ], [T1, 2.4, TZ], [T1, 3.4, 0], [T0, 3.4, 0], 'liso', VERDE);
  aviso('frente', T0, T1, 2.13, 2.4, TZ, '146-13', {fondo: VERDE, tinta: 0xffffff});
  [T0, T1].forEach(x => {
    cuad([x, 2.13, 0], [x, 2.13, TZ], [x, 2.4, TZ], [x, 3.4, 0], 'liso', 0x10432f);
  });

  // ---------- right side: glass-block rotunda with ribbed dome ----------
  const CZ = 2.4, RX = 1.48, RZ = 1.85, N = 14, HC = 2.5, HD = 0.95;
  const pt = (i, y, f) => {
    const t = Math.PI * i / N;
    return [X1 + RX * f * Math.sin(t), y, CZ - RZ * f * Math.cos(t)];
  };
  for (let i = 0; i < N; i++) {
    cuad(pt(i, 0, 1), pt(i + 1, 0, 1), pt(i + 1, HC, 1), pt(i, HC, 1), 'vidrio', 0xaebdb9);
    for (let k = 0; k <= 12; k++) {
      const y = k * (HC - 0.04) / 12;
      cuad(pt(i, y, 1.008), pt(i + 1, y, 1.008), pt(i + 1, y + 0.035, 1.008), pt(i, y + 0.035, 1.008), 'liso', 0xe1e4de);
    }
    for (let h = 0; h < 2; h++) {
      const u = i + h * 0.5;
      // points lie on the chord of each segment so the joints follow the flat panes
      const A = pt(i, 0, 1.008), B = pt(i + 1, 0, 1.008);
      const m = (f, y) => [A[0] + (B[0] - A[0]) * f, y, A[2] + (B[2] - A[2]) * f];
      const f0 = u - i;
      cuad(m(f0, 0), m(f0 + 0.08, 0), m(f0 + 0.08, HC), m(f0, HC), 'liso', 0xe1e4de);
    }
    cuad(pt(i, HC - 0.06, 1.012), pt(i + 1, HC - 0.06, 1.012), pt(i + 1, HC + 0.05, 1.012), pt(i, HC + 0.05, 1.012), 'metal', 0x9da3a3);
    const M = 5;
    for (let k = 0; k < M; k++) {
      const a0 = 1.5 * k / M, a1 = 1.5 * (k + 1) / M;
      const r0 = Math.cos(a0), r1 = Math.cos(a1);
      const y0 = HC + HD * Math.sin(a0), y1 = HC + HD * Math.sin(a1);
      cuad(pt(i, y0, r0), pt(i + 1, y0, r0), pt(i + 1, y1, r1), pt(i, y1, r1), 'vidrio', 0x7d8a8c);
      if (i % 2 === 0) {
        cuad(pt(i, y0 + 0.012, r0 * 1.008), pt(i + 0.14, y0 + 0.012, r0 * 1.008),
          pt(i + 0.14, y1 + 0.012, r1 * 1.008), pt(i, y1 + 0.012, r1 * 1.008), 'metal', 0xc3c8c8);
      }
    }
  }

  // ---------- right side: signs and glass-block windows ----------
  const PD = X1 + 0.14;
  caja(X1, PD, 3.98, 5.25, 0.45, 4.15, 'metal', GRIS);
  pano('der', 0.55, 4.05, 4.42, 5.18, PD + 0.01, 'liso', VERDE);
  aviso('der', 0.75, 3.85, 4.45, 5.15, PD + 0.02, 'QUICK OIL', {fondo: VERDE, tinta: 0xffffff});
  aviso('der', 0.6, 4.0, 4.05, 4.37, PD + 0.012, 'CAMBIO DE ACEITE EN 10 MINUTOS', {fondo: GRIS, tinta: 0x23483b});
  caja(X1, PD, 4.05, 5.25, 4.45, 5.4, 'metal', GRIS);
  mobil('der', 4.5, 5.35, PD, 0.012);

  [[5.8, 6.8], [7.6, 8.6]].forEach(([a, b]) => {
    caja(X1 - 0.05, X1 + 0.06, 2.75, 4.6, a, b, 'liso', BLANCO);
    ventana('der', a, b, 2.75, 4.6, X1 + 0.06, {vidrio: 0x8d9d9b, marco: 0xdadcd6, grosor: 0.05, saliente: 0.03, nx: 5, ny: 9});
  });
  ventana('der', 9.2, 9.8, 1.2, 2.0, X1 + 0.01, {vidrio: 0x8d9d9b, marco: 0xdadcd6, grosor: 0.05, saliente: 0.03, nx: 3, ny: 4});

  caja(X1, PD, 3.95, 5.25, 10.6, 12.4, 'metal', GRIS);
  aviso('der', 10.7, 11.45, 4.75, 5.1, PD + 0.012, 'wolf', {fondo: GRIS, tinta: 0x20304f});
  aviso('der', 11.55, 12.3, 4.75, 5.1, PD + 0.012, 'Shell', {fondo: 0xf5c61c, tinta: 0xc8252c});
  aviso('der', 10.7, 11.45, 4.15, 4.5, PD + 0.012, 'elf', {fondo: 0x14151a, tinta: 0xffffff});
  aviso('der', 11.55, 12.3, 4.15, 4.5, PD + 0.012, 'Castrol', {fondo: 0xe2e4e6, tinta: 0xc8252c});

  // ---------- rear wing: service door and small window ----------
  pano('fondo', 11.4, 12.3, 0, 2.1, ZE + 0.065, 'metal', VERDE);
  ventana('izq', 12.2, 13.4, 1.6, 2.5, XE - 0.01, {vidrio: VIDRIO, marco: 0xdadcd6, nx: 2});
}
