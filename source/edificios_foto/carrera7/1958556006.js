export const medidas = { ancho: 10.2, fondo: 23.2, alto: 9.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdedcd4, BLANCO2 = 0xe4e4e0, LAD = 0x9a5f49, LAD2 = 0x86503d;
  const VERDE = 0x2f5a3c, VID = 0x2b3a38, GRIS = 0xb9b7ae;
  const TEJ = [0xa9604b, 0xb56b54, 0x9c5644, 0xb06650];

  // Corrugated clay tiles over a quad: a,b = eave, c,d = ridge
  function tejas(a, b, c, d, n, m){
    const P = (u, v, h) => {
      const q = [0, 0, 0];
      for (let k = 0; k < 3; k++){
        const e = a[k] + (b[k] - a[k]) * u;
        const r = d[k] + (c[k] - d[k]) * u;
        q[k] = e + (r - e) * v;
      }
      q[1] += h;
      return q;
    };
    for (let i = 0; i < n; i++){
      for (let j = 0; j < m; j++){
        const u0 = i / n, u1 = (i + 1) / n, um = (u0 + u1) / 2;
        const v0 = j / m, v1 = (j + 1) / m;
        const col = TEJ[(i * 7 + j * 5 + ((i * j) % 3)) % 4];
        cuad(P(u0, v0, 0.03), P(um, v0, 0.1), P(um, v1, 0.07), P(u0, v1, 0), 'liso', col);
        cuad(P(um, v0, 0.1), P(u1, v0, 0.03), P(u1, v1, 0), P(um, v1, 0.07), 'liso', col);
      }
    }
  }

  // Box attached to a wall plane, projecting s outwards
  function pegado(cara, a0, a1, y0, y1, p, s, mat, col){
    if (cara === 'frente') caja(a0, a1, y0, y1, p - s, p, mat, col);
    else if (cara === 'fondo') caja(a0, a1, y0, y1, p, p + s, mat, col);
    else if (cara === 'izq') caja(p - s, p, y0, y1, a0, a1, mat, col);
    else caja(p, p + s, y0, y1, a0, a1, mat, col);
  }

  // Green window with toothed brick surround
  function ventLad(cara, a0, a1, y0, y1, p, nx, ny){
    const s = 0.07;
    const n = Math.max(4, Math.round((y1 - y0) / 0.22));
    const h = (y1 - y0) / n;
    for (let i = 0; i < n; i++){
      const w = i % 2 ? 0.16 : 0.28;
      const c = i % 2 ? LAD : LAD2;
      pegado(cara, a0 - w, a0, y0 + i * h, y0 + (i + 1) * h, p, s, 'ladrillo', c);
      pegado(cara, a1, a1 + w, y0 + i * h, y0 + (i + 1) * h, p, s, 'ladrillo', c);
    }
    pegado(cara, a0 - 0.22, a1 + 0.22, y1, y1 + 0.2, p, s, 'ladrillo', LAD);
    pegado(cara, a0 - 0.25, a1 + 0.25, y0 - 0.14, y0, p, 0.13, 'ladrillo', LAD2);
    ventana(cara, a0, a1, y0, y1, p, {vidrio: VID, marco: VERDE, grosor: 0.09, saliente: 0.05, nx: nx, ny: ny});
  }

  // Lot paving joining the front wall and the house
  caja(0, 10.2, 0, 0.06, 0, 23.2, 'concreto', 0x9a978f);

  // ---------- Main block ----------
  caja(0.5, 10.05, 0, 3.0, 5.5, 12.5, 'ladrillo', LAD);
  caja(0.5, 10.05, 3.0, 5.4, 5.5, 12.5, 'liso', BLANCO);
  // White side walls down to the ground
  caja(0.44, 0.5, 0, 5.4, 5.44, 12.5, 'liso', BLANCO);
  caja(0.44, 1.0, 0, 3.0, 5.44, 5.5, 'liso', BLANCO);
  caja(10.05, 10.12, 0, 5.4, 4.9, 12.5, 'liso', BLANCO);
  // Gable ends
  cuad([0.45, 8.38, 9], [0.45, 5.4, 12.5], [0.45, 5.4, 9], [0.45, 5.4, 5.5], 'liso', BLANCO);
  cuad([10.1, 8.38, 9], [10.1, 5.4, 12.5], [10.1, 5.4, 9], [10.1, 5.4, 5.5], 'liso', BLANCO);
  // Tiled roof
  tejas([0.25, 5.1, 5.15], [10.15, 5.1, 5.15], [10.15, 8.4, 9], [0.25, 8.4, 9], 34, 7);
  tejas([0.25, 5.1, 12.85], [10.15, 5.1, 12.85], [10.15, 8.4, 9], [0.25, 8.4, 9], 34, 2);
  caja(0.25, 10.15, 8.34, 8.52, 8.89, 9.11, 'liso', 0x9c5644);
  // Eave gutters and downpipes
  caja(0.25, 1.45, 5.0, 5.14, 5.08, 5.2, 'metal', VERDE);
  caja(3.15, 6.7, 5.0, 5.14, 5.08, 5.2, 'metal', VERDE);
  caja(0.52, 0.62, 0, 5.1, 5.34, 5.45, 'metal', VERDE);
  caja(0.52, 0.62, 5.0, 5.1, 5.15, 5.45, 'metal', VERDE);
  caja(6.66, 6.76, 0, 5.12, 4.82, 4.93, 'metal', VERDE);
  // Brick string course between storeys
  caja(1.0, 6.8, 2.95, 3.08, 5.44, 5.5, 'ladrillo', LAD2);

  // Weathered plaster
  pano('frente', 3.5, 4.3, 3.2, 4.1, 5.485, 'liso', GRIS);
  pano('frente', 0.8, 1.5, 3.12, 3.6, 5.485, 'liso', 0xc8c5bb);
  pano('frente', 6.0, 6.6, 3.7, 4.8, 5.485, 'liso', 0xc4c1b7);

  // Upper windows, main plane
  ventLad('frente', 1.65, 2.95, 3.7, 4.95, 5.5, 3, 2);
  ventLad('frente', 4.9, 5.7, 3.95, 4.95, 5.5, 2, 2);
  // Ground floor window
  ventana('frente', 1.4, 3.3, 0.9, 2.45, 5.5, {vidrio: VID, marco: VERDE, grosor: 0.1, nx: 4, ny: 2});
  pegado('frente', 1.25, 3.45, 0.75, 0.9, 5.5, 0.12, 'ladrillo', LAD2);
  pegado('frente', 1.25, 3.45, 2.45, 2.65, 5.5, 0.08, 'ladrillo', LAD2);

  // Small gablet above the left window
  cuad([2.3, 6.25, 5.2], [3.05, 5.2, 5.2], [2.3, 5.1, 5.2], [1.55, 5.2, 5.2], 'liso', BLANCO2);
  caja(1.55, 3.05, 5.02, 5.2, 5.18, 5.5, 'liso', BLANCO2);
  tejas([1.42, 5.15, 5.08], [1.42, 5.15, 5.25], [2.3, 6.3, 6.58], [2.3, 6.3, 5.08], 4, 3);
  tejas([3.18, 5.15, 5.08], [3.18, 5.15, 5.25], [2.3, 6.3, 6.58], [2.3, 6.3, 5.08], 4, 3);

  // ---------- Right projecting wing with half gable ----------
  caja(6.8, 10.05, 0, 3.0, 4.9, 5.5, 'ladrillo', LAD);
  caja(6.8, 10.05, 3.0, 5.2, 4.9, 5.5, 'liso', BLANCO);
  cuad([10.05, 7.9, 4.9], [10.05, 5.2, 4.9], [8.4, 5.2, 4.9], [6.8, 5.2, 4.9], 'liso', BLANCO);
  cuad([10.1, 5.4, 4.9], [10.1, 7.9, 4.9], [10.1, 7.9, 8.42], [10.1, 5.4, 5.5], 'liso', BLANCO);
  tejas([6.6, 5.05, 4.7], [6.6, 5.05, 5.1], [10.15, 7.99, 8.52], [10.15, 7.99, 4.7], 12, 6);
  // Brick verge and dark bargeboard following the slope
  cuad([6.8, 5.2, 4.87], [10.1, 7.94, 4.87], [10.1, 7.66, 4.87], [6.8, 4.92, 4.87], 'ladrillo', LAD);
  cuad([6.6, 5.07, 4.7], [10.15, 8.01, 4.7], [10.15, 7.88, 4.7], [6.6, 4.94, 4.7], 'liso', 0x6e4436);
  caja(9.85, 10.12, 3.0, 7.7, 4.84, 4.9, 'ladrillo', LAD);
  ventLad('frente', 8.15, 9.45, 3.8, 5.2, 4.9, 3, 2);
  pano('frente', 7.0, 7.7, 3.2, 4.3, 4.885, 'liso', GRIS);
  pano('frente', 8.0, 9.2, 3.1, 3.5, 4.885, 'liso', 0xc8c5bb);
  // Wide green glazed doors
  ventana('frente', 7.15, 9.65, 0.1, 2.45, 4.9, {vidrio: VID, marco: VERDE, grosor: 0.13, nx: 4, ny: 3});
  for (let i = 0; i < 4; i++){
    const a = 7.28 + i * 0.585;
    pegado('frente', a + 0.05, a + 0.5, 0.2, 0.85, 4.9, 0.05, 'liso', VERDE);
  }
  pegado('frente', 7.0, 9.8, 2.45, 2.68, 4.9, 0.08, 'ladrillo', LAD2);

  // ---------- Low bay with tiled lean-to ----------
  caja(4.6, 6.6, 0, 2.55, 4.75, 5.5, 'ladrillo', LAD);
  tejas([4.4, 2.5, 4.45], [6.66, 2.5, 4.45], [6.66, 3.45, 5.5], [4.4, 3.45, 5.5], 9, 3);
  cuad([4.6, 2.5, 4.75], [4.6, 2.5, 5.5], [4.6, 3.4, 5.5], [4.6, 2.75, 4.75], 'ladrillo', LAD);
  caja(4.4, 6.66, 2.42, 2.53, 4.43, 4.76, 'liso', 0x6e4436);
  ventana('frente', 4.95, 6.25, 0.9, 2.05, 4.75, {vidrio: VID, marco: VERDE, grosor: 0.08, nx: 3, ny: 2});
  // Segmental brick arch
  for (let i = 0; i < 7; i++){
    const a = 4.85 + i * 0.215;
    const t = (i - 3) / 3;
    const y = 2.02 + 0.13 * (1 - t * t);
    pegado('frente', a, a + 0.2, y, y + 0.22, 4.75, 0.08, 'ladrillo', i % 2 ? LAD : LAD2);
  }

  // ---------- Chimney on the left side ----------
  caja(0, 0.6, 0, 4.4, 5.9, 7.9, 'ladrillo', LAD);
  caja(0.03, 0.65, 4.4, 5.0, 6.05, 7.7, 'ladrillo', LAD);
  caja(0.06, 0.8, 5.0, 8.6, 6.25, 7.45, 'ladrillo', LAD);
  caja(0, 0.88, 8.6, 8.78, 6.17, 7.53, 'ladrillo', LAD2);
  caja(0.25, 0.6, 8.78, 9.1, 6.4, 6.75, 'liso', 0x9c5644);
  caja(0.25, 0.6, 8.78, 9.1, 6.95, 7.3, 'liso', 0x9c5644);

  // Left side windows of the main block
  ventLad('izq', 9.3, 10.4, 3.7, 4.9, 0.44, 2, 2);
  ventLad('izq', 9.1, 10.6, 1.0, 2.3, 0.44, 3, 2);

  // ---------- Rear wing ----------
  caja(1.0, 8.0, 0, 4.8, 12.5, 21, 'liso', BLANCO);
  caja(0.95, 8.05, 0, 0.7, 12.5, 21.05, 'ladrillo', LAD);
  cuad([4.5, 7.0, 21], [8.0, 4.8, 21], [4.5, 4.8, 21], [1.0, 4.8, 21], 'liso', BLANCO);
  tejas([0.7, 4.61, 21.25], [0.7, 4.61, 12.6], [4.5, 7.0, 10.6], [4.5, 7.0, 21.25], 28, 3);
  tejas([8.3, 4.61, 21.25], [8.3, 4.61, 12.6], [4.5, 7.0, 10.6], [4.5, 7.0, 21.25], 28, 2);
  caja(4.4, 4.6, 6.95, 7.12, 10.65, 21.25, 'liso', 0x9c5644);
  caja(0.64, 0.76, 4.5, 4.64, 12.8, 21.25, 'metal', VERDE);
  for (let i = 0; i < 3; i++){
    const z = 13.6 + i * 2.6;
    ventLad('izq', z, z + 1.1, 3.2, 4.3, 1.0, 2, 2);
    ventana('izq', z, z + 1.1, 1.0, 2.2, 1.0, {vidrio: VID, marco: VERDE, nx: 2, ny: 2});
    ventana('der', z, z + 1.1, 3.2, 4.3, 8.0, {vidrio: VID, marco: VERDE, nx: 2, ny: 2});
  }
  ventLad('fondo', 2.0, 3.3, 3.2, 4.4, 21, 3, 2);
  ventLad('fondo', 5.7, 7.0, 3.2, 4.4, 21, 3, 2);
  ventana('fondo', 2.0, 3.3, 1.0, 2.2, 21, {vidrio: VID, marco: VERDE, nx: 3, ny: 2});
  ventana('fondo', 5.8, 6.8, 0.1, 2.2, 21, {vidrio: VID, marco: VERDE, nx: 2, ny: 3});
  ventana('fondo', 8.5, 9.6, 3.6, 4.7, 12.5, {vidrio: VID, marco: VERDE, nx: 2, ny: 2});

  // ---------- White painted brick street wall ----------
  caja(0, 6.5, 0, 2.15, 0.05, 0.27, 'ladrillo', BLANCO2);
  caja(0, 6.5, 2.15, 2.25, 0.0, 0.32, 'liso', 0xd2d2cc);
  caja(0, 6.5, 0, 0.22, 0.02, 0.06, 'liso', 0xb4b2aa);
  // Taller screen panel behind it
  caja(0.6, 4.7, 0, 4.45, 0.27, 0.45, 'ladrillo', 0xd3d5d3);
  caja(0.6, 4.7, 4.45, 4.51, 0.25, 0.47, 'liso', 0xc3c4c0);
  // Gate pillars
  caja(6.35, 6.6, 0, 2.35, 0.0, 0.34, 'ladrillo', BLANCO2);
  caja(9.35, 10.0, 0, 2.65, 0.0, 0.45, 'ladrillo', BLANCO2);
  caja(9.3, 10.05, 2.65, 2.75, 0.0, 0.5, 'liso', 0xcfcfc9);
  // White metal gate with ribs and spikes
  caja(6.6, 9.35, 0.05, 1.8, 0.14, 0.2, 'metal', 0xdfe0dd);
  for (let i = 0; i < 19; i++){
    const a = 6.65 + i * 0.145;
    caja(a, a + 0.045, 0.08, 2.25, 0.1, 0.15, 'metal', 0xebebe8);
  }
  caja(6.6, 9.35, 1.76, 1.84, 0.08, 0.21, 'metal', 0xebebe8);
  caja(6.6, 9.35, 2.08, 2.13, 0.1, 0.17, 'metal', 0xebebe8);
  caja(7.94, 8.0, 0.06, 1.8, 0.07, 0.2, 'metal', 0x9b9d9a);
  caja(7.65, 7.85, 1.0, 1.15, 0.06, 0.15, 'metal', 0x6f716e);
  caja(8.1, 8.3, 1.0, 1.15, 0.06, 0.15, 'metal', 0x6f716e);

  // Side boundary walls linking the street wall with the house
  caja(10.0, 10.2, 0, 4.2, 0.1, 4.95, 'liso', BLANCO);
  caja(9.98, 10.2, 4.2, 4.28, 0.1, 4.95, 'liso', 0xa9a69c);
  pano('izq', 0.8, 2.6, 2.4, 3.8, 9.985, 'liso', GRIS);
  caja(0, 0.16, 0, 1.7, 0.27, 5.95, 'liso', 0x3b3c3d);
  baranda('izq', 0.4, 5.85, 1.7, 0.08, {alto: 0.9, color: 0x4a4b4b, cada: 0.2});
}
