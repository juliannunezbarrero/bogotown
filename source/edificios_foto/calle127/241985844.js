export const medidas = { ancho: 13.0, fondo: 18.7, alto: 10.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AZUL = 0x1f3596, AZUL2 = 0x1a2c80, ORO = 0xd9a548, ORO2 = 0xa87a30;
  const GRIS = 0x4a4d4e, NEGRO = 0x17181b, VID = 0x5d6f7a, VIDOSC = 0x26323a;
  const CONC = 0x9a968c, TEJA = 0x80594c, METAL = 0x8d9194;

  // ---------- Massing ----------
  caja(0, 13, 0, 8.2, 4, 13.7, 'concreto', GRIS);          // main body
  caja(0, 13, 4.35, 8.2, 0, 4, 'concreto', GRIS);          // upper front volume
  caja(0, 0.2, 0, 4.35, 0, 4, 'concreto', GRIS);           // party walls
  caja(12.8, 13, 0, 4.35, 0, 4, 'concreto', GRIS);
  caja(3.1, 8.0, 0, 6.4, 13.7, 18.7, 'concreto', 0x77766f); // rear wing
  caja(0, 13, 0, 0.06, -1.4, 4, 'concreto', CONC);         // forecourt slab

  // ---------- Roof, rising towards the back ----------
  inclinado(0, 13, 8.2, 0, 10.2, 9, 'metal', TEJA);
  inclinado(0, 13, 10.2, 9, 9.4, 13.7, 'metal', TEJA);
  for (const x of [0, 13]) {
    cuad([x, 8.2, 0], [x, 8.2, 9], [x, 10.2, 9], [x, 8.2, 0.01], 'concreto', GRIS);
    cuad([x, 8.2, 9], [x, 8.2, 13.7], [x, 9.4, 13.7], [x, 10.2, 9], 'concreto', GRIS);
    const a = x === 0 ? 0 : 12.88, b = a + 0.12;
    // rusty verge trim
    cuad([a, 8.28, 0], [b, 8.28, 0], [b, 10.28, 9], [a, 10.28, 9], 'metal', 0x6d4a40);
    cuad([a, 10.28, 9], [b, 10.28, 9], [b, 9.48, 13.7], [a, 9.48, 13.7], 'metal', 0x6d4a40);
    cuad([x, 8.1, 0], [x, 8.28, 0], [x, 10.28, 9], [x, 10.1, 9], 'metal', 0x6d4a40);
    cuad([x, 10.1, 9], [x, 10.28, 9], [x, 9.48, 13.7], [x, 9.3, 13.7], 'metal', 0x6d4a40);
  }
  pano('fondo', 0, 13, 8.2, 9.4, 13.7, 'concreto', GRIS);
  // raised strip visible behind the sign parapet
  caja(0.5, 10.8, 8.2, 8.68, 0.6, 2.5, 'liso', 0xa49a8e);
  caja(0.4, 10.9, 8.68, 8.78, 0.5, 2.7, 'metal', 0x8b6c60);
  // rear wing roof edge
  caja(3.1, 8.0, 6.4, 6.6, 18.5, 18.7, 'concreto', 0x6b6a64);
  caja(3.1, 3.3, 6.4, 6.6, 13.7, 18.5, 'concreto', 0x6b6a64);
  caja(7.8, 8.0, 6.4, 6.6, 13.7, 18.5, 'concreto', 0x6b6a64);
  techo(3.3, 7.8, 13.7, 18.5, 6.42, 'concreto', 0x85827a);

  // ---------- Blue sign fascias ----------
  caja(0, 13, 5.9, 8.2, -0.6, 0, 'liso', AZUL);
  caja(0, 13, 8.2, 8.27, -0.66, 0.1, 'metal', TEJA);
  caja(0, 13, 4.35, 5.9, -0.35, 0, 'liso', AZUL);
  caja(0, 13, 5.84, 5.9, -0.62, -0.35, 'liso', AZUL2);
  caja(0, 13, 4.3, 4.36, -0.37, 0, 'liso', AZUL2);
  // panel joints
  for (const x of [1.3, 11.9]) pano('frente', x, x + 0.02, 5.95, 8.15, -0.605, 'liso', AZUL2);

  // ---------- Extruded lettering ----------
  const F = {
    C: [[[.95,.8],[.7,1],[.3,1],[0,.7],[0,.3],[.3,0],[.7,0],[.95,.2]]],
    O: [[[.3,1],[.7,1],[1,.7],[1,.3],[.7,0],[.3,0],[0,.3],[0,.7],[.3,1]]],
    M: [[[0,0],[.12,1]], [[.12,1],[.5,.15]], [[.5,.15],[.88,1]], [[.88,1],[1,0]]],
    A: [[[0,0],[.5,1]], [[.5,1],[1,0]], [[.2,.26],[.8,.26]]],
    P: [[[0,0],[0,1]], [[0,1],[.7,1],[1,.85],[1,.6],[.7,.42],[0,.42]]],
    R: [[[0,0],[0,1]], [[0,1],[.7,1],[1,.85],[1,.6],[.7,.45],[0,.45]], [[.5,.45],[1,0]]],
    S: [[[.95,.85],[.7,1],[.25,1],[0,.8],[.2,.58],[.8,.42],[1,.2],[.75,0],[.3,0],[0,.15]]],
    T: [[[0,1],[1,1]], [[.5,0],[.5,1]]],
    U: [[[0,1],[0,.3]], [[0,.3],[.3,0],[.7,0],[1,.3]], [[1,.3],[1,1]]],
    D: [[[0,0],[0,1]], [[0,1],[.6,1],[1,.7],[1,.3],[.6,0],[0,0]]],
    X: [[[0,0],[1,1]], [[0,1],[1,0]]]
  };
  const letra = (ch, x0, x1, y0, y1, t, p, s) => {
    const X = u => x0 + t / 2 + (x1 - x0 - t) * u;
    const Y = v => y0 + t / 2 + (y1 - y0 - t) * v;
    for (const linea of F[ch]) for (let i = 0; i + 1 < linea.length; i++) {
      const A = linea[i], B = linea[i + 1];
      const ax = X(A[0]), bx = X(B[0]);
      let ay = Y(A[1]), by = Y(B[1]);
      if (Math.abs(A[1] - B[1]) >= 0.4) {
        if (A[1] === 0) ay = y0;
        if (A[1] === 1) ay = y1;
        if (B[1] === 0) by = y0;
        if (B[1] === 1) by = y1;
      }
      const h = t / 2;
      const q = Math.abs(by - ay) >= 0.6 * Math.abs(bx - ax)
        ? [[ax - h, ay], [ax + h, ay], [bx + h, by], [bx - h, by]]
        : [[ax, ay - h], [ax, ay + h], [bx, by + h], [bx, by - h]];
      const f = q.map(c => [c[0], c[1], p - s]);
      const g = q.map(c => [c[0], c[1], p]);
      cuad(f[0], f[1], f[2], f[3], 'liso', ORO);
      for (let k = 0; k < 4; k++) {
        const n = (k + 1) % 4;
        cuad(f[k], f[n], g[n], g[k], 'liso', ORO2);
      }
    }
  };
  const palabra = (txt, x0, x1, y0, y1, t, gap, p, s) => {
    const peso = c => c === 'M' ? 1.35 : (c === 'A' || c === 'O' ? 1.12 : 0.92);
    let total = 0;
    for (const c of txt) total += peso(c);
    const k = (x1 - x0 - gap * (txt.length - 1)) / total;
    let x = x0;
    for (const c of txt) {
      const w = peso(c) * k;
      letra(c, x, x + w, y0, y1, t, p, s);
      x += w + gap;
    }
  };
  const L = [['C',2.0,2.95],['A',3.25,4.6],['R',4.9,6.05],['M',6.4,8.12],['A',8.42,9.8],['X',10.0,11.45]];
  for (const [c, a, b] of L) letra(c, a, b, 6.5, 7.68, 0.36, -0.6, 0.14);
  palabra('COMPRAMOS', 0.45, 7.25, 4.75, 5.47, 0.21, 0.06, -0.35, 0.09);
  palabra('TU', 7.55, 8.8, 4.75, 5.47, 0.21, 0.06, -0.35, 0.09);
  palabra('USADO', 9.1, 12.6, 4.75, 5.47, 0.21, 0.06, -0.35, 0.09);

  // ---------- Left showroom: raised floor over semi-basement ----------
  caja(0.2, 4.9, 1.8, 4.35, 1.2, 4, 'liso', AZUL);
  caja(2.3, 4.9, 0, 1.8, 1.2, 4, 'liso', AZUL);
  ventana('frente', 0.45, 2.3, 2.1, 4.25, 1.2, {vidrio: VID, marco: 0xb9bec2, nx: 1, ny: 1});
  ventana('frente', 2.4, 4.6, 2.1, 4.25, 1.2, {vidrio: VID, marco: 0x24272b, nx: 2, ny: 1});
  ventana('frente', 2.5, 4.7, 0.25, 1.65, 1.2, {vidrio: 0x37525a, marco: NEGRO, nx: 2, ny: 1});
  ventana('frente', 0.3, 2.2, 0.1, 1.75, 4, {vidrio: VIDOSC, marco: NEGRO, nx: 2});
  // corrugated metal canopy
  caja(2.3, 4.9, 1.78, 1.88, -0.4, 1.2, 'metal', METAL);
  for (let i = 0; i < 13; i++) caja(2.33 + i * 0.2, 2.42 + i * 0.2, 1.88, 1.92, -0.4, 1.2, 'metal', 0xa5a8aa);
  baranda('frente', 0.3, 2.3, 1.8, 1.14, {alto: 0.9, color: NEGRO, cada: 0.25});

  // ---------- Right showroom: glass above, open garage below ----------
  caja(7.6, 12.8, 1.65, 4.35, 1.2, 4, 'liso', AZUL);
  ventana('frente', 7.9, 10.0, 2.3, 4.25, 1.2, {vidrio: VID, marco: 0x24272b, nx: 2, ny: 1});
  ventana('frente', 10.1, 12.1, 2.3, 4.25, 1.2, {vidrio: VID, marco: 0xb9bec2, nx: 1, ny: 1});
  pano('frente', 7.8, 12.8, 0.06, 1.65, 3.98, 'liso', NEGRO);
  ventana('frente', 8.1, 12.4, 0.2, 1.55, 3.97, {vidrio: VIDOSC, marco: NEGRO, nx: 4});

  // ---------- Blue pillars ----------
  caja(0.2, 0.42, 0, 4.35, 0, 1.2, 'liso', AZUL);
  caja(4.65, 4.95, 0, 4.35, 0.7, 1.4, 'liso', AZUL);
  caja(7.42, 7.8, 0, 4.35, 0.2, 4, 'liso', AZUL);
  caja(12.15, 12.6, 0, 4.35, 0.2, 1.3, 'liso', AZUL);
  caja(7.5, 7.72, 3.55, 3.77, 0.16, 0.2, 'liso', 0xd9b93a);

  // ---------- Central entrance: ramp, stair, VENTAS ----------
  const yR = 1.4;
  inclinado(5.75, 7.42, 0.06, -1.3, yR, 4, 'concreto', 0x8f8b82);
  for (const x of [5.75, 7.42])
    cuad([x, 0.05, -1.3], [x, 0.05, 4], [x, yR, 4], [x, 0.07, -1.3], 'concreto', 0x7b776f);
  for (let i = 0; i < 8; i++)
    caja(4.95, 5.75, 0, 0.18 * (i + 1), 1.2 + i * 0.35, 4, 'concreto', i % 2 ? 0x8b877e : 0x969289);
  pano('frente', 4.95, 7.42, 1.4, 4.35, 3.98, 'liso', 0xc9c6bd);
  ventana('frente', 5.2, 7.3, 1.45, 3.75, 3.97, {vidrio: VIDOSC, marco: 0x24272b, nx: 3, ny: 1});
  caja(4.95, 7.42, 3.85, 4.35, 0.25, 0.45, 'liso', 0x26241f);
  aviso('frente', 5.6, 7.3, 3.9, 4.3, 0.24, 'VENTAS', {fondo: 0x26241f, tinta: 0xb9973f});
  // sloping handrails
  const pasamano = (x, z0, y0, z1, y1) => {
    cuad([x, y0 + 0.9, z0], [x, y0 + 0.97, z0], [x, y1 + 0.97, z1], [x, y1 + 0.9, z1], 'metal', NEGRO);
    for (let i = 0; i <= 10; i++) {
      const z = z0 + (z1 - z0) * i / 10, y = y0 + (y1 - y0) * i / 10;
      caja(x - 0.02, x + 0.02, Math.max(0, y - 0.05), y + 0.95, z - 0.02, z + 0.02, 'metal', NEGRO);
    }
  };
  pasamano(5.72, -0.2, 0.33, 3.8, 1.35);
  pasamano(7.38, -1.1, 0.1, 0.1, 0.4);

  // ---------- Black street gates ----------
  const poste = (x, z, h) => caja(x - 0.05, x + 0.05, 0, h, z - 0.05, z + 0.05, 'metal', NEGRO);
  const reja = (cara, a, b, p) => {
    baranda(cara, a, b, 0.06, p, {alto: 2.5, color: NEGRO, cada: 0.16});
    for (const y of [0.15, 1.25, 2.4]) {
      if (cara === 'frente') caja(a, b, y, y + 0.06, p - 0.02, p + 0.02, 'metal', NEGRO);
      else caja(p - 0.02, p + 0.02, y, y + 0.06, a, b, 'metal', NEGRO);
    }
  };
  reja('frente', 0.1, 2.5, -1.3);
  reja('izq', -1.3, 0.1, 5.5);
  reja('der', -1.3, 0.1, 9.9);
  reja('der', -1.3, 0.1, 12.6);
  for (const x of [0.08, 2.5, 5.5, 9.9, 12.6]) poste(x, -1.3, 2.75);
  for (const x of [5.5, 9.9, 12.6]) poste(x, 0.1, 2.75);

  // ---------- Sign floodlights ----------
  for (const x of [0.25, 2.4, 5.6, 9.5, 12.9]) {
    caja(x - 0.02, x + 0.02, 5.66, 5.7, -0.85, -0.35, 'metal', NEGRO);
    caja(x - 0.1, x + 0.1, 5.6, 5.74, -0.98, -0.82, 'metal', NEGRO);
  }

  // ---------- Rear (inferred) ----------
  ventana('fondo', 0.7, 2.5, 4.6, 6.0, 13.7, {vidrio: VID, marco: 0x55585a, nx: 2});
  ventana('fondo', 8.8, 10.4, 4.6, 6.0, 13.7, {vidrio: VID, marco: 0x55585a, nx: 2});
  ventana('fondo', 10.9, 12.5, 4.6, 6.0, 13.7, {vidrio: VID, marco: 0x55585a, nx: 2});
  ventana('fondo', 8.8, 12.5, 1.2, 2.6, 13.7, {vidrio: VID, marco: 0x55585a, nx: 4});
  rejilla(3.4, 7.7, 0.9, 6.0, 2, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 18.7, {vidrio: VID, marco: 0x55585a, nx: 2});
  }, {margenX: 0.3, margenY: 0.6});
}
