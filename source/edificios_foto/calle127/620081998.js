export const medidas = { ancho: 13.1, fondo: 14.9, alto: 12.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xd3c7a8, LADR = 0xa5603c, OCRE = 0xb98f4c, TEJA = 0x756a60, TEJA2 = 0x574e47;
  const MARCO = 0xdedcd6, BLANCO = 0xd9d9d6, GRIS = 0x66696b, LOSA = 0x8f8b84;
  const VID = 0x3d3b39, PERS = 0x77726a;
  const H = 10.9;

  // ---- main volumes, following the lot outline with its two side light wells
  caja(0, 13.1, 0, H, 0, 7.4, 'liso', CREMA);
  caja(2.6, 10.9, 0, H, 7.4, 9.8, 'liso', CREMA);
  caja(0.1, 13.0, 0, H, 9.8, 14.6, 'liso', CREMA);

  // ---- projecting upper volumes
  const PL = -0.55, PB = -0.5;
  caja(3.1, 10.1, 2.4, 10.3, PL, 0, 'ladrillo', LADR);
  caja(0, 3.1, 5.25, 10.3, PB, 0, 'liso', CREMA);
  caja(10.1, 13.1, 5.25, 10.3, PB, 0, 'liso', CREMA);

  // ---- ochre fascia under the eave
  caja(0, 13.1, 10.3, H, -0.72, 0, 'liso', OCRE);
  caja(0, 13.1, H - 0.07, H + 0.03, -0.8, 0, 'liso', TEJA2);

  // ---- front windows: wide pane, narrow central pane, wide pane
  function vent(a0, a1, y0, y1, p, vidrio){
    ventana('frente', a0, a1, y0, y1, p, {vidrio: vidrio, marco: MARCO, grosor: 0.06});
    const w = a1 - a0;
    for (const f of [0.42, 0.58]) {
      const c = a0 + w * f;
      caja(c - 0.03, c + 0.03, y0, y1, p - 0.06, p, 'metal', MARCO);
    }
    caja(a0 - 0.02, a1 + 0.02, y0 - 0.07, y0, p - 0.1, p, 'liso', MARCO);
  }
  const pisos = [[3.65, 5.1], [6.35, 7.75], [8.9, 10.2]];
  pisos.forEach(function(q, i){
    const pl = i === 0 ? 0 : PB;
    vent(0.55, 2.45, q[0], q[1], pl, VID);
    vent(3.2, 6.05, q[0], q[1], PL, VID);
    vent(7.15, 10.0, q[0], q[1], PL, i === 1 ? PERS : VID);
    vent(10.7, 12.6, q[0], q[1], pl, i === 1 ? PERS : VID);
  });

  // ---- ground floor: slatted white garage doors
  function porton(a0, a1){
    caja(a0, a1, 0.03, 2.36, -0.06, 0, 'metal', BLANCO);
    for (let k = 0; k < 4; k++) {
      const y = 0.4 + k * 0.48;
      pano('frente', a0 + 0.12, a1 - 0.12, y, y + 0.13, -0.075, 'liso', GRIS);
      caja(a0 + 0.03, a1 - 0.03, y + 0.29, y + 0.31, -0.075, -0.05, 'metal', 0xb5b6b5);
    }
  }
  porton(0.15, 2.45);
  porton(2.5, 4.8);
  porton(8.12, 10.56);
  porton(10.61, 13.0);

  // slatted vent panel
  caja(5.6, 6.4, 1.4, 2.3, -0.05, 0, 'metal', BLANCO);
  for (let k = 0; k < 2; k++)
    pano('frente', 5.68, 6.32, 1.6 + k * 0.4, 1.73 + k * 0.4, -0.065, 'liso', GRIS);

  // pedestrian door with frame and four glazed strips
  caja(6.72, 7.86, 0, 2.36, -0.04, 0, 'metal', 0xb9b8b2);
  caja(6.82, 7.76, 0.03, 2.28, -0.07, 0, 'metal', BLANCO);
  for (let k = 0; k < 4; k++)
    pano('frente', 6.92, 7.66, 0.55 + k * 0.42, 0.72 + k * 0.42, -0.085, 'vidrio', 0x4a4f52);
  caja(7.62, 7.67, 0.95, 1.2, -0.12, -0.06, 'metal', 0x55585a);
  // intercom
  caja(7.92, 8.05, 1.45, 1.75, -0.06, 0, 'metal', 0x4b4b4b);
  // house number plate on the brick
  caja(7.02, 7.38, 2.58, 2.75, PL - 0.03, PL, 'liso', 0x4d8c86);

  // low brick planter by the entrance
  caja(1.7, 6.0, 0, 0.38, -0.8, 0, 'ladrillo', 0x94553a);
  techo(1.82, 5.88, -0.68, -0.08, 0.39, 'liso', 0x4b3b2b);

  // ---- tiled gable roof over the front body
  const zr = 2.4, yr = 12.44, ze = -0.8, zb = 7.4;
  cuad([0, H, ze], [13.1, H, ze], [13.1, yr, zr], [0, yr, zr], 'liso', TEJA);
  cuad([0, yr, zr], [13.1, yr, zr], [13.1, H, zb], [0, H, zb], 'liso', TEJA);
  for (const x of [0.01, 13.09])
    cuad([x, H, ze], [x, yr, zr], [x, (yr + H) / 2, (zr + zb) / 2], [x, H, zb], 'liso', CREMA);
  // tile channels
  for (let i = 0; i < 43; i++) {
    const x = 0.12 + i * 0.3;
    cuad([x, H + 0.03, ze], [x + 0.1, H + 0.03, ze], [x + 0.1, yr + 0.03, zr], [x, yr + 0.03, zr], 'liso', TEJA2);
  }
  // tile courses
  for (let k = 1; k < 8; k++) {
    const t = k / 8, t2 = t + 0.012;
    const y = H + (yr - H) * t + 0.04, z = ze + (zr - ze) * t;
    const y2 = H + (yr - H) * t2 + 0.04, z2 = ze + (zr - ze) * t2;
    cuad([0, y, z], [13.1, y, z], [13.1, y2, z2], [0, y2, z2], 'liso', 0x8b7f73);
  }
  caja(0, 13.1, yr - 0.08, 12.5, zr - 0.12, zr + 0.12, 'liso', TEJA2);

  // ---- flat rear roof with parapets
  techo(2.6, 10.9, 7.4, 9.8, H + 0.02, 'concreto', LOSA);
  techo(0.1, 13.0, 9.8, 14.6, H + 0.02, 'concreto', LOSA);
  caja(0.1, 13.0, H, H + 0.4, 14.45, 14.6, 'liso', CREMA);
  caja(0.1, 0.25, H, H + 0.4, 9.8, 14.45, 'liso', CREMA);
  caja(12.85, 13.0, H, H + 0.4, 9.8, 14.45, 'liso', CREMA);

  // ---- rear facade and light-well windows
  const op = {vidrio: VID, marco: MARCO, nx: 2};
  for (let i = 0; i < 4; i++) {
    const y = i === 0 ? 0.95 : pisos[i - 1][0];
    const y1 = y + 1.25;
    ventana('fondo', 0.9, 2.8, y, y1, 14.6, op);
    ventana('fondo', 4.0, 6.0, y, y1, 14.6, op);
    ventana('fondo', 7.1, 9.1, y, y1, 14.6, op);
    ventana('fondo', 10.3, 12.2, y, y1, 14.6, op);
    ventana('izq', 7.95, 9.25, y, y1, 2.6, op);
    ventana('der', 7.95, 9.25, y, y1, 10.9, op);
  }
}
