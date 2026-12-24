export const medidas = { ancho: 12.9, fondo: 18.1, alto: 6.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NAR = 0xd9622b, BLA = 0xe6e6e2, AMA = 0xd99a2b, GRIS = 0x8b8d95;
  const LAD = 0x9a5a42, LADO = 0x7d4634, OSC = 0x2b2d30, VID = 0x35424a, CON = 0xa8a59c, PER = 0x6e3b2c;

  // ---------- Service station canopy ----------
  const cx0 = 0.3, cx1 = 12.8, cz0 = 0, cz1 = 11.6, cy0 = 4.45, cy1 = 5.6;
  caja(cx0 + 0.06, cx1 - 0.06, cy0, cy1 - 0.12, cz0 + 0.06, cz1 - 0.06, 'liso', BLA);
  // canopy soffit (closes the underside, the columns pass through it)
  cuad([cx0 + 0.06, cy0, cz0 + 0.06], [cx1 - 0.06, cy0, cz0 + 0.06], [cx1 - 0.06, cy0, cz1 - 0.06], [cx0 + 0.06, cy0, cz1 - 0.06], 'liso', BLA);
  // orange fascia with a white lower band
  caja(cx0, cx1, cy0 + 0.28, cy1, cz0, cz0 + 0.12, 'liso', NAR);
  caja(cx0, cx1, cy0 + 0.28, cy1, cz1 - 0.12, cz1, 'liso', NAR);
  caja(cx0, cx0 + 0.12, cy0 + 0.28, cy1, cz0 + 0.12, cz1 - 0.12, 'liso', NAR);
  caja(cx1 - 0.12, cx1, cy0 + 0.28, cy1, cz0 + 0.12, cz1 - 0.12, 'liso', NAR);
  techo(cx0 + 0.12, cx1 - 0.12, cz0 + 0.12, cz1 - 0.12, cy1 - 0.1, 'metal', 0xb9bab8);

  // steel ties joining the canopy to the taller brick block
  for (const x of [0.9, 3.5])
    caja(x, x + 0.2, 4.9, 5.15, cz1 - 0.2, 12.7, 'metal', BLA);

  // white curved crest on the street corner
  const N = 12;
  for (let i = 0; i < N; i++) {
    const h = cy1 + 0.28 * Math.sin(Math.PI * (i + 0.5) / N);
    const z = 2.7 + i * 0.2;
    caja(0.16, cx0 + 0.02, cy0 + 0.1, h, z, z + 0.2, 'liso', BLA);
    const x = 0.3 + i * 0.15;
    caja(x, x + 0.15, cy0 + 0.1, h, -0.14, 0.02, 'liso', BLA);
  }
  // orange brand stroke on the white crest
  cuad([0.65, 4.85, -0.155], [1.05, 4.75, -0.155], [1.8, 5.5, -0.155], [1.35, 5.5, -0.155], 'liso', NAR);
  cuad([0.65, 5.4, -0.155], [1.05, 5.5, -0.155], [1.35, 5.15, -0.155], [1.1, 5.0, -0.155], 'liso', AMA);
  cuad([0.145, 4.8, 4.7], [0.145, 4.75, 4.2], [0.145, 5.5, 3.2], [0.145, 5.55, 3.7], 'liso', NAR);
  aviso('frente', 2.4, 6.6, 4.8, 5.54, -0.02, 'PRIMAX', {fondo: NAR, tinta: 0xffffff});
  aviso('izq', 0.2, 2.6, 4.8, 5.54, 0.28, 'PRIMAX', {fondo: NAR, tinta: 0xffffff});
  aviso('der', 0.6, 4.2, 4.8, 5.54, 12.82, 'PRIMAX', {fondo: NAR, tinta: 0xffffff});

  // luminaires under the canopy
  for (const x of [2.3, 6.5, 10.7]) for (const z of [2.2, 5.8, 9.4]) {
    const yl = cy0 - 0.05;
    caja(x - 0.3, x + 0.3, yl, cy0 + 0.02, z - 0.3, z + 0.3, 'liso', 0xf7f5e8);
    cuad([x - 0.3, yl, z - 0.3], [x + 0.3, yl, z - 0.3], [x + 0.3, yl, z + 0.3], [x - 0.3, yl, z + 0.3], 'liso', 0xf7f5e8);
  }

  // yellow columns, islands and pumps
  for (const x of [3.6, 9.6]) {
    caja(x - 0.6, x + 0.6, 0, 0.16, 1.4, 10.2, 'concreto', CON);
    caja(x - 0.62, x + 0.62, 0, 0.17, 1.3, 1.5, 'liso', AMA);
    caja(x - 0.62, x + 0.62, 0, 0.17, 10.1, 10.3, 'liso', AMA);
    for (const z of [2.6, 8.9]) {
      // columns run through the soffit up to the canopy deck
      caja(x - 0.25, x + 0.25, 0.1, cy1 - 0.12, z - 0.3, z + 0.3, 'liso', AMA);
      caja(x - 0.29, x + 0.29, 0.1, 0.8, z - 0.34, z + 0.34, 'liso', 0x55565a);
    }
    for (const z of [4.4, 7.0]) {
      caja(x - 0.32, x + 0.32, 0.1, 1.75, z - 0.45, z + 0.45, 'liso', BLA);
      caja(x - 0.34, x + 0.34, 1.75, 2.1, z - 0.47, z + 0.47, 'liso', NAR);
      caja(x - 0.34, x + 0.34, 0.16, 0.5, z - 0.47, z + 0.47, 'liso', OSC);
      pano('izq', z - 0.28, z + 0.28, 1.15, 1.6, x - 0.335, 'vidrio', VID);
      pano('der', z - 0.28, z + 0.28, 1.15, 1.6, x + 0.335, 'vidrio', VID);
      for (const s of [-1, 1])
        caja(x + s * 0.36 - 0.05, x + s * 0.36 + 0.05, 0.6, 1.1, z - 0.06, z + 0.06, 'liso', OSC);
    }
    // purple banner between the columns
    caja(x - 0.04, x + 0.04, 3.45, 4.15, 2.85, 8.65, 'liso', 0x65508f);
    aviso('izq', 3.3, 8.2, 3.5, 4.1, x - 0.055, 'PRIMAX', {fondo: 0x65508f, tinta: 0xffffff});
  }

  // ---------- Grey side wall with planters ----------
  caja(0.42, 0.62, 0, 3.0, 0.9, 9.7, 'concreto', GRIS);
  caja(0.42, 0.62, 0, 3.9, 10.2, 12.6, 'concreto', GRIS);
  caja(0.42, 0.62, 0, 2.95, 9.7, 10.2, 'concreto', GRIS);
  caja(0.4, 0.64, 3.0, 3.06, 0.9, 9.7, 'concreto', 0x777980);
  for (const z of [2.0, 4.8, 7.6, 10.4]) {
    caja(0.04, 0.43, 0, 0.45, z, z + 1.4, 'concreto', 0xb9b6ac);
    caja(0.09, 0.42, 0.44, 0.68, z + 0.08, z + 1.32, 'liso', 0x55693a);
  }

  // ---------- Brick shop at the back ----------
  const f = 12.6, b = 18.1;
  // taller block on the left
  caja(0, 4.2, 0, 5.75, f, b, 'ladrillo', LAD);
  caja(0, 4.2, 5.75, 5.95, f, f + 0.2, 'ladrillo', LADO);
  caja(0, 4.2, 5.75, 5.95, b - 0.2, b, 'ladrillo', LADO);
  caja(0, 0.2, 5.75, 5.95, f + 0.2, b - 0.2, 'ladrillo', LADO);
  caja(4.0, 4.2, 5.75, 5.95, f + 0.2, b - 0.2, 'ladrillo', LADO);
  techo(0.2, 4.0, f + 0.2, b - 0.2, 5.77, 'concreto', 0x8d8b85);
  caja(1.0, 1.7, 5.7, 6.3, 15.2, 15.9, 'liso', 0xc9c9c4);
  ventana('frente', 1.6, 2.9, 3.6, 5.1, f, {vidrio: VID, marco: OSC, nx: 2, ny: 1});
  ventana('frente', 1.5, 2.9, 0.05, 2.5, f, {vidrio: VID, marco: OSC, nx: 2, ny: 1});

  // middle block with recessed entrance and dark sloped roof
  caja(4.2, 8.7, 0, 3.3, 13.5, b, 'ladrillo', LAD);
  caja(4.2, 4.6, 0, 3.3, f, 13.5, 'ladrillo', LAD);
  caja(8.3, 8.7, 0, 3.3, f, 13.5, 'ladrillo', LAD);
  caja(4.2, 8.7, 2.8, 3.3, f, 13.5, 'ladrillo', LADO);
  ventana('frente', 4.7, 6.7, 0.35, 2.7, 13.5, {vidrio: VID, marco: OSC, nx: 3, ny: 1});
  ventana('frente', 6.8, 8.2, 0.05, 2.7, 13.5, {vidrio: VID, marco: OSC, nx: 2, ny: 1});
  inclinado(4.2, 8.7, 3.3, f, 5.2, 16.2, 'metal', 0x45474a);
  cuad([8.7, 3.3, f], [8.7, 3.3, 16.2], [8.7, 5.2, 16.2], [8.7, 5.2, 16.2], 'ladrillo', LAD);
  caja(4.2, 8.7, 3.3, 5.2, 16.2, b, 'ladrillo', LAD);
  techo(4.2, 8.7, 16.2, b, 5.21, 'concreto', 0x8d8b85);
  for (let i = 0; i <= 9; i++) {
    const x = 4.22 + i * 0.49;
    inclinado(x, x + 0.06, 3.34, f, 5.24, 16.2, 'metal', 0x777a7c);
  }

  // low brick wing on the right
  caja(8.7, 12.9, 0, 3.8, f, b, 'ladrillo', LAD);
  caja(8.7, 12.9, 3.8, 3.95, f, f + 0.2, 'ladrillo', LADO);
  caja(12.7, 12.9, 3.8, 3.95, f + 0.2, b, 'ladrillo', LADO);
  caja(8.7, 12.7, 3.8, 3.95, b - 0.2, b, 'ladrillo', LADO);
  techo(8.7, 12.7, f + 0.2, b - 0.2, 3.82, 'concreto', 0x8d8b85);
  ventana('frente', 9.2, 12.4, 0.7, 2.5, f, {vidrio: VID, marco: OSC, nx: 4, ny: 1});
  aviso('frente', 9.7, 11.9, 2.95, 3.55, f - 0.02, 'TIENDA', {fondo: NAR, tinta: 0xffffff});

  // reddish pergola along the shop front
  caja(0.7, 8.9, 2.72, 2.92, 11.75, 11.87, 'metal', PER);
  caja(0.7, 8.9, 2.72, 2.92, 12.48, 12.62, 'metal', PER);
  for (let i = 0; i < 21; i++) {
    const x = 0.72 + i * 0.405;
    caja(x, x + 0.07, 2.9, 3.02, 11.7, 12.62, 'metal', PER);
  }
  for (const x of [0.75, 4.4, 8.7])
    caja(x, x + 0.12, 0, 2.75, 11.75, 11.87, 'metal', PER);

  // side and rear openings
  for (const z of [13.6, 15.9]) {
    ventana('izq', z, z + 1.2, 3.5, 5.0, 0, {vidrio: VID, marco: OSC, nx: 2, ny: 1, saliente: 0});
    ventana('der', z, z + 1.2, 1.3, 2.6, 12.9, {vidrio: VID, marco: OSC, nx: 2, ny: 1, saliente: 0});
  }
  pano('fondo', 5.8, 6.8, 0, 2.2, b, 'metal', 0x55585a);
}
