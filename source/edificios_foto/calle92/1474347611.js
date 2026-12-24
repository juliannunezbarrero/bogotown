export const medidas = { ancho: 26, fondo: 28.9, alto: 35.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xa58d72, BRICK2 = 0x8a7158, SLATE = 0x343840, SLATE2 = 0x40454e;
  const DARK = 0x24272d, SLAB = 0xa3a39f, SOFFIT = 0xb9b8b3, RAIL = 0x17181b, FRAME = 0x1d1f23;
  const X0 = 2.2, X1 = 23.8, ZB = 23, N = 10, H = 2.85, F0 = 4.3;
  const ROOF = F0 + N * H;
  // downward-facing surfaces (undersides)
  const bajo = (x0, x1, z0, z1, y, c) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', c);

  // ---------- main tower ----------
  caja(X0, X1, 4.08, ROOF, 0, ZB, 'ladrillo', BRICK);

  // ---------- ground floor ----------
  caja(X0, 16.8, 0, 4.08, 0.8, ZB, 'ladrillo', BRICK);
  caja(X0, 5, 0, 3.1, 0, 0.8, 'ladrillo', BRICK);
  caja(X0, X1, 3.1, 4.08, 0, 0.8, 'ladrillo', BRICK);
  caja(21.1, X1, 0, 4.08, 0, ZB, 'ladrillo', BRICK);
  bajo(5, 16.8, 0, 0.8, 3.1, 0x6b6257);
  // recessed lobby glazing
  pano('frente', 5, 16.8, 0, 3.1, 0.78, 'liso', DARK);
  rejilla(5.1, 14.7, 0.5, 3.0, 5, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 0.76, { vidrio: 0x3b454c, marco: FRAME, nx: 2 });
  }, { margenX: 0.12, margenY: 0 });
  // glass entrance
  ventana('frente', 15.1, 16.75, 0.05, 3.05, 0.76, { vidrio: 0x82969b, marco: 0x8d9294, nx: 2, grosor: 0.05 });
  caja(15.86, 15.91, 0.7, 1.9, 0.6, 0.76, 'metal', 0xc3c6c7);
  // open garage passage
  caja(16.8, 21.1, 0, 4.08, 9, ZB, 'liso', 0x25262b);
  pano('der', 0.8, 9, 0, 3.1, 16.82, 'liso', 0x25262b);
  pano('izq', 0.8, 9, 0, 3.1, 21.08, 'liso', 0x55504a);
  techo(16.8, 21.1, 0, 9, 0.03, 'concreto', 0x8f8f8b);
  bajo(16.8, 21.1, 0, 9, 3.1, 0x4a4a4c);
  caja(19.7, 20.3, 0, 3.1, 3, 3.6, 'concreto', 0xa7a59d);
  caja(19.67, 20.33, 0, 0.75, 2.97, 3.63, 'liso', 0x24262b);
  caja(19.66, 20.34, 0.75, 0.87, 2.96, 3.64, 'liso', 0xd59b32);
  pano('frente', 17.2, 18.6, 0.05, 0.17, 8.97, 'liso', 0xd6a52f);
  pano('frente', 18.9, 20.7, 0.05, 0.17, 8.97, 'liso', 0xd6a52f);
  // dark beam beneath the first balcony
  caja(3.4, 22.3, 3.7, 4.08, -0.5, 0, 'liso', DARK);
  bajo(3.4, 22.3, -0.5, 0, 3.7, DARK);

  // building signs
  caja(22.05, 23.65, 1.55, 2.9, -0.08, 0, 'metal', 0xa9aea9);
  aviso('frente', 22.42, 23.6, 1.75, 2.6, -0.1, 'LA TOSCANA', { fondo: 0xa9aea9, tinta: 0x20242a });
  for (let k = 0; k < 3; k++)
    pano('frente', 22.13 + k * 0.1, 22.2 + k * 0.1, 2.08, 2.42 + k * 0.07, -0.1, 'liso', 0x55a03c);
  aviso('frente', 22.2, 23.65, 1.2, 1.45, -0.04, 'CALLE 92 # 17-31', { fondo: 0xb8bcb9, tinta: 0x24272b });

  // brick planters and entrance ramp rail
  caja(X0, 14.7, 0, 0.6, -1.5, -1.25, 'ladrillo', BRICK2);
  caja(X0, 14.7, 0, 0.48, -1.25, 0, 'liso', 0x33482a);
  caja(14.7, 14.95, 0, 0.7, -1.5, 0.8, 'ladrillo', BRICK2);
  caja(21.3, 26, 0, 0.6, -1.5, -1.25, 'ladrillo', BRICK2);
  caja(21.3, 26, 0, 0.48, -1.25, 0, 'liso', 0x3b5530);
  caja(16.85, 17.05, 0, 0.35, -1.5, 0.8, 'ladrillo', BRICK2);
  caja(16.92, 16.98, 0.35, 1.1, -1.4, -1.34, 'metal', 0x92979a);
  caja(16.92, 16.98, 0.35, 1.1, 0.5, 0.56, 'metal', 0x92979a);
  caja(16.92, 16.98, 1.05, 1.11, -1.4, 0.56, 'metal', 0x92979a);
  // side passage walls
  caja(0, X0, 0, 2.4, 3, 3.25, 'ladrillo', BRICK2);
  caja(X1, 26, 0, 2.4, 3, 3.25, 'ladrillo', BRICK2);

  // ---------- ten balcony storeys ----------
  const glass = [0x9fb0b8, 0x7e929e, 0xb5bfc1, 0x8a9ca6, 0x687c89];
  const zr = -1.36;
  for (let i = 0; i < N; i++) {
    const y = F0 + i * H;
    // continuous slab
    caja(X0, X1, y - 0.22, y, -1.4, 0, 'concreto', SLAB);
    bajo(X0, X1, -1.4, 0, y - 0.22, SOFFIT);

    // four large panes on each side of the slate core
    rejilla(3.4, 9.8, y + 0.04, y + 2.25, 4, 1, (a0, a1, y0, y1, c) => {
      ventana('frente', a0, a1, y0, y1, -0.02, { vidrio: glass[(i * 2 + c) % 5], marco: FRAME, grosor: 0.06 });
    }, { margenX: 0, margenY: 0 });
    rejilla(15.5, 22.3, y + 0.04, y + 2.25, 4, 1, (a0, a1, y0, y1, c) => {
      ventana('frente', a0, a1, y0, y1, -0.02, { vidrio: glass[(i * 3 + c + 2) % 5], marco: FRAME, grosor: 0.06 });
    }, { margenX: 0, margenY: 0 });
    // charcoal lintels
    caja(3.4, 9.8, y + 2.25, y + 2.63, -0.28, 0, 'liso', DARK);
    caja(15.5, 22.3, y + 2.25, y + 2.63, -0.28, 0, 'liso', DARK);

    // projecting slate frame with recessed window strip
    caja(9.8, 15.5, y, y + 0.9, -0.38, 0, 'liso', SLATE);
    caja(9.8, 10.7, y + 0.9, y + 2.63, -0.38, 0, 'liso', SLATE);
    caja(14.6, 15.5, y + 0.9, y + 2.63, -0.38, 0, 'liso', SLATE);
    caja(10.7, 14.6, y + 2.25, y + 2.63, -0.38, 0, 'liso', SLATE);
    bajo(10.7, 14.6, -0.38, 0, y + 2.25, DARK);
    pano('frente', 10.7, 14.6, y + 0.9, y + 2.25, -0.02, 'liso', SLATE2);
    ventana('frente', 10.72, 11.85, y + 0.92, y + 2.22, -0.04, { vidrio: glass[(i + 2) % 5], marco: FRAME });
    ventana('frente', 13.5, 14.58, y + 0.92, y + 2.22, -0.04, { vidrio: glass[(i + 4) % 5], marco: FRAME });

    // black bar railing
    caja(X0, X1, y + 0.96, y + 1.01, zr - 0.03, zr + 0.03, 'metal', RAIL);
    caja(X0, X1, y + 0.07, y + 0.11, zr - 0.02, zr + 0.02, 'metal', RAIL);
    caja(X0, X0 + 0.05, y + 0.96, y + 1.01, zr, 0, 'metal', RAIL);
    caja(X1 - 0.05, X1, y + 0.96, y + 1.01, zr, 0, 'metal', RAIL);
    const nb = 108;
    for (let b = 0; b <= nb; b++) {
      const x = X0 + 0.02 + b * (X1 - X0 - 0.06) / nb;
      cuad([x, y, zr], [x + 0.03, y, zr], [x + 0.03, y + 0.98, zr], [x, y + 0.98, zr], 'metal', RAIL);
    }
    for (let b = 1; b < 7; b++) {
      const z = zr + b * 0.195;
      cuad([X0 + 0.025, y, z], [X0 + 0.025, y, z + 0.03], [X0 + 0.025, y + 0.98, z + 0.03], [X0 + 0.025, y + 0.98, z], 'metal', RAIL);
      cuad([X1 - 0.025, y, z], [X1 - 0.025, y, z + 0.03], [X1 - 0.025, y + 0.98, z + 0.03], [X1 - 0.025, y + 0.98, z], 'metal', RAIL);
    }

    // side windows
    for (let k = 0; k < 3; k++) {
      const z = 5 + k * 6;
      ventana('der', z, z + 1.9, y + 0.75, y + 2.2, X1, { vidrio: glass[(i + k) % 5], marco: 0x34363a });
      ventana('izq', z, z + 1.9, y + 0.75, y + 2.2, X0, { vidrio: glass[(i + k + 1) % 5], marco: 0x34363a });
    }
    // inferred rear windows
    rejilla(3.2, 22.8, y + 0.7, y + 2.25, 4, 1, (a0, a1, y0, y1, c) => {
      ventana('fondo', a0, a1, y0, y1, ZB, { vidrio: glass[(i + c) % 5], marco: 0x34363a, nx: 2 });
    }, { margenX: 0.9, margenY: 0 });
  }

  // vertical brick fins on the side facades
  for (const z of [3.6, 8.7, 14.7, 20.4]) {
    caja(X1, X1 + 0.35, 0, ROOF, z, z + 0.6, 'ladrillo', BRICK2);
    caja(X0 - 0.35, X0, 0, ROOF, z, z + 0.6, 'ladrillo', BRICK2);
  }

  // low rear volume
  caja(X0, X1, 0, 3.6, ZB, 28.9, 'ladrillo', BRICK);
  techo(X0, X1, ZB, 28.9, 3.62, 'concreto', 0x8c8a84);
  rejilla(3.2, 22.8, 0.9, 2.6, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 28.82, { vidrio: 0x71828b, marco: 0x34363a, nx: 2, saliente: 0.05 });
    pano('fondo', a0, a1, y0, y1, 28.9, 'vidrio', 0x71828b);
  }, { margenX: 0.9, margenY: 0 });

  // ---------- roof ----------
  caja(X0, X1, ROOF - 0.2, ROOF + 0.08, -1.1, 0, 'liso', 0x3b3e44);
  bajo(X0, X1, -1.1, 0, ROOF - 0.2, 0x777977);
  techo(X0, X1, 0, ZB, ROOF + 0.03, 'concreto', 0x85837d);
  caja(X0, X1, ROOF, ROOF + 0.6, 0, 0.25, 'liso', SLATE);
  caja(X0, X1, ROOF, ROOF + 0.6, ZB - 0.25, ZB, 'ladrillo', BRICK);
  caja(X0, X0 + 0.25, ROOF, ROOF + 0.6, 0.25, ZB - 0.25, 'ladrillo', BRICK);
  caja(X1 - 0.25, X1, ROOF, ROOF + 0.6, 0.25, ZB - 0.25, 'ladrillo', BRICK);
  // brick chimneys
  for (const x of [10.6, 14.9]) {
    caja(x, x + 0.7, ROOF, ROOF + 1.7, 1.3, 2, 'ladrillo', 0x98765a);
    caja(x - 0.06, x + 0.76, ROOF + 1.7, ROOF + 1.8, 1.24, 2.06, 'concreto', 0x96918a);
  }
  // roof terrace handrail
  caja(3, 10, ROOF + 0.98, ROOF + 1.04, 0.1, 0.16, 'metal', RAIL);
  for (let k = 0; k <= 5; k++)
    caja(3 + k * 1.39, 3.05 + k * 1.39, ROOF + 0.6, ROOF + 1, 0.1, 0.16, 'metal', RAIL);
  // lift and stair enclosure
  caja(9.5, 16.5, ROOF, ROOF + 2.35, 9, 15, 'ladrillo', BRICK);
  caja(9.35, 16.65, ROOF + 2.35, ROOF + 2.5, 8.85, 15.15, 'concreto', 0x92908a);
  pano('frente', 12.4, 13.4, ROOF + 0.05, ROOF + 2.1, 8.97, 'metal', 0x4a4d51);
}
