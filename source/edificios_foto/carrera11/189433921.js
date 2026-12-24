export const medidas = { ancho: 15.8, fondo: 35.4, alto: 15.65 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa9694f, BR2 = 0x9c5f48, BL = 0xd9d7d0, GR = 0x8d8e8b, OSC = 0x33383a;
  const CL = 0xb9c0bf, VD = 0x55636a, ALU = 0xa9adab, NEG = 0x3b3d3d, ROOF = 0x8b8880;
  const H = 13.0;

  // ---------- main volumes ----------
  caja(0.1, 14.2, 0, 2.05, 1.5, 8, 'liso', BL);          // recessed ground floor
  caja(0.1, 14.2, 2.0, H, 0.5, 8, 'ladrillo', BR);       // front block
  const vols = [
    [0.1, 15.15, 8, 13.7],
    [5.15, 15.15, 13.7, 16],
    [5.15, 14.85, 16, 18.9],
    [0.1, 14.85, 18.9, 23.8],
    [0.1, 15.7, 23.8, 31.0],
    [0.1, 14.85, 31.0, 35.05]
  ];
  for (const v of vols) {
    caja(v[0], v[1], 0, H, v[2], v[3], 'ladrillo', BR);
    techo(v[0], v[1], v[2], v[3], H + 0.02, 'concreto', ROOF);
  }
  techo(0.1, 14.2, 0.5, 8, H + 0.02, 'concreto', ROOF);

  // ---------- front brick bands, each one projecting a little more ----------
  const bandas = [[2.0, 2.9, 0.1], [4.6, 5.4, 0.2], [7.1, 7.9, 0.3], [9.6, 10.4, 0.4], [12.0, 13.3, 0.6]];
  bandas.forEach((b, i) => {
    const y0 = b[0], y1 = b[1], d = b[2];
    const zi = i === 0 ? 1.5 : 0.52;
    caja(1.9, 14.3, y0, y1, -d, 0.7, 'ladrillo', BR);
    caja(0.1, 1.9, y0, y1, -d - 0.15, 0.7, 'ladrillo', BR2);
    // pale slab edge at the bottom and sill at the top
    caja(1.9, 14.33, y0, y0 + 0.1, -d - 0.03, 0.7, 'concreto', BL);
    caja(0.1, 1.9, y0, y0 + 0.1, -d - 0.18, 0.7, 'concreto', BL);
    caja(1.9, 14.33, y1 - 0.02, y1 + 0.05, -d - 0.04, 0.7, 'concreto', BL);
    caja(0.1, 1.9, y1 - 0.02, y1 + 0.05, -d - 0.19, 0.7, 'concreto', BL);
    // soffits
    cuad([1.9, y0, -d - 0.03], [14.33, y0, -d - 0.03], [14.33, y0, zi], [1.9, y0, zi], 'liso', 0xc4c2bb);
    cuad([0.1, y0, -d - 0.18], [1.9, y0, -d - 0.18], [1.9, y0, zi], [0.1, y0, zi], 'liso', 0xc4c2bb);
  });
  // white coping over the top band
  caja(0.1, 14.35, 13.3, 13.48, -0.72, 0.75, 'concreto', 0xdddcd6);

  // ---------- front windows, 4 identical storeys ----------
  const pisos = [[2.9, 4.6], [5.4, 7.1], [7.9, 9.6], [10.4, 12.0]];
  pisos.forEach((f, i) => {
    const y0 = f[0] + 0.05, y1 = f[1];
    const p = 0.5;
    // white columns
    for (const c of [[1.8, 2.3], [8.5, 8.8], [11.1, 11.4]])
      caja(c[0], c[1], f[0], f[1], 0.1, 0.55, 'liso', BL);
    caja(14.05, 14.2, f[0], f[1], 0.2, 0.55, 'liso', BL);
    // left bay, dark frames
    ventana('frente', 0.15, 1.78, y0, y1, p, {vidrio: i === 0 ? 0xa3a5a2 : VD, marco: NEG, nx: 2, grosor: 0.06});
    // long central bay: louvre, large panes, louvre
    ventana('frente', 2.32, 3.0, y0, y1, p, {vidrio: 0x7b8485, marco: ALU, nx: 4, grosor: 0.05});
    if (i === 1 || i === 2) {
      ventana('frente', 3.0, 6.4, y0, y1, p, {vidrio: CL, marco: ALU, nx: 3, grosor: 0.06});
      ventana('frente', 6.4, 7.8, y0, y1, p, {vidrio: i === 1 ? OSC : CL, marco: ALU, grosor: 0.06});
    } else {
      const m = y0 + 0.55;
      ventana('frente', 3.0, 4.6, y0, y1, p, {vidrio: CL, marco: ALU, grosor: 0.06});
      ventana('frente', 4.6, 6.2, m, y1, p, {vidrio: 0xced2cf, marco: ALU, grosor: 0.05});
      ventana('frente', 4.6, 6.2, y0, m, p, {vidrio: VD, marco: ALU, grosor: 0.05});
      ventana('frente', 6.2, 7.8, y0, y1, p, {vidrio: CL, marco: ALU, grosor: 0.06});
    }
    ventana('frente', 7.8, 8.48, y0, y1, p, {vidrio: 0x59605f, marco: ALU, nx: 4, grosor: 0.05});
    // two right-hand bays
    const v2 = [CL, CL, OSC, CL][i], v3 = [CL, CL, OSC, 0xc6cbc9][i];
    ventana('frente', 8.82, 10.5, y0, y1, p, {vidrio: v2, marco: ALU, nx: 2, grosor: 0.06});
    ventana('frente', 10.5, 11.08, y0, y1, p, {vidrio: 0x6c7575, marco: ALU, nx: 3, grosor: 0.05});
    ventana('frente', 11.42, 13.4, y0, y1, p, {vidrio: v3, marco: ALU, nx: 2, grosor: 0.06});
    ventana('frente', 13.4, 14.03, y0, y1, p, {vidrio: VD, marco: ALU, grosor: 0.05});
    // glass returning around the right corner
    ventana('der', 0.65, 1.5, y0, y1, 14.2, {vidrio: VD, marco: ALU, grosor: 0.05});
  });

  // ---------- ground floor ----------
  const g = 1.5;
  pano('frente', 0.2, 1.75, 0, 1.95, g - 0.03, 'liso', 0x2b2c2c);        // garage opening
  pano('frente', 2.35, 3.8, 0, 1.95, g - 0.03, 'liso', 0x2f3030);        // second opening
  caja(1.8, 2.3, 0, 2.0, 0.1, 1.55, 'liso', BL);
  caja(3.85, 4.15, 0, 2.0, 0.3, 1.55, 'liso', BL);
  // slanted white ramp wall beside the garage
  cuad([0.35, 0, 0.35], [1.8, 0, 0.35], [1.8, 1.15, 0.35], [0.35, 0.15, 0.35], 'liso', 0xe0dfda);
  // entrance: steps, railing, glazing and door
  caja(4.15, 8.5, 0, 0.12, 0.3, 1.55, 'concreto', 0xa5a29a);
  baranda('frente', 4.2, 5.3, 0.12, 0.4, {alto: 0.85, color: 0x3f4648, cada: 0.18});
  ventana('frente', 4.3, 6.2, 0.15, 1.95, g, {vidrio: 0x46525a, marco: NEG, nx: 2});
  ventana('frente', 6.2, 7.3, 0.12, 1.95, g, {vidrio: 0x3c474c, marco: NEG, nx: 2});
  ventana('frente', 7.3, 8.1, 0.15, 1.95, g, {vidrio: 0x46525a, marco: NEG});
  caja(8.1, 8.75, 0, 2.0, 0.3, 1.55, 'ladrillo', BR);
  // ground-floor windows with beige security grilles
  for (const w of [[8.8, 11.05], [11.45, 13.4]]) {
    caja(w[0], w[1], 0, 0.42, 0.5, 1.55, 'ladrillo', BR2);
    caja(w[0], w[1], 0.4, 2.0, 0.62, 1.55, 'liso', 0xb7b09c);
    ventana('frente', w[0] + 0.05, w[1] - 0.05, 0.47, 1.93, 0.62, {vidrio: 0x8f8d7e, marco: 0xc9c1aa, nx: 8, ny: 4, grosor: 0.04});
  }
  caja(11.05, 11.45, 0, 2.0, 0.15, 1.55, 'liso', BL);
  caja(13.4, 14.2, 0, 2.0, 0.15, 1.55, 'ladrillo', BR);

  // ---------- right side facade ----------
  for (const b of bandas) {
    const y0 = b[0], y1 = Math.min(b[1], H);
    // projecting courses on the stepped side blocks
    caja(14.15, 15.22, y0, y1, 7.93, 8.1, 'ladrillo', BR2);
    caja(15.1, 15.2, y0, y1, 8.0, 15.7, 'ladrillo', BR2);
    caja(15.65, 15.75, y0, y1, 23.85, 31.0, 'ladrillo', BR2);
    pano('der', 0.7, 8, y0, y0 + 0.1, 14.22, 'concreto', 0xc9c5bc);
  }
  pisos.forEach((f, i) => {
    const y0 = f[0] + 0.03, y1 = f[1] - 0.03;
    ventana('frente', 14.3, 15.1, y0, y1, 8, {vidrio: i === 2 ? OSC : CL, marco: ALU, grosor: 0.06});
    ventana('der', 8.1, 9.7, y0, y1, 15.15, {vidrio: VD, marco: ALU, nx: 2, saliente: 0.04});
    ventana('der', 11.2, 12.3, y0, y1, 15.15, {vidrio: VD, marco: BL, saliente: 0.04});
    ventana('der', 13.5, 15.4, y0, y1, 15.15, {vidrio: CL, marco: ALU, nx: 2, saliente: 0.04});
    ventana('der', 17.0, 18.8, y0, y1, 14.85, {vidrio: VD, marco: ALU, nx: 2, saliente: 0.04});
    ventana('der', 20.4, 22.2, y0, y1, 14.85, {vidrio: CL, marco: ALU, nx: 2, saliente: 0.04});
    ventana('frente', 14.92, 15.62, y0, y1, 23.8, {vidrio: VD, marco: ALU, grosor: 0.05});
    ventana('der', 24.1, 25.9, y0, y1, 15.7, {vidrio: CL, marco: ALU, nx: 2, saliente: 0.04});
    ventana('der', 28.2, 30.2, y0, y1, 15.7, {vidrio: VD, marco: ALU, nx: 2, saliente: 0.04});
    ventana('der', 32.2, 33.8, y0, y1, 14.85, {vidrio: VD, marco: ALU, nx: 2, saliente: 0.04});
    // light well on the left side
    ventana('izq', 14.6, 17.8, y0, y1, 5.15, {vidrio: VD, marco: ALU, nx: 3, saliente: 0.04});
  });
  for (const z of [9.0, 13.0]) ventana('der', z, z + 1.4, 0.8, 1.8, 15.15, {vidrio: VD, marco: ALU, nx: 2, saliente: 0.04});
  for (const z of [17.2, 20.6]) ventana('der', z, z + 1.4, 0.8, 1.8, 14.85, {vidrio: VD, marco: ALU, nx: 2, saliente: 0.04});

  // ---------- back facade ----------
  pisos.forEach((f) => {
    pano('fondo', 0.1, 14.85, f[0] - 0.12, f[0] - 0.02, 35.07, 'concreto', 0xc9c5bc);
    rejilla(0.6, 14.4, f[0] + 0.03, f[1] - 0.03, 4, 1, (a0, a1, y0, y1, i) => {
      ventana('fondo', a0, a1, y0, y1, 35.05, {vidrio: i % 2 ? CL : VD, marco: ALU, nx: 3});
    }, {margenX: 0.35, margenY: 0});
  });
  pano('fondo', 6.4, 7.4, 0, 1.95, 35.07, 'metal', 0x5b5f60);
  ventana('fondo', 1.2, 4.2, 0.7, 1.9, 35.05, {vidrio: VD, marco: ALU, nx: 3});
  ventana('fondo', 10, 13.2, 0.7, 1.9, 35.05, {vidrio: VD, marco: ALU, nx: 3});

  // ---------- roof parapets with pale coping ----------
  const pret = [
    [14.0, 14.2, 0.7, 8.2], [14.0, 15.15, 8.0, 8.2], [14.95, 15.15, 8.2, 16],
    [14.65, 14.85, 16, 23.8], [14.65, 15.7, 23.8, 24.0], [15.5, 15.7, 24.0, 31.0],
    [14.65, 15.7, 30.8, 31.0], [14.65, 14.85, 31.0, 35.05], [0.1, 14.65, 34.85, 35.05],
    [0.1, 0.3, 0.7, 13.7], [0.1, 5.35, 13.5, 13.7], [5.15, 5.35, 13.7, 18.9],
    [0.1, 5.35, 18.9, 19.1], [0.1, 0.3, 19.1, 34.85]
  ];
  for (const q of pret) {
    caja(q[0], q[1], H - 0.05, 13.4, q[2], q[3], 'ladrillo', BR);
    caja(q[0], q[1], 13.4, 13.48, q[2], q[3], 'concreto', BL);
  }

  // ---------- set-back penthouse ----------
  const T = 15.5;
  caja(0.35, 12.5, H, T, 2.8, 13.4, 'ladrillo', BR);
  caja(5.4, 12.5, H, T, 13.4, 22, 'ladrillo', BR);
  caja(0.3, 12.6, T, 15.65, 2.7, 13.45, 'concreto', 0x77736c);
  caja(5.35, 12.6, T, 15.65, 13.45, 22.05, 'concreto', 0x77736c);
  techo(0.45, 12.45, 2.85, 13.4, 15.65, 'concreto', ROOF);
  ventana('frente', 0.45, 1.85, 13.15, 14.85, 2.8, {vidrio: VD, marco: ALU, nx: 2});
  ventana('der', 4.0, 7.0, 13.15, 15.0, 12.5, {vidrio: VD, marco: ALU, nx: 3});
  ventana('der', 9.0, 12.0, 13.15, 15.0, 12.5, {vidrio: VD, marco: ALU, nx: 3});
  ventana('der', 15.0, 18.0, 13.15, 15.0, 12.5, {vidrio: VD, marco: ALU, nx: 3});
  ventana('fondo', 7.0, 11.0, 13.15, 15.0, 22, {vidrio: VD, marco: ALU, nx: 4});

  // left terrace: balustrade and light metal pergola
  baranda('frente', 0.15, 1.85, 13.48, -0.4, {alto: 0.75, color: ALU, vidrio: 0xa9b6b8});
  for (const x of [0.2, 1.78]) caja(x, x + 0.07, 13.45, 14.75, 0.2, 0.27, 'metal', ALU);
  caja(0.2, 1.85, 14.7, 14.78, 0.2, 0.27, 'metal', ALU);
  for (let k = 0; k < 5; k++) {
    const x = 0.2 + k * 0.395;
    caja(x, x + 0.06, 14.7, 14.78, 0.2, 2.85, 'metal', ALU);
  }

  // terrace planter with low greenery behind the coping
  caja(2.2, 13.8, H, 13.5, 0.75, 1.3, 'concreto', 0xb5b1a7);
  for (let k = 0; k < 19; k++) {
    const x = 2.25 + k * 0.6;
    const h = 0.16 + ((k * 7) % 5) * 0.06;
    caja(x, x + 0.56, 13.45, 13.5 + h, 0.8, 1.25, 'liso', k % 3 ? 0x5d7040 : 0x74804a);
  }
  caja(2.2, 3.3, 13.45, 14.15, 0.8, 1.28, 'liso', 0x557038);
}
