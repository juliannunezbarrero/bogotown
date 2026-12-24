export const medidas = { ancho: 12, fondo: 27.6, alto: 15 }; // metres
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb78f6b, BR2 = 0xa97d5b, SOL = 0x94644a, DARK = 0x6f4f3d, SIDE = 0xa07658;
  const MAR = 0x3a3024, VID = 0x9fb0b8, VOSC = 0x4a565c, ORO = 0x8f7838, NEGRO = 0x1c1a16;
  const Zb = 0.7;            // ground floor plane, set back under the overhang
  const S = 5.2, T = 13.6;   // overhang soffit, roof slab

  // ---------- MASSING ----------
  caja(0, 9.55, S, T, 0, 24.1, 'ladrillo', BR);
  caja(9.55, 12, S, T, 1.3, 24.1, 'ladrillo', BR);
  caja(0, 10, 0, S, 1.1, 24.1, 'ladrillo', BR2);
  caja(10, 12, 0, S, 2.0, 24.1, 'ladrillo', BR2);
  // front layer of the ground floor, around the garage opening
  caja(0, 0.25, 0, S, Zb, 1.1, 'ladrillo', BR2);
  caja(3.55, 10, 0, S, Zb, 1.1, 'ladrillo', BR2);
  caja(0.25, 3.55, 2.45, S, Zb, 1.1, 'ladrillo', BR2);
  // rear wings
  caja(0, 2.2, 0, T, 24.1, 27.5, 'ladrillo', SIDE);
  caja(9.5, 12, 0, T, 24.1, 27.5, 'ladrillo', SIDE);

  // ---------- BALCONIES (open corner on the right) ----------
  const pisos = [6.0, 8.65, 11.3];
  caja(9.55, 12, S, 5.7, 0, 1.3, 'ladrillo', BR);
  caja(9.55, 12, 7.9, 8.35, 0, 1.3, 'ladrillo', BR);
  caja(9.55, 12, 10.55, 11.0, 0, 1.3, 'ladrillo', BR);
  caja(9.55, 12, 13.1, T, 0, 1.3, 'ladrillo', BR);
  [5.7, 8.35, 11.0].forEach((y) => {
    techo(9.56, 11.98, 0.02, 1.29, y + 0.01, 'concreto', 0x9a8878);
    pano('frente', 9.55, 12, y - 0.14, y - 0.01, -0.01, 'ladrillo', SOL);
    ventana('frente', 9.7, 11.15, y + 0.02, y + 2.1, 1.3, {vidrio: VOSC, marco: MAR, nx: 2, ny: 1, saliente: 0.05});
    baranda('frente', 9.6, 11.94, y, 0.07, {alto: 0.9, color: 0x24201c, cada: 0.14});
    baranda('der', 0.08, 1.28, y, 11.92, {alto: 0.9, color: 0x24201c, cada: 0.14});
  });

  // ---------- UPPER WINDOWS ----------
  // raised soldier-course brick surround
  function marcoLadrillo(a0, a1, y0, y1, p){
    caja(a0 - 0.14, a1 + 0.14, y1, y1 + 0.17, p - 0.05, p + 0.02, 'ladrillo', SOL);
    caja(a0 - 0.14, a1 + 0.14, y0 - 0.17, y0, p - 0.09, p + 0.02, 'ladrillo', SOL);
    caja(a0 - 0.12, a0, y0, y1, p - 0.05, p + 0.02, 'ladrillo', SOL);
    caja(a1, a1 + 0.12, y0, y1, p - 0.05, p + 0.02, 'ladrillo', SOL);
  }
  function grande(a0, a1, y0, y1, p, nx, vid){
    marcoLadrillo(a0, a1, y0, y1, p);
    ventana('frente', a0, a1, y0, y1, p, {vidrio: vid, marco: MAR, grosor: 0.06, saliente: 0.04, nx: nx, ny: 1});
    const yt = y0 + (y1 - y0) * 0.27;
    caja(a0, a1, yt, yt + 0.06, p - 0.05, p + 0.01, 'metal', MAR);
  }
  pisos.forEach((y, i) => {
    grande(0.87, 3.12, y, y + 1.65, 0, i === 0 ? 3 : 2, i === 0 ? VOSC : VID);
    grande(5.79, 7.91, y, y + 1.65, 0, 2, VID);
    const s0 = y + 0.65, s1 = y + 1.65;
    marcoLadrillo(3.92, 4.86, s0, s1, 0);
    ventana('frente', 3.92, 4.86, s0, s1, 0, {vidrio: i === 0 ? VOSC : VID, marco: MAR, grosor: 0.06, saliente: 0.04, nx: 2, ny: 2});
  });

  // soldier course and dark drip along the overhang
  caja(0, 9.55, S, 5.44, -0.03, 0.02, 'ladrillo', SOL);
  caja(0, 12, S - 0.06, S, 0, 0.12, 'liso', 0x4a3d33);

  // signs and floodlights
  aviso('frente', 6.05, 7.85, 5.47, 5.75, -0.03, 'PALMARES', {fondo: BR, tinta: 0x17130f});
  aviso('frente', 9.95, 11.75, 5.27, 5.52, -0.03, 'CRA.50 Nº 103A-79', {fondo: BR, tinta: 0x17130f});
  [5.5, 9.4].forEach((x) => {
    caja(x - 0.03, x + 0.03, 5.5, 5.72, -0.2, 0.01, 'metal', NEGRO);
    caja(x - 0.12, x + 0.12, 5.66, 5.84, -0.3, -0.12, 'metal', NEGRO);
  });

  // ---------- GROUND FLOOR ----------
  function reja(a0, a1, y0, y1, n){
    for (let i = 0; i <= n; i++) {
      const x = a0 + (a1 - a0) * i / n;
      caja(x - 0.012, x + 0.012, y0, y1, Zb - 0.09, Zb - 0.065, 'metal', 0x2b2620);
    }
    [y0 + 0.05, y0 + 0.5, y1 - 0.12].forEach((y) =>
      caja(a0, a1, y, y + 0.03, Zb - 0.09, Zb + 0.01, 'metal', 0x2b2620));
  }
  grande(0.9, 3.05, 3.3, 4.9, Zb, 2, VID);
  reja(0.9, 3.05, 3.3, 4.9, 13);
  grande(5.4, 7.15, 3.25, 4.9, Zb, 2, VID);
  reja(5.4, 7.15, 3.25, 4.9, 11);
  marcoLadrillo(9.0, 9.6, 3.0, 4.9, Zb);
  ventana('frente', 9.0, 9.6, 3.0, 4.9, Zb, {vidrio: VOSC, marco: MAR, nx: 2, ny: 1, grosor: 0.05});

  // round window
  const cx = 4.35, cy = 4.5, N = 16;
  const pt = (r, i, z) => [cx + r * Math.cos(i * 2 * Math.PI / N), cy + r * Math.sin(i * 2 * Math.PI / N), z];
  for (let i = 0; i < N; i++) {
    cuad(pt(0.42, i, 0.66), pt(0.58, i, 0.66), pt(0.58, i + 1, 0.66), pt(0.42, i + 1, 0.66), 'ladrillo', SOL);
    cuad(pt(0.37, i, 0.65), pt(0.43, i, 0.65), pt(0.43, i + 1, 0.65), pt(0.37, i + 1, 0.65), 'metal', MAR);
  }
  for (let i = 0; i < N; i += 2)
    cuad([cx, cy, 0.67], pt(0.4, i, 0.67), pt(0.4, i + 1, 0.67), pt(0.4, i + 2, 0.67), 'vidrio', VOSC);

  // stepped brick corbel under the overhang
  for (let i = 0; i < 6; i++) {
    const y = 4.24 + i * 0.16;
    caja(7.85 - i * 0.08, 8.72 + i * 0.02, y, y + 0.16, Zb - 0.1 - i * 0.11, Zb + 0.02, 'ladrillo', i % 2 ? SOL : BR);
  }

  // white downpipe
  caja(3.6, 3.66, 0, S, Zb - 0.06, Zb + 0.01, 'liso', 0xe4e0d8);

  // garage door with golden bars
  pano('frente', 0.25, 3.55, 0, 2.45, 1.08, 'liso', NEGRO);
  caja(0.25, 0.37, 0, 2.45, Zb - 0.02, 1.1, 'liso', 0xdedbd3);
  caja(3.43, 3.55, 0, 2.45, Zb - 0.02, 1.1, 'liso', 0xdedbd3);
  caja(0.37, 0.49, 0, 2.45, 0.92, 1.1, 'metal', ORO);
  caja(3.31, 3.43, 0, 2.45, 0.92, 1.1, 'metal', ORO);
  caja(0.49, 3.31, 2.33, 2.45, 0.92, 1.1, 'metal', ORO);
  caja(0.49, 3.31, 0.03, 0.15, 0.92, 1.1, 'metal', ORO);
  for (let i = 0; i < 11; i++) {
    const y = 0.29 + i * 0.185;
    caja(0.49, 3.31, y, y + 0.06, 0.96, 1.1, 'metal', ORO);
  }
  [[0.95, 1.2], [2.6, 2.85]].forEach((c) => {
    caja(c[0], c[1], 0.85, 1.0, 0.94, 1.1, 'metal', ORO);
    caja(c[0], c[1], 1.4, 1.55, 0.94, 1.1, 'metal', ORO);
  });
  caja(1.5, 2.3, 1.12, 1.32, 0.94, 1.1, 'metal', ORO);
  pano('frente', 0.1, 3.7, 2.46, 2.66, Zb - 0.01, 'ladrillo', SOL);

  // ---------- TERRACE, PLANTER, ENTRANCE ----------
  caja(3.7, 10, 0, 2.7, 0.05, Zb, 'ladrillo', BR2);
  caja(3.7, 10, 2.7, 2.79, 0, Zb, 'ladrillo', SOL);
  caja(4.7, 10.6, 0, 1.4, -1.45, 0.05, 'ladrillo', BR2);
  caja(4.7, 10.6, 1.4, 1.5, -1.5, -1.2, 'ladrillo', SOL);
  techo(4.72, 10.58, -1.2, 0.05, 1.42, 'liso', 0x5e6b2c);
  // oblique retaining wall beside the driveway
  cuad([3.7, 0, 0.05], [4.7, 0, -1.45], [4.7, 1.5, -1.45], [3.7, 2.7, 0.05], 'ladrillo', BR2);
  cuad([3.7, 2.7, 0.05], [4.7, 1.5, -1.45], [4.9, 1.5, -1.45], [3.95, 2.7, 0.05], 'ladrillo', SOL);
  cuad([3.95, 2.7, 0.05], [4.9, 1.5, -1.45], [4.9, 1.4, 0.05], [4.9, 1.4, 0.04], 'liso', 0x5e6b2c);
  // terracotta pots on the terrace wall
  [5.0, 6.7, 8.2, 9.6].forEach((x) => {
    caja(x - 0.26, x + 0.26, 2.79, 3.2, 0.1, 0.55, 'liso', 0xb5593a);
    techo(x - 0.22, x + 0.22, 0.14, 0.51, 3.21, 'liso', 0x3d4a24);
  });
  // landing and steps
  caja(10, 10.6, 0, 2.4, 0.05, 2.0, 'ladrillo', BR2);
  caja(10.6, 12, 0, 2.4, 1.2, 2.0, 'ladrillo', BR2);
  const NE = 11, dz = 2.7 / NE;
  for (let i = 0; i < NE; i++) {
    const y = 2.4 * (i + 1) / (NE + 1);
    caja(10.6, 12, 0, y, -1.5 + i * dz, -1.5 + (i + 1) * dz, 'ladrillo', 0x9c6a50);
    techo(10.6, 12, -1.5 + i * dz, -1.5 + (i + 1) * dz, y + 0.005, 'concreto', 0xa98672);
  }
  [10.68, 11.92].forEach((x) => {
    cuad([x, 0.98, -1.42], [x, 3.2, 1.15], [x, 3.28, 1.15], [x, 1.06, -1.42], 'metal', 0xcbb896);
    for (let i = 0; i < NE; i += 2) {
      const z = -1.42 + i * dz, y = 0.98 + (z + 1.42) * 2.22 / 2.57;
      caja(x - 0.02, x + 0.02, 0.1, y + 0.05, z - 0.02, z + 0.02, 'metal', 0xcbb896);
    }
  });
  baranda('frente', 10.02, 10.6, 2.4, 0.12, {alto: 0.9, color: 0xcbb896, cada: 0.12});
  ventana('frente', 10.25, 11.75, 2.42, 4.9, 2.0, {vidrio: 0x39434a, marco: MAR, nx: 3, ny: 1, saliente: 0.05});
  caja(11.05, 11.09, 3.2, 3.8, 1.9, 2.0, 'metal', 0xb8a06a);

  // ---------- TOP: CORNICE, PARAPETS, CHIMNEY, ROOF ----------
  caja(0, 12, T, 13.8, 0, 0.25, 'ladrillo', BR);
  caja(0, 8.3, 13.8, 13.92, -0.1, 0.3, 'ladrillo', DARK);
  caja(9.0, 12, 13.74, 13.86, -0.1, 0.3, 'ladrillo', DARK);
  caja(0, 12, 13.62, 13.7, -0.05, 0.02, 'ladrillo', DARK);
  caja(0, 0.2, T, 13.9, 0.3, 27.5, 'ladrillo', DARK);
  caja(11.8, 12, T, 13.85, 0.3, 27.5, 'ladrillo', DARK);
  caja(2.2, 9.5, T, 13.9, 23.9, 24.1, 'ladrillo', DARK);
  caja(0.2, 2.2, T, 13.9, 27.3, 27.5, 'ladrillo', DARK);
  caja(9.5, 11.8, T, 13.9, 27.3, 27.5, 'ladrillo', DARK);
  caja(2.0, 2.2, T, 13.9, 24.1, 27.3, 'ladrillo', DARK);
  caja(9.5, 9.7, T, 13.9, 24.1, 27.3, 'ladrillo', DARK);
  techo(0.2, 11.8, 0.25, 23.9, T + 0.02, 'concreto', 0x8b8780);
  techo(0.2, 2.0, 23.9, 27.3, T + 0.02, 'concreto', 0x8b8780);
  techo(9.7, 11.8, 23.9, 27.3, T + 0.02, 'concreto', 0x8b8780);

  caja(8.3, 9.0, T, 14.88, -0.04, 1.4, 'ladrillo', 0x8f6b52);
  caja(8.25, 9.05, 14.88, 15, -0.09, 1.45, 'ladrillo', DARK);
  pano('frente', 8.4, 8.61, 14.5, 14.75, -0.05, 'liso', NEGRO);
  pano('frente', 8.69, 8.9, 14.5, 14.75, -0.05, 'liso', NEGRO);
  [0.2, 0.8].forEach((z) => pano('izq', z, z + 0.4, 14.5, 14.75, 8.29, 'liso', NEGRO));

  // inferred stair bulkhead and skylight, away from the street
  caja(4.4, 7.4, T, 14.85, 11, 15, 'ladrillo', SIDE);
  techo(4.4, 7.4, 11, 15, 14.86, 'concreto', 0x8b8780);
  caja(8.4, 10, T, 13.85, 12, 14, 'metal', 0x77797a);
  techo(8.5, 9.9, 12.1, 13.9, 13.87, 'vidrio', VID);

  // ---------- BACK (inferred, same rhythm) ----------
  [3.3, 6.0, 8.65, 11.3].forEach((y) => {
    [[2.8, 4.9], [6.8, 8.9]].forEach((w) => {
      ventana('fondo', w[0], w[1], y, y + 1.6, 24.1, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
      caja(w[0] - 0.1, w[1] + 0.1, y - 0.15, y, 24.08, 24.18, 'ladrillo', SOL);
    });
    ventana('fondo', 5.4, 6.3, y + 0.6, y + 1.6, 24.1, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
    ventana('fondo', 0.45, 1.75, y, y + 1.6, 27.5, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
    ventana('fondo', 10.05, 11.45, y, y + 1.6, 27.5, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
  });
  ventana('fondo', 5.2, 6.5, 0.05, 2.3, 24.1, {vidrio: VOSC, marco: MAR, nx: 2, ny: 1});
}
