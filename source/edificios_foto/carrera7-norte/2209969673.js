export const medidas = { ancho: 6.9, fondo: 5.0, alto: 5.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe9e7e0, OCRE = 0xc29a5c, ZOCALO = 0x9a8f80, MADERA = 0x4a3024;
  const TEJA = 0x9c5a40, LADR = 0x96583f, VID = 0x2b3338, MARCO = 0x3f2b20;
  const X0 = 0.1, X1 = 6.8, Z0 = 0, Z1 = 4.9, H = 3.5;

  // Main volume and base course
  caja(X0, X1, 0, 3.15, Z0, Z1, 'liso', BLANCO);
  caja(X0 - 0.04, X1 + 0.04, 0, 0.45, Z0 - 0.05, Z1 + 0.04, 'concreto', ZOCALO);

  // Parapets
  caja(X0, X1, 3.1, H, Z0, Z0 + 0.25, 'liso', BLANCO);
  caja(X0, X0 + 0.22, 3.1, H, Z0 + 0.25, Z1, 'liso', BLANCO);
  caja(X1 - 0.22, X1, 3.1, H, Z0 + 0.25, Z1, 'liso', BLANCO);

  // Clay tile roof falling to the back
  const rx0 = X0 + 0.22, rx1 = X1 - 0.22;
  inclinado(rx0, rx1, 3.45, Z0 + 0.25, 3.18, Z1 + 0.06, 'ladrillo', TEJA);
  for (let i = 0; i < 20; i++) {
    const x = rx0 + 0.08 + i * (rx1 - rx0 - 0.24) / 19;
    inclinado(x, x + 0.1, 3.49, Z0 + 0.25, 3.22, Z1 + 0.06, 'liso', 0xb06a4c);
  }
  caja(rx0, rx1, 3.05, 3.18, Z1 - 0.05, Z1 + 0.07, 'liso', MADERA);

  // Ochre coping on straight parapets
  caja(X0 - 0.06, X1 + 0.06, H, H + 0.12, Z0 - 0.08, Z0 + 0.31, 'liso', OCRE);
  caja(X0 - 0.06, X0 + 0.28, H, H + 0.12, Z0 + 0.31, Z1, 'liso', OCRE);
  caja(X1 - 0.28, X1 + 0.06, H, H + 0.12, Z0 + 0.31, Z1, 'liso', OCRE);

  // Curved gable: P maps (along, height, depth) to building coordinates
  function arco(P, c, r, h, d0, d1) {
    const n = 18, base = H + 0.05, g = 0.17;
    const pt = (i) => {
      const t = Math.PI * i / n;
      return [c - r * Math.cos(t), base + 0.04 + h * Math.sin(t)];
    };
    for (let i = 0; i < n; i++) {
      const [a, ya] = pt(i), [b, yb] = pt(i + 1);
      for (const d of [d0, d1]) {
        cuad(P(a, base, d), P(b, base, d), P(b, yb, d), P(a, ya, d), 'liso', BLANCO);
      }
      const e0 = d0 - 0.07, e1 = d1 + 0.07;
      for (const d of [e0, e1]) {
        cuad(P(a, ya - 0.04, d), P(b, yb - 0.04, d), P(b, yb + g, d), P(a, ya + g, d), 'liso', OCRE);
      }
      cuad(P(a, ya + g, e0), P(b, yb + g, e0), P(b, yb + g, e1), P(a, ya + g, e1), 'liso', OCRE);
      cuad(P(a, ya - 0.04, e0), P(b, yb - 0.04, e0), P(b, yb - 0.04, e1), P(a, ya - 0.04, e1), 'liso', OCRE);
    }
  }
  arco((a, y, d) => [a, y, d], 2.6, 2.2, 0.95, Z0, Z0 + 0.25);
  arco((a, y, d) => [X1 - d, y, a], 2.75, 1.75, 0.8, 0, 0.22);

  // Stepped bell gable with arched brick niche
  const e0 = 5.0, e1 = 6.6, ec = 5.8;
  caja(e0, e1, 3.55, 4.15, -0.06, 0.36, 'liso', OCRE);
  caja(e0 + 0.2, e1 - 0.2, 4.15, 4.75, -0.06, 0.36, 'liso', OCRE);
  caja(e0 + 0.45, e1 - 0.45, 4.75, 5.08, -0.06, 0.36, 'liso', OCRE);
  caja(e0 - 0.05, e0 + 0.25, 4.15, 4.24, -0.1, 0.4, 'liso', LADR);
  caja(e1 - 0.25, e1 + 0.05, 4.15, 4.24, -0.1, 0.4, 'liso', LADR);
  caja(e0 + 0.15, e0 + 0.5, 4.75, 4.84, -0.1, 0.4, 'liso', LADR);
  caja(e1 - 0.5, e1 - 0.15, 4.75, 4.84, -0.1, 0.4, 'liso', LADR);
  caja(e0 + 0.4, e1 - 0.4, 5.08, 5.2, -0.1, 0.4, 'liso', LADR);
  function nicho(r, z, color, mat) {
    pano('frente', ec - r, ec + r, 3.75, 4.4, z, mat, color);
    for (let i = 0; i < 10; i++) {
      const t = Math.PI * i / 10, u = Math.PI * (i + 1) / 10;
      cuad([ec, 4.4, z], [ec + r * Math.cos(t), 4.4 + r * Math.sin(t), z],
        [ec + r * Math.cos(u), 4.4 + r * Math.sin(u), z], [ec, 4.4, z], mat, color);
    }
  }
  nicho(0.36, -0.075, LADR, 'ladrillo');
  nicho(0.23, -0.09, 0x40291f, 'liso');

  // Front: long dark window band
  ventana('frente', 0.65, 4.55, 1.55, 2.75, Z0, {vidrio: VID, marco: MARCO, grosor: 0.09, nx: 6, ny: 1});
  caja(0.55, 4.65, 1.43, 1.55, -0.12, 0.02, 'liso', OCRE);
  caja(0.55, 4.65, 2.75, 2.89, -0.1, 0.02, 'liso', MADERA);

  // Front: timber entrance under the bell gable
  caja(5.12, 6.48, 0, 2.62, -0.09, 0.02, 'liso', OCRE);
  caja(5.24, 6.36, 0, 2.5, -0.12, 0.0, 'liso', MADERA);
  for (let k = 0; k < 2; k++) {
    const a = 5.3 + k * 0.53;
    caja(a, a + 0.47, 0.15, 1.2, -0.15, -0.1, 'liso', 0x5c3d2c);
    ventana('frente', a, a + 0.47, 1.35, 2.38, -0.12, {vidrio: VID, marco: 0x5c3d2c, grosor: 0.05, saliente: 0.04, nx: 2, ny: 3});
  }
  caja(5.1, 6.5, 0, 0.12, -0.4, 0, 'concreto', ZOCALO);

  // Right side: two tall brown openings under the curved gable
  for (const z of [1.25, 3.25]) {
    ventana('der', z, z + 1.0, 0.6, 2.65, X1, {vidrio: VID, marco: MADERA, grosor: 0.1, nx: 2, ny: 4});
    caja(X1 - 0.02, X1 + 0.08, 2.65, 2.79, z - 0.1, z + 1.1, 'liso', OCRE);
    caja(X1 - 0.02, X1 + 0.08, 0.48, 0.6, z - 0.1, z + 1.1, 'liso', OCRE);
  }

  // Left side: one small window
  ventana('izq', 2.0, 3.2, 1.5, 2.6, X0, {vidrio: VID, marco: MARCO, nx: 2, ny: 2});
  caja(X0 - 0.08, X0 + 0.02, 1.38, 1.5, 1.9, 3.3, 'liso', OCRE);

  // Back: service door and two windows
  caja(0.8, 1.7, 0, 2.2, Z1 - 0.02, Z1 + 0.07, 'liso', MADERA);
  ventana('fondo', 2.6, 3.8, 1.4, 2.5, Z1, {vidrio: VID, marco: MARCO, nx: 2, ny: 2});
  ventana('fondo', 4.7, 5.9, 1.4, 2.5, Z1, {vidrio: VID, marco: MARCO, nx: 2, ny: 2});
}
