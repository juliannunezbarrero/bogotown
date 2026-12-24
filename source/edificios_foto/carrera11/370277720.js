export const medidas = { ancho: 17.6, fondo: 13.1, alto: 15.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ESTUCO = 0xb9704f, LADR = 0xa9623f, BANDA = 0xbd7552, NEGRO = 0x1d1e20, MARCO = 0x25211f;
  const VID = 0x6f7c80, CORT = 0xa9adab, AZUL = 0x24489c, TAPA = 0x9c5a41;
  const xL = 4.6, xR = 11.6, xC = 12.4;   // left bay end, right bay start, end of its chamfer
  const zM = 1.0, zG = 1.3, F = 13.0;     // middle wall, ground floor wall, back wall
  const Y1 = 2.95, YR = 11.4, YP = 12.3, YM = 11.85;

  // ---------- massing ----------
  caja(0, 17.6, 0, Y1, 2.2, F, 'ladrillo', LADR);
  caja(0, 17.6, Y1, YR, zM, F, 'ladrillo', LADR);
  caja(0, xL, Y1, YR, 0, zM, 'concreto', ESTUCO);
  caja(xC, 17.6, Y1, YR, 0, zM, 'concreto', ESTUCO);
  // soffits
  cuad([0, Y1, 0], [xL, Y1, 0], [xL, Y1, 2.2], [0, Y1, 2.2], 'liso', 0xa5654a);
  cuad([xL, Y1, zM], [xC, Y1, zM], [xC, Y1, 2.2], [xL, Y1, 2.2], 'liso', 0xa5654a);
  cuad([xC, Y1, 0], [17.6, Y1, 0], [17.6, Y1, 2.2], [xC, Y1, 2.2], 'liso', 0xa5654a);
  cuad([xR, Y1, zM], [xC, Y1, 0], [xC, Y1, 1.2], [xR, Y1, 1.2], 'liso', 0xa5654a);
  cuad([xR, YR, zM], [xC, YR, 0], [xC, YR, 1.2], [xR, YR, 1.2], 'concreto', 0x8d8378);

  // oblique face of the right bay
  const dx = xC - xR, dz = -zM, L = Math.sqrt(dx * dx + dz * dz);
  const nX = dz / L, nZ = -dx / L;
  const obl = (t0, t1, y0, y1, o, mat, col) => {
    const P = (t, y) => [xR + dx * t + nX * o, y, zM + dz * t + nZ * o];
    cuad(P(t0, y0), P(t1, y0), P(t1, y1), P(t0, y1), mat, col);
  };
  obl(0, 1, Y1, YR, 0, 'concreto', ESTUCO);
  obl(0, 1, YR, YP, 0, 'ladrillo', LADR);

  // roof deck
  techo(0.1, 17.5, zM, F - 0.1, YR + 0.02, 'concreto', 0x8d8378);

  // ---------- parapets ----------
  caja(0, xL, YR, YP, 0, 0.18, 'ladrillo', LADR);
  caja(xL - 0.18, xL, YR, YP, 0.18, zM + 0.18, 'ladrillo', LADR);
  caja(xL, xR, YR, YM, zM, zM + 0.18, 'ladrillo', LADR);
  caja(xC, 17.6, YR, YP, 0, 0.18, 'ladrillo', LADR);
  caja(0, 0.18, YR, YP, 0.18, F, 'ladrillo', LADR);
  caja(17.42, 17.6, YR, YP, 0.18, F, 'ladrillo', LADR);
  caja(0.18, 17.42, YR, YP, F - 0.18, F, 'ladrillo', LADR);
  caja(0, xL + 0.03, YP, YP + 0.08, -0.04, 0.22, 'liso', TAPA);
  caja(xC, 17.6, YP, YP + 0.08, -0.04, 0.22, 'liso', TAPA);
  caja(xL, xR, YM, YM + 0.07, zM - 0.04, zM + 0.22, 'liso', TAPA);
  obl(0, 1, YP - 0.02, YP + 0.08, 0.03, 'liso', TAPA);
  // thin stucco line where the brick parapets begin
  caja(0, xL, YR - 0.06, YR + 0.06, -0.04, 0, 'liso', BANDA);
  caja(xC, 17.6, YR - 0.06, YR + 0.06, -0.04, 0, 'liso', BANDA);
  obl(0, 1, YR - 0.06, YR + 0.06, 0.03, 'liso', BANDA);
  baranda('frente', 0.1, xL - 0.05, YP + 0.08, 0.1, {alto: 0.42, color: 0x3a3532, cada: 0.45});
  baranda('frente', xL, xR, YM + 0.07, zM + 0.1, {alto: 0.6, color: 0x3a3532, cada: 0.35});
  baranda('frente', xC, 17.5, YP + 0.08, 0.1, {alto: 0.42, color: 0x3a3532, cada: 0.45});

  // ---------- upper windows ----------
  const alf = [4.05, 6.85, 9.65], H = 1.5;
  const W = (a, b, y0, y1, p, nx, ny, v) =>
    ventana('frente', a, b, y0, y1, p, {vidrio: v, marco: MARCO, grosor: 0.06, nx: nx, ny: ny});
  // narrow sash with a small upper light
  const hoja = (a, b, y0, p, v) => {
    W(a, b, y0, y0 + 1.05, p, 1, 1, v);
    W(a, b, y0 + 1.05, y0 + H, p, 1, 1, v);
  };

  // left bay
  W(0.95, 2.6, alf[0], alf[0] + H, 0, 1, 1, CORT);
  W(2.6, 4.12, alf[0], alf[0] + H, 0, 1, 1, CORT);
  hoja(4.12, 4.54, alf[0], 0, VID);
  hoja(0.95, 1.38, alf[1], 0, CORT);
  W(1.38, 2.5, alf[1], alf[1] + H, 0, 1, 1, CORT);
  hoja(2.5, 2.95, alf[1], 0, CORT);
  W(2.95, 4.1, alf[1], alf[1] + H, 0, 1, 1, CORT);
  hoja(4.1, 4.54, alf[1], 0, CORT);
  W(0.95, 2.45, alf[2], alf[2] + H, 0, 1, 1, VID);
  W(2.45, 3.95, alf[2], alf[2] + H, 0, 1, 1, CORT);
  hoja(3.95, 4.54, alf[2], 0, VID);

  // middle section: stucco frame bands over brick
  for (let i = 0; i < 3; i++) {
    const y = alf[i] + H + 0.06;
    caja(xL, xR, y, y + 0.28, zM - 0.05, zM, 'liso', BANDA);
  }
  caja(xL, xR, Y1, Y1 + 0.22, zM - 0.05, zM, 'liso', BANDA);
  caja(7.95, 8.3, Y1 + 0.22, YR + 0.1, zM - 0.06, zM, 'liso', BANDA);
  caja(xL, xL + 0.14, Y1 + 0.22, YR, zM - 0.05, zM, 'liso', BANDA);
  // middle windows, left column
  hoja(5.15, 5.55, alf[0], zM, 0x4c5553);
  W(5.55, 7.45, alf[0], alf[0] + H, zM, 1, 1, 0x4c5553);
  hoja(5.15, 5.57, alf[1], zM, CORT);
  W(5.57, 7.0, alf[1], alf[1] + H, zM, 1, 1, CORT);
  hoja(7.0, 7.45, alf[1], zM, CORT);
  W(5.15, 5.6, alf[2], alf[2] + H, zM, 1, 1, 0x3c4446);
  W(5.6, 7.45, alf[2], alf[2] + H, zM, 1, 1, CORT);
  // middle windows, right column (lowest one has a security grille)
  hoja(8.8, 9.25, alf[0], zM, VID);
  W(9.25, 10.75, alf[0], alf[0] + H, zM, 6, 6, VID);
  hoja(10.75, 11.25, alf[0], zM, VID);
  W(8.8, 10.7, alf[1], alf[1] + 1.0, zM, 1, 1, CORT);
  W(8.8, 10.7, alf[1] + 1.0, alf[1] + H, zM, 1, 1, VID);
  hoja(10.7, 11.2, alf[1], zM, CORT);
  hoja(8.8, 9.2, alf[2], zM, CORT);
  W(9.2, 10.7, alf[2], alf[2] + H, zM, 1, 1, CORT);
  hoja(10.7, 11.15, alf[2], zM, CORT);

  // right bay: window wraps around the oblique corner
  for (let i = 0; i < 3; i++) {
    const y0 = alf[i], y1 = y0 + H, v = i === 1 ? CORT : VID;
    obl(0.1, 1, y0, y1, 0.025, 'metal', MARCO);
    obl(0.16, 0.53, y0 + 0.07, y1 - 0.07, 0.045, 'vidrio', v);
    obl(0.59, 0.95, y0 + 0.07, y1 - 0.07, 0.045, 'vidrio', v);
    if (i === 0) {
      for (let k = 1; k < 6; k++) {
        obl(0.16, 0.95, y0 + k * 0.25 - 0.012, y0 + k * 0.25 + 0.012, 0.06, 'metal', MARCO);
      }
      for (let k = 1; k < 5; k++) {
        obl(0.16 + k * 0.16, 0.18 + k * 0.16, y0 + 0.07, y1 - 0.07, 0.06, 'metal', MARCO);
      }
    }
    const g = i === 0;
    W(xC, 13.95, y0, y1, 0, g ? 6 : 1, g ? 6 : 1, v);
    hoja(13.95, 14.4, y0, 0, v);
    W(14.4, 15.95, y0, y1, 0, g ? 6 : 1, g ? 6 : 1, v);
    hoja(15.95, 16.45, y0, 0, v);
  }

  // ---------- ground floor ----------
  const pilar = (a, b, m, c) => caja(a, b, 0, Y1, zG, 2.2, m, c);
  pilar(0, 0.35, 'concreto', ESTUCO);
  pilar(4.4, 4.85, 'concreto', ESTUCO);
  pilar(8.4, 8.62, 'concreto', ESTUCO);
  pilar(12.35, 12.6, 'concreto', ESTUCO);
  pilar(13.75, 17.6, 'ladrillo', 0x96563b);
  // lintels
  caja(0.35, 4.4, 2.75, Y1, zG, 2.2, 'concreto', ESTUCO);
  caja(4.85, 8.4, 2.7, Y1, zG, 2.2, 'concreto', ESTUCO);
  caja(8.62, 12.35, 2.75, Y1, zG, 2.2, 'liso', NEGRO);
  caja(12.6, 13.75, 2.65, Y1, zG, 2.2, 'concreto', ESTUCO);

  // shop 1: Colombia drugstore
  caja(0.35, 4.4, 0, 2.75, 1.6, 2.2, 'liso', 0x3a4148);
  ventana('frente', 0.4, 2.55, 0.12, 2.2, 1.6, {vidrio: 0x7f9ba3, marco: 0xb9bdbf, nx: 3, ny: 1});
  ventana('frente', 2.6, 4.35, 0.02, 2.2, 1.6, {vidrio: 0x5f747c, marco: 0x8c9296, nx: 2, ny: 1});
  caja(0.4, 4.35, 2.2, 2.74, 1.42, 1.6, 'liso', 0xe4e6e8);
  aviso('frente', 0.5, 3.0, 2.24, 2.7, 1.4, 'COLOMBIA', {fondo: 0xf0f0ee, tinta: 0x1d3c8c});
  pano('frente', 3.05, 4.3, 2.24, 2.7, 1.4, 'liso', 0x27479a);

  // shop 2: beauty and cleaning products, blue awning
  caja(4.85, 8.4, 0, 2.7, 1.6, 2.2, 'liso', 0x2c3c5c);
  pano('frente', 4.88, 5.3, 0.05, 2.6, 1.58, 'liso', AZUL);
  ventana('frente', 5.3, 6.95, 0.1, 2.5, 1.6, {vidrio: 0x86a3a8, marco: 0xc3c7c9, nx: 3, ny: 2});
  pano('frente', 6.98, 8.38, 0.05, 2.6, 1.56, 'liso', AZUL);
  const txt = ['PRODUCTOS', 'DE BELLEZA', 'CUIDADO', 'ORAL', 'ALIMENTOS', 'Y BEBIDAS'];
  for (let i = 0; i < txt.length; i++) {
    aviso('frente', 7.08, 8.28, 2.12 - i * 0.29, 2.36 - i * 0.29, 1.54, txt[i], {fondo: AZUL, tinta: 0xf2f4f8});
  }
  inclinado(4.75, 8.45, 2.62, 0.65, 2.9, zG, 'liso', 0x2b4a97);
  cuad([4.75, 2.45, 0.65], [8.45, 2.45, 0.65], [8.45, 2.62, 0.65], [4.75, 2.62, 0.65], 'liso', 0x223d80);
  cuad([4.75, 2.62, 0.65], [4.75, 2.9, zG], [4.75, 2.6, zG], [4.75, 2.45, 0.65], 'liso', 0x223d80);
  cuad([8.45, 2.62, 0.65], [8.45, 2.9, zG], [8.45, 2.6, zG], [8.45, 2.45, 0.65], 'liso', 0x223d80);

  // garage: black slatted metal gate
  caja(8.62, 12.35, 0, 2.75, 1.65, 2.2, 'metal', 0x17181a);
  for (let i = 0; i < 17; i++) {
    const y = 0.1 + i * 0.155;
    caja(8.68, 12.3, y, y + 0.07, 1.6, 1.65, 'metal', 0x2b2d30);
  }
  for (const x of [8.62, 9.82, 11.05, 12.27]) caja(x, x + 0.08, 0, 2.75, 1.56, 1.65, 'metal', 0x101113);

  // barbershop: recessed door, window and sign
  ventana('frente', 12.68, 13.68, 0.05, 2.55, 2.2, {vidrio: 0x2e3638, marco: NEGRO, grosor: 0.09, nx: 2, ny: 1});
  caja(12.6, 13.75, 0, 0.08, 1.35, 2.2, 'concreto', 0x8b857c);
  ventana('frente', 14.75, 17.2, 0.85, 2.0, zG, {vidrio: 0x353e42, marco: NEGRO, nx: 4, ny: 1});
  caja(14.2, 17.15, 2.03, 2.78, 1.15, zG, 'liso', 0x141416);
  aviso('frente', 14.25, 17.1, 2.27, 2.75, 1.13, 'Privan Guerra', {fondo: 0x141416, tinta: 0xf1eee6});
  aviso('frente', 14.8, 16.6, 2.06, 2.25, 1.13, 'Barbería', {fondo: 0x141416, tinta: 0xd8d4ca});
  // barber pole
  caja(13.9, 14.06, 1.35, 2.35, 1.12, zG, 'liso', 0xe9ebee);
  for (let i = 0; i < 4; i++) {
    pano('frente', 13.9, 14.06, 1.45 + i * 0.22, 1.54 + i * 0.22, 1.11, 'liso', i % 2 ? 0xb83232 : 0x2d55a8);
  }
  // black downpipe beside the right bay
  caja(11.42, 11.54, 2.6, 4.7, zM - 0.12, zM + 0.3, 'metal', NEGRO);

  // ---------- set-back rooftop level ----------
  caja(3.6, 12.0, YR, 13.85, 3.4, 10.5, 'ladrillo', LADR);
  caja(3.45, 12.15, 13.85, 14.05, 3.15, 10.65, 'liso', 0xa86347);
  cuad([3.45, 13.85, 3.15], [12.15, 13.85, 3.15], [12.15, 13.85, 3.4], [3.45, 13.85, 3.4], 'liso', 0x8a523c);
  rejilla(3.9, 11.7, 11.9, 13.6, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0 + 0.08, a1 - 0.08, y0, y1, 3.4, {vidrio: 0x66757c, marco: MARCO, nx: 3, ny: 1});
  });
  rejilla(4.2, 11.4, 12.3, 13.5, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0 + 0.3, a1 - 0.3, y0, y1, 10.5, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  });
  // small translucent terrace roof on the left bay
  caja(1.5, 1.58, YR, 12.75, 1.5, 1.58, 'metal', 0x77787a);
  caja(3.5, 3.58, YR, 12.75, 1.5, 1.58, 'metal', 0x77787a);
  inclinado(1.4, 3.7, 12.75, 1.4, 13.2, 3.5, 'liso', 0xc9cdcd);
  cuad([1.4, 12.72, 1.4], [3.7, 12.72, 1.4], [3.7, 13.17, 3.5], [1.4, 13.17, 3.5], 'liso', 0xb5b9b9);

  // water tanks on their slab
  caja(4.6, 7.9, 14.05, 14.25, 3.3, 5.0, 'concreto', 0xa06a50);
  const tanque = (cx, cz, r) => {
    const n = 12, y0 = 14.25, y1 = 15.05, y2 = 15.25;
    for (let i = 0; i < n; i++) {
      const a = i * 2 * Math.PI / n, b = (i + 1) * 2 * Math.PI / n;
      const P = (t, k, y) => [cx + Math.cos(t) * r * k, y, cz + Math.sin(t) * r * k];
      cuad(P(a, 0.92, y0), P(b, 0.92, y0), P(b, 1, y1), P(a, 1, y1), 'liso', 0x2f62ae);
      cuad(P(a, 1, y1), P(b, 1, y1), P(b, 0.35, y2), P(a, 0.35, y2), 'liso', 0x3a70bd);
    }
    caja(cx - r * 0.33, cx + r * 0.33, y2 - 0.1, y2 + 0.06, cz - r * 0.33, cz + r * 0.33, 'liso', 0x274f90);
  };
  tanque(5.2, 4.1, 0.46);
  tanque(6.25, 4.1, 0.46);
  tanque(7.3, 4.1, 0.46);

  // ---------- back facade (inferred) ----------
  for (let i = 0; i < 3; i++) {
    const y = alf[i];
    pano('fondo', 0, 17.6, y + H + 0.08, y + H + 0.34, F + 0.02, 'liso', BANDA);
    rejilla(0.6, 17.0, y, y + H, 5, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0 + 0.5, a1 - 0.5, y0, y1, F, {vidrio: VID, marco: MARCO, saliente: 0.05, nx: 3, ny: 1});
    });
  }
  ventana('fondo', 2.0, 4.6, 1.1, 2.4, F, {vidrio: VID, marco: MARCO, saliente: 0.05, nx: 3, ny: 1});
  ventana('fondo', 13.0, 15.6, 1.1, 2.4, F, {vidrio: VID, marco: MARCO, saliente: 0.05, nx: 3, ny: 1});
  pano('fondo', 8.2, 9.2, 0, 2.2, F + 0.03, 'metal', 0x3a3d40);
}
