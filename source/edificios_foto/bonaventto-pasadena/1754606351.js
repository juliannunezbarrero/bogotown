export const medidas = { ancho: 8.9, fondo: 24.3, alto: 9.25 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdfddd9, JUNTA = 0xb4b2ae, CORNISA = 0xb3b0a8, NEGRO = 0x202327;
  const ALU = 0xd5d6d4, VID = 0x6f8fa3, OSC = 0x2b3034, LOSA = 0x8f8c85;
  const F = 0.1; // facade plane
  const G = -1.4; // gate plane

  // ---------- Massing following the stepped lot ----------
  caja(0.1, 8.9, 0, 6.25, F, 11.8, 'liso', BLANCO);
  caja(2.3, 8.9, 0, 6.0, 11.8, 18.3, 'liso', 0xd6d3cc);
  caja(5.0, 8.9, 0, 3.2, 18.3, 24.2, 'liso', 0xd0cdc5);

  // Roof surfaces
  techo(0.1, 8.9, F, 11.8, 6.26, 'concreto', LOSA);
  techo(2.3, 8.9, 11.8, 18.3, 6.01, 'concreto', LOSA);
  techo(5.0, 8.9, 18.3, 24.2, 3.21, 'concreto', LOSA);

  // Main roof parapets and front cornice
  caja(0.1, 8.9, 6.25, 6.58, F, 0.3, 'liso', 0xcfccc6);
  caja(0.1, 8.9, 6.27, 6.52, -0.02, F, 'concreto', CORNISA);
  caja(0.1, 8.9, 6.52, 6.66, -0.08, 0.34, 'concreto', 0x9f9c95);
  caja(0.1, 0.25, 6.25, 6.6, 0.34, 11.8, 'concreto', CORNISA);
  caja(8.75, 8.9, 6.25, 6.6, 0.34, 11.8, 'concreto', CORNISA);
  caja(0.25, 8.75, 6.25, 6.6, 11.65, 11.8, 'concreto', CORNISA);
  // Middle volume parapets
  caja(2.3, 2.45, 6.0, 6.3, 11.8, 18.3, 'concreto', CORNISA);
  caja(8.75, 8.9, 6.0, 6.3, 11.8, 18.3, 'concreto', CORNISA);
  caja(2.45, 8.75, 6.0, 6.3, 18.15, 18.3, 'concreto', CORNISA);
  // Rear volume parapets
  caja(5.0, 5.15, 3.2, 3.5, 18.3, 24.2, 'concreto', CORNISA);
  caja(8.75, 8.9, 3.2, 3.5, 18.3, 24.2, 'concreto', CORNISA);
  caja(5.15, 8.75, 3.2, 3.5, 24.05, 24.2, 'concreto', CORNISA);

  // ---------- Rooftop block, low wall and water tanks ----------
  caja(1.05, 3.1, 6.25, 8.3, 4.0, 6.6, 'liso', 0xd9d7d1);
  caja(1.0, 3.15, 8.3, 8.4, 3.95, 6.65, 'concreto', 0xaaa79f);
  caja(3.1, 5.1, 6.25, 7.8, 4.2, 6.6, 'liso', 0xd3d1cb);
  caja(3.1, 5.15, 7.8, 7.9, 4.15, 6.65, 'concreto', 0xaaa79f);
  ventana('fondo', 1.5, 2.4, 6.4, 8.1, 6.6, {vidrio: OSC, marco: 0x77797a});

  const tanque = (cx, cz, r0, r1, y0, y1, color) => {
    const n = 12;
    const pt = (i, r, y) => {
      const a = i * Math.PI * 2 / n;
      return [cx + r * Math.cos(a), y, cz + r * Math.sin(a)];
    };
    for (let i = 0; i < n; i++) {
      cuad(pt(i, r0, y0), pt(i + 1, r0, y0), pt(i + 1, r1, y1), pt(i, r1, y1), 'liso', color);
      cuad(pt(i, r1, y1), pt(i + 1, r1, y1), pt(i + 1, r1 * 0.3, y1 + 0.06), pt(i, r1 * 0.3, y1 + 0.06), 'liso', color);
    }
    techo(cx - r1 * 0.28, cx + r1 * 0.28, cz - r1 * 0.28, cz + r1 * 0.28, y1 + 0.06, 'liso', color);
  };
  tanque(1.65, 4.6, 0.36, 0.44, 8.38, 9.17, 0x25272a);
  tanque(2.6, 5.4, 0.36, 0.42, 8.38, 8.62, 0x8e8d88);

  // ---------- Upper floor: horizontal board joints ----------
  const zj = F - 0.006;
  for (const y of [3.42, 3.8, 4.18]) pano('frente', 0.1, 8.9, y, y + 0.018, zj, 'liso', JUNTA);
  for (const y of [4.56, 4.94, 5.32, 5.7, 6.08]) {
    pano('frente', 0.1, 0.74, y, y + 0.018, zj, 'liso', JUNTA);
    pano('frente', 8.2, 8.9, y, y + 0.018, zj, 'liso', JUNTA);
  }

  // ---------- Upper floor: two window bands, 3 panes + 6 transoms each ----------
  const banda = (a0, a1) => {
    const w = (a1 - a0) / 3;
    for (let i = 0; i < 3; i++) {
      const b0 = a0 + i * w, b1 = b0 + w;
      ventana('frente', b0, b1, 4.58, 5.8, F, {vidrio: VID, marco: ALU, grosor: 0.045, saliente: 0.06});
      for (let j = 0; j < 2; j++) {
        const c0 = b0 + j * w / 2;
        ventana('frente', c0 + 0.025, c0 + w / 2 - 0.025, 5.83, 6.13, F, {vidrio: 0x7b8d96, marco: OSC, grosor: 0.05, saliente: 0.07});
      }
    }
    // light aluminium perimeter and main mullions
    for (let i = 0; i <= 3; i++) {
      const x = a0 + i * w;
      caja(x - 0.03, x + 0.03, 4.55, 6.17, F - 0.085, F, 'metal', ALU);
    }
    caja(a0 - 0.03, a1 + 0.03, 6.13, 6.18, F - 0.08, F, 'metal', ALU);
    caja(a0 - 0.05, a1 + 0.05, 4.5, 4.57, F - 0.12, F, 'liso', 0xc9c7c2);
  };
  banda(0.76, 4.12);
  banda(4.3, 8.18);

  // ---------- For-rent banners ----------
  aviso('frente', 3.95, 4.7, 6.42, 6.63, -0.1, 'SE ARRIENDA', {fondo: 0xd9d4cc, tinta: 0xc8402f});
  aviso('frente', 3.95, 4.7, 6.22, 6.42, -0.1, '310 806 0653', {fondo: 0xd9d4cc, tinta: 0x27304a});
  caja(3.95, 4.7, 6.22, 6.63, -0.095, F, 'liso', 0xd9d4cc);
  caja(4.5, 5.45, 3.78, 4.47, 0.07, F, 'liso', 0xeee6da);
  aviso('frente', 4.5, 5.45, 4.25, 4.47, 0.06, 'ARRIENDO CASA', {fondo: 0xeee6da, tinta: 0xd0452f});
  aviso('frente', 4.5, 5.45, 4.03, 4.25, 0.06, 'PARA OFICINAS', {fondo: 0xeee6da, tinta: 0xd0452f});
  aviso('frente', 4.5, 5.45, 3.78, 4.03, 0.06, '310 806 0653', {fondo: 0xeee6da, tinta: 0x1d1d22});

  // ---------- Ground floor wall behind the gate ----------
  ventana('frente', 0.9, 2.9, 0.9, 2.75, F, {vidrio: 0x46545c, marco: OSC, nx: 3, ny: 1});
  caja(3.35, 4.3, 0, 2.4, F - 0.05, F, 'liso', 0x3c3029);
  ventana('frente', 3.35, 4.3, 2.4, 2.75, F, {vidrio: 0x46545c, marco: OSC});
  ventana('frente', 5.4, 8.1, 0.9, 2.75, F, {vidrio: 0x46545c, marco: OSC, nx: 4, ny: 1});

  // ---------- Forecourt: paving and side walls ----------
  caja(0.1, 8.9, 0, 0.04, G, F, 'concreto', 0x8c8a85);
  caja(0.1, 0.22, 0, 3.1, G + 0.1, F, 'liso', 0xcfcdc8);
  caja(8.78, 8.9, 0, 3.1, G + 0.1, F, 'liso', 0xcfcdc8);

  // ---------- Black slatted gate ----------
  const zg0 = G, zg1 = G + 0.1;
  caja(0.1, 8.9, 3.1, 3.3, zg0 - 0.03, zg1 + 0.03, 'metal', 0x262b2c);
  caja(0.1, 0.2, 0, 3.1, zg0, zg1, 'metal', NEGRO);
  caja(8.8, 8.9, 0, 3.1, zg0, zg1, 'metal', NEGRO);
  caja(4.42, 4.6, 0, 3.1, zg0 - 0.03, zg1 + 0.03, 'metal', 0x191b1e);
  const hojas = [[0.2, 4.42], [4.6, 8.8]];
  for (const [a, b] of hojas) {
    caja(a, a + 0.07, 0.04, 3.1, zg0, zg1, 'metal', NEGRO);
    caja(b - 0.07, b, 0.04, 3.1, zg0, zg1, 'metal', NEGRO);
    for (let i = 0; i < 17; i++) {
      const y = 0.06 + i * 0.178;
      caja(a + 0.07, b - 0.07, y, y + 0.122, zg0 + 0.02, zg0 + 0.06, 'metal', NEGRO);
    }
  }
  // Rear stiffeners, plus the pedestrian door jamb in the right leaf
  for (const x of [1.6, 3.0, 7.2]) caja(x, x + 0.06, 0.04, 3.1, zg0 + 0.06, zg1, 'metal', NEGRO);
  caja(5.55, 5.65, 0.04, 3.1, zg0, zg1, 'metal', NEGRO);
  caja(4.66, 4.7, 1.0, 1.25, zg0 - 0.04, zg0 + 0.03, 'metal', 0x8a8c8d);

  // House number plate and round-style sticker
  pano('frente', 4.38, 4.64, 3.13, 3.27, zg0 - 0.04, 'liso', 0x2f6b55);
  pano('frente', 4.42, 4.6, 3.18, 3.22, zg0 - 0.045, 'liso', 0xe4e8e2);
  caja(4.12, 4.4, 2.47, 2.75, zg0 - 0.01, zg0 + 0.03, 'liso', 0x3a2527);
  aviso('frente', 4.15, 4.37, 2.54, 2.68, zg0 - 0.018, 'GLS', {fondo: 0x3a2527, tinta: 0xe8dfdc});

  // ---------- Electric fence over the gate ----------
  for (const x of [0.75, 4.47, 8.2]) {
    caja(x, x + 0.045, 3.3, 4.2, zg0 + 0.02, zg0 + 0.065, 'metal', 0x17181a);
    for (let k = 0; k < 5; k++) {
      const y = 3.45 + k * 0.16;
      caja(x - 0.025, x + 0.07, y, y + 0.05, zg0, zg0 + 0.085, 'liso', 0x17181a);
    }
  }
  for (let k = 0; k < 5; k++) {
    const y = 3.47 + k * 0.16;
    caja(0.75, 8.245, y, y + 0.008, zg0 + 0.038, zg0 + 0.046, 'metal', 0x6d7072);
  }

  // Roof-edge posts and wires
  for (const x of [0.3, 6.9, 8.55]) {
    const h = x === 6.9 ? 7.15 : 7.5;
    caja(x, x + 0.04, 6.6, h, 0.15, 0.19, 'metal', 0x2a2b2d);
  }
  for (const y of [6.8, 6.95, 7.1]) caja(0.3, 8.59, y, y + 0.008, 0.166, 0.174, 'metal', 0x6d7072);

  // ---------- Rear and inner-court elevations (inferred) ----------
  ventana('fondo', 0.6, 1.9, 1.0, 2.4, 11.8, {vidrio: VID, marco: ALU, nx: 2});
  ventana('fondo', 0.6, 1.9, 4.2, 5.5, 11.8, {vidrio: VID, marco: ALU, nx: 2});
  for (const z of [12.7, 15.4]) {
    ventana('izq', z, z + 1.7, 1.0, 2.4, 2.3, {vidrio: VID, marco: ALU, nx: 2});
    ventana('izq', z, z + 1.7, 4.0, 5.3, 2.3, {vidrio: VID, marco: ALU, nx: 2});
  }
  ventana('fondo', 2.9, 4.5, 1.0, 2.4, 18.3, {vidrio: VID, marco: ALU, nx: 2});
  ventana('fondo', 2.9, 4.5, 4.0, 5.3, 18.3, {vidrio: VID, marco: ALU, nx: 2});
  ventana('fondo', 5.6, 8.2, 4.0, 5.3, 18.3, {vidrio: VID, marco: ALU, nx: 3});
  ventana('izq', 19.3, 21.0, 1.0, 2.4, 5.0, {vidrio: VID, marco: ALU, nx: 2});
  caja(4.95, 5.0, 0, 2.2, 22.0, 22.9, 'liso', 0x5a4a3f);
  ventana('fondo', 5.7, 8.2, 1.0, 2.4, 24.2, {vidrio: VID, marco: ALU, nx: 3});
}
