export const medidas = { ancho: 10.4, fondo: 15.8, alto: 7.56 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10.4, B = 15.7;
  const blanco = 0xe6e5e2, blanco2 = 0xd8d6d1, gris = 0x8b8c8c, oscuro = 0x2b2e31;
  const vid = 0x4a5458, vidOsc = 0x30383c, alu = 0xc4c7c8, reja = 0xf0f0ee;
  const azul = 0x2b3f9c;

  // ---------- main volumes ----------
  caja(0, W, 0, 6.2, 0.5, B, 'liso', blanco2);
  caja(0, W, 0, 0.1, 0, 0.5, 'concreto', 0x9a958c);            // threshold
  caja(0, W, 2.6, 3.35, 0, 0.5, 'liso', blanco);               // band between storeys
  caja(0, W, 5.7, 7.5, 0, 0.5, 'liso', blanco);                // tall front parapet
  caja(0, W, 7.5, 7.56, 0, 0.55, 'metal', 0x6d6f70);           // flashing
  // party walls and rear parapet
  caja(0, 0.18, 6.2, 7.1, 0.5, B, 'liso', blanco2);
  caja(W - 0.18, W, 6.2, 7.1, 0.5, B, 'liso', blanco2);
  caja(0.18, W - 0.18, 6.2, 6.5, B - 0.18, B, 'liso', blanco2);
  // sloping metal roof
  inclinado(0.18, W - 0.18, 6.95, 0.5, 6.4, B - 0.18, 'metal', 0x9b9fa0);
  for (let i = 1; i < 12; i++) {
    const x = 0.18 + i * (W - 0.36) / 12;
    inclinado(x - 0.03, x + 0.03, 6.98, 0.5, 6.43, B - 0.18, 'metal', 0x7f8384);
  }
  // skylights
  for (const x of [2.6, 6.6]) {
    caja(x, x + 1.2, 6.3, 6.95, 7, 8.6, 'metal', gris);
    techo(x + 0.08, x + 1.12, 7.08, 8.52, 6.96, 'vidrio', 0x8fa3aa);
  }

  // ---------- upper-storey pillars ----------
  caja(0, 0.3, 3.35, 5.7, 0, 0.5, 'liso', blanco);
  caja(4.85, 5.25, 3.35, 5.7, 0, 0.5, 'liso', blanco);
  caja(9.95, W, 3.35, 5.7, 0, 0.5, 'liso', blanco);
  // beige lintels and sills
  for (const [a, b] of [[0.3, 4.85], [5.25, 9.95]]) {
    caja(a, b, 5.52, 5.7, 0.06, 0.5, 'liso', 0xb9ac9b);
    caja(a, b, 3.35, 3.41, -0.04, 0.5, 'liso', 0xc9c8c4);
  }

  // ---------- upper windows ----------
  const pz = 0.3;
  caja(0.3, 4.85, 3.41, 5.52, pz, 0.5, 'liso', oscuro);
  caja(5.25, 9.95, 3.41, 5.52, pz, 0.5, 'liso', oscuro);
  const op = {vidrio: vid, marco: alu, grosor: 0.05, saliente: 0.05};
  ventana('frente', 0.3, 1.05, 3.41, 5.52, pz, {...op, ny: 2});
  ventana('frente', 1.05, 4.85, 3.41, 5.52, pz, op);
  ventana('frente', 5.25, 9.2, 3.41, 5.52, pz, op);
  ventana('frente', 9.2, 9.95, 3.41, 5.52, pz, {...op, ny: 2});
  // casement standing ajar at the left end
  cuad([0.36, 3.95, 0.25], [0.8, 3.95, 0.0], [0.8, 5.4, 0.0], [0.36, 5.4, 0.25], 'vidrio', 0x6b777b);
  caja(0.77, 0.82, 3.93, 5.42, -0.02, 0.03, 'metal', alu);
  caja(0.34, 0.39, 3.93, 5.42, 0.2, 0.3, 'metal', alu);
  cuad([0.36, 3.92, 0.25], [0.8, 3.92, 0.0], [0.8, 3.98, 0.0], [0.36, 3.98, 0.25], 'metal', alu);
  cuad([0.36, 5.38, 0.25], [0.8, 5.38, 0.0], [0.8, 5.44, 0.0], [0.36, 5.44, 0.25], 'metal', alu);

  // lettering on the glass
  const letra = {fondo: 0x3b4448, tinta: 0xf1efe6};
  for (const c of [2.75, 7.25]) {
    aviso('frente', c - 0.6, c + 0.6, 4.88, 5.27, pz - 0.03, 'Rizos', letra);
    aviso('frente', c - 0.25, c + 0.25, 4.5, 4.86, pz - 0.03, '&', letra);
    aviso('frente', c - 0.75, c + 0.75, 4.08, 4.48, pz - 0.03, 'Crespos', letra);
  }
  aviso('frente', 1.15, 2.65, 3.55, 3.73, pz - 0.03, '@RizosyCresposbogota', letra);
  aviso('frente', 3.45, 4.7, 3.55, 3.75, pz - 0.03, '3105886348', letra);
  aviso('frente', 5.4, 6.8, 3.55, 3.73, pz - 0.03, '@RizosyCresposbogota', letra);
  aviso('frente', 7.85, 9.1, 3.55, 3.75, pz - 0.03, '3105886348', letra);

  // ---------- parapet mural and sign ----------
  const m = -0.015;
  const franja = (x0, x1, y0, y1, c) => pano('frente', x0, x1, y0, y1, m, 'liso', c);
  // left: L-shaped teal and blue stripes
  franja(1.3, 1.62, 5.85, 7.5, 0xb9dcd6);
  franja(1.62, 3.3, 5.85, 6.03, 0xb9dcd6);
  franja(1.75, 2.1, 6.12, 7.5, 0xa9c3e4);
  franja(2.1, 3.3, 6.12, 6.32, 0xa9c3e4);
  // right: inverted L in pink and lilac
  franja(7.55, 9.45, 7.22, 7.42, 0xb9b3d8);
  franja(9.08, 9.45, 5.72, 7.22, 0xa9b0dc);
  franja(7.75, 8.95, 6.94, 7.13, 0xdcc6d2);
  franja(8.6, 8.95, 5.72, 6.94, 0xdcc6d2);
  // blue end shared with the neighbour's fascia
  caja(9.75, W, 5.95, 7.5, -0.05, 0, 'liso', azul);
  aviso('frente', 3.75, 7.4, 6.3, 6.92, -0.03, 'Rizos & Crespos', {fondo: blanco, tinta: 0x77797b});

  // ---------- ground floor: pillars ----------
  caja(0, 0.15, 0, 2.6, 0, 0.5, 'liso', blanco);
  caja(2.85, 2.97, 0.1, 2.6, 0.02, 0.5, 'liso', blanco);
  caja(4.85, 5.25, 0, 2.6, 0, 0.5, 'liso', blanco);
  caja(9.95, W, 0, 2.6, 0, 0.5, 'liso', blanco);
  caja(9.95, W, 0, 0.35, -0.03, 0, 'concreto', gris);
  caja(10.08, 10.28, 2.05, 2.25, -0.03, 0, 'metal', 0x55585a); // number plate

  // Cueros Azalia shop
  const g = 0.48;
  ventana('frente', 0.15, 1.35, 0.1, 2.6, g, {vidrio: vidOsc, marco: 0x55504b, grosor: 0.05});
  ventana('frente', 1.35, 2.85, 0.1, 2.6, g, {vidrio: 0x25292b, marco: 0x55504b, grosor: 0.06, nx: 2});
  caja(1.35, 2.85, 2.3, 2.6, 0.1, 0.5, 'metal', 0x4b4643);      // rolled shutter housing
  // frosted door with circular poster
  ventana('frente', 3.8, 4.85, 0.1, 2.6, g, {vidrio: 0x66727a, marco: 0x8f9496, grosor: 0.08});
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6, b = (i + 1) * Math.PI / 6, r = 0.32, cx = 4.33, cy = 1.5;
    cuad([cx, cy, 0.44], [cx + r * Math.cos(a), cy + r * Math.sin(a), 0.44],
      [cx + r * Math.cos((a + b) / 2) * 1.02, cy + r * Math.sin((a + b) / 2) * 1.02, 0.44],
      [cx + r * Math.cos(b), cy + r * Math.sin(b), 0.44], 'liso', 0xdedff0);
  }
  aviso('frente', 4.0, 4.66, 2.05, 2.3, 0.44, 'ABIERTO', {fondo: 0x66727a, tinta: 0xffffff});
  ventana('frente', 2.97, 3.8, 0.1, 2.6, g, {vidrio: vidOsc, marco: alu, grosor: 0.05});

  // Rizos & Crespos entrance
  ventana('frente', 5.25, 6.75, 0.1, 2.6, g, {vidrio: vid, marco: alu, grosor: 0.05});
  ventana('frente', 6.75, 7.7, 0.1, 2.3, g, {vidrio: 0x59666b, marco: alu, grosor: 0.06});
  ventana('frente', 7.7, 8.6, 0.1, 2.3, g, {vidrio: 0x59666b, marco: alu, grosor: 0.06});
  ventana('frente', 6.75, 8.6, 2.3, 2.6, g, {vidrio: vid, marco: alu, grosor: 0.05});
  ventana('frente', 8.6, 9.95, 0.1, 2.6, g, {vidrio: vid, marco: alu, grosor: 0.05});
  for (const x of [7.54, 7.82]) {
    caja(x, x + 0.04, 0.75, 1.75, 0.34, 0.38, 'metal', 0xe2e4e5);
    for (const y of [0.85, 1.6]) caja(x, x + 0.04, y, y + 0.04, 0.38, 0.48, 'metal', 0xe2e4e5);
  }
  aviso('frente', 7.9, 8.4, 1.8, 1.98, 0.4, 'ABIERTO', {fondo: 0x26282a, tinta: 0xffffff});

  // folding white security grilles
  const rejaBlanca = (a, b) => {
    const n = Math.max(3, Math.round((b - a) / 0.19));
    for (let i = 0; i <= n; i++) {
      const x = a + (b - a - 0.035) * i / n;
      caja(x, x + 0.035, 0.1, 2.6, 0.1, 0.135, 'metal', reja);
    }
    for (let j = 0; j <= 8; j++) {
      const y = 0.16 + j * 0.29;
      caja(a, b, y, y + 0.035, 0.09, 0.145, 'metal', reja);
    }
  };
  rejaBlanca(0.15, 1.3);
  rejaBlanca(2.97, 3.75);
  rejaBlanca(5.25, 6.65);
  rejaBlanca(8.65, 9.95);

  // Cueros Azalia sign box
  caja(0.03, 3.0, 2.6, 3.32, -0.14, 0, 'metal', 0x3c5c74);
  aviso('frente', 0.06, 0.8, 2.98, 3.29, -0.16, 'Casa de', {fondo: 0x246383, tinta: 0xffffff});
  aviso('frente', 0.06, 0.8, 2.64, 2.98, -0.16, 'Moda', {fondo: 0x246383, tinta: 0xffffff});
  aviso('frente', 0.84, 2.97, 2.84, 3.29, -0.16, 'Cueros Azalia', {fondo: 0xe9edf0, tinta: 0x20242c});
  aviso('frente', 0.84, 2.97, 2.64, 2.84, -0.16, '1989', {fondo: 0xe9edf0, tinta: 0x20242c});

  // ---------- party walls: subtle slab lines ----------
  for (const y of [3.0, 6.1]) {
    pano('izq', 0.5, B, y, y + 0.12, 0, 'concreto', 0xb9b6b0);
    pano('der', 0.5, B, y, y + 0.12, W, 'concreto', 0xb9b6b0);
  }

  // ---------- rear facade (inferred) ----------
  rejilla(0.6, W - 0.6, 3.9, 5.5, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, B, {vidrio: vid, marco: alu, nx: 2});
  }, {margenX: 0.3, margenY: 0});
  ventana('fondo', 1.0, 3.4, 1.1, 2.4, B, {vidrio: vid, marco: alu, nx: 2});
  ventana('fondo', 7.0, 9.4, 1.1, 2.4, B, {vidrio: vid, marco: alu, nx: 2});
  caja(4.7, 5.7, 0, 2.2, B, B + 0.05, 'metal', 0x74797b);
}
