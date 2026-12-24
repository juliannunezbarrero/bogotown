export const medidas = { ancho: 15.4, fondo: 22.9, alto: 12.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xc6c4b7, CREMA = 0xcfc8b4, BANDA = 0x85775f, AZUL = 0x2f6687, BLANCO = 0xe4e4de;
  const VID = 0x75858c, OSC = 0x2a2d2c, VERDE = 0x12634a, GRIS = 0x8d8b84, CAFE = 0x6d5a49;
  const X0 = 0.15, X1 = 15.2, ZF = 0.3;
  const pisos = [3.4, 6.25, 9.1];
  const H = 2.85, ROOF = 12.0;

  // ---------- Massing ----------
  caja(8.0, X1, 0, 3.4, ZF, 8.6, 'liso', CREMA);
  caja(X0, 8.0, 0, 3.4, 1.5, 8.6, 'liso', 0x575249);
  caja(X0, X1, 3.4, ROOF, ZF, 8.6, 'concreto', MURO);
  caja(X0, 12.6, 0, ROOF, 8.6, 12.55, 'concreto', MURO);
  caja(X0, X1, 0, ROOF, 12.55, 18.72, 'concreto', MURO);
  caja(X0, 7.35, 0, ROOF, 18.72, 19.3, 'concreto', MURO);
  caja(0.8, 7.3, 0, 6.25, 19.3, 22.7, 'concreto', MURO);
  // soffit over the recessed restaurant front
  cuad([X0, 3.39, 0.06], [8.0, 3.39, 0.06], [8.0, 3.39, 1.5], [X0, 3.39, 1.5], 'liso', 0x8a8374);

  // ---------- Brown slab bands and cornice, all round ----------
  const anillo = (y0, y1, e) => {
    caja(X0 - e, X1 + e * 0.6, y0, y1, 0.05, 8.62, 'concreto', BANDA);
    caja(X0 - e, 12.65, y0, y1, 8.62, 12.6, 'concreto', BANDA);
    caja(X0 - e, X1 + e * 0.6, y0, y1, 12.6, 18.76, 'concreto', BANDA);
    caja(X0 - e, 7.4, y0, y1, 18.76, 19.35, 'concreto', BANDA);
  };
  for (const y of pisos) anillo(y, y + 0.3, 0.1);
  anillo(11.72, ROOF, 0.12);

  // Roof surfaces
  const RT = 0x77756f;
  techo(0.2, 15.1, 0.2, 8.6, 12.02, 'concreto', RT);
  techo(0.2, 12.5, 8.6, 12.6, 12.02, 'concreto', RT);
  techo(0.2, 15.1, 12.6, 18.6, 12.02, 'concreto', RT);
  techo(0.2, 7.3, 18.6, 19.2, 12.02, 'concreto', RT);
  techo(0.9, 7.2, 19.4, 22.6, 6.27, 'concreto', RT);

  // Parapets
  const pret = (a, b, c, d) => caja(a, b, 11.98, 12.3, c, d, 'concreto', 0x776a55);
  pret(0.03, 15.27, 0.05, 0.27);
  pret(0.03, 0.25, 0.27, 19.35);
  pret(15.05, 15.27, 0.27, 8.62);
  pret(12.65, 15.05, 8.42, 8.62);
  pret(12.45, 12.65, 8.42, 12.8);
  pret(12.65, 15.05, 12.6, 12.8);
  pret(15.05, 15.27, 12.6, 18.76);
  pret(7.4, 15.05, 18.56, 18.76);
  pret(7.2, 7.4, 18.56, 19.35);
  pret(0.25, 7.2, 19.15, 19.35);
  // roof hatch
  caja(8.6, 10.0, 11.98, 12.28, 9.5, 10.9, 'metal', 0x9a9b98);

  // Low rear wing parapet
  caja(0.75, 0.95, 6.2, 6.55, 19.3, 22.75, 'concreto', BANDA);
  caja(7.15, 7.35, 6.2, 6.55, 19.3, 22.75, 'concreto', BANDA);
  caja(0.95, 7.15, 6.2, 6.55, 22.55, 22.75, 'concreto', BANDA);

  // ---------- Main facade, upper floors ----------
  // window strip with blue spandrel and white vertical mullions
  const franja = (a0, a1, y, n) => {
    pano('frente', a0, a1, y + 0.3, y + 1.0, ZF - 0.03, 'liso', AZUL);
    caja(a0 - 0.05, a1 + 0.05, y + 0.96, y + 1.04, 0.16, ZF, 'liso', BLANCO);
    ventana('frente', a0, a1, y + 1.04, y + 2.6, ZF, {vidrio: VID, marco: BLANCO, grosor: 0.08, saliente: 0.07, nx: n, ny: 1});
    // upper transom
    caja(a0, a1, y + 2.18, y + 2.23, 0.22, ZF, 'liso', BLANCO);
    // pale curtains behind some panes, expressed as lighter glass
    const w = (a1 - a0) / n;
    for (let i = 0; i < n; i++) {
      if ((i + Math.round(y)) % 3 === 0)
        pano('frente', a0 + i * w + 0.09, a0 + (i + 1) * w - 0.09, y + 1.14, y + 2.16, ZF - 0.04, 'vidrio', 0xaeb7b6);
    }
  };
  for (let f = 0; f < 3; f++) {
    const y = pisos[f];
    franja(0.4, 4.7, y, 4);
    franja(11.7, 15.0, y, f === 2 ? 4 : 3);
    if (f === 0) {
      // first upper floor: narrow dark window and smaller divided window on a cream wall
      pano('frente', 5.4, 10.6, y + 0.3, y + 2.65, ZF - 0.02, 'liso', CREMA);
      ventana('frente', 5.6, 7.55, y + 1.0, y + 2.6, ZF - 0.03, {vidrio: 0x3a4345, marco: BLANCO, nx: 2, ny: 1});
      ventana('frente', 7.85, 10.5, y + 1.35, y + 2.6, ZF - 0.03, {vidrio: VID, marco: BLANCO, nx: 4, ny: 2});
      caja(7.8, 10.55, y + 1.27, y + 1.35, 0.15, ZF, 'concreto', BANDA);
    } else {
      franja(5.5, 10.5, y, 5);
    }
    // panel joints in the blank bays
    pano('frente', 5.08, 5.11, y + 0.3, y + H, ZF - 0.02, 'liso', 0x99978c);
    pano('frente', 11.08, 11.11, y + 0.3, y + H, ZF - 0.02, 'liso', 0x99978c);
  }
  // end piers
  caja(X0, 0.3, 3.4, ROOF, 0.1, ZF, 'concreto', 0xaaa28e);
  caja(15.05, X1, 3.4, ROOF, 0.1, ZF, 'concreto', 0xaaa28e);

  // ---------- Ground floor: Macoly shop ----------
  caja(8.0, 8.35, 0, 3.4, 0.1, ZF, 'concreto', CAFE);
  pano('frente', 8.35, 13.6, 0, 3.4, ZF - 0.02, 'liso', 0x0f4a38);
  // open white door leaf, dark entrance, second leaf
  ventana('frente', 8.45, 9.5, 0.05, 2.5, ZF - 0.03, {vidrio: 0x56625f, marco: BLANCO, grosor: 0.1});
  pano('frente', 8.72, 9.22, 1.25, 2.0, ZF - 0.06, 'liso', 0xd99a2b);
  pano('frente', 8.78, 9.16, 1.5, 1.72, ZF - 0.07, 'liso', 0x3c6da0);
  pano('frente', 9.55, 10.65, 0.05, 2.5, ZF - 0.04, 'vidrio', OSC);
  ventana('frente', 9.6, 10.15, 0.05, 2.45, ZF - 0.05, {vidrio: 0x6d7774, marco: 0xc9ccc8, grosor: 0.05});
  caja(10.68, 10.86, 0, 2.7, 0.12, ZF, 'liso', VERDE);
  // display window on white plinth
  caja(10.86, 13.55, 0, 0.5, 0.08, ZF, 'liso', BLANCO);
  ventana('frente', 10.9, 13.5, 0.5, 2.55, ZF - 0.03, {vidrio: 0x47504f, marco: BLANCO, grosor: 0.08, nx: 4, ny: 2});
  // merchandise colours along the bottom of the display
  const bolsos = [0x8d3440, 0x2f4d70, 0xb99663, 0x54345f, 0x39393b, 0xa8553b, 0x347064, 0xb7a9a0];
  for (let i = 0; i < 8; i++) {
    const a = 11.02 + i * 0.3;
    pano('frente', a, a + 0.21, 0.6, 0.84 + (i % 3) * 0.07, ZF - 0.05, 'liso', bolsos[i]);
  }
  // roller shutter with graffiti
  caja(13.55, 13.7, 0, 3.4, 0.12, ZF, 'concreto', CAFE);
  pano('frente', 13.7, 15.05, 0, 2.75, ZF - 0.03, 'metal', 0xa99a81);
  for (let i = 1; i < 16; i++)
    pano('frente', 13.7, 15.05, i * 0.17, i * 0.17 + 0.025, ZF - 0.04, 'metal', 0x80735f);
  caja(15.05, X1, 0, 3.4, 0.12, ZF, 'concreto', CAFE);
  caja(13.7, 15.05, 2.75, 3.4, 0.14, ZF, 'concreto', BANDA);
  const trazo = (xa, ya, xb, yb) => cuad([xa, ya, 0.245], [xb, yb, 0.245], [xb + 0.045, yb + 0.03, 0.245], [xa + 0.045, ya + 0.03, 0.245], 'liso', 0x25252a);
  const graf = [
    [13.85, 0.55, 14.1, 1.15], [14.1, 1.15, 14.4, 0.95], [14.4, 0.95, 14.2, 0.5], [14.2, 0.5, 14.7, 0.7],
    [14.7, 0.7, 14.85, 0.25], [13.85, 1.55, 14.0, 1.85], [14.0, 1.85, 14.15, 1.5], [14.25, 1.5, 14.3, 1.85],
    [14.3, 1.85, 14.55, 1.7], [14.6, 1.45, 14.75, 1.85], [13.9, 2.2, 14.1, 2.5], [14.1, 2.5, 14.25, 2.15],
    [14.4, 2.2, 14.55, 2.55], [14.55, 2.55, 14.85, 2.3]
  ];
  for (const g of graf) trazo(g[0], g[1], g[2], g[3]);

  // Projecting green sign box
  caja(8.0, 14.1, 2.75, 3.62, -0.45, ZF, 'liso', VERDE);
  cuad([8.0, 2.74, -0.45], [14.1, 2.74, -0.45], [14.1, 2.74, ZF], [8.0, 2.74, ZF], 'liso', 0x0c3f30);
  aviso('frente', 8.15, 9.95, 3.05, 3.32, -0.47, 'BOLSOS Y ACCESORIOS', {fondo: VERDE, tinta: 0xe8eee8});
  aviso('frente', 12.1, 13.95, 3.05, 3.32, -0.47, 'BOLSOS Y ACCESORIOS', {fondo: VERDE, tinta: 0xe8eee8});
  const ovalo = (cx, cy, rx, ry, z, col) => {
    const n = 16, p = [];
    for (let i = 0; i <= n; i++) {
      const t = i / n * Math.PI * 2, c = Math.cos(t), s = Math.sin(t);
      p.push([cx + (c >= 0 ? 1 : -1) * Math.pow(Math.abs(c), 0.6) * rx, cy + (s >= 0 ? 1 : -1) * Math.pow(Math.abs(s), 0.8) * ry, z]);
    }
    for (let i = 0; i < n; i += 2) cuad([cx, cy, z], p[i], p[i + 1], p[i + 2], 'liso', col);
  };
  ovalo(11.03, 3.185, 0.95, 0.39, -0.47, 0xf2f4f0);
  ovalo(11.03, 3.185, 0.89, 0.335, -0.485, VERDE);
  aviso('frente', 10.36, 11.7, 3.0, 3.37, -0.5, 'MACOLY', {fondo: VERDE, tinta: 0xffffff});

  // ---------- Ground floor: recessed corner restaurant ----------
  for (const x of [X0, 3.9, 7.6]) caja(x, x + 0.35, 0, 3.4, 0.15, 0.5, 'concreto', CAFE);
  rejilla(0.5, 6.6, 0.1, 2.7, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 1.5, {vidrio: 0x343b39, marco: 0x292826, nx: 2, ny: 1});
  }, {margenX: 0.08, margenY: 0.05});
  pano('frente', 6.75, 7.75, 0, 2.4, 1.47, 'liso', 0x30302c);
  baranda('frente', 0.5, 3.9, 0, 0.3, {alto: 0.95, color: 0x292a28, cada: 0.2});
  // taupe canvas awning over the terrace
  const TOLDO = 0x958b7b;
  for (let i = 0; i < 3; i++) {
    const a = 0.1 + i * 2.5, b = a + 2.5;
    cuad([a, 3.32, 0.3], [b, 3.32, 0.3], [b, 2.72, -1.35], [a, 2.72, -1.35], 'liso', i % 2 ? 0x9f9585 : TOLDO);
    cuad([a, 2.72, -1.35], [b, 2.72, -1.35], [b, 2.48, -1.35], [a, 2.48, -1.35], 'liso', 0x7c7364);
    caja(a, a + 0.05, 2.68, 2.74, -1.35, 0.3, 'metal', 0x4a4843);
  }
  for (const x of [0.1, 7.6])
    cuad([x, 3.32, 0.3], [x, 2.72, -1.35], [x, 2.48, -1.35], [x, 2.6, 0.3], 'liso', 0x857b6c);
  for (const x of [0.12, 3.85, 7.52]) caja(x, x + 0.06, 0, 2.72, -1.34, -1.28, 'metal', 0x35352f);

  // ---------- Left facade ----------
  // front 4 m blank panel, then ribbon windows with blue spandrels
  const tramos = [[4.3, 9.3, 5], [11.3, 16.3, 5]];
  for (const y of pisos) {
    for (const t of tramos) {
      pano('izq', t[0], t[1], y + 0.3, y + 1.0, X0 - 0.02, 'liso', AZUL);
      ventana('izq', t[0], t[1], y + 1.0, y + 2.6, X0, {vidrio: VID, marco: BLANCO, grosor: 0.08, nx: t[2], ny: 2});
    }
    for (const z of [2.2, 10.3, 17.8])
      pano('izq', z, z + 0.03, y + 0.3, y + H, X0 - 0.015, 'liso', 0x99978c);
  }
  pano('izq', 1.5, 9.5, 2.55, 3.38, X0 - 0.03, 'liso', TOLDO);
  rejilla(1.8, 9.2, 0.7, 2.5, 4, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0, y1, X0, {vidrio: 0x3b4341, marco: 0x34322e, nx: 2, ny: 1});
  }, {margenX: 0.1, margenY: 0.03});
  pano('izq', 10.4, 13.4, 0, 2.6, X0 - 0.02, 'metal', 0xc9c9c2);
  for (let i = 1; i < 10; i++)
    pano('izq', 10.4 + i * 0.3, 10.43 + i * 0.3, 0, 2.6, X0 - 0.035, 'metal', 0x92928c);
  ventana('izq', 14.4, 16.6, 1.1, 2.5, X0, {vidrio: VID, marco: BLANCO, nx: 3, ny: 1});

  // ---------- Light well on the right (party walls elsewhere stay blank) ----------
  for (const y of pisos)
    ventana('der', 9.4, 11.8, y + 1.05, y + 2.5, 12.6, {vidrio: VID, marco: BLANCO, nx: 3, ny: 1});

  // ---------- Back ----------
  for (const y of pisos) {
    ventana('fondo', 8.2, 11.0, y + 1.05, y + 2.5, 18.72, {vidrio: VID, marco: BLANCO, saliente: 0.04, nx: 3, ny: 1});
    ventana('fondo', 12.0, 14.6, y + 1.05, y + 2.5, 18.72, {vidrio: VID, marco: BLANCO, saliente: 0.04, nx: 3, ny: 1});
    if (y > 6) ventana('fondo', 1.2, 6.4, y + 1.05, y + 2.5, 19.3, {vidrio: VID, marco: BLANCO, nx: 5, ny: 1});
  }
  ventana('fondo', 1.5, 3.8, 4.0, 5.4, 22.7, {vidrio: VID, marco: BLANCO, nx: 2, ny: 1});
  ventana('fondo', 4.5, 6.8, 4.0, 5.4, 22.7, {vidrio: VID, marco: BLANCO, nx: 2, ny: 1});
  ventana('fondo', 1.5, 3.8, 1.0, 2.4, 22.7, {vidrio: VID, marco: BLANCO, nx: 2, ny: 1});
  pano('fondo', 4.9, 5.9, 0, 2.2, 22.72, 'metal', GRIS);
  pano('fondo', 9.0, 10.0, 0, 2.2, 18.74, 'metal', GRIS);
}
