export const medidas = { ancho: 29.4, fondo: 19.9, alto: 15.4 }; // metres
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa5583f, BR2 = 0x96503a, DK = 0x5e3227, CON = 0xb3aa98, WHITE = 0xd5d3ca;
  const ROOF = 0xb4bbbd, MANS = 0x3b3836, RED = 0x9c3a34, FR = 0x4a4540;
  const CURT = 0xb4b8b6, DARK = 0x47535c, MID = 0x87908f;
  const F = 4.5, B = 19.9, X = 28.0;
  const floors = [[4.75, 6.2], [7.55, 8.95], [10.05, 11.4]];

  // ---------- main volumes ----------
  caja(0, 26.3, 0, 11.6, F, B, 'ladrillo', BR);
  caja(26.3, X, 0, 3.8, F, 13.2, 'ladrillo', BR2);
  caja(26.3, X, 3.8, 11.6, F, B, 'ladrillo', BR);
  caja(22, X, 11.6, 12.7, F, B, 'ladrillo', BR);
  caja(0, 7.4, 11.6, 12.7, F, B, 'ladrillo', BR);

  // front podium with terrace
  caja(16, 28.3, 0, 3.9, 0.1, F, 'ladrillo', BR2);
  caja(19.5, 28.3, 0, 3.75, 0, 0.1, 'liso', WHITE);
  techo(16.1, 28.2, 0.2, F, 3.92, 'concreto', 0x9a8f82);
  baranda('frente', 16.05, 28.2, 3.9, 0.2, {alto: 1.1, color: 0x3a302c, cada: 0.2});
  baranda('der', 0.2, F, 3.9, 28.2, {alto: 1.1, color: 0x3a302c, cada: 0.2});
  baranda('izq', 0.2, F, 3.9, 16.1, {alto: 1.1, color: 0x3a302c, cada: 0.2});

  // ---------- central mansard ----------
  caja(7.4, 22, 11.6, 13.5, 6.2, B, 'ladrillo', BR2);
  techo(7.4, 22, 6.2, B, 13.52, 'metal', 0x92999b);
  caja(7.4, 22, 11.45, 11.85, 4.0, 4.65, 'liso', RED);
  inclinado(7.4, 22, 11.85, 4.1, 13.55, 6.2, 'liso', MANS);
  for (let i = 0; i < 4; i++) {
    const a = 9 + i * 3.3, y0 = 12.2, y1 = 13.15;
    const zz = y => 4.1 + (y - 11.85) * 2.1 / 1.7 - 0.05;
    cuad([a, y0, zz(y0)], [a + 1.3, y0, zz(y0)], [a + 1.3, y1, zz(y1)], [a, y1, zz(y1)], 'vidrio', 0x252a2e);
  }

  // ---------- curved metal roofs with brick gables ----------
  const N = 10;
  const prof = t => 12.75 + 1.65 * (1 - Math.pow(t, 1.8));
  const vault = (xi, xe) => {
    for (let i = 0; i < N; i++) {
      const t0 = i / N, t1 = (i + 1) / N;
      const a = xi + (xe - xi) * t0, b = xi + (xe - xi) * t1;
      const ya = prof(t0), yb = prof(t1);
      cuad([a, ya, F], [b, yb, F], [b, yb, B], [a, ya, B], 'metal', ROOF);
      cuad([a, 12.6, F], [b, 12.6, F], [b, yb, F], [a, ya, F], 'ladrillo', BR);
      cuad([a, 12.6, B], [b, 12.6, B], [b, yb, B], [a, ya, B], 'ladrillo', BR);
      // pale coping following the curve
      cuad([a, ya - 0.13, F - 0.03], [b, yb - 0.13, F - 0.03], [b, yb, F - 0.03], [a, ya, F - 0.03], 'concreto', CON);
    }
  };
  vault(22, 29.2);
  vault(7.4, 0);
  pano('izq', F, B, 11.6, 14.4, 22, 'ladrillo', BR);
  pano('der', F, B, 11.6, 14.4, 7.4, 'ladrillo', BR);

  // round windows
  const oculus = (cx, cy) => {
    const p = (r, k, z) => [cx + r * Math.cos(k * Math.PI / 8), cy + r * Math.sin(k * Math.PI / 8), z];
    for (let k = 0; k < 16; k++)
      cuad(p(0.52, k, 4.42), p(0.72, k, 4.42), p(0.72, k + 1, 4.42), p(0.52, k + 1, 4.42), 'ladrillo', DK);
    for (let k = 0; k < 16; k += 2)
      cuad([cx, cy, 4.45], p(0.54, k, 4.45), p(0.54, k + 1, 4.45), p(0.54, k + 2, 4.45), 'vidrio', DARK);
  };
  oculus(24, 12.6);
  oculus(5.4, 12.6);

  // ---------- main (front) facade windows ----------
  const cols = [[4.4, 9.4, 4], [10.9, 13.4, 2], [16, 18.5, 2], [20, 25, 4]];
  floors.forEach((f, j) => {
    cols.forEach((c, i) => {
      ventana('frente', c[0], c[1], f[0] - 0.1, f[1], F,
        {vidrio: (i + j) % 3 === 0 ? DARK : ((i + j) % 3 === 1 ? CURT : MID), marco: FR, nx: c[2], ny: 1});
      caja(c[0] - 0.05, c[1] + 0.05, f[0] - 0.24, f[0] - 0.1, F - 0.1, F, 'concreto', CON);
    });
  });
  [[1.5, 4.5], [6, 9], [12.3, 15]].forEach(c =>
    ventana('frente', c[0], c[1], 1.4, 3.1, F, {vidrio: DARK, marco: FR, nx: 6, ny: 2}));
  ventana('frente', 10, 11.4, 0, 2.6, F, {vidrio: DARK, marco: 0x3a302c, nx: 2, ny: 1});

  // toothed brick strip next to the corner
  for (let y = 4.2; y < 12.9; y += 0.3) {
    caja(26.5, 26.72, y, y + 0.15, F - 0.1, F, 'ladrillo', DK);
    caja(2.68, 2.9, y, y + 0.15, F - 0.1, F, 'ladrillo', DK);
  }

  // ---------- right side: projecting bays ----------
  caja(X, 29.2, 3.8, 12.75, 5.0, 11.5, 'ladrillo', BR);
  caja(X, 29.0, 3.8, 12.75, 13.2, B, 'ladrillo', BR);
  caja(X, 29.12, 3.62, 3.8, 5.05, 11.5, 'concreto', CON);
  caja(26.3, 28.95, 3.65, 3.8, 13.2, B, 'concreto', 0x9d8f7d);
  floors.forEach((f, j) => {
    const g = j === 2 ? DARK : CURT;
    // long corner window
    ventana('der', 5.08, 6.2, f[0], f[1], 29.2, {vidrio: CURT, marco: FR, nx: 1, ny: 1});
    ventana('der', 6.2, 10.4, f[0], f[1], 29.2, {vidrio: g, marco: FR, nx: j === 2 ? 2 : 4, ny: j === 0 ? 5 : 1});
    ventana('der', 10.4, 11.3, f[0], f[1], 29.2, {vidrio: CURT, marco: FR, nx: 1, ny: 1});
    ventana('frente', 28.1, 29.14, f[0], f[1], 5.0, {vidrio: CURT, marco: FR, nx: 1, ny: 1});
    // second bay
    ventana('der', 13.65, 14.9, f[0], f[1], 29.0, {vidrio: DARK, marco: FR, nx: 1, ny: 1});
    ventana('der', 14.9, 17.4, f[0], f[1], 29.0, {vidrio: CURT, marco: FR, nx: 2, ny: j === 2 ? 4 : 1});
    ventana('der', 17.4, 19.75, f[0], f[1], 29.0, {vidrio: j === 2 ? MID : CURT, marco: FR, nx: 2, ny: 1});
  });

  // ground floor, barred windows
  ventana('der', 0.5, 4.2, 1.8, 3.3, 28.3, {vidrio: MID, marco: FR, nx: 12, ny: 2});
  ventana('der', 5.0, 8.0, 1.8, 3.3, X, {vidrio: DARK, marco: FR, nx: 10, ny: 2});
  ventana('der', 8.5, 11.1, 1.8, 3.3, X, {vidrio: DARK, marco: FR, nx: 9, ny: 2});
  caja(X, X + 0.12, 1.65, 1.8, 4.9, 11.2, 'concreto', CON);

  // recessed entrance beneath the second bay
  caja(26.3, 28.6, 0, 0.18, 13.2, B, 'concreto', CON);
  caja(26.3, 28.2, 0.18, 0.36, 13.2, B, 'concreto', CON);
  ventana('der', 14.0, 16.2, 0.36, 2.9, 26.3, {vidrio: DARK, marco: 0x352c29, nx: 3, ny: 1});
  ventana('der', 17.0, 19.2, 1.3, 2.9, 26.3, {vidrio: DARK, marco: 0x352c29, nx: 6, ny: 2});
  caja(28.2, 28.7, 0, 3.65, 19.4, B, 'ladrillo', BR2);
  baranda('der', 16.8, 19.4, 0.36, 28.1, {alto: 0.95, color: 0x5a3a30, cada: 0.25});

  // ---------- chimney ----------
  caja(27.6, 29.4, 0, 15.1, 11.5, 13.2, 'ladrillo', BR);
  caja(27.55, 29.4, 15.1, 15.25, 11.45, 13.25, 'ladrillo', BR2);
  caja(28.1, 28.9, 15.25, 15.4, 12.0, 12.7, 'metal', 0x4a4a48);
  for (let i = 0; i < 3; i++)
    pano('der', 11.7 + i * 0.48, 12.02 + i * 0.48, 14.7, 14.95, 29.4, 'liso', 0x2a1d19);
  for (let i = 0; i < 3; i++)
    pano('frente', 27.8 + i * 0.5, 28.15 + i * 0.5, 14.7, 14.95, 11.49, 'liso', 0x2a1d19);
  for (let y = 3.9; y < 14.5; y += 0.3)
    caja(29.0, 29.3, y, y + 0.15, 13.2, 13.4, 'ladrillo', DK);

  // roof vents
  caja(24.2, 25.3, 13.4, 14.65, 8.2, 9.4, 'metal', 0xa3aaab);
  caja(24.1, 25.4, 14.65, 14.73, 8.1, 9.5, 'metal', 0x7f8687);
  for (let i = 0; i < 3; i++) {
    const z = 16.4 + i * 0.7;
    caja(26.4, 26.58, 13.2, 14.6, z, z + 0.18, 'metal', 0x6d7172);
    caja(26.32, 26.66, 14.6, 14.7, z - 0.08, z + 0.26, 'metal', 0x565a5b);
  }

  // ---------- back facade ----------
  floors.forEach((f, j) => {
    rejilla(1.2, 27.2, f[0], f[1], 7, 1, (a0, a1, y0, y1, i) => {
      ventana('fondo', a0, a1, y0, y1, B, {vidrio: (i + j) % 2 ? CURT : MID, marco: FR, nx: 2, ny: 1});
    }, {margenX: 0.6, margenY: 0});
  });
  rejilla(1.2, 25.2, 1.5, 3.0, 6, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, B, {vidrio: DARK, marco: FR, nx: 4, ny: 1});
  }, {margenX: 0.8, margenY: 0});

  // ---------- left side: mostly blank, small windows ----------
  floors.forEach(f => {
    ventana('izq', 8.0, 9.6, f[0], f[1], 0, {vidrio: MID, marco: FR, nx: 2, ny: 1, saliente: 0});
    ventana('izq', 14.6, 16.2, f[0], f[1], 0, {vidrio: CURT, marco: FR, nx: 2, ny: 1, saliente: 0});
  });
}
