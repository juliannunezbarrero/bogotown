export const medidas = { ancho: 18.6, fondo: 12, alto: 3.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd6d2c6, OCRE = 0xa8976f, OCRE2 = 0x8f7f5c, LADR = 0xa5674a;
  const ZINC = 0xa9adb0, OXIDO = 0x5a3428, REJA = 0xdedcd4, VID = 0x59636a;
  const X0 = 0.2, XM = 12.2, X1 = 18.5;
  const ZR = 5.5, YR = 3.39, YE = 2.75;

  // ---------- massing: single-storey house, L-shaped ----------
  caja(X0, XM, 0, 2.84, 0, 10, 'concreto', BLANCO);
  caja(X0, 6.5, 0, 2.7, 10, 11.9, 'concreto', BLANCO);
  caja(XM, X1, 0, 2.8, 0.3, 10, 'concreto', OCRE);

  // gable infills under the roofs
  for (const x of [X0, XM]) {
    cuad([x, 2.84, 0], [x, 2.84, 10], [x, 2.94, 10], [x, YR, ZR], 'ladrillo', LADR);
  }
  for (const x of [X0, 6.5]) {
    cuad([x, 2.7, 10], [x, 2.7, 11.9], [x, 2.75, 11.9], [x, 2.94, 10], 'concreto', BLANCO);
  }
  pano('fondo', 6.5, XM, 2.84, 2.94, 10, 'concreto', BLANCO);
  pano('fondo', X0, 6.5, 2.7, 2.75, 11.9, 'concreto', BLANCO);
  cuad([X1, 2.8, 0.3], [X1, 2.8, 10], [X1, 2.95, 10], [X1, 3.25, ZR], 'concreto', OCRE);
  pano('fondo', XM, X1, 2.8, 2.95, 10, 'concreto', OCRE);

  // ---------- corrugated roof, white and blue sheets ----------
  const AZ = 0x3f62b4, AC = 0x8fa9d6, BL = 0xd5d9dc, GR = 0xb9bec1;
  const hojas = [BL, GR, BL, BL, AC, BL, AZ, AC, AZ, AZ, AZ, AZ, BL, GR, BL, GR];
  const paso = 0.2, amp = 0.05;
  for (let i = 0; i < 62; i++) {
    const a = X0 + i * paso, m = a + paso / 2, b = a + paso;
    const c = hojas[Math.min(hojas.length - 1, Math.floor(i / 4))];
    const zb = b <= 6.61 ? 11.95 : 10;
    const yb = b <= 6.61 ? 2.75 : 2.94;
    cuad([a, YE, -0.9], [m, YE + amp, -0.9], [m, YR + amp, ZR], [a, YR, ZR], 'metal', c);
    cuad([m, YE + amp, -0.9], [b, YE, -0.9], [b, YR, ZR], [m, YR + amp, ZR], 'metal', c);
    cuad([a, YR, ZR], [m, YR + amp, ZR], [m, yb + amp, zb], [a, yb, zb], 'metal', c);
    cuad([m, YR + amp, ZR], [b, YR, ZR], [b, yb, zb], [m, yb + amp, zb], 'metal', c);
  }
  // eave rafters and front purlin
  for (let i = 0; i < 9; i++) {
    const x = 0.3 + i * 1.46;
    caja(x, x + 0.07, 2.64, 2.77, -0.8, 0.02, 'metal', OXIDO);
  }
  caja(X0, 12.55, 2.66, 2.75, -0.82, -0.74, 'metal', OXIDO);
  caja(12.1, 12.55, 2.62, 2.75, -0.05, 0.35, 'metal', OXIDO);

  // ---------- right wing: plain grey sheet roof with metal edge ----------
  inclinado(XM, X1, 2.95, 0.12, 3.25, ZR, 'metal', ZINC);
  inclinado(XM, X1, 3.25, ZR, 2.95, 10, 'metal', ZINC);
  caja(XM, X1, 2.78, 2.96, 0.1, 0.32, 'metal', 0x9a9fa3);
  for (let i = 1; i < 6; i++) {
    const x = XM + i * 1.05;
    cuad([x, 2.965, 0.12], [x + 0.06, 2.965, 0.12], [x + 0.06, 3.265, ZR], [x, 3.265, ZR], 'metal', 0x858b90);
  }

  // ---------- damp stains at the base ----------
  pano('frente', X0, XM, 0, 0.3, -0.012, 'concreto', 0xaaa595);
  pano('frente', XM, X1, 0, 0.35, 0.288, 'concreto', OCRE2);

  // ---------- main facade windows, white security grilles ----------
  const reja = (a, b, y0, y1, p, nx, ny, v) => {
    ventana('frente', a, b, y0, y1, p, {vidrio: v, marco: REJA, grosor: 0.05, saliente: 0.06, nx, ny});
    caja(a - 0.06, b + 0.06, y0 - 0.07, y0, p - 0.09, p + 0.01, 'concreto', 0xbdb8aa);
  };
  reja(0.4, 1.5, 0.85, 2.3, 0, 4, 4, VID);
  reja(1.95, 3.55, 0.65, 2.3, 0, 6, 4, 0x6c757a);
  reja(4.4, 6.1, 0.75, 1.75, 0, 6, 3, 0x4c545a);
  reja(8.5, 9.6, 0.65, 1.75, 0, 5, 3, 0x667078);
  reja(14.6, 16.0, 0.7, 1.8, 0.3, 6, 4, 0x727b84);

  // valance over the second window
  caja(1.9, 3.6, 2.34, 2.52, -0.1, 0, 'liso', 0xe2dfd6);

  // small cloth awning over the third window
  cuad([4.25, 1.95, 0], [6.25, 1.95, 0], [6.25, 1.72, -0.45], [4.25, 1.72, -0.45], 'liso', 0xd9d5c8);
  cuad([4.25, 1.72, -0.45], [6.25, 1.72, -0.45], [6.25, 1.63, -0.43], [4.25, 1.63, -0.43], 'liso', 0xc5c0b2);

  // white two-door closet against the wall
  caja(6.4, 7.95, 0, 2.0, -0.5, 0, 'liso', 0xdad8d0);
  caja(6.36, 7.99, 2.0, 2.04, -0.54, 0, 'liso', 0x8c8a84);
  for (const x of [6.9, 7.42]) {
    pano('frente', x, x + 0.02, 0.08, 1.96, -0.506, 'liso', 0x77756f);
    caja(x + 0.05, x + 0.08, 0.95, 1.1, -0.53, -0.5, 'metal', 0x6a6a68);
  }

  // ---------- outdoor grill: firebox, hood and chimney ----------
  const H0 = 9.72, H1 = 10.92;
  caja(H0, H0 + 0.08, 0, 1.6, -0.62, 0, 'metal', 0x3b3a36);
  caja(H1 - 0.08, H1, 0, 1.6, -0.62, 0, 'metal', 0x3b3a36);
  caja(H0 + 0.08, H1 - 0.08, 0, 0.6, -0.6, 0, 'ladrillo', 0x6b4a3b);
  pano('frente', H0 + 0.08, H1 - 0.08, 0.6, 1.6, -0.015, 'liso', 0x1d1c1a);
  caja(H0 - 0.03, H1 + 0.03, 1.6, 1.74, -0.7, 0, 'metal', 0x5d5a50);
  {
    const b0 = [H0 - 0.03, 1.74, -0.7], b1 = [H1 + 0.03, 1.74, -0.7];
    const b2 = [H1 + 0.03, 1.74, 0], b3 = [H0 - 0.03, 1.74, 0];
    const t0 = [10.2, 2.3, -0.44], t1 = [10.42, 2.3, -0.44];
    const t2 = [10.42, 2.3, -0.2], t3 = [10.2, 2.3, -0.2];
    const c = 0x57544a;
    cuad(b0, b1, t1, t0, 'metal', c);
    cuad(b1, b2, t2, t1, 'metal', c);
    cuad(b2, b3, t3, t2, 'metal', c);
    cuad(b3, b0, t0, t3, 'metal', c);
  }
  caja(10.21, 10.41, 2.28, 3.62, -0.42, -0.22, 'metal', 0xa3a5a4);
  caja(10.17, 10.45, 2.84, 2.92, -0.46, -0.18, 'metal', 0x7d807f);
  caja(10.16, 10.46, 3.55, 3.68, -0.47, -0.17, 'metal', 0x4a4844);
  {
    const p = [10.31, 3.92, -0.32], y = 3.68;
    const a = [10.06, y, -0.57], b = [10.56, y, -0.57], c = [10.56, y, -0.07], d = [10.06, y, -0.07];
    const e = 0.03;
    const q0 = [p[0] - e, p[1], p[2] - e], q1 = [p[0] + e, p[1], p[2] - e];
    const q2 = [p[0] + e, p[1], p[2] + e], q3 = [p[0] - e, p[1], p[2] + e];
    cuad(a, b, q1, q0, 'metal', 0x77756f);
    cuad(b, c, q2, q1, 'metal', 0x77756f);
    cuad(c, d, q3, q2, 'metal', 0x77756f);
    cuad(d, a, q0, q3, 'metal', 0x77756f);
    cuad(a, b, c, d, 'metal', 0x3d3b38);
  }

  // electricity meter and conduit
  caja(11.12, 11.38, 1.75, 2.2, -0.12, 0, 'metal', 0x4b4a47);
  pano('frente', 11.17, 11.33, 1.95, 2.13, -0.125, 'vidrio', 0x8a9294);
  caja(11.23, 11.27, 2.2, 2.7, -0.04, 0, 'metal', 0x77756f);

  // downpipe on the ochre wall
  caja(12.75, 12.83, 0, 2.8, 0.22, 0.3, 'liso', 0xb9ad8c);

  // ---------- left side: rough unfinished brick with concrete frame ----------
  pano('izq', 0, 10, 0, 2.84, X0 - 0.012, 'ladrillo', LADR);
  pano('izq', 10, 11.9, 0, 2.7, X0 - 0.012, 'ladrillo', LADR);
  for (const z of [0, 3.2, 6.5, 9.8]) {
    pano('izq', z, z + 0.25, 0, 2.7, X0 - 0.024, 'concreto', 0x9b958a);
  }
  pano('izq', 0, 11.9, 0, 0.3, X0 - 0.03, 'concreto', 0x8f897e);
  pano('izq', 0.25, 3.2, 0.9, 1.7, X0 - 0.02, 'concreto', 0xa79b8b);

  // ---------- right side: blank party wall ----------
  pano('der', 0.3, 10, 0, 0.35, X1 + 0.01, 'concreto', OCRE2);

  // ---------- back ----------
  const atras = {vidrio: VID, marco: REJA, grosor: 0.05, nx: 4, ny: 3};
  ventana('fondo', 1.2, 2.6, 0.95, 2.05, 11.9, atras);
  ventana('fondo', 4.1, 5.5, 0.95, 2.05, 11.9, atras);
  ventana('fondo', 9.4, 10.8, 0.95, 2.05, 10, atras);
  ventana('fondo', 14.0, 15.4, 0.95, 2.05, 10, atras);
  caja(7.5, 8.4, 0, 2.1, 9.98, 10.05, 'metal', 0x6b5546);
  caja(16.6, 17.5, 0, 2.1, 9.98, 10.05, 'metal', 0x6b5546);
}
