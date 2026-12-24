export const medidas = { ancho: 10.9, fondo: 6.6, alto: 12.65 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x94634f, LAD2 = 0x84574a, BANDA = 0x86705f, GRIS = 0x949aa6, LOSA = 0xaaa9a8;
  const OLIVA = 0x6f5e3e, OLIVA2 = 0x574a32, CREMA = 0xcfc6b0, CEM = 0x8b8474;
  const ALU = 0xb9bab6, PANEL = 0xc3cac8, OSC = 0x2c3233;
  const X0 = 0.12, X1 = 10.86, ZB = 6.5;

  // ---------- volumes ----------
  caja(0.35, X1, 0, 3.3, 0.3, ZB, 'ladrillo', LAD2);            // recessed ground floor
  caja(0, 10.9, 3.28, 3.5, -0.1, 6.55, 'concreto', LOSA);       // slab edge
  caja(X0, X1, 3.5, 8.75, 0, ZB, 'ladrillo', LAD);              // storeys 2 and 3
  caja(6.0, X1, 8.75, 10.45, 0, ZB, 'ladrillo', LAD);           // partial 4th storey
  caja(0.3, 10.88, 0, 0.1, 0.02, 0.32, 'concreto', 0x7d7a74);   // plinth step

  // parapets, low roof
  caja(X0, 6.0, 8.75, 9.05, 0, 0.16, 'ladrillo', LAD);
  caja(X0, X0 + 0.16, 8.75, 9.05, 0.16, ZB, 'ladrillo', LAD);
  caja(X0, 6.0, 8.75, 9.05, ZB - 0.16, ZB, 'ladrillo', LAD);
  caja(X0 - 0.03, 6.0, 9.05, 9.1, -0.03, 0.19, 'concreto', 0x7b6a5e);
  caja(X0 - 0.03, X0 + 0.19, 9.05, 9.1, 0.19, ZB, 'concreto', 0x7b6a5e);
  techo(X0 + 0.16, 6.0, 0.16, ZB - 0.16, 8.77, 'concreto', 0x7f7b73);

  // parapets, upper roof
  caja(6.0, X1, 10.45, 10.6, 0, 0.16, 'ladrillo', LAD);
  caja(6.0, 6.16, 10.45, 10.6, 0.16, ZB, 'liso', CREMA);
  caja(X1 - 0.16, X1, 10.45, 10.6, 0.16, ZB, 'ladrillo', LAD);
  caja(6.16, X1 - 0.16, 10.45, 10.6, ZB - 0.16, ZB, 'ladrillo', LAD);
  caja(5.97, 10.89, 10.6, 10.66, -0.03, 0.19, 'concreto', 0x6f6057);
  caja(5.97, 6.19, 10.6, 10.66, 0.19, ZB, 'concreto', 0xa39c8b);
  techo(6.16, X1 - 0.16, 0.16, ZB - 0.16, 10.47, 'metal', 0x8b8a84);
  // cream rendered side wall of the 4th storey
  pano('izq', 0.16, ZB, 8.77, 10.6, 5.98, 'liso', CREMA);
  ventana('izq', 2.6, 3.5, 9.35, 10.05, 5.97, {vidrio: 0x4a5254, marco: 0x8c8678, nx: 2});

  // ---------- rooftop room ----------
  caja(1.3, 4.7, 8.75, 11.75, 3.9, ZB, 'concreto', CEM);
  pano('frente', 2.75, 4.55, 10.3, 11.7, 3.88, 'ladrillo', 0xa8705c);
  pano('der', 4.05, 6.35, 10.3, 11.7, 4.72, 'ladrillo', 0xa8705c);
  caja(1.45, 2.5, 8.8, 11.3, 3.85, 3.92, 'liso', 0x4b3b38);
  ventana('frente', 1.6, 2.35, 10.2, 11.1, 3.85, {vidrio: 0x3b4042, marco: 0x5b4a44, nx: 2});
  ventana('izq', 4.6, 5.7, 10.2, 11.2, 1.3, {vidrio: 0x4b5355, marco: 0x77736a, nx: 2});
  // sloping corrugated cover with closed gables
  const ry = x => 11.75 + (x - 1.3) * 0.0;
  cuad([1.3, ry(1.3), 3.9], [4.7, ry(4.7), 3.9], [4.7, 12.45, 3.9], [1.3, 12.45, 3.9], 'ladrillo', 0xa8705c);
  cuad([1.3, 11.75, 3.9], [1.3, 12.45, 3.9], [1.3, 11.75, ZB], [1.3, 11.75, ZB], 'concreto', CEM);
  cuad([4.7, 11.75, 3.9], [4.7, 12.45, 3.9], [4.7, 11.75, ZB], [4.7, 11.75, ZB], 'concreto', CEM);
  inclinado(1.0, 4.9, 12.55, 3.55, 11.76, 6.55, 'metal', 0x8e8577);
  cuad([1.0, 12.5, 3.55], [4.9, 12.5, 3.55], [4.9, 11.71, 6.55], [1.0, 11.71, 6.55], 'metal', 0x6b6257);
  for (let i = 0; i <= 20; i++) {
    const x = 1.0 + i * 0.19;
    cuad([x, 12.6, 3.55], [x + 0.08, 12.6, 3.55], [x + 0.08, 11.8, 6.55], [x, 11.8, 6.55], 'metal', 0x9d9586);
  }
  // small tiled lean-to between the room and the cream wall
  caja(4.7, 6.0, 8.75, 9.3, 3.0, 5.4, 'concreto', CEM);
  inclinado(4.65, 6.0, 9.3, 2.85, 9.85, 5.4, 'metal', 0x8a6353);
  cuad([4.7, 9.3, 5.4], [6.0, 9.3, 5.4], [6.0, 9.85, 5.4], [4.7, 9.85, 5.4], 'concreto', CEM);
  // low sheet roof along the left side
  caja(0.28, 1.3, 8.75, 9.35, 2.6, 6.34, 'liso', 0xc9c8c2);
  cuad([0.14, 9.33, 2.45], [1.3, 9.6, 2.45], [1.3, 9.6, 6.45], [0.14, 9.33, 6.45], 'metal', 0x65564e);
  cuad([0.28, 9.35, 2.6], [1.3, 9.35, 2.6], [1.3, 9.6, 2.6], [0.28, 9.36, 2.6], 'liso', 0xc9c8c2);
  // satellite dish at the corner
  caja(0.2, 0.25, 9.05, 9.6, 0.45, 0.5, 'metal', 0x77777a);
  for (let k = 0; k < 8; k++) {
    const a = k * Math.PI / 4, b = (k + 1) * Math.PI / 4, r = 0.28;
    cuad([0.23, 9.6, 0.46], [0.23 + r * Math.cos(a), 9.6 + r * Math.sin(a), 0.38],
      [0.23 + r * Math.cos(b), 9.6 + r * Math.sin(b), 0.38], [0.23, 9.6, 0.46], 'metal', 0x8d8e90);
  }

  // ---------- faint structural bands in the brick ----------
  for (const y of [6.12, 8.42]) {
    caja(X0 - 0.015, X1, y, y + 0.16, -0.015, 0.05, 'concreto', BANDA);
    caja(X0 - 0.015, X0 + 0.05, y, y + 0.16, 0.05, ZB, 'concreto', BANDA);
    pano('fondo', X0, X1, y, y + 0.16, ZB + 0.02, 'concreto', BANDA);
  }

  // ---------- upper windows, main facade ----------
  const vent = (a, b, y0, y1, vidrio, nx) => {
    ventana('frente', a, b, y0, y1, 0, {vidrio, marco: ALU, grosor: 0.05, saliente: 0.04, nx});
    caja(a - 0.05, b + 0.05, y0 - 0.08, y0, -0.06, 0.02, 'ladrillo', 0x7a5145);
  };
  // storey 2
  vent(0.87, 2.6, 4.47, 5.72, 0x59634a, 2);
  vent(3.5, 5.05, 4.45, 5.68, 0x7f8a48, 2);
  vent(6.04, 7.08, 4.8, 5.66, 0x6d7473, 2);
  vent(7.55, 8.36, 5.12, 5.68, 0x838b89, 2);
  vent(8.96, 10.0, 4.45, 5.68, 0x767f77, 2);
  // storey 3
  vent(0.87, 2.6, 6.78, 8.05, 0x99a0a6, 2);
  vent(3.5, 5.05, 6.76, 8.03, 0xa3605a, 2);
  vent(6.04, 7.08, 7.14, 8.0, 0x626b6d, 2);
  vent(7.55, 8.36, 7.46, 8.0, 0x6d7678, 2);
  vent(8.96, 10.0, 6.78, 8.05, 0xa1a59f, 2);
  // storey 4
  vent(7.55, 8.36, 9.6, 10.15, 0x6d7a78, 2);
  vent(8.96, 10.0, 9.02, 10.15, 0x9ca29b, 2);
  // security bars on storey 2
  const rejas = (a, b, y0, y1, n) => {
    for (let i = 1; i < n; i++) {
      const x = a + (b - a) * i / n;
      caja(x - 0.01, x + 0.01, y0, y1, -0.05, 0.01, 'metal', 0xa5a69f);
    }
    for (const f of [0.33, 0.66]) {
      const y = y0 + (y1 - y0) * f;
      caja(a, b, y - 0.01, y + 0.01, -0.05, 0.01, 'metal', 0xa5a69f);
    }
  };
  rejas(0.87, 2.6, 4.47, 5.72, 10);
  rejas(3.5, 5.05, 4.45, 5.68, 8);
  rejas(8.96, 10.0, 4.45, 5.68, 6);
  // small vents
  for (const y of [3.72, 6.38]) {
    const a = y < 5 ? 4.85 : 3.5;
    caja(a, a + 0.22, y, y + 0.2, -0.02, 0.02, 'concreto', 0x9a7c66);
  }

  // ---------- business sign ----------
  caja(0.48, 2.82, 3.5, 4.42, -0.13, 0.02, 'metal', 0x3a4040);
  aviso('frente', 0.5, 2.8, 4.1, 4.4, -0.14, 'Vásquez & Suescún', {fondo: 0xd5dad6, tinta: 0x1d2a26});
  aviso('frente', 0.5, 1.6, 3.67, 4.1, -0.14, 'Todo en Ornamentación', {fondo: 0xdfe2de, tinta: 0x1f2b28});
  aviso('frente', 1.6, 2.8, 3.67, 4.1, -0.14, 'V&S', {fondo: 0x2f6650, tinta: 0xc3d6c4});
  pano('frente', 0.5, 2.8, 3.52, 3.67, -0.14, 'liso', 0x1c2524);

  // ---------- ground floor columns ----------
  const cols = [[0, 0.36], [2.73, 3.03], [5.42, 5.74], [7.93, 8.25], [9.44, 9.62], [10.45, 10.9]];
  for (const [a, b] of cols) caja(a, b, 0, 3.3, -0.05, 0.36, 'concreto', GRIS);

  // ---------- ground floor joinery (wall plane z = 0.3) ----------
  const P = 0.3;
  const barras = (a, b, y0, y1, paso, color) => {
    const n = Math.max(2, Math.round((b - a) / paso));
    for (let i = 1; i < n; i++) {
      const x = a + (b - a) * i / n;
      caja(x - 0.012, x + 0.012, y0, y1, P - 0.08, P, 'metal', color);
    }
  };
  const montante = (a, b) => {
    ventana('frente', a, b, 2.42, 3.2, P, {vidrio: OSC, marco: OLIVA, nx: 2});
    barras(a, b, 2.45, 3.17, 0.13, OLIVA);
  };
  const vitrina = (a, b, y0, nx) => {
    ventana('frente', a, b, y0, 2.4, P, {vidrio: PANEL, marco: OLIVA, nx});
    barras(a, b, y0 + 0.05, 2.35, 0.17, 0xe0e2dc);
    for (const f of [0.3, 0.7]) {
      const y = y0 + (2.4 - y0) * f;
      caja(a, b, y - 0.015, y + 0.015, P - 0.08, P, 'metal', 0xe0e2dc);
    }
  };
  const puerta = (a, b, y1, hojas) => {
    caja(a, b, 0.08, y1, P - 0.05, P + 0.02, 'metal', OLIVA);
    const w = (b - a) / hojas;
    for (let h = 0; h < hojas; h++) {
      const c = a + h * w + 0.09, d = a + (h + 1) * w - 0.09;
      ventana('frente', c, d, 0.95, y1 - 0.12, P - 0.05, {vidrio: PANEL, marco: OLIVA2, grosor: 0.04, saliente: 0.03});
      const n = Math.max(3, Math.round((d - c) / 0.14));
      for (let i = 1; i < n; i++) {
        const x = c + (d - c) * i / n;
        caja(x - 0.012, x + 0.012, 0.95, y1 - 0.12, P - 0.09, P - 0.04, 'metal', 0xd9d8cc);
        caja(x - 0.012, x + 0.012, 0.2, 0.85, P - 0.07, P - 0.04, 'metal', OLIVA2);
      }
    }
    caja(b - 0.13, b - 0.08, 1.0, 1.18, P - 0.12, P - 0.04, 'metal', 0x2f2b24);
  };
  // bay 1: door + window
  puerta(0.42, 1.52, 2.38, 1);
  montante(0.42, 1.52);
  vitrina(1.58, 2.7, 0.95, 1);
  montante(1.58, 2.7);
  // bays 2 and 3: wide shop windows over brick base
  vitrina(3.07, 5.38, 0.92, 3);
  montante(3.07, 5.38);
  vitrina(5.78, 7.89, 0.92, 3);
  montante(5.78, 7.89);
  // bay 4: double door
  puerta(8.29, 9.41, 2.38, 2);
  montante(8.29, 9.41);
  // bay 5: narrow gate
  puerta(9.65, 10.42, 2.38, 1);
  montante(9.65, 10.42);
  // house number
  aviso('frente', 1.0, 1.35, 3.3, 3.46, -0.11, '9-15', {fondo: 0xc9c4b0, tinta: 0x2a2a2a});

  // ---------- left side facade (side street) ----------
  for (const [a, b] of [[3.1, 3.4], [6.2, 6.5]]) caja(0, 0.4, 0, 3.3, a, b, 'concreto', GRIS);
  const lado = (a, b, y0, y1, vidrio) => {
    ventana('izq', a, b, y0, y1, X0, {vidrio, marco: ALU, grosor: 0.05, saliente: 0.04, nx: 2});
    caja(X0 - 0.06, X0 + 0.02, y0 - 0.08, y0, a - 0.05, b + 0.05, 'ladrillo', 0x7a5145);
  };
  lado(1.0, 2.6, 4.47, 5.7, 0x4b5450);
  lado(3.9, 5.5, 4.47, 5.7, 0x596059);
  lado(1.0, 2.6, 6.78, 8.03, 0xa35a4c);
  lado(3.9, 5.5, 6.78, 8.03, 0x8d9493);
  for (const z0 of [1.0, 3.9]) for (let i = 1; i < 9; i++) {
    const z = z0 + 1.6 * i / 9;
    caja(X0 - 0.05, X0 + 0.01, 4.47, 5.7, z - 0.01, z + 0.01, 'metal', 0x8b8c86);
  }
  // ground floor: door, meters and shop window
  caja(0.3, 0.37, 0, 2.38, 1.5, 2.8, 'metal', OLIVA);
  ventana('izq', 1.6, 2.7, 0.95, 2.28, 0.3, {vidrio: PANEL, marco: OLIVA2, nx: 2});
  ventana('izq', 1.5, 2.8, 2.42, 3.2, 0.35, {vidrio: OSC, marco: OLIVA, nx: 5});
  caja(0.29, 0.37, 1.3, 2.3, 0.6, 1.2, 'metal', 0x6e6253);
  ventana('izq', 3.6, 6.0, 0.92, 2.4, 0.35, {vidrio: PANEL, marco: OLIVA, nx: 6});
  ventana('izq', 3.6, 6.0, 2.42, 3.2, 0.35, {vidrio: OSC, marco: OLIVA, nx: 10});

  // ---------- back: plain party wall with two small service windows ----------
  for (const y of [5.0, 7.3]) {
    ventana('fondo', 2.4, 3.2, y, y + 0.6, ZB, {vidrio: 0x5d6668, marco: ALU, nx: 2, saliente: 0.04});
    ventana('fondo', 7.6, 8.4, y, y + 0.6, ZB, {vidrio: 0x5d6668, marco: ALU, nx: 2, saliente: 0.04});
  }
}
