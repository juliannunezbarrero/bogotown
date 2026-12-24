export const medidas = { ancho: 22.8, fondo: 10.3, alto: 7.15 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0x9c5140, BLUE = 0x66717f, DARK = 0x424a55, BAND = 0x8d9298;
  const FASCIA = 0xc3c6c4, ROOF = 0xa9adab, WHITE = 0xd9dad6, GLASS = 0x46525c, CONC = 0xa09d95;
  const F = 0.7, L = 2.2, H1 = 3.1, HM = 6.3, HL = 5.95;

  // ---------- Volumes: brick ground floor, blue-grey upper floor ----------
  const vol = (x0, x1, z0, z1, h) => {
    caja(x0, x1, 0, H1, z0, z1, 'ladrillo', BRICK);
    caja(x0, x1, H1, h, z0, z1, 'liso', BLUE);
  };
  vol(4.7, 22.7, F, 7.3, HM);
  vol(9.5, 22.7, 7.3, 10.2, HM);
  vol(0, 4.7, L, 10.2, HL);
  vol(4.7, 5.9, 7.3, 10.2, HL);

  // ---------- Bands and plinths ----------
  caja(4.7, 22.7, H1 - 0.12, H1 + 0.14, F - 0.1, F, 'concreto', BAND);
  caja(0, 4.7, H1 - 0.12, H1 + 0.14, L - 0.1, L, 'concreto', BAND);
  caja(4.7, 22.7, 0, 0.35, F - 0.05, F, 'concreto', CONC);
  caja(0, 4.7, 0, 0.35, L - 0.05, L, 'concreto', CONC);
  // dark strip beneath the eaves
  caja(4.7, 22.7, 5.9, HM, F - 0.05, F, 'liso', DARK);
  caja(0, 4.7, 5.65, HL, L - 0.05, L, 'liso', DARK);

  // ---------- Main roof: thin light eave and shallow metal slopes ----------
  caja(4.55, 22.8, HM, 6.5, 0.05, 7.3, 'metal', FASCIA);
  caja(9.5, 22.8, HM, 6.5, 7.3, 10.25, 'metal', FASCIA);
  const gable = (x, y0, y1, z0, zr, z1) =>
    cuad([x, y0, z0], [x, y1, zr], [x, y1, zr], [x, y0, z1], 'liso', BLUE);
  inclinado(4.55, 22.8, 6.5, 0.05, 6.9, 5, 'metal', ROOF);
  inclinado(4.55, 9.5, 6.9, 5, 6.5, 7.3, 'metal', ROOF);
  inclinado(9.5, 22.8, 6.9, 5, 6.5, 10.25, 'metal', ROOF);
  gable(4.55, 6.5, 6.9, 0.05, 5, 7.3);
  gable(9.5, 6.5, 6.9, 0.05, 5, 10.25);
  gable(22.8, 6.5, 6.9, 0.05, 5, 10.25);
  // roof sheet ribs on the street slope
  for (let i = 0; i < 18; i++) {
    const x = 5 + i * 1.02;
    inclinado(x, x + 0.07, 6.52, 0.05, 6.92, 5, 'metal', 0x8f9493);
  }

  // ---------- Left wing roof, lower and set back ----------
  caja(0, 4.7, HL, 6.12, 1.7, 7.3, 'metal', FASCIA);
  caja(0, 5.9, HL, 6.12, 7.3, 10.25, 'metal', FASCIA);
  inclinado(0, 4.7, 6.12, 1.7, 6.42, 6, 'metal', ROOF);
  inclinado(0, 4.7, 6.42, 6, 6.12, 10.25, 'metal', ROOF);
  gable(0, 6.12, 6.42, 1.7, 6, 10.25);
  gable(4.7, 6.12, 6.42, 1.7, 6, 10.25);

  // ---------- Dark roof vents ----------
  for (const x of [12.0, 13.4]) {
    caja(x + 0.15, x + 0.75, 6.7, 7.0, 4.7, 5.3, 'metal', 0x55595c);
    caja(x, x + 0.9, 7.0, 7.15, 4.55, 5.45, 'metal', 0x33373a);
  }

  // ---------- Street windows ----------
  const wf = (a0, a1, y0, y1, p, nx, ny) => {
    ventana('frente', a0, a1, y0, y1, p, {vidrio: GLASS, marco: WHITE, nx, ny, grosor: 0.08});
    caja(a0 - 0.08, a1 + 0.08, y0 - 0.12, y0, p - 0.12, p, 'concreto', CONC);
  };
  // left wing: a wide window on each floor
  wf(0.6, 4.0, 4.0, 5.3, L, 4, 1);
  wf(0.6, 4.0, 1.05, 2.5, L, 4, 1);
  // main block, upper floor
  wf(6.5, 9.3, 4.0, 5.6, F, 3, 1);
  wf(12.4, 15.0, 4.0, 5.6, F, 3, 1);
  wf(15.9, 16.6, 4.7, 5.5, F, 1, 1);
  wf(18.1, 20.7, 4.0, 5.6, F, 3, 1);
  // main block, ground floor
  wf(5.6, 8.2, 1.05, 2.6, F, 3, 1);
  wf(12.0, 13.7, 1.05, 2.6, F, 2, 1);
  wf(14.7, 15.5, 1.05, 2.6, F, 1, 2);
  wf(16.4, 17.7, 1.05, 2.6, F, 2, 1);
  wf(20.2, 22.2, 1.05, 2.6, F, 3, 1);

  // glazed entrance with canopy
  ventana('frente', 9.4, 11.2, 0.05, 2.5, F - 0.05, {vidrio: GLASS, marco: DARK, nx: 2, ny: 1});
  caja(9.1, 11.5, 2.65, 2.8, F - 0.75, F, 'metal', DARK);

  // slim vertical joints and downpipes
  for (const x of [4.75, 11.7, 17.3, 22.5])
    caja(x, x + 0.14, H1 + 0.14, 5.9, F - 0.06, F, 'liso', DARK);
  caja(18.6, 18.72, 0.35, H1 - 0.12, F - 0.1, F, 'metal', BAND);

  // ---------- Right side ----------
  const wr = (a0, a1, y0, y1, nx) =>
    ventana('der', a0, a1, y0, y1, 22.7, {vidrio: GLASS, marco: WHITE, nx, ny: 1});
  wr(2.0, 4.0, 4.0, 5.5, 2);
  wr(6.6, 8.6, 4.0, 5.5, 2);
  wr(2.0, 4.0, 1.05, 2.5, 2);
  wr(6.6, 8.6, 1.05, 2.5, 2);
  caja(22.7, 22.77, H1 - 0.12, H1 + 0.14, F, 10.2, 'concreto', BAND);

  // ---------- Back ----------
  const wb = (a0, a1, y0, y1, p, nx) =>
    ventana('fondo', a0, a1, y0, y1, p, {vidrio: GLASS, marco: WHITE, nx, ny: 1});
  for (const x of [10.4, 13.6, 16.8, 20.0]) {
    wb(x, x + 1.8, 4.0, 5.4, 10.2, 2);
    wb(x, x + 1.8, 1.1, 2.5, 10.2, 2);
  }
  wb(1.6, 4.2, 4.0, 5.3, 10.2, 3);
  wb(1.6, 4.2, 1.1, 2.5, 10.2, 3);
  wb(6.8, 8.6, 4.0, 5.4, 7.3, 2);
  // service door inside the rear recess
  caja(7.1, 8.1, 0, 2.2, 7.3, 7.36, 'metal', DARK);
}
