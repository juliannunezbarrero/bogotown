export const medidas = { ancho: 27.1, fondo: 14.9, alto: 17.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x5d5e63, BANDA = 0x68696d, OSC = 0x3b3d42, NEGRO = 0x1d1e21;
  const MAD = 0x6b4a3a, MAD2 = 0x553a2e, BLOQ = 0xb4c4c8, JUNTA = 0x7f8a8e, BLANCO = 0xdfe3e4;
  const PAPEL = 0xd2c8a4, CINTA = 0xe0b020, VID = 0x2c363c, CREMA = 0xb9b09c;

  // glass-block panel
  const bloque = (cara, a0, a1, y0, y1, p, m) => {
    const s = m || 0.3;
    ventana(cara, a0, a1, y0, y1, p, {
      vidrio: BLOQ, marco: JUNTA, grosor: 0.05, saliente: 0.04,
      nx: Math.max(2, Math.round((a1 - a0) / s)), ny: Math.max(2, Math.round((y1 - y0) / s))
    });
  };
  // timber cladding with vertical grooves
  const madera = (cara, a0, a1, y0, y1, p) => {
    const front = cara === 'frente';
    if (front) caja(a0, a1, y0, y1, p - 0.06, p + 0.05, 'liso', MAD);
    else caja(p - 0.06, p + 0.05, y0, y1, a0, a1, 'liso', MAD);
    const n = Math.max(2, Math.round((a1 - a0) / 0.14));
    const w = (a1 - a0) / n;
    for (let i = 1; i < n; i++) {
      pano(cara, a0 + i * w - 0.015, a0 + i * w + 0.015, y0, y1, p - 0.07, 'liso', MAD2);
    }
  };
  // crossed yellow tape
  const equis = (cara, a0, a1, y0, y1, p) => {
    const q = (a, y) => cara === 'frente' ? [a, y, p - 0.05] : [p - 0.05, y, a];
    const h = 0.13;
    cuad(q(a0, y0), q(a1, y1 - h), q(a1, y1), q(a0, y0 + h), 'liso', CINTA);
    cuad(q(a0, y1 - h), q(a1, y0), q(a1, y0 + h), q(a0, y1), 'liso', CINTA);
  };

  // ---------- MAIN VOLUMES ----------
  caja(2.8, 10.8, 0, 12.2, 4, 14.9, 'concreto', GRIS);
  caja(10.8, 15, 0, 12.2, 4, 11.5, 'concreto', GRIS);
  caja(13.8, 15, 0, 12.2, 11.5, 14.9, 'concreto', GRIS);
  caja(15, 22.4, 0, 12.2, 5.2, 14.9, 'concreto', GRIS);
  caja(22.4, 26.15, 0, 12.2, 6.5, 14.9, 'concreto', GRIS);

  // ---------- GROUND FLOOR PODIUM with chamfered corner ----------
  const G = 0.35;
  caja(2.5, 16, 0, 4.3, G, 4, 'concreto', GRIS);
  caja(G, 2.8, 0, 4.3, 2.5, 14.9, 'concreto', GRIS);
  const P = (t, y, o) => [0.35 + 2.15 * t - o * 0.707, y, 2.5 - 2.15 * t - o * 0.707];
  cuad(P(0, 0, 0), P(1, 0, 0), P(1, 4.3, 0), P(0, 4.3, 0), 'liso', NEGRO);
  // corner doors: 4 leaves x 2 rows, papered and taped
  for (let i = 0; i < 4; i++) {
    for (let j = 0; j < 2; j++) {
      const t0 = 0.04 + i * 0.23 + 0.015, t1 = t0 + 0.2;
      const y0 = 0.12 + j * 1.42, y1 = y0 + 1.32;
      cuad(P(t0, y0, 0.03), P(t1, y0, 0.03), P(t1, y1, 0.03), P(t0, y1, 0.03), 'vidrio', PAPEL);
      cuad(P(t0, y0, 0.05), P(t1, y1 - 0.12, 0.05), P(t1, y1, 0.05), P(t0, y0 + 0.12, 0.05), 'liso', CINTA);
      cuad(P(t0, y1 - 0.12, 0.05), P(t1, y0, 0.05), P(t1, y0 + 0.12, 0.05), P(t0, y1, 0.05), 'liso', CINTA);
    }
  }
  // textured stone band (terrace parapet)
  caja(2.4, 16.1, 3.1, 4.4, 0.15, 0.5, 'concreto', BANDA);
  caja(0.15, 0.5, 3.1, 4.4, 2.4, 14.9, 'concreto', BANDA);
  caja(15.85, 16.1, 3.1, 4.4, 0.5, 4, 'concreto', BANDA);
  cuad([0.15, 3.1, 2.4], [2.4, 3.1, 0.15], [2.4, 4.4, 0.15], [0.15, 4.4, 2.4], 'concreto', BANDA);
  cuad([0.15, 4.35, 2.4], [2.4, 4.35, 0.15], [2.6, 4.35, 2.6], [1.3, 4.35, 2.6], 'concreto', BANDA);
  cuad([0.15, 3.1, 2.4], [2.4, 3.1, 0.15], [2.5, 3.1, 0.35], [0.35, 3.1, 2.5], 'concreto', BANDA);
  // small metal canopy above corner doors
  cuad([0.15, 3.3, 2.4], [2.4, 3.3, 0.15], [2.15, 3.02, 0.03], [0.03, 3.02, 2.15], 'metal', 0x777a7e);

  // main street ground floor
  bloque('frente', 2.6, 3.3, 0.35, 3.05, G, 0.23);
  madera('frente', 3.3, 3.7, 0, 3.1, G);
  ventana('frente', 3.7, 7.5, 0.6, 3.05, G, {vidrio: PAPEL, marco: NEGRO, grosor: 0.1, nx: 2});
  equis('frente', 3.8, 5.55, 0.75, 2.95, G);
  equis('frente', 5.65, 7.4, 0.75, 2.95, G);
  caja(4.4, 6.5, 0.55, 0.9, G - 0.07, G, 'metal', NEGRO);
  madera('frente', 7.5, 7.9, 0, 3.1, G);
  ventana('frente', 7.9, 12.5, 0.6, 3.05, G, {vidrio: PAPEL, marco: NEGRO, grosor: 0.1, nx: 2});
  equis('frente', 8, 12.4, 0.75, 2.95, G);
  caja(3.7, 12.6, 0.44, 0.54, G - 0.06, G, 'liso', 0xa9acae);
  caja(12.5, 12.9, 0, 3.1, G - 0.05, G, 'concreto', CREMA);
  // postered doors
  pano('frente', 12.9, 15.4, 0, 3.1, G - 0.01, 'liso', NEGRO);
  pano('frente', 13, 13.95, 0.05, 2.95, G - 0.03, 'liso', 0x55534f);
  pano('frente', 14.15, 15.35, 0.05, 2.95, G - 0.03, 'liso', 0x8f9f9a);
  for (let i = 0; i < 2; i++) for (let j = 0; j < 3; j++) {
    pano('frente', 13.06 + i * 0.44, 13.44 + i * 0.44, 1.35 + j * 0.52, 1.82 + j * 0.52, G - 0.04, 'liso', j % 2 ? 0x8a4a2a : 0x3d5a3c);
    pano('frente', 14.75 + i * 0.29, 15.01 + i * 0.29, 1.35 + j * 0.52, 1.82 + j * 0.52, G - 0.04, 'liso', j % 2 ? 0x3d5a3c : 0x8a4a2a);
  }
  cuad([14.2, 0.2, G - 0.04], [14.7, 0.5, G - 0.04], [14.65, 2.7, G - 0.04], [14.3, 1.9, G - 0.04], 'liso', 0xb05a86);
  cuad([14.6, 0.3, G - 0.05], [15.25, 0.2, G - 0.05], [15.1, 1.1, G - 0.05], [14.7, 1.25, G - 0.05], 'liso', 0x3f9c8c);
  caja(15.4, 16, 0, 3.1, G - 0.05, G, 'concreto', CREMA);

  // side street ground floor
  ventana('izq', 2.95, 6.2, 0.5, 3.05, G, {vidrio: PAPEL, marco: NEGRO, grosor: 0.1, nx: 2});
  equis('izq', 3.05, 6.1, 0.65, 2.95, G);
  madera('izq', 2.5, 2.95, 0, 3.1, G);
  madera('izq', 6.2, 6.6, 0, 3.1, G);
  ventana('izq', 6.6, 9.9, 0.5, 3.05, G, {vidrio: PAPEL, marco: NEGRO, grosor: 0.1, nx: 2});
  equis('izq', 6.7, 9.8, 0.65, 2.95, G);
  madera('izq', 9.9, 10.3, 0, 3.1, G);
  bloque('izq', 10.3, 11.2, 0.35, 3.05, G, 0.22);
  madera('izq', 11.2, 11.6, 0, 3.1, G);
  pano('izq', 11.6, 14.3, 0, 3.1, G - 0.01, 'liso', NEGRO);
  for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) {
    const a = 11.68 + i * 0.65, y = 0.12 + j * 1.42;
    ventana('izq', a, a + 0.59, y, y + 1.34, G - 0.01, {vidrio: PAPEL, marco: NEGRO, grosor: 0.05, saliente: 0.03});
    equis('izq', a + 0.06, a + 0.53, y + 0.08, y + 1.26, G - 0.02);
  }
  inclinado(0.02, 0.36, 3.1, 11.5, 3.1, 14.4, 'metal', 0x777a7e);
  cuad([0.02, 3.05, 11.5], [0.02, 3.05, 14.4], [0.15, 3.4, 14.4], [0.15, 3.4, 11.5], 'metal', 0x777a7e);
  bloque('izq', 14.35, 14.85, 0.35, 3.05, G, 0.23);

  // ---------- SECOND FLOOR TERRACE ----------
  ventana('frente', 3, 14, 4.4, 6.35, 4, {vidrio: VID, marco: NEGRO, nx: 8});
  bloque('frente', 14.1, 15.9, 4.4, 6.5, 4, 0.3);
  ventana('izq', 4.2, 9.2, 4.4, 6.35, 2.8, {vidrio: VID, marco: NEGRO, nx: 4});
  bloque('izq', 9.4, 14.7, 4.4, 6.5, 2.8, 0.3);
  baranda('frente', 2.4, 16, 4.4, 0.3, {alto: 1.0, color: NEGRO, vidrio: 0x46525a});
  baranda('izq', 2.4, 14.85, 4.4, 0.3, {alto: 1.0, color: NEGRO, vidrio: 0x46525a});
  baranda('der', 0.35, 3.95, 4.4, 15.98, {alto: 1.0, color: NEGRO, vidrio: 0x46525a});
  caja(2.4, 16.05, 5.36, 5.48, 0.2, 0.42, 'liso', 0xd3d0c6);
  caja(0.2, 0.42, 5.36, 5.48, 2.4, 14.88, 'liso', 0xd3d0c6);
  cuad([0.25, 4.35, 2.4], [2.4, 4.35, 0.25], [2.4, 5.4, 0.25], [0.25, 5.4, 2.4], 'vidrio', 0x46525a);
  cuad([0.2, 5.36, 2.4], [2.4, 5.36, 0.2], [2.4, 5.48, 0.2], [0.2, 5.48, 2.4], 'liso', 0xd3d0c6);
  cuad([0.2, 5.48, 2.4], [2.4, 5.48, 0.2], [2.5, 5.48, 0.4], [0.4, 5.48, 2.5], 'liso', 0xd3d0c6);
  for (const x of [2.6, 7.7, 12.6, 15.55, 15.8]) caja(x - 0.08, x + 0.08, 4.3, 6.65, 0.42, 0.58, 'metal', NEGRO);
  for (const z of [2.6, 6.4, 10.1, 14.6]) caja(0.42, 0.58, 4.3, 6.65, z - 0.08, z + 0.08, 'metal', NEGRO);
  for (let x = 4.3; x < 15; x += 1.7) caja(x - 0.03, x + 0.03, 4.4, 5.4, 0.26, 0.34, 'metal', NEGRO);
  for (let z = 4.4; z < 14; z += 1.9) caja(0.26, 0.34, 4.4, 5.4, z - 0.03, z + 0.03, 'metal', NEGRO);

  // big canopy with timber slat soffit
  caja(2.3, 16.3, 6.6, 6.92, 0, 4, 'metal', 0x292b2f);
  caja(0, 2.8, 6.6, 6.92, 2.3, 14.9, 'metal', 0x292b2f);
  cuad([0, 6.6, 2.3], [2.3, 6.6, 0], [2.3, 6.92, 0], [0, 6.92, 2.3], 'metal', 0x292b2f);
  cuad([0, 6.92, 2.3], [2.3, 6.92, 0], [2.4, 6.92, 2.4], [1.2, 6.92, 2.4], 'metal', 0x292b2f);
  cuad([0, 6.6, 2.3], [2.3, 6.6, 0], [2.4, 6.6, 2.4], [1.2, 6.6, 2.4], 'liso', MAD);
  for (let i = 0; i < 46; i++) {
    const x = 2.4 + i * 0.3;
    caja(x, x + 0.15, 6.5, 6.61, 0.15, 3.98, 'liso', MAD);
  }
  for (let i = 0; i < 36; i++) {
    const z = 4.05 + i * 0.3;
    caja(0.15, 2.78, 6.5, 6.61, z, z + 0.15, 'liso', MAD);
  }
  for (let i = 0; i < 5; i++) {
    const z = 2.5 + i * 0.3;
    caja(0.15, 2.4, 6.5, 6.61, z, z + 0.15, 'liso', MAD);
  }
  caja(16.12, 16.3, 0, 6.7, 3.75, 3.95, 'metal', NEGRO);

  // ---------- FLOORS 3-4: blank dark box ----------
  caja(2.6, 14.6, 6.9, 11.6, 3.8, 4.05, 'liso', OSC);
  caja(2.6, 2.85, 6.9, 11.6, 3.8, 9, 'liso', OSC);
  pano('frente', 14.6, 15, 6.9, 11.6, 3.98, 'liso', 0x131416);
  // side street glass block
  madera('izq', 9.05, 9.6, 6.9, 11.6, 2.8);
  bloque('izq', 9.65, 14.0, 6.95, 8.25, 2.8, 0.3);
  bloque('izq', 9.65, 14.0, 9.1, 11.55, 2.8, 0.3);
  madera('izq', 14.0, 14.5, 6.9, 11.6, 2.8);
  caja(2.4, 2.85, 8.2, 9.1, 9.5, 14.6, 'concreto', BANDA);
  caja(2.4, 2.85, 6.9, 14.6, 14.5, 14.9, 'concreto', GRIS);

  // projecting band wrapping under the fifth floor
  caja(2.4, 22.4, 11.6, 12.9, 3.6, 5.2, 'concreto', BANDA);
  caja(2.4, 2.9, 11.6, 12.9, 5.2, 14.9, 'concreto', BANDA);

  // ---------- OXXO SECTION ----------
  caja(15, 16, 0, 7, 4, 5.2, 'concreto', GRIS);
  caja(16, 22.4, 4.1, 7, 4, 5.2, 'concreto', BANDA);
  caja(16.1, 22.4, 3.1, 4.1, 3.75, 5.2, 'liso', 0xc3212f);
  aviso('frente', 20, 21.2, 3.18, 4.02, 3.72, 'OXXO', {fondo: 0xf2b632, tinta: 0xc3212f});
  aviso('frente', 21.25, 22.3, 3.3, 3.9, 3.73, 'SIEMPRE LISTO', {fondo: 0xc3212f, tinta: 0xffffff});
  pano('frente', 16.15, 16.55, 3.15, 3.5, 3.73, 'liso', 0xf2b632);
  caja(22.1, 22.4, 0, 3.1, 4, 5.2, 'concreto', GRIS);
  ventana('frente', 16.1, 18, 0.3, 2.95, 5.2, {vidrio: 0x6d5a50, marco: 0xb02530, nx: 2});
  pano('frente', 16.3, 17.6, 1.2, 2.7, 5.12, 'liso', 0xc8552f);
  ventana('frente', 18.1, 20, 0.1, 2.95, 5.2, {vidrio: 0x55646a, marco: 0x9a9da0, nx: 2});
  ventana('frente', 20.1, 22, 0.1, 2.95, 5.2, {vidrio: 0x55646a, marco: 0xb02530, nx: 2});
  for (const a of [16.8, 20.6]) {
    ventana('frente', a, a + 1.35, 4.35, 6.3, 4, {vidrio: 0xa58f62, marco: 0xc9c5b8, grosor: 0.08});
    for (let k = 0; k < 3; k++) caja(a + 0.05, a + 1.3, 4.65 + k * 0.35, 4.69 + k * 0.35, 3.95, 4.0, 'metal', 0xe4e2da);
  }
  // round window
  const disco = (cx, cy, r, z, mat, col) => {
    for (let i = 0; i < 6; i++) {
      const a = i * Math.PI / 3, b = a + Math.PI / 6, c = a + Math.PI / 3;
      cuad([cx, cy, z], [cx + r * Math.cos(a), cy + r * Math.sin(a), z],
        [cx + r * Math.cos(b), cy + r * Math.sin(b), z], [cx + r * Math.cos(c), cy + r * Math.sin(c), z], mat, col);
    }
  };
  disco(19.4, 5.75, 0.28, 3.97, 'liso', 0xd8d8d2);
  disco(19.4, 5.75, 0.2, 3.95, 'vidrio', 0x8f9a9c);

  // open balconies on floors 3 and 4
  caja(15, 15.5, 7, 11.6, 4, 5.2, 'concreto', BANDA);
  madera('frente', 15.02, 15.45, 7, 11.6, 4);
  caja(21.7, 22.4, 7, 11.6, 4, 5.2, 'concreto', GRIS);
  madera('frente', 21.72, 22.38, 7, 11.6, 4);
  caja(15.5, 21.7, 8.0, 9.3, 4, 4.25, 'concreto', BANDA);
  caja(15.5, 21.7, 8.0, 8.2, 4.25, 5.2, 'concreto', GRIS);
  pano('frente', 15.5, 21.7, 7, 8, 5.17, 'liso', 0x2a2522);
  madera('frente', 15.5, 16.7, 7, 8, 4.9);
  caja(15.5, 16.7, 7, 8, 4.9, 5.2, 'liso', MAD2);
  pano('frente', 15.5, 21.7, 8.2, 11.6, 5.17, 'liso', 0x4a3830);
  ventana('frente', 18.9, 21.5, 8.4, 11.2, 5.17, {vidrio: VID, marco: 0x8e8f90, nx: 3});

  // ---------- FIFTH FLOOR: walls around open roof terrace ----------
  caja(2.5, 9.5, 12.2, 15.4, 3.7, 3.95, 'concreto', GRIS);
  caja(11.3, 16.2, 12.2, 15.4, 3.7, 3.95, 'concreto', GRIS);
  caja(17.9, 22.4, 12.2, 15.4, 3.7, 3.95, 'concreto', GRIS);
  caja(9.5, 11.3, 14.5, 15.4, 3.7, 3.95, 'concreto', GRIS);
  caja(16.2, 17.9, 14.5, 15.4, 3.7, 3.95, 'concreto', GRIS);
  madera('frente', 8.5, 9.5, 12.9, 15.4, 3.7);
  madera('frente', 15.6, 16.2, 12.9, 15.4, 3.7);
  madera('frente', 21.5, 22.38, 12.9, 15.4, 3.7);
  caja(2.4, 22.4, 15.4, 15.56, 3.55, 4.15, 'liso', 0x55565b);
  caja(2.5, 2.75, 12.2, 15.4, 3.95, 12.1, 'concreto', GRIS);
  caja(2.5, 2.75, 12.2, 14.7, 12.1, 14.9, 'concreto', GRIS);
  caja(2.4, 2.85, 15.4, 15.56, 4.15, 9.9, 'liso', 0x55565b);
  madera('izq', 3.75, 4.7, 12.9, 15.4, 2.5);
  madera('izq', 9.05, 9.9, 12.9, 15.4, 2.5);
  bloque('izq', 9.95, 12.05, 12.95, 15.35, 2.5, 0.27);
  bloque('izq', 12.1, 14.3, 12.95, 14.65, 2.5, 0.27);
  caja(2.75, 10.8, 12.2, 14.6, 14.7, 14.9, 'concreto', GRIS);
  caja(10.6, 10.8, 12.2, 14.6, 11.3, 14.7, 'concreto', GRIS);
  caja(10.8, 22.4, 12.2, 14.6, 11.3, 11.5, 'concreto', GRIS);
  caja(22.2, 22.4, 12.2, 15.4, 3.95, 11.5, 'concreto', GRIS);
  // roof decks
  techo(2.8, 10.7, 4, 14.8, 12.22, 'concreto', 0x77777a);
  techo(10.7, 22.3, 4, 11.4, 12.22, 'concreto', 0x77777a);
  techo(13.9, 26.1, 11.6, 14.8, 12.22, 'concreto', 0x6b6b6e);

  // ---------- ARCHED WHITE STEEL PERGOLA ----------
  const arco = [[4.0, 15.55], [6.3, 16.7], [8.8, 17.4], [10.8, 17.1], [12.8, 16.1], [14.75, 14.65]];
  const barra = (x, z0, y0, z1, y1, w, h) => {
    const a = x - w / 2, b = x + w / 2;
    cuad([a, y0 - h, z0], [a, y1 - h, z1], [a, y1, z1], [a, y0, z0], 'metal', BLANCO);
    cuad([b, y0 - h, z0], [b, y1 - h, z1], [b, y1, z1], [b, y0, z0], 'metal', BLANCO);
    cuad([a, y0, z0], [b, y0, z0], [b, y1, z1], [a, y1, z1], 'metal', BLANCO);
    cuad([a, y0 - h, z0], [b, y0 - h, z0], [b, y1 - h, z1], [a, y1 - h, z1], 'metal', BLANCO);
  };
  for (let r = 0; r < 6; r++) {
    const x = 2.65 + r * 1.58;
    for (let i = 0; i < 5; i++) {
      const A = arco[i], B = arco[i + 1];
      barra(x, A[0], A[1], B[0], B[1], 0.12, 0.14);
      if (r === 0) barra(x, A[0], A[1] - 0.42 * (i > 0 ? 1 : 0), B[0], B[1] - 0.42 * (i < 4 ? 1 : 0), 0.08, 0.08);
    }
    if (r % 5 === 0) for (let i = 1; i < 5; i++) {
      caja(x - 0.05, x + 0.05, 12.2, arco[i][1] - 0.05, arco[i][0] - 0.05, arco[i][0] + 0.05, 'metal', BLANCO);
    }
  }
  for (let i = 0; i < 5; i++) for (let k = 0; k < 3; k++) {
    const t = k / 3, z = arco[i][0] + (arco[i + 1][0] - arco[i][0]) * t;
    const y = arco[i][1] + (arco[i + 1][1] - arco[i][1]) * t;
    caja(2.6, 10.6, y - 0.1, y - 0.01, z, z + 0.07, 'metal', BLANCO);
  }
  // fan struts in the street-side gable
  barra(2.65, 8.8, 15.5, 6.3, 16.65, 0.08, 0.1);
  barra(2.65, 8.8, 15.5, 10.8, 17.05, 0.08, 0.1);
  barra(2.65, 10.8, 15.4, 12.8, 16.05, 0.08, 0.1);
  caja(2.56, 2.74, 12.3, 17.4, 8.7, 8.9, 'metal', 0x55565b);
  // flat pergola behind the main street parapet
  for (let i = 0; i < 9; i++) {
    const x = 11 + i * 1.35;
    caja(x, x + 0.12, 14.5, 14.7, 3.9, 11.4, 'metal', BLANCO);
  }
  for (let k = 0; k < 5; k++) caja(10.6, 22.3, 14.6, 14.7, 5 + k * 1.4, 5.08 + k * 1.4, 'metal', BLANCO);

  // ---------- STAIR TOWER ----------
  caja(22.4, 26.7, 0, 15.7, 1.75, 6.5, 'concreto', GRIS);
  caja(22.2, 26.75, 15.7, 16, 1.7, 6.5, 'liso', 0x6d6e72);
  const pisos = [[3.6, 5.9], [6.4, 8.7], [9.2, 11.5], [12.1, 15.3]];
  for (const q of pisos) {
    bloque('frente', 23.2, 26.2, q[0], q[1], 1.75, 0.25);
    bloque('izq', 2.1, 3.5, q[0] + 0.05, q[1] - 0.05, 22.4, 0.25);
  }
  caja(23.2, 26.6, 2.85, 3.15, 1.71, 1.8, 'concreto', CREMA);
  caja(23.2, 23.5, 0, 2.85, 1.71, 1.8, 'concreto', CREMA);
  caja(26.3, 26.6, 0, 2.85, 1.71, 1.8, 'concreto', CREMA);
  pano('frente', 23.5, 26.3, 0, 2.85, 1.73, 'metal', 0x4b4d50);
  for (let i = 1; i < 4; i++) caja(23.5 + i * 0.7 - 0.02, 23.5 + i * 0.7 + 0.02, 0, 2.85, 1.71, 1.76, 'metal', NEGRO);

  // ---------- REAR FACADE (inferred) ----------
  for (let f = 0; f < 4; f++) {
    const y = 1.1 + f * 2.9;
    for (let i = 0; i < 3; i++) {
      ventana('fondo', 3.6 + i * 2.3, 5.1 + i * 2.3, y, y + 1.3, 14.9, {vidrio: 0x46525a, marco: 0x8a8c8f, nx: 2});
    }
    for (let i = 0; i < 4; i++) {
      ventana('fondo', 14.8 + i * 2.8, 16.4 + i * 2.8, y, y + 1.3, 14.9, {vidrio: 0x46525a, marco: 0x8a8c8f, nx: 2});
    }
  }
}
