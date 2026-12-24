export const medidas = { ancho: 12.1, fondo: 59.1, alto: 13.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0xc3c3bd, OCRE = 0xb9955f, VERDE = 0x33604a, VERDE2 = 0x28503c;
  const BLANCO = 0xe6e6e0, OSC = 0x2c3032, VID = 0x3a474f, ZOC = 0x8f908b;
  const Y0 = 10.4, H = 2.8;
  const sill = f => f === 0 ? 1.0 : 2.5 + 2.63 * (f - 1) + 0.85;

  // ---------- helpers ----------
  function mansarda(x0, x1, z0, z1, h, ix0, ix1, iz0, iz1){
    const y1 = Y0 + h;
    const a = [x0, Y0, z0], b = [x1, Y0, z0], c = [x1, Y0, z1], d = [x0, Y0, z1];
    const A = [x0 + ix0, y1, z0 + iz0], B = [x1 - ix1, y1, z0 + iz0];
    const C = [x1 - ix1, y1, z1 - iz1], D = [x0 + ix0, y1, z1 - iz1];
    cuad(a, b, B, A, 'liso', VERDE);
    cuad(b, c, C, B, 'liso', VERDE);
    cuad(c, d, D, C, 'liso', VERDE);
    cuad(d, a, A, D, 'liso', VERDE);
    cuad(a, b, c, d, 'liso', BLANCO);
    techo(x0 + ix0, x1 - ix1, z0 + iz0, z1 - iz1, y1, 'concreto', 0x6d746f);
  }
  // small dormer; e = eave coordinate of that face
  function buhardilla(cara, a0, a1, e){
    const ya = Y0 + 0.85, yb = Y0 + 2.2, m = 0.1;
    let p;
    if (cara === 'frente') { p = e + 0.32; caja(a0 - m, a1 + m, ya - m, yb + m, p, p + 0.7, 'liso', VERDE2); }
    if (cara === 'fondo') { p = e - 0.32; caja(a0 - m, a1 + m, ya - m, yb + m, p - 0.7, p, 'liso', VERDE2); }
    if (cara === 'izq') { p = e + 0.32; caja(p, p + 0.7, ya - m, yb + m, a0 - m, a1 + m, 'liso', VERDE2); }
    if (cara === 'der') { p = e - 0.32; caja(p - 0.7, p, ya - m, yb + m, a0 - m, a1 + m, 'liso', VERDE2); }
    ventana(cara, a0, a1, ya, yb, p, {vidrio: VID, marco: OSC, nx: 1, ny: 1});
  }
  function columna(cara, a0, a1, p, desde, nx){
    for (let f = desde; f < 4; f++) {
      const y = sill(f);
      ventana(cara, a0, a1, y, y + (f === 0 ? 1.1 : 1.35), p, {vidrio: VID, marco: OSC, nx: nx, ny: 1});
    }
  }
  // projecting bay on the right side, with large white-framed windows
  function mirador(z0, z1){
    caja(10.3, 11.05, 2.5, Y0, z0, z1, 'ladrillo', GRIS);
    for (let f = 1; f < 4; f++) {
      const y = sill(f) - 0.35;
      ventana('der', z0 + 0.2, z1 - 0.2, y, y + 1.8, 11.05, {vidrio: 0x5b6b75, marco: BLANCO, nx: 2, ny: 1, grosor: 0.09});
      caja(11.05, 11.1, y - 0.3, y - 0.15, z0, z1, 'liso', BLANCO);
    }
    caja(9.5, 11.0, Y0, Y0 + 2.6, z0, z1, 'liso', VERDE);
    caja(11.0, 11.08, Y0 - 0.05, Y0 + 0.15, z0, z1, 'liso', VERDE2);
    ventana('der', z0 + 0.25, z1 - 0.25, Y0 + 0.4, Y0 + 2.35, 11.0, {vidrio: 0x5b6b75, marco: BLANCO, nx: 2, ny: 1, grosor: 0.09});
    ventana('der', z0 + 0.5, z1 - 0.5, 1.0, 2.1, 10.4, {vidrio: VID, marco: OSC, nx: 2, ny: 1});
  }

  // ---------- main volumes ----------
  caja(0.4, 10.4, 0, Y0, 2.3, 16.2, 'ladrillo', GRIS);
  caja(4.6, 10.4, 0, Y0, 1.5, 2.3, 'ladrillo', GRIS);
  caja(0.4, 10.4, 0, Y0, 23, 36, 'ladrillo', GRIS);
  caja(0.4, 10.4, 0, Y0, 42.5, 57.8, 'ladrillo', GRIS);
  // recessed stair links
  caja(1.0, 9.2, 0, Y0, 16.2, 23, 'ladrillo', 0xb5b5af);
  caja(1.0, 9.2, 0, Y0, 36, 42.5, 'ladrillo', 0xb5b5af);
  // ochre brick volume overhanging the ground floor
  caja(4.6, 9.2, 2.5, Y0, 0.75, 1.5, 'ladrillo', OCRE);
  caja(4.6, 9.2, 2.4, 2.5, 0.75, 1.5, 'concreto', 0x9b8a6c);

  // plinths
  pano('frente', 0.4, 4.6, 0, 0.4, 2.28, 'concreto', ZOC);
  pano('frente', 4.6, 10.4, 0, 0.4, 1.48, 'concreto', ZOC);
  for (const [a, b] of [[2.3, 16.2], [23, 36], [42.5, 57.8]]) {
    pano('der', a, b, 0, 0.4, 10.42, 'concreto', ZOC);
    pano('izq', a, b, 0, 0.4, 0.38, 'concreto', ZOC);
  }

  // ---------- mansard roofs ----------
  mansarda(0.2, 5.2, 2.0, 16.2, 2.55, 0.9, 0.1, 0.9, 0.3);
  {
    const y1 = Y0 + H;
    const e = [[4.3, 0.65], [9.1, 0.5], [10.6, 1.3], [10.6, 16.2], [4.3, 16.2]];
    const t = [[5.0, 1.5], [8.9, 1.4], [9.7, 1.9], [9.7, 15.9], [5.0, 15.9]];
    for (let i = 0; i < 5; i++) {
      const j = (i + 1) % 5;
      cuad([e[i][0], Y0, e[i][1]], [e[j][0], Y0, e[j][1]], [t[j][0], y1, t[j][1]], [t[i][0], y1, t[i][1]], 'liso', VERDE);
    }
    cuad([4.3, Y0, 0.65], [9.1, Y0, 0.5], [10.6, Y0, 1.3], [4.3, Y0, 1.3], 'liso', BLANCO);
    cuad([4.3, Y0, 1.3], [10.6, Y0, 1.3], [10.6, Y0, 16.2], [4.3, Y0, 16.2], 'liso', BLANCO);
    cuad([5.0, y1, 1.5], [8.9, y1, 1.4], [9.7, y1, 1.9], [5.0, y1, 1.9], 'concreto', 0x6d746f);
    techo(5.0, 9.7, 1.9, 15.9, y1, 'concreto', 0x6d746f);
  }
  mansarda(0.2, 10.6, 23, 36, H, 0.9, 0.9, 0.3, 0.3);
  mansarda(0.2, 10.6, 42.5, 58.0, H, 0.9, 0.9, 0.3, 0.9);
  mansarda(0.8, 9.4, 16.0, 23.2, 2.2, 0.7, 0.7, 0, 0);
  mansarda(0.8, 9.4, 35.8, 42.7, 2.2, 0.7, 0.7, 0, 0);
  // rooftop vents
  for (const z of [6, 12, 26, 32, 46, 53]) caja(6.6, 7.1, 13.1, 13.5, z, z + 0.5, 'concreto', 0x7d827e);

  // ---------- front ----------
  columna('frente', 1.5, 2.9, 2.3, 0, 2);
  for (let f = 1; f < 4; f++) {
    const y = sill(f);
    ventana('frente', 5.5, 6.1, y + 0.3, y + 1.3, 0.75, {vidrio: VID, marco: OSC});
    // window flanked by white panels
    caja(7.0, 7.45, y - 0.15, y + 1.45, 0.69, 0.75, 'liso', BLANCO);
    caja(8.35, 8.8, y - 0.15, y + 1.45, 0.69, 0.75, 'liso', BLANCO);
    ventana('frente', 7.45, 8.35, y - 0.15, y + 1.45, 0.75, {vidrio: VID, marco: 0x4a3f35, nx: 2, ny: 1});
  }
  ventana('frente', 5.4, 6.6, 1.0, 2.1, 1.5, {vidrio: VID, marco: OSC, nx: 2, ny: 1});
  ventana('frente', 7.4, 8.6, 1.0, 2.1, 1.5, {vidrio: VID, marco: OSC, nx: 2, ny: 1});
  buhardilla('frente', 2.6, 3.2, 2.0);
  buhardilla('frente', 5.6, 6.2, 0.62);
  buhardilla('frente', 7.6, 8.3, 0.55);

  // ---------- right side ----------
  for (const [a, b] of [[3.6, 6.2], [9.0, 11.6], [25.1, 27.5], [28.0, 30.4], [44.3, 46.9], [48.8, 51.4]]) mirador(a, b);
  for (const [a, b] of [[7.1, 8.1], [13.2, 14.6], [32.4, 33.8], [53.6, 55.0]]) {
    columna('der', a, b, 10.4, 0, b - a > 1.2 ? 2 : 1);
    buhardilla('der', a + 0.15, b - 0.15, 10.6);
  }
  buhardilla('der', 2.4, 3.0, 10.6);

  // ---------- left side ----------
  for (const z of [4.0, 7.2, 10.4, 13.6, 24.4, 27.6, 30.8, 34.0, 44.0, 47.4, 50.8, 54.6]) {
    columna('izq', z, z + 1.35, 0.4, 0, 2);
    buhardilla('izq', z + 0.25, z + 1.1, 0.2);
  }

  // ---------- stair links: entrances and landing windows ----------
  for (const c of [19.6, 39.2]) {
    caja(9.2, 9.28, 0, 2.3, c - 0.95, c + 0.95, 'metal', OSC);
    ventana('der', c - 0.8, c + 0.8, 0.05, 2.15, 9.28, {vidrio: VID, marco: OSC, nx: 2, ny: 1});
    caja(9.2, 10.3, 2.4, 2.55, c - 1.3, c + 1.3, 'concreto', 0xa9aaa5);
    for (let f = 1; f < 4; f++) {
      const y = sill(f);
      ventana('der', c - 0.7, c + 0.7, y, y + 1.2, 9.2, {vidrio: VID, marco: BLANCO, nx: 2, ny: 1});
      ventana('izq', c - 0.6, c + 0.6, y, y + 1.2, 1.0, {vidrio: VID, marco: OSC, nx: 2, ny: 1});
    }
  }

  // ---------- back ----------
  for (const x of [1.8, 4.7, 7.6]) {
    columna('fondo', x, x + 1.4, 57.8, 0, 2);
    buhardilla('fondo', x + 0.3, x + 1.1, 58.0);
  }
}
