export const medidas = { ancho: 8.1, fondo: 25.0, alto: 7.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PUERTA = 0x35282a, PUERTA2 = 0x443436, ROJO = 0x7d3a38, LADR = 0x8c6252;
  const CONC = 0x857c74, OSC = 0x2b292c, VID = 0x5d6b78, CHAPA = 0x9a9896;
  const VERDE = 0x8a9382, SETO = 0x2c3322, SETO2 = 0x3c4029, ACERO = 0x3b4148;

  // ---------- Garage with terrace on top ----------
  caja(0, 4.35, 0, 3.0, 0.15, 5.0, 'concreto', CONC);
  pano('frente', 0.02, 4.05, 0.03, 2.75, 0.13, 'metal', PUERTA);
  const n = 26, w = 4.03 / n;
  for (let i = 0; i < n; i++) {
    caja(0.02 + i * w, 0.02 + i * w + w * 0.72, 0.03, 2.75, 0.07, 0.15, 'metal', i % 2 ? PUERTA : PUERTA2);
  }
  caja(0, 4.35, 2.75, 3.0, 0.0, 0.15, 'metal', OSC);
  // side pillar and downpipe
  caja(4.05, 4.8, 0, 2.75, 0.0, 0.4, 'concreto', 0x76695f);
  caja(4.72, 4.8, 0, 2.7, -0.07, 0.0, 'liso', 0xb9b4ae);
  // corrugated sheet eave
  caja(0, 4.6, 3.0, 3.08, -0.35, 5.0, 'metal', 0x6d6b6c);
  for (let i = 0; i < 23; i++) {
    caja(i * 0.2, i * 0.2 + 0.1, 3.08, 3.11, -0.35, 0.75, 'metal', i % 3 ? CHAPA : 0xc9c9c8);
  }
  caja(0, 4.6, 2.9, 3.0, -0.35, -0.28, 'metal', OSC);

  // Terrace railings
  baranda('frente', 0.05, 4.2, 3.08, 0.6, { alto: 1.05, color: 0x77797c, cada: 0.14 });
  baranda('izq', 0.6, 4.5, 3.08, 0.05, { alto: 1.05, color: 0x77797c, cada: 0.16 });

  // Tall screen wall between terrace and garden
  caja(4.22, 4.38, 3.0, 5.0, 0.4, 6.5, 'liso', 0x75655b);
  for (let i = 0; i < 15; i++) {
    const z = 0.45 + i * 0.4;
    caja(4.18, 4.22, 3.08, 5.0, z, z + 0.06, 'metal', 0x574b45);
  }
  caja(4.16, 4.42, 5.0, 5.06, 0.36, 6.5, 'metal', 0x5b5450);

  // Yellow terrace umbrella
  caja(3.17, 3.23, 3.08, 4.75, 2.17, 2.23, 'metal', 0xd8d4c8);
  caja(2.98, 3.42, 3.08, 3.16, 1.98, 2.42, 'concreto', 0x77736c);
  for (let i = 0; i < 8; i++) {
    const a = i * Math.PI / 4, b = (i + 1) * Math.PI / 4;
    const P = (r, t, y) => [3.2 + r * Math.cos(t), y, 2.2 + r * Math.sin(t)];
    const c = i % 2 ? 0xd9b93c : 0xe8d06a;
    cuad(P(0.88, a, 4.4), P(0.88, b, 4.4), P(0.03, b, 4.76), P(0.03, a, 4.76), 'liso', c);
    cuad(P(0.88, a, 4.26), P(0.88, b, 4.26), P(0.88, b, 4.4), P(0.88, a, 4.4), 'liso', c);
  }

  // ---------- Glazed room behind the terrace ----------
  caja(0, 2.9, 0, 5.1, 4.5, 13.0, 'liso', 0x55504e);
  ventana('frente', 0.06, 2.84, 3.2, 4.92, 4.5, { vidrio: VID, marco: 0x45403f, nx: 4, ny: 1 });
  for (let i = 1; i < 18; i++) {
    const x = 0.06 + i * 2.78 / 18;
    caja(x - 0.012, x + 0.012, 3.2, 4.92, 4.42, 4.5, 'metal', 0x6b6865);
  }
  caja(0, 3.0, 5.1, 5.28, 4.2, 13.0, 'metal', 0xb5b7b8);
  caja(0, 3.0, 5.02, 5.1, 4.2, 4.5, 'metal', 0x57595b);
  for (let i = 0; i < 10; i++) {
    caja(0.1 + i * 0.29, 0.16 + i * 0.29, 5.28, 5.31, 4.2, 13.0, 'metal', CHAPA);
  }

  // ---------- Green rear volume ----------
  caja(0, 4.6, 0, 6.3, 13.0, 20.5, 'liso', VERDE);
  caja(0, 4.75, 6.3, 6.42, 12.6, 20.8, 'metal', 0x777a78);
  ventana('frente', 0.9, 2.5, 5.45, 6.12, 13.0, { vidrio: VID, marco: 0x4a4f52, nx: 3 });
  ventana('fondo', 0.6, 2.0, 3.9, 5.2, 20.5, { vidrio: VID, marco: 0x4a4f52, nx: 2 });
  ventana('fondo', 2.7, 4.1, 3.9, 5.2, 20.5, { vidrio: VID, marco: 0x4a4f52, nx: 2 });
  ventana('fondo', 0.6, 2.0, 1.0, 2.2, 20.5, { vidrio: VID, marco: 0x4a4f52, nx: 2 });
  pano('fondo', 2.9, 3.8, 0.05, 2.2, 20.53, 'metal', 0x4b3a30);

  // ---------- Brick garden wall and hedge ----------
  caja(4.8, 8.1, 0, 2.25, 0.0, 0.3, 'ladrillo', LADR);
  caja(4.8, 8.1, 2.25, 2.32, -0.04, 0.34, 'ladrillo', 0x74503f);
  caja(4.35, 8.1, 0, 2.2, 0.3, 6.5, 'concreto', 0x7b746c);
  caja(4.45, 8.1, 2.2, 3.55, 0.12, 1.05, 'liso', SETO);
  for (let i = 0; i < 18; i++) {
    const x = 4.45 + i * 0.2;
    for (let j = 0; j < 4; j++) {
      const k = (i * 7 + j * 5) % 6;
      const y = 2.33 + j * 0.31;
      caja(x, x + 0.2, y, y + 0.29, 0.02 + k * 0.016, 0.14, 'liso', k % 2 ? SETO : SETO2);
    }
    const h = ((i * 5) % 7) * 0.025;
    caja(x, x + 0.2, 3.55, 3.6 + h, 0.12, 1.0, 'liso', i % 3 ? SETO2 : 0x53482f);
  }

  // ---------- Red house ----------
  const zf = 6.5, zg = 9.0;
  caja(2.9, 8.1, 0, 5.4, zf, 13.0, 'liso', ROJO);
  caja(4.6, 8.1, 0, 5.4, 13.0, 15.5, 'liso', ROJO);
  // asymmetric gable
  for (const z of [zf, zg]) {
    cuad([2.9, 5.4, z], [8.1, 5.4, z], [8.1, 6.0, z], [4.7, 6.6, z], 'liso', ROJO);
  }
  cuad([8.1, 5.4, zf], [8.1, 5.4, zg], [8.1, 6.0, zg], [8.1, 6.0, zf], 'liso', ROJO);
  const z0 = 6.0, z1 = 9.1;
  cuad([2.7, 5.31, z0], [4.7, 6.64, z0], [4.7, 6.64, z1], [2.7, 5.31, z1], 'metal', 0x857b72);
  cuad([4.7, 6.64, z0], [8.1, 6.04, z0], [8.1, 6.04, z1], [4.7, 6.64, z1], 'metal', 0x857b72);
  // eave edges
  cuad([2.7, 5.2, z0], [4.7, 6.53, z0], [4.7, 6.64, z0], [2.7, 5.31, z0], 'metal', 0x5f554d);
  cuad([4.7, 6.53, z0], [8.1, 5.93, z0], [8.1, 6.04, z0], [4.7, 6.64, z0], 'metal', 0xa39a86);
  // corrugation ribs
  for (let i = 1; i < 16; i++) {
    const x = 4.7 + i * 0.21, y = 6.655 - (x - 4.7) * 0.1765;
    caja(x - 0.03, x + 0.03, y - 0.05, y + 0.02, z0, z1, 'metal', 0x9b9183);
  }
  // front windows
  ventana('frente', 4.95, 5.95, 4.1, 5.05, zf, { vidrio: 0x7d8b99, marco: 0x3a3436, nx: 2 });
  ventana('frente', 6.55, 7.85, 3.6, 5.2, zf, { vidrio: 0x8b9aa6, marco: 0x33363a, nx: 3, ny: 2 });
  ventana('frente', 4.95, 5.95, 2.4, 3.5, zf, { vidrio: VID, marco: 0x3a3436, nx: 2 });
  pano('frente', 6.7, 7.6, 2.2, 3.5, zf - 0.03, 'metal', 0x3a2a28);
  caja(6.4, 8.0, 3.48, 3.56, 5.9, zf, 'metal', ACERO);
  // back windows
  ventana('fondo', 5.1, 6.2, 3.8, 5.0, 15.5, { vidrio: VID, marco: 0x3a3436, nx: 2 });
  ventana('fondo', 6.7, 7.8, 3.8, 5.0, 15.5, { vidrio: VID, marco: 0x3a3436, nx: 2 });
  ventana('fondo', 5.1, 6.2, 1.0, 2.2, 15.5, { vidrio: VID, marco: 0x3a3436, nx: 2 });
  pano('fondo', 6.8, 7.7, 0.05, 2.2, 15.53, 'metal', 0x4b3a30);

  // ---------- Roof terrace with steel and glass pergola ----------
  caja(4.7, 8.1, 5.4, 5.9, zg, 15.5, 'liso', ROJO);
  techo(4.7, 8.1, zg, 15.5, 5.91, 'concreto', 0x77716b);
  techo(2.9, 4.7, zg, 13.0, 5.42, 'metal', 0x7d7770);
  for (const x of [4.75, 6.35, 7.98]) {
    for (const z of [9.15, 12.2, 15.3]) {
      caja(x, x + 0.1, 5.9, 7.65, z, z + 0.1, 'metal', ACERO);
    }
  }
  for (const z of [9.1, 12.15, 15.25]) {
    caja(4.7, 8.1, 7.6, 7.78, z, z + 0.14, 'metal', ACERO);
  }
  for (let i = 0; i < 6; i++) {
    const x = 4.7 + i * 0.66;
    caja(x, x + 0.08, 7.7, 7.84, 8.8, 15.5, 'metal', ACERO);
  }
  caja(4.7, 8.1, 7.84, 7.88, 8.8, 15.5, 'vidrio', 0x8c9ba3);
  baranda('frente', 4.75, 8.05, 5.9, 9.2, { alto: 1.0, color: ACERO, cada: 0.15 });
  baranda('der', 9.2, 15.4, 5.9, 8.05, { alto: 1.0, color: ACERO, cada: 0.2 });
  baranda('izq', 9.2, 15.4, 5.9, 4.75, { alto: 1.0, color: ACERO, cada: 0.2 });
  baranda('fondo', 4.75, 8.05, 5.9, 15.4, { alto: 1.0, color: ACERO, cada: 0.2 });
  ventana('frente', 4.9, 6.3, 6.0, 7.55, 12.2, { vidrio: 0x7f8f9a, marco: ACERO, nx: 2 });
  ventana('frente', 6.5, 7.95, 6.0, 7.55, 12.2, { vidrio: 0x7f8f9a, marco: ACERO, nx: 2 });
  caja(4.8, 8.05, 5.9, 7.6, 12.22, 15.2, 'liso', 0x6a4643);

  // ---------- Rear patio ----------
  caja(0, 8.1, 0, 0.12, 15.5, 25.0, 'concreto', 0x7d7973);
  caja(0, 0.18, 0, 2.4, 20.5, 25.0, 'ladrillo', LADR);
  caja(7.92, 8.1, 0, 2.4, 15.5, 25.0, 'ladrillo', LADR);
  caja(0, 8.1, 0, 2.4, 24.82, 25.0, 'ladrillo', LADR);
}
