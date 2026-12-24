export const medidas = { ancho: 32.7, fondo: 34.5, alto: 42 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x8c7f70, BR2 = 0x857869, OSC = 0x5b5148, SOF = 0x4a433d;
  const VID = 0x718a94, VOSC = 0x3d4a52, MAR = 0x2c2b29, REJA = 0xa3a05c;
  const GRIS = 0x77746e, PIEDRA = 0x8d8276;
  const op = { vidrio: VID, marco: MAR, grosor: 0.06, saliente: 0.05 };

  // Main body: slightly oblique right side, following the lot
  const ZF = 10.65, ZB = 34.4, XL = 0.25, XM = 28.5, XRF = 31.4, XRB = 29.0;
  const TOP = 42, ROOF = 36.0, PAR = 36.6, PASO = 3.3, N = 8;

  function cuna(xl, xf, xb, z0, z1, y0, y1, mat, col){
    pano('frente', xl, xf, y0, y1, z0, mat, col);
    pano('fondo', xl, xb, y0, y1, z1, mat, col);
    cuad([xf, y0, z0], [xb, y0, z1], [xb, y1, z1], [xf, y1, z0], mat, col);
    cuad([xl, y1, z0], [xf, y1, z0], [xb, y1, z1], [xl, y1, z1], mat, col);
    cuad([xl, y0, z0], [xf, y0, z0], [xb, y0, z1], [xl, y0, z1], 'liso', SOF);
  }

  // ---------- Front tower: blank brick with deep window openings ----------
  const TX0 = 22.25, TX1 = 31.65, TZ0 = 0.1, TZ1 = 8.05, HX0 = 26.0, HX1 = 28.1, SK = 0.55;
  caja(TX0, TX1, 0, TOP - 0.5, TZ0 + SK, TZ1, 'ladrillo', BR);
  caja(TX0, HX0, 0, TOP, TZ0, TZ0 + SK, 'ladrillo', BR);
  caja(HX1, TX1, 0, TOP, TZ0, TZ0 + SK, 'ladrillo', BR);
  const huecos = [[8.6, 10.6], [11.9, 13.9], [38.2, 40.1]];
  let yb = 0;
  for (const h of huecos) {
    caja(HX0, HX1, yb, h[0], TZ0, TZ0 + SK, 'ladrillo', BR);
    ventana('frente', HX0, HX1, h[0], h[1], TZ0 + SK, { vidrio: 0x8fa6b0, marco: MAR, grosor: 0.07, saliente: 0.05 });
    yb = h[1];
  }
  caja(HX0, HX1, yb, TOP, TZ0, TZ0 + SK, 'ladrillo', BR);
  // tower parapet and roof
  caja(TX0, TX0 + 0.3, TOP - 0.5, TOP, TZ0 + SK, TZ1, 'ladrillo', BR);
  caja(TX1 - 0.3, TX1, TOP - 0.5, TOP, TZ0 + SK, TZ1, 'ladrillo', BR);
  caja(TX0 + 0.3, TX1 - 0.3, TOP - 0.5, TOP, TZ1 - 0.3, TZ1, 'ladrillo', BR);
  techo(TX0 + 0.3, TX1 - 0.3, TZ0 + SK, TZ1 - 0.3, TOP - 0.47, 'concreto', GRIS);

  // ---------- Recessed glazed link between tower and body ----------
  const NX0 = 24.8, NX1 = 28.5;
  caja(NX0, NX1, 0, 37.2, 8.0, 12.6, 'ladrillo', OSC);
  techo(NX0, NX1, 8.05, 12.6, 37.22, 'concreto', GRIS);
  for (let k = 0; k < 10; k++) {
    const y = 3.5 + k * PASO;
    const cop = { vidrio: 0x7f9a98, marco: 0x59625e, grosor: 0.06, saliente: 0.05, nx: 2, ny: 2 };
    ventana('der', 8.12, 10.55, y + 0.75, y + PASO, NX1, cop);
    pano('der', 8.12, 10.55, y, y + 0.75, NX1 + 0.03, 'metal', 0x8b9a92);
    ventana('izq', 8.12, 10.55, y + 0.75, y + PASO, NX0, cop);
    pano('izq', 8.12, 10.55, y, y + 0.75, NX0 - 0.03, 'metal', 0x8b9a92);
  }

  // ---------- Ground level: brick podium, stairs, recessed base ----------
  const SX0 = 19.2, SX1 = 22.3, POD = 3.3, B0 = 6.6;
  caja(XL, SX0, 0, POD, ZF, ZB, 'ladrillo', BR2);
  caja(XL, SX0, POD, POD + 0.12, ZF, ZF + 0.35, 'concreto', PIEDRA);
  caja(1.7, SX0, POD, B0, 12.4, 33, 'ladrillo', OSC);
  caja(SX0, XM, 0, B0, 16, ZB, 'ladrillo', BR2);
  caja(SX1, XM, 0, B0, ZF, 16, 'ladrillo', BR2);
  cuna(XM, XRF, XRB, ZF, ZB, 0, B0, 'ladrillo', BR2);
  for (let i = 0; i < 11; i++) {
    const z = 10.95 + i * 0.42;
    caja(SX0, SX1, 0, 0.3 * (i + 1), z, i === 10 ? 16 : z + 0.42, 'ladrillo', i % 2 ? 0x958471 : 0x8a7865);
  }
  // yellow-green gates on both sides of the tower
  baranda('frente', SX0 + 0.05, SX1 - 0.05, 0, 10.8, { alto: 2.3, color: REJA, cada: 0.2 });
  ventana('frente', SX0 + 0.4, SX1 - 0.4, POD, 5.9, 16, { vidrio: VOSC, marco: REJA, nx: 2, ny: 1 });
  pano('frente', 28.9, 31.1, 0.3, 2.7, ZF - 0.02, 'liso', SOF);
  caja(28.8, 31.2, 0, 0.3, 10.56, ZF, 'ladrillo', 0x958471);
  baranda('frente', 28.9, 31.1, 0.3, ZF - 0.05, { alto: 2.3, color: REJA, cada: 0.2 });
  // glazing of the set-back base above the podium
  rejilla(2.4, 18.6, POD + 0.5, B0 - 0.4, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 12.4, { vidrio: VOSC, marco: MAR, nx: 3 });
  }, { margenX: 0.35, margenY: 0 });
  rejilla(13.5, 32, POD + 0.6, B0 - 0.5, 4, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0, y1, 1.7, { vidrio: VOSC, marco: MAR, nx: 2 });
  }, { margenX: 0.6, margenY: 0 });
  rejilla(2, 27, 0.6, 2.8, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, { vidrio: VOSC, marco: MAR, nx: 2 });
  }, { margenX: 1.2, margenY: 0 });

  // ---------- Recessed core behind the brick bands ----------
  const CZ0 = 12.0, CZ1 = 33.0, CX0 = 1.7, CXM = 27.5;
  const xc = z => 29.9 - (z - CZ0) * 0.1;
  caja(CX0, CXM, B0, 33.2, CZ0, CZ1, 'ladrillo', OSC);
  cuna(CXM, xc(CZ0), xc(CZ1), CZ0, CZ1, B0, 33.2, 'ladrillo', OSC);

  // ---------- Eight office floors: projecting bands + ribbon windows ----------
  for (let k = 0; k < N; k++) {
    const y0 = B0 + k * PASO, y1 = y0 + 1.6, y2 = y0 + PASO;
    caja(XL, XM, y0, y1, ZF, ZB, 'ladrillo', BR);
    cuna(XM, XRF, XRB, ZF, ZB, y0, y1, 'ladrillo', BR);
    // dark soffits of the band above
    const w0 = y1 + 0.05, w1 = y2 - 0.2;
    // front: two ribbons separated by a brick pier
    ventana('frente', 2.7, 10.2, w0, w1, CZ0, { ...op, nx: 5 });
    ventana('frente', 11.7, 24.6, w0, w1, CZ0, { ...op, nx: 8 });
    ventana('frente', 28.65, 29.75, w0, w1, CZ0, op);
    // left side
    ventana('izq', 13.0, 21.6, w0, w1, CX0, { ...op, nx: 5 });
    ventana('izq', 23.1, 32.0, w0, w1, CX0, { ...op, nx: 5 });
    // back
    ventana('fondo', 2.7, 13.6, w0, w1, CZ1, { ...op, nx: 6 });
    ventana('fondo', 15.1, 26.8, w0, w1, CZ1, { ...op, nx: 6 });
    // right side (oblique)
    for (const [a, n] of [[12.8, 5], [23.2, 5]]) {
      const paso = 1.76;
      for (let i = 0; i < n; i++) {
        const za = a + i * paso + 0.05, zb = a + (i + 1) * paso - 0.05;
        cuad([xc(za) + 0.05, w0, za], [xc(zb) + 0.05, w0, zb], [xc(zb) + 0.05, w1, zb], [xc(za) + 0.05, w1, za], 'vidrio', VID);
      }
      const ze = a + n * paso;
      cuad([xc(a) + 0.03, w0 - 0.04, a], [xc(ze) + 0.03, w0 - 0.04, ze], [xc(ze) + 0.03, w1 + 0.05, ze], [xc(a) + 0.03, w1 + 0.05, a], 'metal', MAR);
    }
  }

  // ---------- Blank top storey with two small square openings ----------
  const T0 = B0 + N * PASO, FS = 0.45;
  caja(XL, XM, T0, ROOF, ZF + FS, ZB, 'ladrillo', BR);
  cuna(XM, XRF, XRB, ZF, ZB, T0, ROOF, 'ladrillo', BR);
  const q0 = 34.35, q1 = 35.75;
  caja(XL, XM, T0, q0, ZF, ZF + FS, 'ladrillo', BR);
  caja(XL, XM, q1, PAR, ZF, ZF + FS, 'ladrillo', BR);
  caja(XL, 3.9, q0, q1, ZF, ZF + FS, 'ladrillo', BR);
  caja(5.6, 7.2, q0, q1, ZF, ZF + FS, 'ladrillo', BR);
  caja(8.9, XM, q0, q1, ZF, ZF + FS, 'ladrillo', BR);
  ventana('frente', 3.9, 5.6, q0, q1, ZF + FS, { vidrio: VOSC, marco: MAR });
  ventana('frente', 7.2, 8.9, q0, q1, ZF + FS, { vidrio: VOSC, marco: MAR });

  // parapets
  caja(XL, XL + 0.3, ROOF, PAR, ZF + FS, ZB, 'ladrillo', BR);
  caja(XL + 0.3, XRB, ROOF, PAR, ZB - 0.3, ZB, 'ladrillo', BR);
  caja(XM, XRF, ROOF, PAR, ZF, ZF + 0.3, 'ladrillo', BR);
  cuad([XRF, ROOF, ZF], [XRB, ROOF, ZB], [XRB, PAR, ZB], [XRF, PAR, ZF], 'ladrillo', BR);
  cuad([XRF - 0.3, ROOF, ZF], [XRB - 0.3, ROOF, ZB], [XRB - 0.3, PAR, ZB], [XRF - 0.3, PAR, ZF], 'ladrillo', BR);
  cuad([XRF - 0.3, PAR, ZF], [XRF, PAR, ZF], [XRB, PAR, ZB], [XRB - 0.3, PAR, ZB], 'ladrillo', BR);

  // roof finish and plant rooms
  techo(XL + 0.3, XM, ZF + FS, ZB - 0.3, ROOF + 0.03, 'concreto', GRIS);
  cuad([XM, ROOF + 0.03, ZF + 0.3], [XRF - 0.35, ROOF + 0.03, ZF + 0.3], [XRB - 0.3, ROOF + 0.03, ZB - 0.3], [XM, ROOF + 0.03, ZB - 0.3], 'concreto', GRIS);
  caja(14, 22, ROOF, 38.4, 19, 26, 'ladrillo', BR2);
  techo(14, 22, 19, 26, 38.42, 'concreto', GRIS);
  pano('frente', 15, 17.4, ROOF + 0.1, 38, 18.97, 'metal', 0x55585a);
  for (let i = 0; i < 3; i++) {
    caja(5 + i * 2.6, 6.8 + i * 2.6, ROOF, 37.3, 24, 26, 'metal', 0x9a9d9c);
  }
}
