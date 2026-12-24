export const medidas = { ancho: 5.7, fondo: 4.7, alto: 4.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 5.7;
  const blanco = 0xe4e5e2, zocalo = 0x8f8b80, verde = 0x3f5f4c, verdeOsc = 0x2f4a3b;
  const teja = 0xa8674b, tejaClara = 0xb97a5b, tejaOsc = 0x86503c, madera = 0x5c4636;
  const vidrio = 0x46545a;
  const xi = 0.25, xd = 5.45, zf = 0, zb = 4.4;
  const yAlero = 2.45, yCumbre = 3.9, zCumbre = 2.15, zA = -0.4, zB = 4.7;

  // Main volume and plinth
  caja(xi, xd, 0, 2.6, zf, zb, 'liso', blanco);
  caja(xi - 0.04, xd + 0.04, 0, 0.3, zf - 0.04, zb + 0.04, 'concreto', zocalo);

  // Gable ends
  for (const x of [xi, xd]) {
    cuad([x, 2.58, zf], [x, 2.58, zb], [x, 3.86, zCumbre + 0.03], [x, 3.86, zCumbre - 0.03], 'liso', blanco);
  }

  // Clay tile roof, two slopes
  cuad([0, yAlero, zA], [W, yAlero, zA], [W, yCumbre, zCumbre], [0, yCumbre, zCumbre], 'ladrillo', teja);
  cuad([0, yAlero, zB], [W, yAlero, zB], [W, yCumbre, zCumbre], [0, yCumbre, zCumbre], 'ladrillo', teja);

  // Raised tile rows
  const n = 19, paso = W / n;
  for (let i = 0; i < n; i++) {
    const a = i * paso + 0.05, b = (i + 1) * paso - 0.05, m = (a + b) / 2;
    const c = i % 3 === 0 ? tejaClara : (i % 3 === 1 ? teja : 0xb06f52);
    for (const z of [zA, zB]) {
      cuad([a, yAlero, z], [m, yAlero + 0.07, z], [m, yCumbre + 0.05, zCumbre], [a, yCumbre, zCumbre], 'liso', c);
      cuad([m, yAlero + 0.07, z], [b, yAlero, z], [b, yCumbre, zCumbre], [m, yCumbre + 0.05, zCumbre], 'liso', c);
    }
  }
  // Ridge
  caja(0, W, yCumbre - 0.06, 4.0, zCumbre - 0.11, zCumbre + 0.11, 'liso', tejaOsc);

  // Eave boards and rafter ends
  caja(0, W, yAlero - 0.1, yAlero + 0.01, zA, zA + 0.05, 'liso', madera);
  caja(0, W, yAlero - 0.1, yAlero + 0.01, zB - 0.05, zB, 'liso', madera);
  for (let i = 0; i < 9; i++) {
    const x = 0.35 + i * 0.615;
    caja(x, x + 0.08, yAlero - 0.08, yAlero + 0.02, zA + 0.04, 0.02, 'liso', madera);
  }
  // Verge boards on the gables
  for (const x of [0.01, W - 0.01]) {
    for (const z of [zA, zB]) {
      cuad([x, yAlero - 0.1, z], [x, yAlero + 0.01, z], [x, yCumbre, zCumbre], [x, yCumbre - 0.12, zCumbre], 'liso', madera);
    }
  }

  // Main facade: green central door between two shuttered windows
  caja(2.3, 3.4, 0, 2.2, -0.07, 0.02, 'liso', verdeOsc);
  caja(2.38, 2.83, 0.1, 2.12, -0.1, -0.05, 'liso', verde);
  caja(2.87, 3.32, 0.1, 2.12, -0.1, -0.05, 'liso', verde);
  ventana('frente', 2.44, 2.77, 1.2, 2.02, -0.1, {vidrio: vidrio, marco: verdeOsc, grosor: 0.04, saliente: 0.03, nx: 1, ny: 2});
  ventana('frente', 2.93, 3.26, 1.2, 2.02, -0.1, {vidrio: vidrio, marco: verdeOsc, grosor: 0.04, saliente: 0.03, nx: 1, ny: 2});
  caja(2.2, 3.5, 0, 0.12, -0.38, 0, 'concreto', zocalo);

  for (const a of [0.8, 3.95]) {
    const b = a + 0.95;
    ventana('frente', a, b, 0.9, 2.1, 0, {vidrio: vidrio, marco: verde, nx: 2, ny: 3});
    caja(a - 0.27, a - 0.01, 0.88, 2.12, -0.05, 0.01, 'liso', verde);
    caja(b + 0.01, b + 0.27, 0.88, 2.12, -0.05, 0.01, 'liso', verde);
    caja(a - 0.08, b + 0.08, 0.8, 0.88, -0.12, 0.01, 'concreto', 0xc9c6bc);
  }

  // Side facades
  for (const lado of [['izq', xi], ['der', xd]]) {
    ventana(lado[0], 0.8, 1.6, 0.95, 2.05, lado[1], {vidrio: vidrio, marco: verde, nx: 2, ny: 3});
    ventana(lado[0], 2.8, 3.6, 0.95, 2.05, lado[1], {vidrio: vidrio, marco: verde, nx: 2, ny: 3});
  }

  // Back facade
  ventana('fondo', 0.9, 1.8, 0.95, 2.05, zb, {vidrio: vidrio, marco: verde, nx: 2, ny: 3});
  ventana('fondo', 3.9, 4.8, 0.95, 2.05, zb, {vidrio: vidrio, marco: verde, nx: 2, ny: 3});
  caja(2.4, 3.3, 0, 2.1, zb - 0.02, zb + 0.07, 'liso', verde);
}
