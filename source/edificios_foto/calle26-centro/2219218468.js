export const medidas = { ancho: 7.3, fondo: 27.4, alto: 8.55 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 7.3, D = 27.4, ZF = 9;
  const BLANCO = 0xd3d7d7, GRIS = 0xb4b8b6, TEAL = 0x2f8674, TEAL_OSC = 0x236857;
  const VERDE = 0x15503b, VERDE_CL = 0x1f6249, VERDE_OSC = 0x0e3a2b;
  const LAMINA = 0xd0d3cf, LAMINA2 = 0xbcc0bc, VID = 0x27333a, MARCO = 0x2a3032;
  const N = 18;
  const curva = (x, lado, cima) => {
    const t = (x - W / 2) / (W / 2);
    return lado + (cima - lado) * (1 - t * t);
  };

  // ---------- Front volume: core, with the facade skin in front of it ----------
  caja(0, W, 0, 6.15, 0.2, ZF, 'concreto', BLANCO);
  caja(0, 0.2, 0, 3.4, 0, 0.2, 'liso', BLANCO);
  caja(2.9, 3.45, 0, 3.4, 0, 0.2, 'liso', BLANCO);
  caja(6.55, W, 0, 3.4, 0, 0.2, 'liso', BLANCO);
  caja(3.45, 6.55, 2.3, 3.4, 0, 0.2, 'liso', BLANCO);
  caja(0, W, 3.4, 6.15, 0, 0.2, 'liso', BLANCO);

  // Plinths on the piers
  caja(2.9, 3.45, 0, 0.35, -0.03, 0, 'concreto', GRIS);
  caja(6.55, W, 0, 0.35, -0.03, 0, 'concreto', GRIS);

  // Green line between storeys
  caja(0, W, 3.4, 3.52, -0.08, 0, 'liso', TEAL_OSC);

  // ---------- Large left gate, with glazed grid on top ----------
  caja(0.2, 2.9, 0, 2.45, 0.12, 0.2, 'metal', VERDE);
  pano('frente', 0.2, 2.9, 2.45, 3.4, 0.17, 'vidrio', 0x1c3430);
  for (let i = 0; i <= 8; i++) {
    const x = 0.2 + i * (2.64 / 8);
    caja(x, x + 0.06, 2.45, 3.4, 0.11, 0.2, 'metal', VERDE);
  }
  for (const y of [2.42, 2.88, 3.32]) caja(0.2, 2.9, y, y + 0.07, 0.1, 0.2, 'metal', VERDE);
  for (let i = 0; i <= 12; i++) {
    const x = 0.2 + i * (2.66 / 12);
    caja(x, x + 0.04, 0.05, 2.42, 0.09, 0.12, 'metal', VERDE_CL);
  }
  caja(0.2, 2.9, 1.2, 1.27, 0.08, 0.12, 'metal', VERDE_CL);
  pano('frente', 1.53, 1.57, 0, 2.42, 0.075, 'liso', VERDE_OSC);
  caja(1.5, 1.6, 0, 2.42, 0.08, 0.12, 'metal', VERDE);
  caja(1.62, 1.74, 1.02, 1.14, 0.04, 0.12, 'metal', 0x8d9390);

  // ---------- Right gate ----------
  caja(3.45, 6.55, 0, 2.3, 0.12, 0.2, 'metal', VERDE);
  for (let i = 0; i <= 14; i++) {
    const x = 3.45 + i * (3.06 / 14);
    caja(x, x + 0.04, 0.05, 2.25, 0.09, 0.12, 'metal', VERDE_CL);
  }
  for (const x of [4.45, 5.48]) caja(x, x + 0.06, 0, 2.3, 0.07, 0.12, 'metal', VERDE_OSC);
  caja(3.45, 6.55, 2.2, 2.3, 0.07, 0.12, 'metal', VERDE_OSC);
  caja(3.45, 6.55, 1.1, 1.17, 0.08, 0.12, 'metal', VERDE_CL);

  // Blank white sign panel above the right gate
  caja(3.5, 6.6, 2.48, 3.2, -0.09, 0, 'liso', 0xe4e7e6);
  caja(3.5, 6.6, 2.43, 2.48, -0.1, 0, 'metal', 0x8f9694);
  caja(3.5, 6.6, 3.2, 3.25, -0.1, 0, 'metal', 0x8f9694);

  // ---------- Upper windows ----------
  ventana('frente', 0.95, 2.55, 4.05, 5.2, 0, {vidrio: VID, marco: MARCO, nx: 3, ny: 2, grosor: 0.06});
  caja(0.88, 2.62, 3.95, 4.05, -0.09, 0, 'concreto', GRIS);
  ventana('frente', 3.6, 4.25, 4.05, 5.2, 0, {vidrio: 0x1d2529, marco: MARCO, nx: 1, ny: 1, grosor: 0.06});
  ventana('frente', 4.25, 6.6, 4.05, 5.2, 0, {vidrio: VID, marco: MARCO, nx: 4, ny: 2, grosor: 0.06});
  caja(3.53, 6.67, 3.95, 4.05, -0.09, 0, 'concreto', GRIS);

  // Rainwater pipe at the right edge
  caja(7.12, 7.2, 0.35, 5.3, -0.08, 0, 'metal', 0xbfc4c3);

  // ---------- Curved teal fascia and front roof ----------
  const zV = -0.3;
  caja(0, W, 5.3, 6.15, zV, 0, 'liso', TEAL);
  caja(0, W, 5.27, 5.35, zV - 0.04, 0, 'metal', TEAL_OSC);
  for (let i = 0; i < N; i++) {
    const a = W * i / N, b = W * (i + 1) / N;
    const ya = curva(a, 6.15, 7.15), yb = curva(b, 6.15, 7.15);
    cuad([a, 6.15, zV], [b, 6.15, zV], [b, yb, zV], [a, ya, zV], 'liso', TEAL);
    // Lighter rim following the arch
    cuad([a, ya - 0.1, zV - 0.03], [b, yb - 0.1, zV - 0.03], [b, yb, zV - 0.03], [a, ya, zV - 0.03], 'metal', 0x4a9c89);
    cuad([a, ya, zV - 0.03], [b, yb, zV - 0.03], [b, yb, 0.7], [a, ya, 0.7], 'metal', 0x4a9c89);
    cuad([a, ya, 0.7], [b, yb, 0.7], [b, yb, ZF], [a, ya, ZF], 'metal', i % 2 ? 0x74998f : 0x7da299);
  }
  // Sheet joints on the fascia
  for (let i = 1; i < 6; i++) {
    const x = W * i / 6;
    pano('frente', x - 0.012, x + 0.012, 5.36, curva(x, 6.15, 7.15) - 0.12, zV - 0.01, 'liso', TEAL_OSC);
  }

  // ---------- Rear warehouse with a white barrel vault ----------
  const LADO = 6.3, CIMA = 8.5;
  caja(0, W, 0, LADO, ZF, D, 'ladrillo', 0xa87f69);
  const bandas = 16;
  for (let i = 0; i < N; i++) {
    const a = W * i / N, b = W * (i + 1) / N;
    const ya = curva(a, LADO, CIMA), yb = curva(b, LADO, CIMA);
    for (const z of [ZF, D]) {
      cuad([a, LADO, z], [b, LADO, z], [b, yb, z], [a, ya, z], 'metal', LAMINA);
    }
    for (let k = 0; k < bandas; k++) {
      const z0 = ZF + (D - ZF) * k / bandas, z1 = ZF + (D - ZF) * (k + 1) / bandas;
      cuad([a, ya, z0], [b, yb, z0], [b, yb, z1], [a, ya, z1], 'metal', k % 2 ? LAMINA2 : LAMINA);
    }
    // Edge trim of the vault
    cuad([a, ya - 0.14, ZF - 0.08], [b, yb - 0.14, ZF - 0.08], [b, yb, ZF - 0.08], [a, ya, ZF - 0.08], 'metal', 0xe2e4e1);
    cuad([a, ya, ZF - 0.08], [b, yb, ZF - 0.08], [b, yb, ZF], [a, ya, ZF], 'metal', 0xe2e4e1);
    // Vertical ribs of the sheet gable
    if (i > 0) {
      caja(a - 0.03, a + 0.03, 6.15, ya - 0.06, ZF - 0.06, ZF, 'metal', LAMINA2);
      caja(a - 0.03, a + 0.03, LADO - 0.05, ya - 0.06, D - 0.05, D, 'metal', LAMINA2);
    }
  }
  // Ridge ventilator
  caja(W / 2 - 0.25, W / 2 + 0.25, CIMA - 0.15, 8.55, 12, 24, 'metal', 0xaeb3af);

  // ---------- Party walls: concrete frame flush with the brick ----------
  for (let k = 0; k <= 4; k++) {
    const z = ZF + 0.02 + k * ((D - ZF - 0.36) / 4);
    pano('izq', z, z + 0.3, 0, LADO, 0, 'concreto', 0xa5a49d);
    pano('der', z, z + 0.3, 0, LADO, W, 'concreto', 0xa5a49d);
  }

  // ---------- Back facade ----------
  const zB = D - 0.06;
  ventana('fondo', 0.9, 2.7, 3.9, 5.1, zB + 0.001, {vidrio: VID, marco: MARCO, nx: 3, ny: 1, saliente: 0.05});
  ventana('fondo', 4.6, 6.4, 3.9, 5.1, zB + 0.001, {vidrio: VID, marco: MARCO, nx: 3, ny: 1, saliente: 0.05});
  pano('fondo', 0.9, 2.7, 3.9, 5.1, D, 'vidrio', VID);
  pano('fondo', 4.6, 6.4, 3.9, 5.1, D, 'vidrio', VID);
  pano('fondo', 3.1, 4.2, 0, 2.2, D, 'metal', VERDE);
}
