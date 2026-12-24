export const medidas = { ancho: 10.1, fondo: 22, alto: 23.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10.1, B = 21.8;
  const NEGRO = 0x1b1c20, NEGRO2 = 0x26282d, CONC = 0x8b8a86, CONC2 = 0x9c9a94;
  const LADO = 0xa39f94, CORT = 0x8a8c8d, VID = 0x59646a, VID2 = 0x82909a, PEQ = 0x9aabb5;
  const ROOF = 17.7, PAR = 18.7;

  // ---------- main volume ----------
  caja(0.05, W - 0.05, 0, ROOF, 0.25, B, 'concreto', LADO);
  techo(0.2, W - 0.2, 0.3, B - 0.2, ROOF + 0.02, 'concreto', 0x7d7b76);

  // ---------- upper storeys, main facade ----------
  const pisos = [[4.1, 7.0], [7.6, 10.4], [11.0, 13.8], [14.4, 17.1]];
  const bandas = [[3.4, 4.1], [7.0, 7.6], [10.4, 11.0], [13.8, 14.4], [17.1, 17.3]];
  for (const [a, b] of bandas) {
    caja(0, W, a, b, 0, 0.27, 'liso', NEGRO);
    if (b - a > 0.3) caja(0, W, a + 0.05, a + 0.1, -0.03, 0.02, 'metal', NEGRO2);
  }
  for (const [y0, y1] of pisos) {
    // black uprights
    caja(0, 0.14, y0, y1, 0, 0.27, 'liso', NEGRO);
    caja(0.64, 0.84, y0, y1, 0, 0.27, 'liso', NEGRO);
    caja(9.05, 9.32, y0, y1, 0, 0.27, 'liso', NEGRO);
    caja(9.9, W, y0, y1, 0, 0.27, 'liso', NEGRO);
    // large glazed front
    ventana('frente', 0.84, 9.05, y0, y1, 0.2, {vidrio: VID, marco: NEGRO, grosor: 0.06, saliente: 0.08});
    // paler glass in front of the white stair core
    pano('frente', 5.5, 8.98, y0 + 0.06, y1 - 0.06, 0.17, 'vidrio', VID2);
    // fine glass joints
    for (let i = 1; i < 7; i++) {
      const x = 0.84 + i * (8.21 / 7);
      pano('frente', x - 0.012, x + 0.012, y0 + 0.06, y1 - 0.06, 0.15, 'liso', 0x3d454a);
    }
    // ladders of small panes on both sides
    const n = 5, h = (y1 - y0) / n;
    for (let j = 0; j < n; j++) {
      ventana('frente', 0.14, 0.64, y0 + j * h, y0 + (j + 1) * h, 0.2, {vidrio: PEQ, marco: NEGRO, grosor: 0.07, saliente: 0.12});
      ventana('frente', 9.32, 9.9, y0 + j * h, y0 + (j + 1) * h, 0.2, {vidrio: PEQ, marco: NEGRO, grosor: 0.07, saliente: 0.12});
    }
  }

  // ---------- ground floor: two roller shutters ----------
  caja(0, 0.25, 0, 3.4, 0, 0.27, 'liso', NEGRO2);
  caja(4.95, 5.2, 0, 3.4, 0, 0.27, 'liso', NEGRO2);
  caja(9.88, W, 0, 3.4, 0, 0.27, 'liso', NEGRO2);
  const cortinas = [[0.25, 4.95], [5.2, 9.88]];
  for (const [a, b] of cortinas) {
    caja(a, b, 0, 3.15, 0.19, 0.27, 'metal', CORT);
    for (let k = 0; k < 20; k++) {
      const y = 0.12 + k * 0.145;
      caja(a, b, y, y + 0.05, 0.165, 0.2, 'metal', 0x9b9d9d);
    }
    caja(a, b, 0, 0.1, 0.14, 0.2, 'metal', 0x5a5b5c);
    caja(a, b, 2.95, 3.15, 0.08, 0.2, 'metal', 0x6f7172);
    caja(a, a + 0.07, 0, 3.15, 0.1, 0.2, 'metal', 0x4a4b4d);
    caja(b - 0.07, b, 0, 3.15, 0.1, 0.2, 'metal', 0x4a4b4d);
  }
  // graffiti on the shutters
  aviso('frente', 0.95, 4.15, 0.6, 2.15, 0.15, 'LSTY', {fondo: 0x94979b, tinta: 0x2c3f8c});
  aviso('frente', 5.65, 9.5, 0.6, 2.1, 0.15, 'SOBEK', {fondo: 0x8f9293, tinta: 0x141517});
  // metal canopy strip above the shutters
  caja(0.05, W - 0.05, 3.15, 3.4, -0.28, 0.27, 'metal', 0x85868a);
  caja(0.05, W - 0.05, 3.36, 3.42, -0.32, 0.1, 'metal', 0xa8a9aa);
  // round yellow lamp
  caja(4.42, 4.64, 3.58, 3.8, -0.1, 0.02, 'liso', 0xe3c84a);

  // ---------- concrete parapet ----------
  caja(0, W, 17.3, PAR, 0, 0.3, 'concreto', CONC);
  caja(0, W, PAR - 0.06, PAR + 0.03, 0, 0.34, 'concreto', CONC2);
  for (let i = 1; i < 4; i++) {
    const x = i * W / 4;
    pano('frente', x - 0.01, x + 0.01, 17.32, PAR - 0.08, -0.008, 'liso', 0x6f6e6a);
  }
  caja(0, 0.2, ROOF - 0.1, PAR, 0.3, B, 'concreto', CONC);
  caja(W - 0.2, W, ROOF - 0.1, PAR, 0.3, B, 'concreto', CONC);
  caja(0.2, W - 0.2, ROOF - 0.1, PAR, B - 0.2, B, 'concreto', CONC);
  // raised side wall at the right
  caja(W - 0.25, W, PAR - 0.05, 20.2, 0.1, 4.6, 'concreto', CONC2);
  caja(W - 0.25, W, PAR - 0.05, 20.9, 4.5, 9.0, 'concreto', CONC);

  // ---------- rooftop stair / tank block ----------
  const X0 = 4.8, X1 = 9.85, Z0 = 4.5, Z1 = 9, TOP = 22.2;
  caja(X0, X1, ROOF, TOP, Z0, Z1, 'concreto', CONC);
  caja(X0 - 0.04, X1, TOP - 0.12, TOP + 0.04, Z0 - 0.04, Z1 + 0.04, 'concreto', CONC2);
  pano('frente', 6.0, 7.0, ROOF + 0.03, 19.9, Z0 - 0.02, 'metal', 0x4b4d50);
  ventana('frente', 7.5, 9.2, 18.7, 19.8, Z0, {vidrio: VID, marco: NEGRO2, nx: 2});
  ventana('fondo', 6.4, 8.2, 19.2, 20.4, Z1, {vidrio: VID, marco: NEGRO2, nx: 2});
  // sloped light roof over the terrace
  inclinado(5.6, X1, 20.1, 2.0, 21.1, Z0, 'metal', 0xc9c3ae);
  cuad([5.6, 20.05, 2.0], [X1, 20.05, 2.0], [X1, 21.05, Z0], [5.6, 21.05, Z0], 'liso', 0xcdbb8c);
  caja(5.6, X1, 19.98, 20.12, 1.95, 2.07, 'metal', 0xb79f63);
  caja(5.6, 5.7, ROOF, 20.05, 1.97, 2.07, 'metal', 0x8c7d57);
  for (let i = 0; i < 5; i++) {
    const x = 5.6 + i * 1.04;
    cuad([x, 19.95, 2.0], [x, 20.08, 2.0], [x, 21.08, Z0], [x, 20.95, Z0], 'metal', 0xa28b55);
  }

  // blue water tanks
  const tanque = (cx, cz) => {
    const N = 12;
    const anillo = (r, y) => {
      const v = [];
      for (let i = 0; i < N; i++) {
        const t = i * 2 * Math.PI / N;
        v.push([cx + r * Math.cos(t), y, cz + r * Math.sin(t)]);
      }
      return v;
    };
    const rs = [anillo(0.5, TOP), anillo(0.6, TOP + 0.85), anillo(0.56, TOP + 1.0), anillo(0.28, TOP + 1.22), anillo(0.28, TOP + 1.34)];
    const cs = [0x24468f, 0x1c3777, 0x2b50a0, 0x1c3777];
    for (let k = 0; k < 4; k++) {
      for (let i = 0; i < N; i++) {
        const j = (i + 1) % N;
        cuad(rs[k][i], rs[k][j], rs[k + 1][j], rs[k + 1][i], 'liso', cs[k]);
      }
    }
    const t = rs[4];
    for (let i = 0; i < N; i += 2) {
      cuad([cx, TOP + 1.34, cz], t[i], t[i + 1], t[(i + 2) % N], 'liso', 0x2b50a0);
    }
  };
  tanque(6.4, 5.5);
  tanque(7.75, 5.5);

  // ---------- side party walls: slab edges and columns ----------
  const losas = [3.5, 7.1, 10.5, 13.9, 17.2];
  for (const y of losas) {
    caja(0.01, 0.07, y, y + 0.35, 0.27, B, 'concreto', CONC);
    caja(W - 0.07, W - 0.01, y, y + 0.35, 0.27, B, 'concreto', CONC);
  }
  for (let i = 0; i < 5; i++) {
    const z = 0.27 + i * 5.28;
    caja(0.02, 0.07, 0, ROOF, z, z + 0.4, 'concreto', CONC);
    caja(W - 0.07, W - 0.02, 0, ROOF, z, z + 0.4, 'concreto', CONC);
  }
  // pale downpipe at the left front edge
  caja(0, 0.07, 0, 17.3, 0.28, 0.38, 'liso', 0xc9c9c5);

  // ---------- back facade ----------
  for (const [y0, y1] of pisos) {
    rejilla(0.6, W - 0.6, y0 + 0.75, y1 - 0.25, 3, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, B, {vidrio: VID, marco: NEGRO2, nx: 3});
    }, {margenX: 0.25, margenY: 0});
  }
  for (const y of losas) caja(0.05, W - 0.05, y, y + 0.35, B - 0.02, B + 0.06, 'concreto', CONC);
  pano('fondo', 1.2, 2.3, 0, 2.3, B + 0.02, 'metal', 0x4b4d50);
  ventana('fondo', 3.6, 8.8, 1.2, 2.7, B, {vidrio: VID, marco: NEGRO2, nx: 4});
}
