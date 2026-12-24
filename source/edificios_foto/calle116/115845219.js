export const medidas = { ancho: 15.9, fondo: 50.4, alto: 20 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xb9ae9c, LAD = 0xab8f6b, CONC = 0x9c9a92, CONC2 = 0x8f8d86;
  const VID = 0x2f3640, MARCO = 0x24272b, OSC = 0x2b2c2e, BEIGE = 0xb3a28b, PALIDO = 0xb4c0c6;
  const H = 18.3;

  // box with a visible underside
  function cajaS(x0, x1, y0, y1, z0, z1, mat, col){
    caja(x0, x1, y0, y1, z0, z1, mat, col);
    const y = y0 - 0.005;
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], mat, col);
  }

  // ---------- MASSING ----------
  caja(0.7, 12, 0, 3.3, 2.0, 21.1, 'liso', BEIGE);
  caja(0.7, 12, 3.3, 16.5, 0.5, 21.1, 'concreto', CONC);
  caja(0.7, 12, 16.5, H, 3.2, 21.1, 'concreto', CONC);
  // brick tower, its brick wraps a little onto the side
  caja(12, 15.7, 0, H, 1.6, 2.4, 'ladrillo', LAD);
  caja(12, 15.7, 0, H, 2.4, 12.1, 'concreto', CONC);
  // side recess and second volume
  caja(12, 13.4, 0, H, 12.1, 14.1, 'concreto', CONC2);
  caja(12, 15.7, 0, H, 14.1, 21.1, 'concreto', CONC);
  // rear volumes
  caja(0.7, 11.9, 0, 13.5, 21.1, 36, 'concreto', CONC);
  caja(0.7, 11.9, 0, 3.6, 36, 50.2, 'concreto', CONC2);

  // ---------- CREAM FRAME ----------
  caja(0.65, 1.35, 3.3, 20, 0, 1.2, 'concreto', CREMA);
  caja(0.65, 1.05, 16.5, 20, 1.2, 3.3, 'concreto', CREMA);
  caja(10.8, 12, 3.3, 20, 0, 1.6, 'concreto', CREMA);
  caja(11.5, 12, 16.5, 20, 1.6, 3.3, 'concreto', CREMA);
  caja(1.35, 10.8, 3.3, 3.9, 0, 0.5, 'concreto', CREMA);
  // soffit of the overhang
  cuad([0.65, 3.29, 0], [12, 3.29, 0], [12, 3.29, 2.0], [0.65, 3.29, 2.0], 'concreto', 0xa59b8b);
  // slab bands
  for (let i = 1; i < 4; i++) {
    const y = 3.9 + 3.3 * i;
    cajaS(1.35, 10.8, y - 0.6, y, 0.12, 0.5, 'concreto', CREMA);
  }
  // terrace parapet
  cajaS(1.35, 10.8, 16.5, 17.3, 0.12, 0.5, 'concreto', CREMA);
  // slab ends showing on the side of the right pillar
  for (let i = 1; i < 5; i++) {
    const y = 3.9 + 3.3 * i;
    cajaS(12, 12.18, y - 0.6, y, 0.7, 1.6, 'concreto', CREMA);
  }

  // ---------- CURTAIN WINDOWS, 4 FLOORS ----------
  const mull = [1.35, 2.2, 3.05, 3.95, 4.85, 5.8, 6.75, 7.7, 8.7, 9.75, 10.8];
  const partidas = [[4, 5], [0, 1, 4], [0, 1, 6], [2, 3, 4]];
  for (let f = 0; f < 4; f++) {
    const y0 = 3.9 + 3.3 * f, y1 = y0 + 2.7;
    for (let k = 0; k < 10; k++) {
      const dos = partidas[f].indexOf(k) >= 0;
      ventana('frente', mull[k], mull[k + 1], y0, y1 - 0.22, 0.5,
        {vidrio: (k + f) % 4 === 1 ? 0x3b434d : VID, marco: MARCO, grosor: 0.05, saliente: 0.07, nx: 1, ny: dos ? 2 : 1});
    }
    // dark louvre strip above the glass
    caja(1.35, 10.8, y1 - 0.22, y1, 0.42, 0.5, 'metal', OSC);
    caja(1.35, 10.8, y1 - 0.12, y1 - 0.09, 0.38, 0.42, 'metal', 0x4a4c4e);
  }
  // projecting ledges, staggered floor by floor
  const repisas = [[1, 6.0, 10.6], [2, 1.35, 5.8], [3, 4.4, 8.4]];
  for (const [f, a, b] of repisas) {
    const y = 3.9 + 3.3 * f;
    cajaS(a, b, y - 0.16, y + 0.02, -0.4, 0.12, 'concreto', 0x7d7265);
  }

  // ---------- TERRACE AND PERGOLA ----------
  techo(1.35, 10.8, 0.5, 3.2, 16.52, 'concreto', 0x8c877d);
  baranda('frente', 1.35, 10.8, 17.3, 0.3, {alto: 0.95, color: 0xa9b0b2, vidrio: 0x9fb0b5, cada: 1.2});
  rejilla(1.6, 11.2, 16.6, 18.2, 6, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 3.2, {vidrio: VID, marco: MARCO, nx: 2});
  }, {margenX: 0.12, margenY: 0.05});
  cajaS(1.35, 10.8, 19.25, 20, 0, 0.45, 'concreto', CREMA);
  caja(1.05, 11.5, H, 20, 2.9, 3.3, 'concreto', CREMA);
  cuad([1.05, H - 0.01, 2.9], [11.5, H - 0.01, 2.9], [11.5, H - 0.01, 3.3], [1.05, H - 0.01, 3.3], 'concreto', CREMA);
  // solid roof at the left, open ribs to the right
  cajaS(1.05, 3.9, 19.55, 19.98, 0.45, 2.9, 'concreto', CREMA);
  for (let i = 0; i < 6; i++) {
    const x = 5.0 + i * 1.12;
    cajaS(x, x + 0.26, 19.45, 19.98, 0.45, 2.9, 'concreto', CREMA);
  }

  // ---------- GROUND FLOOR ----------
  caja(0.7, 1.6, 0, 3.3, 1.9, 2.0, 'ladrillo', LAD);
  caja(10.8, 12, 0, 3.3, 1.6, 2.0, 'ladrillo', LAD);
  // left shopfront
  caja(1.6, 5.0, 2.65, 2.85, 1.92, 2.0, 'metal', OSC);
  ventana('frente', 1.6, 3.9, 0.1, 2.65, 2.0, {vidrio: 0x252b31, marco: MARCO, nx: 4, ny: 2});
  ventana('frente', 3.9, 5.0, 0.02, 2.65, 2.0, {vidrio: 0x2b3238, marco: MARCO, nx: 2});
  // logo on the beige wall
  aviso('frente', 5.35, 6.95, 1.75, 2.2, 1.97, 'BlueLab', {fondo: BEIGE, tinta: 0x1d1d1f});
  // right shopfront for rent
  caja(7.3, 10.8, 2.6, 3.3, 1.88, 2.0, 'metal', OSC);
  caja(7.3, 7.45, 0, 2.6, 1.88, 2.0, 'metal', OSC);
  caja(7.45, 9.15, 0, 0.15, 1.88, 2.0, 'metal', OSC);
  ventana('frente', 7.45, 9.15, 0.15, 2.6, 2.0, {vidrio: 0x7f8d90, marco: MARCO});
  ventana('frente', 9.15, 10.8, 0.02, 2.6, 2.0, {vidrio: 0x66757a, marco: MARCO, nx: 2});
  caja(9.86, 9.9, 0.9, 1.4, 1.86, 1.95, 'metal', 0xc4c8ca);
  caja(10.05, 10.09, 0.9, 1.4, 1.86, 1.95, 'metal', 0xc4c8ca);
  aviso('frente', 9.35, 10.35, 1.65, 2.2, 1.91, 'ARRIENDA', {fondo: 0xe6efec, tinta: 0x1f8a78});

  // ---------- BRICK TOWER ----------
  pano('frente', 12, 15.7, 3.3, 3.48, 1.585, 'liso', 0x302c28);
  pano('der', 1.6, 2.4, 3.3, 3.48, 15.715, 'liso', 0x302c28);
  ventana('frente', 12.2, 14.0, 15.5, 16.05, 1.6, {vidrio: 0x2a2e32, marco: 0x3a3733, grosor: 0.05, nx: 2});

  // ---------- RIGHT SIDE ----------
  // three tall translucent windows, stepping down
  ventana('der', 7.0, 8.3, 14.2, 17.0, 15.7, {vidrio: PALIDO, marco: 0x85898a, grosor: 0.05, nx: 2, ny: 5});
  ventana('der', 7.0, 8.3, 10.9, 13.7, 15.7, {vidrio: PALIDO, marco: 0x85898a, grosor: 0.05, nx: 2, ny: 5});
  ventana('der', 7.0, 8.3, 8.0, 10.2, 15.7, {vidrio: 0x98a5ab, marco: 0x70767a, grosor: 0.05, nx: 2, ny: 5});
  // concrete casting joints
  for (let i = 1; i < 5; i++) {
    pano('der', 2.4, 12.1, 3.5 + 3.3 * i, 3.54 + 3.3 * i, 15.71, 'liso', 0x85837c);
    pano('der', 14.1, 21.1, 3.5 + 3.3 * i, 3.54 + 3.3 * i, 15.71, 'liso', 0x85837c);
  }
  // recess with open landings
  for (let i = 0; i < 5; i++) {
    const y = 3.3 + 3.3 * i;
    cajaS(13.4, 14.9, y - 0.3, y, 12.1, 14.1, 'concreto', CONC);
    if (i < 4) {
      caja(14.75, 14.9, y, y + 0.9, 12.1, 14.1, 'concreto', CONC);
      ventana('der', 12.4, 13.8, y + 0.2, y + 2.5, 13.4, {vidrio: VID, marco: MARCO, nx: 2});
    }
  }
  for (let i = 1; i < 5; i++) {
    const y = 4.4 + 3.3 * i - 3.3;
    ventana('der', 17.2, 18.6, y, y + 1.5, 15.7, {vidrio: VID, marco: MARCO, nx: 2});
  }
  // rear wing, right side
  rejilla(22, 35.4, 3.5, 13.3, 5, 3, (a0, a1, y0, y1) => {
    ventana('der', a0, a1, y0, y1, 11.9, {vidrio: VID, marco: MARCO, nx: 2});
  }, {margenX: 0.5, margenY: 0.8});

  // ---------- LEFT SIDE ----------
  for (let f = 0; f < 4; f++) {
    const y0 = 3.9 + 3.3 * f;
    ventana('izq', 1.4, 5.2, y0, y0 + 2.6, 0.7, {vidrio: VID, marco: MARCO, nx: 4, ny: 2});
    ventana('izq', 9, 10.6, y0 + 0.8, y0 + 2.3, 0.7, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('izq', 14.5, 16.1, y0 + 0.8, y0 + 2.3, 0.7, {vidrio: VID, marco: MARCO, nx: 2});
  }
  rejilla(22, 35.4, 3.5, 13.3, 5, 3, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0, y1, 0.7, {vidrio: VID, marco: MARCO, nx: 2});
  }, {margenX: 0.6, margenY: 0.9});

  // ---------- BACK ----------
  rejilla(1.2, 11.4, 3.7, 13.3, 4, 3, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 36, {vidrio: VID, marco: MARCO, nx: 2});
  }, {margenX: 0.3, margenY: 0.7});
  rejilla(1.2, 11.4, 13.9, 17.8, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 21.1, {vidrio: VID, marco: MARCO, nx: 2});
  }, {margenX: 0.3, margenY: 0.8});
  for (let i = 1; i < 5; i++) {
    const y = 1.1 + 3.3 * i;
    ventana('fondo', 13, 14.7, y, y + 1.5, 21.1, {vidrio: VID, marco: MARCO, nx: 2});
  }
  ventana('fondo', 1.8, 4.6, 0.9, 2.6, 50.2, {vidrio: VID, marco: MARCO, nx: 3});
  pano('fondo', 7, 10, 0, 2.7, 50.215, 'metal', 0x6a6d6f);

  // ---------- ROOFS ----------
  const GRAVA = 0x7f7d77, REM = 0x3a3b3d;
  techo(0.7, 12, 3.3, 21.1, H + 0.02, 'concreto', GRAVA);
  techo(12, 15.7, 1.6, 12.1, H + 0.02, 'concreto', GRAVA);
  techo(12, 15.7, 14.1, 21.1, H + 0.02, 'concreto', GRAVA);
  techo(0.7, 11.9, 21.1, 36, 13.52, 'concreto', GRAVA);
  techo(0.7, 11.9, 36, 50.2, 3.62, 'concreto', GRAVA);
  // dark metal copings
  caja(12, 15.75, H, H + 0.12, 1.55, 1.8, 'metal', REM);
  caja(15.5, 15.75, H, H + 0.12, 1.8, 12.1, 'metal', REM);
  caja(13.4, 15.5, H, H + 0.12, 11.9, 12.1, 'metal', REM);
  caja(13.4, 15.5, H, H + 0.12, 14.1, 14.3, 'metal', REM);
  caja(15.5, 15.75, H, H + 0.12, 14.1, 21.1, 'metal', REM);
  caja(0.7, 15.5, H, H + 0.12, 20.9, 21.1, 'metal', REM);
  caja(0.7, 0.9, H, H + 0.12, 3.3, 20.9, 'metal', REM);
  caja(0.7, 0.9, 13.5, 13.9, 21.1, 36, 'concreto', CONC);
  caja(11.7, 11.9, 13.5, 13.9, 21.1, 36, 'concreto', CONC);
  caja(0.9, 11.7, 13.5, 13.9, 35.8, 36, 'concreto', CONC);
  // stair and lift housing, vents
  caja(6.5, 10.5, H, 19.8, 12.5, 17, 'concreto', CONC2);
  pano('frente', 7.2, 8.1, H + 0.02, 19.7, 12.485, 'metal', 0x5c5f61);
  caja(15.0, 15.45, H, H + 0.55, 6.2, 6.8, 'metal', 0x4a4b4c);
  caja(3, 4.2, H, H + 0.8, 9, 10.2, 'metal', 0x9a9d9e);
}
