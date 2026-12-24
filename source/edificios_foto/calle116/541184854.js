export const medidas = { ancho: 20.1, fondo: 31.0, alto: 18.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa8694f, BR2 = 0x955b45, CO = 0x8f8d85, CO2 = 0xa3a097, MA = 0x2b2623;
  const GL = 0x74828b, GC = 0xa9b3b7, GD = 0x3a4247, CU = 0xb0a595;
  const F0 = 3.5, H = 2.65, N = 5, YB = 16.45, YR = 17.35, YT = 17.7;
  const TX = 3.6, W = 20.1;

  // ---------- Ground floor (set back under the upper storeys) ----------
  caja(0, W, 0, F0, 2.2, 13.4, 'ladrillo', BR);
  caja(0, 4.4, 0, 3.35, 0.6, 2.2, 'ladrillo', BR);
  caja(6.7, 14.2, 0, 3.35, 0.6, 2.2, 'ladrillo', BR);
  caja(19.6, W, 0, 3.35, 0.6, 2.2, 'ladrillo', BR);
  caja(0, W, 3.35, F0, 0, 2.2, 'concreto', CO2);

  // annex strip window
  ventana('frente', 0.7, 3.3, 2.35, 3.2, 0.6, {vidrio: GD, marco: MA, nx: 4, ny: 1});
  // entrance: dark door and glazed lobby front
  caja(4.4, 5.0, 0.9, 3.35, 1.9, 2.2, 'liso', 0x2f211b);
  ventana('frente', 5.05, 6.65, 0.9, 3.2, 2.2, {vidrio: GL, marco: 0x55585a, nx: 2, ny: 2});
  // ground-floor window with security grille
  ventana('frente', 9.9, 13.1, 1.75, 3.2, 0.6, {vidrio: GD, marco: MA, nx: 4, ny: 1});
  for (let i = 0; i < 8; i++) {
    const x = 11.55 + i * 0.19;
    caja(x, x + 0.025, 1.8, 3.15, 0.52, 0.6, 'metal', 0x8b918b);
  }
  // garage shutter
  pano('frente', 14.2, 19.6, 0, 3.35, 2.18, 'metal', 0x1d1d1e);
  for (let i = 0; i < 11; i++) {
    caja(14.2, 19.6, 0.15 + i * 0.29, 0.21 + i * 0.29, 2.1, 2.2, 'metal', 0x38393a);
  }
  caja(16.85, 16.97, 0, 3.35, 2.05, 2.2, 'metal', 0x2a2a2b);

  // raised landing, steps, planter
  caja(3.9, 14.0, 0, 0.9, -0.5, 0.6, 'ladrillo', BR2);
  techo(3.9, 14.0, -0.5, 0.6, 0.91, 'concreto', 0x9b8f84);
  caja(4.4, 6.7, 0, 0.9, 0.6, 2.2, 'concreto', 0x9b8f84);
  for (let i = 0; i < 4; i++) {
    caja(10.0, 14.0, 0, 0.18 * (i + 1), -1.45 + i * 0.24, -0.5, 'concreto', i % 2 ? 0x82796f : 0x8d837a);
  }
  caja(0, 9.9, 0, 0.42, -1.45, -0.5, 'ladrillo', BR2);
  caja(0, 3.9, 0, 0.42, -0.5, 0.6, 'ladrillo', BR2);
  caja(0.15, 9.75, 0.42, 0.72, -1.3, -0.55, 'liso', 0x8f9a35);
  caja(0.15, 3.8, 0.42, 0.85, -0.55, 0.5, 'liso', 0x4d6b2d);
  caja(1.5, 3.9, 0.7, 0.95, -1.15, -0.6, 'liso', 0x5b3b4c);
  caja(4.6, 8.8, 0.7, 1.05, -1.1, -0.6, 'liso', 0x456129);
  baranda('frente', 0.05, 9.85, 0.42, -1.4, {alto: 0.55, color: 0xb9bcbc, cada: 0.22});
  baranda('frente', 3.95, 9.9, 0.9, -0.45, {alto: 0.9, color: 0xa7abad, cada: 1.2});
  // lamp post at the entrance
  caja(7.5, 7.6, 0.9, 3.05, 0.05, 0.15, 'metal', 0x252525);
  caja(7.35, 7.75, 3.05, 3.35, 0.0, 0.3, 'liso', 0xc9cdc9);

  // ---------- Two-storey annex on the left ----------
  caja(0, TX, F0, 6.5, 0, 13.4, 'ladrillo', BR);
  ventana('frente', 0.08, 3.52, 5.2, 6.42, 0, {vidrio: 0x9fb4c4, marco: MA, nx: 5, ny: 1});
  caja(0, TX, 5.08, 5.18, -0.07, 0, 'ladrillo', BR2);
  caja(0, TX, 6.5, 6.58, 0.05, 13.4, 'metal', 0x4a352c);
  inclinado(0, TX, 6.6, 0.1, 6.95, 13.3, 'metal', 0x63483b);
  for (let i = 0; i < 12; i++) {
    caja(0.05 + i * 0.3, 0.17 + i * 0.3, 6.58, 6.68, 0.05, 0.7, 'metal', 0x553c31);
  }
  aviso('frente', 1.0, 2.95, 4.2, 4.85, -0.02, 'Edificio Stella', {fondo: BR, tinta: 0x2a1d1a});
  aviso('frente', 1.0, 2.95, 3.88, 4.14, -0.02, 'AV. 116 No. 21-71', {fondo: BR, tinta: 0x2a1d1a});

  // ---------- Main tower ----------
  caja(TX, W, F0, YB, 0.15, 13.4, 'ladrillo', BR);
  caja(TX, 6.75, F0, YB, 0, 0.15, 'ladrillo', BR);
  caja(13.6, W, F0, YB, 0, 0.15, 'ladrillo', BR);
  // concrete strips behind the two large window bays
  caja(6.75, 9.55, F0, YB, 0.09, 0.15, 'concreto', CO2);
  caja(10.8, 13.6, F0, YB, 0.09, 0.15, 'concreto', CO2);
  // central brick pier rising as a chimney
  caja(9.55, 10.8, F0, 18.55, -0.05, 1.3, 'ladrillo', BR);
  caja(9.5, 10.85, 18.55, 18.9, -0.1, 1.35, 'ladrillo', BR2);
  inclinado(9.55, 10.8, 18.8, 1.35, 18.1, 2.8, 'ladrillo', BR2);
  for (const x of [9.55, 10.8]) {
    cuad([x, YR, 1.3], [x, 18.8, 1.3], [x, 18.1, 2.8], [x, YR, 2.8], 'ladrillo', BR);
  }

  for (let j = 0; j < N; j++) {
    const f = F0 + j * H;
    // small two-pane windows
    const s = [[3.95, 5.95], [14.6, 16.6], [17.5, 19.5]];
    for (let k = 0; k < 3; k++) {
      ventana('frente', s[k][0], s[k][1], f + 1.05, f + 2.3, 0,
        {vidrio: (j + k) % 3 === 1 ? GL : GC, marco: MA, nx: 2, ny: 1});
      caja(s[k][0] - 0.05, s[k][1] + 0.05, f + 0.98, f + 1.05, -0.05, 0, 'ladrillo', BR2);
    }
    // large bays: three panes above a low fixed strip
    const b = [[6.78, 9.52], [10.83, 13.57]];
    for (let k = 0; k < 2; k++) {
      const g = (j + k) % 2 ? GL : (k ? CU : 0x87939a);
      ventana('frente', b[k][0], b[k][1], f + 0.9, f + 2.32, 0.09, {vidrio: g, marco: MA, nx: 3, ny: 1});
      ventana('frente', b[k][0], b[k][1], f + 0.5, f + 0.9, 0.09, {vidrio: GD, marco: MA, nx: 2, ny: 1});
    }
  }

  // left side wall: concrete column strip, dark downpipe, slit windows
  caja(TX - 0.03, TX, 6.6, YB, 0.9, 1.2, 'concreto', CO2);
  caja(TX - 0.08, TX, 6.6, YB, 7.4, 7.52, 'metal', 0x3a2a25);
  for (let j = 2; j < N; j++) {
    const f = F0 + j * H;
    ventana('izq', 7.65, 8.65, f + 1.5, f + 2.05, TX, {vidrio: GD, marco: MA, nx: 2, ny: 1});
  }

  // ---------- Rear volumes following the lot ----------
  caja(4.75, W, 0, YB, 13.4, 17.35, 'ladrillo', BR);
  caja(3.25, W, 0, YB, 17.35, 19.55, 'ladrillo', BR);
  caja(0.02, W, 0, YB, 19.55, 23.45, 'ladrillo', BR);
  caja(3.25, W, 0, YB, 23.45, 30.75, 'ladrillo', BR);

  for (let j = 0; j < N; j++) {
    const f = F0 + j * H;
    ventana('frente', 0.6, 2.4, f + 1.05, f + 2.3, 19.55, {vidrio: GL, marco: MA, nx: 2, ny: 1});
    ventana('izq', 14.4, 16.4, f + 1.05, f + 2.3, 4.75, {vidrio: GL, marco: MA, nx: 2, ny: 1});
    ventana('izq', 25.0, 27.0, f + 1.05, f + 2.3, 3.25, {vidrio: GC, marco: MA, nx: 2, ny: 1});
    ventana('izq', 28.0, 29.8, f + 1.05, f + 2.3, 3.25, {vidrio: GL, marco: MA, nx: 2, ny: 1});
  }
  // back facade
  rejilla(3.6, 19.8, 0, F0 + N * H, 5, N + 1, (a0, a1, y0, y1, i, j) => {
    const f = j === 0 ? 0.3 : F0 + (j - 1) * H;
    const m = (a0 + a1) / 2, h = i % 2 ? 1.25 : 0.95;
    ventana('fondo', m - h, m + h, f + 1.0, f + 2.3, 30.75,
      {vidrio: (i + j) % 2 ? GL : GC, marco: MA, nx: i % 2 ? 3 : 2, ny: 1});
  });

  // ---------- Concrete crown and roofs ----------
  const crown = [
    [TX, 0, 13.4], [4.75, 13.4, 17.35], [3.25, 17.35, 19.55],
    [0.02, 19.55, 23.45], [3.25, 23.45, 30.75]
  ];
  for (const [x, z0, z1] of crown) {
    caja(x, W, YB, YR, z0, z1, 'concreto', CO);
    techo(x + 0.2, W - 0.2, z0, z1, YR + 0.01, 'concreto', 0x77746e);
    caja(x, x + 0.2, YR, YT, z0, z1, 'concreto', CO);
    caja(W - 0.2, W, YR, YT, z0, z1, 'concreto', CO);
  }
  caja(TX + 0.2, W - 0.2, YR, YT, 0, 0.2, 'concreto', CO);
  caja(3.45, W - 0.2, YR, YT, 30.55, 30.75, 'concreto', CO);
  caja(0.22, 3.25, YR, YT, 19.55, 19.75, 'concreto', CO);
  caja(0.22, 3.25, YR, YT, 23.25, 23.45, 'concreto', CO);
  caja(TX + 0.2, 4.75, YR, YT, 13.2, 13.4, 'concreto', CO);
  // dark coping along the street edge
  caja(TX, 9.5, YT, YT + 0.06, 0, 0.25, 'metal', 0x4c4a47);
  caja(10.85, W, YT, YT + 0.06, 0, 0.25, 'metal', 0x4c4a47);

  // set-back upper concrete volumes
  caja(4.7, W - 0.2, YR, 18.6, 2.8, 13.0, 'concreto', 0x86837b);
  caja(4.6, W - 0.1, 18.6, 18.72, 2.7, 13.1, 'concreto', 0x6f6c66);
  caja(1.4, 11.0, YR, 18.4, 20.4, 28.5, 'concreto', 0x86837b);
  caja(1.3, 11.1, 18.4, 18.52, 20.3, 28.6, 'concreto', 0x6f6c66);
  ventana('izq', 21.2, 23.0, 17.75, 18.3, 1.4, {vidrio: GD, marco: MA, nx: 2, ny: 1});
}
