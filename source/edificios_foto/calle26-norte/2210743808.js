export const medidas = { ancho: 57.1, fondo: 182.5, alto: 11.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdfe0de, GRIS = 0x7d838a, ROJO = 0xa83a35, AZUL = 0x26345c;
  const LAD = 0x96604a, TEJA = 0x74767a, TEJA2 = 0x606266, VID = 0x3a444d, MARCO = 0x6a7076;
  const CLARO = 0xc9cdcc, ZOC = 0x8a6552;

  // Triangular gable end on a plane x = p
  const hastial = (p, z0, zm, z1, y, yt, mat, col) =>
    cuad([p, yt, zm], [p, y, z1], [p, y, zm], [p, y, z0], mat, col);

  // Two-slope corrugated roof, ridge parallel to x
  const cubierta = (x0, x1, z0, zm, z1, y, yt, paso, luces) => {
    inclinado(x0, x1, y, z0, yt, zm, 'liso', TEJA);
    inclinado(x0, x1, y, z1, yt, zm, 'liso', TEJA);
    for (let x = x0 + paso; x < x1 - 0.3; x += paso) {
      inclinado(x, x + 0.14, y + 0.03, z0, yt + 0.03, zm, 'liso', TEJA2);
      inclinado(x, x + 0.14, y + 0.03, z1, yt + 0.03, zm, 'liso', TEJA2);
    }
    if (luces) {
      let k = 0;
      for (let x = x0 + 3; x < x1 - 3; x += 4.5) {
        const f0 = k % 2 ? 0.55 : 0.2, f1 = f0 + 0.14;
        for (const zb of [z0, z1]) {
          inclinado(x, x + 1.1, y + (yt - y) * f0 + 0.06, zb + (zm - zb) * f0,
            y + (yt - y) * f1 + 0.06, zb + (zm - zb) * f1, 'liso', CLARO);
        }
        k++;
      }
    }
    caja(x0, x1, yt - 0.06, yt + 0.09, zm - 0.18, zm + 0.18, 'liso', TEJA2);
    // Verges
    for (const x of [x0, x1]) for (const zb of [z0, z1])
      cuad([x, y - 0.22, zb], [x, y + 0.03, zb], [x, yt + 0.03, zm], [x, yt - 0.22, zm], 'liso', 0xb9bbb9);
  };

  // ---------- FRONT BLOCK: massing ----------
  caja(2.4, 56.5, 0, 7.2, 3.3, 24, 'liso', BLANCO);
  caja(24.9, 56.5, 3.7, 6.7, 2.75, 3.4, 'liso', BLANCO);
  caja(0.5, 24.9, 0, 3.7, 1.45, 7.5, 'liso', BLANCO);
  caja(0.5, 24.9, 3.7, 6.7, 0.9, 7.5, 'liso', BLANCO);
  // Red fascia and flat eaves, wrapping the left corner
  caja(0.15, 24.95, 6.6, 7.2, 0.15, 7.55, 'liso', ROJO);
  techo(0.15, 24.95, 0.15, 7.55, 7.22, 'liso', TEJA);
  caja(24.95, 56.85, 6.6, 7.2, 2.15, 3.4, 'liso', ROJO);
  caja(2.4, 56.5, 6.75, 7.2, 23.9, 24.3, 'liso', ROJO);
  // Main gabled roof
  cubierta(2.25, 56.85, 2.15, 13.2, 24.3, 7.22, 10.3, 0.9, true);
  hastial(56.5, 2.3, 13.2, 24.1, 7.2, 10.2, 'liso', BLANCO);
  hastial(2.4, 2.3, 13.2, 24.1, 7.2, 10.2, 'liso', 0xc8c9c5);
  // Dark roof tank
  caja(11, 13.2, 9.5, 11.1, 12.3, 14.3, 'liso', 0x2c2e31);
  caja(10.8, 13.4, 11.1, 11.4, 12.1, 14.5, 'liso', 0x3a3c3f);

  // ---------- MAIN FACADE ----------
  // m: window + blue panel, w: windows, b: blank wall
  const tipos = ['m', 'w', 'b', 'b', 'b', 'b', 'w', 'm', 'w', 'b', 'w', 'w'];
  const tramo = (x0, x1, n, base, zu, zg) => {
    const w = (x1 - x0) / n;
    for (let i = 0; i <= n; i++) {
      const c = Math.min(Math.max(x0 + i * w, x0 + 0.16), x1 - 0.16);
      caja(c - 0.16, c + 0.16, 3.7, 6.6, zu - 0.08, zu + 0.05, 'liso', GRIS);
      caja(c - 0.16, c + 0.16, 0, 3.7, zu, zg + 0.05, 'liso', GRIS);
    }
    caja(x0, x1, 3.6, 3.82, zu - 0.05, zu + 0.1, 'liso', GRIS);
    for (let i = 0; i < n; i++) {
      const a = x0 + i * w + 0.2, b = a + w - 0.4, m = (a + b) / 2, t = tipos[base + i];
      if (t === 'w') {
        ventana('frente', a + 0.15, m - 0.06, 4.75, 6.4, zu, {vidrio: VID, marco: MARCO, nx: 3, ny: 2});
        ventana('frente', m + 0.06, b - 0.15, 4.75, 6.4, zu, {vidrio: VID, marco: MARCO, nx: 3, ny: 2});
      } else if (t === 'm') {
        ventana('frente', a + 0.12, m, 4.75, 6.4, zu, {vidrio: VID, marco: MARCO, nx: 3, ny: 2});
        pano('frente', m + 0.12, b, 3.84, 6.58, zu - 0.03, 'liso', AZUL);
      } else {
        pano('frente', m - 0.025, m + 0.025, 3.84, 6.58, zu - 0.02, 'liso', 0xaeb1b2);
      }
      // Recessed ground floor
      caja(m - 0.17, m + 0.17, 0, 3.6, zg - 0.22, zg + 0.05, 'liso', BLANCO);
      if (base + i === 4 || base + i === 9) {
        ventana('frente', a + 0.1, m - 0.25, 0.08, 3.2, zg, {vidrio: VID, marco: 0x4b5157, nx: 2, ny: 3, grosor: 0.1});
      } else {
        pano('frente', a, m - 0.17, 0, 0.8, zg - 0.03, 'ladrillo', ZOC);
        ventana('frente', a + 0.1, m - 0.25, 0.9, 3.35, zg, {vidrio: VID, marco: MARCO, nx: 3, ny: 3});
      }
      pano('frente', m + 0.17, b, 0, 0.8, zg - 0.03, 'ladrillo', ZOC);
      ventana('frente', m + 0.25, b - 0.1, 0.9, 3.35, zg, {vidrio: VID, marco: MARCO, nx: 3, ny: 3});
    }
  };
  tramo(0.5, 24.9, 5, 0, 0.9, 1.45);
  tramo(24.9, 56.5, 7, 5, 2.75, 3.3);
  // Floodlight below the eave
  caja(27.2, 27.6, 6.2, 6.4, 2.55, 2.8, 'metal', 0x4a4d50);

  // ---------- LEFT SIDE: white end with mural ----------
  caja(0.42, 0.55, 3.6, 3.82, 0.9, 7.5, 'liso', GRIS);
  ventana('izq', 1.1, 2.5, 4.75, 6.4, 0.5, {vidrio: VID, marco: MARCO, nx: 2, ny: 2});
  ventana('izq', 5.9, 7.3, 4.75, 6.4, 0.5, {vidrio: VID, marco: MARCO, nx: 2, ny: 2});
  pano('izq', 2.65, 5.75, 3.4, 6.58, 0.4, 'liso', AZUL);
  caja(0.4, 0.55, 3.4, 6.58, 2.65, 5.75, 'liso', AZUL);
  // Simplified portrait
  const TINTA = 0xe4e6e8;
  pano('izq', 3.55, 4.85, 4.3, 6.05, 0.37, 'liso', TINTA);
  pano('izq', 3.75, 4.65, 3.95, 4.3, 0.37, 'liso', TINTA);
  pano('izq', 3.75, 4.65, 6.05, 6.3, 0.37, 'liso', TINTA);
  pano('izq', 3.2, 5.2, 3.45, 3.75, 0.37, 'liso', TINTA);
  pano('izq', 3.7, 4.1, 5.3, 5.45, 0.34, 'liso', AZUL);
  pano('izq', 4.3, 4.7, 5.3, 5.45, 0.34, 'liso', AZUL);
  pano('izq', 4.12, 4.28, 4.85, 5.2, 0.34, 'liso', AZUL);
  pano('izq', 3.85, 4.55, 4.5, 4.62, 0.34, 'liso', AZUL);
  for (const z of [1.75, 3.7, 5.65])
    ventana('izq', z, z + 1.5, 0.9, 3.2, 0.5, {vidrio: VID, marco: MARCO, nx: 2, ny: 3});

  // Brick block behind it: glazed strip with white fins
  caja(2.28, 2.45, 0, 4.2, 7.55, 24, 'ladrillo', LAD);
  caja(2.22, 2.45, 4.2, 4.38, 7.55, 24, 'concreto', 0xb5b2aa);
  for (let i = 0; i < 6; i++) {
    const z = 7.8 + i * 2.68;
    ventana('izq', z, z + 2.55, 4.45, 6.55, 2.4, {vidrio: VID, marco: BLANCO, nx: 3, ny: 2});
  }
  for (let z = 7.7; z < 24; z += 0.67)
    caja(2.2, 2.42, 4.38, 6.65, z, z + 0.1, 'liso', BLANCO);
  caja(2.22, 2.45, 6.65, 6.95, 7.55, 24, 'concreto', 0xc4c2bb);

  // ---------- RIGHT SIDE: white gable with staggered slats ----------
  pano('der', 3.6, 23.7, 4.1, 6.7, 56.53, 'vidrio', VID);
  caja(56.45, 56.72, 3.9, 4.12, 3.3, 24, 'liso', BLANCO);
  caja(56.45, 56.72, 6.68, 6.9, 3.3, 24, 'liso', BLANCO);
  caja(56.45, 56.66, 5.34, 5.46, 3.6, 23.7, 'liso', BLANCO);
  for (let i = 0; i < 31; i++) {
    const z = 3.6 + i * 0.66;
    caja(56.45, 56.68, 4.1, 6.7, z, z + 0.12, 'liso', BLANCO);
    if (i < 30) {
      const abajo = i % 3 !== 1;
      pano('der', z + 0.12, z + 0.5, abajo ? 4.12 : 5.46, abajo ? 5.34 : 6.68, 56.6, 'liso', 0xd5d2c6);
    }
  }
  pano('der', 3.3, 24, 0, 0.8, 56.53, 'ladrillo', ZOC);
  for (let i = 0; i < 5; i++) {
    const z = 4.1 + i * 4;
    ventana('der', z, z + 2.8, 1.2, 3.2, 56.5, {vidrio: VID, marco: MARCO, nx: 3, ny: 2});
  }

  // ---------- BACK OF FRONT BLOCK ----------
  for (let i = 0; i < 12; i++) {
    const a = 2.8 + i * 4.47;
    ventana('fondo', a, a + 3.6, 4.6, 6.3, 24, {vidrio: VID, marco: MARCO, nx: 2});
    if (a + 3.6 < 23.8 || a > 33.2)
      ventana('fondo', a, a + 3.6, 1.1, 3.1, 24, {vidrio: VID, marco: MARCO, nx: 2});
  }

  // ---------- INFERRED REAR WINGS AND CONNECTING SPINE ----------
  const alas = [[44, 60], [84, 100], [124, 140], [165, 181]];
  let previo = 24;
  alas.forEach(([z0, z1], k) => {
    // Covered link
    caja(24.5, 32.5, 0, 3.6, previo - 0.05, z0 + 0.05, 'ladrillo', LAD);
    caja(24.1, 32.9, 3.6, 3.9, previo, z0, 'concreto', 0xa9a8a3);
    for (let z = previo + 1.5; z + 3 < z0; z += 4.4) {
      ventana('izq', z, z + 3, 1, 3, 24.5, {vidrio: VID, marco: MARCO, nx: 2});
      ventana('der', z, z + 3, 1, 3, 32.5, {vidrio: VID, marco: MARCO, nx: 2});
    }
    const zm = (z0 + z1) / 2, xa = 2.5, xb = 55.3;
    caja(xa, xb, 0, 6.6, z0, z1, 'liso', BLANCO);
    caja(xa - 0.06, xb + 0.06, 0, 0.8, z0 - 0.06, z1 + 0.06, 'ladrillo', ZOC);
    caja(xa, xb, 6.15, 6.62, z0 - 0.4, z1 + 0.4, 'liso', ROJO);
    cubierta(xa - 0.25, xb + 0.25, z0 - 0.4, zm, z1 + 0.4, 6.64, 9.1, 2.7, false);
    hastial(xa, z0 - 0.2, zm, z1 + 0.2, 6.6, 9, 'liso', BLANCO);
    hastial(xb, z0 - 0.2, zm, z1 + 0.2, 6.6, 9, 'liso', BLANCO);
    for (let i = 0; i < 11; i++) {
      const a = xa + 0.6 + i * 4.8, b = a + 3.6;
      const libre = b < 24 || a > 33;
      for (const [cara, p, enlace] of [['frente', z0, true], ['fondo', z1, k < alas.length - 1]]) {
        ventana(cara, a, b, 4.3, 5.95, p, {vidrio: VID, marco: MARCO, nx: 2});
        if (libre || !enlace)
          ventana(cara, a, b, 1, 3, p, {vidrio: VID, marco: MARCO, nx: 2});
      }
    }
    for (let i = 0; i < 3; i++) {
      const a = z0 + 1.2 + i * 4.8;
      for (const [cara, p] of [['izq', xa], ['der', xb]]) {
        ventana(cara, a, a + 3.6, 4.3, 5.95, p, {vidrio: VID, marco: MARCO, nx: 2});
        ventana(cara, a, a + 3.6, 1, 3, p, {vidrio: VID, marco: MARCO, nx: 2});
      }
    }
    previo = z1;
  });
}
