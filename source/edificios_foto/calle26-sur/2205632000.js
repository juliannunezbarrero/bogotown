export const medidas = { ancho: 10.9, fondo: 26.4, alto: 5.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const V = 0x23694a, VO = 0x1a4f38, VM = 0x1d5e41, GRIS = 0x8b8f8c, BL = 0xe4e5e1;
  const VID = 0x34444a, PERS = 0xcfd4d3, NEG = 0x1b1f20, TOLDO = 0xc9ccce;
  const H0 = 3.1, H1 = 4.7;

  // ---- walls: glazed pavilion, room under the right canopy, rear body ----
  caja(3.35, 7.4, 0, H0, 7.4, 16.3, 'liso', VM);
  caja(7.4, 9.2, 0, H0, 13.5, 16.3, 'liso', VM);
  caja(1.55, 9.15, 0, H0, 16.3, 26.25, 'liso', VM);

  // ---- deep green fascias with sunken roofs ----
  function cubierta(x0, x1, z0, z1, y0, y1, lados) {
    const t = 0.12, yr = y1 - 0.25;
    caja(x0, x1, y0, yr, z0, z1, 'liso', V);
    techo(x0 + t, x1 - t, z0 + t, z1 - t, yr + 0.015, 'concreto', GRIS);
    if (lados.f) caja(x0, x1, yr, y1, z0, z0 + t, 'liso', V);
    if (lados.b) caja(x0, x1, yr, y1, z1 - t, z1, 'liso', V);
    if (lados.i) caja(x0, x0 + t, yr, y1, z0, z1, 'liso', V);
    if (lados.d) caja(x1 - t, x1, yr, y1, z0, z1, 'liso', V);
  }
  cubierta(3.05, 7.68, 7.1, 12.6, H0, H1, {f: 1, i: 1, d: 1});
  cubierta(0.28, 10.82, 12.6, 16.28, H0, H1 - 0.08, {i: 1, d: 1});
  caja(0.28, 3.05, 4.37, 4.62, 12.6, 12.72, 'liso', V);
  caja(7.68, 10.82, 4.37, 4.62, 12.6, 12.72, 'liso', V);
  caja(0.28, 1.45, 4.37, 4.62, 16.16, 16.28, 'liso', V);
  caja(9.25, 10.82, 4.37, 4.62, 16.16, 16.28, 'liso', V);
  cubierta(1.45, 9.25, 16.28, 26.35, H0, H1 - 0.25, {b: 1, i: 1, d: 1});

  // panel joints in the fascia
  for (let k = 1; k < 3; k++) {
    const x = 3.05 + k * 1.543;
    pano('frente', x - 0.012, x + 0.012, H0, H1, 7.09, 'liso', VO);
  }
  for (let k = 1; k < 4; k++) {
    const z = 7.1 + k * 1.375;
    pano('izq', z - 0.012, z + 0.012, H0, H1, 3.04, 'liso', VO);
  }
  for (let k = 1; k < 3; k++) {
    const z = 12.6 + k * 1.22;
    pano('izq', z - 0.012, z + 0.012, H0, 4.62, 0.27, 'liso', VO);
    pano('der', z - 0.012, z + 0.012, H0, 4.62, 10.83, 'liso', VO);
  }
  for (let k = 1; k < 7; k++) {
    const z = 16.3 + k * 1.435;
    pano('izq', z - 0.012, z + 0.012, H0, 4.45, 1.44, 'liso', VO);
    pano('der', z - 0.012, z + 0.012, H0, 4.45, 9.26, 'liso', VO);
  }
  // metal cap flashing
  caja(3.05, 7.68, H1, H1 + 0.03, 7.1, 7.22, 'metal', VO);
  caja(3.05, 3.17, H1, H1 + 0.03, 7.22, 12.6, 'metal', VO);
  caja(7.56, 7.68, H1, H1 + 0.03, 7.22, 12.6, 'metal', VO);

  // ---- front: showroom glazing and entrance ----
  caja(3.32, 5.3, 0, 0.42, 7.33, 7.4, 'liso', BL);
  caja(6.45, 7.43, 0, 0.42, 7.33, 7.4, 'liso', BL);
  ventana('frente', 3.5, 5.25, 0.45, 2.95, 7.4, {vidrio: VID, marco: VO, nx: 2, ny: 1});
  ventana('frente', 5.32, 6.42, 0.03, 2.95, 7.4, {vidrio: 0x28343a, marco: VO, nx: 2, ny: 1});
  ventana('frente', 6.5, 7.3, 0.45, 2.95, 7.4, {vidrio: VID, marco: VO});
  pano('frente', 6.6, 7.2, 0.95, 1.95, 7.32, 'liso', 0xd9602c);

  // two sloping awnings
  const toldos = [[3.1, 5.32], [5.42, 7.66]];
  for (const [a, b] of toldos) {
    cuad([a, 2.5, 5.97], [b, 2.5, 5.97], [b, 3.08, 7.4], [a, 3.08, 7.4], 'liso', TOLDO);
    cuad([a, 2.32, 5.97], [b, 2.32, 5.97], [b, 2.5, 5.97], [a, 2.5, 5.97], 'liso', 0xb4b8ba);
    for (const x of [a + 0.3, b - 0.3]) {
      cuad([x, 2.5, 5.99], [x, 2.44, 5.99], [x, 2.3, 7.4], [x, 2.37, 7.4], 'metal', 0x707674);
    }
  }

  // ---- left side: corner glass, white blinds, dark door ----
  caja(3.28, 3.35, 0, 0.42, 7.35, 11.6, 'liso', BL);
  ventana('izq', 7.5, 8.65, 0.45, 2.9, 3.35, {vidrio: VID, marco: VO});
  pano('izq', 7.95, 8.3, 0.5, 1.95, 3.27, 'liso', 0xb8322d);
  for (const [a, b] of [[8.78, 10.1], [10.23, 11.5]]) {
    ventana('izq', a, b, 0.45, 2.9, 3.35, {vidrio: PERS, marco: BL});
    for (let k = 1; k < 9; k++) {
      const y = 0.45 + k * 0.272;
      pano('izq', a + 0.08, b - 0.08, y - 0.012, y + 0.012, 3.31, 'liso', 0xaab0af);
    }
  }
  pano('izq', 7.5, 11.5, 1.98, 2.04, 3.26, 'liso', 0xd5b440);
  pano('izq', 12.35, 13.2, 0, 2.2, 3.335, 'liso', NEG);
  ventana('izq', 14.1, 15.5, 1.1, 2.4, 3.35, {vidrio: VID, marco: VO, nx: 2});

  // ---- right side: glazing, white panel, sign banner ----
  caja(7.4, 7.46, 0, 0.35, 7.4, 11.6, 'liso', VO);
  ventana('der', 7.5, 9.75, 0.38, 2.95, 7.4, {vidrio: VID, marco: VO, nx: 3, ny: 1});
  ventana('der', 9.95, 11.35, 0.38, 2.95, 7.4, {vidrio: PERS, marco: BL, nx: 2});
  pano('der', 7.55, 11.3, 1.98, 2.04, 7.475, 'liso', 0xd5b440);
  pano('der', 12.1, 12.95, 0, 2.2, 7.415, 'liso', NEG);

  caja(7.68, 7.74, 3.14, 4.72, 7.45, 12.2, 'liso', BL);
  aviso('der', 7.55, 11.35, 3.32, 4.42, 7.75, 'Sofi es el que te presta', {fondo: 0xc93345, tinta: 0xffffff});
  pano('der', 11.4, 12.1, 3.32, 4.42, 7.75, 'liso', 0xc93345);
  pano('der', 11.58, 11.92, 3.32, 3.85, 7.756, 'liso', 0x6b3a30);
  pano('der', 11.65, 11.85, 3.85, 4.12, 7.756, 'liso', 0xc99478);
  aviso('der', 7.6, 8.7, 4.46, 4.7, 7.75, '¡YA!', {fondo: BL, tinta: 0x181818});
  caja(7.4, 7.72, 2.85, 3.1, 11.55, 11.95, 'liso', 0xd5b440);

  // room beneath the right canopy
  ventana('frente', 7.75, 8.9, 1.2, 2.5, 13.5, {vidrio: VID, marco: VO, nx: 2});
  pano('der', 13.75, 14.6, 0, 2.2, 9.215, 'liso', NEG);
  ventana('der', 14.85, 15.95, 1.2, 2.4, 9.2, {vidrio: VID, marco: VO, nx: 2});

  // ---- canopy posts with inclined struts ----
  function apoyo(x, z, s) {
    caja(x - 0.06, x + 0.06, 0, H0, z - 0.06, z + 0.06, 'metal', VO);
    for (const d of [-0.75, 0.75]) {
      cuad([x - 0.05, 1.5, z], [x + 0.05, 1.5, z], [x + 0.05, H0, z + d], [x - 0.05, H0, z + d], 'metal', VO);
    }
    cuad([x, 1.5, z - 0.05], [x, 1.5, z + 0.05], [x + s, H0, z + 0.05], [x + s, H0, z - 0.05], 'metal', VO);
  }
  apoyo(1.15, 13.6, 0.8);
  apoyo(1.15, 15.4, 0.8);
  apoyo(10.1, 13.6, -0.7);
  apoyo(10.1, 15.4, -0.7);
  // canopy soffits
  cuad([0.3, 3.09, 12.62], [3.34, 3.09, 12.62], [3.34, 3.09, 16.26], [0.3, 3.09, 16.26], 'liso', 0xaeb5b0);
  cuad([9.2, 3.09, 12.62], [10.8, 3.09, 12.62], [10.8, 3.09, 16.26], [9.2, 3.09, 16.26], 'liso', 0xaeb5b0);

  // ---- rear body (inferred) ----
  for (let k = 0; k < 3; k++) {
    const z = 17.4 + k * 2.9;
    ventana('izq', z, z + 1.6, 1.2, 2.5, 1.55, {vidrio: VID, marco: VO, nx: 2});
    ventana('der', z, z + 1.6, 1.2, 2.5, 9.15, {vidrio: VID, marco: VO, nx: 2});
  }
  pano('fondo', 4.8, 5.8, 0, 2.2, 26.265, 'metal', 0x4c5552);
  ventana('fondo', 2.3, 3.8, 1.3, 2.4, 26.25, {vidrio: VID, marco: VO, nx: 2, saliente: 0.04});
  ventana('fondo', 6.9, 8.4, 1.3, 2.4, 26.25, {vidrio: VID, marco: VO, nx: 2, saliente: 0.04});

  // ---- rooftop: AC unit and small floodlights ----
  caja(4.6, 5.7, 4.36, 4.95, 14, 14.9, 'metal', 0xa5a99f);
  pano('frente', 4.7, 5.6, 4.5, 4.85, 13.99, 'metal', 0x555b58);
  for (const [x, z] of [[3.12, 7.15], [7.5, 7.15], [7.58, 12.2], [0.32, 12.63], [10.62, 12.63]]) {
    const y = z > 12.5 ? 4.62 : 4.73;
    caja(x, x + 0.05, y, y + 0.12, z, z + 0.05, 'metal', NEG);
    caja(x, x + 0.16, y + 0.1, y + 0.23, z, z + 0.08, 'metal', NEG);
  }
}
