export const medidas = { ancho: 9.2, fondo: 18.7, alto: 6.62 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const RED = 0x8c3a34, WHITE = 0xe2dfd5, BEIGE = 0xc4ab88, COPE = 0xb9b2a6;
  const FRAME = 0xe6e4dc, GLASS = 0x59656c, GOLD = 0xb08a4e, GREY = 0x9a9890;
  const H = 6.0, P = 6.5, T = 6.62;

  // ---- Main two-storey body, stepped facade ----
  caja(0.1, 3.4, 0, H, 3.6, 11.15, 'ladrillo', RED);
  caja(3.4, 5.6, 0, H, 1.6, 11.15, 'ladrillo', RED);
  caja(5.6, 9.15, 0, H, 0.06, 11.15, 'ladrillo', RED);

  // Front parapets following the steps
  caja(0.1, 3.4, H, P, 3.6, 3.78, 'ladrillo', RED);
  caja(3.4, 5.6, H, P, 1.6, 1.78, 'ladrillo', RED);
  caja(5.6, 9.15, H, P, 0.06, 0.24, 'ladrillo', RED);
  caja(3.4, 3.58, H, P, 1.78, 3.78, 'ladrillo', RED);
  caja(5.6, 5.78, H, P, 0.24, 1.78, 'ladrillo', RED);
  // Side and back parapets
  caja(0.1, 0.26, H, P, 3.78, 11.15, 'liso', WHITE);
  caja(8.99, 9.15, H, P, 0.24, 11.15, 'liso', WHITE);
  caja(0.26, 8.99, H, P, 10.99, 11.15, 'liso', WHITE);

  // Pale copings
  caja(0.05, 3.34, P, T, 3.53, 3.83, 'concreto', COPE);
  caja(3.34, 5.54, P, T, 1.53, 1.83, 'concreto', COPE);
  caja(5.54, 9.2, P, T, 0, 0.29, 'concreto', COPE);
  caja(3.34, 3.63, P, T, 1.83, 3.83, 'concreto', COPE);
  caja(5.54, 5.83, P, T, 0.29, 1.83, 'concreto', COPE);
  caja(0.05, 0.3, P, T, 3.83, 11.19, 'concreto', COPE);
  caja(8.95, 9.2, P, T, 0.29, 11.19, 'concreto', COPE);
  caja(0.3, 8.95, P, T, 10.95, 11.19, 'concreto', COPE);

  // Roof: slab and low-slope fibre-cement sheets
  techo(0.26, 8.99, 3.78, 10.99, H + 0.02, 'concreto', 0x8d8b85);
  techo(3.58, 8.99, 1.78, 3.78, H + 0.02, 'concreto', 0x8d8b85);
  techo(5.78, 8.99, 0.24, 1.78, H + 0.02, 'concreto', 0x8d8b85);
  inclinado(0.26, 8.99, 6.4, 3.9, 6.06, 10.99, 'metal', GREY);
  for (let i = 0; i < 9; i++) {
    const x = 0.75 + i * 0.95;
    inclinado(x, x + 0.07, 6.43, 3.9, 6.09, 10.99, 'metal', 0x7e7c76);
  }
  cuad([0.26, H, 3.9], [8.99, H, 3.9], [8.99, 6.4, 3.9], [0.26, 6.4, 3.9], 'liso', GREY);

  // White rendered party walls
  pano('izq', 3.6, 11.15, 0, P, 0.085, 'liso', WHITE);
  pano('der', 0.06, 11.15, 0, P, 9.165, 'liso', 0xc9c7c0);
  pano('fondo', 0.1, 9.15, 0, P, 11.165, 'liso', WHITE);

  // ---- Rear wings around the patio ----
  const R = 5.5;
  caja(0.1, 5.2, 0, R, 11.15, 18.6, 'liso', WHITE);
  caja(5.2, 9.15, 0, R, 15.25, 18.55, 'liso', WHITE);
  caja(0.05, 5.25, R, R + 0.12, 11.19, 18.66, 'concreto', COPE);
  caja(5.25, 9.2, R, R + 0.12, 15.2, 18.6, 'concreto', COPE);
  techo(0.2, 5.1, 11.3, 18.5, R + 0.14, 'metal', GREY);
  techo(5.3, 9.05, 15.35, 18.45, R + 0.14, 'metal', GREY);
  caja(9.0, 9.15, 0, 2.6, 11.15, 15.25, 'liso', WHITE);

  // Patio and back windows
  for (const y of [1.0, 3.75]) {
    ventana('der', 12.0, 14.3, y, y + 1.25, 5.2, {vidrio: GLASS, marco: FRAME, nx: 3});
    ventana('frente', 6.2, 8.2, y, y + 1.25, 15.25, {vidrio: GLASS, marco: FRAME, nx: 3});
    ventana('fondo', 6.0, 8.4, y, y + 1.25, 11.17, {vidrio: GLASS, marco: FRAME, nx: 3});
    ventana('fondo', 1.2, 3.4, y, y + 1.25, 18.6, {vidrio: GLASS, marco: FRAME, nx: 3});
    ventana('fondo', 6.0, 8.2, y, y + 1.25, 18.55, {vidrio: GLASS, marco: FRAME, nx: 3});
  }

  // ---- Beige ground-floor base ----
  const B = 1.55;
  pano('frente', 0.1, 3.4, 0, B, 3.58, 'liso', BEIGE);
  pano('izq', 1.6, 3.6, 0, B, 3.38, 'liso', BEIGE);
  pano('frente', 3.4, 5.6, 0, B, 1.58, 'liso', BEIGE);
  pano('izq', 0.06, 1.6, 0, B, 5.58, 'liso', BEIGE);
  pano('frente', 5.6, 9.15, 0, B, 0.04, 'liso', BEIGE);

  // ---- Upper windows, with sills and security bars ----
  const alta = (a0, a1, y0, y1, p, nx, bars) => {
    ventana('frente', a0, a1, y0, y1, p, {vidrio: GLASS, marco: FRAME, grosor: 0.09, saliente: 0.06, nx: nx, ny: 1});
    caja(a0 - 0.08, a1 + 0.08, y0 - 0.1, y0, p - 0.1, p, 'concreto', 0xc8c1b4);
    const w = (a1 - a0 - 0.12) / bars;
    for (let i = 1; i < bars; i++) {
      const x = a0 + 0.06 + i * w;
      pano('frente', x - 0.011, x + 0.011, y0 + 0.03, y1 - 0.03, p - 0.05, 'metal', FRAME);
    }
    const ym = y0 + (y1 - y0) * 0.68;
    pano('frente', a0 + 0.04, a1 - 0.04, ym - 0.025, ym + 0.025, p - 0.055, 'metal', FRAME);
  };
  alta(0.7, 2.95, 3.65, 4.95, 3.6, 4, 14);
  alta(3.8, 5.3, 3.65, 4.95, 1.6, 3, 10);
  alta(6.05, 8.75, 3.6, 4.95, 0.06, 4, 18);

  // Rental sign in the left window
  aviso('frente', 1.2, 2.35, 3.8, 4.45, 3.52, 'SE ARRIENDA', {fondo: 0xf0f0ee, tinta: 0x34508f});

  // Small niche ornament above the middle window
  caja(4.42, 4.66, 5.5, 5.8, 1.53, 1.6, 'liso', 0x2f2928);
  caja(4.49, 4.59, 5.53, 5.74, 1.49, 1.53, 'liso', 0xe8e4da);
  // Round lamp / meter on the right volume
  caja(5.78, 5.94, 2.75, 2.92, -0.04, 0.06, 'liso', 0xe4e0d6);

  // ---- Ground floor: left bay ----
  ventana('frente', 0.45, 1.85, 0.85, 2.5, 3.58, {vidrio: 0x48525a, marco: FRAME, nx: 4, ny: 2});
  caja(2.05, 3.1, 0, 2.5, 3.52, 3.6, 'metal', FRAME);
  pano('frente', 2.13, 3.02, 0.08, 1.2, 3.51, 'metal', 0xc9c8c1);
  pano('frente', 2.13, 3.02, 1.28, 2.42, 3.51, 'vidrio', GLASS);
  for (let i = 1; i < 5; i++) {
    const x = 2.13 + i * 0.178;
    pano('frente', x - 0.012, x + 0.012, 1.28, 2.42, 3.5, 'metal', FRAME);
  }
  caja(0.3, 3.4, 2.74, 2.92, 2.6, 3.6, 'concreto', 0xa39a8c);
  caja(0.26, 3.4, 2.92, 2.98, 2.55, 3.6, 'concreto', 0x6f6861);

  // ---- Ground floor: middle bay ----
  caja(3.65, 4.55, 0, 2.5, 1.52, 1.6, 'liso', 0x6b4a34);
  pano('frente', 3.75, 4.45, 0.15, 1.15, 1.51, 'liso', 0x7d583e);
  pano('frente', 3.75, 4.45, 1.3, 2.35, 1.51, 'vidrio', GLASS);
  ventana('frente', 4.65, 5.45, 0.9, 2.5, 1.58, {vidrio: 0x48525a, marco: FRAME, nx: 2, ny: 2});
  caja(3.4, 5.6, 2.74, 2.92, 0.65, 1.6, 'concreto', 0xa39a8c);
  caja(3.36, 5.6, 2.92, 2.98, 0.6, 1.6, 'concreto', 0x6f6861);

  // ---- Ground floor: right bay ----
  ventana('frente', 6.05, 8.75, 0.95, 2.45, 0.04, {vidrio: 0x48525a, marco: FRAME, grosor: 0.09, nx: 5, ny: 2});
  caja(5.97, 8.83, 0.85, 0.95, -0.05, 0.06, 'concreto', 0xc8c1b4);
  for (let i = 1; i < 18; i++) {
    const x = 6.05 + i * 0.15;
    pano('frente', x - 0.011, x + 0.011, 1.0, 2.4, -0.03, 'metal', FRAME);
  }

  // ---- Ochre front-yard fence closing the recess ----
  const F = 2.1, zf = 0.14;
  for (const x of [0.1, 1.9, 3.7, 5.5]) {
    caja(x, x + 0.1, 0, F + 0.08, zf - 0.05, zf + 0.05, 'metal', GOLD);
  }
  for (const x of [0.2, 2.0, 3.8]) {
    baranda('frente', x, x + 1.7, 0, zf, {alto: F, color: GOLD, cada: 0.14});
    caja(x, x + 1.7, 0.1, 0.17, zf - 0.025, zf + 0.025, 'metal', GOLD);
    caja(x, x + 1.7, 1.05, 1.12, zf - 0.025, zf + 0.025, 'metal', GOLD);
    caja(x, x + 1.7, 1.75, 1.81, zf - 0.025, zf + 0.025, 'metal', GOLD);
  }
}
