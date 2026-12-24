export const medidas = { ancho: 12.5, fondo: 25.8, alto: 18.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa8704d, LAD2 = 0x94603f, CON = 0x8f8d84, SOF = 0xb9b7ae;
  const ALU = 0xc3c6c5, OSC = 0x20262a, CORT = 0xb4bdc0, VID = 0x55636a, GRIS = 0x9ba1a6;
  const Y1 = 4.5, H = 2.65, YR = 15.5, YP = 16.1;

  // ---------- GROUND FLOOR ----------
  // recessed core
  caja(1.7, 11.7, 0, Y1, 1.7, 23.5, 'ladrillo', LAD);
  caja(1.7, 9.5, 0, Y1, 23.5, 25.6, 'ladrillo', LAD);
  // front plinth with the garage opening
  caja(0.9, 2.9, 0, 2.1, 0.05, 1.75, 'ladrillo', LAD);
  caja(6.5, 11.7, 0, 2.1, 0.05, 1.75, 'ladrillo', LAD);
  caja(2.9, 6.5, 1.65, 2.1, 0.05, 1.75, 'ladrillo', LAD);
  caja(2.9, 6.5, 0, 1.65, 0.4, 1.75, 'metal', GRIS);
  for (let i = 0; i < 6; i++) {
    const y = 0.2 + i * 0.24;
    pano('frente', 3.05, 4.65, y, y + 0.06, 0.385, 'liso', OSC);
    pano('frente', 4.8, 6.35, y, y + 0.06, 0.385, 'liso', OSC);
  }
  caja(4.69, 4.76, 0, 1.65, 0.36, 0.41, 'metal', ALU);
  // soldier courses above the garage and under the lobby glass
  caja(2.8, 6.6, 1.65, 1.87, 0.02, 0.1, 'ladrillo', LAD2);
  caja(0.88, 11.7, 2.0, 2.12, 0.01, 0.3, 'ladrillo', LAD2);
  // small vent holes on both sides of the garage door
  for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) {
    pano('frente', 2.45 + i * 0.18, 2.57 + i * 0.18, 1.35 + j * 0.18, 1.47 + j * 0.18, 0.04, 'liso', OSC);
    pano('frente', 6.68 + i * 0.18, 6.8 + i * 0.18, 1.35 + j * 0.18, 1.47 + j * 0.18, 0.04, 'liso', OSC);
  }
  // corner piers
  caja(0.9, 2.1, 2.1, Y1, 0.05, 1.25, 'ladrillo', LAD);
  caja(9.9, 11.7, 2.1, Y1, 0.05, 1.75, 'ladrillo', LAD);
  // recessed lobby glazing
  caja(3.2, 9.9, 2.1, 4.45, 0.55, 1.75, 'vidrio', 0x2a3236);
  ventana('frente', 3.2, 9.9, 2.12, 4.42, 0.55, {vidrio: 0x2a3236, marco: ALU, grosor: 0.07, saliente: 0.06, nx: 4, ny: 4});
  cuad([2.1, 2.1, 1.7], [3.2, 2.1, 0.55], [3.2, 4.45, 0.55], [2.1, 4.45, 1.7], 'vidrio', 0x2a3236);
  for (let j = 1; j < 4; j++) {
    const y = 2.1 + j * 0.58;
    cuad([2.1, y, 1.67], [3.2, y, 0.52], [3.2, y + 0.05, 0.52], [2.1, y + 0.05, 1.67], 'metal', ALU);
  }
  // pale soffit below the overhang
  caja(0.4, 11.65, 4.4, Y1, 0.65, 1.75, 'liso', SOF);
  caja(0.95, 11.65, 4.4, Y1, 0.06, 0.65, 'liso', SOF);
  caja(0.4, 1.72, 4.4, Y1, 1.75, 25.55, 'liso', SOF);

  // left side entrance: landing, steps and door
  caja(0.35, 1.72, 0, 1.4, 1.3, 5.2, 'ladrillo', LAD2);
  for (let i = 0; i < 6; i++) {
    caja(0.35, 1.72, 0, 1.2 - i * 0.2, 5.2 + i * 0.32, 5.52 + i * 0.32, 'concreto', 0x9c8f82);
  }
  ventana('izq', 2.3, 4.1, 1.42, 4.0, 1.7, {vidrio: 0x2f3a3f, marco: 0x5a4334, nx: 2, ny: 1});
  // supports and service doors along the left side
  const apoyos = [8.2, 14.6, 20.9, 25.0];
  for (const z of apoyos) caja(0.4, 1.72, 0, 4.42, z, z + 0.55, 'ladrillo', LAD);
  pano('izq', 15.8, 20.2, 0, 2.6, 1.68, 'metal', GRIS);
  for (let i = 1; i < 8; i++) pano('izq', 15.8, 20.2, i * 0.32, i * 0.32 + 0.04, 1.665, 'liso', 0x61676b);
  ventana('izq', 9.8, 13.6, 2.2, 3.6, 1.7, {vidrio: VID, marco: ALU, nx: 4});

  // ---------- MAIN BRICK BODY ----------
  caja(0.95, 11.7, Y1, YR, 0, 23.5, 'ladrillo', LAD);
  caja(0.95, 9.5, Y1, YR, 23.5, 25.6, 'ladrillo', LAD);
  // soldier band at the edge of the overhang
  caja(0.93, 11.72, Y1, 4.75, -0.03, 0.2, 'ladrillo', LAD2);
  // roof parapets
  caja(0.95, 11.7, YR, YP, 0, 0.25, 'ladrillo', LAD);
  caja(0.93, 11.72, YP - 0.1, YP + 0.02, -0.03, 0.27, 'ladrillo', LAD2);
  caja(11.45, 11.7, YR, YP, 0.25, 23.5, 'ladrillo', LAD);
  caja(9.5, 11.7, YR, YP, 23.25, 23.5, 'ladrillo', LAD);
  caja(9.25, 9.5, YR, YP, 23.5, 25.6, 'ladrillo', LAD);
  caja(0.95, 9.5, YR, YP, 25.35, 25.6, 'ladrillo', LAD);
  techo(0.95, 11.45, 0.25, 23.25, YR + 0.02, 'concreto', 0x8a7f76);

  // ---------- MAIN FACADE WINDOWS ----------
  function vano(a0, a1, y0, y1, nx, vidrio) {
    caja(a0 - 0.06, a1 + 0.06, y1, y1 + 0.2, -0.015, 0.05, 'ladrillo', LAD2);
    caja(a0 - 0.05, a1 + 0.05, y0 - 0.07, y0, -0.07, 0.05, 'concreto', 0x5f5a55);
    ventana('frente', a0, a1, y0, y1, 0, {vidrio: vidrio, marco: ALU, grosor: 0.06, saliente: 0.04, nx: nx, ny: 1});
  }
  for (let f = 0; f < 3; f++) {
    const y = 5.5 + f * H;
    vano(3.7, 5.25, y, y + 1.5, 2, CORT);
    vano(6.25, 7.55, y, y + 1.5, 2, f === 1 ? 0x8d989c : CORT);
    if (f < 2) vano(8.5, 10.15, y, y + 1.5, 2, f === 0 ? 0xc2c6c4 : 0x9eaaac);
    else {
      vano(8.5, 10.15, y + 0.68, y + 1.5, 3, 0x7b878c);
      // louvred last leaf
      for (let k = 0; k < 5; k++)
        pano('frente', 9.66, 10.08, y + 0.78 + k * 0.13, y + 0.84 + k * 0.13, -0.045, 'metal', 0xd0d2d0);
    }
  }
  // wide top-floor window
  vano(6.3, 10.2, 13.35, 14.75, 1, 0x89959a);
  for (const x of [7.3, 9.05, 9.75]) caja(x - 0.03, x + 0.03, 13.38, 14.72, -0.045, 0.02, 'metal', ALU);
  pano('frente', 9.82, 10.13, 13.42, 14.68, -0.03, 'vidrio', OSC);
  // small wall vents
  pano('frente', 10.55, 10.72, 13.5, 13.72, -0.01, 'liso', 0x6d4632);
  pano('frente', 10.45, 10.62, 10.05, 10.25, -0.01, 'liso', 0x6d4632);

  // ---------- LEFT FACADE: brick skin with deep openings ----------
  const X0 = 0.35, X1 = 0.95, YL = 15.9;
  const cols = [[2.2, 3.5, 0], [5.0, 7.2, 1], [8.9, 10.2, 0], [11.7, 13.9, 1], [15.6, 16.9, 0], [18.4, 20.6, 1], [22.3, 23.6, 0]];
  let z = 0.6;
  for (const c of cols) {
    caja(X0, X1, Y1, YL, z, c[0], 'ladrillo', LAD);
    z = c[1];
    let yb = Y1;
    for (let f = 0; f < 4; f++) {
      const piso = Y1 + 0.15 + f * H;
      const s = c[2] ? piso + 0.1 : piso + 0.85;
      const t = piso + 2.25;
      caja(X0, X1, yb, s, c[0], c[1], 'ladrillo', LAD);
      yb = t;
      ventana('izq', c[0] + 0.03, c[1] - 0.03, s + 0.02, t - 0.02, X1, {vidrio: VID, marco: ALU, grosor: 0.06, saliente: 0.05, nx: 2, ny: 1});
      if (c[2]) baranda('izq', c[0], c[1], s, X0 + 0.08, {alto: 0.95, color: 0x3c4a4a, cada: 0.18});
    }
    caja(X0, X1, yb, YL, c[0], c[1], 'ladrillo', LAD);
  }
  caja(X0, X1, Y1, YL, z, 25.6, 'ladrillo', LAD);
  // soldier band and concrete eave along the side
  caja(X0 - 0.03, X0 + 0.05, Y1, 4.62, 0.58, 25.6, 'ladrillo', LAD2);
  caja(0.08, X0 + 0.02, 15.0, 15.65, 4.2, 25.55, 'concreto', 0x77766f);
  // little wall lamp near the corner
  caja(0.2, X0 + 0.01, 7.0, 7.25, 1.3, 1.45, 'metal', 0x25282a);

  // ---------- RIGHT CONCRETE VOLUME ----------
  caja(11.7, 12.42, 0, 16.8, 2.5, 23.5, 'concreto', CON);
  for (let f = 0; f < 5; f++) {
    const y = 3.3 + f * H;
    ventana('frente', 11.83, 12.32, y, y + 0.85, 2.5, {vidrio: VID, marco: ALU, grosor: 0.05, saliente: 0.05, nx: 1, ny: 2});
  }
  // panel joints on the party wall
  for (let i = 1; i < 19; i++)
    pano('der', 2.5, 23.5, i * 0.88, i * 0.88 + 0.03, 12.435, 'concreto', 0x73726b);
  // small service windows towards the rear
  for (let f = 0; f < 4; f++) {
    const y = 6.0 + f * H;
    ventana('der', 11.5, 12.7, y, y + 0.75, 12.42, {vidrio: VID, marco: ALU, grosor: 0.05, saliente: 0.04, nx: 2});
    ventana('der', 17.0, 18.2, y, y + 0.75, 12.42, {vidrio: VID, marco: ALU, grosor: 0.05, saliente: 0.04, nx: 2});
  }

  // ---------- BACK ----------
  for (let f = 0; f < 4; f++) {
    const y = 5.5 + f * H;
    rejilla(1.3, 9.2, y, y + 1.5, 3, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, 25.6, {vidrio: 0x7c898e, marco: ALU, grosor: 0.06, saliente: 0.05, nx: 2});
    }, {margenX: 0.45, margenY: 0});
    ventana('fondo', 10.1, 11.2, y + 0.4, y + 1.5, 23.5, {vidrio: VID, marco: ALU, saliente: 0.05, nx: 2});
  }
  ventana('fondo', 2.6, 5.0, 0.1, 2.5, 25.6, {vidrio: VID, marco: ALU, saliente: 0.05, nx: 3});
  ventana('fondo', 6.4, 8.6, 1.1, 2.5, 25.6, {vidrio: VID, marco: ALU, saliente: 0.05, nx: 2});

  // ---------- SET-BACK PENTHOUSE ----------
  const PZ = 2.3;
  caja(4.8, 11.45, YR, 17.5, PZ, 20.5, 'ladrillo', LAD);
  caja(4.72, 11.5, 17.5, 17.62, PZ - 0.08, 20.58, 'ladrillo', LAD2);
  techo(4.85, 11.4, PZ, 20.45, 17.64, 'concreto', 0x85817a);
  // arched window
  const cx = 7.8, cy = 16.05, R = 1.1, N = 12;
  pano('frente', cx - R, cx + R, YR + 0.05, cy, PZ - 0.03, 'vidrio', VID);
  for (let i = 0; i < N; i++) {
    const a = Math.PI * i / N, b = Math.PI * (i + 1) / N;
    const p = (r, t, q) => [cx + r * Math.cos(t), cy + r * Math.sin(t), q];
    cuad([cx, cy, PZ - 0.03], p(R, a, PZ - 0.03), p(R, b, PZ - 0.03), [cx, cy, PZ - 0.03], 'vidrio', VID);
    cuad(p(R, a, PZ - 0.05), p(R + 0.2, a, PZ - 0.05), p(R + 0.2, b, PZ - 0.05), p(R, b, PZ - 0.05), 'ladrillo', LAD2);
  }
  for (const x of [7.1, 7.8, 8.5]) caja(x - 0.025, x + 0.025, YR, 16.85, PZ - 0.06, PZ + 0.01, 'metal', ALU);
  // terrace-side windows
  for (let i = 0; i < 4; i++) {
    const a = 4.0 + i * 4;
    ventana('izq', a, a + 2.4, YR + 0.1, 17.2, 4.8, {vidrio: VID, marco: ALU, nx: 3});
  }
  ventana('fondo', 6.2, 9.6, YR + 0.1, 17.2, 20.5, {vidrio: VID, marco: ALU, nx: 4});

  // stepped brick chimney at the right front corner
  caja(10.2, 11.7, YR, 17.2, 0.02, 1.4, 'ladrillo', LAD);
  caja(10.45, 11.45, 17.2, 18.0, 0.12, 1.25, 'ladrillo', LAD);
  caja(10.6, 11.3, 18.0, 18.38, 0.3, 1.05, 'metal', 0x4a4d50);
  caja(10.52, 11.38, 18.38, 18.5, 0.22, 1.13, 'metal', 0x3b3e41);
}
