export const medidas = { ancho: 32.4, fondo: 50.2, alto: 3.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AZUL = 0x3f62b5, AZUL2 = 0x3757a3, BLANCO = 0xe4e4df, GRIS = 0x8d9296;
  const OSCURO = 0x2f2b29, MADERA = 0x5b4636, TERRA = 0xa8573f, LADR = 0xc2ad84;
  const flores = [0xd8433f, 0xf0c33a, 0xe88fb0, 0xf3efe4, 0xe07a2c, 0x5f8a3c, 0xb03a6e, 0x47702f, 0xf2d667, 0x8a4fa0, 0xc92f35];

  // One lateral row of flower stalls. t = distance from the courtyard edge.
  function puesto(izquierda, D, z0, z1, zFlor, colA, colB, colFascia){
    const X = t => izquierda ? 4.0 - t : 28.4 + t;
    const bx = (t0, t1, y0, y1, za, zb, m, c) => {
      const a = X(t0), b = X(t1);
      caja(Math.min(a, b), Math.max(a, b), y0, y1, za, zb, m, c);
    };
    // corrugated roof, sloping down to the courtyard
    const n = Math.round(z1 - z0), dz = (z1 - z0) / n;
    for (let i = 0; i < n; i++){
      const a = z0 + i * dz, b = a + dz;
      cuad([X(0), 2.72, a], [X(0), 2.72, b], [X(D), 3.25, b], [X(D), 3.25, a], 'metal', i % 2 ? colA : colB);
    }
    // roof ends
    for (const z of [z0 + 0.01, z1 - 0.01])
      cuad([X(0), 2.5, z], [X(D), 2.5, z], [X(D), 3.25, z], [X(0), 2.72, z], 'metal', colFascia);
    // fascia and beam
    bx(0, 0.08, 2.48, 2.74, z0, z1, 'metal', colFascia);
    bx(0.08, 0.2, 2.5, 2.62, z0, z1, 'metal', 0xb9bbb8);
    // dark back of the stalls and stepped displays
    bx(2.5, 2.6, 0, 2.95, zFlor, z1, 'liso', OSCURO);
    bx(1.9, 2.5, 0, 1.45, zFlor, z1, 'liso', MADERA);
    bx(1.3, 1.9, 0, 1.0, zFlor, z1, 'liso', 0x4d3c30);
    bx(0.7, 1.3, 0, 0.55, zFlor, z1, 'liso', MADERA);
    // posts and partitions
    const nb = 10, db = (z1 - z0 - 0.12) / nb;
    for (let i = 0; i <= nb; i++){
      const z = z0 + i * db;
      bx(0.08, 0.18, 0, 2.55, z, z + 0.1, 'metal', BLANCO);
      if (z > zFlor + 0.5) bx(1.0, 2.5, 0, 2.6, z, z + 0.08, 'liso', 0x4a4643);
    }
    // flowers
    const nf = Math.floor((z1 - zFlor - 0.3) / 0.56);
    const base = [0.55, 1.0, 1.45];
    for (let i = 0; i < nf; i++){
      for (let k = 0; k < 3; k++){
        const z = zFlor + 0.12 + i * 0.56 + (k % 2) * 0.1;
        const h = 0.24 + ((i * 5 + k * 3) % 4) * 0.07;
        const t = 0.76 + k * 0.6 + ((i + k) % 3) * 0.04;
        bx(t, t + 0.4, base[k], base[k] + h, z, z + 0.42, 'liso', flores[(i * 7 + k * 4 + (i % 3)) % flores.length]);
      }
    }
    // buckets on the floor
    for (let i = 0; i < 12; i++){
      const z = zFlor + 0.6 + i * 3.4;
      if (z + 0.35 < z1) bx(0.36, 0.7, 0, 0.38, z, z + 0.34, 'liso', i % 3 ? 0xd9b93c : 0x3568a8);
    }
  }

  // ---------- Left row: blue roof ----------
  caja(0, 4.0, 0, 0.06, 0.3, 46.3, 'concreto', 0x8f8478);
  caja(0, 0.15, 0, 3.25, 0.3, 46.3, 'concreto', GRIS);
  puesto(true, 4.0, 0.3, 46.3, 1.6, AZUL, AZUL2, AZUL);
  // street end: counter, posts, white edge and sign
  caja(0.15, 1.5, 0, 0.9, 0.4, 0.95, 'liso', 0xb9b6ac);
  caja(0.15, 1.5, 0.9, 2.5, 0.85, 0.95, 'liso', OSCURO);
  ventana('frente', 0.25, 1.45, 1.0, 2.1, 0.85, {vidrio: 0x5a6a70, marco: BLANCO, nx: 2});
  caja(0.15, 0.25, 0, 2.55, 0.32, 0.42, 'metal', BLANCO);
  caja(1.5, 1.6, 0, 2.55, 0.32, 0.42, 'metal', BLANCO);
  caja(0, 4.0, 2.46, 2.6, 0.3, 0.42, 'metal', BLANCO);
  caja(1.9, 3.7, 2.02, 2.5, 0.36, 0.42, 'liso', BLANCO);
  aviso('frente', 1.9, 3.7, 2.02, 2.46, 0.35, 'CHELA', {fondo: 0xf1eee8, tinta: 0xc4262b});

  // ---------- Right row: grey sheet roof with terracotta edge ----------
  caja(28.4, 32.2, 0, 0.06, 0.15, 46.3, 'concreto', 0x8f8478);
  caja(32.05, 32.2, 0, 2.85, 0.15, 8.0, 'concreto', 0xdcdcd7);
  caja(32.05, 32.2, 0, 3.25, 8.0, 46.3, 'concreto', GRIS);
  puesto(false, 3.8, 3.4, 46.3, 3.7, 0xa39c94, 0x958d86, TERRA);
  // beige brick room with stepped parapet
  caja(29.6, 32.2, 0, 3.3, 3.1, 3.5, 'ladrillo', LADR);
  caja(30.95, 32.2, 0, 3.3, 3.5, 6.4, 'ladrillo', LADR);
  caja(29.75, 32.2, 3.3, 3.5, 3.1, 3.5, 'ladrillo', LADR);
  caja(30.95, 32.2, 3.3, 3.5, 3.5, 6.4, 'ladrillo', LADR);
  caja(30.1, 32.0, 3.5, 3.7, 3.1, 3.5, 'ladrillo', LADR);
  caja(30.95, 32.2, 3.5, 3.7, 4.0, 5.9, 'ladrillo', LADR);
  caja(30.5, 31.7, 3.7, 3.9, 3.1, 3.5, 'ladrillo', LADR);
  caja(30.95, 32.2, 3.7, 3.9, 4.5, 5.4, 'ladrillo', LADR);
  // white corrugated canopy towards the street
  for (let i = 0; i < 10; i++){
    const a = 28.4 + i * 0.38;
    inclinado(a, a + 0.38, 2.74, 0.15, 3.1, 3.15, 'metal', i % 2 ? 0xe2e4e2 : 0xc9cdcc);
  }
  caja(28.4, 32.2, 2.62, 2.75, 0.15, 0.23, 'metal', 0xd5d7d4);
  caja(28.4, 28.48, 2.62, 2.75, 0.23, 3.4, 'metal', 0xb9bbb8);
  caja(28.42, 28.52, 0, 2.66, 0.17, 0.27, 'metal', BLANCO);
  caja(30.2, 30.3, 0, 2.66, 0.17, 0.27, 'metal', BLANCO);
  // white pillar and glazed white gate
  caja(31.0, 31.4, 0, 2.68, 0.2, 0.55, 'concreto', 0xe9e9e5);
  caja(30.3, 31.0, 0, 0.12, 0.25, 0.33, 'metal', BLANCO);
  ventana('frente', 30.3, 31.0, 0.12, 1.9, 0.27, {vidrio: 0x8c9a9c, marco: BLANCO, ny: 3});
  ventana('frente', 31.4, 32.05, 0.12, 1.9, 0.27, {vidrio: 0x8c9a9c, marco: BLANCO, ny: 3});
  caja(31.4, 32.05, 0, 0.12, 0.25, 0.33, 'metal', BLANCO);
  // small counter in front of the brick wall
  caja(28.8, 30.1, 0, 0.85, 2.5, 3.1, 'liso', 0xd6d3ca);

  // ---------- Back row: reddish roof, closing the courtyard ----------
  caja(0, 32.3, 0, 0.06, 46.3, 50.1, 'concreto', 0x8f8478);
  caja(0, 32.3, 0, 2.85, 47.9, 50.0, 'concreto', 0x9a938a);
  caja(0, 32.3, 0, 3.27, 50.0, 50.15, 'concreto', GRIS);
  for (let i = 0; i < 34; i++){
    const w = 32.3 / 34, a = i * w;
    inclinado(a, a + w, 2.74, 46.3, 3.27, 50.1, 'metal', i % 2 ? 0xb4594f : 0xa34f47);
  }
  for (const x of [0.01, 32.29])
    cuad([x, 0, 47.9], [x, 0, 50.1], [x, 3.27, 50.1], [x, 2.95, 47.9], 'concreto', GRIS);
  caja(0, 32.3, 2.6, 2.76, 46.32, 46.42, 'metal', 0xc0483f);
  caja(4.0, 28.4, 2.42, 2.6, 46.34, 46.42, 'metal', AZUL);
  const bw = 24.3 / 6;
  for (let i = 0; i <= 6; i++){
    const x = 4.0 + i * bw;
    caja(x, x + 0.1, 0, 2.6, 46.34, 46.44, 'metal', AZUL2);
  }
  for (let i = 0; i < 6; i++){
    const a = 4.1 + i * bw, b = a + bw - 0.1;
    pano('frente', a, b, 0.06, 2.8, 47.88, 'liso', i % 2 ? 0x4a4440 : 0x5a4a42);
    ventana('frente', a + 0.2, a + 2.6, 0.8, 2.3, 47.87, {vidrio: 0x46555c, marco: 0xd8d8d2, nx: 3});
    ventana('frente', a + 2.8, b - 0.2, 0.08, 2.3, 47.87, {vidrio: 0x3e4b50, marco: 0xd8d8d2, ny: 2});
    // display bench with flowers
    caja(a + 0.2, a + 2.6, 0, 0.6, 47.2, 47.9, 'liso', MADERA);
    for (let k = 0; k < 5; k++){
      const x = a + 0.26 + k * 0.47;
      caja(x, x + 0.38, 0.6, 0.86 + ((i + k) % 3) * 0.08, 47.28, 47.68, 'liso', flores[(i * 5 + k * 3) % flores.length]);
    }
  }
}
