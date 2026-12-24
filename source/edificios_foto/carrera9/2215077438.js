export const medidas = { ancho: 4.8, fondo: 24.1, alto: 3.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 4.8;
  const X0 = 0.05, X1 = 4.75;
  const BLOQUE = 0xb4b6b6, BLANCO = 0xc6c9ca, JUNTA = 0x9a9d9e;
  const LADRILLO = 0x8a5545, ROJO = 0x6b2f2a, ZINC = 0x77756f, ZINC2 = 0x8d8b85;
  const OSCURO = 0x4b4744, VIDRIO = 0x39444a, CONC = 0x92908a;

  // ---------- Front volume: single storey under a low sheet roof ----------
  const zF = 11, hF = 2.9;
  caja(X0, X1, 0, hF, 0, zF, 'ladrillo', LADRILLO);
  caja(X0, X1, 0, 0.35, -0.04, 0.02, 'concreto', CONC);
  caja(X0, X0 + 0.22, 0, hF, -0.05, 0.02, 'concreto', CONC);
  caja(X1 - 0.22, X1, 0, hF, -0.05, 0.02, 'concreto', CONC);
  caja(X0, X1, 2.62, hF, -0.06, 0.02, 'concreto', CONC);

  // Roof slope, rising towards the back
  const zA = -0.6, yA = 2.92, yB = 3.42;
  const yr = z => yA + (yB - yA) * (z - zA) / (zF - zA);
  // Side infill between the wall head and the roof
  for (const x of [X0, X1]) {
    cuad([x, hF, 0], [x, hF, zF], [x, yr(zF), zF], [x, yr(0), 0], 'ladrillo', LADRILLO);
  }
  cuad([X0, hF, 0], [X1, hF, 0], [X1, yr(0), 0], [X0, yr(0), 0], 'liso', OSCURO);
  // Sheets in slightly different greys, weathered
  const tonos = [ZINC, 0x6d6a65, ZINC2, 0x74706a, 0x827f79, 0x696762];
  for (let i = 0; i < 6; i++) {
    const a = W * i / 6, b = W * (i + 1) / 6;
    cuad([a, yA, zA], [b, yA, zA], [b, yB, zF], [a, yB, zF], 'metal', tonos[i]);
  }
  // Corrugation ribs
  for (let i = 0; i < 24; i++) {
    const x = 0.06 + i * 0.2;
    inclinado(x, x + 0.07, yA + 0.02, zA, yB + 0.02, zF, 'metal', i % 3 ? 0x8b8983 : 0x64615d);
  }
  // Sheet overlaps
  for (const z of [3.2, 7]) {
    inclinado(0, W, yr(z) + 0.03, z, yr(z + 0.1) + 0.03, z + 0.1, 'metal', 0x5b5854);
  }
  // Dark fascia and eave rafters
  caja(0, W, 2.78, 2.94, -0.62, -0.55, 'metal', OSCURO);
  for (let i = 0; i < 6; i++) {
    const x = 0.12 + i * 0.9;
    caja(x, x + 0.07, 2.8, 2.91, -0.57, 0.02, 'liso', ROJO);
  }

  // ---------- Main facade openings ----------
  // Metal entrance door with a glazed transom
  caja(0.5, 1.5, 0.05, 2.15, -0.05, 0.03, 'metal', ROJO);
  pano('frente', 0.58, 0.98, 0.15, 2.05, -0.06, 'metal', 0x7b3a33);
  pano('frente', 1.02, 1.42, 0.15, 2.05, -0.06, 'metal', 0x7b3a33);
  caja(1.06, 1.11, 1.0, 1.18, -0.1, -0.04, 'metal', 0xb0aca2);
  ventana('frente', 0.5, 1.5, 2.17, 2.55, 0, {vidrio: VIDRIO, marco: ROJO, nx: 2, ny: 1});
  caja(0.4, 1.6, 0, 0.08, -0.3, 0.02, 'concreto', CONC);

  // Two barred windows
  for (const [a, b] of [[1.95, 3.05], [3.3, 4.4]]) {
    ventana('frente', a, b, 1.0, 2.4, 0, {vidrio: VIDRIO, marco: 0xd2d0c8, nx: 2, ny: 2});
    caja(a - 0.08, b + 0.08, 0.9, 1.0, -0.13, 0.02, 'concreto', CONC);
    for (let k = 0; k <= 6; k++) {
      const x = a + 0.02 + (b - a - 0.06) * k / 6;
      caja(x, x + 0.02, 0.98, 2.44, -0.11, -0.09, 'metal', 0xd8d6cf);
    }
    for (const y of [1.02, 1.7, 2.4]) {
      caja(a, b, y, y + 0.025, -0.115, 0.01, 'metal', 0xd8d6cf);
    }
  }

  // ---------- Rear volume: taller, pale painted block ----------
  const zR = 24, hR = 3.7;
  caja(X0, X1, 0, hR, zF, zR, 'concreto', BLOQUE);
  // Whitewashed upper face above the front roof
  pano('frente', X0, X1, 3.44, hR, zF - 0.01, 'liso', BLANCO);
  // Parapet around the flat roof
  techo(X0 + 0.1, X1 - 0.1, zF + 0.1, zR - 0.1, hR + 0.01, 'concreto', 0x7f7e7a);
  caja(X0, X1, hR, 3.9, zF, zF + 0.14, 'concreto', BLANCO);
  caja(X0, X1, hR, 3.9, zR - 0.14, zR, 'concreto', BLOQUE);
  caja(X0, X0 + 0.14, hR, 3.9, zF, zR, 'concreto', BLANCO);
  caja(X1 - 0.14, X1, hR, 3.9, zF, zR, 'concreto', BLOQUE);
  caja(0.02, W - 0.02, 3.89, 3.95, zF - 0.03, zF + 0.17, 'concreto', CONC);

  // Blank party walls: painted panels, block courses and concrete ties
  for (const [cara, p, x0, x1] of [['izq', 0.035, 0.02, 0.06], ['der', 4.765, 4.74, 4.78]]) {
    pano(cara, zF, zR, 0.3, 3.88, p, 'liso', cara === 'izq' ? BLANCO : BLOQUE);
    for (let k = 1; k < 9; k++) {
      caja(x0 + 0.005, x1 - 0.005, 0.3 + k * 0.4, 0.315 + k * 0.4, zF, zR, 'liso', JUNTA);
    }
    for (const z of [zF, 15.2, 19.5, zR - 0.22]) {
      caja(x0, x1, 0, 3.9, z, z + 0.22, 'concreto', CONC);
    }
    for (const z of [0, 3.6, 7.3]) {
      caja(x0, x1, 0, hF, z, z + 0.22, 'concreto', CONC);
    }
    caja(x0, x1, hF - 0.18, hF, 0, zF, 'concreto', CONC);
  }

  // ---------- Back facade ----------
  ventana('fondo', 0.6, 1.9, 1.1, 2.3, zR, {vidrio: VIDRIO, marco: 0xc9c7c0, nx: 2, ny: 1});
  caja(0.52, 1.98, 1.0, 1.1, zR - 0.02, zR + 0.08, 'concreto', CONC);
  caja(2.7, 3.6, 0.05, 2.15, zR - 0.02, zR + 0.05, 'metal', ROJO);
  ventana('fondo', 3.9, 4.4, 1.6, 2.2, zR, {vidrio: VIDRIO, marco: 0xc9c7c0});
  caja(X0, X1, 2.62, 2.82, zR - 0.02, zR + 0.04, 'concreto', CONC);
}
