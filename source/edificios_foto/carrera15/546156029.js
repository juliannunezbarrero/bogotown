export const medidas = { ancho: 15.1, fondo: 25.2, alto: 15.85 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xe6e6e8, GR = 0x85847a, OSC = 0x4b4843, NAR = 0xc07f45, NEG = 0x1c1c1f;
  const VID = 0x6f7f90, MAR = 0x5d564c, AC = 0x8d949a;
  const X0 = 0.2, X1 = 15.05, ZF = 20.2, ZT = 10.3;
  const pisos = [[4.3, 5.8], [7.25, 8.75], [10.2, 11.7]];
  const bandas = [[3.85, 4.3], [5.8, 7.25], [8.75, 10.2]];

  // ---------- main volumes ----------
  caja(0.48, X1, 0, 3.85, 0.9, ZF, 'liso', 0xd6d5d2);
  caja(0.48, X1, 3.85, 12.1, 0.38, ZF, 'liso', BL);
  caja(9.95, X1, 0, 12.1, ZF, 25.05, 'liso', 0xdcdcdc);
  techo(0.5, X1, 0.4, ZF, 12.12, 'concreto', 0x8f8c86);
  techo(9.95, X1, ZF, 25.05, 12.12, 'concreto', 0x8f8c86);

  // ---------- front skin: white bands and recessed ribbon windows ----------
  for (const [a, b] of bandas) caja(X0, X1, a, b, 0, 0.4, 'liso', BL);
  caja(X0, X1, 11.7, 13, 0, 0.4, 'liso', BL);
  const vanos = [[0.7, 4.65], [5.1, 9.6], [10.05, 14.45]];
  pisos.forEach(([a, b], k) => {
    caja(X0, 0.7, a, b, 0, 0.4, 'liso', BL);
    caja(14.45, X1, a, b, 0, 0.4, 'liso', BL);
    caja(4.65, 5.1, a, b, 0.08, 0.4, 'liso', GR);
    caja(9.6, 10.05, a, b, 0.08, 0.4, 'liso', GR);
    caja(0.62, 14.53, a - 0.08, a, -0.08, 0.38, 'concreto', OSC);
    caja(0.7, 14.45, b - 0.06, b, 0.02, 0.38, 'liso', GR);
    vanos.forEach(([u, v], i) => {
      const col = k === 0 ? (i === 0 ? 0x8d9088 : 0x748886) : VID;
      ventana('frente', u, v, a, b - 0.06, 0.38, {vidrio: col, marco: MAR, nx: 5, ny: 1, grosor: 0.06});
      if (k === 0 && i > 0) pano('frente', u + 0.1, v - 0.1, a + 0.62, a + 0.86, 0.365, 'vidrio', 0x2f8a6c);
    });
  });

  // ---------- left side skin ----------
  for (const [a, b] of bandas) caja(X0, 0.5, a, b, 0.4, ZF, 'liso', BL);
  caja(X0, 0.5, 11.7, 13, 0.4, ZT, 'liso', BL);
  caja(X0, 0.5, 11.7, 12.1, ZT, ZF, 'liso', BL);
  const lados = [[5.7, 10], [10.5, 14.8], [15.3, 19.5]];
  for (const [a, b] of pisos) {
    caja(X0, 0.5, a, b, 0.4, 5.7, 'liso', BL);
    caja(X0, 0.5, a, b, 19.5, ZF, 'liso', BL);
    caja(0.27, 0.5, a, b, 10, 10.5, 'liso', GR);
    caja(0.27, 0.5, a, b, 14.8, 15.3, 'liso', GR);
    caja(0.13, 0.48, a - 0.08, a, 5.63, 19.57, 'concreto', OSC);
    for (const [u, v] of lados)
      ventana('izq', u, v, a, b, 0.48, {vidrio: 0x78828a, marco: MAR, nx: 5, ny: 1, grosor: 0.06});
  }

  // ---------- back ----------
  for (const [a, b] of pisos) {
    ventana('fondo', 1.2, 4.9, a, b, ZF, {vidrio: VID, marco: MAR, nx: 4, ny: 1});
    ventana('fondo', 5.5, 9.2, a, b, ZF, {vidrio: VID, marco: MAR, nx: 4, ny: 1});
    ventana('fondo', 10.8, 14.2, a, b, 25.05, {vidrio: VID, marco: MAR, nx: 4, ny: 1});
  }
  ventana('fondo', 1.5, 4.5, 1, 2.7, ZF, {vidrio: VID, marco: MAR, nx: 3, ny: 1});
  caja(6.5, 7.6, 0, 2.3, ZF, ZF + 0.05, 'metal', 0x55585a);

  // ---------- sign band, front ----------
  caja(0.05, 5.4, 2.98, 3.88, -0.25, 0.9, 'liso', 0xb4b8be);
  caja(5.4, 10.5, 2.98, 3.88, -0.22, 0.9, 'liso', NEG);
  caja(10.5, X1, 2.98, 3.88, -0.18, 0.9, 'liso', 0x35363a);
  caja(0.05, 5.4, 3.88, 3.93, -0.28, 0.1, 'metal', 0x8e9298);
  for (const x of [1.6, 1.98]) {
    caja(x, x + 0.3, 3.66, 3.74, -0.3, -0.25, 'liso', 0xa8683a);
    caja(x + 0.1, x + 0.2, 3.1, 3.66, -0.3, -0.25, 'liso', 0xa8683a);
  }
  aviso('frente', 2.75, 5.1, 3.08, 3.66, -0.265, 'El Retiro', {fondo: 0xb4b8be, tinta: 0x67625e});
  caja(2.95, 5.0, 3.73, 3.75, -0.27, -0.25, 'liso', 0x77736f);
  aviso('frente', 6.2, 9.7, 3.04, 3.82, -0.235, 'HEBRANTE', {fondo: NEG, tinta: 0xffffff});
  aviso('frente', 12.35, 14.4, 3.36, 3.8, -0.195, 'mobulaa', {fondo: 0x35363a, tinta: 0xe8664a});
  aviso('frente', 12.35, 14.4, 3.1, 3.32, -0.195, 'Motos eléctricas', {fondo: 0x35363a, tinta: 0xd0705a});
  // round mobulaa logo
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6, b = (i + 1) * Math.PI / 6, cx = 12, cy = 3.45, z = -0.195;
    cuad([cx + 0.3 * Math.cos(a), cy + 0.3 * Math.sin(a), z], [cx + 0.3 * Math.cos(b), cy + 0.3 * Math.sin(b), z],
      [cx + 0.25 * Math.cos(b), cy + 0.25 * Math.sin(b), z], [cx + 0.25 * Math.cos(a), cy + 0.25 * Math.sin(a), z], 'liso', 0xe8664a);
  }
  cuad([11.8, 3.45, -0.195], [12, 3.35, -0.195], [12.2, 3.45, -0.195], [12, 3.55, -0.195], 'liso', 0xe8664a);
  cuad([11.94, 3.45, -0.2], [12, 3.27, -0.2], [12.06, 3.45, -0.2], [12, 3.63, -0.2], 'liso', 0xe8664a);

  // ---------- El Retiro shop ----------
  caja(0.1, 0.65, 0, 2.98, 0, 0.6, 'liso', NAR);
  caja(1.22, 1.52, 0, 2.98, 0.05, 0.9, 'liso', NAR);
  caja(4.62, 5.4, 0, 2.98, 0, 0.9, 'liso', NAR);
  caja(0.65, 1.22, 0, 2.98, 0.25, 0.9, 'liso', 0xdedcd8);
  ventana('frente', 0.7, 1.18, 0.75, 2.45, 0.25, {vidrio: 0x9cc4b4, marco: NAR, grosor: 0.05});
  aviso('frente', 0.7, 1.18, 2.62, 2.8, 0.235, 'El Retiro', {fondo: 0xdedcd8, tinta: 0x8a6a4a});
  caja(1.52, 4.62, 2.68, 2.98, 0.2, 0.9, 'liso', 0xa96c38);
  for (let i = 0; i < 3; i++) caja(1.52, 4.62, 2.72 + i * 0.08, 2.75 + i * 0.08, 0.17, 0.2, 'metal', 0x8b572d);
  ventana('frente', 1.52, 3.75, 0.95, 2.68, 0.88, {vidrio: 0x83988f, marco: 0xc9ccca, nx: 1, ny: 1});
  caja(1.52, 3.75, 0, 0.95, 0.72, 0.9, 'liso', 0xe4e5e2);
  for (let i = 1; i < 14; i++) caja(1.52 + i * 0.16, 1.535 + i * 0.16, 0.05, 0.85, 0.705, 0.72, 'liso', 0xc6c8c5);
  pano('frente', 1.75, 3.6, 1.05, 1.42, 0.86, 'vidrio', 0xc4dcd2);
  caja(1.52, 3.75, 0.92, 0.97, 0.66, 0.9, 'liso', 0xf2f2ef);
  ventana('frente', 3.75, 4.62, 0.05, 2.68, 0.88, {vidrio: 0x6c7672, marco: 0xc9ccca});

  // ---------- Hebrante shop ----------
  caja(5.4, 9.9, 0, 2.98, 0.5, 0.9, 'liso', NEG);
  ventana('frente', 5.45, 7.05, 0.08, 2.9, 0.5, {vidrio: 0x4c4a47, marco: NEG, nx: 1, ny: 1});
  ventana('frente', 7.05, 8.3, 0.08, 2.9, 0.5, {vidrio: 0x57524c, marco: NEG, nx: 2, ny: 1});
  ventana('frente', 8.3, 9.85, 0.08, 2.9, 0.5, {vidrio: 0x4c4a47, marco: NEG, nx: 1, ny: 1});
  caja(6.98, 7.08, 0, 2.5, 0.38, 0.5, 'metal', 0xc8cbcd);
  caja(8.22, 8.32, 0, 2.5, 0.38, 0.5, 'metal', 0xc8cbcd);
  aviso('frente', 7.3, 8.0, 1.7, 1.95, 0.425, 'HEBRANTE', {fondo: 0x4c4a47, tinta: 0xe8e8e8});

  // ---------- mobulaa shop ----------
  caja(9.9, 10.2, 0, 2.98, 0, 0.9, 'liso', BL);
  caja(12.9, 13.4, 0, 2.98, 0, 0.9, 'liso', BL);
  caja(14.6, X1, 0, 2.98, 0, 0.9, 'liso', BL);
  aviso('frente', 12.98, 13.32, 2.0, 2.6, -0.015, 'ECO', {fondo: 0x4aa58a, tinta: 0xffffff});
  for (const [a, b, n] of [[10.2, 12.9, 3], [13.4, 14.6, 2]]) {
    caja(a, b, 2.5, 2.98, 0.4, 0.9, 'metal', 0xc9cbca);
    for (let i = 0; i < 4; i++) caja(a, b, 2.55 + i * 0.11, 2.58 + i * 0.11, 0.38, 0.4, 'metal', 0x9fa2a2);
    ventana('frente', a, b, 0.05, 2.5, 0.88, {vidrio: 0x7d8b92, marco: 0xb5b8b9, nx: n, ny: 1});
  }

  // ---------- left side ground floor ----------
  caja(X0, 0.5, 0, 3, 0.6, ZF, 'liso', 0xd2d0cb);
  caja(0.05, 0.5, 2.98, 3.88, 0.9, 13, 'liso', 0xd9d3c8);
  caja(0.02, 0.2, 3.82, 3.9, -0.25, 13, 'liso', NAR);
  caja(0.02, 0.2, 2.96, 3.04, -0.25, 13, 'liso', NAR);
  caja(0.02, 0.2, 3.04, 3.82, -0.25, -0.15, 'liso', NAR);
  pano('izq', -0.15, 0.9, 3.04, 3.82, 0.04, 'liso', 0xd9d3c8);
  aviso('izq', 0.2, 2.7, 3.1, 3.76, 0.03, 'El Retiro', {fondo: 0xd9d3c8, tinta: 0x7d6236});
  const listones = (z0, z1) => {
    caja(0.14, 0.2, 0, 2.96, z0, z1, 'metal', 0x7c858d);
    const n = Math.floor((z1 - z0) / 0.16);
    for (let i = 0; i < n; i++) {
      const z = z0 + 0.03 + i * 0.16;
      const h = 0.7 + ((i * 7) % 5) * 0.28, y = ((i * 11) % 7) * 0.16;
      caja(0.08, 0.14, y, y + h, z, z + 0.08, 'liso', 0x8f6040);
      const y2 = y + h + 0.35;
      if (y2 < 2.6) caja(0.08, 0.14, y2, Math.min(2.94, y2 + 0.8), z, z + 0.08, 'liso', i % 2 ? 0x9a6a48 : 0x5f6972);
    }
  };
  listones(0.62, 4.6);
  listones(7.6, 13);
  // framed display window
  caja(0.05, 0.2, 0.05, 0.6, 4.6, 7.6, 'liso', NAR);
  caja(0.05, 0.2, 2.5, 2.96, 4.6, 7.6, 'liso', NAR);
  caja(0.05, 0.2, 0.6, 2.5, 4.6, 5.1, 'liso', NAR);
  caja(0.05, 0.2, 0.6, 2.5, 7.1, 7.6, 'liso', NAR);
  ventana('izq', 5.1, 7.1, 0.6, 2.5, 0.19, {vidrio: 0x9cc4b4, marco: 0x9a6434, grosor: 0.05});
  ventana('izq', 14, 16.5, 1, 2.6, 0.2, {vidrio: VID, marco: MAR, nx: 3, ny: 1});
  caja(0.15, 0.2, 0, 2.3, 17.6, 18.7, 'metal', 0x5b5e60);

  // security cameras at the corner
  caja(0.22, 0.27, 4.0, 4.7, -0.06, 0, 'metal', 0xd0d2d3);
  caja(0.22, 0.85, 4.25, 4.31, -0.12, -0.04, 'metal', 0xd0d2d3);
  caja(0.75, 0.95, 4.17, 4.27, -0.3, -0.04, 'liso', 0xededed);

  // ---------- parapets and terrace ----------
  caja(14.83, X1, 12.1, 13, 0.4, ZT, 'liso', BL);
  caja(14.83, X1, 12.1, 12.6, ZT, 25.05, 'liso', BL);
  caja(9.95, 14.83, 12.1, 12.6, 24.85, 25.05, 'liso', BL);
  caja(9.95, 10.15, 12.1, 12.6, ZF, 24.85, 'liso', BL);
  caja(0.12, 15.08, 13, 13.08, -0.08, 0.42, 'concreto', OSC);
  caja(0.12, 0.52, 13, 13.08, 0.42, ZT, 'concreto', OSC);
  caja(14.8, 15.08, 13, 13.08, 0.42, ZT, 'concreto', OSC);
  caja(0.25, 0.35, 12.1, 13, ZT, 15.2, 'metal', 0x574d47);
  for (let i = 0; i < 4; i++) caja(0.2, 0.4, 12.1, 13.08, ZT + i * 1.6, ZT + 0.07 + i * 1.6, 'metal', 0x77797a);
  baranda('izq', 15.2, 20.1, 12.1, 0.3, {alto: 0.95, color: 0xc4c8ca, vidrio: 0xc3d0d2, cada: 1});
  baranda('fondo', 0.3, 9.95, 12.1, 20.1, {alto: 0.95, color: 0xc4c8ca, vidrio: 0xc3d0d2, cada: 1});
  // stair / services box
  caja(10.6, 14.6, 12.1, 14.4, 13.5, 17.5, 'liso', 0xcfcdc8);
  caja(10.5, 14.7, 14.4, 14.5, 13.4, 17.6, 'concreto', 0x7d7a75);
  caja(11.2, 12.1, 12.1, 14.1, 13.45, 13.5, 'metal', 0x66696b);

  // ---------- steel and glass pergola ----------
  const YP = 15.15, px0 = 0.2, px1 = 14.9, pz0 = 0.1, pz1 = 10.2;
  const postes = [0.25, 3.3, 7, 10.8, 14.78];
  for (const x of postes) {
    caja(x, x + 0.09, 13.05, YP, 0.15, 0.24, 'metal', AC);
    caja(x, x + 0.09, 12.1, YP, 10.05, 10.14, 'metal', AC);
  }
  for (const z of [3.5, 6.8]) {
    caja(0.25, 0.34, 13.05, YP, z, z + 0.09, 'metal', AC);
    caja(14.86, 14.95, 13.05, YP, z, z + 0.09, 'metal', AC);
  }
  // perimeter beams
  caja(px0, 14.95, YP - 0.02, YP + 0.1, pz0, pz0 + 0.1, 'metal', AC);
  caja(px0, 14.95, YP - 0.02, YP + 0.1, pz1 - 0.1, pz1, 'metal', AC);
  caja(px0, px0 + 0.1, YP - 0.02, YP + 0.1, pz0, pz1, 'metal', AC);
  caja(14.85, 14.95, YP - 0.02, YP + 0.1, pz0, pz1, 'metal', AC);
  caja(0.25, 14.87, 14.78, 14.84, 0.17, 0.22, 'metal', AC);
  caja(0.27, 0.32, 14.78, 14.84, 0.17, 10.1, 'metal', AC);
  // grid
  for (let i = 1; i < 17; i++) {
    const x = px0 + (px1 - px0) * i / 17;
    caja(x - 0.025, x + 0.025, YP, YP + 0.08, pz0, pz1, 'metal', 0x747b7f);
  }
  for (let j = 1; j < 6; j++) {
    const z = pz0 + (pz1 - pz0) * j / 6;
    caja(px0, 14.9, YP, YP + 0.08, z - 0.025, z + 0.025, 'metal', 0x747b7f);
  }
  techo(px0, 14.95, pz0, pz1, YP + 0.11, 'vidrio', 0xa9b5b6);
  // diagonal bracing in the left bay
  cuad([0.25, YP, 0.15], [0.35, YP, 0.15], [3.4, YP, 10.1], [3.3, YP, 10.1], 'metal', 0x6c7276);
  cuad([3.3, YP, 0.15], [3.4, YP, 0.15], [0.35, YP, 10.1], [0.25, YP, 10.1], 'metal', 0x6c7276);
  // small white antenna panel
  caja(6.4, 6.75, YP + 0.08, 15.8, 0.12, 0.2, 'liso', 0xf2f2f2);
}
