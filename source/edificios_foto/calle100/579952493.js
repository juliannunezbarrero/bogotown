export const medidas = { ancho: 20.5, fondo: 18.6, alto: 21.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NAR = 0xe2592a, GRIS = 0x9b9ea2, JUNTA = 0x85898e, AZUL = 0x6d7384, PIEDRA = 0x8f8b84;
  const BLANCO = 0xe6e7e8, OSC = 0x2b2e33, VID = 0x39424a, MARCO = 0x4a4d52, CONC = 0x9a9891;
  const X0 = 0.15, X1 = 20.5, Z1 = 18.45, XG = 6.7;

  // ---------- main volumes ----------
  caja(X0, X1, 0, 7.2, 0.9, Z1, 'liso', CONC);
  caja(X0, XG, 0, 7.8, 0, 0.9, 'metal', GRIS);
  caja(XG, 14.9, 0, 7.8, 0, 0.9, 'liso', NAR);
  caja(14.9, 19.1, 3.2, 7.8, 0, 0.9, 'liso', NAR);
  caja(19.1, X1, 0, 7.8, 0, 0.9, 'liso', NAR);

  // parapets with orange band
  caja(X0 - 0.05, X1, 7.8, 8.4, -0.05, 0.3, 'liso', NAR);
  caja(X0, X0 + 0.25, 7.2, 7.8, 0.9, Z1, 'metal', GRIS);
  caja(X0 - 0.05, X0 + 0.25, 7.8, 8.4, 0.3, 12, 'liso', NAR);
  caja(X0, X0 + 0.25, 7.8, 8.5, 12, Z1, 'metal', GRIS);
  caja(X0 - 0.05, X0 + 0.25, 8.5, 9.1, 12, Z1, 'liso', NAR);
  caja(X1 - 0.25, X1, 7.2, 8.4, 0.3, Z1, 'liso', NAR);
  caja(X0 + 0.25, X1 - 0.25, 7.2, 8.4, Z1 - 0.25, Z1, 'liso', CONC);

  // low gabled metal roof behind the parapets
  const RI = 13.5;
  cuad([X0 + 0.25, 7.3, 0.3], [RI, 8.05, 0.3], [RI, 8.05, Z1 - 0.25], [X0 + 0.25, 7.3, Z1 - 0.25], 'metal', 0x8b8f92);
  cuad([RI, 8.05, 0.3], [X1 - 0.25, 7.3, 0.3], [X1 - 0.25, 7.3, Z1 - 0.25], [RI, 8.05, Z1 - 0.25], 'metal', 0x94989b);
  caja(RI - 0.15, RI + 0.15, 7.95, 8.12, 0.3, Z1 - 0.25, 'metal', 0x7c8083);

  // ---------- standing seam cladding ----------
  pano('izq', 0, Z1, 0, 7.8, X0 - 0.01, 'metal', GRIS);
  pano('izq', 12, Z1, 7.8, 8.5, X0 - 0.01, 'metal', GRIS);
  for (let i = 0; i <= 11; i++) {
    const x = X0 + 0.02 + i * 0.585;
    if (x > 1.95 && x < 5.15) {
      caja(x, x + 0.05, 3.42, 7.8, -0.05, 0, 'metal', JUNTA);
    } else {
      caja(x, x + 0.05, 1.15, 7.8, -0.05, 0, 'metal', JUNTA);
    }
  }
  for (let i = 0; i <= 30; i++) {
    const z = 0.05 + i * 0.6;
    const y0 = z > 15.7 ? 3.1 : (z > 14.1 && z < 15.3 ? 2.4 : 0.9);
    caja(X0 - 0.07, X0, y0, z > 12 ? 8.5 : 7.8, z, z + 0.05, 'metal', JUNTA);
  }

  // ---------- split-face stone base ----------
  caja(X0 - 0.08, 14.75, 0, 1.12, -0.1, 0, 'ladrillo', PIEDRA);
  caja(19.25, X1, 0, 1.12, -0.1, 0, 'ladrillo', PIEDRA);
  caja(X0 - 0.09, 14.75, 1.12, 1.18, -0.13, 0, 'concreto', 0xa5a19a);
  caja(19.25, X1, 1.12, 1.18, -0.13, 0, 'concreto', 0xa5a19a);
  caja(X0 - 0.1, X0, 0, 0.9, 0, 14, 'ladrillo', PIEDRA);

  // ---------- shop windows ----------
  ventana('frente', 2.0, 5.15, 1.18, 3.32, 0, {vidrio: VID, marco: MARCO, nx: 3, ny: 1, grosor: 0.08});
  ventana('frente', 8.3, 10.4, 1.18, 3.22, 0, {vidrio: VID, marco: MARCO, nx: 2, ny: 1, grosor: 0.08});
  ventana('frente', 11.8, 13.9, 1.18, 3.22, 0, {vidrio: VID, marco: MARCO, nx: 2, ny: 1, grosor: 0.08});
  caja(1.95, 5.2, 3.32, 3.42, -0.12, 0, 'metal', 0xb3b6b8);
  caja(8.25, 10.45, 3.22, 3.3, -0.1, 0, 'metal', MARCO);
  caja(11.75, 13.95, 3.22, 3.3, -0.1, 0, 'metal', MARCO);
  // posters on the glass
  const cartel = (a, b, y0, y1, fondo, c1, c2) => {
    caja(a, b, y0, y1, -0.07, 0, 'liso', fondo);
    pano('frente', a + 0.06, b - 0.06, y0 + (y1 - y0) * 0.55, y1 - 0.08, -0.08, 'liso', c1);
    pano('frente', a + 0.06, b - 0.06, y0 + 0.08, y0 + (y1 - y0) * 0.45, -0.08, 'liso', c2);
  };
  cartel(3.22, 3.88, 1.35, 2.4, 0xe8ecee, 0x5b8fb5, 0xd9c9a0);
  cartel(4.28, 5.0, 1.35, 2.4, 0xe8f0f2, 0x57a9c6, 0xe08a4a);
  cartel(9.62, 10.28, 1.45, 2.5, 0xe9e27a, 0x8dbb52, 0xf0efe6);
  cartel(11.98, 12.72, 1.35, 2.45, 0x2a49b0, 0x3f66d6, 0x2038a0);
  aviso('frente', 12.04, 12.66, 1.95, 2.35, -0.09, 'ARA', {fondo: 0x2a49b0, tinta: 0xffffff});

  // ---------- recessed entrance ----------
  caja(14.9, 19.1, 0, 0.06, 0, 0.9, 'concreto', 0x86837d);
  ventana('frente', 16.15, 18.0, 0.06, 3.1, 0.9, {vidrio: 0x252b30, marco: OSC, nx: 2, ny: 1});
  caja(14.9, 16.1, 0.06, 3.15, 0.3, 0.42, 'liso', 0x2f8f74);
  pano('frente', 15.0, 16.0, 1.3, 2.2, 0.29, 'liso', 0xc98a5c);
  pano('frente', 15.0, 16.0, 0.5, 1.25, 0.29, 'liso', 0x3c7fae);
  aviso('frente', 15.0, 16.0, 2.4, 2.95, 0.28, 'AHORREMOS', {fondo: 0x2f8f74, tinta: 0xf3e96a});
  caja(18.05, 19.1, 0.06, 3.15, 0.3, 0.42, 'liso', 0x3fa79a);
  aviso('frente', 18.12, 19.03, 1.9, 2.6, 0.28, 'En ara', {fondo: 0x3fa79a, tinta: 0xffffff});
  aviso('frente', 18.12, 19.03, 0.9, 1.8, 0.28, 'SÍ', {fondo: 0x3fa79a, tinta: 0xffffff});
  caja(16.05, 16.13, 0, 3.2, 0.2, 0.9, 'metal', OSC);
  caja(18.0, 18.08, 0, 3.2, 0.2, 0.9, 'metal', OSC);
  caja(14.9, 19.1, 3.05, 3.2, 0.02, 0.35, 'metal', MARCO);

  // awning
  const TOL = 0xb9a48c;
  cuad([14.7, 3.32, -1.15], [19.35, 3.32, -1.15], [19.35, 3.72, 0], [14.7, 3.72, 0], 'liso', TOL);
  caja(14.7, 19.35, 3.2, 3.33, -1.18, -1.13, 'liso', 0x9c8872);
  for (const x of [14.7, 17.0, 19.31]) {
    cuad([x, 3.2, -1.15], [x, 3.32, -1.15], [x, 3.72, 0], [x, 3.55, 0], 'metal', 0x77716a);
  }

  // ---------- gabled blue-grey portal ----------
  const ZP = -0.8;
  const viga = (a, b0, t0, b, b1, t1) => {
    cuad([a, b0, ZP], [b, b1, ZP], [b, t1, ZP], [a, t0, ZP], 'liso', AZUL);
    cuad([a, b0, ZP], [b, b1, ZP], [b, b1, 0], [a, b0, 0], 'liso', 0x5b6070);
    cuad([a, t0, ZP], [b, t1, ZP], [b, t1, 0], [a, t0, 0], 'metal', 0xb9bcc0);
    // light metal flashing along the top edge
    cuad([a, t0 - 0.07, ZP - 0.02], [b, t1 - 0.07, ZP - 0.02], [b, t1 + 0.02, ZP - 0.02], [a, t0 + 0.02, ZP - 0.02], 'metal', 0xc6c9cc);
  };
  viga(6.5, 6.75, 7.33, 12.6, 7.4, 8.0);
  viga(12.6, 7.4, 8.0, 14.4, 7.4, 8.0);
  viga(14.4, 7.4, 8.0, 20.5, 6.75, 7.33);
  caja(6.5, 7.35, 4.8, 6.86, ZP, 0, 'liso', AZUL);
  caja(19.8, 20.5, 4.8, 6.84, ZP, 0, 'liso', AZUL);
  cuad([6.5, 6.7, ZP], [6.5, 6.7, 0], [6.5, 7.33, 0], [6.5, 7.33, ZP], 'liso', AZUL);
  cuad([20.5, 6.7, ZP], [20.5, 6.7, 0], [20.5, 7.33, 0], [20.5, 7.33, ZP], 'liso', AZUL);

  // ---------- trapezoidal louvres ----------
  const persiana = (a, b, ha, hb) => {
    const yb = 4.8, z = -0.05;
    cuad([a, yb, z], [b, yb, z], [b, hb, z], [a, ha, z], 'metal', 0xd3d6d9);
    const hm = Math.max(ha, hb);
    for (let y = yb + 0.12; y < hm - 0.1; y += 0.125) {
      let s0 = a + 0.09, s1 = b - 0.09;
      const t = (y + 0.13 - ha) / (hb - ha);
      const xc = a + t * (b - a);
      if (hb > ha) s0 = Math.max(s0, xc); else s1 = Math.min(s1, xc);
      if (s1 - s0 > 0.1) pano('frente', s0, s1, y, y + 0.05, z - 0.012, 'metal', 0x7d8389);
    }
    // frame
    caja(a, b, yb - 0.06, yb + 0.03, -0.1, 0, 'metal', BLANCO);
    caja(a, a + 0.07, yb, ha, -0.1, 0, 'metal', BLANCO);
    caja(b - 0.07, b, yb, hb, -0.1, 0, 'metal', BLANCO);
    cuad([a, ha - 0.08, -0.1], [b, hb - 0.08, -0.1], [b, hb, -0.1], [a, ha, -0.1], 'metal', BLANCO);
    cuad([a, ha, -0.1], [b, hb, -0.1], [b, hb, 0], [a, ha, 0], 'metal', BLANCO);
    const xm = (a + b) / 2;
    caja(xm - 0.02, xm + 0.02, yb, (ha + hb) / 2 - 0.05, -0.08, 0, 'metal', BLANCO);
  };
  persiana(8.55, 12.0, 5.55, 6.6);
  persiana(14.4, 18.2, 6.6, 5.55);

  // ---------- "ara" logo with parrot ----------
  caja(12.1, 13.75, 4.98, 5.72, -0.18, 0, 'liso', 0xf4f2ee);
  caja(12.15, 13.85, 4.68, 4.98, -0.17, 0, 'liso', 0xf4f2ee);
  aviso('frente', 12.14, 13.68, 5.0, 5.7, -0.19, 'ara', {fondo: 0xf4f2ee, tinta: 0xd0202e});
  aviso('frente', 12.2, 13.8, 4.71, 4.95, -0.18, 'Alegría al mejor precio', {fondo: 0xd0202e, tinta: 0xffffff});
  const pl = (pts, z, c) => cuad([pts[0], pts[1], z], [pts[2], pts[3], z], [pts[4], pts[5], z], [pts[6], pts[7], z], 'liso', c);
  caja(13.15, 13.8, 5.7, 6.15, -0.17, 0, 'liso', 0xf4f2ee);
  caja(13.7, 14.2, 4.9, 6.1, -0.16, 0, 'liso', 0xf4f2ee);
  pl([13.6, 5.55, 14.0, 5.45, 14.4, 6.05, 14.3, 6.55], -0.19, 0xf4f2ee);
  pl([13.7, 5.6, 13.98, 5.5, 14.32, 6.05, 14.25, 6.45], -0.2, 0xf08a24);
  pl([13.85, 5.4, 14.1, 5.25, 14.38, 5.75, 14.33, 6.1], -0.21, 0xf5c52e);
  pl([13.7, 5.25, 13.98, 5.0, 14.35, 4.65, 14.2, 5.35], -0.2, 0x5fae3c);
  pl([13.62, 5.45, 13.82, 5.05, 14.12, 4.7, 13.95, 5.4], -0.21, 0xd8322e);
  pl([13.2, 5.8, 13.4, 5.72, 13.42, 5.95, 13.28, 6.0], -0.18, 0x3a3a3c);
  pano('frente', 13.52, 13.6, 5.95, 6.03, -0.18, 'liso', 0x202124);

  // ---------- small facade details ----------
  aviso('frente', 6.85, 7.5, 3.25, 3.55, -0.03, 'SALIDA', {fondo: 0x2f9e44, tinta: 0xffffff});
  for (const x of [7.2, 11.0, 14.15, 19.6]) {
    for (const y of [1.55, 2.5]) {
      caja(x, x + 0.45, y, y + 0.13, -0.05, 0, 'metal', 0x9c8f88);
      pano('frente', x + 0.04, x + 0.41, y + 0.04, y + 0.08, -0.06, 'liso', 0x4b4643);
    }
  }
  // fine panel joints of the orange wall
  for (const x of [11.1, 14.55]) {
    caja(x, x + 0.025, 3.75, 4.7, -0.01, 0, 'liso', 0xc84c22);
  }

  // ---------- left side ----------
  caja(X0 - 0.07, X0, 0, 2.3, 14.2, 15.2, 'metal', 0x868b91);
  caja(X0 - 0.1, X0, 2.3, 2.4, 14.1, 15.3, 'metal', 0x6c7075);
  caja(X0 - 0.12, X0 - 0.06, 1.0, 1.15, 14.32, 14.42, 'metal', OSC);
  caja(X0 - 0.07, X0, 0, 3.0, 15.8, 18.2, 'metal', 0x777c82);
  for (let i = 0; i < 14; i++) {
    caja(X0 - 0.1, X0 - 0.06, 0.15 + i * 0.2, 0.25 + i * 0.2, 15.85, 18.15, 'metal', 0xa7abaf);
  }
  caja(X0 - 0.13, X0, 3.3, 3.65, 10.2, 10.7, 'liso', 0xd9dadb);
  caja(X0 - 0.13, X0, 1.3, 2.5, 10.8, 11.3, 'metal', 0xb4b7ba);
  for (const z of [1.6, 6.2]) {
    caja(X0 - 0.12, X0, 4.3, 4.36, z, z + 2.8, 'metal', OSC);
    for (let k = 0; k < 3; k++) {
      caja(X0 - 0.14, X0, 4.14, 4.3, z + 0.1 + k * 1.2, z + 0.35 + k * 1.2, 'metal', OSC);
    }
  }

  // ---------- back (inferred service facade) ----------
  rejilla(1.5, 19, 4.6, 5.8, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, Z1, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  }, {margenX: 0.6, margenY: 0.05});
  caja(3, 6, 0, 3, Z1, Z1 + 0.08, 'metal', 0x7e8388);
  for (let i = 1; i < 10; i++) {
    caja(3, 6, i * 0.3, i * 0.3 + 0.03, Z1 + 0.08, Z1 + 0.1, 'metal', 0x63686d);
  }
  caja(9, 10, 0, 2.2, Z1, Z1 + 0.07, 'metal', 0x6c7075);
  caja(X0, X1, 0, 0.5, Z1, Z1 + 0.05, 'concreto', 0x7d7a74);

  // ---------- billboard mast rising through the roof ----------
  const PX = 1.15, PZ = 5, R = 0.33, H = 17.2, PC = 0xd2d4d5, N = 10;
  for (let i = 0; i < N; i++) {
    const a = i * 2 * Math.PI / N, b = (i + 1) * 2 * Math.PI / N;
    const xa = PX + R * Math.cos(a), za = PZ + R * Math.sin(a);
    const xb = PX + R * Math.cos(b), zb = PZ + R * Math.sin(b);
    cuad([xa, 7.1, za], [xb, 7.1, zb], [xb, H, zb], [xa, H, za], 'metal', PC);
  }
  for (const y of [9.6, 12.2, 14.8]) {
    caja(PX - 0.36, PX + 0.36, y, y + 0.08, PZ - 0.36, PZ + 0.36, 'metal', 0xb9bcbe);
  }
  const B0 = -1.2, B1 = 11.2;
  caja(PX - 0.45, PX + 0.45, 17.0, 17.35, PZ - 0.6, PZ + 0.6, 'metal', OSC);
  for (const x of [PX - 0.5, PX + 0.4]) {
    caja(x, x + 0.1, 17.3, 17.45, B0, B1, 'metal', OSC);
  }
  for (let i = 0; i <= 10; i++) {
    const z = B0 + i * (B1 - B0 - 0.08) / 10;
    caja(PX - 0.95, PX + 0.95, 17.4, 17.47, z, z + 0.08, 'metal', OSC);
    caja(PX - 0.35, PX - 0.27, 17.45, 17.9, z, z + 0.08, 'metal', OSC);
    caja(PX + 0.27, PX + 0.35, 17.45, 17.9, z, z + 0.08, 'metal', OSC);
  }
  caja(PX - 0.4, PX + 0.4, 17.85, 21.9, B0, B1, 'metal', OSC);
  // left face: white advert
  const XI = PX - 0.42, XD = PX + 0.42;
  pano('izq', B0 + 0.12, B1 - 0.12, 17.97, 21.78, XI, 'liso', 0xdcdedb);
  aviso('izq', B0 + 0.4, 4.4, 20.2, 21.5, XI - 0.02, '¿ME VES?', {fondo: 0xdcdedb, tinta: 0x4f7a5c});
  aviso('izq', 7.4, 10.9, 19.1, 20.1, XI - 0.02, 'OUTDOOR', {fondo: 0xdcdedb, tinta: 0x4f7a5c});
  cuad([XI - 0.02, 17.97, 4.3], [XI - 0.02, 17.97, 7.1], [XI - 0.02, 20.2, 6.6], [XI - 0.02, 20.4, 5.0], 'liso', 0xa98a72);
  cuad([XI - 0.03, 17.97, 5.2], [XI - 0.03, 17.97, 6.3], [XI - 0.03, 20.1, 6.0], [XI - 0.03, 20.1, 5.55], 'liso', 0xf0ece6);
  // right face: dark advert with an amber glass
  pano('der', B0 + 0.12, B1 - 0.12, 17.97, 21.78, XD, 'liso', 0x17211d);
  cuad([XD + 0.02, 18.4, 4.4], [XD + 0.02, 18.4, 5.6], [XD + 0.02, 20.1, 5.75], [XD + 0.02, 20.1, 4.25], 'liso', 0xa8501e);
  cuad([XD + 0.02, 20.1, 4.25], [XD + 0.02, 20.1, 5.75], [XD + 0.02, 21.0, 5.85], [XD + 0.02, 21.0, 4.15], 'liso', 0xc9a184);
}
