export const medidas = { ancho: 16.6, fondo: 25.6, alto: 14.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xcdc8c1, NEGRO = 0x1f2229, PIZARRA = 0x43454b, ALERO = 0x5b6067;
  const MARCO = 0xdcdbd6, VID = 0x8496a6, MATE = 0xa3adae, OSC = 0x2f363b;
  const PIEDRA = 0xc9bda4, GRADA = 0x85847d;
  const R = 15.95;                       // right wall
  const bandas = [[3.4, 4.6, NEGRO], [6.1, 7.2, PIZARRA], [8.7, 9.6, PIZARRA]];

  // strip window: tall lower panes with a row of transoms above
  function franja(cara, a0, a1, y0, y1, p, n, vidrio){
    const yt = y1 - 0.42;
    ventana(cara, a0, a1, y0, yt, p, {vidrio, marco: MARCO, grosor: 0.06, saliente: 0.06, nx: n, ny: 1});
    ventana(cara, a0, a1, yt, y1, p, {vidrio, marco: MARCO, grosor: 0.05, saliente: 0.06, nx: n, ny: 1});
  }

  // ---------- FRONT VOLUME: ground floor (set back under the dark band) ----------
  caja(0.85, 15.9, 0, 3.4, 1.5, 5.6, 'liso', MURO);
  caja(0.85, 7.0, 0, 3.4, 0.5, 1.5, 'liso', MURO);
  caja(8.5, 15.9, 0, 3.4, 0.5, 1.5, 'liso', MURO);
  caja(7.0, 8.5, 0, 0.6, 0.5, 1.5, 'concreto', GRADA);
  caja(7.0, 8.5, 3.05, 3.4, 0.5, 1.5, 'liso', MURO);

  // shop window, glazed slots, recessed entrance, right window
  ventana('frente', 1.25, 4.1, 1.05, 3.0, 0.5, {vidrio: OSC, marco: MARCO, nx: 3, ny: 1});
  ventana('frente', 5.6, 6.3, 0.65, 3.05, 0.5, {vidrio: 0x56636a, marco: MARCO, nx: 1, ny: 1});
  ventana('frente', 7.05, 8.45, 0.62, 3.03, 1.5, {vidrio: OSC, marco: 0x8b8d8e, nx: 2, ny: 1});
  ventana('frente', 8.75, 9.35, 0.65, 3.05, 0.5, {vidrio: 0x56636a, marco: MARCO, nx: 1, ny: 1});
  ventana('frente', 12.55, 14.3, 1.15, 3.0, 0.5, {vidrio: OSC, marco: 0x4a4d50, nx: 2, ny: 1});
  caja(6.4, 6.65, 0.6, 3.4, 0.12, 0.5, 'liso', 0xd8d4ce);
  caja(8.5, 8.7, 0.6, 3.4, 0.12, 0.5, 'liso', 0xd8d4ce);

  // black logo on the white wall
  aviso('frente', 9.65, 11.15, 1.55, 2.6, 0.47, 'letto', {fondo: MURO, tinta: 0x16171a});
  cuad([10.95, 2.5, 0.44], [11.6, 2.14, 0.44], [12.3, 2.55, 0.44], [11.6, 2.62, 0.44], 'liso', 0x16171a);
  aviso('frente', 9.7, 10.3, 2.85, 3.05, 0.47, '88-11', {fondo: MURO, tinta: 0x55534f});

  // side shopfront and stone cladding (left)
  ventana('izq', 0.8, 3.7, 0.7, 3.05, 0.85, {vidrio: OSC, marco: MARCO, nx: 5, ny: 3});
  pano('izq', 3.85, 5.6, 0, 3.4, 0.83, 'liso', PIEDRA);
  for (let i = 1; i < 6; i++) pano('izq', 3.85, 5.6, i * 0.56, i * 0.56 + 0.02, 0.815, 'liso', 0xa99e88);
  for (let i = 1; i < 4; i++) pano('izq', 3.85 + i * 0.44, 3.87 + i * 0.44, 0, 3.4, 0.815, 'liso', 0xa99e88);

  // steps and brick planter base
  for (let i = 0; i < 4; i++) {
    caja(3.0 + i * 0.32, 16.2 - i * 0.3, i * 0.15, (i + 1) * 0.15, -1.48 + i * 0.35, 0.52, 'concreto', i % 2 ? GRADA : 0x7b7a74);
  }
  caja(1.9, 3.35, 0, 0.6, 0.2, 0.52, 'ladrillo', 0x96543f);

  // ---------- FRONT VOLUME: upper floors ----------
  caja(0.6, R, 3.4, 11.5, 0, 5.6, 'liso', MURO);
  for (const [y0, y1, c] of bandas) {
    caja(0.5, R + 0.04, y0, y1, -0.1, 5.62, c === NEGRO ? 'liso' : 'concreto', c);
    const junta = c === NEGRO ? 0x14161b : 0x323439;
    for (let x = 1.1; x < 15.9; x += 0.6) pano('frente', x, x + 0.02, y0, y1, -0.112, 'liso', junta);
    for (let z = 0.5; z < 5.5; z += 0.6) pano('izq', z, z + 0.02, y0, y1, 0.488, 'liso', junta);
    // light metal sill over each band
    caja(0.47, R + 0.05, y1 - 0.03, y1 + 0.02, -0.13, 5.62, 'metal', 0xa9aaa8);
  }
  // worn patches on the top slate band
  const manchas = [[1.5, 9.2, 0.35], [2.4, 9.05, 0.25], [5.1, 9.1, 0.3], [8.3, 9.15, 0.4], [8.9, 9.3, 0.3], [9.3, 9.0, 0.22]];
  for (const [x, y, w] of manchas) {
    cuad([x, y, -0.118], [x + w, y + 0.05, -0.118], [x + w * 0.8, y + 0.2, -0.118], [x + w * 0.15, y + 0.15, -0.118], 'concreto', 0x77787a);
  }

  // white "letto" sign on the dark band
  aviso('frente', 0.85, 2.55, 3.55, 4.45, -0.125, 'letto.', {fondo: NEGRO, tinta: 0xf2f2f0});
  cuad([2.1, 4.38, -0.14], [2.8, 3.98, -0.14], [3.5, 4.36, -0.14], [2.75, 4.48, -0.14], 'liso', 0xf2f2f0);

  // second and third floors, front
  for (const [y0, y1, v] of [[4.64, 6.08, MATE], [7.24, 8.68, VID]]) {
    franja('frente', 0.64, 3.75, y0, y1, 0, 4, v);
    franja('frente', 4.5, 7.55, y0, y1, 0, 4, v);
    franja('frente', 7.65, 10.3, y0, y1, 0, 4, v);
    franja('frente', 11.75, 12.2, y0, y1, 0, 1, v);
    franja('frente', 12.35, 15.9, y0, y1, 0, 4, v);
    franja('izq', 0.05, 4.5, y0, y1, 0.6, 7, v);
    // wall panel joints
    for (const x of [4.12, 11.0]) pano('frente', x, x + 0.015, y0, y1, -0.012, 'liso', 0xaaa59e);
  }
  // top floor: large picture windows
  const alta = {vidrio: 0x71879c, marco: MARCO, grosor: 0.06, ny: 1};
  ventana('frente', 0.64, 1.15, 9.64, 11.3, 0, {...alta, nx: 1});
  ventana('frente', 1.4, 4.55, 9.64, 11.3, 0, {...alta, nx: 2});
  ventana('frente', 4.85, 9.15, 9.64, 11.3, 0, {...alta, nx: 2});
  ventana('frente', 10.95, 15.85, 9.64, 11.3, 0, {...alta, nx: 4});
  ventana('izq', 0.05, 5.3, 9.64, 11.3, 0.6, {...alta, nx: 4});
  pano('frente', 10.04, 10.055, 9.64, 11.5, -0.012, 'liso', 0xaaa59e);
  pano('frente', 9.15, 10.95, 10.5, 10.515, -0.012, 'liso', 0xaaa59e);

  // projecting roof slab: pale soffit, dark weathered fascia
  caja(0.12, 16.45, 11.5, 11.6, -0.95, 5.58, 'liso', 0xc2beb7);
  caja(0.1, 16.47, 11.6, 11.95, -1.0, 5.58, 'concreto', ALERO);
  techo(0.3, 16.3, -0.8, 5.5, 11.96, 'concreto', 0x70726f);

  // ---------- MIDDLE VOLUME (recessed from the left side) ----------
  caja(2.6, R, 0, 11.5, 5.55, 13.0, 'liso', MURO);
  for (const [y0, y1, c] of bandas) caja(2.5, 3.2, y0, y1, 5.6, 13.0, c === NEGRO ? 'liso' : 'concreto', c);
  caja(2.1, 16.3, 11.5, 11.9, 5.55, 13.3, 'concreto', ALERO);
  techo(2.3, 16.1, 5.6, 13.2, 11.91, 'concreto', 0x70726f);
  ventana('izq', 6.4, 8.6, 0.9, 3.0, 2.6, {vidrio: OSC, marco: MARCO, nx: 3, ny: 1});
  ventana('izq', 9.6, 10.9, 0.05, 2.7, 2.6, {vidrio: OSC, marco: 0x55585a, nx: 2, ny: 1});
  for (const [y0, y1] of [[4.64, 6.08], [7.24, 8.68], [9.64, 11.2]]) {
    franja('izq', 6.0, 8.9, y0, y1, 2.6, 4, VID);
    franja('izq', 9.6, 12.5, y0, y1, 2.6, 4, VID);
  }

  // ---------- REAR WING: three floors plus dark set-back attic ----------
  const zf = 25.35;
  caja(1.0, R, 0, 9.0, 13.0, zf, 'liso', MURO);
  for (const [y0, y1, c] of bandas.slice(0, 2)) {
    caja(0.9, R + 0.04, y0, y1, 12.92, zf + 0.05, c === NEGRO ? 'liso' : 'concreto', c);
  }
  caja(0.75, 16.15, 8.95, 9.3, 12.6, 25.45, 'concreto', ALERO);
  techo(0.9, 16.0, 12.8, 25.35, 9.31, 'concreto', 0x787a76);
  for (const [y0, y1] of [[4.64, 6.08], [7.24, 8.68]]) {
    franja('frente', 1.15, 2.4, y0, y1, 13.0, 2, VID);
    franja('izq', 13.3, 16.6, y0, y1, 1.0, 4, VID);
    franja('izq', 18.0, 21.0, y0, y1, 1.0, 4, VID);
    franja('izq', 21.9, 24.9, y0, y1, 1.0, 4, VID);
  }
  rejilla(13.4, 25.0, 0.9, 2.9, 4, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0, y1, 1.0, {vidrio: OSC, marco: MARCO, nx: 3, ny: 1});
  }, {margenX: 0.35, margenY: 0});
  // attic
  caja(2.6, 15.6, 9.3, 11.5, 13.0, 23.6, 'liso', 0x3a3d43);
  caja(2.2, 15.9, 11.5, 11.8, 12.95, 24.0, 'concreto', 0x3f4248);
  techo(2.4, 15.7, 13.2, 23.8, 11.81, 'concreto', 0x70726f);
  rejilla(13.4, 23.4, 9.65, 11.3, 4, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0, y1, 2.6, {vidrio: VID, marco: 0x55585c, nx: 3, ny: 1});
  }, {margenX: 0.12, margenY: 0});
  baranda('izq', 13.4, 25.1, 9.3, 1.0, {alto: 0.95, color: 0x4a4d50, cada: 0.6});
  baranda('fondo', 1.0, 15.8, 9.3, 25.2, {alto: 0.95, color: 0x4a4d50, cada: 0.6});

  // ---------- BACK ----------
  for (const [y0, y1] of [[4.64, 6.08], [7.24, 8.68]]) {
    rejilla(1.2, 15.8, y0, y1, 4, 1, (a0, a1, b0, b1) => franja('fondo', a0, a1, b0, b1, zf, 4, VID), {margenX: 0.35, margenY: 0});
  }
  rejilla(1.2, 15.8, 0.9, 2.9, 4, 1, (a0, a1, y0, y1, i) => {
    if (i === 2) ventana('fondo', a0 + 0.6, a1 - 0.6, 0.05, 2.7, zf, {vidrio: OSC, marco: 0x55585a, nx: 2, ny: 1});
    else ventana('fondo', a0, a1, y0, y1, zf, {vidrio: OSC, marco: MARCO, nx: 3, ny: 1});
  }, {margenX: 0.35, margenY: 0});
  rejilla(3.0, 15.3, 9.6, 11.3, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 23.6, {vidrio: VID, marco: 0x55585c, nx: 2, ny: 1});
  }, {margenX: 0.2, margenY: 0});

  // ---------- RIGHT SIDE: mostly blank, small service windows ----------
  for (const y of [4.95, 7.55]) {
    for (const z of [7.5, 11.0, 15.5, 19.5, 23.0]) {
      ventana('der', z, z + 1.1, y, y + 1.05, R, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    }
  }
  for (const z of [7.5, 11.0]) ventana('der', z, z + 1.1, 10.0, 11.05, R, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  caja(R, R + 0.1, 0.1, 11.5, 6.3, 6.4, 'metal', 0x9b9c9a);   // downpipe

  // ---------- ROOF: masts and stair / tank housing ----------
  const mastil = (x, z, h) => caja(x, x + 0.06, 11.85, 11.9 + h, z, z + 0.06, 'metal', 0x4d5557);
  mastil(1.9, 0.6, 2.55);
  mastil(0.6, 1.2, 1.0);
  mastil(0.7, 3.6, 1.2);
  mastil(15.2, 0.8, 2.5);
  caja(9.5, 12.5, 11.85, 13.3, 8.5, 11.5, 'liso', 0xb9b5ae);
  caja(9.4, 12.6, 13.3, 13.42, 8.4, 11.6, 'concreto', ALERO);
  pano('frente', 10.5, 11.4, 11.95, 13.1, 8.48, 'metal', 0x6a6e70);
}
