export const medidas = { ancho: 10.0, fondo: 16.1, alto: 9.85 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xcdc9c0, LADO = 0xbab6ad, MARCO = 0x8f8a80, NEGRO = 0x1c1d20;
  const CAJA = 0x3a3b3f, BLANCO = 0xd9d8d3, CORTINA = 0xaaa9a0, VERDE = 0x8d9c92;
  const S = 3.6;   // underside of the upper volume
  const H = 9.2;   // main parapet
  const R = 8.4;   // roof level
  const G = 1.0;   // recessed ground floor plane

  // ---------- Massing ----------
  caja(0.1, 10, 0, S, G, 16, 'liso', LADO);
  caja(0, 10, S, R, 0, 0.3, 'liso', MURO);
  caja(0.1, 10, S, R, 0.3, 16, 'liso', LADO);
  // front parapet, side and rear parapets
  caja(0, 10, R, H, 0, 0.3, 'liso', MURO);
  caja(0.1, 0.3, R, 8.85, 0.3, 16, 'liso', LADO);
  caja(9.8, 10, R, 8.85, 0.3, 16, 'liso', LADO);
  caja(0.3, 9.8, R, 8.85, 15.8, 16, 'liso', LADO);
  // parapet flashing
  caja(0, 5.4, H, H + 0.05, 0, 0.32, 'metal', 0x8b8a86);
  // side walls closing the recessed entrance
  caja(0, 0.15, 0, S, 0, G, 'liso', BLANCO);
  caja(9.85, 10, 0, S, 0, G, 'liso', BLANCO);

  // ---------- Roof ----------
  techo(0.3, 9.8, 0.3, 15.8, R + 0.02, 'concreto', 0x85827b);
  for (let i = 0; i < 3; i++) {
    const z = 3.2 + i * 4;
    caja(3.4, 6.6, R, R + 0.25, z, z + 1.6, 'concreto', 0x9a978f);
    techo(3.5, 6.5, z + 0.1, z + 1.5, R + 0.27, 'vidrio', 0x9fb2b8);
  }
  caja(7.6, 8.8, R, R + 0.8, 12.6, 13.6, 'metal', 0x9b9d9c);

  // ---------- Dark sign volume, upper right ----------
  caja(5.4, 10, 6.85, 9.85, -0.4, 0.3, 'liso', CAJA);
  for (let i = 1; i < 4; i++) {
    const x = 5.4 + i * 1.15;
    pano('frente', x - 0.01, x + 0.01, 6.87, 9.83, -0.41, 'liso', 0x323337);
  }
  aviso('frente', 7.6, 9.75, 8.75, 9.35, -0.42, 'distrivolt', { fondo: CAJA, tinta: 0x1f2023 });

  // ---------- Projecting concrete frame with strip window ----------
  const fx0 = 1.15, fx1 = 9.45, fy0 = 4.2, fy1 = 6.2, fz = -0.55;
  caja(fx0, fx1, fy1 - 0.35, fy1, fz, 0, 'concreto', MARCO);
  caja(fx0, fx1, fy0, fy0 + 0.4, fz, 0, 'concreto', MARCO);
  caja(fx0, fx0 + 0.42, fy0 + 0.4, fy1 - 0.35, fz, 0, 'concreto', MARCO);
  caja(fx1 - 0.42, fx1, fy0 + 0.4, fy1 - 0.35, fz, 0, 'concreto', MARCO);
  const wy0 = fy0 + 0.4, wy1 = fy1 - 0.35;
  ventana('frente', 1.57, 3.6, wy0, wy1, 0, { vidrio: 0x5d6f7c, marco: 0xc9cac8, grosor: 0.05 });
  // central louvres
  pano('frente', 3.6, 6.85, wy0, wy1, -0.02, 'metal', 0x4c4c4b);
  const nl = 11, paso = (wy1 - wy0) / nl;
  for (let i = 0; i < nl; i++) {
    const y = wy0 + i * paso;
    caja(3.6, 6.85, y + 0.02, y + paso * 0.68, -0.1, 0, 'metal', 0x8b8983);
  }
  ventana('frente', 6.85, 9.03, wy0, wy1, 0, { vidrio: 0x7d8a8e, marco: 0xc9cac8, grosor: 0.05, nx: 4 });

  // round vent on the left of the facade
  caja(0.42, 0.62, 4.12, 4.32, -0.03, 0, 'liso', 0x2b2927);
  // drip edge under the upper volume
  caja(0, 10, S - 0.08, S, 0, 0.12, 'liso', 0x77746d);

  // ---------- Ground floor ----------
  // dark beam and plinth
  caja(0.15, 9.85, 3.2, S, G - 0.12, G, 'liso', 0x2b2b2c);
  caja(0.15, 9.85, 0, 0.15, G - 0.2, G, 'concreto', 0x77756f);

  // white block piers with joints and dark base
  const pilar = (a, b) => {
    caja(a, b, 0.9, 3.2, G - 0.15, G, 'liso', BLANCO);
    caja(a, b, 0, 0.9, G - 0.17, G, 'liso', 0x2a2b2d);
    for (let y = 1.3; y < 3.1; y += 0.4)
      pano('frente', a, b, y, y + 0.025, G - 0.16, 'liso', 0x96948e);
  };
  pilar(0.15, 0.7);
  pilar(3.0, 3.75);
  pilar(6.85, 7.5);
  pilar(9.5, 9.85);

  // roller shutter with ribs
  const cortina = (a, b, y0, y1, col, sombra) => {
    pano('frente', a, b, y0, y1, G - 0.03, 'metal', col);
    for (let y = y0 + 0.12; y < y1 - 0.03; y += 0.14)
      pano('frente', a, b, y, y + 0.025, G - 0.045, 'metal', sombra);
  };
  // left entrance: shutter, black lintel and door
  cortina(0.7, 3.0, 0.15, 3.2, CORTINA, 0x77766f);
  caja(0.7, 3.0, 2.3, 2.42, G - 0.12, G, 'metal', NEGRO);
  caja(0.7, 0.8, 0.15, 2.3, G - 0.12, G, 'metal', NEGRO);
  caja(2.4, 3.0, 0.15, 2.3, G - 0.1, G, 'metal', 0x252628);
  ventana('frente', 2.48, 2.92, 1.1, 2.2, G - 0.1, { vidrio: 0x4b5659, marco: NEGRO, grosor: 0.04 });
  caja(1.7, 1.95, 2.55, 2.8, G - 0.08, G, 'liso', 0x252525);

  // free-standing column carrying the overhang
  caja(3.8, 4.1, 0, S, 0.15, 0.45, 'liso', 0xc4c1b8);
  pano('frente', 3.85, 4.05, 2.75, 3.05, 0.14, 'liso', 0xd8b52d);
  pano('frente', 3.85, 4.05, 2.4, 2.65, 0.14, 'liso', 0xeeeeea);
  pano('frente', 3.85, 4.05, 2.1, 2.3, 0.14, 'liso', 0xb8453a);

  // central shopfront, greenish glazing behind vertical bars
  ventana('frente', 4.1, 6.85, 0.15, 3.2, G, { vidrio: VERDE, marco: 0x6d746f, nx: 6, ny: 2 });
  // right bay
  cortina(7.5, 9.5, 0.15, 3.2, 0x989b94, 0x70736e);

  // patterned dark panel leaning against the right bay
  cuad([8.0, 0, 0.25], [8.9, 0, 0.25], [9.5, 2.95, 0.84], [8.6, 2.95, 0.84], 'liso', 0x2c2623);
  for (let i = 0; i < 7; i++) {
    const t = 0.06 + i * 0.13, u = t + 0.06;
    const d = (i % 2) * 0.35;
    const px = (s, k) => 8.0 + 0.6 * s + k;
    const pz = s => 0.235 + 0.59 * s;
    cuad([px(t, 0.12 + d), 2.95 * t, pz(t)], [px(t, 0.42 + d), 2.95 * t, pz(t)],
         [px(u, 0.42 + d), 2.95 * u, pz(u)], [px(u, 0.12 + d), 2.95 * u, pz(u)], 'liso', 0x74503c);
  }

  // ---------- Black perimeter fence ----------
  const zf = -0.9, hf = 2.1;
  const postes = [0.05, 1.95, 3.35, 5.2, 6.7, 8.3, 9.87];
  for (const x of postes) caja(x, x + 0.1, 0, hf + 0.1, zf - 0.05, zf + 0.05, 'metal', NEGRO);
  caja(0.05, 9.97, 0, 0.1, zf - 0.06, zf + 0.06, 'concreto', 0x55534f);
  caja(0.05, 9.97, 0.25, 0.31, zf - 0.025, zf + 0.025, 'metal', NEGRO);
  caja(0.05, 9.97, 1.8, 1.86, zf - 0.025, zf + 0.025, 'metal', NEGRO);
  for (let x = 0.24; x < 9.85; x += 0.155)
    caja(x, x + 0.028, 0.08, hf, zf - 0.014, zf + 0.014, 'metal', NEGRO);
  // returns to the building
  for (const x of [0.05, 9.91]) {
    caja(x, x + 0.05, 0.25, 0.31, zf, 0.02, 'metal', NEGRO);
    caja(x, x + 0.05, 1.8, 1.86, zf, 0.02, 'metal', NEGRO);
    for (let z = zf + 0.15; z < 0; z += 0.155)
      caja(x + 0.01, x + 0.038, 0, hf, z, z + 0.028, 'metal', NEGRO);
  }

  // ---------- Rear facade (inferred) ----------
  rejilla(0.8, 9.3, 4.6, 6.2, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 16, { vidrio: 0x66757c, marco: 0xb5b6b3, nx: 2, saliente: 0.05 });
  }, { margenX: 0.3, margenY: 0.05 });
  pano('fondo', 1.2, 2.2, 0, 2.2, 16.02, 'metal', 0x55585a);
  ventana('fondo', 5.6, 8.8, 1.3, 2.6, 16, { vidrio: 0x66757c, marco: 0xb5b6b3, nx: 3, saliente: 0.05 });
}
