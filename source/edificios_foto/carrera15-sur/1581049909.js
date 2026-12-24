export const medidas = { ancho: 12, fondo: 24.6, alto: 14.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LADR = 0xa9552f, NEGRO = 0x26282a, GRAFITO = 0x3b3e40, ROJO = 0xb5161b, ROJO2 = 0x8f1216;
  const BLANCO = 0xd3d5d2, CONC = 0x8f8b82, OCRE = 0xa58a55, ALU = 0xc3c6c6;
  const VID = 0x39434a, VOSC = 0x20272b, AZUL = 0x2748a0, MURO = 0x9c968b;

  // horizontal face looking down (boxes have no underside)
  const bajo = (x0, x1, z0, z1, y, mat, col) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], mat, col);
  // ellipse on the main facade, built from horizontal strips
  const ovalo = (cx, cy, rx, ry, z, n, col) => {
    for (let i = 0; i < n; i++) {
      const t0 = -Math.PI / 2 + Math.PI * i / n, t1 = -Math.PI / 2 + Math.PI * (i + 1) / n;
      const w0 = Math.max(0.01, rx * Math.cos(t0)), w1 = Math.max(0.01, rx * Math.cos(t1));
      const h0 = cy + ry * Math.sin(t0), h1 = cy + ry * Math.sin(t1);
      cuad([cx - w0, h0, z], [cx + w0, h0, z], [cx + w1, h1, z], [cx - w1, h1, z], 'liso', col);
    }
  };

  // ---------- MASSING ----------
  caja(0, 12, 0, 2.9, 1.5, 18, 'concreto', MURO);
  caja(0, 12, 2.9, 11.75, 0.3, 18, 'concreto', MURO);
  caja(0, 12, 0, 6.2, 18, 24.6, 'concreto', MURO);
  caja(0, 12, 6.2, 6.5, 24.4, 24.6, 'concreto', CONC);
  caja(0, 0.15, 6.2, 6.5, 18, 24.4, 'concreto', CONC);
  caja(11.85, 12, 6.2, 6.5, 18, 24.4, 'concreto', CONC);
  techo(0.15, 11.85, 18, 24.4, 6.22, 'concreto', 0x77736c);

  // ---------- GROUND FLOOR ----------
  // left: black front with louvred metal door
  caja(0, 3.05, 0, 2.9, 0.15, 1.5, 'liso', NEGRO);
  caja(0, 0.4, 0, 2.6, 0.05, 0.15, 'liso', 0x303335);
  caja(0.5, 2.5, 0.05, 2.45, 0.08, 0.15, 'metal', 0x1b1d1f);
  for (let i = 0; i < 20; i++) {
    const y = 0.2 + i * 0.11;
    caja(0.62, 1.44, y, y + 0.05, 0.05, 0.08, 'metal', 0x35383a);
    caja(1.56, 2.38, y, y + 0.05, 0.05, 0.08, 'metal', 0x35383a);
  }
  caja(1.47, 1.53, 0.05, 2.45, 0.03, 0.08, 'metal', 0x111213);
  caja(2.1, 2.3, 1.3, 1.4, 0.02, 0.06, 'metal', ALU);

  // red pier with menu board
  caja(3.05, 3.8, 0, 2.9, 0.0, 1.5, 'liso', ROJO);
  caja(3.1, 3.75, 0.5, 2.2, -0.05, 0, 'liso', 0x8a5a34);
  aviso('frente', 3.16, 3.69, 1.8, 2.12, -0.06, 'Menú', {fondo: 0x1d2422, tinta: 0xf0ede0});
  pano('frente', 3.16, 3.69, 0.57, 1.8, -0.06, 'liso', 0x1d2422);
  for (let i = 0; i < 8; i++) {
    const y = 0.68 + i * 0.13;
    pano('frente', 3.22, 3.45 + (i % 3) * 0.04, y, y + 0.035, -0.066, 'liso', i % 2 ? 0xd8d2b0 : 0xb8c7c2);
    pano('frente', 3.56, 3.65, y, y + 0.035, -0.066, 'liso', 0xd9b45a);
  }

  // recessed entrance (between x 3.8 and 6.05) with folding gate on the right
  pano('frente', 3.8, 6.05, 0, 2.6, 1.49, 'liso', 0x17191a);
  ventana('frente', 3.95, 4.95, 0.05, 2.3, 1.47, {vidrio: VOSC, marco: 0x2b2d2f, nx: 1, ny: 1});
  caja(5.0, 6.05, 0, 0.06, 0.25, 0.33, 'metal', NEGRO);
  caja(5.0, 6.05, 2.5, 2.6, 0.25, 0.33, 'metal', NEGRO);
  for (let i = 0; i < 9; i++) {
    const x = 5.0 + i * 0.125;
    caja(x, x + 0.035, 0.06, 2.5, 0.27, 0.31, 'metal', 0x2d3032);
  }
  for (let i = 0; i < 6; i++) {
    const y = 0.1 + i * 0.4;
    cuad([5.0, y, 0.26], [5.0, y + 0.05, 0.26], [6.02, y + 0.4, 0.26], [6.02, y + 0.35, 0.26], 'metal', 0x34383a);
  }

  // ribbed beige pier
  caja(6.05, 6.65, 0, 2.9, 0.08, 1.5, 'liso', 0x9a7257);
  for (let i = 0; i < 6; i++) {
    caja(6.07 + i * 0.1, 6.12 + i * 0.1, 0, 2.6, 0.03, 0.08, 'liso', 0xb28a6c);
  }

  // glazed restaurant front
  caja(6.65, 10.4, 0, 2.9, 0.3, 1.5, 'liso', 0x2a2422);
  caja(6.65, 10.4, 0, 0.12, 0.12, 0.3, 'concreto', 0x6f6b65);
  ventana('frente', 6.7, 7.6, 0.12, 2.55, 0.28, {vidrio: VID, marco: 0x1e2022});
  ventana('frente', 7.6, 8.5, 0.12, 2.55, 0.28, {vidrio: VID, marco: 0x1e2022});
  ventana('frente', 8.5, 10.35, 0.12, 2.55, 0.28, {vidrio: 0x3a2a26, marco: 0x1e2022, nx: 2});
  pano('frente', 6.8, 7.52, 0.25, 1.0, 0.2, 'liso', 0xb9c2c4);
  pano('frente', 7.68, 8.42, 0.25, 1.0, 0.2, 'liso', 0xb9c2c4);
  aviso('frente', 7.55, 8.1, 1.75, 2.45, 0.19, 'MENÚ DEL DÍA', {fondo: 0xe2c52c, tinta: 0x2a2a2a});
  caja(9.42, 9.47, 0.9, 1.5, 0.17, 0.24, 'metal', ALU);

  // dark right end
  caja(10.4, 12, 0, 2.9, 0.15, 1.5, 'liso', NEGRO);
  ventana('frente', 10.5, 11.5, 0.1, 2.5, 0.15, {vidrio: VOSC, marco: 0x17191a, nx: 2});
  caja(11.7, 12, 0, 2.6, 0.0, 0.15, 'concreto', 0x77736c);

  // ---------- PROJECTING RED SECOND FLOOR ----------
  const F = -0.9;
  bajo(0, 12, F, 1.5, 2.6, 'liso', 0x3a2222);
  caja(0, 12, 2.6, 3.8, F, 0.3, 'liso', ROJO);
  caja(0, 12, 5.7, 6.4, F, 0.3, 'liso', ROJO);
  caja(0, 0.95, 3.8, 5.7, F, 0.3, 'liso', ROJO);
  caja(11.0, 12, 3.8, 5.7, F, 0.3, 'liso', ROJO);
  caja(0.95, 11.0, 3.8, 5.7, -0.7, 0.3, 'liso', 0x1d1f20);
  bajo(0.95, 11.0, F, -0.7, 5.7, 'liso', ROJO2);
  // panel joints
  for (const x of [3.2, 6.3, 9.2]) {
    pano('frente', x, x + 0.02, 2.6, 3.8, F - 0.006, 'liso', ROJO2);
    pano('frente', x, x + 0.02, 5.7, 6.4, F - 0.006, 'liso', ROJO2);
  }
  // sliding windows: [x0, x1, dark open bay?]
  const hojas = [[0.95, 1.32, 0], [1.32, 3.1, 0], [3.1, 3.92, 0], [3.92, 5.6, 1], [5.6, 6.48, 0],
                 [6.48, 7.38, 0], [7.38, 9.0, 1], [9.0, 9.95, 0], [9.95, 11.0, 1]];
  for (const [a, b, osc] of hojas) {
    ventana('frente', a, b, 3.8, 5.3, -0.7, {
      vidrio: osc ? 0x1a1c1e : 0x5b686d, marco: osc ? 0x55595b : ALU, grosor: 0.06, saliente: 0.07
    });
  }
  // dark louvres above the glazing
  for (let i = 0; i < 3; i++) {
    caja(0.95, 11.0, 5.35 + i * 0.12, 5.41 + i * 0.12, -0.8, -0.7, 'metal', 0x55585a);
  }
  for (const x of [3.5, 6.48, 9.6]) caja(x - 0.04, x + 0.04, 3.8, 5.7, -0.82, -0.7, 'metal', 0x8b8f90);
  aviso('frente', 1.45, 2.3, 4.05, 5.12, -0.79, 'SE ARRIENDA APARTAESTUDIO', {fondo: 0xe6d51f, tinta: 0xb02a1c});
  aviso('frente', 10.08, 10.9, 4.2, 5.15, -0.79, 'DOMICILIOS 322', {fondo: 0x1b1c1e, tinta: 0xe8e8e8});

  // corrugated sheet flashing over the red box
  inclinado(0, 12, 6.42, -1.02, 6.62, 0.05, 'metal', 0x9b9a94);
  bajo(0, 12, -1.02, F, 6.4, 'metal', 0x6d6c68);
  for (let i = 0; i < 60; i++) {
    caja(i * 0.2, i * 0.2 + 0.11, 6.37, 6.45, -1.04, F, 'metal', 0xaaa9a2);
  }

  // signs
  aviso('frente', 0.05, 4.65, 5.98, 6.33, F - 0.02, 'APARTAMENTOS - HABITACIONES INDEPENDIENTES', {fondo: 0xe0c928, tinta: 0x27231a});
  aviso('frente', 0.05, 4.65, 5.74, 5.98, F - 0.02, '313 493 11 08   305 294 2319   322 901 79 43', {fondo: 0xe0c928, tinta: 0x27231a});
  caja(3.95, 5.75, 2.85, 3.55, F - 0.03, F, 'liso', 0x121212);
  ovalo(4.85, 3.2, 1.05, 0.6, F - 0.04, 12, 0x101011);
  aviso('frente', 4.4, 5.3, 3.42, 3.6, F - 0.055, 'RESTAURANTE', {fondo: 0x101011, tinta: 0xe5e5e5});
  aviso('frente', 4.02, 5.68, 3.04, 3.42, F - 0.055, 'MANA N.A', {fondo: 0x101011, tinta: 0xffffff});
  aviso('frente', 4.45, 5.25, 2.83, 3.02, F - 0.055, 'EVENTOS', {fondo: 0x101011, tinta: 0xe5e5e5});
  aviso('frente', 7.1, 9.0, 3.1, 3.68, F - 0.02, 'ROYAL', {fondo: ROJO, tinta: 0xffffff});
  aviso('frente', 10.0, 11.8, 3.1, 3.68, F - 0.02, 'RANGER', {fondo: ROJO, tinta: 0xffffff});
  aviso('frente', 7.2, 9.0, 2.78, 3.05, F - 0.02, 'RESTAURANTE', {fondo: ROJO, tinta: 0xe0b9a8});
  aviso('frente', 10.0, 11.7, 2.78, 3.05, F - 0.02, 'DOMICILIOS', {fondo: ROJO, tinta: 0xe8d9a0});
  // crown logo
  caja(9.16, 9.84, 2.8, 2.98, F - 0.05, F, 'liso', 0xe9e4d6);
  pano('frente', 9.2, 9.8, 2.86, 2.92, F - 0.056, 'liso', 0xb08a3a);
  for (let i = 0; i < 5; i++) {
    const c = 9.5 + (i - 2) * 0.15, t = 9.5 + (i - 2) * 0.21, h = i === 2 ? 3.62 : 3.52;
    cuad([c - 0.08, 2.98, F - 0.04], [c + 0.08, 2.98, F - 0.04], [t + 0.03, h, F - 0.04], [t - 0.03, h, F - 0.04], 'liso', 0xe9e4d6);
    ovalo(t, h + 0.03, 0.06, 0.06, F - 0.045, 4, 0xf6f2e6);
  }
  // round logo at the right end
  caja(11.3, 11.8, 4.4, 4.9, F - 0.06, F, 'metal', 0xd8d8d8);
  ovalo(11.55, 4.65, 0.44, 0.48, F - 0.07, 12, 0xf1f1f1);
  ovalo(11.55, 4.65, 0.38, 0.42, F - 0.08, 12, 0x34508f);
  ovalo(11.55, 4.65, 0.34, 0.38, F - 0.09, 12, 0xf1f1f1);
  aviso('frente', 11.27, 11.83, 4.53, 4.78, F - 0.1, 'ROYAL', {fondo: 0xf1f1f1, tinta: 0xb5161b});

  // ---------- BRICK FLOORS 3 AND 4 ----------
  const pilas = [[0, 0.7], [3.6, 4.85], [7.05, 8.25], [11.0, 12]];
  for (const [a, b] of pilas) {
    caja(a, b, 6.4, 8.55, 0, 0.3, 'ladrillo', LADR);
    caja(a, b, 8.95, 11.15, 0, 0.3, 'ladrillo', LADR);
  }
  caja(0, 12, 8.55, 8.95, -0.05, 0.3, 'liso', NEGRO);
  bajo(0, 12, -0.05, 0.3, 8.55, 'liso', NEGRO);
  const vanos = [[0.7, 3.6], [4.85, 7.05], [8.25, 11.0]];
  vanos.forEach(([a, b], k) => {
    caja(a, b, 6.4, 6.85, 0.04, 0.3, 'liso', NEGRO);
    caja(a, b, 8.95, 9.6, 0.02, 0.3, 'concreto', GRAFITO);
    caja(a, b, 9.56, 9.62, -0.03, 0.3, 'concreto', 0x4a4d4f);
    if (k === 1) {
      const m = (a + b) / 2;
      caja(m - 0.14, m + 0.14, 6.85, 8.55, 0.06, 0.3, 'liso', NEGRO);
      caja(m - 0.08, m + 0.08, 9.6, 11.15, 0.1, 0.3, 'liso', 0x6d5b45);
      ventana('frente', a, m - 0.14, 6.85, 8.55, 0.24, {vidrio: VID, marco: 0x1c1e20});
      ventana('frente', m + 0.14, b, 6.85, 8.55, 0.24, {vidrio: VOSC, marco: 0x1c1e20});
      caja(a, m - 0.14, 8.05, 8.1, 0.16, 0.26, 'metal', 0x1c1e20);
      ventana('frente', a, m - 0.08, 9.62, 11.15, 0.24, {vidrio: 0x66716f, marco: 0x1c1e20});
      ventana('frente', m + 0.08, b, 9.62, 11.15, 0.24, {vidrio: VOSC, marco: 0x1c1e20});
    } else {
      const c = a + 0.5, d = b - 0.8;
      ventana('frente', a, c, 6.85, 8.55, 0.24, {vidrio: VID, marco: 0x2a2523});
      ventana('frente', c, b, 6.85, 8.55, 0.24, {vidrio: 0x5a4c3c, marco: 0x2a2523});
      ventana('frente', a, c, 9.62, 11.15, 0.24, {vidrio: VOSC, marco: 0x1c1e20});
      ventana('frente', c, d, 9.62, 11.15, 0.24, {vidrio: 0x7b6c50, marco: 0x1c1e20});
      ventana('frente', d, b, 9.62, 11.15, 0.24, {vidrio: VOSC, marco: 0x1c1e20});
    }
  });

  // stepped concrete cornice
  bajo(0, 12, -0.2, 0.3, 11.15, 'concreto', 0x55524c);
  caja(0, 12, 11.15, 11.4, -0.2, 0.3, 'concreto', 0x5f5c55);
  bajo(0, 12, -0.4, -0.2, 11.4, 'concreto', 0x66625b);
  caja(0, 12, 11.4, 11.75, -0.4, 0.3, 'concreto', CONC);

  // ---------- SET-BACK TOP STOREY ----------
  caja(0, 12, 11.75, 13.6, 1.5, 18, 'liso', BLANCO);
  caja(3.4, 7.1, 11.75, 13.6, 0.2, 1.5, 'liso', BLANCO);
  ventana('frente', 5.45, 6.9, 12.55, 13.5, 0.2, {vidrio: VOSC, marco: 0x24211f, nx: 4, ny: 2});
  for (const [a, b, n] of [[0, 3.4, 6], [7.1, 12, 8]]) {
    // terrace parapet of blue panes in a timber frame
    caja(a, b, 11.75, 12.35, 0.02, 0.08, 'liso', OCRE);
    ventana('frente', a, b, 11.75, 12.35, 0.02, {vidrio: AZUL, marco: OCRE, grosor: 0.06, nx: n});
    caja(a, b, 12.35, 12.42, -0.05, 0.12, 'liso', OCRE);
    const m = Math.round(n / 2), w = (b - a - 0.2) / m;
    for (let i = 0; i < m; i++) {
      ventana('frente', a + 0.1 + i * w, a + 0.1 + (i + 1) * w, 11.95, 13.5, 1.5, {
        vidrio: i % 3 === 1 ? 0x35549a : (i % 3 === 2 ? 0x8d9897 : VID), marco: OCRE, ny: 2
      });
    }
  }
  for (const x of [0.02, 11.88]) caja(x, x + 0.1, 11.75, 13.6, 0.1, 0.2, 'liso', 0x6d5b45);

  // ---------- ROOF ----------
  bajo(0, 12, -0.1, 18.2, 13.6, 'liso', 0x3a3632);
  caja(0, 12, 13.6, 13.75, -0.1, 18.2, 'metal', 0x34373a);
  inclinado(0, 12, 13.76, -0.1, 14.7, 9, 'metal', 0x6d6963);
  cuad([0, 14.7, 9], [12, 14.7, 9], [12, 13.76, 18.2], [0, 13.76, 18.2], 'metal', 0x6d6963);
  for (const x of [0, 12]) {
    cuad([x, 13.75, -0.1], [x, 13.75, 9], [x, 14.7, 9], [x, 13.76, -0.1], 'liso', MURO);
    cuad([x, 13.75, 18.2], [x, 13.75, 9], [x, 14.7, 9], [x, 13.76, 18.2], 'liso', MURO);
  }
  for (let i = 0; i < 40; i++) {
    caja(i * 0.3, i * 0.3 + 0.15, 13.72, 13.79, -0.14, -0.08, 'metal', 0x55575a);
  }

  // ---------- SIDES: party walls with exposed slab lines ----------
  for (const y of [6.3, 8.6, 11.4]) {
    pano('izq', 0.3, 18, y, y + 0.25, 0, 'concreto', 0x7f7a71);
    pano('der', 0.3, 18, y, y + 0.25, 12, 'concreto', 0x7f7a71);
  }

  // ---------- BACK ----------
  for (const [y0, y1] of [[7.2, 8.5], [9.8, 11.1], [12.2, 13.3]]) {
    rejilla(0.8, 11.2, y0, y1, 4, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, 18, {vidrio: VID, marco: 0x4a4d4f, nx: 2});
    }, {margenX: 0.5, margenY: 0});
  }
  rejilla(0.8, 11.2, 3.9, 5.3, 4, 1, (a0, a1, b0, b1) => {
    ventana('fondo', a0, a1, b0, b1, 24.52, {vidrio: VID, marco: 0x4a4d4f, nx: 2, saliente: 0.05});
    pano('fondo', a0, a1, b0, b1, 24.6, 'vidrio', VID);
  }, {margenX: 0.5, margenY: 0});
  pano('fondo', 5.4, 6.5, 0, 2.2, 24.6, 'metal', 0x4b4e50);
}
