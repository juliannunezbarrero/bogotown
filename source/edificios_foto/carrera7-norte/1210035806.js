export const medidas = { ancho: 21.4, fondo: 16.0, alto: 16.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa8684b, BR2 = 0x9c5f45, GR = 0x74776c, MA = 0x22272c, NE = 0x1b1d20;
  const VO = 0x4c5a66, VM = 0x6f7f8b, VC = 0xc3cacb, RO = 0xb9bdbd, TE = 0x85837c;
  const P = 2.8, N = 4;

  // Prism whose top slopes along x
  function prismaX(x0, x1, z0, z1, yb, ya, yc, col, mat, roof){
    const m = Math.min(ya, yc) - 0.5;
    caja(x0, x1, yb, m, z0, z1, mat, col);
    cuad([x0, m, z0], [x1, m, z0], [x1, yc, z0], [x0, ya, z0], mat, col);
    cuad([x1, m, z1], [x0, m, z1], [x0, ya, z1], [x1, yc, z1], mat, col);
    pano('izq', z0, z1, m, ya, x0, mat, col);
    pano('der', z0, z1, m, yc, x1, mat, col);
    cuad([x0, ya, z0], [x1, yc, z0], [x1, yc, z1], [x0, ya, z1], 'metal', roof);
  }
  // Prism whose top slopes along z
  function prismaZ(x0, x1, z0, z1, yb, ya, yc, col, mat, roof){
    const m = Math.min(ya, yc) - 0.5;
    caja(x0, x1, yb, m, z0, z1, mat, col);
    cuad([x1, m, z0], [x1, m, z1], [x1, yc, z1], [x1, ya, z0], mat, col);
    cuad([x0, m, z1], [x0, m, z0], [x0, ya, z0], [x0, yc, z1], mat, col);
    pano('frente', x0, x1, m, ya, z0, mat, col);
    pano('fondo', x0, x1, m, yc, z1, mat, col);
    inclinado(x0, x1, ya, z0, yc, z1, 'metal', roof);
  }

  // ---------- MASSING ----------
  // left half (lower half-level)
  caja(1.0, 10.9, 0, 12.4, 4.0, 14.1, 'ladrillo', BR);
  techo(1.1, 10.8, 4.1, 14.0, 12.43, 'concreto', TE);
  caja(6.4, 10.9, 0, 12.1, 3.35, 4.0, 'ladrillo', BR);
  caja(6.4, 10.95, 12.1, 12.45, 3.28, 4.1, 'liso', GR);
  // left corner bay
  caja(0.5, 1.4, 0, 12.1, 3.45, 8.6, 'ladrillo', BR);
  caja(0.42, 1.4, 12.1, 12.45, 3.38, 8.66, 'liso', GR);
  // notched brick blade on the left
  prismaX(1.4, 3.2, 3.0, 5.4, 0, 13.7, 13.1, BR, 'ladrillo', BR2);
  // stair strip and gabled tower
  prismaX(3.2, 4.2, 3.3, 7.5, 0, 12.4, 13.06, GR, 'liso', RO);
  prismaX(4.2, 6.4, 2.95, 7.5, 0, 13.12, 14.5, BR, 'ladrillo', RO);
  // gable set back above the roof
  prismaX(8.6, 10.9, 6.0, 9.2, 12.3, 14.5, 13.9, BR, 'ladrillo', RO);
  // right half (upper half-level)
  caja(10.9, 18.2, 0, 14.0, 3.6, 16.0, 'ladrillo', BR);
  techo(11.0, 19.3, 9.2, 15.9, 14.03, 'concreto', TE);
  techo(15.3, 18.1, 3.6, 9.2, 14.03, 'concreto', TE);
  prismaX(10.9, 14.2, 3.58, 8.0, 0, 15.3, 14.25, BR, 'ladrillo', BR2);
  caja(14.2, 15.25, 0, 14.25, 3.58, 8.0, 'ladrillo', BR);
  // right rear volume
  caja(18.2, 19.4, 0, 14.0, 9.1, 16.0, 'ladrillo', BR);
  // right side towers and stair strip
  prismaZ(17.3, 18.5, 3.0, 5.2, 0, 15.95, 15.0, BR, 'ladrillo', BR2);
  prismaZ(17.3, 18.24, 5.2, 6.4, 0, 14.6, 14.6, GR, 'liso', RO);
  prismaZ(17.3, 18.5, 6.4, 9.1, 0, 14.6, 15.2, BR, 'ladrillo', BR2);
  // projecting right bay over a recessed base
  caja(15.25, 18.2, 0, 14.0, 2.9, 3.6, 'ladrillo', BR);
  caja(15.6, 20.7, 0, 2.0, 0.95, 3.0, 'ladrillo', BR2);
  caja(15.2, 21.2, 1.95, 2.13, 0.45, 3.0, 'liso', GR);
  caja(15.25, 21.15, 2.13, 13.75, 0.5, 3.0, 'ladrillo', BR);
  caja(15.17, 21.23, 13.72, 14.12, 0.42, 3.05, 'liso', GR);

  // ---------- MAIN FACADE ----------
  // window with irregular mullions and one opaque dark leaf
  function franja(a0, a1, y0, y1, z, cortes, s0, s1, v){
    const w = a1 - a0;
    ventana('frente', a0, a1, y0, y1, z, {vidrio: v, marco: MA});
    for (const c of cortes) caja(a0 + w * c - 0.03, a0 + w * c + 0.03, y0, y1, z - 0.06, z, 'metal', MA);
    caja(a0 + w * s0, a0 + w * s1, y0, y1, z - 0.05, z, 'metal', 0x2b323a);
  }
  for (let k = 0; k < N; k++){
    const b = k * P;
    // central section, lower half-level
    franja(6.48, 10.82, 2.5 + b, 3.55 + b, 3.35, [0.09, 0.43, 0.66, 0.73], 0.52, 0.61, k === 0 ? 0x6b5a52 : VO);
    if (k < N - 1) caja(6.4, 10.92, 3.55 + b, 3.68 + b, 3.27, 3.35, 'liso', GR);
    if (k > 0){
      pano('frente', 9.9, 10.13, 1.5 + b, 1.73 + b, 3.33, 'liso', NE);
      caja(9.0, 10.9, 2.25 + b, 2.28 + b, 3.32, 3.35, 'liso', 0x6f4836);
    }
    // right wall, upper half-level
    franja(11.75, 15.05, 4.12 + b, 5.1 + b, 3.58, [0.12, 0.26, 0.74], 0.13, 0.25, VO);
    caja(11.7, 15.25, 5.1 + b, 5.22 + b, 3.5, 3.58, 'liso', GR);
    pano('frente', 14.2, 14.45, 3.1 + b, 3.34 + b, 3.56, 'liso', NE);
    // projecting right bay
    const y0 = 3.25 + b, y1 = 5.12 + b;
    const lado = k === 3 ? 0xaab6bc : VC, cen = k === 0 ? VC : VO;
    ventana('frente', 15.27, 17.3, y0, y1, 0.5, {vidrio: lado, marco: MA});
    ventana('frente', 17.3, 19.2, y0, y1, 0.5, {vidrio: cen, marco: MA, nx: k === 1 ? 2 : 1, ny: 1});
    ventana('frente', 19.2, 21.13, y0, y1, 0.5, {vidrio: lado, marco: MA});
    ventana('izq', 0.52, 1.6, y0, y1, 15.25, {vidrio: VM, marco: MA});
    ventana('der', 0.52, 2.9, y0, y1, 21.15, {vidrio: k < 2 ? VC : VM, marco: MA, nx: 2, ny: 1});
    if (k < N - 1) caja(15.18, 21.22, y1, y1 + 0.14, 0.43, 3.0, 'liso', GR);
    // left corner bay: front return and side
    const c0 = 2.0 + b, c1 = 3.55 + b;
    ventana('frente', 0.52, 1.38, c0, c1, 3.45, {vidrio: VM, marco: MA, nx: 2, ny: 1});
    ventana('izq', 3.47, 8.3, c0, c1, 0.5, {vidrio: k === 0 ? VC : (k === 3 ? 0x9caab0 : VO), marco: MA, nx: 4, ny: 1});
    if (k < N - 1) caja(0.43, 1.4, c1, c1 + 0.13, 3.39, 8.62, 'liso', GR);
    // left side, rear window
    ventana('izq', 9.5, 12.7, c0 + 0.1, c1, 1.0, {vidrio: k === 0 ? VC : VO, marco: MA, nx: 3, ny: 1});
    caja(0.93, 1.0, c1, c1 + 0.12, 9.4, 12.8, 'liso', GR);
  }

  // front stair glazing
  ventana('frente', 3.24, 4.16, 1.95, 3.5, 3.3, {vidrio: VM, marco: MA, nx: 2, ny: 1});
  ventana('frente', 3.24, 4.16, 4.2, 6.5, 3.3, {vidrio: VO, marco: MA, nx: 2, ny: 1});
  ventana('frente', 3.24, 4.16, 7.0, 9.3, 3.3, {vidrio: VM, marco: MA, nx: 2, ny: 1});
  ventana('frente', 3.24, 4.16, 9.85, 10.4, 3.3, {vidrio: VM, marco: MA});
  ventana('frente', 3.24, 4.16, 10.4, 12.1, 3.3, {vidrio: VO, marco: MA, nx: 2, ny: 1});
  cuad([3.24, 12.1, 3.27], [4.16, 12.1, 3.27], [4.16, 12.85, 3.27], [3.24, 12.25, 3.27], 'vidrio', VO);

  // square openings at the top of the left blade
  for (let i = 0; i < 4; i++){
    const x = 1.62 + i * 0.39, y = 13.2 - i * 0.13;
    pano('frente', x, x + 0.22, y, y + 0.24, 2.98, 'liso', 0xc9d0d6);
  }

  // sloped copings on the front gables
  cuad([4.2, 13.04, 2.93], [6.4, 14.42, 2.93], [6.4, 14.5, 2.93], [4.2, 13.12, 2.93], 'metal', GR);
  cuad([10.9, 15.22, 3.56], [14.2, 14.17, 3.56], [14.2, 14.25, 3.56], [10.9, 15.3, 3.56], 'liso', BR2);

  // ---------- RIGHT SIDE ----------
  const esc = [[3.0, 5.0], [5.6, 7.9], [8.4, 10.7], [11.3, 14.2]];
  for (const e of esc) ventana('der', 5.25, 6.35, e[0], e[1], 18.24, {vidrio: VM, marco: MA, nx: 2, ny: 2});
  for (let i = 0; i < 3; i++){
    const z = 3.3 + i * 0.5, y = 15.35 - i * 0.2;
    pano('der', z, z + 0.24, y, y + 0.24, 18.52, 'liso', NE);
  }
  for (let k = 0; k < N; k++){
    const y0 = 3.5 + k * P, y1 = 5.1 + k * P;
    ventana('frente', 18.55, 19.38, y0, y1, 9.1, {vidrio: VM, marco: MA});
    ventana('der', 9.12, 11.2, y0, y1, 19.4, {vidrio: k < 2 ? VC : VM, marco: MA, nx: 2, ny: 1});
    caja(18.5, 19.47, y1, y1 + 0.13, 9.03, 11.25, 'liso', GR);
    ventana('der', 13.3, 14.9, y0, y1, 19.4, {vidrio: VM, marco: MA, nx: 2, ny: 1});
    caja(19.4, 19.47, y1, y1 + 0.13, 13.25, 14.95, 'liso', GR);
  }

  // ground level: garage openings under the bay and entrance door
  pano('frente', 15.9, 17.9, 0.5, 1.85, 0.93, 'metal', NE);
  pano('frente', 18.3, 20.4, 0.1, 1.85, 0.93, 'metal', NE);
  pano('der', 1.15, 2.8, 0.1, 1.85, 20.72, 'metal', NE);
  for (let i = 0; i < 6; i++) caja(18.5 + i * 0.34, 18.54 + i * 0.34, 0.1, 1.85, 0.9, 0.95, 'metal', 0x3a3d40);
  pano('der', 3.4, 4.9, 0.6, 1.85, 18.52, 'metal', NE);
  ventana('der', 5.3, 6.3, 0, 2.2, 18.24, {vidrio: 0x2c3238, marco: MA, nx: 2, ny: 1});
  caja(18.2, 18.7, 2.3, 2.45, 5.2, 6.4, 'liso', GR);

  // ---------- BACK (inferred) ----------
  for (let k = 0; k < N; k++){
    const b = k * P;
    for (const x of [2.0, 5.2, 8.2]){
      ventana('fondo', x, x + 1.9, 2.2 + b, 3.55 + b, 14.1, {vidrio: VO, marco: MA, nx: 2, ny: 1});
      caja(x - 0.05, x + 1.95, 3.55 + b, 3.67 + b, 14.1, 14.17, 'liso', GR);
    }
    for (const x of [11.8, 14.6, 17.0]){
      ventana('fondo', x, x + 1.7, 3.7 + b, 5.1 + b, 16.0 - 0.07, {vidrio: VO, marco: MA, nx: 2, ny: 1, saliente: 0.07});
      pano('fondo', x + 0.07, x + 1.63, 3.77 + b, 5.03 + b, 16.0, 'vidrio', VO);
    }
  }

  // ---------- ROOF DETAILS ----------
  caja(12.5, 15.5, 14.0, 14.9, 10.5, 13.5, 'ladrillo', BR2);
  techo(12.5, 15.5, 10.5, 13.5, 14.92, 'concreto', TE);
  caja(4.0, 6.0, 12.4, 13.2, 9.8, 11.8, 'ladrillo', BR2);
  techo(4.0, 6.0, 9.8, 11.8, 13.22, 'concreto', TE);
  caja(6.32, 6.36, 14.3, 15.7, 3.3, 3.34, 'metal', 0x55595c);
  caja(9.3, 9.34, 14.1, 15.8, 6.5, 6.54, 'metal', 0x55595c);
  caja(9.0, 9.64, 15.65, 15.69, 6.5, 6.54, 'metal', 0x55595c);
  caja(11.0, 11.04, 15.0, 15.95, 3.9, 3.94, 'metal', 0x55595c);
}
