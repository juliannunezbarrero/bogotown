export const medidas = { ancho: 21.1, fondo: 25.6, alto: 24.2 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0xbab9b5, GRIS2 = 0xa3a29e, BLANCO = 0xcbcac6, LADR = 0x86694f;
  const MARCO = 0x20262b, VID = 0x9db0bc, VOSC = 0x3c474d, CUB = 0x85837d;
  const X0 = 0.1, X1 = 21.1, YB = 3.5, YF = 17.0, YT = 22.1;

  // ---------- main volumes ----------
  // recessed ground floor
  caja(X0, X1, 0, YB, 1.6, 10.2, 'concreto', GRIS2);
  caja(X0, X1, 0, 0.15, 0, 1.6, 'concreto', 0x9a9892);
  // floors 2 to 5, front bar
  caja(X0, X1, YB, YF, 0, 10.2, 'concreto', GRIS);
  // middle body, beside the light well
  caja(X0, 17.3, 0, YF, 10.2, 14.4, 'concreto', GRIS);
  caja(5.1, 17.3, 0, YF, 14.4, 15.2, 'concreto', GRIS);
  // rear body
  caja(5.1, X1, 0, YF, 15.2, 25.5, 'concreto', GRIS);
  // brick upper floors (6 and 7)
  caja(X0, 17.2, YF, YT, 0.3, 14.4, 'ladrillo', LADR);
  caja(5.1, 17.2, YF, YT, 14.4, 25.5, 'ladrillo', LADR);
  // underside of the overhang
  cuad([X0, 3.49, -0.4], [X1, 3.49, -0.4], [X1, 3.49, 1.6], [X0, 3.49, 1.6], 'liso', 0xb0afab);

  // ---------- projecting pale frame ----------
  caja(X0, 0.5, YB, YF, -0.4, 0, 'liso', BLANCO);
  caja(20.7, X1, YB, YF, -0.4, 0, 'liso', BLANCO);
  caja(0.5, 20.7, YB, 4.0, -0.4, 0, 'liso', BLANCO);
  caja(0.5, 20.7, 4.0, 4.2, -0.15, 0, 'liso', GRIS);
  caja(0.5, 20.7, 16.0, 16.65, -0.25, 0, 'liso', GRIS);
  caja(0.5, 20.7, 16.65, YF, -0.4, 0, 'liso', BLANCO);

  // ---------- four ribbon-window floors ----------
  for (let k = 0; k < 4; k++) {
    const y = 4.2 + 3.1 * k;
    ventana('frente', 0.5, 20.7, y, y + 0.95, 0, {vidrio: VID, marco: MARCO, nx: 19, ny: 1, grosor: 0.06});
    ventana('frente', 0.5, 20.7, y + 1.02, y + 2.4, 0, {vidrio: VID, marco: MARCO, nx: 19, ny: 1, grosor: 0.06});
    pano('frente', 0.5, 20.7, y + 0.95, y + 1.02, -0.03, 'metal', MARCO);
    if (k < 3) caja(0.5, 20.7, y + 2.4, y + 3.1, -0.15, 0, 'liso', GRIS);
  }
  // some open awning panes
  const paso = 20.2 / 19;
  const abiertas = [[0, 3], [0, 12], [1, 7], [2, 1], [2, 15], [3, 10]];
  for (const [k, i] of abiertas) {
    const y = 4.2 + 3.1 * k, a = 0.5 + paso * i;
    inclinado(a + 0.05, a + paso - 0.05, y + 0.45, -0.32, y + 0.95, -0.05, 'vidrio', 0x65757f);
  }

  // ---------- ground floor ----------
  const columnas = [[0.1, 0.5], [2.0, 2.75], [7.8, 8.5], [16.3, 17.2], [20.7, 21.1]];
  for (const [a, b] of columnas) caja(a, b, 0.15, YB, 0.2, 1.6, 'liso', GRIS);
  const og = {vidrio: VOSC, marco: 0x4b5154, ny: 1, grosor: 0.06};
  ventana('frente', 0.5, 2.0, 0.75, 3.4, 1.6, {...og, nx: 1});
  caja(0.5, 2.0, 0.15, 0.75, 1.2, 1.6, 'concreto', 0x9c9a92);
  ventana('frente', 2.75, 7.8, 0.2, 3.4, 1.6, {...og, nx: 4});
  ventana('frente', 8.5, 12.0, 0.2, 3.4, 1.6, {...og, nx: 3});
  ventana('frente', 12.0, 16.3, 0.2, 3.4, 1.6, {...og, nx: 4});
  ventana('frente', 17.2, 20.7, 0.2, 3.4, 1.6, {...og, nx: 3});
  // glass door leaves and steel handles
  for (const c of [10.25, 14.15]) {
    pano('frente', c - 1.0, c + 1.0, 2.5, 2.56, 1.52, 'metal', 0x6d7376);
    caja(c - 0.16, c - 0.11, 0.9, 1.8, 1.47, 1.6, 'metal', 0xc4c8ca);
    caja(c + 0.11, c + 0.16, 0.9, 1.8, 1.47, 1.6, 'metal', 0xc4c8ca);
  }
  // dark louvred screen on the right
  caja(17.6, 20.4, 0.15, 1.25, 1.3, 1.6, 'metal', 0x2b2e30);
  for (let i = 0; i < 5; i++) {
    pano('frente', 17.65, 20.35, 0.3 + i * 0.19, 0.36 + i * 0.19, 1.28, 'metal', 0x5b5f61);
  }

  // ---------- brick floors: staggered windows ----------
  const ob = {vidrio: VID, marco: MARCO, grosor: 0.06};
  // floor 6
  const p6 = [[1.75, 2.8, 1], [4.0, 6.1, 2], [8.5, 9.6, 1], [10.8, 13.0, 2], [15.3, 17.1, 2]];
  for (const [a, b, n] of p6) {
    ventana('frente', a, b, 17.05, 17.6, 0.3, {...ob, nx: n, ny: 1});
    ventana('frente', a, b, 17.65, 18.9, 0.3, {...ob, nx: n, ny: 1});
  }
  // concrete slab strip
  caja(X0, 17.2, 18.92, 19.14, 0.22, 0.3, 'concreto', GRIS2);
  // floor 7, with a grey panel above each window
  const p7 = [[0.1, 0.85, 1], [1.95, 2.95, 1], [5.2, 6.2, 1], [7.4, 9.5, 2], [10.7, 11.7, 1], [14.0, 15.1, 1]];
  for (const [a, b, n] of p7) {
    ventana('frente', a, b, 19.16, 19.85, 0.3, {...ob, nx: n, ny: 1});
    ventana('frente', a, b, 19.9, 21.4, 0.3, {...ob, nx: n, ny: 1});
    caja(a, b, 21.4, YT, 0.24, 0.3, 'concreto', GRIS2);
  }

  // ---------- right-hand terrace with dark pergola ----------
  techo(17.2, X1, 0.2, 10.2, 17.02, 'concreto', 0x8f8b84);
  caja(20.9, X1, YF, 17.4, 0, 10.2, 'concreto', GRIS);
  baranda('frente', 17.2, 20.9, YF, 0.05, {alto: 0.95, color: 0x3a4046, vidrio: 0x8499a6});
  baranda('der', 0.1, 10.1, 17.4, 21.0, {alto: 0.6, color: 0x3a4046, cada: 1.2});
  cuad([17.2, 19.9, 0.5], [20.8, 18.95, 0.5], [20.8, 18.95, 6.0], [17.2, 19.9, 6.0], 'vidrio', 0x27304f);
  cuad([17.2, 19.9, 0.48], [20.8, 18.95, 0.48], [20.8, 18.78, 0.48], [17.2, 19.73, 0.48], 'metal', 0x262b3a);
  cuad([17.2, 19.9, 6.0], [20.8, 18.95, 6.0], [20.8, 18.78, 6.0], [17.2, 19.73, 6.0], 'metal', 0x262b3a);
  for (let i = 0; i < 4; i++) {
    const x = 18.0 + i * 0.9, y = 19.9 - (x - 17.2) * 0.264;
    caja(x - 0.04, x + 0.04, YF, y - 0.02, 0.5, 0.58, 'metal', 0x262b3a);
    caja(x - 0.04, x + 0.04, YF, y - 0.02, 5.9, 5.98, 'metal', 0x262b3a);
  }
  // glazed enclosure under the pergola
  cuad([17.2, 17.0, 2.2], [20.8, 17.0, 2.2], [20.8, 18.95, 2.2], [17.2, 19.9, 2.2], 'vidrio', 0x5c6f80);
  cuad([20.8, 17.0, 2.2], [20.8, 17.0, 6.0], [20.8, 18.95, 6.0], [20.8, 18.95, 2.2], 'vidrio', 0x5c6f80);

  // ---------- right side ----------
  // rooftop sign on the brick end wall
  caja(17.2, 17.32, 20.9, 22.5, 0.5, 4.3, 'metal', 0xd5d7d8);
  aviso('der', 0.55, 4.25, 20.95, 22.45, 17.34, 'Quat', {fondo: 0xdcdedf, tinta: 0x4c5a55});
  // brick end wall windows
  for (const z of [7.0, 11.2, 17.0, 21.2]) {
    ventana('der', z, z + 1.8, 19.4, 21.2, 17.2, {...ob, nx: 2, ny: 1});
    if (z > 6.5) ventana('der', z, z + 1.8, 17.5, 18.8, 17.2, {...ob, nx: 2, ny: 1});
  }
  // concrete party wall: ribs and slab lines
  for (const z of [0.0, 3.3, 6.6, 9.8]) {
    pano('der', z, z + 0.35, 0.15 + (z < 1.6 ? 3.35 : 0), YF, 21.095 + 0.004, 'liso', BLANCO);
  }
  // light well windows
  for (let k = 0; k < 4; k++) {
    const y = 4.5 + 3.1 * k;
    ventana('der', 11.0, 14.4, y, y + 1.6, 17.3, {...ob, nx: 3, ny: 1});
  }

  // ---------- left side (behind the neighbour's bar) ----------
  for (let k = 0; k < 6; k++) {
    const y = k < 4 ? 4.5 + 3.1 * k : (k === 4 ? 17.4 : 19.6);
    for (let i = 0; i < 3; i++) {
      const z = 15.6 + i * 3.3;
      ventana('izq', z, z + 2.0, y, y + 1.4, 5.1, {...ob, nx: 2, ny: 1});
    }
  }
  for (let k = 0; k < 4; k++) {
    ventana('fondo', 1.2, 4.2, 4.5 + 3.1 * k, 6.1 + 3.1 * k, 14.4, {...ob, nx: 3, ny: 1});
  }

  // ---------- back ----------
  for (let k = 0; k < 4; k++) {
    const y = 4.5 + 3.1 * k;
    for (let i = 0; i < 4; i++) {
      const x = 5.8 + i * 3.85;
      ventana('fondo', x, x + 3.0, y, y + 1.7, 25.5, {...ob, nx: 3, ny: 1});
    }
    caja(5.1, X1, y - 0.75, y - 0.5, 25.5, 25.57, 'liso', BLANCO);
  }
  for (let i = 0; i < 3; i++) {
    const x = 6.0 + i * 3.8;
    ventana('fondo', x, x + 2.2, 17.4, 18.8, 25.5, {...ob, nx: 2, ny: 1});
    ventana('fondo', x, x + 2.2, 19.6, 21.3, 25.5, {...ob, nx: 2, ny: 1});
  }
  ventana('fondo', 6.0, 9.0, 0.9, 2.8, 25.5, {...ob, nx: 3, ny: 1});
  ventana('fondo', 14.0, 17.0, 0.9, 2.8, 25.5, {...ob, nx: 3, ny: 1});
  pano('fondo', 11.0, 12.1, 0, 2.3, 25.53, 'metal', 0x4a4f52);

  // ---------- roof ----------
  techo(0.3, 17.0, 0.5, 14.4, 22.12, 'concreto', CUB);
  techo(5.3, 17.0, 14.4, 25.3, 22.12, 'concreto', CUB);
  // low parapets
  const yp = 22.35;
  caja(X0, 17.2, YT, yp, 0.3, 0.5, 'ladrillo', LADR);
  caja(X0, 0.3, YT, yp, 0.5, 14.4, 'ladrillo', LADR);
  caja(17.0, 17.2, YT, yp, 0.5, 25.5, 'ladrillo', LADR);
  caja(0.3, 5.3, YT, yp, 14.2, 14.4, 'ladrillo', LADR);
  caja(5.1, 5.3, YT, yp, 14.4, 25.5, 'ladrillo', LADR);
  caja(5.3, 17.0, YT, yp, 25.3, 25.5, 'ladrillo', LADR);
  // thin safety rail along the street edge
  baranda('frente', 0.2, 17.0, yp, 0.4, {alto: 0.5, color: 0xa7abad, cada: 1.4});
  // lift and stair block, set back from the street
  caja(8.0, 12.5, YT, 24.1, 11.0, 15.5, 'concreto', GRIS2);
  techo(7.9, 12.6, 10.9, 15.6, 24.15, 'concreto', CUB);
  pano('frente', 9.0, 9.9, 22.12, 24.0, 10.97, 'metal', 0x565b5e);
  // rooftop equipment
  caja(13.6, 15.4, YT, 23.2, 17.5, 19.3, 'metal', 0xa9adae);
  caja(7.0, 8.6, YT, 23.0, 19.0, 20.6, 'metal', 0xa9adae);
  // rear right low roof
  techo(17.2, 20.9, 15.4, 25.3, 17.02, 'concreto', CUB);
  caja(20.9, X1, YF, 17.5, 15.2, 25.5, 'concreto', GRIS);
  caja(17.2, 20.9, YF, 17.5, 25.3, 25.5, 'concreto', GRIS);
  caja(17.2, 20.9, YF, 17.5, 15.2, 15.4, 'concreto', GRIS);
  caja(17.3, 20.9, YF, 17.5, 10.0, 10.2, 'concreto', GRIS);
}
