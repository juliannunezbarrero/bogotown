export const medidas = { ancho: 15.8, fondo: 8.6, alto: 11.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe6e0d0, BLANCO2 = 0xeeece5, BLOQUE = 0xa59c88, JUNTA = 0x8b8373;
  const POSTE = 0xb9b3a4, MANCHA = 0x6f695e, MANCHA2 = 0xb5ae9f, TEJA = 0x8f5f4a;
  const ZINC = 0x8d8a82, OSCURO = 0x34383a, MADERA = 0x5d4535, CEMENTO = 0x8f8b80;
  const ZF = 0.25, ZB = 8.6;

  // Extrudes a roofline profile [[x,y],...] from base height yb between z0 and z1
  function perfil(pts, yb, z0, z1, mat, col, matT, colT){
    for (let i = 0; i < pts.length - 1; i++){
      const [xa, ya] = pts[i], [xb, y2] = pts[i + 1];
      cuad([xa, yb, z0], [xb, yb, z0], [xb, y2, z0], [xa, ya, z0], mat, col);
      cuad([xb, yb, z1], [xa, yb, z1], [xa, ya, z1], [xb, y2, z1], mat, col);
      cuad([xa, ya, z0], [xb, y2, z0], [xb, y2, z1], [xa, ya, z1], matT, colT);
    }
    const a = pts[0], b = pts[pts.length - 1];
    cuad([a[0], yb, z1], [a[0], yb, z0], [a[0], a[1], z0], [a[0], a[1], z1], mat, col);
    cuad([b[0], yb, z0], [b[0], yb, z1], [b[0], b[1], z1], [b[0], b[1], z0], mat, col);
  }

  // ---------- Street wall of split-face block ----------
  caja(0, 15.8, 0, 3.85, 0.04, 0.26, 'concreto', BLOQUE);
  caja(0, 15.8, 3.85, 3.95, 0, 0.32, 'concreto', 0x99958a);
  for (let k = 1; k < 19; k++) pano('frente', 0, 15.8, k * 0.2, k * 0.2 + 0.018, 0.03, 'liso', JUNTA);
  for (let k = 0; k < 19; k++){
    for (let x = 0.3 + (k % 2) * 0.4; x < 15.7; x += 0.8)
      pano('frente', x, x + 0.018, k * 0.2, k * 0.2 + 0.2, 0.03, 'liso', JUNTA);
  }
  for (const x of [2.13, 6.66, 11.17]) caja(x, x + 0.24, 0, 3.85, -0.03, 0.06, 'concreto', POSTE);
  // Damp stains running down from the coping
  const manchas = [[0.5,0.3,0.7],[1.1,0.2,0.5],[3.7,0.25,0.9],[5.8,0.4,1.9],[6.2,0.2,1.2],[7.6,0.3,1.0],
    [8.3,0.2,0.6],[9.4,0.25,0.5],[11.5,0.4,2.7],[11.9,0.2,1.3],[13.6,0.3,0.9],[14.1,0.25,1.6],[14.6,0.25,1.7],[15.1,0.2,0.7]];
  for (const [x, w, h] of manchas){
    pano('frente', x, x + w, 3.85 - h, 3.85, 0.022, 'concreto', 0x7d7566);
    pano('frente', x + w * 0.25, x + w * 0.7, 3.85 - h * 0.7, 3.85, 0.015, 'concreto', 0x655e52);
  }
  pano('frente', 0, 15.8, 3.72, 3.85, 0.02, 'concreto', 0x857e6f);
  pano('frente', 0, 15.8, 0, 0.12, 0.02, 'concreto', 0x777061);

  // ---------- Tall white volume, blank gable to the street ----------
  caja(0, 5.6, 0, 8.4, ZF, ZB, 'liso', BLANCO);
  const alto = [[0, 8.85], [3, 9.2], [5.6, 8.6]];
  perfil(alto, 8.4, ZF, ZB, 'liso', BLANCO, 'metal', ZINC);
  // corrugated roof edge and ribs
  for (let i = 0; i < 2; i++){
    const [xa, ya] = alto[i], [xb, yb] = alto[i + 1];
    cuad([xa, ya - 0.09, 0.2], [xb, yb - 0.09, 0.2], [xb, yb + 0.04, 0.2], [xa, ya + 0.04, 0.2], 'concreto', 0x55514a);
    cuad([xa, ya + 0.04, 0.2], [xb, yb + 0.04, 0.2], [xb, yb + 0.04, ZB], [xa, ya + 0.04, ZB], 'metal', ZINC);
    for (let z = 0.6; z < 8.5; z += 0.4)
      cuad([xa, ya + 0.05, z], [xb, yb + 0.05, z], [xb, yb + 0.05, z + 0.12], [xa, ya + 0.05, z + 0.12], 'metal', 0x716e67);
  }
  // eave along the right side
  cuad([5.5, 8.66, 0.2], [6.0, 8.52, 0.2], [6.0, 8.52, ZB], [5.5, 8.66, ZB], 'metal', ZINC);
  caja(5.6, 5.95, 8.42, 8.5, 0.25, ZB, 'liso', 0x6b665c);
  // raised stepped parapet
  caja(1.35, 3.1, 8.7, 9.65, 0.22, 0.6, 'concreto', 0xb8b1a1);
  caja(0.75, 1.35, 8.7, 9.25, 0.22, 0.6, 'concreto', 0xaca595);
  caja(1.3, 3.15, 9.65, 9.72, 0.2, 0.64, 'concreto', 0x77736a);
  // stains on the gable
  pano('frente', 0.02, 0.2, 3.95, 8.8, 0.235, 'concreto', MANCHA2);
  pano('frente', 0.05, 0.15, 4.6, 7.4, 0.225, 'concreto', MANCHA);
  pano('frente', 5.35, 5.6, 3.95, 8.4, 0.235, 'concreto', MANCHA2);
  pano('frente', 5.45, 5.58, 4.1, 6.1, 0.225, 'concreto', 0x88827a);
  pano('frente', 1.5, 1.68, 7.6, 9.3, 0.21, 'concreto', 0x9a9486);
  pano('frente', 2.6, 2.85, 8.2, 9.6, 0.21, 'concreto', 0x9a9486);
  pano('frente', 2.1, 2.4, 5.6, 5.9, 0.235, 'concreto', 0xcdc7b8);

  // Water tank on its slab
  caja(3.2, 4.8, 8.7, 9.45, 1.0, 2.6, 'concreto', 0x77746c);
  caja(3.0, 5.3, 9.45, 9.57, 0.8, 2.8, 'concreto', 0x5f5d57);
  const cx = 3.9, cz = 1.8, N = 16;
  const anillo = (r0, y0, r1, y1, col) => {
    for (let i = 0; i < N; i++){
      const a = i * 2 * Math.PI / N, b = (i + 1) * 2 * Math.PI / N;
      cuad([cx + r0 * Math.cos(a), y0, cz + r0 * Math.sin(a)], [cx + r0 * Math.cos(b), y0, cz + r0 * Math.sin(b)],
           [cx + r1 * Math.cos(b), y1, cz + r1 * Math.sin(b)], [cx + r1 * Math.cos(a), y1, cz + r1 * Math.sin(a)], 'liso', col);
    }
  };
  anillo(0.54, 9.57, 0.64, 10.8, 0x202628);
  anillo(0.69, 10.8, 0.69, 10.93, 0x2b3234);
  anillo(0.64, 10.8, 0.69, 10.8, 0x2b3234);
  anillo(0.69, 10.93, 0.05, 11.05, 0x252b2d);
  caja(3.18, 3.23, 9.57, 10.85, 1.75, 1.8, 'metal', 0xb9b9b4);
  caja(3.2, 3.4, 10.7, 10.75, 1.75, 1.8, 'metal', 0xb9b9b4);

  // Clerestory openings on the right flank, below the eave
  for (let i = 0; i < 4; i++)
    ventana('der', 1.9 + i * 1.6, 3.2 + i * 1.6, 7.3, 8.15, 5.6, {vidrio: 0x3a4448, marco: 0x6b655a, nx: 2});
  // Left flank: two storeys of wide dark windows
  for (let j = 0; j < 2; j++){
    for (let i = 0; i < 2; i++)
      ventana('izq', 1.4 + i * 3.4, 4.0 + i * 3.4, 4.3 + j * 2.3, 5.7 + j * 2.3, 0.07, {vidrio: 0x39434a, marco: 0x4a4a48, nx: 4});
  }

  // ---------- Middle volume: lower white wall with broken, sloping top ----------
  caja(5.6, 12.1, 0, 5.2, ZF, ZB, 'liso', BLANCO);
  const medio = [[5.6, 5.35], [6.2, 5.45], [6.7, 6.0], [7.2, 6.3], [7.5, 6.8], [12.1, 5.72]];
  perfil(medio, 5.2, ZF, ZB, 'liso', BLANCO, 'concreto', CEMENTO);
  cuad([7.45, 6.75, 0.2], [12.1, 5.66, 0.2], [12.1, 5.8, 0.2], [7.45, 6.89, 0.2], 'concreto', 0x7d776b);
  cuad([7.45, 6.89, 0.2], [12.1, 5.8, 0.2], [12.1, 5.8, ZB], [7.45, 6.89, ZB], 'concreto', 0x8c7c6c);
  for (let z = 0.7; z < 8.4; z += 0.45)
    cuad([7.45, 6.905, z], [12.1, 5.815, z], [12.1, 5.815, z + 0.14], [7.45, 6.905, z + 0.14], 'concreto', 0x6f6358);
  caja(7.25, 7.7, 6.4, 6.95, 0.21, 0.6, 'concreto', 0x7c776d);
  // concrete remains at the notch and stains
  caja(5.6, 6.1, 5.3, 5.62, 0.22, 0.7, 'concreto', 0x8a857a);
  pano('frente', 5.8, 5.98, 3.95, 5.3, 0.235, 'concreto', 0xa39d92);
  pano('frente', 7.4, 7.6, 4.8, 6.6, 0.235, 'concreto', 0xcac3b4);
  pano('frente', 11.8, 12.12, 3.95, 5.65, 0.235, 'concreto', 0x837d73);
  pano('frente', 11.9, 12.06, 3.95, 5.5, 0.225, 'concreto', 0x5f5a52);
  pano('frente', 11.2, 11.8, 3.95, 4.2, 0.235, 'concreto', 0xa8a294);
  // razor wire coils by the notch
  for (let q = 0; q < 3; q++){
    const wx = 6.05 + q * 0.18, wy = 5.95 + q * 0.12, r = 0.5;
    for (let i = 0; i < 14; i++){
      const a = i * 2 * Math.PI / 14, b = (i + 1) * 2 * Math.PI / 14, s = r - 0.018, z = 0.4 + q * 0.08;
      cuad([wx + r * Math.cos(a), wy + r * Math.sin(a), z], [wx + r * Math.cos(b), wy + r * Math.sin(b), z],
           [wx + s * Math.cos(b), wy + s * Math.sin(b), z], [wx + s * Math.cos(a), wy + s * Math.sin(a), z], 'metal', 0x77756f);
    }
  }

  // ---------- Right bay: white pier and tiled roof with exposed rafters ----------
  caja(12.1, 13.1, 0, 5.4, ZF, ZB, 'liso', BLANCO2);
  perfil([[12.1, 5.95], [13.1, 5.7]], 5.4, 0.5, ZB, 'liso', BLANCO2, 'ladrillo', TEJA);
  caja(12.1, 13.1, 5.4, 5.88, ZF, 0.52, 'liso', BLANCO2);
  caja(12.15, 12.6, 5.88, 6.0, ZF, 0.52, 'concreto', 0xb5afa2);
  pano('frente', 12.12, 13.1, 5.68, 5.88, 0.235, 'concreto', 0xc4beb2);
  pano('frente', 12.95, 13.1, 4.9, 5.8, 0.225, 'concreto', 0xa7a195);
  cuad([12.1, 6.02, 0.4], [13.8, 5.58, 0.4], [13.8, 5.58, ZB], [12.1, 6.02, ZB], 'liso', TEJA);
  cuad([12.1, 5.95, 0.4], [13.8, 5.51, 0.4], [13.8, 5.58, 0.4], [12.1, 6.02, 0.4], 'liso', 0x6e4938);
  cuad([13.8, 5.48, 0.4], [13.8, 5.48, ZB], [13.8, 5.58, ZB], [13.8, 5.58, 0.4], 'liso', 0x7b4f3d);
  for (let z = 0.5; z < 8.4; z += 0.3)
    cuad([12.1, 6.05, z], [13.8, 5.61, z], [13.8, 5.61, z + 0.13], [12.1, 6.05, z + 0.13], 'liso', 0xa87460);
  for (let z = 0.6; z < 8.4; z += 0.55)
    cuad([13.1, 5.56, z], [13.1, 5.74, z], [13.78, 5.57, z], [13.78, 5.45, z], 'liso', MADERA);

  // Low white wall with clay-tile coping, closing a small patio
  caja(13.1, 15.8, 0, 4.78, ZF, 0.5, 'liso', BLANCO2);
  caja(15.6, 15.8, 0, 4.5, 0.5, ZB, 'liso', BLANCO2);
  caja(13.1, 15.8, 4.78, 4.85, 0.2, 0.56, 'liso', 0x684a3c);
  for (let i = 0; i < 12; i++){
    const x = 13.12 + i * 0.223;
    caja(x, x + 0.13, 4.85, 4.93, 0.16, 0.6, 'liso', i % 3 ? 0x86594a : 0x6f5145);
  }
  pano('frente', 13.1, 15.8, 3.95, 4.05, 0.235, 'concreto', 0xc2beb4);

  // Patio: paving and rear wing. Its glazing is inferred, the street wall hides it
  techo(13.1, 15.6, 0.5, 5.4, 0.05, 'concreto', 0x8a857b);
  caja(13.1, 15.6, 0, 4.9, 5.4, ZB, 'liso', BLANCO);
  caja(13.1, 15.8, 4.9, 5.02, 5.2, ZB, 'concreto', CEMENTO);
  ventana('frente', 13.3, 15.45, 0.15, 2.3, 5.4, {vidrio: 0x4a585e, marco: OSCURO, nx: 3});
  ventana('frente', 13.3, 15.45, 2.8, 4.7, 5.4, {vidrio: 0x4a585e, marco: OSCURO, nx: 3});
  ventana('der', 1.6, 3.8, 3.0, 4.7, 13.1, {vidrio: 0x3f4a4f, marco: MADERA, nx: 3});

  // ---------- Back: plausible sparse windows ----------
  for (let j = 0; j < 2; j++)
    for (let i = 0; i < 2; i++)
      ventana('fondo', 0.8 + i * 2.4, 2.4 + i * 2.4, 1.2 + j * 3.6, 2.6 + j * 3.6, 8.53, {vidrio: 0x46545a, marco: 0x5a5a56, nx: 2});
  for (let i = 0; i < 3; i++)
    ventana('fondo', 6.4 + i * 2.1, 7.8 + i * 2.1, 1.2, 2.6, 8.53, {vidrio: 0x46545a, marco: 0x5a5a56, nx: 2});
}
