export const medidas = { ancho: 23.7, fondo: 9.0, alto: 7.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe4e6ec, W2 = 0xd6d9e0, G = 0x8b8d92, ALU = 0xc3c7cc, VID = 0x2a3340;
  const TEJA = 0x99604a, LOSA = 0x9a9a98, DARK = 0x17191c, PUERTA = 0x85878b;
  const F = 0.1, B = 9.0, X0 = 0.2, XE = 14.4, XR = 23.6, ZW = 4.9;
  const RY = 5.9, PY = 6.4;

  // ---------- MASSING ----------
  // left end: upper floor flies over the recessed garage and the side niche
  caja(X0, 8.45, 2.1, 4.7, F, 6.3, 'liso', W);
  caja(0.5, 8.45, 0, 2.1, 0.5, 6.3, 'liso', W);
  caja(X0, 0.55, 0, 2.1, F, 0.5, 'liso', W);
  caja(3.5, 8.45, 0, 2.1, F, 0.5, 'liso', W);
  caja(0.55, 3.5, 0, 0.4, F, 0.5, 'liso', W);
  cuad([X0, 2.099, 0.5], [0.5, 2.099, 0.5], [0.5, 2.099, 6.3], [X0, 2.099, 6.3], 'liso', W2);
  cuad([0.55, 2.099, F], [3.5, 2.099, F], [3.5, 2.099, 0.5], [0.55, 2.099, 0.5], 'liso', W2);
  caja(5.6, 8.45, 4.7, RY, F, 6.3, 'liso', W);
  caja(0.9, 8.45, 0, RY, 6.3, B, 'liso', W);
  // entrance bay
  caja(8.45, 10.05, 0, 3.0, 1.4, B, 'liso', W2);
  caja(8.45, 10.05, 3.0, RY, F, B, 'liso', W);
  cuad([8.45, 2.995, F], [10.05, 2.995, F], [10.05, 2.995, 1.4], [8.45, 2.995, 1.4], 'concreto', 0x55534f);
  // right part of the front block, with the open slit
  caja(10.05, XE, 0, 4.2, F, B, 'liso', W);
  caja(10.55, XE, 4.2, RY, F, B, 'liso', W);
  caja(10.05, 10.55, 4.2, RY, 0.8, B, 'liso', W);
  caja(10.05, 10.55, 5.3, RY, F, 0.8, 'liso', W);
  // set-back wing
  caja(XE, XR, 0, RY, ZW, B, 'liso', W);

  // ---------- GABLE AND TILED ROOF ----------
  const xr = 3.8, yr = 7.3, xg = 5.6, ye = 4.7;
  for (const z of [F, 6.3])
    cuad([X0, ye, z], [xg, ye, z], [xg, PY, z], [xr, yr, z], 'liso', W);
  cuad([xg, RY, F], [xg, PY, F], [xg, PY, 6.3], [xg, RY, 6.3], 'liso', W);
  const faldon = (z0, z1, d, mat, col) => {
    cuad([X0, ye + d, z0], [xr, yr + d, z0], [xr, yr + d, z1], [X0, ye + d, z1], mat, col);
    cuad([xr, yr + d, z0], [xg, PY + d, z0], [xg, PY + d, z1], [xr, yr + d, z1], mat, col);
  };
  faldon(F, 0.3, 0, 'liso', W);
  faldon(0.3, 6.15, 0, 'ladrillo', TEJA);
  faldon(6.15, 6.3, 0, 'liso', W);
  const yT = x => ye + (x - X0) * (yr - ye) / (xr - X0);
  // roof lights on the tiled slope
  for (const z of [2.0, 4.2])
    cuad([1.9, yT(1.9) + 0.03, z], [3.0, yT(3.0) + 0.03, z], [3.0, yT(3.0) + 0.03, z + 0.9], [1.9, yT(1.9) + 0.03, z + 0.9], 'vidrio', 0x6f8391);

  // ---------- PARAPETS AND FLAT ROOF ----------
  caja(xg, XE, RY, PY, F, 0.25, 'liso', W);
  caja(XE - 0.15, XE, RY, PY, 0.25, ZW, 'liso', W);
  caja(XE - 0.15, XR, RY, PY, ZW, ZW + 0.15, 'liso', W);
  caja(XR - 0.15, XR, RY, PY, ZW + 0.15, B - 0.15, 'liso', W);
  caja(0.9, XR, RY, PY, B - 0.15, B, 'liso', W);
  caja(0.9, 1.05, RY, PY, 6.3, B - 0.15, 'liso', W);
  techo(xg, XE - 0.15, 0.25, B - 0.15, RY + 0.015, 'concreto', LOSA);
  techo(1.05, xg, 6.3, B - 0.15, RY + 0.015, 'concreto', LOSA);
  techo(XE - 0.15, XR - 0.15, ZW + 0.15, B - 0.15, RY + 0.015, 'concreto', LOSA);

  // glazed lean-to behind the parapet
  const gz0 = 0.8, gz1 = 4.2, gx0 = 5.9, gx1 = 7.9;
  cuad([gx0, 7.2, gz0], [gx1, 6.2, gz0], [gx1, 6.2, gz1], [gx0, 7.2, gz1], 'vidrio', 0xb9c6cb);
  for (const z of [gz0, gz1]) {
    cuad([gx0, RY, z], [gx1, RY, z], [gx1, 6.2, z], [gx0, 7.2, z], 'vidrio', 0xb9c6cb);
    cuad([gx0, 7.14, z - 0.02], [gx1, 6.14, z - 0.02], [gx1, 6.24, z - 0.02], [gx0, 7.24, z - 0.02], 'metal', 0x565b63);
    caja(gx0, gx0 + 0.08, RY, 7.2, z - 0.04, z + 0.04, 'metal', 0x565b63);
    caja(6.86, 6.94, RY, 6.7, z - 0.04, z + 0.04, 'metal', 0x565b63);
    caja(gx1 - 0.08, gx1, RY, 6.22, z - 0.04, z + 0.04, 'metal', 0x565b63);
  }
  pano('izq', gz0, gz1, RY, 7.2, gx0, 'liso', W2);
  caja(gx1 - 0.06, gx1, RY, 6.2, gz0, gz1, 'metal', 0x565b63);
  // vent pipe
  caja(9.75, 9.93, RY, 7.2, 0.4, 0.58, 'liso', 0xb9bec2);

  // ---------- FACADE GROOVES ----------
  const linea = (y, segs, p) => {
    for (const s of segs) pano('frente', s[0], s[1], y, y + 0.025, p - 0.006, 'liso', G);
  };
  linea(0.34, [[X0, 8.25], [10.25, XE]], F);
  linea(2.15, [[X0, 4.2], [5.6, 5.9], [7.25, 8.25], [10.25, 12.85], [14.05, XE]], F);
  linea(3.55, [[X0, 0.9], [1.9, 2.6], [3.2, XE]], F);
  linea(4.85, [[0.5, 4.2], [5.5, 8.3], [9.2, 10.05], [10.55, 12.9], [14.0, XE]], F);
  linea(5.88, [[2.0, 3.0], [3.45, XE]], F);
  linea(0.34, [[XE, XR]], ZW);
  linea(2.13, [[XE, 16.8], [18.0, 19.4], [20.6, XR]], ZW);
  linea(3.55, [[XE, XR]], ZW);
  linea(4.83, [[XE, 16.8], [18.0, 19.4], [20.6, XR]], ZW);
  linea(5.88, [[XE, XR]], ZW);
  for (const y of [0.34, 2.15, 3.55, 4.85, 5.88])
    pano('der', F, ZW, y, y + 0.025, XE + 0.006, 'liso', G);

  // ---------- MAIN FACADE WINDOWS ----------
  const op = { vidrio: VID, marco: ALU, grosor: 0.05, saliente: 0.04 };
  const vf = (a0, a1, y0, y1, p, nx, ny) => {
    ventana('frente', a0, a1, y0, y1, p, { ...op, nx: nx || 1, ny: ny || 1 });
    caja(a0 - 0.04, a1 + 0.04, y0 - 0.05, y0, p - 0.07, p, 'liso', 0xc9ccd2);
  };
  // ground floor
  vf(4.2, 5.6, 1.4, 2.8, F, 2);
  vf(5.9, 7.25, 1.4, 2.8, F, 2);
  vf(12.85, 14.05, 1.4, 2.8, F, 2);
  // upper floor
  vf(0.9, 1.9, 3.1, 4.45, F, 2);
  vf(2.6, 3.2, 3.1, 4.5, F, 1);
  vf(3.65, 3.95, 4.0, 4.5, F, 1);
  vf(4.2, 5.5, 3.95, 5.3, F, 2);
  vf(8.3, 9.2, 3.95, 5.3, F, 2);
  vf(12.9, 14.0, 4.25, 5.3, F, 2);
  // tall slit in the gable
  vf(3.0, 3.45, 5.5, 6.6, F, 1);
  // open slit: pale light, dark beam
  pano('frente', 10.05, 10.55, 4.2, 5.3, 0.79, 'liso', 0xe9edf0);
  pano('frente', 10.05, 10.55, 4.2, 4.72, 0.78, 'liso', 0xb4b6b6);
  caja(10.12, 10.17, 4.72, 5.3, 0.7, 0.8, 'metal', 0x3b3430);
  pano('frente', 10.05, 10.12, 4.72, 5.3, 0.77, 'liso', 0x6b625b);

  // niche near the corner
  pano('frente', 0.55, 3.5, 0.4, 2.1, 0.494, 'liso', W2);
  caja(2.65, 3.0, 0.95, 1.65, 0.45, 0.5, 'metal', 0x55585c);

  // small louvred windows and wing windows
  for (const y1 of [2.8, 5.3]) {
    for (const x of [14.7, 22.2]) {
      const y0 = y1 - 0.62;
      vf(x, x + 0.5, y0, y1, ZW, 1);
      for (let k = 0; k < 4; k++)
        caja(x + 0.04, x + 0.46, y1 - 0.09 - k * 0.05, y1 - 0.06 - k * 0.05, ZW - 0.05, ZW, 'metal', 0xc9cccf);
    }
    vf(16.8, 18.0, y1 === 2.8 ? 1.4 : 4.25, y1, ZW, 2);
    vf(19.4, 20.6, y1 === 2.8 ? 1.4 : 4.25, y1, ZW, 2);
  }

  // ---------- ENTRANCE ----------
  caja(8.25, 8.45, 0, 3.25, 0.0, F, 'liso', W);
  caja(10.05, 10.25, 0, 3.25, 0.0, F, 'liso', W);
  caja(8.45, 10.05, 3.0, 3.25, 0.0, F, 'liso', W);
  cuad([8.45, 2.999, 0], [10.05, 2.999, 0], [10.05, 2.999, F], [8.45, 2.999, F], 'liso', W2);
  caja(8.45, 10.05, 0, 0.17, F, 0.4, 'concreto', 0x8f8f8c);
  caja(8.45, 10.05, 0, 0.34, 0.4, 0.7, 'concreto', 0x8f8f8c);
  caja(8.45, 10.05, 0, 0.5, 0.7, 1.4, 'concreto', 0x9a9a97);
  pano('frente', 8.45, 10.05, 2.65, 3.0, 1.39, 'liso', 0x3a3835);
  caja(8.45, 10.05, 2.82, 2.9, 1.0, 1.08, 'liso', 0xb89a3c);
  caja(8.6, 10.05, 0.5, 2.65, 1.34, 1.4, 'metal', 0x6d7074);
  caja(8.66, 9.5, 0.54, 2.6, 1.31, 1.34, 'metal', PUERTA);
  caja(9.54, 10.0, 0.54, 2.6, 1.31, 1.34, 'metal', PUERTA);
  for (let k = 0; k < 6; k++) {
    const y = 0.66 + k * 0.345;
    pano('frente', 8.75, 9.42, y, y + 0.11, 1.3, 'vidrio', DARK);
    pano('frente', 9.62, 9.93, y, y + 0.11, 1.3, 'vidrio', DARK);
  }
  caja(9.36, 9.47, 1.56, 1.59, 1.25, 1.31, 'metal', 0xd5d7d9);
  caja(9.43, 9.47, 1.44, 1.5, 1.28, 1.31, 'metal', 0xd5d7d9);

  // ---------- LEFT FACADE (garage side) ----------
  const vi = (a0, a1, y0, y1, p, nx) => {
    ventana('izq', a0, a1, y0, y1, p, { ...op, nx });
  };
  vi(1.6, 3.1, 3.05, 4.3, X0, 2);
  vi(4.2, 5.5, 3.05, 4.3, X0, 3);
  vi(7.0, 8.4, 3.05, 4.3, 0.9, 2);
  vi(6.6, 8.6, 1.5, 2.0, 0.9, 3);
  // floor line and eaves
  pano('izq', F, 6.3, 2.75, 2.775, X0 - 0.006, 'liso', G);
  pano('izq', F, 6.3, 4.52, 4.545, X0 - 0.006, 'liso', G);
  pano('izq', 6.3, B, 2.75, 2.775, 0.894, 'liso', G);
  pano('izq', 6.3, B, 4.85, 4.875, 0.894, 'liso', G);
  // weathered brown garage doors
  const g0 = 0.7, g1 = 5.5, n = 20, dz = (g1 - g0) / n;
  pano('izq', g0, g1, 0, 2.05, 0.49, 'liso', 0x3a2b25);
  for (let i = 0; i < n; i++) {
    const c = [0x5d463b, 0x69503f, 0x544038, 0x705a4b][(i * 7 + (i >> 2)) % 4];
    caja(0.45, 0.5, 0.05, 1.98, g0 + i * dz + 0.012, g0 + (i + 1) * dz - 0.012, 'liso', c);
  }
  for (const y of [0.05, 0.95, 1.55, 1.92])
    caja(0.42, 0.45, y, y + 0.07, g0, g1, 'liso', 0x4b3931);
  for (const z of [g0, 1.85, 3.05, 4.3, g1 - 0.08])
    caja(0.41, 0.45, 0, 2.02, z, z + 0.08, 'liso', 0x463730);
  pano('izq', 2.5, 2.95, 1.66, 1.86, 0.415, 'liso', DARK);

  // ---------- RIGHT END AND BACK (inferred) ----------
  for (const y of [2.13, 3.55, 4.83]) {
    pano('der', ZW, B, y, y + 0.025, XR + 0.006, 'liso', G);
  }
  for (const x of [2.2, 5.4, 8.6, 11.8, 16.8, 20.0]) {
    ventana('fondo', x, x + 1.2, 1.4, 2.7, B - 0.001, { ...op, saliente: 0.001, nx: 2 });
    ventana('fondo', x, x + 1.2, 4.1, 5.3, B - 0.001, { ...op, saliente: 0.001, nx: 2 });
  }
}
