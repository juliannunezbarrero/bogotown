export const medidas = { ancho: 54.1, fondo: 6.5, alto: 9.35 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 54.1;
  const BRICK = 0xb67a5f, BRICK2 = 0xaa6e55, GRIS = 0x8c908f, FASCIA = 0xc3c5c1;
  const BLANCO = 0xd9d9d4, OSCURO = 0x2c2b2b, VID = 0x59656c, MARCO = 0xc9cac6;
  const H = 7.6;

  // ---- Main volume and rear bays (following the lot outline) ----
  caja(0, W, 0, H, 0, 4.9, 'ladrillo', BRICK);
  const segs = [
    [0, 2.5, 4.9], [2.5, 9.4, 6.1], [9.4, 14.6, 4.9], [14.6, 21.3, 6.1],
    [21.3, 26.5, 4.9], [26.5, 45.4, 6.1], [45.4, 49.5, 4.9], [49.5, W, 5.65]
  ];
  for (const [a, b, z] of segs) {
    if (z > 4.9) {
      caja(a, b, 0, 7.3, 4.85, z, 'ladrillo', BRICK);
      caja(a, b, 7.3, 7.42, 4.85, z, 'concreto', FASCIA);
    }
    const n = Math.max(1, Math.round((b - a) / 2.7));
    rejilla(a, b, 0, 7.2, n, 3, (a0, a1, y0, y1, i, j) => {
      const c = (a0 + a1) / 2;
      if (j === 0 && i % 2 === 1) {
        pano('fondo', c - 0.45, c + 0.45, 0, 2.15, z + 0.02, 'metal', 0x4a4037);
      } else {
        ventana('fondo', c - 0.6, c + 0.6, y0 + 0.95, y0 + 2.15, z, {vidrio: VID, marco: MARCO, nx: 2});
      }
    });
  }

  // ---- Low-pitched corrugated roof ----
  const nR = 54;
  for (let i = 0; i < nR; i++) {
    const a = i * W / nR, b = (i + 1) * W / nR;
    const col = i % 6 === 2 ? 0xb9c0c0 : (i % 2 ? 0x8f9696 : 0x9ba2a1);
    inclinado(a, b, 7.88, -0.05, 8.4, 3, 'metal', col);
    inclinado(a, b, 8.4, 3, 7.6, 4.9, 'metal', col);
  }
  for (const x of [0, W]) {
    cuad([x, H, 0], [x, 7.88, 0], [x, 8.4, 3], [x, 7.6, 4.9], 'ladrillo', BRICK);
  }

  // Pale fascia and gutter
  caja(0, W, 7.4, 7.88, -0.28, 0.02, 'concreto', FASCIA);
  caja(0, W, 7.82, 7.92, -0.36, -0.02, 'metal', 0x9da2a2);
  // Base course
  caja(0, W, 0, 0.22, -0.05, 0.02, 'concreto', 0x85857f);

  // ---- Brick piers ----
  const piers = [6.05, 18.05, 30.05, 42.05, 54.1];
  for (const p of piers) {
    caja(p - 0.4, Math.min(W, p + 0.4), 0, 8.02, -0.42, 0.05, 'ladrillo', BRICK2);
  }

  // ---- One house: d is measured from its pier, s is the direction ----
  function casa(p, s, k) {
    const r = (d0, d1) => s > 0 ? [p + d0, p + d1] : [p - d1, p - d0];
    let a, b;

    // Vertical strip next to the pier with small windows
    [a, b] = r(0.4, 0.95);
    pano('frente', a, b, 0.22, 7.4, -0.02, 'concreto', GRIS);
    ventana('frente', a + 0.03, b - 0.03, 6.4, 7.15, -0.02, {vidrio: 0x3d464b, marco: BLANCO, grosor: 0.05});
    ventana('frente', a + 0.03, b - 0.03, 4.15, 4.85, -0.02, {vidrio: 0x3d464b, marco: BLANCO, grosor: 0.05});

    // Third floor: narrow window over a grey panel
    [a, b] = r(3.6, 4.28);
    pano('frente', a, b, 4.95, 7.4, -0.02, 'liso', GRIS);
    ventana('frente', a, b, 6.0, 7.36, -0.02, {
      vidrio: k % 3 === 1 ? 0x8d999f : 0x48525a, marco: 0x9a9d9b, grosor: 0.05, ny: 2
    });

    // Second floor: large balcony window
    [a, b] = r(2.25, 4.3);
    ventana('frente', a, b, 2.66, 4.95, 0, {
      vidrio: k % 2 ? 0x38424a : 0x7b878c, marco: k % 2 ? 0x55585a : BLANCO, nx: 4, ny: 2
    });

    // Balcony
    [a, b] = r(1.95, 5.1);
    caja(a, b, 2.38, 2.66, -0.95, 0.02, 'concreto', BLANCO);
    const col = k % 2 ? OSCURO : 0x77797a;
    baranda('frente', a + 0.04, b - 0.04, 2.66, -0.9, {alto: 0.95, color: col, cada: 0.16});
    baranda('izq', -0.9, 0, 2.66, a + 0.05, {alto: 0.95, color: col, cada: 0.18});
    baranda('der', -0.9, 0, 2.66, b - 0.05, {alto: 0.95, color: col, cada: 0.18});

    // Ground floor: door and window
    [a, b] = r(3.4, 4.5);
    caja(a, b, 0, 2.25, -0.06, 0.02, 'liso', 0x8a8c89);
    pano('frente', a + 0.08, b - 0.08, 0.03, 2.17, -0.08, 'liso', 0x3f2a22);
    [a, b] = r(1.05, 2.6);
    ventana('frente', a, b, 0.75, 2.2, 0, {vidrio: 0x65727a, marco: BLANCO, nx: 3, ny: 2});
    caja(a - 0.05, b + 0.05, 0.65, 0.75, -0.12, 0.02, 'concreto', 0xa9aaa5);
  }

  let k = 0;
  for (let i = 0; i < piers.length; i++) {
    casa(piers[i], -1, k++);
    if (i < piers.length - 1) casa(piers[i], 1, k++);
  }

  // ---- Rooftop: low parapets, chimneys and satellite dishes ----
  function antena(x, y, z) {
    caja(x - 0.03, x + 0.03, y - 0.1, y + 0.45, z, z + 0.06, 'metal', 0x55585a);
    const cy = y + 0.42, R = 0.36, h = R * 0.866;
    cuad([x - R, cy, z - 0.01], [x + R, cy, z - 0.01], [x + R / 2, cy + h, z + 0.12], [x - R / 2, cy + h, z + 0.12], 'metal', 0x6a6e70);
    cuad([x - R, cy, z - 0.01], [x + R, cy, z - 0.01], [x + R / 2, cy - h, z - 0.14], [x - R / 2, cy - h, z - 0.14], 'metal', 0x62666a);
  }
  const centros = [12.05, 24.05, 36.05, 48.05];
  for (let i = 0; i < centros.length; i++) {
    const c = centros[i];
    caja(c - 1.9, c + 1.9, 7.8, 8.55, 2.2, 2.6, 'ladrillo', 0x94705a);
    caja(c - 1.95, c + 1.95, 8.55, 8.61, 2.15, 2.65, 'concreto', 0xa08a78);
    caja(c - 0.42, c + 0.42, 7.8, 8.95, 2.1, 2.9, 'ladrillo', BRICK2);
    caja(c - 0.5, c + 0.5, 8.95, 9.05, 2.02, 2.98, 'concreto', 0xb9b2a6);
    antena(c - 1.7, 8.6, 2.35);
    if (i % 2 === 1) antena(c + 1.7, 8.6, 2.35);
  }
  caja(0.1, 0.9, 7.8, 8.95, 2.1, 2.9, 'ladrillo', BRICK2);
  caja(0.03, 0.97, 8.95, 9.05, 2.02, 2.98, 'concreto', 0xb9b2a6);
}
