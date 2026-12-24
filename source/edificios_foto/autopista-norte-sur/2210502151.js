export const medidas = { ancho: 5.2, fondo: 70.2, alto: 6.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 5.2, D = 70.1, F = 0.6, X = 0.25;
  const blanco = 0xe6e6e3, gris = 0x9b9fa3, junta = 0xc6c8c8, juntaG = 0x83878b;
  const azul = 0x1f4fb4, negro = 0x17181a, vid = 0x26323a, alu = 0xb9bdc0;
  const techoC = 0x8f9490, naranja = 0xc9502f, oscuro = 0x34383b;

  // ---------- Front screen wall with tall parapet ----------
  caja(0, 3.9, 0, 3.92, 0, F, 'liso', blanco);
  caja(3.9, W, 0, 3.92, 0.15, F, 'liso', 0x2a2e31);
  caja(0, W, 3.92, 4.13, -0.06, F, 'liso', azul);
  caja(0, W, 4.13, 6.14, 0, F, 'liso', gris);
  caja(0, W, 6.14, 6.2, -0.03, F, 'metal', 0x7d8185);

  // cladding joints
  for (const y of [0.78, 1.56, 2.34, 3.12]) {
    caja(0, 3.9, y, y + 0.018, -0.008, 0, 'liso', junta);
  }
  caja(0, 3.9, 0, 0.1, -0.02, 0, 'liso', 0xa5a7a6);
  caja(0, W, 5.34, 5.365, -0.008, 0, 'liso', juntaG);
  for (const x of [1.05, 2.1, 3.15, 4.2]) {
    caja(x, x + 0.022, 4.13, 6.14, -0.008, 0, 'liso', juntaG);
  }

  // showroom glazing, slightly recessed
  ventana('frente', 3.9, W, 0.08, 3.14, 0.15, {vidrio: vid, marco: alu, grosor: 0.06, nx: 1, ny: 1});
  ventana('frente', 3.9, W, 3.14, 3.92, 0.15, {vidrio: vid, marco: alu, grosor: 0.06});
  caja(3.9, W, 0, 0.08, 0.05, 0.15, 'concreto', 0x8c8d8b);
  caja(3.86, 3.94, 0, 3.92, -0.02, 0.15, 'metal', 0x6d7275);

  // main lettering
  aviso('frente', 1.75, 5.08, 4.4, 5.12, -0.03, 'AUTONIZA', {fondo: gris, tinta: azul});

  // black electric-vehicle panel
  caja(0.5, 2.56, 1.02, 2.04, -0.05, 0, 'liso', negro);
  aviso('frente', 0.62, 2.44, 1.8, 1.99, -0.065, 'CHEVROLET', {fondo: negro, tinta: 0xd8d8d8});
  const zc = -0.068, bl = 0xf1f1ee;
  const q = (a, b, c, d, z, col) => cuad([a[0], a[1], z], [b[0], b[1], z], [c[0], c[1], z], [d[0], d[1], z], 'liso', col);
  q([1.1, 1.27], [2.26, 1.27], [2.24, 1.5], [1.14, 1.42], zc, bl);
  q([1.32, 1.45], [2.22, 1.49], [2.08, 1.72], [1.6, 1.72], zc, bl);
  q([1.45, 1.5], [1.72, 1.5], [1.72, 1.66], [1.62, 1.66], -0.074, negro);
  for (const cx of [1.36, 2.02]) {
    q([cx - 0.1, 1.2], [cx + 0.1, 1.2], [cx + 0.1, 1.36], [cx - 0.1, 1.36], -0.074, negro);
    q([cx - 0.065, 1.21], [cx + 0.065, 1.21], [cx + 0.065, 1.33], [cx - 0.065, 1.33], -0.08, bl);
  }
  q([1.78, 1.45], [1.86, 1.45], [1.94, 1.67], [1.86, 1.67], -0.08, azul);
  q([1.76, 1.3], [1.82, 1.3], [1.93, 1.51], [1.83, 1.51], -0.083, azul);
  q([0.74, 1.25], [0.94, 1.25], [0.94, 1.46], [0.74, 1.46], zc, bl);
  q([0.94, 1.32], [1.1, 1.32], [1.1, 1.35], [0.94, 1.35], zc, bl);

  // wall charger with conduit and looped cable
  caja(3.2, 3.24, 1.3, 2.48, -0.04, 0, 'metal', 0x55595c);
  caja(3.15, 3.29, 2.42, 2.52, -0.08, 0, 'liso', oscuro);
  caja(2.96, 3.2, 0.98, 1.32, -0.13, 0, 'liso', 0x2b2f32);
  caja(3.0, 3.16, 1.14, 1.27, -0.14, -0.13, 'liso', 0x71808a);
  caja(3.23, 3.37, 0.95, 1.28, -0.09, 0, 'liso', 0x3a3d40);
  for (const x of [2.98, 3.12, 3.3]) caja(x, x + 0.03, 0.42, 0.98, -0.05, 0, 'liso', negro);
  caja(2.98, 3.33, 0.39, 0.42, -0.05, 0, 'liso', negro);
  // small wall lamp
  caja(0.1, 0.24, 3.05, 3.17, -0.12, 0, 'liso', oscuro);

  // ---------- Long warehouse behind ----------
  caja(X, W, 0, 4.35, F, D, 'liso', blanco);
  // roof rising gently to the right
  const xe = 0.05, ye = 4.42, yr = 5.0;
  const yt = x => ye + (yr - ye) * (x - xe) / (W - xe);
  cuad([xe, ye, F], [W, yr, F], [W, yr, D], [xe, ye, D], 'metal', techoC);
  pano('der', F, D, 4.35, yr, W, 'liso', blanco);
  cuad([X, 4.35, D], [W, 4.35, D], [W, yr, D], [X, yt(X), D], 'liso', blanco);
  caja(xe, X, 4.27, 4.42, F, D, 'metal', 0x7f8583);
  caja(W - 0.22, W, 4.96, 5.08, F, D, 'metal', 0x777d7b);
  // sheet seams and translucent roof sheets
  for (let i = 1; i < 46; i++) {
    const z = F + i * 1.5;
    cuad([xe, ye + 0.02, z], [W - 0.22, yt(W - 0.22) + 0.02, z],
         [W - 0.22, yt(W - 0.22) + 0.02, z + 0.07], [xe, ye + 0.02, z + 0.07], 'metal', 0x747a77);
  }
  for (let i = 0; i < 7; i++) {
    const z = 6.75 + i * 9;
    cuad([1.1, yt(1.1) + 0.03, z], [4.2, yt(4.2) + 0.03, z],
         [4.2, yt(4.2) + 0.03, z + 1.0], [1.1, yt(1.1) + 0.03, z + 1.0], 'liso', 0xc3cbc8);
  }

  // ---------- Left side, facing the yard ----------
  caja(X - 0.03, X, 0, 0.3, F, D, 'concreto', 0x9d9e9b);
  // dark entrance beside the front corner
  caja(X - 0.05, X, 0, 2.6, 1.7, 5.1, 'liso', negro);
  ventana('izq', 1.8, 5.0, 0.1, 2.5, X - 0.05, {vidrio: 0x20282d, marco: oscuro, nx: 3, ny: 1});
  // louvred service openings
  for (const z of [6.6, 10.4]) {
    caja(X - 0.05, X, 0.3, 2.6, z, z + 3, 'metal', 0x73797c);
    for (let k = 0; k < 9; k++) {
      caja(X - 0.09, X - 0.05, 0.42 + k * 0.24, 0.52 + k * 0.24, z + 0.08, z + 2.92, 'metal', 0xa3a8aa);
    }
  }
  // white slab canopy over the front service area
  caja(0.02, X, 2.85, 3.08, 1.2, 22, 'liso', 0xd7d8d5);
  // offices
  for (let i = 0; i < 3; i++) {
    const z = 14.6 + i * 2.5;
    ventana('izq', z, z + 1.8, 1.0, 2.5, X, {vidrio: vid, marco: alu, nx: 2, ny: 1});
  }
  // high strip windows
  for (let i = 0; i < 7; i++) {
    const z = 1.6 + i * 2.95;
    ventana('izq', z, z + 2.3, 3.35, 3.95, X, {vidrio: 0x4b5a61, marco: alu, grosor: 0.05, nx: 3, ny: 1});
  }
  // workshop bays with roller shutters
  for (let i = 0; i < 8; i++) {
    const z = 24 + i * 5.6;
    const abierto = i % 3 === 1;
    caja(X - 0.04, X, 0, 3.1, z, z + 4.4, 'metal', abierto ? 0x25292b : 0x9fa5a7);
    if (!abierto) {
      for (let k = 1; k < 8; k++) {
        caja(X - 0.055, X - 0.04, k * 0.38, k * 0.38 + 0.03, z, z + 4.4, 'metal', 0x7f8588);
      }
    } else {
      caja(X - 0.1, X - 0.04, 2.75, 3.1, z, z + 4.4, 'metal', 0x9fa5a7);
    }
    caja(X - 0.09, X, 0, 4.27, z + 4.85, z + 5.05, 'liso', 0xd2d3d0);
  }
  // workshop sign and red-orange fascia
  caja(X - 0.1, X, 3.35, 4.05, 29.8, 34.2, 'liso', 0x25282b);
  aviso('izq', 29.9, 34.1, 3.42, 3.98, X - 0.12, 'TALLER DE SERVICIO', {fondo: 0x25282b, tinta: 0xe2d9c4});
  caja(0.04, X, 3.4, 4.0, 40.5, 69.6, 'liso', naranja);
  caja(0.03, X, 3.34, 3.4, 40.5, 69.6, 'liso', 0xe4e2dd);
  // downpipes
  for (const z of [0.9, 23.2, 39.9, 69.8]) {
    caja(X - 0.12, X, 0, 4.27, z, z + 0.12, 'metal', 0xb5b8b7);
  }

  // ---------- Right side: plain party wall, inset joint panels ----------
  for (let i = 1; i < 12; i++) {
    pano('der', i * 5.8, i * 5.8 + 0.05, 0, 4.35, W + 0.0, 'liso', junta);
  }

  // ---------- Back ----------
  caja(0.8, 2.0, 0, 2.2, D, D + 0.04, 'metal', 0x6f7679);
  ventana('fondo', 2.7, 4.6, 1.2, 2.4, D, {vidrio: vid, marco: alu, nx: 3, ny: 1});
  ventana('fondo', 0.8, 4.6, 3.2, 3.8, D, {vidrio: 0x4b5a61, marco: alu, nx: 5, ny: 1});
}
