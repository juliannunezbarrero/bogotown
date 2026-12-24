export const medidas = { ancho: 20.1, fondo: 66, alto: 22.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const OSC = 0x2c343f, JUNTA = 0x171c23, LADR = 0xa8957c, BEIGE = 0xbcae98, CLARO = 0xcfccc5;
  const GRIS = 0x76828d, PARDO = 0x85786a, NEGRO = 0x1d2024, MADERA = 0x6a4a30;
  const VID = 0x93a7b6, VOSC = 0x46586a;
  const Y0 = 3.7, YT = 21.6, P = 2.75, N = 6, S1 = 4.6, HV = 2.12;

  // ---------- Volumes ----------
  caja(0.1, 16, 0, Y0, 1.2, 26, 'concreto', 0x99948b);
  caja(16, 20.1, 0, 3.85, 1.2, 30, 'concreto', 0x99948b);
  caja(0.45, 15.9, Y0, YT, 0.3, 26, 'ladrillo', BEIGE);
  caja(0, 16.5, 0, 21.3, 26, 45, 'ladrillo', PARDO);
  caja(0, 16, 0, 21.3, 45, 66, 'ladrillo', 0x7b6e62);
  caja(16, 17.3, 0, 21.3, 45, 64.9, 'ladrillo', 0x7b6e62);
  // underside of the overhang
  cuad([0, 3.69, 0.02], [16, 3.69, 0.02], [16, 3.69, 1.25], [0, 3.69, 1.25], 'liso', 0x3a3d42);

  // ---------- Brick strip with mural ----------
  caja(0, 3.6, Y0, YT, 0.1, 0.8, 'ladrillo', LADR);
  const m0 = 0.45, m1 = 3.05, mc = 1.75, mz = 0.075;
  const ROSA = 0xb9606f, VERDE = 0xa9b23c, LILA = 0x9b9aa8;
  cuad([m0, 4.3, mz], [m1, 4.3, mz], [m1, 16.2, mz], [m0, 16.2, mz], 'liso', ROSA);
  cuad([m0, 16.2, mz], [m1, 16.2, mz], [mc, 18.1, mz], [mc, 18.1, mz], 'liso', ROSA);
  cuad([m0, 16.2, mz], [mc, 18.1, mz], [m0, 20.1, mz], [m0, 20.1, mz], 'liso', LILA);
  cuad([m1, 16.2, mz], [m1, 20.1, mz], [mc, 18.1, mz], [mc, 18.1, mz], 'liso', LILA);
  cuad([m0, 20.1, mz], [mc, 18.1, mz], [m1, 20.1, mz], [m1, 20.1, mz], 'liso', VERDE);
  cuad([m0, 20.1, mz], [m1, 20.1, mz], [m1, 21.5, mz], [m0, 21.5, mz], 'liso', VERDE);

  // ---------- Dark panelled skin with recessed window bands ----------
  const w0 = 4.75, w1 = 11.5, c0 = 7.75, c1 = 8.5;
  caja(3.6, w0, Y0, YT, 0, 0.32, 'liso', OSC);
  caja(w1, 16, Y0, YT, 0, 0.32, 'liso', OSC);
  for (let i = 0; i <= N; i++) {
    const b0 = i === 0 ? Y0 : S1 + (i - 1) * P + HV;
    const b1 = i === N ? YT : S1 + i * P;
    caja(w0, w1, b0, b1, 0, 0.32, 'liso', OSC);
    // soffit of the window recess below
    if (i > 0) cuad([w0, b0 - 0.005, 0], [w1, b0 - 0.005, 0], [w1, b0 - 0.005, 0.3], [w0, b0 - 0.005, 0.3], 'liso', NEGRO);
    if (i > 0) {
      const yj = i === N ? b0 + 0.3 : (b0 + b1) / 2;
      pano('frente', 3.6, 16, yj - 0.015, yj + 0.015, -0.01, 'liso', JUNTA);
    }
  }
  for (const x of [12.9, 14.45]) pano('frente', x - 0.012, x + 0.012, Y0, YT, -0.012, 'liso', JUNTA);
  for (let i = 0; i < N; i++) {
    const y = S1 + i * P;
    ventana('frente', w0, c0, y, y + HV, 0.3, {vidrio: VID, marco: NEGRO, nx: 2, ny: 1, grosor: 0.08});
    ventana('frente', c1, w1, y, y + HV, 0.3, {vidrio: VID, marco: NEGRO, nx: 2, ny: 1, grosor: 0.08});
    caja(c0, c1, y, y + HV, 0.1, 0.32, 'liso', 0x30323a);
    for (let k = 0; k < 5; k++) {
      const yr = y + 0.12 + k * 0.155;
      caja(w0, w1, yr, yr + 0.035, 0.02, 0.06, 'metal', NEGRO);
    }
    for (let k = 0; k <= 6; k++) {
      const xp = w0 + 0.02 + k * (w1 - w0 - 0.08) / 6;
      caja(xp, xp + 0.04, y, y + 0.78, 0.02, 0.06, 'metal', NEGRO);
    }
  }

  // ---------- Ground floor ----------
  const g = 1.2;
  caja(0.1, 20.1, 0, 0.15, 1.02, 1.25, 'concreto', 0x8b8881);
  pano('frente', 0.1, 3.6, 0.15, Y0, g - 0.02, 'ladrillo', LADR);
  ventana('frente', 0.7, 3.1, 0.2, 2.8, g - 0.03, {vidrio: VOSC, marco: NEGRO, nx: 2, ny: 1});
  pano('frente', 3.6, 5.3, 0.15, Y0, g - 0.02, 'liso', 0xd0cdc6);
  // glazed lobby, frosted lower band
  ventana('frente', 5.3, 11.3, 0.15, 2.85, g - 0.02, {vidrio: VOSC, marco: NEGRO, nx: 5, ny: 1});
  rejilla(5.4, 11.2, 0.25, 1.65, 5, 1, (a, b, c, d) => {
    pano('frente', a, b, c, d, g - 0.06, 'vidrio', 0x8b98a0);
  }, {margenX: 0.05, margenY: 0});
  pano('frente', 5.3, 11.3, 2.85, Y0, g - 0.02, 'liso', 0x34383e);
  // timber door
  pano('frente', 11.3, 12.65, 0.15, 2.85, g - 0.02, 'liso', 0x3d2b20);
  for (let k = 0; k < 9; k++) caja(11.36 + k * 0.145, 11.45 + k * 0.145, 0.15, 2.8, g - 0.07, g, 'liso', MADERA);
  caja(11.95, 12.0, 0.15, 2.85, g - 0.09, g, 'metal', NEGRO);
  // roller shutter
  pano('frente', 12.65, 18.85, 0.15, 2.9, g - 0.02, 'metal', 0x858a8e);
  for (let k = 0; k < 18; k++) {
    const y = 0.2 + k * 0.148;
    caja(12.7, 18.8, y, y + 0.09, g - 0.05, g, 'metal', 0x9a9fa3);
  }
  caja(12.6, 12.7, 0.15, 2.9, g - 0.09, g, 'metal', 0x63676b);
  caja(18.78, 18.88, 0.15, 2.9, g - 0.09, g, 'metal', 0x63676b);
  // fascia with sign
  caja(11.3, 18.88, 2.9, 3.85, g - 0.14, g, 'liso', 0xaaa49b);
  aviso('frente', 17.05, 18.65, 3.12, 3.62, g - 0.155, 'LiveSpace', {fondo: 0xaaa49b, tinta: 0xf2f0ec});
  // timber slats at the right end
  pano('frente', 18.88, 20.1, 0.15, 3.85, g - 0.02, 'liso', 0x3d2b20);
  for (let k = 0; k < 9; k++) caja(18.92 + k * 0.13, 19.0 + k * 0.13, 0.15, 3.85, g - 0.09, g, 'liso', MADERA);

  // round logos
  const disco = (cx, cy, r, z, col) => {
    const p = [];
    for (let k = 0; k < 8; k++) {
      const a = Math.PI / 8 + k * Math.PI / 4;
      p.push([cx + r * Math.cos(a), cy + r * Math.sin(a), z]);
    }
    cuad(p[0], p[1], p[2], p[3], 'liso', col);
    cuad(p[0], p[3], p[4], p[7], 'liso', col);
    cuad(p[4], p[5], p[6], p[7], 'liso', col);
  };
  disco(16.72, 3.38, 0.25, g - 0.155, 0x77736d);
  disco(16.72, 3.38, 0.13, g - 0.165, 0xd8d5cf);

  // letting banner
  caja(4.6, 11.4, 3.72, 4.52, -0.06, 0.02, 'liso', 0xe4e4e0);
  cuad([4.6, 3.72, -0.07], [5.0, 3.72, -0.07], [4.8, 4.12, -0.07], [4.6, 4.12, -0.07], 'liso', 0xc4525c);
  cuad([4.6, 4.12, -0.07], [4.8, 4.12, -0.07], [5.15, 4.52, -0.07], [4.6, 4.52, -0.07], 'liso', 0x4f9a4c);
  disco(5.65, 4.27, 0.2, -0.07, 0x3f7d3e);
  disco(5.65, 4.29, 0.1, -0.08, 0xe4e4e0);
  aviso('frente', 5.15, 6.2, 3.76, 4.04, -0.07, 'LiveSpace', {fondo: 0xe4e4e0, tinta: 0x33373b});
  aviso('frente', 6.4, 11.25, 3.86, 4.42, -0.07, 'Sala de arrendamiento', {fondo: 0xe4e4e0, tinta: 0x25282c});

  // ---------- Right side ----------
  caja(15.85, 16, Y0, YT, 0.32, 6.5, 'liso', CLARO);
  caja(15.85, 16.3, Y0, YT, 13, 14.6, 'liso', GRIS);
  caja(15.85, 16, Y0, YT, 14.6, 20, 'liso', CLARO);
  caja(15.85, 16.3, Y0, YT, 20, 22, 'liso', GRIS);
  for (let i = 0; i < N; i++) {
    const y = S1 + i * P;
    pano('der', 0.32, 6.5, y - 0.33, y - 0.3, 16.01, 'liso', 0x9d9b96);
    ventana('der', 1.7, 2.8, y + 0.3, y + 1.95, 16, {vidrio: VOSC, marco: NEGRO});
    ventana('der', 4.6, 5.6, y + 0.6, y + 1.95, 16, {vidrio: VOSC, marco: NEGRO});
    ventana('der', 7.6, 8.7, y + 0.6, y + 1.95, 15.9, {vidrio: VOSC, marco: NEGRO});
    ventana('der', 10.6, 11.9, y + 0.3, y + 1.95, 15.9, {vidrio: VOSC, marco: NEGRO});
    ventana('der', 13.25, 14.35, y + 0.1, y + 2.05, 16.3, {vidrio: VOSC, marco: 0x3b4148});
    ventana('der', 16.4, 18.2, y + 0.3, y + 1.95, 16, {vidrio: VOSC, marco: NEGRO, nx: 2, ny: 1});
    ventana('der', 20.3, 21.7, y + 0.1, y + 2.05, 16.3, {vidrio: VOSC, marco: 0x3b4148});
    ventana('der', 23.2, 24.8, y + 0.3, y + 1.95, 15.9, {vidrio: VOSC, marco: NEGRO, nx: 2, ny: 1});
    for (let k = 0; k < 4; k++) {
      const z = 27.6 + k * 4.5;
      ventana('der', z, z + 1.9, y + 0.2, y + 1.95, 16.5, {vidrio: VOSC, marco: NEGRO, nx: 2, ny: 1});
      const q = 46.6 + k * 4.7;
      ventana('der', q, q + 1.9, y + 0.2, y + 1.95, 17.3, {vidrio: VOSC, marco: NEGRO, nx: 2, ny: 1});
    }
  }
  // vertical ribs on the rear volumes
  for (let k = 0; k < 5; k++) {
    caja(16.45, 16.75, 3.85, 21.3, 26 + k * 4.6, 26.3 + k * 4.6, 'liso', 0x5b524a);
    caja(17.25, 17.55, 0, 21.3, 45 + k * 4.85, 45.3 + k * 4.85, 'liso', 0x5b524a);
  }

  // ---------- Left side ----------
  for (let i = 0; i < N; i++) {
    const y = S1 + i * P;
    // blue-grey projecting bays, alternating position every two floors
    const alt = Math.floor(i / 2) % 2;
    const bz = alt ? 4.2 : 2.2;
    const fz = alt ? 2.0 : 5.2;
    if (i % 2 === 0) {
      caja(0.08, 0.5, y - 0.15, y + P + HV + 0.15, bz, bz + 2.4, 'liso', GRIS);
      const yb = y - 0.155;
      cuad([0.08, yb, bz], [0.5, yb, bz], [0.5, yb, bz + 2.4], [0.08, yb, bz + 2.4], 'liso', 0x565f68);
    }
    ventana('izq', bz + 0.25, bz + 2.15, y + 0.1, y + 2, 0.08, {vidrio: VOSC, marco: 0x3b4148, nx: 2, ny: 1});
    ventana('izq', fz, fz + 1.1, y + 0.4, y + 1.95, 0.45, {vidrio: VOSC, marco: NEGRO});
    for (let k = 0; k < 4; k++) {
      const z = 9 + k * 4.2;
      ventana('izq', z, z + 1.7, y + 0.3, y + 1.95, 0.45, {vidrio: VOSC, marco: NEGRO, nx: 2, ny: 1});
    }
    for (let k = 0; k < 8; k++) {
      const z = 27.6 + k * 4.75;
      ventana('izq', z, z + 1.8, y + 0.2, y + 1.95, 0.06, {vidrio: VOSC, marco: NEGRO, nx: 2, ny: 1, saliente: 0.05});
    }
  }

  // ---------- Back ----------
  for (let i = 0; i < N; i++) {
    const y = S1 + i * P;
    for (let k = 0; k < 4; k++) {
      const x = 1.1 + k * 3.8;
      ventana('fondo', x, x + 2.4, y + 0.1, y + 2, 65.94, {vidrio: VOSC, marco: NEGRO, nx: 2, ny: 1, saliente: 0.05});
    }
    pano('fondo', 0, 16, y - 0.42, y - 0.3, 66, 'concreto', 0x8f8a82);
  }
  for (let k = 0; k < 4; k++) {
    const x = 1.1 + k * 3.8;
    ventana('fondo', x, x + 2.4, 0.9, 2.8, 65.94, {vidrio: VOSC, marco: NEGRO, nx: 2, ny: 1, saliente: 0.05});
  }

  // ---------- Roof ----------
  techo(0.5, 15.85, 0.35, 25.9, YT + 0.01, 'concreto', 0x85837e);
  techo(0.1, 16.4, 26.1, 65.9, 21.31, 'concreto', 0x807e79);
  // parapets
  caja(0.45, 0.65, YT, YT + 0.3, 0.8, 26, 'liso', 0x6d6a66);
  caja(15.75, 15.95, YT, YT + 0.3, 0.3, 26, 'liso', 0x6d6a66);
  caja(0, 0.2, 21.3, 21.75, 26, 66, 'liso', 0x6d6a66);
  caja(16.3, 16.5, 21.3, 21.75, 26, 45, 'liso', 0x6d6a66);
  caja(17.1, 17.3, 21.3, 21.75, 45, 64.9, 'liso', 0x6d6a66);
  caja(0, 16, 21.3, 21.75, 65.8, 66, 'liso', 0x6d6a66);
  // lift and stair housings
  caja(6, 10.5, 21.3, 22.45, 16, 21, 'concreto', 0x8e8b85);
  caja(6, 10.5, 21.3, 22.4, 50, 55, 'concreto', 0x8e8b85);
  // podium roof edge
  caja(19.95, 20.1, 3.85, 4.1, 1.2, 30, 'concreto', 0x8b8881);
  // steel pergola over the front edge
  const AC = 0x4a4d52;
  for (const z of [0.2, 1.3, 2.4]) caja(0.2, 15.8, 22.25, 22.35, z, z + 0.08, 'metal', AC);
  for (let k = 0; k <= 13; k++) {
    const x = 0.2 + k * 1.194;
    caja(x, x + 0.07, 22.35, 22.43, 0.1, 2.6, 'metal', AC);
  }
  for (let k = 0; k <= 6; k++) {
    const x = 0.7 + k * 2.4;
    caja(x, x + 0.08, YT, 22.25, 0.2, 0.28, 'metal', AC);
    caja(x, x + 0.08, YT, 22.25, 2.4, 2.48, 'metal', AC);
  }
}
