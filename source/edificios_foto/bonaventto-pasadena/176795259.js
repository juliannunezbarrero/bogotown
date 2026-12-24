export const medidas = { ancho: 6.0, fondo: 16.5, alto: 4.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0x9c6049, BRICK2 = 0x8a523e, WHITE = 0xe6e3da, ROOF = 0x9d988d, ROOF2 = 0x8b867c;
  const WOOD = 0x4a3328, DOOR = 0x5a2a20, GLASS = 0x39444a, DARK = 0x35271f, CONC = 0x8f8a80;
  const CX = 3.0;

  // roof surface heights
  const F = { top: 3.3, s: 0.347, half: 2.35, z0: -0.6, z1: 4.55 };
  const R = { top: 3.9, s: 0.383, half: 2.98, z0: 4.2, z1: 16.4 };
  const hy = (r, x) => r.top - r.s * Math.abs(x - CX);

  // ---------- FRONT VOLUME ----------
  caja(1, 5, 0, 2.58, 0.35, 4.55, 'ladrillo', BRICK);
  caja(1, 2.1, 0, 2.58, 0, 0.35, 'ladrillo', BRICK);
  caja(4.0, 5, 0, 2.58, 0, 0.35, 'ladrillo', BRICK);
  caja(2.1, 4.0, 2.12, 2.58, 0, 0.35, 'liso', WHITE);
  caja(2.1, 4.0, 0, 0.1, 0.05, 0.35, 'concreto', CONC);

  // front gable: white centre, brick over the piers
  const gable = (r, xa, xb, yb, z, mat, col) =>
    cuad([xa, yb, z], [xb, yb, z], [xb, hy(r, xb), z], [xa, hy(r, xa), z], mat, col);
  gable(F, 1, 2.1, 2.58, 0, 'ladrillo', BRICK);
  gable(F, 2.1, 3, 2.58, 0, 'liso', WHITE);
  gable(F, 3, 4.0, 2.58, 0, 'liso', WHITE);
  gable(F, 4.0, 5, 2.58, 0, 'ladrillo', BRICK);

  // recessed entrance: barred window and brown door
  ventana('frente', 2.12, 3.38, 0.12, 2.1, 0.35, {vidrio: GLASS, marco: 0xd9d6cc, grosor: 0.05, saliente: 0.05, nx: 5, ny: 3});
  caja(3.4, 4.0, 0.1, 2.12, 0.28, 0.36, 'liso', DOOR);
  for (let i = 1; i < 4; i++) caja(3.4 + i * 0.15 - 0.01, 3.4 + i * 0.15 + 0.01, 0.15, 2.07, 0.265, 0.285, 'liso', 0x3f1c15);
  caja(3.45, 3.49, 1.0, 1.15, 0.24, 0.285, 'metal', 0xb0aca0);

  // small white grille window on left pier
  ventana('frente', 1.32, 1.8, 1.2, 1.8, 0, {vidrio: 0x59636a, marco: 0xf0eee8, grosor: 0.06, saliente: 0.05, nx: 3, ny: 3});
  // white notice board on right pier
  caja(4.1, 4.9, 1.1, 1.92, -0.04, 0.01, 'liso', 0xeceae4);
  caja(4.17, 4.32, 1.55, 1.75, -0.05, -0.03, 'liso', 0x6d7476);

  // Pasadena banner on the left wall
  caja(0.96, 1.01, 1.3, 2.2, 0.3, 1.95, 'liso', 0xb01f2c);
  aviso('izq', 0.32, 1.93, 1.52, 2.18, 0.95, 'Pasadena', {fondo: 0xb8202e, tinta: 0xf6dc62});
  pano('izq', 0.32, 1.93, 1.32, 1.5, 0.95, 'liso', 0xe9e5df);

  // three small windows on the right wall
  for (const z of [0.85, 2.05, 3.3]) {
    ventana('der', z, z + 0.55, 1.1, 2.0, 5, {vidrio: GLASS, marco: DARK, grosor: 0.06, saliente: 0.04, nx: 1, ny: 2});
    caja(4.98, 5.07, 1.02, 1.1, z - 0.05, z + 0.6, 'ladrillo', BRICK2);
  }

  // ---------- REAR VOLUME ----------
  const xl = 0.35, xr = 5.65, zb = 16.1;
  caja(xl, xr, 0, 2.85, 4.55, zb, 'ladrillo', BRICK);
  for (const z of [4.55, zb]) {
    gable(R, xl, 3, 2.85, z, 'ladrillo', BRICK);
    gable(R, 3, xr, 2.85, z, 'ladrillo', BRICK);
  }

  // narrow grille on the left return
  ventana('frente', 0.48, 0.88, 1.15, 2.1, 4.55, {vidrio: GLASS, marco: DARK, grosor: 0.05, saliente: 0.04, nx: 2, ny: 4});

  // left side windows
  for (const z of [7.6, 12.2]) {
    ventana('izq', z, z + 1.2, 1.05, 2.2, xl, {vidrio: GLASS, marco: DARK, grosor: 0.07, saliente: 0.05, nx: 3, ny: 2});
    caja(xl - 0.07, xl + 0.02, 0.97, 1.05, z - 0.06, z + 1.26, 'ladrillo', BRICK2);
  }
  // right side windows and door
  for (const z of [6.0, 8.7, 13.4]) {
    ventana('der', z, z + 1.1, 1.0, 2.2, xr, {vidrio: GLASS, marco: DARK, grosor: 0.07, saliente: 0.05, nx: 2, ny: 2});
    caja(xr - 0.02, xr + 0.07, 0.92, 1.0, z - 0.06, z + 1.16, 'ladrillo', BRICK2);
  }
  caja(xr - 0.02, xr + 0.05, 0.05, 2.15, 11.1, 12.0, 'liso', DOOR);
  caja(xr - 0.02, xr + 0.2, 0, 0.08, 11.0, 12.1, 'concreto', CONC);
  // back
  ventana('fondo', 1.2, 2.4, 1.05, 2.15, zb, {vidrio: GLASS, marco: DARK, nx: 2, ny: 2});
  ventana('fondo', 3.6, 4.8, 1.05, 2.15, zb, {vidrio: GLASS, marco: DARK, nx: 2, ny: 2});

  // ---------- CORRUGATED FIBRE-CEMENT ROOFS ----------
  const roof = (r) => {
    const n = Math.round((r.z1 - r.z0) / 0.12);
    const d = (r.z1 - r.z0) / n, ye = r.top - r.s * r.half;
    for (let i = 0; i < n; i++) {
      const za = r.z0 + i * d, zc = za + d;
      const a = i % 2 ? 0.05 : 0.01, b = i % 2 ? 0.01 : 0.05;
      const col = i % 2 ? ROOF : ROOF2;
      for (const s of [-1, 1]) {
        const xe = CX + s * r.half;
        cuad([CX, r.top + a, za], [CX, r.top + b, zc], [xe, ye + b, zc], [xe, ye + a, za], 'concreto', col);
      }
    }
    // ridge cap
    for (const s of [-1, 1]) {
      const x = CX + s * 0.2;
      cuad([CX, r.top + 0.075, r.z0], [CX, r.top + 0.075, r.z1], [x, hy(r, x) + 0.055, r.z1], [x, hy(r, x) + 0.055, r.z0], 'concreto', 0xaaa59a);
    }
  };
  roof(F);
  roof(R);

  // exposed timber purlin ends under the gable overhangs
  for (const x of [1.06, 2.0, 3, 4.0, 4.94]) {
    const y = hy(F, x) - 0.02;
    caja(x - 0.04, x + 0.04, y - 0.12, y, -0.52, 0.05, 'liso', WOOD);
  }
  for (const x of [0.45, 1.7, 3, 4.3, 5.55]) {
    const y = hy(R, x) - 0.02;
    caja(x - 0.04, x + 0.04, y - 0.12, y, 4.24, 4.6, 'liso', WOOD);
    caja(x - 0.04, x + 0.04, y - 0.12, y, zb - 0.05, 16.36, 'liso', WOOD);
  }
  // rafter tails under the side eaves
  const tails = (r, wl, wr, za, zc, n) => {
    for (let i = 0; i < n; i++) {
      const z = za + (zc - za) * i / (n - 1);
      const y = r.top - r.s * r.half;
      caja(CX - r.half + 0.04, wl + 0.02, y - 0.09, y, z - 0.035, z + 0.035, 'liso', WOOD);
      caja(wr - 0.02, CX + r.half - 0.04, y - 0.09, y, z - 0.035, z + 0.035, 'liso', WOOD);
    }
  };
  tails(F, 1, 5, 0.15, 4.3, 6);
  tails(R, xl, xr, 4.8, 15.9, 13);
}
