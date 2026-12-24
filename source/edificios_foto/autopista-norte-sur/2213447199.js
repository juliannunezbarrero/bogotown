export const medidas = { ancho: 20.6, fondo: 9.3, alto: 9.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0xa9a599, GRIS2 = 0x98948a, MOHO = 0x68665d, BLANCO = 0xdcdcd8, MURO = 0xd3d6d8;
  const TEJA = 0x8e4a3e, TEJA2 = 0x74392f, LADR = 0x9a5443, NEGRO = 0x2b2d2e, MADERA = 0x5a4034, VID = 0x46525a;
  const ZF = 5.85, ZB = 9.2, XR = 20.2;

  // ---------- Rear three-storey volume, blank stained wall to the street ----------
  caja(5, XR, 0, 8.2, ZF, ZB, 'concreto', GRIS);
  caja(0.25, 5, 0, 7.4, ZF + 0.1, ZB, 'concreto', GRIS2);
  // sloping top of the party wall
  for (const z of [ZF, ZB]) {
    cuad([5, 8.2, z], [9, 8.2, z], [9, 8.9, z], [5, 8.5, z], 'concreto', GRIS);
    cuad([9, 8.2, z], [XR, 8.2, z], [XR, 8.3, z], [9, 8.9, z], 'concreto', GRIS);
  }
  cuad([5, 8.2, ZF], [5, 8.2, ZB], [5, 8.5, ZB], [5, 8.5, ZF], 'concreto', GRIS);
  cuad([XR, 8.2, ZF], [XR, 8.2, ZB], [XR, 8.3, ZB], [XR, 8.3, ZF], 'concreto', BLANCO);
  cuad([5, 8.5, ZF], [9, 8.9, ZF], [9, 8.9, ZB], [5, 8.5, ZB], 'concreto', 0x77736b);
  cuad([9, 8.9, ZF], [XR, 8.3, ZF], [XR, 8.3, ZB], [9, 8.9, ZB], 'concreto', 0x77736b);

  // damp stains along the upper edge
  const top = x => x < 9 ? 8.5 + (x - 5) * 0.1 : 8.9 - (x - 9) * 0.6 / 11.2;
  const zs = ZF - 0.012;
  for (let i = 0; i < 38; i++) {
    const a = 5 + i * 0.4, b = a + 0.4;
    const h = 0.16 + 0.42 * Math.abs(Math.sin(i * 2.3) * Math.cos(i * 0.9));
    cuad([a, top(a) - h, zs], [b, top(b) - h * 0.7, zs], [b, top(b), zs], [a, top(a), zs], 'concreto', i % 3 ? MOHO : 0x7d7a70);
  }
  // floor slab lines faintly showing through the render
  pano('frente', 5, XR, 5.55, 5.63, ZF - 0.008, 'concreto', 0x9c988d);
  pano('frente', 11.7, XR, 2.8, 2.88, ZF - 0.008, 'concreto', 0x9c988d);
  pano('frente', 0.25, 5, 7.15, 7.4, ZF + 0.088, 'concreto', MOHO);

  // rooftop room, water tank and antenna
  caja(1.5, 4.0, 7.4, 9.0, 6.5, 8.8, 'concreto', 0xb0aca2);
  caja(1.4, 4.1, 9.0, 9.12, 6.4, 8.9, 'concreto', 0x6d6a64);
  caja(4.1, 4.9, 7.4, 8.6, 6.6, 7.6, 'liso', 0x303336);
  caja(7, 9.4, 8.5, 9.15, 7.2, 8.8, 'concreto', 0x86827a);
  caja(6.9, 9.5, 9.15, 9.23, 7.1, 8.9, 'metal', 0x5d5a56);
  caja(8.6, 8.64, 9.2, 9.9, 7.6, 7.64, 'metal', 0x777777);
  caja(8.25, 9.0, 9.74, 9.77, 7.6, 7.63, 'metal', 0x777777);
  caja(8.35, 8.9, 9.58, 9.61, 7.6, 7.63, 'metal', 0x777777);

  // ---------- Right end: white face with brown windows and projecting slabs ----------
  pano('der', ZF, ZB, 0, 8.2, XR + 0.01, 'liso', BLANCO);
  for (const y of [2.75, 5.5, 8.05]) caja(XR, 20.58, y, y + 0.16, ZF, ZB, 'concreto', 0xc9c7c0);
  for (const y of [3.75, 6.4]) {
    ventana('der', 6.15, 8.85, y, y + 1.4, XR + 0.02, {vidrio: VID, marco: MADERA, grosor: 0.12, saliente: 0.08, nx: 3, ny: 1});
    caja(XR, 20.45, y - 0.14, y, 6.0, 9.0, 'concreto', BLANCO);
  }
  ventana('der', 7.6, 8.9, 0.95, 2.25, XR + 0.02, {vidrio: VID, marco: MADERA, nx: 2});
  pano('der', 6.2, 7.1, 0, 2.2, XR + 0.025, 'metal', MADERA);

  // ---------- Back face (inferred) ----------
  rejilla(5.6, 19.8, 0.4, 8.0, 4, 3, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: VID, marco: MADERA, nx: 3});
  }, {margenX: 0.85, margenY: 0.55});
  for (const y of [1.0, 3.6, 5.6]) ventana('fondo', 1.5, 3.5, y, y + 1.2, ZB, {vidrio: VID, marco: MADERA, nx: 2});

  // ---------- White two-storey house, left, with clay tile roof ----------
  const HZ = 2.6;
  caja(0.55, 6.2, 0, 4.75, HZ, 5.96, 'liso', BLANCO);
  const tejado = (x0, x1, yb, y0, z0, y1, z1) => {
    inclinado(x0, x1, y0, z0, y1, z1, 'ladrillo', TEJA);
    const n = Math.round((x1 - x0) / 0.32);
    for (let i = 0; i <= n; i++) {
      const x = x0 + 0.03 + (x1 - x0 - 0.06) * i / n;
      cuad([x - 0.03, y0 + 0.03, z0], [x + 0.03, y0 + 0.03, z0], [x + 0.03, y1 + 0.03, z1], [x - 0.03, y1 + 0.03, z1], 'liso', TEJA2);
    }
    caja(x0, x1, y0 - 0.13, y0, z0, z0 + 0.1, 'liso', 0xc2beb6);
    for (const x of [x0 + 0.03, x1 - 0.03])
      cuad([x, yb, z0 + 0.05], [x, yb, z1], [x, y1, z1], [x, y0, z0 + 0.05], 'liso', BLANCO);
  };
  tejado(0.5, 6.4, 4.7, 4.75, HZ - 0.4, 5.85, 5.9);
  caja(0.55, 6.3, 2.5, 2.64, HZ - 0.12, HZ, 'liso', 0xc2beb6);
  ventana('frente', 1.0, 2.5, 3.15, 4.25, HZ, {vidrio: VID, marco: 0x6b5a50, nx: 3});
  ventana('frente', 3.6, 5.5, 3.15, 4.25, HZ, {vidrio: VID, marco: 0x6b5a50, nx: 4});
  ventana('frente', 1.0, 2.7, 0.9, 2.15, HZ, {vidrio: VID, marco: 0xe8e8e4, nx: 3});
  pano('frente', 3.3, 4.25, 0, 2.2, HZ - 0.015, 'metal', MADERA);
  ventana('frente', 4.6, 5.8, 0.9, 2.15, HZ, {vidrio: VID, marco: 0xe8e8e4, nx: 2});

  // ---------- Single-storey wing with red roof ----------
  const WZ = 3.0;
  caja(6.2, 11.5, 0, 2.95, WZ, ZF, 'liso', 0xd2d0ca);
  tejado(6.2, 11.6, 2.9, 2.95, WZ - 0.35, 4.0, ZF);
  ventana('frente', 6.7, 8.4, 0.95, 2.3, WZ, {vidrio: VID, marco: 0xe8e8e4, nx: 3});
  pano('frente', 8.75, 9.65, 0, 2.2, WZ - 0.015, 'metal', 0x6d3c32);
  ventana('frente', 10.0, 11.2, 0.95, 2.3, WZ, {vidrio: VID, marco: 0xe8e8e4, nx: 2});

  // ---------- Front yard and perimeter wall ----------
  caja(0.55, 13.2, 0, 0.06, 0.1, 3.95, 'concreto', 0x8d8b84);
  caja(0.5, 13.28, 0, 0.95, 0.06, 0.28, 'concreto', MURO);
  caja(0.5, 13.28, 0, 0.14, 0.03, 0.06, 'concreto', 0x55585a);
  caja(0.5, 13.28, 0.95, 1.02, 0.03, 0.31, 'concreto', 0xe2e4e5);
  // rough white stone relief
  for (let j = 0; j < 4; j++) for (let i = 0; i < 26; i++) {
    const a = 0.56 + i * 0.485 + (j % 2) * 0.1;
    pano('frente', a, a + 0.36, 0.19 + j * 0.19, 0.33 + j * 0.19, 0.05, 'concreto', (i * 7 + j * 3) % 4 ? 0xdfe2e3 : 0xbfc4c7);
  }
  const N = 4, X0 = 0.5, PW = 0.36, paso = (13.28 - PW - X0) / N;
  for (let i = 0; i <= N; i++) {
    const x = X0 + i * paso;
    caja(x, x + PW, 0, 2.6, 0.03, 0.36, 'concreto', MURO);
    caja(x - (i ? 0.05 : 0), x + PW + (i < N ? 0.05 : 0), 2.6, 2.7, 0, 0.41, 'ladrillo', LADR);
    caja(x + 0.07, x + PW - 0.07, 2.7, 2.8, 0.09, 0.3, 'ladrillo', LADR);
    if (i === N) continue;
    const a = x + PW, b = x + paso;
    // black square-mesh grille
    for (let k = 0; k <= 12; k++) {
      const c = a + 0.02 + (b - a - 0.04) * k / 12;
      caja(c - 0.013, c + 0.013, 1.0, 2.45, 0.15, 0.18, 'metal', NEGRO);
    }
    for (let k = 0; k <= 6; k++) {
      const y = 1.08 + k * 0.222;
      caja(a, b, y - 0.013, y + 0.013, 0.14, 0.19, 'metal', NEGRO);
    }
    // pale sheeting behind the left bays
    if (i < 2) caja(a, b, 1.0, 2.3, 0.22, 0.26, 'liso', 0xcfd0cc);
  }
  // side returns
  caja(0.5, 0.68, 0, 2.3, 0.3, HZ, 'concreto', MURO);
  caja(13.08, 13.27, 0, 2.3, 0.3, 3.95, 'concreto', MURO);
  caja(11.5, 13.27, 0, 2.3, 3.78, 3.95, 'concreto', MURO);
}
