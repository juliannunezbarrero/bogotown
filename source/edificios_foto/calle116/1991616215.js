export const medidas = { ancho: 22.9, fondo: 13.5, alto: 21.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xa4583f, BRICK2 = 0x8f4b37, WHITE = 0xd9d9d5, GREY = 0x5d636b,
        MID = 0x9b9a98, DARK = 0x3a3f46, GLASS = 0x9fb0b8, GLASSD = 0x55646e,
        FRAME = 0xc9cccd, CONC = 0xaaa69e;
  const X0 = 0.15, X1 = 22.75, ZF = 1.0, ZM = 8.8, ZB = 13.35;
  const BX0 = 4.2, BX1 = 18.2;
  const G = 3.0, H = 2.8, N = 5, TOP = G + H * N;
  const XG = 8.2; // boundary between grey bay and brick bay

  // ---------- main volumes ----------
  caja(X0, X1, 0, TOP, ZF, ZM, 'concreto', MID);
  caja(BX0, BX1, 0, TOP, ZM, ZB, 'concreto', MID);

  // ---------- upper floors, main facade ----------
  for (let i = 0; i < N; i++) {
    const y = G + H * i;

    // toothed brick corner at the left end
    caja(X0, i % 2 ? 1.5 : 1.0, y, y + 1.4, 0.55, ZF, 'ladrillo', BRICK);
    caja(X0, 1.0, y + 1.4, y + H, 0.75, ZF, 'ladrillo', BRICK2);

    // grey bay: dark spandrels with wide windows
    caja(1.5, XG, y, y + 1.0, 0.75, ZF, 'liso', GREY);
    caja(1.5, XG, y + 2.6, y + H, 0.75, ZF, 'liso', WHITE);
    rejilla(1.5, XG - 0.1, y + 1.0, y + 2.6, 2, 1, (a0, a1, y0, y1) => {
      ventana('frente', a0, a1, y0, y1, ZF,
        {vidrio: GLASS, marco: FRAME, nx: 3, ny: 1, saliente: 0.08});
    }, {margenX: 0.12, margenY: 0.03});

    // brick bay: projecting brick bands, pale ribbon windows
    caja(XG, X1, y + 0.18, y + 1.15, 0.2, ZF, 'ladrillo', BRICK);
    caja(XG, X1, y, y + 0.18, 0.12, ZF, 'liso', WHITE);
    caja(XG, X1, y + 1.15, y + H, 0.5, ZF, 'liso', WHITE);
    rejilla(XG, X1, y + 1.15, y + 2.72, 4, 1, (a0, a1, y0, y1) => {
      ventana('frente', a0, a1, y0, y1, 0.5,
        {vidrio: GLASS, marco: FRAME, nx: 3, ny: 1});
    }, {margenX: 0.14, margenY: 0.04});
  }
  // vertical fin between both bays
  caja(XG - 0.12, XG + 0.12, G, TOP, 0.1, ZF, 'liso', WHITE);

  // ---------- ground floor ----------
  caja(X0, 4.6, 0, G, 0.75, ZF, 'ladrillo', BRICK2);
  ventana('frente', 1.0, 4.0, 1.2, 2.6, 0.75, {vidrio: GLASSD, marco: DARK, nx: 3});
  // entrance reached by steps
  for (let s = 0; s < 5; s++) {
    caja(5.0, 7.9, s * 0.16, (s + 1) * 0.16, -1.1 + s * 0.32, ZF, 'concreto', 0xb58a6c);
  }
  ventana('frente', 5.2, 7.7, 0.8, 2.75, ZF, {vidrio: GLASSD, marco: DARK, nx: 3});
  caja(4.7, 8.1, 2.8, 3.0, -0.5, ZF, 'concreto', WHITE);
  // brick planters flanking the steps
  caja(0.6, 4.9, 0, 0.85, -1.1, 0.75, 'ladrillo', BRICK);
  techo(0.75, 4.75, -0.95, 0.7, 0.87, 'liso', 0x4d6637);
  caja(8.0, 14.6, 0, 0.85, -1.1, ZF, 'ladrillo', BRICK);
  techo(8.15, 14.45, -0.95, 0.95, 0.87, 'liso', 0x4d6637);
  // ground floor windows and garage
  rejilla(8.3, 14.6, 1.15, 2.75, 2, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, ZF, {vidrio: GLASSD, marco: DARK, nx: 3});
  }, {margenX: 0.15, margenY: 0});
  caja(14.6, 15.1, 0, G, 0.2, ZF, 'ladrillo', BRICK);
  caja(15.4, 20.6, 0, 2.5, 0.92, ZF, 'metal', 0x777c80);
  for (let k = 1; k < 6; k++) {
    caja(15.4, 20.6, k * 0.41, k * 0.41 + 0.04, 0.88, 0.92, 'metal', DARK);
  }
  caja(20.9, X1, 0, G, 0.2, ZF, 'ladrillo', BRICK);

  // ---------- left side ----------
  for (let i = 0; i < N; i++) {
    const y = G + H * i;
    caja(0.05, X0, y, y + 1.4, ZF, i % 2 ? 3.2 : 2.6, 'ladrillo', BRICK);
    caja(0.05, X0, y + 1.4, y + H, ZF, 2.0, 'ladrillo', BRICK2);
    caja(0.08, X0, y, y + 0.2, 3.2, ZM, 'liso', WHITE);
    ventana('izq', 4.0, 5.6, y + 1.05, y + 2.45, X0, {vidrio: GLASS, marco: FRAME, nx: 2});
    ventana('izq', 6.5, 8.1, y + 1.05, y + 2.45, X0, {vidrio: GLASS, marco: FRAME, nx: 2});
  }
  pano('izq', ZF, ZM, 0, G, X0 - 0.02, 'ladrillo', BRICK2);

  // ---------- right side: mostly blank party wall ----------
  for (let i = 0; i < N; i++) {
    const y = G + H * i;
    caja(X1, 22.83, y, y + 0.2, ZF, ZM, 'liso', WHITE);
    caja(X1, 22.83, y + 0.2, y + 1.15, ZF, 2.6, 'ladrillo', BRICK);
    ventana('der', 5.2, 6.6, y + 1.1, y + 2.3, X1, {vidrio: GLASS, marco: FRAME, nx: 2});
  }

  // ---------- back ----------
  for (let i = 0; i < N; i++) {
    const y = G + H * i;
    caja(BX0, BX1, y, y + 0.2, ZB, 13.43, 'liso', WHITE);
    rejilla(BX0, BX1, y + 1.0, y + 2.5, 4, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: GLASS, marco: FRAME, nx: 2});
    }, {margenX: 0.6, margenY: 0});
    ventana('fondo', 1.2, 3.2, y + 1.0, y + 2.5, ZM, {vidrio: GLASS, marco: FRAME, nx: 2});
    ventana('fondo', 19.4, 21.6, y + 1.0, y + 2.5, ZM, {vidrio: GLASS, marco: FRAME, nx: 2});
    ventana('izq', 10.3, 11.9, y + 1.0, y + 2.4, BX0, {vidrio: GLASS, marco: FRAME, nx: 2});
    ventana('der', 10.3, 11.9, y + 1.0, y + 2.4, BX1, {vidrio: GLASS, marco: FRAME, nx: 2});
  }
  rejilla(BX0, BX1, 1.0, 2.5, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: GLASSD, marco: DARK, nx: 2});
  }, {margenX: 0.6, margenY: 0});

  // ---------- roof terrace: slab, parapets, railings ----------
  caja(0, 22.9, TOP, TOP + 0.25, 0.1, 8.95, 'concreto', CONC);
  caja(BX0 - 0.1, BX1 + 0.1, TOP, TOP + 0.25, 8.95, 13.5, 'concreto', CONC);
  const R = TOP + 0.25;
  caja(0.1, XG, R, R + 0.35, 0.2, 0.4, 'liso', GREY);
  caja(XG, 22.8, R, R + 0.35, 0.2, 0.4, 'ladrillo', BRICK);
  baranda('frente', 0.1, 22.8, R + 0.35, 0.3, {alto: 0.75, color: 0x8a9095, cada: 0.45});
  baranda('izq', 0.3, 8.8, R, 0.15, {alto: 1.1, color: 0x8a9095, cada: 0.45});
  baranda('der', 0.3, 8.8, R, 22.75, {alto: 1.1, color: 0x8a9095, cada: 0.45});
  caja(BX0, BX1, R, R + 0.7, 13.25, 13.45, 'concreto', MID);

  // ---------- set-back dark penthouse ----------
  const P = 19.85;
  caja(2.2, 20.4, R, P, 2.8, 8.6, 'liso', DARK);
  caja(1.9, 20.7, P, P + 0.2, 2.3, 8.8, 'liso', GREY);
  rejilla(2.4, 20.2, R + 0.15, P - 0.15, 6, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 2.8, {vidrio: GLASSD, marco: 0x81888d, nx: 3});
  }, {margenX: 0.12, margenY: 0});
  ventana('izq', 3.4, 5.8, R + 0.4, P - 0.2, 2.2, {vidrio: GLASSD, marco: 0x81888d, nx: 2});
  ventana('der', 3.4, 5.8, R + 0.4, P - 0.2, 20.4, {vidrio: GLASSD, marco: 0x81888d, nx: 2});
  rejilla(3.0, 19.6, R + 0.7, P - 0.3, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 8.6, {vidrio: GLASSD, marco: 0x81888d, nx: 2});
  }, {margenX: 0.8, margenY: 0});

  // lift overrun and rooftop equipment
  caja(9.4, 13.0, P + 0.2, 21.1, 5.0, 8.0, 'concreto', MID);
  caja(9.3, 13.1, 21.1, 21.2, 4.9, 8.1, 'concreto', CONC);
  caja(15.6, 17.0, P + 0.2, 20.8, 5.6, 7.0, 'metal', 0x9aa0a3);
}
